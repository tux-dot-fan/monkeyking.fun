// 关卡数据（由 tools/level_build.py 生成；改关卡请改 Python 脚本）
export const LEVEL = {
 "id": "l6",
 "chapter": "ch3",
 "goalKind": "palace",
 "name": {
  "zh": "3-1 · 东海龙宫",
  "en": "3-1 · The Dragon Palace"
 },
 "theme": "underwater",
 "rank": [
  5200,
  3800,
  2500
 ],
 "reward": [
  "item.staff"
 ],
 "form": {
  "id": "cloud",
  "armor": false,
  "staff": false,
  "cloud": true,
  "name": {
   "zh": "孙悟空",
   "en": "Sun Wukong"
  }
 },
 "width": 114,
 "height": 18,
 "tiles": [
  "                                                                                                                  ",
  "                                                                                                                  ",
  "                                                                                                                  ",
  "                                                                                                                  ",
  "                                                                                                                  ",
  "                                                                                                                  ",
  "                                                                                                                  ",
  "                                                                                                                  ",
  "                                                                                                                  ",
  "                                                                                                                  ",
  "                                                           ===                  ===       GGGGGGG                 ",
  "                           ===                          ^                                 #######     ^           ",
  "                    ===           ^               GGGGGGGGGGGGGGGGG         ===    GGGGGGG#######GGGGGGGGGGGGGGGGG",
  "                        GGGGGGGGGGGGGGGGGG        #################                ###############################",
  "GGGGGGGGGGGGGGGGGGG     ##################        #################GGGGGGGG        ###############################",
  "###################     ##################        #########################        ###############################",
  "###################~~~~~##################~~~~~~~~#########################~~~~~~~~###############################",
  "###################~~~~~##################~~~~~~~~#########################~~~~~~~~###############################"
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
   "x": 6,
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
   "x": 10,
   "y": 12
  },
  {
   "type": "peach",
   "x": 11,
   "y": 12
  },
  {
   "type": "crate",
   "x": 13,
   "y": 13
  },
  {
   "type": "sign",
   "x": 15,
   "y": 13,
   "text": {
    "zh": "空中再按空格\n= 筋斗云",
    "en": "Press again\nin the air\n= cloud jump"
   }
  },
  {
   "type": "peach",
   "x": 21,
   "y": 10
  },
  {
   "type": "peach",
   "x": 28,
   "y": 9
  },
  {
   "type": "crate",
   "x": 31,
   "y": 12
  },
  {
   "type": "peach",
   "x": 37,
   "y": 12
  },
  {
   "type": "checkpoint",
   "x": 39,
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
   "type": "jade",
   "x": 47,
   "y": 9
  },
  {
   "type": "crate",
   "x": 53,
   "y": 11
  },
  {
   "type": "jade",
   "x": 60,
   "y": 8
  },
  {
   "type": "peach",
   "x": 63,
   "y": 11
  },
  {
   "type": "crate",
   "x": 64,
   "y": 11
  },
  {
   "type": "checkpoint",
   "x": 65,
   "y": 11
  },
  {
   "type": "checkpoint",
   "x": 69,
   "y": 13
  },
  {
   "type": "peach",
   "x": 72,
   "y": 13
  },
  {
   "type": "peach",
   "x": 77,
   "y": 10
  },
  {
   "type": "jade",
   "x": 81,
   "y": 8
  },
  {
   "type": "peach",
   "x": 92,
   "y": 9
  },
  {
   "type": "heart",
   "x": 99,
   "y": 10
  },
  {
   "type": "crate",
   "x": 100,
   "y": 11
  },
  {
   "type": "jade",
   "x": 104,
   "y": 10
  },
  {
   "type": "npc",
   "x": 106,
   "y": 11,
   "variant": "turtle",
   "lines": {
    "zh": "水晶宫就在前面！大圣当心海胆和礁石！",
    "en": "The crystal palace is just ahead! Mind the sea urchins and the reefs!"
   },
   "voice": "npc_turtle2"
  },
  {
   "type": "sign",
   "x": 108,
   "y": 11,
   "text": {
    "zh": "水晶宫到了！\n龙王在里面",
    "en": "The Crystal Palace\nThe King is in"
   }
  },
  {
   "type": "goal",
   "x": 111,
   "y": 11
  },
  {
   "type": "tree",
   "x": 14,
   "y": 13
  },
  {
   "type": "bamboo",
   "x": 17,
   "y": 13
  },
  {
   "type": "rock",
   "x": 18,
   "y": 13
  },
  {
   "type": "bamboo",
   "x": 25,
   "y": 12
  },
  {
   "type": "tree",
   "x": 29,
   "y": 12
  },
  {
   "type": "rock",
   "x": 35,
   "y": 12
  },
  {
   "type": "tree",
   "x": 51,
   "y": 11
  },
  {
   "type": "bamboo",
   "x": 62,
   "y": 11
  },
  {
   "type": "rock",
   "x": 66,
   "y": 11
  },
  {
   "type": "tree",
   "x": 68,
   "y": 13
  },
  {
   "type": "bamboo",
   "x": 73,
   "y": 13
  },
  {
   "type": "bamboo",
   "x": 85,
   "y": 11
  },
  {
   "type": "tree",
   "x": 88,
   "y": 11
  },
  {
   "type": "bamboo",
   "x": 94,
   "y": 9
  },
  {
   "type": "rock",
   "x": 95,
   "y": 9
  },
  {
   "type": "bamboo",
   "x": 98,
   "y": 11
  },
  {
   "type": "tree",
   "x": 103,
   "y": 11
  },
  {
   "type": "rock",
   "x": 112,
   "y": 11
  }
 ]
};
