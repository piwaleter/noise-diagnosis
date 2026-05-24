import { buildSearchableText, matchSourceSubtype } from './solutionLibrary.js'
import { questions } from './questions.js'
import { keywordMap } from './keywordMap.js'
import { getCategoryIdBySubtype, getSubtypeById } from './noiseSubtypes.js'
import { getCategoryById, getCategoryBonus } from './noiseCategories.js'

/**
 * 规则引擎 — 多类别评分制
 *
 * 每种噪声类型独立评分，根据用户答案（来源、声音、出现模式、时间段、
 * 补充文本等）分别加分。最终选择得分最高的类型作为诊断结果，
 * 同时记录 matchedFactors 作为判断依据。
 */

// ============================================================
// 答案提取工具
// ============================================================

function getSelected(answers, qId) {
  return answers?.[qId]?.selectedOptions || []
}

function getOtherText(answers, qId) {
  return answers?.[qId]?.otherText || ''
}

function hasAny(answers, qId, values) {
  const selected = getSelected(answers, qId)
  return values.some((v) => selected.includes(v))
}

function supplementContains(supplement, keywords) {
  if (!supplement) return false
  const s = supplement.toLowerCase()
  return keywords.some((k) => s.includes(k))
}

// ============================================================
// 各诊断类型的评分配置
// ============================================================

