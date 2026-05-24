/**
 * 噪声来源子类型库
 *
 * 每个子类型关联到 noiseCategories 中的一级分类。
 * 是 keywordMap、solutionLibrary、noiseCategories 之间的桥梁。
 */

export const noiseSubtypes = [
  // ================================================================
  // impact_structure — 楼上撞击声 / 结构传声
  // ================================================================
  {
    id: 'upstairs_impact_noise',
    name: '楼上脚步 / 跑跳 / 拖椅子声',
    categoryId: 'impact_structure',
  },

  // ================================================================
  // airborne_neighbor — 邻里空气声隔声问题
  // ================================================================
  {
    id: 'neighbor_airborne_noise',
    name: '隔壁说话 / 电视 / 音乐声',
    categoryId: 'airborne_neighbor',
  },

  // ================================================================
  // commercial_entertainment_noise — 商业娱乐噪声
  // ================================================================
  {
    id: 'bar_music_noise',
    name: '酒吧 / KTV / 商业音乐低频噪声',
    categoryId: 'commercial_entertainment_noise',
  },
  {
    id: 'gym_noise',
    name: '健身房 / 跑步机 / 器械撞击声',
    categoryId: 'commercial_entertainment_noise',
  },
  {
    id: 'chess_room_noise',
    name: '棋牌室 / 麻将馆噪声',
    categoryId: 'commercial_entertainment_noise',
  },
  {
    id: 'livestream_room_noise',
    name: '直播间 / 商业扩声噪声',
    categoryId: 'commercial_entertainment_noise',
  },

  // ================================================================
  // commercial_catering_noise — 商业餐饮与商铺设备噪声
  // ================================================================
  {
    id: 'restaurant_exhaust_noise',
    name: '餐饮排风 / 油烟机 / 厨房风机噪声',
    categoryId: 'commercial_catering_noise',
  },
  {
    id: 'cold_storage_noise',
    name: '冷库 / 压缩机噪声',
    categoryId: 'commercial_catering_noise',
  },
  {
    id: 'shop_hvac_noise',
    name: '商铺空调外机 / 新风设备噪声',
    categoryId: 'commercial_catering_noise',
  },

  // ================================================================
  // mechanical_equipment_noise — 建筑公共机电设备噪声
  // ================================================================
  {
    id: 'elevator_noise',
    name: '电梯噪声 / 电梯机房 / 电梯井道传声',
    categoryId: 'mechanical_equipment_noise',
  },
  {
    id: 'pump_room_noise',
    name: '水泵房噪声',
    categoryId: 'mechanical_equipment_noise',
  },
  {
    id: 'heating_machine_room_noise',
    name: '供暖机房 / 换热站 / 设备机房噪声',
    categoryId: 'mechanical_equipment_noise',
  },
  {
    id: 'hvac_outdoor_unit_noise',
    name: '空调外机噪声',
    categoryId: 'mechanical_equipment_noise',
  },
  {
    id: 'fan_noise',
    name: '风机 / 排风机 / 新风机噪声',
    categoryId: 'mechanical_equipment_noise',
  },
  {
    id: 'cooling_tower_noise',
    name: '冷却塔噪声',
    categoryId: 'mechanical_equipment_noise',
  },
  {
    id: 'transformer_noise',
    name: '变压器低频噪声',
    categoryId: 'mechanical_equipment_noise',
  },
  {
    id: 'generator_noise',
    name: '发电机噪声',
    categoryId: 'mechanical_equipment_noise',
  },
  {
    id: 'air_compressor_noise',
    name: '空压机噪声',
    categoryId: 'mechanical_equipment_noise',
  },
  {
    id: 'chiller_heatpump_noise',
    name: '冷水机组 / 热泵机组噪声',
    categoryId: 'mechanical_equipment_noise',
  },
  {
    id: 'boiler_noise',
    name: '锅炉 / 燃烧设备噪声',
    categoryId: 'mechanical_equipment_noise',
  },
  {
    id: 'sewage_lift_pump_noise',
    name: '污水提升泵 / 排污泵噪声',
    categoryId: 'mechanical_equipment_noise',
  },
  {
    id: 'fire_pump_noise',
    name: '消防泵噪声',
    categoryId: 'mechanical_equipment_noise',
  },
  {
    id: 'ups_power_room_noise',
    name: 'UPS / 配电房设备噪声',
    categoryId: 'mechanical_equipment_noise',
  },

  // ================================================================
  // household_appliance_noise — 住户室内设备 / 家用电器噪声
  // ================================================================
  {
    id: 'oxygen_concentrator_noise',
    name: '制氧机 / 呼吸机 / 家用医疗设备噪声',
    categoryId: 'household_appliance_noise',
  },
  {
    id: 'aquarium_pump_noise',
    name: '鱼缸泵 / 氧气泵 / 小型水泵噪声',
    categoryId: 'household_appliance_noise',
  },
  {
    id: 'washing_machine_noise',
    name: '洗衣机 / 脱水机噪声',
    categoryId: 'household_appliance_noise',
  },
  {
    id: 'dryer_noise',
    name: '烘干机噪声',
    categoryId: 'household_appliance_noise',
  },
  {
    id: 'blender_juicer_noise',
    name: '豆浆机 / 破壁机 / 榨汁机噪声',
    categoryId: 'household_appliance_noise',
  },
  {
    id: 'vacuum_cleaner_noise',
    name: '吸尘器 / 扫地机器人噪声',
    categoryId: 'household_appliance_noise',
  },
  {
    id: 'air_purifier_dehumidifier_noise',
    name: '空气净化器 / 除湿机 / 加湿器噪声',
    categoryId: 'household_appliance_noise',
  },
  {
    id: 'fridge_compressor_noise',
    name: '冰箱 / 冷柜压缩机噪声',
    categoryId: 'household_appliance_noise',
  },
  {
    id: 'home_ac_noise',
    name: '家用空调内机 / 外机噪声',
    categoryId: 'household_appliance_noise',
  },
  {
    id: 'home_treadmill_noise',
    name: '家用跑步机 / 健身器械噪声',
    categoryId: 'household_appliance_noise',
  },
  {
    id: 'computer_server_noise',
    name: '电脑主机 / NAS / 小型服务器风扇噪声',
    categoryId: 'household_appliance_noise',
  },
  {
    id: 'massage_chair_noise',
    name: '按摩椅 / 电动家具噪声',
    categoryId: 'household_appliance_noise',
  },

  // ================================================================
  // pipe_water_noise — 管道水流与给排水噪声
  // ================================================================
  {
    id: 'pipe_drainage_noise',
    name: '排水管 / 冲厕 / 水流声',
    categoryId: 'pipe_water_noise',
  },
  {
    id: 'water_hammer_noise',
    name: '水锤 / 管道敲击声',
    categoryId: 'pipe_water_noise',
  },

  // ================================================================
  // outdoor_traffic_noise — 交通与外部环境噪声
  // ================================================================
  {
    id: 'traffic_noise',
    name: '道路 / 高架 / 车流声',
    categoryId: 'outdoor_traffic_noise',
  },
  {
    id: 'rail_subway_noise',
    name: '铁路 / 地铁振动噪声',
    categoryId: 'outdoor_traffic_noise',
  },
  {
    id: 'aircraft_noise',
    name: '飞机噪声',
    categoryId: 'outdoor_traffic_noise',
  },

  // ================================================================
  // construction_noise — 施工装修噪声
  // ================================================================
  {
    id: 'renovation_noise',
    name: '装修施工噪声',
    categoryId: 'construction_noise',
  },
  {
    id: 'construction_site_noise',
    name: '工地施工噪声',
    categoryId: 'construction_noise',
  },

  // ================================================================
  // pet_animal_noise — 宠物与动物噪声
  // ================================================================
  {
    id: 'dog_barking_noise',
    name: '狗叫声',
    categoryId: 'pet_animal_noise',
  },
  {
    id: 'pet_running_noise',
    name: '宠物跑跳声',
    categoryId: 'pet_animal_noise',
  },

  // ================================================================
  // indoor_acoustic_problem — 室内回声 / 混响 / 吸声不足
  // ================================================================
  {
    id: 'indoor_echo_noise',
    name: '室内回声 / 混响偏大',
    categoryId: 'indoor_acoustic_problem',
  },

  // ================================================================
  // intentional_vibration_noise — 疑似人为共振设备 / 震动干扰噪声
  // ================================================================
  {
    id: 'resonance_speaker_noise',
    name: '疑似共振音响 / 震楼器 / 人为低频振动噪声',
    categoryId: 'intentional_vibration_noise',
  },

  // ================================================================
  // unknown_low_frequency_noise — 来源不明低频声（兜底）
  // ================================================================
  {
    id: 'unknown_noise',
    name: '来源暂不明确',
    categoryId: 'unknown_low_frequency_noise',
  },
]

/** 根据 subtypeId 查找 */
export function getSubtypeById(id) {
  return noiseSubtypes.find((s) => s.id === id) || null
}

/** 根据 categoryId 查找该分类下的所有子类型 */
export function getSubtypesByCategory(categoryId) {
  return noiseSubtypes.filter((s) => s.categoryId === categoryId)
}

/** 根据 subtypeId 获取对应的 categoryId */
export function getCategoryIdBySubtype(subtypeId) {
  const st = noiseSubtypes.find((s) => s.id === subtypeId)
  return st ? st.categoryId : 'unknown_low_frequency_noise'
}
