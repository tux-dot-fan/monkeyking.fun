// 关卡数据（由 tools/level_build.py 生成；改关卡请改 Python 脚本）
export const LEVEL = {
 "id": "l51",
 "chapter": "ch46",
 "goalKind": "cabinet",
 "hero": "wukong",
 "name": {
  "zh": "46-2 · 隔板猜枚",
  "en": "46-2 · The Guessing Cabinet"
 },
 "theme": "caimei",
 "rank": [
  32000,
  20700,
  12300
 ],
 "reward": [
  "item.raggedrobe"
 ],
 "form": {
  "id": "wukong",
  "armor": true,
  "staff": true,
  "cloud": true,
  "name": {
   "zh": "孙悟空",
   "en": "Sun Wukong"
  }
 },
 "width": 134,
 "height": 18,
 "tiles": [
  "                                                                                                                                      ",
  "                                                                                                                                      ",
  "                                                                                                                                      ",
  "                                                                                                                                      ",
  "                                                                                                                                      ",
  "                                                                                                                                      ",
  "                                                                                                                                      ",
  "                                                                                                                                      ",
  "                                                                                                                                      ",
  "                                                                            ==== ===    ====                                          ",
  "                        ====      ===                                           ^                                  ====               ",
  "                                      ^                                                                                               ",
  "                                                   === ===   GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG  === ===                            ",
  "                   GGGGGGGGGGGGGGGGGGGGGGGGGGGGGG            ####################################          GGGGGGGGGGGGGGGGGGGGGGGGGGG",
  "GGGGGGGGGGGGGGGGGGG##############################            ####################################          ###########################",
  "#################################################            ####################################          ###########################",
  "################################################# ~~~~~~~~~~ #################################### ~~~~~~~~~###########################",
  "################################################# ~~~~~~~~~~ #################################### ~~~~~~~~~###########################"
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
    "zh": "J 挥金箍棒\\n猜枚斗法",
    "en": "J = swing the golden staff"
   }
  },
  {
   "type": "walker",
   "x": 8,
   "y": 12
  },
  {
   "type": "walker",
   "x": 11,
   "y": 12
  },
  {
   "type": "crate",
   "x": 13,
   "y": 12
  },
  {
   "type": "peach",
   "x": 13,
   "y": 11
  },
  {
   "type": "walker",
   "x": 15,
   "y": 12
  },
  {
   "type": "walker",
   "x": 23,
   "y": 11
  },
  {
   "type": "walker",
   "x": 26,
   "y": 11
  },
  {
   "type": "crate",
   "x": 28,
   "y": 11
  },
  {
   "type": "peach",
   "x": 28,
   "y": 10
  },
  {
   "type": "walker",
   "x": 30,
   "y": 11
  },
  {
   "type": "bamboo",
   "x": 33,
   "y": 11
  },
  {
   "type": "peach",
   "x": 35,
   "y": 8
  },
  {
   "type": "walker",
   "x": 37,
   "y": 11
  },
  {
   "type": "flyer",
   "x": 38,
   "y": 9
  },
  {
   "type": "walker",
   "x": 40,
   "y": 11
  },
  {
   "type": "walker",
   "x": 43,
   "y": 11
  },
  {
   "type": "jade",
   "x": 25,
   "y": 8
  },
  {
   "type": "checkpoint",
   "x": 45,
   "y": 12
  },
  {
   "type": "jade",
   "x": 52,
   "y": 10
  },
  {
   "type": "peach",
   "x": 56,
   "y": 10
  },
  {
   "type": "flyer",
   "x": 65,
   "y": 8
  },
  {
   "type": "walker",
   "x": 67,
   "y": 10
  },
  {
   "type": "walker",
   "x": 70,
   "y": 10
  },
  {
   "type": "walker",
   "x": 73,
   "y": 10
  },
  {
   "type": "crate",
   "x": 75,
   "y": 10
  },
  {
   "type": "peach",
   "x": 75,
   "y": 9
  },
  {
   "type": "walker",
   "x": 77,
   "y": 10
  },
  {
   "type": "bamboo",
   "x": 80,
   "y": 10
  },
  {
   "type": "peach",
   "x": 82,
   "y": 7
  },
  {
   "type": "walker",
   "x": 84,
   "y": 10
  },
  {
   "type": "flyer",
   "x": 85,
   "y": 8
  },
  {
   "type": "walker",
   "x": 87,
   "y": 10
  },
  {
   "type": "walker",
   "x": 90,
   "y": 10
  },
  {
   "type": "heart",
   "x": 72,
   "y": 8
  },
  {
   "type": "jade",
   "x": 77,
   "y": 7
  },
  {
   "type": "peach",
   "x": 89,
   "y": 7
  },
  {
   "type": "checkpoint",
   "x": 92,
   "y": 11
  },
  {
   "type": "peach",
   "x": 100,
   "y": 10
  },
  {
   "type": "jade",
   "x": 104,
   "y": 10
  },
  {
   "type": "flyer",
   "x": 112,
   "y": 9
  },
  {
   "type": "walker",
   "x": 114,
   "y": 11
  },
  {
   "type": "npc",
   "x": 111,
   "y": 12,
   "variant": "tudi",
   "lines": {
    "zh": "国王命抬出一只红漆大柜，藏物其中，要你师父猜。悟空早变作小虫钻进去了。",
    "en": "The King has a great red lacquer cabinet brought out with something hidden inside, for your master to guess. Wukong has already slipped in as a bug."
   }
  },
  {
   "type": "peach",
   "x": 117,
   "y": 12
  },
  {
   "type": "peach",
   "x": 118,
   "y": 12
  },
  {
   "type": "jade",
   "x": 116,
   "y": 8
  },
  {
   "type": "checkpoint",
   "x": 124,
   "y": 12
  },
  {
   "type": "heart",
   "x": 121,
   "y": 9
  },
  {
   "type": "sign",
   "x": 126,
   "y": 12,
   "text": {
    "zh": "车迟国 · 隔板猜枚",
    "en": "Cart-Slow Kingdom · The Guessing Cabinet"
   }
  },
  {
   "type": "goal",
   "x": 130,
   "y": 12
  },
  {
   "type": "tree",
   "x": 108,
   "y": 12
  },
  {
   "type": "tree",
   "x": 133,
   "y": 12
  }
 ]
};
