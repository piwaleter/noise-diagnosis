/**
 * 科普卡片数据
 *
 * 每张卡片通过 applicableRuleIds 与诊断类型关联，
 * 结果页根据匹配的诊断类型 ID 自动展示关联卡片。
 */

export const knowledgeCards = [
  {
    id: 'low_frequency_noise',
    title: '什么是低频噪声？',
    applicableRuleIds: ['low_frequency_equipment'],
    content:
      '低频噪声通常表现为嗡嗡声、轰鸣感、压迫感或轻微震动感。它不一定听起来很大，但容易让人烦躁、头胀或影响睡眠。低频问题有时用普通手机录音不明显，也不一定只看一个 dBA 数值就能判断。',
    actionTips: [
      '记录声音出现的具体时间和持续时间；',
      '如果夜间固定出现，尽量让物业在声音发生时到现场确认；',
      '如需检测，提前询问检测机构是否能做 1/3 倍频程或低频相关分析。',
    ],
  },
  {
    id: 'structure_borne',
    title: '什么是结构传声？',
    applicableRuleIds: ['impact_structure'],
    content:
      '结构传声是指声音或振动通过楼板、墙体、梁柱、管道等建筑结构传播。楼上脚步声、跑跳声、拖椅子声、重物落地声，常常属于这一类。它听起来可能像从天花板传来，但也可能通过墙体或管井绕路传播，所以不能只凭感觉直接定责。',
    actionTips: [
      '记录声音出现时是否与走动、拖动、敲击有关；',
      '录视频时尽量拍到时间、房间位置和声音过程；',
      '沟通时先说"声音现象"，不要一开始就说"一定是楼上"。',
    ],
  },
  {
    id: 'airborne_sound',
    title: '什么是空气声隔声问题？',
    applicableRuleIds: ['airborne_neighbor'],
    content:
      '空气声主要包括说话声、电视声、音乐声、吵闹声等。这类声音通常和墙体、门窗、缝隙、管井、门洞或装修隔声不足有关。如果能听清人声内容，往往说明空气声隔声可能存在问题。',
    actionTips: [
      '判断是否能听清说话内容，还是只能听到模糊声音；',
      '检查门缝、窗缝、管道井、插座孔等薄弱位置；',
      '如果是邻里声音，建议先通过物业协调，不要直接激化矛盾。',
    ],
  },
  {
    id: 'equipment_noise',
    title: '什么是设备噪声？',
    applicableRuleIds: ['low_frequency_equipment'],
    content:
      '水泵、电梯、风机、空调外机、排风设备、管道设备等都可能产生设备噪声。设备噪声有时不是从设备房直接传来，而是通过楼板、墙体、管道或支架传到住户家中，所以实际来源可能需要现场排查。',
    actionTips: [
      '记录声音是否与设备启动、停止时间有关；',
      '留意声音是否稳定、持续、有规律；',
      '如果怀疑设备噪声，建议让物业同步检查水泵房、电梯机房、风机、空调外机等设备运行状态。',
    ],
  },
  {
    id: 'noise_testing',
    title: '噪声检测不能只看一个 dBA 数值',
    applicableRuleIds: [],
    content:
      'dBA 是常见的噪声评价指标，但它对低频声音不够敏感。有些低频嗡嗡声、振动声，dBA 数值可能不高，但人仍然感觉明显不舒服。遇到低频、设备振动、夜间持续噪声时，建议关注频谱分析，尤其是 1/3 倍频程数据。',
    actionTips: [
      '找检测机构前，先说明声音类型和出现时间；',
      '询问是否支持夜间检测、1/3 倍频程分析或低频分析；',
      '不要只拿白天一次简单 dBA 测试作为最终判断。',
    ],
  },
  {
    id: 'evidence_communication',
    title: '先取证，再沟通，不要一开始就定责',
    applicableRuleIds: ['impact_structure', 'airborne_neighbor', 'outdoor_traffic', 'pipe_water_noise'],
    content:
      '邻里噪声最容易变成争吵。更稳妥的方法是先记录声音规律，再通过物业或第三方协助排查。对方不承认并不代表声音不存在，但也不建议在没有证据前直接指责某一户。',
    actionTips: [
      '连续记录 3-7 天，记录日期、开始时间、结束时间、声音类型和持续时间；',
      '录视频时尽量拍到手机时间和房间位置；',
      '声音出现时联系物业现场听；',
      '沟通时使用"疑似""可能""麻烦协助排查"等表达。',
    ],
  },
  {
    id: 'pipe_noise_tips',
    title: '管道噪声的常见位置和处理思路',
    applicableRuleIds: ['pipe_water_noise'],
    content:
      '管道噪声常来自排水管、上下水管、暖气管道等，声音通过管道本体或管道井内的空气传播。管道与楼板、墙体的刚性连接处是传声的关键路径。',
    actionTips: [
      '检查管道井门是否紧闭，管道井内是否有填充物；',
      '观察是否在楼上冲水、洗澡、使用洗衣机时出现；',
      '专业处理方式包括：管道隔声包覆、增加阻尼垫、管道井内填塞吸声材料。',
    ],
  },
  {
    id: 'traffic_noise_tips',
    title: '如何判断外部交通噪声的传入路径',
    applicableRuleIds: ['outdoor_traffic'],
    content:
      '交通噪声主要通过窗户、墙体、通风口、空调管道等位置传入室内。不同频率的噪声传播路径可能不同，低频部分更容易通过墙体结构传入。',
    actionTips: [
      '用手在窗框边感受是否有漏风，漏风处也是漏声处；',
      '开窗关窗对比是最直接的判断方法；',
      '不同朝向的房间声音大小不同，对比有助于确定主要传入方向。',
    ],
  },
  {
    id: 'reverberation_tips',
    title: '混响和隔音是两回事',
    applicableRuleIds: ['indoor_reverberation'],
    content:
      '混响是指声音在房间内反射后持续的现象，而隔音是指阻止声音在房间之间传播的能力。改善混响需要吸音处理（吸音板、地毯、软包），改善隔音需要隔声处理（密封、隔声层、质量墙面）。',
    actionTips: [
      '增加软装——地毯、窗帘、靠垫都能减少混响；',
      '优先处理声音第一反射点（你座位正对面的墙面）；',
      '书架、柜子等不规则表面也能帮助散射声音。',
    ],
  },
  {
    id: 'recording_log',
    title: '如何记录噪声日志',
    applicableRuleIds: ['unclear_need_recording'],
    content:
      '当噪声来源不明确时，记录噪声日志是最有效的第一步。连续几天的记录能帮助你发现声音规律，也为后续沟通或检测提供客观依据。',
    actionTips: [
      '每次记录：日期、开始时间、结束时间、声音描述、所在房间；',
      '标注当时你在做什么（静坐、睡觉、工作等）；',
      '记录开窗和关窗时声音是否有变化；',
      '如果可能，用手机录一段视频作为参考。',
    ],
  },
]

/** 默认展示的卡片 ID（当匹配不到足够卡片时） */
const DEFAULT_CARD_IDS = ['evidence_communication', 'noise_testing']

/**
 * 根据诊断类型 ID 获取要展示的科普卡片（最多 3 张）
 * @param {string} typeId - 匹配的诊断类型 ID
 * @returns {Array} 科普卡片数组
 */
export function getCardsForRule(typeId) {
  const matched = knowledgeCards.filter((card) =>
    card.applicableRuleIds.includes(typeId)
  )

  if (matched.length >= 2) {
    return matched.slice(0, 3)
  }

  const defaults = knowledgeCards.filter(
    (card) => DEFAULT_CARD_IDS.includes(card.id) && !matched.includes(card)
  )
  return [...matched, ...defaults].slice(0, 3)
}
