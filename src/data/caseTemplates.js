/**
 * 案例模板库
 *
 * 用于记录典型噪声案例的测试数据、预期匹配结果和推理说明。
 * 不参与运行时逻辑，仅用于开发测试和回归验证。
 *
 * 每个案例包含模拟用户 answers 对象 + 预期分类 + 预期子类型，
 * 可在开发或修改规则引擎后批量测试诊断准确性。
 */

export const caseTemplates = [
  // ================================================================
  // 1–3: 商业娱乐噪声（高优先级匹配）
  // ================================================================
  {
    caseId: 'case_001_bar_folk_night',
    title: '民谣酒吧+共墙+夜间营业',
    rawDescription: '隔壁是民谣酒吧，跟酒店共用一面墙体，晚上开业的时候房间低频声音非常明显，无法睡觉。',
    expectedCategory: 'commercial_entertainment_noise',
    expectedSubtype: 'bar_music_noise',
    keywords: ['民谣酒吧', '共用墙体', '晚上', '低频', '无法睡觉'],
    reasoning: '民谣酒吧是强商业娱乐信号，加上共用墙体+晚上低频无法睡觉，应高置信度命中 bar_music_noise',
    answers: {
      source: { selectedOptions: ['隔壁邻居', '商铺/餐饮/娱乐场所'], otherText: '' },
      sound: { selectedOptions: ['嗡嗡声', '低频轰鸣声'], otherText: '' },
      pattern: { selectedOptions: ['晚上特别明显', '持续不断'], otherText: '' },
      time: { selectedOptions: ['晚上', '睡觉时最明显'], otherText: '' },
      supplement: '隔壁是民谣酒吧，跟酒店共用一面墙体，晚上开业低频声很明显，无法睡觉。',
    },
  },
  {
    caseId: 'case_002_ktv_low_freq',
    title: '楼下KTV低音炮震动',
    rawDescription: '楼下KTV每天晚上低频声音很大，低音炮震得地板都在抖。',
    expectedCategory: 'commercial_entertainment_noise',
    expectedSubtype: 'bar_music_noise',
    keywords: ['KTV', '低音炮', '低频', '晚上', '震动', '地板抖'],
    reasoning: 'KTV+低音炮是典型商业娱乐低频传声',
    answers: {
      source: { selectedOptions: ['楼下', '商铺/餐饮/娱乐场所'], otherText: '' },
      sound: { selectedOptions: ['低频轰鸣声', '震动感/身体能感觉到振动'], otherText: '' },
      pattern: { selectedOptions: ['晚上特别明显'], otherText: '' },
      time: { selectedOptions: ['晚上', '深夜'], otherText: '' },
      supplement: '楼下KTV每天晚上低音炮震得地板都在抖，低频声很大。',
    },
  },
  {
    caseId: 'case_003_livestream_night',
    title: '隔壁直播间夜间唱歌',
    rawDescription: '隔壁邻居晚上直播唱歌，用专业麦克风和音箱，隔音差能听得很清楚。',
    expectedCategory: 'commercial_entertainment_noise',
    expectedSubtype: 'livestream_room_noise',
    keywords: ['直播', '唱歌', '麦克风', '音箱', '隔音差', '晚上'],
    reasoning: '直播唱歌+专业设备+隔音差，属于商业扩声类噪声，但需与邻里空气声区分',
    answers: {
      source: { selectedOptions: ['隔壁邻居'], otherText: '' },
      sound: { selectedOptions: ['说话声/电视声/音乐声'], otherText: '' },
      pattern: { selectedOptions: ['晚上特别明显'], otherText: '' },
      time: { selectedOptions: ['晚上', '睡觉时最明显'], otherText: '' },
      supplement: '隔壁邻居晚上直播唱歌，用专业麦克风和音箱，隔音差听得很清楚。',
    },
  },

  // ================================================================
  // 4–5: 楼上撞击声 / 结构传声
  // ================================================================
  {
    caseId: 'case_004_upstairs_footsteps',
    title: '楼上脚步声+跑跳+小孩',
    rawDescription: '楼上每天早晚都有脚步声和小孩跑跳声，还有拖椅子的声音，咚咚响。',
    expectedCategory: 'impact_structure',
    expectedSubtype: 'upstairs_impact_noise',
    keywords: ['楼上', '脚步', '跑跳', '小孩', '拖椅子', '咚咚'],
    reasoning: '楼上+脚步声+跑跳+拖椅子+咚咚，典型的楼板撞击声匹配',
    answers: {
      source: { selectedOptions: ['楼上'], otherText: '' },
      sound: { selectedOptions: ['咚咚声/砰砰声', '脚步声/跑跳声', '拖椅子/家具摩擦声'], otherText: '' },
      pattern: { selectedOptions: ['人走动时明显', '突然冲击一下'], otherText: '' },
      time: { selectedOptions: ['晚上', '早上'], otherText: '' },
      supplement: '楼上早晚有脚步声和小孩跑跳，拖椅子咚咚响。',
    },
  },
  {
    caseId: 'case_005_upstairs_dropping',
    title: '楼上掉东西+弹珠声',
    rawDescription: '楼上经常晚上掉东西到地上，还有弹珠掉地上的声音，砰砰的。',
    expectedCategory: 'impact_structure',
    expectedSubtype: 'upstairs_impact_noise',
    keywords: ['楼上', '掉东西', '弹珠', '砰砰', '晚上'],
    reasoning: '楼上掉东西+弹珠声，典型楼板撞击声',
    answers: {
      source: { selectedOptions: ['楼上'], otherText: '' },
      sound: { selectedOptions: ['咚咚声/砰砰声', '弹珠声/物品掉落声'], otherText: '' },
      pattern: { selectedOptions: ['突然冲击一下'], otherText: '' },
      time: { selectedOptions: ['晚上'], otherText: '' },
      supplement: '楼上经常晚上掉东西，弹珠掉地上砰砰的。',
    },
  },

  // ================================================================
  // 6–7: 邻里空气声隔声问题
  // ================================================================
  {
    caseId: 'case_006_neighbor_talking',
    title: '隔壁说话声能听清内容',
    rawDescription: '隔壁邻居说话声听得一清二楚，看电视也能听到声音，隔音太差了。',
    expectedCategory: 'airborne_neighbor',
    expectedSubtype: 'neighbor_airborne_noise',
    keywords: ['隔壁', '说话', '电视', '隔音差', '听清'],
    reasoning: '能听清说话内容+电视声，典型空气声隔声不足',
    answers: {
      source: { selectedOptions: ['隔壁邻居'], otherText: '' },
      sound: { selectedOptions: ['说话声/电视声/音乐声'], otherText: '' },
      pattern: { selectedOptions: [], otherText: '' },
      time: { selectedOptions: ['晚上', '安静时才明显'], otherText: '' },
      supplement: '隔壁说话声听得一清二楚，看电视也能听到声音。',
    },
  },
  {
    caseId: 'case_007_corridor_door',
    title: '走廊说话声从门缝传入',
    rawDescription: '走廊里有人说话或者电梯厅有声音，从入户门门缝传进来很清楚。',
    expectedCategory: 'airborne_neighbor',
    expectedSubtype: 'neighbor_airborne_noise',
    keywords: ['走廊', '说话', '门缝', '入户门', '电梯厅'],
    reasoning: '走廊/电梯厅方向声音从门缝传入，属于空气声隔声问题',
    answers: {
      source: { selectedOptions: ['走廊/楼道/电梯厅', '门外/入户门方向'], otherText: '' },
      sound: { selectedOptions: ['说话声/电视声/音乐声'], otherText: '' },
      pattern: { selectedOptions: [], otherText: '' },
      time: { selectedOptions: ['安静时才明显'], otherText: '' },
      supplement: '走廊有人说话从门缝传进来很清楚。',
    },
  },

  // ================================================================
  // 8–9: 管道水流与给排水噪声
  // ================================================================
  {
    caseId: 'case_008_pipe_drainage',
    title: '楼上冲厕排水管声',
    rawDescription: '楼上冲厕所的时候排水管声音很大，哗啦哗啦的，卫生间吊顶里传来的。',
    expectedCategory: 'pipe_water_noise',
    expectedSubtype: 'pipe_drainage_noise',
    keywords: ['冲厕', '排水管', '卫生间', '吊顶', '楼上', '水声'],
    reasoning: '冲厕+排水管+卫生间吊顶，典型管道排水噪声',
    answers: {
      source: { selectedOptions: ['卫生间/厨房/管道'], otherText: '' },
      sound: { selectedOptions: ['水流声/排水声/管道声'], otherText: '' },
      pattern: { selectedOptions: ['用水/排水时明显'], otherText: '' },
      time: { selectedOptions: ['晚上', '全天都有'], otherText: '' },
      supplement: '楼上冲厕所排水管声音很大，卫生间吊顶里传来的。',
    },
  },
  {
    caseId: 'case_009_water_hammer',
    title: '管道水锤敲击声',
    rawDescription: '关水龙头的时候管道会发出砰砰的敲击声，有时候半夜也响。',
    expectedCategory: 'pipe_water_noise',
    expectedSubtype: 'water_hammer_noise',
    keywords: ['管道', '砰砰', '水龙头', '敲击', '水锤'],
    reasoning: '关水龙头管道砰砰响，典型水锤现象',
    answers: {
      source: { selectedOptions: ['卫生间/厨房/管道'], otherText: '' },
      sound: { selectedOptions: ['水流声/排水声/管道声'], otherText: '' },
      pattern: { selectedOptions: ['用水/排水时明显'], otherText: '' },
      time: { selectedOptions: ['晚上', '凌晨'], otherText: '' },
      supplement: '关水龙头时管道砰砰响。',
    },
  },

  // ================================================================
  // 10–11: 交通与外部环境噪声
  // ================================================================
  {
    caseId: 'case_010_traffic_road',
    title: '临马路高架车流声',
    rawDescription: '房间临马路和高架，白天晚上车流声不断，开窗特别明显。',
    expectedCategory: 'outdoor_traffic_noise',
    expectedSubtype: 'traffic_noise',
    keywords: ['马路', '高架', '车流', '开窗', '窗外'],
    reasoning: '临马路+高架+车流声+开窗明显，典型交通噪声',
    answers: {
      source: { selectedOptions: ['窗外/马路/小区外部'], otherText: '' },
      sound: { selectedOptions: ['车流声/喇叭声'], otherText: '' },
      pattern: { selectedOptions: ['车辆经过时明显'], otherText: '' },
      time: { selectedOptions: ['白天', '全天都有'], otherText: '' },
      supplement: '临马路和高架，车流声不断，开窗特别明显。',
    },
  },
  {
    caseId: 'case_011_subway_vibration',
    title: '地铁经过时震动',
    rawDescription: '地铁经过的时候房间能感觉到轻微震动，还有低频声音。',
    expectedCategory: 'outdoor_traffic_noise',
    expectedSubtype: 'rail_subway_noise',
    keywords: ['地铁', '震动', '低频', '经过'],
    reasoning: '地铁经过时震动+低频，轨道交通振动噪声',
    answers: {
      source: { selectedOptions: ['窗外/马路/小区外部'], otherText: '' },
      sound: { selectedOptions: ['震动感/身体能感觉到振动', '低频轰鸣声'], otherText: '' },
      pattern: { selectedOptions: ['一阵一阵'], otherText: '' },
      time: { selectedOptions: ['白天', '全天都有'], otherText: '' },
      supplement: '地铁经过时房间能感觉到轻微震动和低频声。',
    },
  },

  // ================================================================
  // 12–13: 建筑公共机电设备噪声
  // ================================================================
  {
    caseId: 'case_012_elevator_hum',
    title: '电梯运行嗡嗡声',
    rawDescription: '靠近电梯井的房间能听到电梯运行时的嗡嗡声，启动和停止时特别明显。',
    expectedCategory: 'mechanical_equipment_noise',
    expectedSubtype: 'elevator_noise',
    keywords: ['电梯井', '电梯', '嗡嗡', '启动', '停止'],
    reasoning: '电梯井相邻+嗡嗡声+启停明显，典型电梯噪声',
    answers: {
      source: { selectedOptions: ['设备房/水泵房/电梯井'], otherText: '' },
      sound: { selectedOptions: ['嗡嗡声', '电梯运行声'], otherText: '' },
      pattern: { selectedOptions: ['设备启动/停止时明显', '电梯运行时明显'], otherText: '' },
      time: { selectedOptions: ['全天都有', '安静时才明显'], otherText: '' },
      supplement: '电梯井旁边房间能听到电梯嗡嗡声，启停时明显。',
    },
  },
  {
    caseId: 'case_013_pump_room_hum',
    title: '地下室水泵房嗡嗡声',
    rawDescription: '楼下地下室水泵房24小时嗡嗡声，晚上特别明显，安静的时候很烦躁。',
    expectedCategory: 'mechanical_equipment_noise',
    expectedSubtype: 'pump_room_noise',
    keywords: ['地下室', '水泵房', '嗡嗡', '24小时', '晚上'],
    reasoning: '水泵房+24小时嗡嗡+晚上明显，典型水泵噪声',
    answers: {
      source: { selectedOptions: ['设备房/水泵房/电梯井', '地下室/车库'], otherText: '' },
      sound: { selectedOptions: ['嗡嗡声', '低频轰鸣声'], otherText: '' },
      pattern: { selectedOptions: ['持续不断'], otherText: '' },
      time: { selectedOptions: ['晚上', '安静时才明显'], otherText: '' },
      supplement: '楼下地下室水泵房24小时嗡嗡声。',
    },
  },

  // ================================================================
  // 14–16: P0 — 商业餐饮与设备噪声
  // ================================================================
  {
    caseId: 'case_014_restaurant_exhaust',
    title: '楼下餐厅排风机轰鸣',
    rawDescription: '楼下餐厅的排风机从中午开到晚上，轰鸣声很大，关了就不响了。',
    expectedCategory: 'commercial_catering_noise',
    expectedSubtype: 'restaurant_exhaust_noise',
    keywords: ['餐厅', '排风机', '轰鸣', '营业'],
    reasoning: '餐厅排风机运行轰鸣，与营业时间同步，属于餐饮设备噪声',
    answers: {
      source: { selectedOptions: ['商铺/餐饮/娱乐场所'], otherText: '' },
      sound: { selectedOptions: ['空调外机声/风机声', '嗡嗡声'], otherText: '' },
      pattern: { selectedOptions: ['设备启动/停止时明显', '持续不断'], otherText: '' },
      time: { selectedOptions: ['白天', '晚上'], otherText: '' },
      supplement: '楼下餐厅排风机中午开到晚上，轰鸣声很大。',
    },
  },
  {
    caseId: 'case_015_gym_jumping',
    title: '楼下健身房跳操+器械',
    rawDescription: '楼下健身房跳操的时候地板震动很大，还有杠铃砸地的声音。',
    expectedCategory: 'commercial_entertainment_noise',
    expectedSubtype: 'gym_noise',
    keywords: ['健身房', '跳操', '震动', '杠铃', '砸地'],
    reasoning: '健身房+跳操震动+杠铃砸地，属于商业娱乐器械撞击噪声',
    answers: {
      source: { selectedOptions: ['楼下', '商铺/餐饮/娱乐场所'], otherText: '' },
      sound: { selectedOptions: ['震动感/身体能感觉到振动', '咚咚声/砰砰声'], otherText: '' },
      pattern: { selectedOptions: ['一阵一阵', '晚上特别明显'], otherText: '' },
      time: { selectedOptions: ['晚上'], otherText: '' },
      supplement: '楼下健身房跳操时地板震动大，杠铃砸地响。',
    },
  },
  {
    caseId: 'case_016_cold_storage',
    title: '商铺冷库压缩机噪声',
    rawDescription: '楼下超市冷库的压缩机一直在响，嗡嗡的，晚上特别清楚。',
    expectedCategory: 'commercial_catering_noise',
    expectedSubtype: 'cold_storage_noise',
    keywords: ['冷库', '压缩机', '嗡嗡', '超市', '晚上'],
    reasoning: '冷库压缩机持续嗡嗡，属于商铺设备商业餐饮噪声',
    answers: {
      source: { selectedOptions: ['商铺/餐饮/娱乐场所'], otherText: '' },
      sound: { selectedOptions: ['嗡嗡声', '低频轰鸣声'], otherText: '' },
      pattern: { selectedOptions: ['持续不断'], otherText: '' },
      time: { selectedOptions: ['晚上', '安静时才明显'], otherText: '' },
      supplement: '楼下超市冷库压缩机嗡嗡响。',
    },
  },

  // ================================================================
  // 17–19: P0 — 住户室内设备噪声（家用电器）
  // ================================================================
  {
    caseId: 'case_017_oxygen_machine',
    title: '邻居制氧机夜间运行',
    rawDescription: '隔壁老人晚上用制氧机，风机嗡嗡的声音通过墙体传过来，影响睡觉。',
    expectedCategory: 'household_appliance_noise',
    expectedSubtype: 'oxygen_concentrator_noise',
    keywords: ['制氧机', '晚上', '嗡嗡', '风机', '墙体'],
    reasoning: '制氧机运行嗡嗡通过墙体传声，属家用医疗设备噪声，注意不可建议停用设备',
    answers: {
      source: { selectedOptions: ['隔壁邻居'], otherText: '' },
      sound: { selectedOptions: ['嗡嗡声', '空调外机声/风机声'], otherText: '' },
      pattern: { selectedOptions: ['持续不断'], otherText: '' },
      time: { selectedOptions: ['晚上', '睡觉时最明显'], otherText: '' },
      supplement: '隔壁老人晚上用制氧机，风机嗡嗡声通过墙体传过来。',
    },
  },
  {
    caseId: 'case_018_aquarium_pump',
    title: '鱼缸泵嗡嗡声',
    rawDescription: '家里鱼缸的过滤泵一直嗡嗡响，隔壁房间也能听到，晚上很烦。',
    expectedCategory: 'household_appliance_noise',
    expectedSubtype: 'aquarium_pump_noise',
    keywords: ['鱼缸', '过滤泵', '嗡嗡', '家里'],
    reasoning: '鱼缸泵持续嗡嗡，属家用设备噪声',
    answers: {
      source: { selectedOptions: ['自己房间内'], otherText: '' },
      sound: { selectedOptions: ['嗡嗡声'], otherText: '' },
      pattern: { selectedOptions: ['持续不断'], otherText: '' },
      time: { selectedOptions: ['晚上', '安静时才明显'], otherText: '' },
      supplement: '家里鱼缸过滤泵嗡嗡响，隔壁房间也能听到。',
    },
  },
  {
    caseId: 'case_019_washing_machine',
    title: '楼上洗衣机脱水震动',
    rawDescription: '楼上洗衣机脱水的时候震动很大，轰隆轰隆的，整面墙都在震。',
    expectedCategory: 'household_appliance_noise',
    expectedSubtype: 'washing_machine_noise',
    keywords: ['楼上', '洗衣机', '脱水', '震动', '轰隆'],
    reasoning: '楼上洗衣机脱水震动轰隆，属家用电器结构传声',
    answers: {
      source: { selectedOptions: ['楼上'], otherText: '' },
      sound: { selectedOptions: ['震动感/身体能感觉到振动', '低频轰鸣声'], otherText: '' },
      pattern: { selectedOptions: ['设备启动/停止时明显'], otherText: '' },
      time: { selectedOptions: ['晚上', '白天'], otherText: '' },
      supplement: '楼上洗衣机脱水震动很大，轰隆轰隆的。',
    },
  },

  // ================================================================
  // 20–21: 其他分类（室内混响 + 施工装修）
  // ================================================================
  {
    caseId: 'case_020_indoor_echo',
    title: '房间空旷回声大',
    rawDescription: '刚搬进新家，房间空荡荡的，说话有回音，拍手能听到余音。',
    expectedCategory: 'indoor_acoustic_problem',
    expectedSubtype: 'indoor_echo_noise',
    keywords: ['回音', '空旷', '说话', '余音', '空'],
    reasoning: '房间空+说话有回音+拍手有余音，典型室内混响问题',
    answers: {
      source: { selectedOptions: ['自己房间内'], otherText: '' },
      sound: { selectedOptions: ['房间回声大/说话有回音'], otherText: '' },
      pattern: { selectedOptions: [], otherText: '' },
      time: { selectedOptions: [], otherText: '' },
      supplement: '房间空荡荡的，说话有回音。',
    },
  },
  {
    caseId: 'case_021_renovation_drill',
    title: '邻居装修电钻敲墙',
    rawDescription: '楼上装修，电钻和敲墙声从早上开始，白天一直持续。',
    expectedCategory: 'construction_noise',
    expectedSubtype: 'renovation_noise',
    keywords: ['装修', '电钻', '敲墙', '白天'],
    reasoning: '装修电钻敲墙+白天持续，典型施工装修噪声',
    answers: {
      source: { selectedOptions: ['楼上', '工地/装修现场'], otherText: '' },
      sound: { selectedOptions: ['电钻/敲墙/装修声'], otherText: '' },
      pattern: { selectedOptions: ['白天工作时间明显'], otherText: '' },
      time: { selectedOptions: ['白天', '早上'], otherText: '' },
      supplement: '楼上装修电钻敲墙声从早到晚。',
    },
  },
]

/**
 * 获取所有案例的 ID 列表
 */
export function getCaseIds() {
  return caseTemplates.map((c) => c.caseId)
}

/**
 * 根据案例 ID 查找案例
 */
export function getCaseById(caseId) {
  return caseTemplates.find((c) => c.caseId === caseId) || null
}

/**
 * 根据期望分类筛选案例
 */
export function getCasesByCategory(categoryId) {
  return caseTemplates.filter((c) => c.expectedCategory === categoryId)
}