const TYPES = [
  {
    id: 'impact_structure',
    label: '疑似楼板撞击声或结构传声',
    // ---------- 分值 ----------
    source: { weight: 3, values: ['楼上'] },
    sound: { weight: 4, values: ['咚咚声/砰砰声', '脚步声/跑跳声', '拖椅子/家具摩擦声', '弹珠声/物品掉落声'] },
    pattern: { weight: 3, values: ['人走动时明显', '突然冲击一下'] },
    time: { weight: 1, values: ['晚上', '深夜', '凌晨'] },
    supplement: { weight: 2, keywords: ['脚步', '跑跳', '拖椅子', '砸地', '敲击', '小孩跑', '咚咚', '蹦跳', '拍球'] },
    // ---------- 结果文案 ----------
    result: {
      diagnosis: '疑似楼板撞击声或结构传声。',
      transmission: '撞击声 / 结构传声（通过楼板、墙体等固体结构传播）。',
      cause: '楼上脚步声、家具拖动、物品掉落、小孩跑跳等振动通过楼板结构传播。',
      notRecommended: '单纯在自己家墙面贴普通吸音棉，通常难以解决楼板结构传声。吸音棉主要吸收空气声，对撞击声效果有限。',
      nextStep: '记录发生时间、声音特征，确认是否与楼上活动同步；必要时做撞击声或室内噪声检测。',
      needsTesting: true,
      needsConsultation: true,
    },
    // ---------- matchedFactors 描述 ----------
    factorsDesc: {
      source: '你选择了「楼上」作为疑似来源',
      sound: '你选择了「{values}」这类声音',
      pattern: '你提到这类声音在走动时出现',
      time: '这类声音在安静时段（晚上/凌晨）更容易被注意到',
      supplement: '你的补充描述与楼上活动特征相符',
      default: '这类声音常与走动、家具拖动、重物落地等撞击行为有关',
    },
  },
  {
    id: 'low_frequency_equipment',
    label: '疑似低频设备噪声或设备振动传声',
    source: { weight: 3, values: ['设备房/水泵房/电梯井', '楼顶/屋面设备', '地下室/车库'] },
    sound: { weight: 4, values: ['嗡嗡声', '低频轰鸣声', '震动感/身体能感觉到振动', '睡觉时感觉耳压/烦躁但说不清声音', '空调外机声/风机声', '电梯运行声'] },
    pattern: { weight: 2, values: ['设备启动/停止时明显', '开空调/风机时明显', '电梯运行时明显'] },
    time: { weight: 2, values: ['深夜', '凌晨', '全天都有', '安静时才明显'] },
    supplement: { weight: 2, keywords: ['水泵', '电梯', '风机', '空调外机', '冷却塔', '变压器', '设备房', '嗡嗡', '低频', '震动', '振动', '电机', '马达'] },
    result: {
      diagnosis: '疑似低频设备噪声或设备振动传声。',
      transmission: '低频空气声 / 结构传声 / 设备振动。',
      cause: '水泵、电梯、变压器、空调外机、风机、冷却塔等设备运行产生低频噪声或振动。',
      notRecommended: '不要优先购买普通吸音棉或普通耳塞，这类方法对低频设备噪声效果有限。',
      nextStep: '记录设备运行时间，观察是否与电梯、水泵、空调、风机运行同步；必要时进行 1/3 倍频程噪声检测和振动排查。',
      needsTesting: true,
      needsConsultation: true,
    },
    factorsDesc: {
      source: '你选择了设备房、地下室或屋面等设备相关来源',
      sound: '你选择了「嗡嗡声 / 低频轰鸣声 / 震动感」等低频特征声音',
      pattern: '你提到声音与设备启动/空调/电梯运行有关',
      time: '这类声音在深夜、凌晨或安静时特别明显，符合设备噪声特点',
      supplement: '你的补充描述提到了设备或低频相关关键词',
      default: '设备噪声通常有持续规律，建议排查建筑设备运行状态',
    },
  },
  {
    id: 'airborne_neighbor',
    label: '疑似邻里空气声隔声问题',
    source: { weight: 3, values: ['隔壁邻居', '门外/入户门方向', '走廊/楼道/电梯厅'] },
    sound: { weight: 4, values: ['说话声/电视声/音乐声', '狗叫/宠物叫声'] },
    pattern: { weight: 0, values: [] },
    time: { weight: 1, values: ['晚上', '白天', '全天都有', '睡觉时最明显'] },
    supplement: { weight: 2, keywords: ['说话', '电视', '音乐', '聊天', '唱歌', '吵架', '直播', '吵闹', '邻居', '隔音差', '狗叫', '宠物'] },
    result: {
      diagnosis: '疑似邻里空气声隔声问题。',
      transmission: '空气声传播（通过墙体、门窗、管井等空气通道传播）。',
      cause: '墙体隔声不足、门缝漏声、入户门密封不足、管井或通道传声。',
      notRecommended: '不要只靠耳塞长期忍受，也不要盲目贴薄装饰板隔声。',
      nextStep: '判断声音是否从门缝、墙体、管井或窗户传入；检查门缝密封和薄弱通道。',
      needsTesting: false,
      needsConsultation: true,
    },
    factorsDesc: {
      source: '你选择了「隔壁」或楼道方向作为疑似来源',
      sound: '你选择了「说话声 / 电视声 / 音乐声」这类空气声',
      pattern: null,
      time: '这类声音在休息时段明显',
      supplement: '你的补充描述提到了邻里生活声音或隔声问题',
      default: '这类问题通常更接近空气声隔声不足，建议检查门缝和共用墙体',
    },
  },
  {
    id: 'outdoor_traffic',
    label: '疑似窗外交通噪声或外部环境噪声',
    source: { weight: 3, values: ['窗外/马路/小区外部'] },
    sound: { weight: 4, values: ['车流声/喇叭声', '飞机/铁路/地铁声', '高频尖叫声/啸叫声'] },
    pattern: { weight: 1, values: ['车辆经过时明显'] },
    time: { weight: 2, values: ['白天', '全天都有', '早上', '工作日明显'] },
    supplement: { weight: 2, keywords: ['马路', '高架', '车流', '汽车', '货车', '地铁', '铁路', '飞机', '施工', '窗外', '喇叭', '鸣笛', '交通'] },
    result: {
      diagnosis: '疑似窗外交通噪声或外部环境噪声。',
      transmission: '外部空气声传入。',
      cause: '门窗隔声不足、窗缝漏声、外墙或通风口隔声薄弱。',
      notRecommended: '不要只在室内贴少量吸音棉，吸音棉主要改善室内反射声，不等于隔绝外部噪声。',
      nextStep: '检查窗户密封、玻璃类型、窗框缝隙和通风口；必要时评估门窗隔声改善。',
      needsTesting: true,
      needsConsultation: true,
    },
    factorsDesc: {
      source: '你选择了「窗外/马路/小区外部」作为疑似来源',
      sound: '你选择了「车流声 / 交通声」这类外部噪声',
      pattern: '你提到车辆经过时声音明显',
      time: '这类噪声在白天或全天都比较明显',
      supplement: '你的补充描述了交通或外部环境相关噪声',
      default: '外部环境噪声主要通过门窗传入，开窗关窗对比可以帮助判断',
    },
  },
  {
    id: 'pipe_water_noise',
    label: '疑似管道水流声或给排水噪声',
    source: { weight: 3, values: ['卫生间/厨房/管道'] },
    sound: { weight: 4, values: ['水流声/排水声/管道声'] },
    pattern: { weight: 3, values: ['用水/排水时明显'] },
    time: { weight: 1, values: ['晚上', '凌晨', '全天都有'] },
    supplement: { weight: 2, keywords: ['排水', '冲厕', '下水管', '水管', '管道', '卫生间', '厨房', '咕噜', '滴水', '冲水', '马桶'] },
    result: {
      diagnosis: '疑似管道水流声或给排水噪声。',
      transmission: '结构传声 / 空气声（通过管道及管道井传播）。',
      cause: '排水管隔声包覆不足、管道固定不良、楼上用水排水时产生噪声。',
      notRecommended: '不要只处理房间墙面，应优先确认管道位置和传声路径。',
      nextStep: '观察噪声是否与楼上用水、冲水、排水同步；检查管道井、吊顶、包管结构。',
      needsTesting: false,
      needsConsultation: true,
    },
    factorsDesc: {
      source: '你选择了「卫生间/厨房/管道」作为疑似来源',
      sound: '你选择了「水流声 / 排水声 / 管道声」',
      pattern: '你提到用水或排水时声音明显',
      time: '这类声音在用水高峰期或夜间更明显',
      supplement: '你的补充描述提到了管道或给排水相关关键词',
      default: '管道噪声通常与用水排水同步，建议检查管道包覆和固定情况',
    },
  },
  {
    id: 'indoor_reverberation',
    label: '疑似室内混响偏大或吸声不足',
    source: { weight: 3, values: ['自己房间内'] },
    sound: { weight: 4, values: ['房间回声大/说话有回音'] },
    pattern: { weight: 0, values: [] },
    time: { weight: 0, values: [] },
    supplement: { weight: 2, keywords: ['回音', '空旷', '说话响', '混响', '声音散不掉', '回声'] },
    result: {
      diagnosis: '疑似室内混响偏大或吸声不足。',
      transmission: '室内反射声 / 混响问题（非隔声问题）。',
      cause: '房间硬质表面多、软装少、空间反射强，导致说话、直播、录音声音发散或发空。',
      notRecommended: '不要把它和隔音混为一谈。吸音主要改善室内声音清晰度，不一定能阻止外部噪声传入。',
      nextStep: '增加窗帘、地毯、软包、吸音板等吸声材料，优先处理第一反射点和大面积硬质反射面。',
      needsTesting: false,
      needsConsultation: false,
    },
    factorsDesc: {
      source: '你选择了「自己房间内」作为噪声来源',
      sound: '你描述了「回声大 / 说话有回音」现象',
      pattern: null,
      time: null,
      supplement: '你的补充描述提到了回声或混响相关关键词',
      default: '这类问题主要是室内声学问题，不是隔声问题。增加软装可以有效改善',
    },
  },
  {
    id: 'commercial_entertainment_noise',
    label: '疑似商业场所音乐噪声或低频传声',
    source: { weight: 3, values: ['隔壁邻居', '楼下', '商铺/餐饮/娱乐场所'] },
    sound: { weight: 5, values: ['嗡嗡声', '说话声/电视声/音乐声', '低频轰鸣声', '震动感/身体能感觉到振动', '睡觉时感觉耳压/烦躁但说不清声音'] },
    pattern: { weight: 3, values: ['晚上特别明显', '凌晨特别明显', '持续不断', '一阵一阵'] },
    time: { weight: 3, values: ['晚上', '深夜', '凌晨', '睡觉时最明显', '安静时才明显'] },
    supplement: { weight: 6, keywords: ['酒吧', 'ktv', '民谣酒吧', '清吧', '音乐餐吧', '娱乐场所', '低音炮', '音响', '唱歌', '驻唱', '贝斯', '鼓声', '音乐声', '晚上营业', '夜间营业', '开业', '营业时间', '共用墙体', '共墙', '酒店', '无法睡觉', '睡不着', '音乐', '低音', '鼓点', '放音乐', '商铺', '娱乐'] },
    result: {
      diagnosis: '疑似商业场所音乐噪声或低频传声。',
      transmission: '空气声传入 / 低频结构传声 / 共用墙体传声 / 门窗缝隙漏声。',
      cause: '酒吧音响、低音炮、驻唱音乐、鼓点、贝斯、人声、共用墙体隔声不足、低频结构传声。',
      notRecommended: '不要优先购买普通耳塞、普通吸音棉或墙贴。这类方法对低频音乐和结构传声效果有限。',
      nextStep: '记录声音是否与酒吧营业时间、驻唱时间、音乐播放时间同步；声音出现时请物业或管理方到房间现场确认；对比酒吧停业后房间内声音变化；必要时做夜间 1/3 倍频程噪声检测和低频排查。',
      needsTesting: true,
      needsConsultation: true,
    },
    factorsDesc: {
      source: '你选择了「隔壁/楼下/商铺」方向作为疑似来源',
      sound: '你选择了「音乐声 / 低频声 / 震动感」等声音',
      pattern: '这类声音在特定时段（晚上/营业时段）出现',
      time: '这类声音在夜间或安静时段明显',
      supplement: '你的补充描述了酒吧、商业音乐或共用墙体相关情况',
      default: '这类情况更接近商业音乐低频声、低音炮或共用墙体传声，仍需结合现场排查确认，不能仅凭描述直接定责或判断是否超标',
    },
  },
]

