// 关卡数据（由 tools/level_build.py 生成，改关卡请改 Python 脚本）
export const TILE = 32;
export const VIEW = { w: 1024, h: 576 };
export const LEVELS = [
 {
  "id": "l1",
  "name": {
   "zh": "第一关 · 水帘洞",
   "en": "Level 1 · Water Curtain Cave"
  },
  "rank": [
   5600,
   4300,
   2900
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
     "en": "← → Move"
    }
   },
   {
    "type": "sign",
    "x": 8,
    "y": 13,
    "text": {
     "zh": "空格 跳跃（学艺后才有筋斗云）",
     "en": "Space to jump (cloud jump comes later)"
    }
   },
   {
    "type": "sign",
    "x": 13,
    "y": 13,
    "text": {
     "zh": "J 出拳打小妖",
     "en": "J to throw a punch"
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
     "zh": "孩儿们！跳过水帘，便是洞天福地！",
     "en": "Little ones! Leap the water curtain to find the blessed cave!"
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
     "zh": "踩妖怪头顶也能打败它",
     "en": "Stomp demons on the head to beat them"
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
     "zh": "大王回来啦！大王找到水帘洞啦！",
     "en": "The king is back! He found the Water Curtain Cave!"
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
     "zh": "水帘洞就在前面！",
     "en": "The Water Curtain Cave is just ahead!"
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
   "zh": "第二关 · 龙宫借宝",
   "en": "Level 2 · Dragon Palace"
  },
  "rank": [
   7000,
   5200,
   3600
  ],
  "form": {
   "id": "king",
   "armor": true,
   "staff": true,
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
   "                                                   ===                                                                                                ",
   "                                                                ===                  ^           ===                                                  ",
   "                 ===                           ===                 GGGGGGGGGGGGGGGGGGGGGGGGGGGGG      GGGGGGGGGGG                                     ",
   "                                 ^                                 #############################      ###########GGGG          ==                     ",
   "GGGGGGGGGGGGGGGG     GGGGGGGGGGGGGGGGGGGGGGGGG                     #############################      ###############GGGGGGGGG   GGGGGGGGGGGGGGGGGGGGG",
   "################     #########################                     #############################      ########################   #####################",
   "################~~~~~#########################~~~~~~~~~~~~~~~~~~~~~#############################~~~~~~########################~~~#####################",
   "################~~~~~#########################~~~~~~~~~~~~~~~~~~~~~#############################~~~~~~########################~~~#####################"
  ],
  "entities": [
   {
    "type": "player",
    "x": 2,
    "y": 13
   },
   {
    "type": "sign",
    "x": 4,
    "y": 13,
    "text": {
     "zh": "当心水坑！",
     "en": "Watch out for the water!"
    }
   },
   {
    "type": "peach",
    "x": 8,
    "y": 12
   },
   {
    "type": "peach",
    "x": 9,
    "y": 12
   },
   {
    "type": "npc",
    "x": 6,
    "y": 13,
    "variant": "tudi",
    "lines": {
     "zh": "前头水路漫长，大圣千万当心脚下！",
     "en": "The water road is long — watch your step, Great Sage!"
    },
    "voice": "npc_tudi"
   },
   {
    "type": "tree",
    "x": 12,
    "y": 13
   },
   {
    "type": "bamboo",
    "x": 14,
    "y": 13
   },
   {
    "type": "rock",
    "x": 11,
    "y": 13
   },
   {
    "type": "peach",
    "x": 18,
    "y": 10
   },
   {
    "type": "crate",
    "x": 24,
    "y": 13
   },
   {
    "type": "crate",
    "x": 25,
    "y": 13
   },
   {
    "type": "walker",
    "x": 30,
    "y": 13
   },
   {
    "type": "peach",
    "x": 36,
    "y": 11
   },
   {
    "type": "checkpoint",
    "x": 39,
    "y": 13
   },
   {
    "type": "sign",
    "x": 41,
    "y": 13,
    "text": {
     "zh": "筋斗云可以跳得更远",
     "en": "Cloud jump reaches further"
    }
   },
   {
    "type": "peach",
    "x": 48,
    "y": 11
   },
   {
    "type": "peach",
    "x": 52,
    "y": 9
   },
   {
    "type": "mover",
    "x": 56,
    "y": 9,
    "axis": "h",
    "range": 5,
    "speed": 75,
    "w": 3
   },
   {
    "type": "jade",
    "x": 58,
    "y": 6
   },
   {
    "type": "flyer",
    "x": 54,
    "y": 6
   },
   {
    "type": "flyer",
    "x": 67,
    "y": 7
   },
   {
    "type": "peach",
    "x": 65,
    "y": 10
   },
   {
    "type": "tree",
    "x": 69,
    "y": 11
   },
   {
    "type": "jade",
    "x": 71,
    "y": 10
   },
   {
    "type": "walker",
    "x": 74,
    "y": 11
   },
   {
    "type": "crate",
    "x": 77,
    "y": 11
   },
   {
    "type": "crate",
    "x": 78,
    "y": 11
   },
   {
    "type": "walker",
    "x": 82,
    "y": 11
   },
   {
    "type": "peach",
    "x": 88,
    "y": 10
   },
   {
    "type": "checkpoint",
    "x": 91,
    "y": 11
   },
   {
    "type": "peach",
    "x": 98,
    "y": 10
   },
   {
    "type": "flyer",
    "x": 99,
    "y": 7
   },
   {
    "type": "walker",
    "x": 106,
    "y": 11
   },
   {
    "type": "crate",
    "x": 109,
    "y": 11
   },
   {
    "type": "peach",
    "x": 110,
    "y": 10
   },
   {
    "type": "flyer",
    "x": 114,
    "y": 8
   },
   {
    "type": "bamboo",
    "x": 119,
    "y": 13
   },
   {
    "type": "peach",
    "x": 127,
    "y": 11
   },
   {
    "type": "walker",
    "x": 133,
    "y": 13
   },
   {
    "type": "npc",
    "x": 135,
    "y": 13,
    "variant": "kid_cheer",
    "lines": {
     "zh": "大王加油！龙宫就在前面！",
     "en": "Go on, Great Sage! The Dragon Palace is ahead!"
    },
    "voice": "npc_kid2"
   },
   {
    "type": "heart",
    "x": 136,
    "y": 11
   },
   {
    "type": "crate",
    "x": 138,
    "y": 13
   },
   {
    "type": "walker",
    "x": 140,
    "y": 13
   },
   {
    "type": "jade",
    "x": 142,
    "y": 11
   },
   {
    "type": "sign",
    "x": 144,
    "y": 13,
    "text": {
     "zh": "水帘洞就在前面！",
     "en": "The Water Curtain Cave is just ahead!"
    }
   },
   {
    "type": "goal",
    "x": 146,
    "y": 13
   },
   {
    "type": "tree",
    "x": 149,
    "y": 13
   }
  ]
 }
];
