// 关卡数据（由 tools/level_build.py 生成；改关卡请改 Python 脚本）
export const LEVEL = {
 "id": "l6",
 "chapter": "ch2",
 "goalKind": "palace",
 "name": {
  "zh": "3-1 · 东海龙宫",
  "en": "3-1 · The Dragon Palace"
 },
 "theme": "underwater",
 "rank": [
  6800,
  5000,
  3400
 ],
 "reward": [
  "item.staff",
  "item.armor"
 ],
 "form": {
  "id": "cloud",
  "armor": false,
  "staff": false,
  "cloud": true,
  "name": {
   "zh": "美猴王",
   "en": "Handsome Monkey King"
  }
 },
 "width": 150,
 "height": 18,
 "tiles": [
  "                                                                                                                                                      ",
  "                                                                                                                                                      ",
  "                                                                                                                                                      ",
  "                                                                                                                                                      ",
  "                                                                                                                                                      ",
  "                                                                                                                                                      ",
  "                                                                                                                                                      ",
  "                                                                                                                                                      ",
  "                                                                                                                                                      ",
  "                                                                                                                                                      ",
  "                                                         ===                                                  ===      GGGGGG                         ",
  "                        ===                                    ^                                 ===                   ######              ^          ",
  "                                   ^              GGGGGGGGGGGGGGGGGGGGG         === ===                   ===    GGGGGG######GGGGGGGGGGGGGGGGGGGGGGGGG",
  "                     GGGGGGGGGGGGGGGGGGGGGG       #####################                                          #####################################",
  "GGGGGGGGGGGGGGGGGGGGG######################       #####################GGGGGGGG        GGGGGGGGGGGGGGGGGG        #####################################",
  "###########################################       #############################        ##################        #####################################",
  "###########################################~~~~~~~#############################~~~~~~~~##################~~~~~~~~#####################################",
  "###########################################~~~~~~~#############################~~~~~~~~##################~~~~~~~~#####################################"
 ],
 "entities": [
  {
   "type": "player",
   "x": 2,
   "y": 13
  },
  {
   "type": "sign",
   "x": 3,
   "y": 13,
   "text": {
    "zh": "← → 移动\n空格 跳跃",
    "en": "Move ← →\nSpace = jump"
   }
  },
  {
   "type": "npc",
   "x": 5,
   "y": 13,
   "variant": "turtle",
   "lines": {
    "zh": "大圣请随我来，龙王正在水晶宫里相候！",
    "en": "Please follow me, Great Sage. The Dragon King awaits in the crystal palace!"
   },
   "voice": "npc_turtle"
  },
  {
   "type": "peach",
   "x": 9,
   "y": 12
  },
  {
   "type": "peach",
   "x": 10,
   "y": 12
  },
  {
   "type": "crate",
   "x": 12,
   "y": 13
  },
  {
   "type": "sign",
   "x": 14,
   "y": 13,
   "text": {
    "zh": "空中再按空格\n= 筋斗云",
    "en": "Press again\nin the air\n= cloud jump"
   }
  },
  {
   "type": "walker",
   "x": 17,
   "y": 13
  },
  {
   "type": "peach",
   "x": 25,
   "y": 9
  },
  {
   "type": "walker",
   "x": 29,
   "y": 12
  },
  {
   "type": "crate",
   "x": 32,
   "y": 12
  },
  {
   "type": "peach",
   "x": 38,
   "y": 12
  },
  {
   "type": "checkpoint",
   "x": 40,
   "y": 12
  },
  {
   "type": "mover",
   "x": 44,
   "y": 12,
   "axis": "h",
   "range": 4,
   "speed": 70,
   "w": 3
  },
  {
   "type": "peach",
   "x": 46,
   "y": 10
  },
  {
   "type": "peach",
   "x": 47,
   "y": 10
  },
  {
   "type": "flyer",
   "x": 46,
   "y": 8
  },
  {
   "type": "walker",
   "x": 54,
   "y": 11
  },
  {
   "type": "jade",
   "x": 58,
   "y": 8
  },
  {
   "type": "flyer",
   "x": 61,
   "y": 8
  },
  {
   "type": "crate",
   "x": 66,
   "y": 11
  },
  {
   "type": "crate",
   "x": 67,
   "y": 11
  },
  {
   "type": "peach",
   "x": 69,
   "y": 10
  },
  {
   "type": "checkpoint",
   "x": 74,
   "y": 13
  },
  {
   "type": "peach",
   "x": 81,
   "y": 10
  },
  {
   "type": "peach",
   "x": 85,
   "y": 10
  },
  {
   "type": "flyer",
   "x": 90,
   "y": 9
  },
  {
   "type": "flyer",
   "x": 95,
   "y": 7
  },
  {
   "type": "walker",
   "x": 93,
   "y": 13
  },
  {
   "type": "peach",
   "x": 98,
   "y": 9
  },
  {
   "type": "crate",
   "x": 101,
   "y": 13
  },
  {
   "type": "flyer",
   "x": 103,
   "y": 8
  },
  {
   "type": "checkpoint",
   "x": 104,
   "y": 13
  },
  {
   "type": "peach",
   "x": 107,
   "y": 10
  },
  {
   "type": "jade",
   "x": 111,
   "y": 8
  },
  {
   "type": "flyer",
   "x": 109,
   "y": 7
  },
  {
   "type": "walker",
   "x": 115,
   "y": 11
  },
  {
   "type": "crate",
   "x": 117,
   "y": 11
  },
  {
   "type": "peach",
   "x": 121,
   "y": 9
  },
  {
   "type": "walker",
   "x": 128,
   "y": 11
  },
  {
   "type": "walker",
   "x": 132,
   "y": 11
  },
  {
   "type": "heart",
   "x": 130,
   "y": 10
  },
  {
   "type": "crate",
   "x": 134,
   "y": 11
  },
  {
   "type": "npc",
   "x": 137,
   "y": 11,
   "variant": "turtle",
   "lines": {
    "zh": "水晶宫就在前面！大圣当心海胆和礁石！",
    "en": "The crystal palace is just ahead! Mind the sea urchins and the reefs!"
   },
   "voice": "npc_turtle2"
  },
  {
   "type": "jade",
   "x": 143,
   "y": 10
  },
  {
   "type": "sign",
   "x": 141,
   "y": 11,
   "text": {
    "zh": "水晶宫到了！\n龙王在里面",
    "en": "The Crystal Palace\nThe King is in"
   }
  },
  {
   "type": "goal",
   "x": 146,
   "y": 11
  },
  {
   "type": "tree",
   "x": 14,
   "y": 13
  },
  {
   "type": "bamboo",
   "x": 18,
   "y": 13
  },
  {
   "type": "rock",
   "x": 19,
   "y": 13
  },
  {
   "type": "bamboo",
   "x": 22,
   "y": 12
  },
  {
   "type": "tree",
   "x": 27,
   "y": 12
  },
  {
   "type": "rock",
   "x": 40,
   "y": 12
  },
  {
   "type": "tree",
   "x": 52,
   "y": 11
  },
  {
   "type": "bamboo",
   "x": 68,
   "y": 11
  },
  {
   "type": "tree",
   "x": 73,
   "y": 13
  },
  {
   "type": "bamboo",
   "x": 77,
   "y": 13
  },
  {
   "type": "bamboo",
   "x": 89,
   "y": 13
  },
  {
   "type": "tree",
   "x": 99,
   "y": 13
  },
  {
   "type": "bamboo",
   "x": 126,
   "y": 11
  },
  {
   "type": "tree",
   "x": 131,
   "y": 11
  },
  {
   "type": "rock",
   "x": 149,
   "y": 11
  },
  {
   "type": "bamboo",
   "x": 148,
   "y": 11
  }
 ]
};