// ============================================================
// 不确定规则（当所有类型分数都很低时使用）
// ============================================================

const UNCERTAIN = {
  id: 'unclear_need_recording',
  label: '来源暂不明确，建议继续记录和排查',
  result: {
    diagnosis: '来源暂不明确，建议继续记录和排查。',
    transmission: '暂不确定。',
    cause: '用户描述信息不足，或可能存在多个噪声源叠加。',
    notRecommended: '不要急于购买材料或施工，先确认噪声来源再决定方案。',
    nextStep: '先记录声音出现时间、持续时间、位置变化、开窗关窗对比、室内外对比，再进一步判断。',
    needsTesting: false,
    needsConsultation: true,
  },
  factorsDesc: {
    default: '目前信息不足以做出明确判断。建议连续记录 3–7 天的噪声日志（时间、位置、声音特征），再重新使用本工具判断。',
  },
}

// ============================================================
// 评分函数
// ============================================================

function buildMatchedFactor(factorsDesc, matchedValues, supplementMatched) {
  const lines = []
  if (factorsDesc.source != null && matchedValues.source) {
    lines.push(factorsDesc.source)
  }
  if (factorsDesc.sound != null && matchedValues.sound) {
    const soundLabels = matchedValues.sound.join(' / ')
    lines.push(factorsDesc.sound.replace('{values}', soundLabels))
  }
  if (factorsDesc.pattern != null && matchedValues.pattern) {
    lines.push(factorsDesc.pattern)
  }
  if (factorsDesc.time != null && matchedValues.time) {
    lines.push(factorsDesc.time)
  }
  if (factorsDesc.supplement != null && supplementMatched) {
    lines.push(factorsDesc.supplement)
  }
  if (factorsDesc.default) {
    lines.push(factorsDesc.default)
  }
  return lines
}

