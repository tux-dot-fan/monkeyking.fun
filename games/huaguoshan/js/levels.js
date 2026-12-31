// 关卡数据（由 tools/level_build.py 生成，改关卡请改 Python 脚本）
export const TILE = 32;
export const VIEW = { w: 1024, h: 576 };
export const LEVELS = [
 {
  "id": "l1",
  "name": {
   "zh": "第一关 · 水帘洞",
   "en": "Level 1 · The Water Curtain Cave"
  },
  "theme": "mountain",
  "rank": [
   5600,
   4300,
   2900
  ],
  "reward": [
   "item.cave"
  ],
  "form": {
   "id": "stone",
   "armor": false,
   "staff": false,
   "cloud": false,
   "name": {
    "zh": "石猴",
    "en": "Stone Monkey"
   }
  },
  "width": 160,
  "height": 18,
  "tiles": [
   "                                                                                                                                                                ",
   "                                                                                                                                                                ",
   "                                                                                                                                                                ",
   "                                                                                                                                                                ",
   "                                                                                                                                                                ",
   "                                                                                                                                                                ",
   "                                                                                                                                                                ",
   "                                                                                                                                                                ",
   "                                                         ===                                                                                                    ",
   "                                                                                                                                                                ",
   "                                                     ===    GGGGGGGGGGG                                                                                         ",
   "                                                            ###########   ^                                                                                     ",
   "                          ===                    ===        ###########GGGGGGGGG                          GG    GG              === GGGGGGGG                    ",
   "                                      ^                     ####################                          ## ^  ##                  ########                    ",
   "GGGGGGGGGGGGGGGGGGGGGGGGG   GGGGGGGGGGGGGGGGGGGG            ####################GGGGG        GGGGGGGGGGGGG##GGGG##GGGGGGGGGGGGG     ########GGGGGGGGGGGGGGGGGGGG",
   "#########################   ####################            #########################        ##################################     ############################",
   "#########################~~~####################~~~~~~~~~~~~#########################~~~~~~~~##################################~~~~~############################",
   "#########################~~~####################~~~~~~~~~~~~#########################~~~~~~~~##################################~~~~~############################"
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
     "zh": "← → 移动",
     "en": "← →\nMove"
    }
   },
   {
    "type": "sign",
    "x": 8,
    "y": 13,
    "text": {
     "zh": "空格 跳跃\n（筋斗云以后再学）",
     "en": "Space = jump\n(cloud later)"
    }
   },
   {
    "type": "sign",
    "x": 13,
    "y": 13,
    "text": {
     "zh": "J 出拳打小妖",
     "en": "J = punch"
    }
   },
   {
    "type": "peach",
    "x": 16,
    "y": 12
   },
   {
    "type": "peach",
    "x": 17,
    "y": 12
   },
   {
    "type": "npc",
    "x": 5,
    "y": 13,
    "variant": "elder",
    "lines": {
     "zh": "石猴兄弟，跟我们到涧边玩耍罢！听说那瀑布后头，藏着个洞天福地呢。",
     "en": "Come bathe with us by the stream, brother! They say a blessed cave hides behind the waterfall."
    },
    "voice": "npc_elder"
   },
   {
    "type": "tree",
    "x": 20,
    "y": 13
   },
   {
    "type": "bamboo",
    "x": 21,
    "y": 13
   },
   {
    "type": "rock",
    "x": 19,
    "y": 13
   },
   {
    "type": "peach",
    "x": 26,
    "y": 10
   },
   {
    "type": "walker",
    "x": 33,
    "y": 13
   },
   {
    "type": "crate",
    "x": 35,
    "y": 13
   },
   {
    "type": "crate",
    "x": 36,
    "y": 13
   },
   {
    "type": "peach",
    "x": 40,
    "y": 10
   },
   {
    "type": "sign",
    "x": 42,
    "y": 13,
    "text": {
     "zh": "踩妖怪头顶\n也能打败它",
     "en": "Stomp demons\nto beat them"
    }
   },
   {
    "type": "checkpoint",
    "x": 44,
    "y": 13
   },
   {
    "type": "peach",
    "x": 50,
    "y": 11
   },
   {
    "type": "peach",
    "x": 54,
    "y": 9
   },
   {
    "type": "peach",
    "x": 58,
    "y": 7
   },
   {
    "type": "flyer",
    "x": 52,
    "y": 7
   },
   {
    "type": "jade",
    "x": 56,
    "y": 7
   },
   {
    "type": "tree",
    "x": 61,
    "y": 9
   },
   {
    "type": "crate",
    "x": 63,
    "y": 9
   },
   {
    "type": "crate",
    "x": 64,
    "y": 9
   },
   {
    "type": "walker",
    "x": 66,
    "y": 9
   },
   {
    "type": "jade",
    "x": 69,
    "y": 9
   },
   {
    "type": "peach",
    "x": 77,
    "y": 11
   },
   {
    "type": "checkpoint",
    "x": 82,
    "y": 13
   },
   {
    "type": "mover",
    "x": 85,
    "y": 12,
    "axis": "h",
    "range": 4,
    "speed": 70,
    "w": 3
   },
   {
    "type": "peach",
    "x": 88,
    "y": 9
   },
   {
    "type": "peach",
    "x": 89,
    "y": 9
   },
   {
    "type": "flyer",
    "x": 88,
    "y": 7
   },
   {
    "type": "walker",
    "x": 96,
    "y": 13
   },
   {
    "type": "bamboo",
    "x": 98,
    "y": 13
   },
   {
    "type": "walker",
    "x": 103,
    "y": 13
   },
   {
    "type": "crate",
    "x": 106,
    "y": 11
   },
   {
    "type": "crate",
    "x": 107,
    "y": 11
   },
   {
    "type": "flyer",
    "x": 110,
    "y": 8
   },
   {
    "type": "jade",
    "x": 113,
    "y": 10
   },
   {
    "type": "peach",
    "x": 116,
    "y": 12
   },
   {
    "type": "checkpoint",
    "x": 122,
    "y": 13
   },
   {
    "type": "peach",
    "x": 129,
    "y": 11
   },
   {
    "type": "peach",
    "x": 130,
    "y": 11
   },
   {
    "type": "flyer",
    "x": 129,
    "y": 6
   },
   {
    "type": "walker",
    "x": 136,
    "y": 11
   },
   {
    "type": "tree",
    "x": 138,
    "y": 11
   },
   {
    "type": "bamboo",
    "x": 141,
    "y": 13
   },
   {
    "type": "crate",
    "x": 142,
    "y": 13
   },
   {
    "type": "walker",
    "x": 144,
    "y": 13
   },
   {
    "type": "npc",
    "x": 148,
    "y": 13,
    "variant": "kid_cheer",
    "lines": {
     "zh": "谁敢跳进去，谁就是咱们的大王！",
     "en": "Whoever dares to leap through shall be our king!"
    },
    "voice": "npc_kid1"
   },
   {
    "type": "npc",
    "x": 150,
    "y": 13,
    "variant": "kid"
   },
   {
    "type": "heart",
    "x": 147,
    "y": 11
   },
   {
    "type": "flyer",
    "x": 149,
    "y": 8
   },
   {
    "type": "sign",
    "x": 152,
    "y": 13,
    "text": {
     "zh": "水帘洞\n就在前面！",
     "en": "The Water Curtain\nCave is ahead!"
    }
   },
   {
    "type": "tree",
    "x": 155,
    "y": 13
   },
   {
    "type": "goal",
    "x": 157,
    "y": 13
   }
  ]
 },
 {
  "id": "l2",
  "name": {
   "zh": "第二关 · 东海龙宫",
   "en": "Level 2 · The Dragon Palace"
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
 }
];