/**
 * 核心评分函数
 * @param {object} answers - 用户全部答案 { questionId: { selectedOptions, otherText } }
 * @returns {{ type, result, score, confidence, matchedFactors, scores, debug }}
 */
export function evaluateRules(answers) {
  const source = getSelected(answers, 'source')
  const sound = getSelected(answers, 'sound')
  const pattern = getSelected(answers, 'pattern')
  const time = getSelected(answers, 'time')
  const rawSupplement = answers?.supplement
  const supplement = typeof rawSupplement === 'string' ? rawSupplement : (rawSupplement?.otherText || '')

  const scores = {}
  const matchedDetails = {}

  for (const t of TYPES) {
    let score = 0
    const matched = { source: false, sound: false, pattern: false, time: false }
    let supplementMatched = false

    // ---- 来源 ----
    if (t.source && hasAny(answers, 'source', t.source.values)) {
      score += t.source.weight
      matched.source = true
    }

    // ---- 声音类型 ----
    if (t.sound && hasAny(answers, 'sound', t.sound.values)) {
      score += t.sound.weight
      matched.sound = getSelected(answers, 'sound').filter((v) =>
        t.sound.values.includes(v)
      )
    }

    // ---- 出现模式 ----
    if (t.pattern && t.pattern.weight > 0 && hasAny(answers, 'pattern', t.pattern.values)) {
      score += t.pattern.weight
      matched.pattern = true
    }

    // ---- 时间段 ----
    if (t.time && t.time.weight > 0 && hasAny(answers, 'time', t.time.values)) {
      score += t.time.weight
      matched.time = true
    }

    // ---- 补充文本 ----
    if (t.supplement && supplementContains(supplement, t.supplement.keywords)) {
      score += t.supplement.weight
      supplementMatched = true
    }

    scores[t.id] = score
    matchedDetails[t.id] = { matched, supplementMatched }
  }

  // ---- 商业娱乐噪声需要补充文本支持才生效 ----
  const supplementText = supplement
  const commDetail = matchedDetails['commercial_entertainment_noise']
  const commSupplementMatched = commDetail?.supplementMatched || false
  if (!commSupplementMatched && !/酒吧|民谣酒吧|清吧|KTV|低音炮|音响|音乐|低音|鼓声|鼓点|唱歌|驻唱/i.test(supplementText)) {
    scores['commercial_entertainment_noise'] = 0
  }

  // ---- 商业娱乐噪声优先加分 ----
  const hasBarMusicKeyword = /酒吧|民谣酒吧|清吧|KTV|低音炮|音响|音乐|低音|鼓声|鼓点|唱歌|驻唱/i.test(supplementText)
  const hasNighttimeKeyword = /晚上|夜间|营业|开业|睡觉|睡不着/.test(supplementText)
  const hasSharedWall = /共用墙体|共墙|隔壁|楼下/.test(supplementText)

  if (hasBarMusicKeyword && hasNighttimeKeyword) {
    scores['commercial_entertainment_noise'] = (scores['commercial_entertainment_noise'] || 0) + 8
  }
  if (hasBarMusicKeyword && hasSharedWall) {
    scores['commercial_entertainment_noise'] = (scores['commercial_entertainment_noise'] || 0) + 5
  }
  if (/民谣酒吧/.test(supplementText)) {
    scores['commercial_entertainment_noise'] = (scores['commercial_entertainment_noise'] || 0) + 10
  }

  // ---- 找最高分和第二高分 ----
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1])
  const topId = sorted[0][0]
  const topScore = sorted[0][1]
  const secondScore = sorted.length > 1 ? sorted[1][1] : 0
  const gap = topScore - secondScore

  // ---- 置信度 ----
  let confidence = '低'
  if (topScore >= 7 && gap >= 3) confidence = '高'
  else if (topScore >= 5) confidence = '中'
  else if (topScore >= 3) confidence = '低'

  // ---- 决定最终类型 ----
  let winnerType
  if (topScore < 3) {
    // 所有类型分数都很低 → 不确定
    winnerType = UNCERTAIN
  } else {
    const found = TYPES.find((t) => t.id === topId)
    winnerType = found || UNCERTAIN
  }

  // ---- 商业娱乐噪声置信度调整 ----
  if (winnerType.id === 'commercial_entertainment_noise') {
    const barMusicKeywords = ['酒吧', '民谣酒吧', '清吧', 'KTV', '低音炮', '音响', '音乐', '唱歌', '驻唱', '贝斯', '鼓声', '娱乐场所']
    const barKwCount = barMusicKeywords.filter((kw) => supplementText.includes(kw)).length
    if (barKwCount >= 3 && hasSharedWall) {
      confidence = '高'
    } else if (barKwCount >= 3 && (hasNighttimeKeyword || hasSharedWall)) {
      confidence = confidence === '低' ? '中' : confidence
    }
  }

  // ---- 构建 matchedFactors ----
  const detail = matchedDetails[winnerType.id]
  const matchedValues = detail ? detail.matched : {}
  const supplementMatched = detail ? detail.supplementMatched : false

  let factors
  if (winnerType.id === 'unclear_need_recording') {
    factors = [winnerType.factorsDesc.default]
  } else {
    factors = buildMatchedFactor(winnerType.factorsDesc, matchedValues, supplementMatched)
  }

  // ---- 具体来源子类型检测 ----
  const searchableText = buildSearchableText(answers, questions)
  const sourceSubtype = matchSourceSubtype(searchableText)

  // ---- 开发环境 debug ----
  const debug =
    process.env.NODE_ENV !== 'production'
      ? {
          answers: {
            source,
            sound,
            pattern,
            time,
            supplement: supplement || '(未填写)',
          },
          scores,
          winner: topId,
          winnerScore: topScore,
          secondScore,
          gap,
          confidence,
          sourceSubtype,
          searchableText: searchableText.slice(0, 200),
        }
      : null


  return {
    type: winnerType.id,
    label: winnerType.label,
    result: winnerType.result,
    score: topScore,
    confidence,
    matchedFactors: factors,
    sourceSubtype,
    scores,
    debug,
  }
}

// ============================================================
// ==== 新规则引擎：keywordMap 驱动 + 优先级规则 + 复合噪声 ====
// ============================================================

/**
 * 优先级规则：在 keywordMap 评分之前先检查高确定性场景
 * @param {string} text - 已小写的 searchableText
 * @returns {{ subtype: string, confidence: string } | null}
 */
function applyPriorityRules(text) {
  // R1: 民谣酒吧强匹配（最高优先级）
  if (/民谣酒吧/.test(text)) {
    return { subtype: 'bar_music_noise', confidence: '高' }
  }

  // R2: 酒吧/KTV/商业音乐 — 需要明确的商业场所场景关键词
  // 注意：需要 barScene 命中，仅 musicScene（唱歌/音响）不触发此规则
  // 以避免将普通唱歌/音乐误判为商业娱乐
  const barScene = /酒吧|清吧|KTV|ktv|音乐餐吧|低音炮|驻唱/.test(text)
  const nightTime  = /晚上|夜间|营业|开业|睡觉|睡不着|无法睡觉|凌晨/.test(text)
  if (barScene && nightTime) {
    return { subtype: 'bar_music_noise', confidence: '高' }
  }

  // R3: 共振音响/震楼器高优先级（需要明确的人为设备或报复线索）
  if (/共振音响|震楼器|振楼器|震楼神器|天花板音响|贴天花板|反击楼上|反制楼上|报复楼上|敲楼神器/.test(text)) {
    return { subtype: 'resonance_speaker_noise', confidence: '高' }
  }

  // R4: 直播间 — 专业直播设备（麦克风/音箱）+ 直播行为
  if (/直播/.test(text) && /麦克风|音箱|音响|扩声/.test(text)) {
    return { subtype: 'livestream_room_noise', confidence: '高' }
  }

  return null
}

/**
 * R4: 商业设备优先 — 如果文本有明确设备名（冷库/压缩机/排风机等）
 * 且无娱乐场所信号，排除 bar_music_noise 误判
 */
function overrideBarMusicIfEquipment(text, scores) {
  if (!scores['bar_music_noise'] || scores['bar_music_noise'] === 0) return
  const hasEquipment = /冷库|压缩机|排风机|油烟机|油烟管道|冷却塔|发电机|空压机/.test(text)
  const hasEntertainment = /酒吧|KTV|低音炮|驻唱|民谣|迪吧|夜店|唱|蹦迪/.test(text)
  if (hasEquipment && !hasEntertainment) {
    // 降低 bar_music_noise 分数
    scores['bar_music_noise'] = Math.floor(scores['bar_music_noise'] * 0.3)
  }
}

/**
 * R5: 地铁优先 — 如果文本包含"地铁"，给 rail_subway_noise 额外加分
 * 不检查 road 关键词了，因为选项标签中"窗外/马路/小区外部"会误包含"马路"
 */
function overrideSubwayVsTraffic(text, scores) {
  if (/地铁/.test(text)) {
    scores['rail_subway_noise'] = (scores['rail_subway_noise'] || 0) + 10
  }
}

/**
 * R6: 水锤优先 — 如果文本有"水锤/管道敲击"等专用词，
 * 或者"砰砰"+管道相关词同时出现，给 water_hammer_noise 额外加分，
 * 同时抑制 pipe_drainage_noise（选项标签常包含"管道/排水"导致其虚高）
 */
function overrideWaterHammer(text, scores) {
  const hasHammer = /水锤|管道敲|水管敲|管道撞击/.test(text)
  const hasBang = /砰砰/.test(text) && /水管|管道|关水|水龙头/.test(text)
  if (hasHammer || hasBang) {
    scores['water_hammer_noise'] = (scores['water_hammer_noise'] || 0) + 15
    // 抑制 pipe_drainage，避免选项标签中"管道/排水"等词导致误判
    if (scores['pipe_drainage_noise']) {
      scores['pipe_drainage_noise'] = Math.floor(scores['pipe_drainage_noise'] * 0.5)
    }
  }
}

/**
 * R7: 直播间优先 — 如果文本同时含"直播"和麦克风/音箱/扩声等设备词，
 * 给 livestream_room_noise 额外加分，避免误判为普通邻里空气声
 */
function overrideLivestream(text, scores) {
  const hasLivestream = /直播/.test(text)
  const hasEquipment = /麦克风|音箱|音响|扩声/.test(text)
  if (hasLivestream && hasEquipment) {
    scores['livestream_room_noise'] = (scores['livestream_room_noise'] || 0) + 15
  }
}

/**
 * 使用 keywordMap 对所有 subtype 进行关键词评分
 * @param {string} text - 已小写的 searchableText
 * @returns {{ scores: object, matchedKeywords: object }}
 */
function scoreFromKeywordMap(text) {
  const scores = {}
  const matchedKeywords = {}

  for (const [subtypeId, keywords] of Object.entries(keywordMap)) {
    let score = 0
    const matched = []

    for (const kw of keywords) {
      const lowerKw = kw.toLowerCase()
      if (text.includes(lowerKw)) {
        // 长关键词（>=3 字符）更具体，权重更高
        const weight = lowerKw.length >= 3 ? 5 : 2
        score += weight
        matched.push(kw)
      }
    }

    if (score > 0) {
      scores[subtypeId] = score
      matchedKeywords[subtypeId] = matched
    }
  }

  return { scores, matchedKeywords }
}

/**
 * 判断置信度
 */
function calcConfidence(winnerScore, secondScore, totalMatchedKeywords) {
  const gap = winnerScore - secondScore

  // 高：分数够高，差距明显，且命中了具体关键词
  if (winnerScore >= 10 && gap >= 4 && totalMatchedKeywords >= 3) {
    return '高'
  }
  // 中：有一定分数和关键词
  if (winnerScore >= 5 && gap >= 2) {
    return '中'
  }
  // 低
  return '低'
}

/**
 * 判断复合噪声（secondarySubtypes）
 * 过滤掉 unknown_noise / unclear / fallback 类型
 */
function findSecondarySubtypes(scores, winnerId, winnerScore) {
  const candidates = []
  for (const [id, score] of Object.entries(scores)) {
    if (id === winnerId) continue
    if (score < 4) continue
    if (winnerScore - score > 2) continue

    // 过滤兜底 / 信息不足类型
    if (id === 'unknown_noise') continue
    const subtypeInfo = getSubtypeById(id)
    if (!subtypeInfo) continue
    if (subtypeInfo.categoryId === 'unknown_low_frequency_noise') continue

    candidates.push(id)
  }
  // 按分数降序排列，最多返回 2 个
  candidates.sort((a, b) => scores[b] - scores[a])
  return candidates.slice(0, 2)
}

/**
 * 构建 matchedFactors 判断依据数组
 */
function buildMatchedFactors(category, subtypeInfo, matchedKeywords, confidence) {
  const lines = []

  if (category) {
    lines.push(`初步判断为：${category.name}。`)
  }
  if (subtypeInfo) {
    lines.push(`具体来源疑似：${subtypeInfo.name}。`)
  }
  if (matchedKeywords && matchedKeywords.length > 0) {
    lines.push(`你描述中提到了以下信息：${matchedKeywords.slice(0, 5).join('、')}${matchedKeywords.length > 5 ? '等' : ''}。`)
  }

  const confMap = { '高': '较高', '中': '中等', '低': '较低' }
  lines.push(`目前判断置信度为：${confMap[confidence] || '较低'}。`)

  if (confidence === '低') {
    lines.push('当前信息还不够明确，建议持续记录 3–7 天的噪声日志，补充更多信息后重新判断。')
  }

  return lines
}

/**
 * 主诊断函数 — 使用 keywordMap + noiseCategories + noiseSubtypes
 *
 * @param {object} answers - 用户全部答案
 * @returns {object} 诊断结果
 */
export function diagnoseNoise(answers) {
  // 1. 构建可搜索文本
  const searchableText = buildSearchableText(answers, questions)

  // 2. 优先级规则检查（高确定性场景优先）
  const priorityResult = applyPriorityRules(searchableText)

  // 3. keywordMap 评分
  const { scores, matchedKeywords } = scoreFromKeywordMap(searchableText)

  // 3.5 覆盖规则调整（处理 keywordMap 盲区/误判）
  overrideBarMusicIfEquipment(searchableText, scores)
  overrideSubwayVsTraffic(searchableText, scores)
  overrideWaterHammer(searchableText, scores)
  overrideLivestream(searchableText, scores)

  // 4. 确定 winner
  let winnerSubtype, winnerScore, winnerMatchedKeywords

  if (priorityResult) {
    // 优先级规则命中
    winnerSubtype = priorityResult.subtype
    winnerScore = scores[winnerSubtype] || 0
    // 如果优先级匹配但 keywordMap 没抓到分，给一个基础分
    if (winnerScore === 0) winnerScore = 15
    winnerMatchedKeywords = matchedKeywords[winnerSubtype] || []
  } else {
    // 从 scores 中找最高分
    const entries = Object.entries(scores).sort((a, b) => b[1] - a[1])
    if (entries.length === 0) {
      // 无任何匹配 → 返回不确定
      const cat = getCategoryById('unknown_low_frequency_noise')
      return {
        type: 'unknown_low_frequency_noise',
        label: cat?.name || '来源暂不明确',
        result: cat?.result || UNCERTAIN.result,
        score: 0,
        confidence: '低',
        matchedFactors: [UNCERTAIN.factorsDesc.default],
        sourceSubtype: null,
        sourceSubtypeName: '',
        categoryId: 'unknown_low_frequency_noise',
        secondarySubtypes: [],
        matchedKeywords: [],
        scores: {},
        debug: process.env.NODE_ENV !== 'production'
          ? { note: 'keywordMap 无任何匹配', searchableText: searchableText.slice(0, 200) }
          : null,
      }
    }

    // 检查 winner 是否是 unknown_noise，如果是且其他 subtype 有合理分数，则取第二名
    let topId = entries[0][0]
    let topScore = entries[0][1]

    if (topId === 'unknown_noise' && entries.length > 1) {
      const second = entries[1]
      if (second[1] >= 4) {
        // 有更具体的匹配，不用 unknown_noise
        topId = second[0]
        topScore = second[1]
      }
    }

    winnerSubtype = topId
    winnerScore = topScore
    winnerMatchedKeywords = matchedKeywords[winnerSubtype] || []
  }

  // 5. 类别信息
  const categoryId = getCategoryIdBySubtype(winnerSubtype)
  const category = getCategoryById(categoryId)
  const subtypeInfo = getSubtypeById(winnerSubtype)

  // 6. 类别加权加分（source/sound/pattern/time 匹配加分）
  const categoryBonus = getCategoryBonus(answers, categoryId)
  const totalScore = winnerScore + categoryBonus

  // 7. 复合噪声（secondarySubtypes）
  const secondary = priorityResult
    ? [] // 优先级规则命中时不做复合判断
    : findSecondarySubtypes(scores, winnerSubtype, winnerScore)

  // 8. 置信度
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1])
  const secondScore = sorted.length > 1 ? sorted[1][1] : 0

  const confidence = priorityResult
    ? priorityResult.confidence
    : calcConfidence(winnerScore, secondScore, winnerMatchedKeywords.length)

  // 9. 构建 result 文本
  const catResult = category?.result || UNCERTAIN.result

  // 10. matchedFactors
  const matchedFactors = buildMatchedFactors(category, subtypeInfo, winnerMatchedKeywords, confidence)

  // 11. 最终得分（含 categoryBonus）
  const finalScores = { ...scores }
  if (categoryBonus > 0) {
    finalScores[`${winnerSubtype}_category_bonus`] = categoryBonus
  }

  // 12. Debug
  const debug =
    process.env.NODE_ENV !== 'production'
      ? {
          searchableText: searchableText.slice(0, 300),
          scores,
          winner: winnerSubtype,
          winnerScore,
          categoryBonus,
          totalScore,
          secondScore,
          gap: winnerScore - secondScore,
          confidence,
          categoryId,
          secondarySubtypes: secondary,
          priorityResult: priorityResult ? 'yes' : 'no',
          matchedKeywords: winnerMatchedKeywords,
        }
      : null

  return {
    type: categoryId,
    label: category?.name || winnerSubtype,
    result: catResult,
    score: totalScore,
    confidence,
    matchedFactors,
    sourceSubtype: winnerSubtype,
    sourceSubtypeName: subtypeInfo?.name || '',
    categoryId,
    secondarySubtypes: secondary,
    matchedKeywords: winnerMatchedKeywords,
    scores: finalScores,
    debug,
  }
}
