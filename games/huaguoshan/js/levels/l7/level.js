// 关卡数据（由 tools/level_build.py 生成；改关卡请改 Python 脚本）
export const LEVEL = {
 "id": "l7",
 "chapter": "ch3",
 "goalKind": "palace",
 "name": {
  "zh": "3-2 · 四海献披挂",
  "en": "3-2 · The Four Seas Bring Raiment"
 },
 "theme": "underwater",
 "rank": [
  4400,
  3200,
  2100
 ],
 "reward": [
  "item.armor"
 ],
 "form": {
  "id": "staff",
  "armor": false,
  "staff": true,
  "cloud": true,
  "name": {
   "zh": "孙悟空",
   "en": "Sun Wukong"
  }
 },
 "width": 92,
 "height": 18,
 "tiles": [
  "                                                                                            ",
  "                                                                                            ",
  "                                                                                            ",
  "                                                                                            ",
  "                                                                                            ",
  "                                                                                            ",
  "                                                                                            ",
  "                                                                                            ",
  "                                                                                            ",
  "                                                                                            ",
  "                                                     ===          ===                       ",
  "                               ====                 ^                                       ",
  "                ===          ^             GGGGGGGGGGGGGGGGGG ===    GGGGGGGGGGGGGGGGGGGGGGG",
  "                    GGGGGGGGGGGGGGGGG      ##################        #######################",
  "GGGGGGGGGGGGGGG     #################      ##################        #######################",
  "###############     #################      ##################        #######################",
  "###############~~~~~#################~~~~~~##################~~~~~~~~#######################",
  "###############~~~~~#################~~~~~~##################~~~~~~~~#######################"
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
    "zh": "J 挥金箍棒\n可打碎珊瑚箱",
    "en": "J = swing the staff\nto smash crates"
   }
  },
  {
   "type": "npc",
   "x": 7,
   "y": 13,
   "variant": "turtle",
   "lines": {
    "zh": "大圣既取了宝，还缺一身披挂。请随我去后殿，三海龙王已在路上。",
    "en": "You have the weapon, Great Sage — but not the raiment. Come to the rear hall; the three Dragon Kings are on their way."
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
   "x": 12,
   "y": 13
  },
  {
   "type": "crate",
   "x": 13,
   "y": 13
  },
  {
   "type": "peach",
   "x": 17,
   "y": 10
  },
  {
   "type": "crate",
   "x": 23,
   "y": 12
  },
  {
   "type": "crate",
   "x": 24,
   "y": 12
  },
  {
   "type": "jade",
   "x": 29,
   "y": 12
  },
  {
   "type": "peach",
   "x": 33,
   "y": 9
  },
  {
   "type": "checkpoint",
   "x": 35,
   "y": 12
  },
  {
   "type": "mover",
   "x": 38,
   "y": 12,
   "axis": "h",
   "range": 4,
   "speed": 70,
   "w": 3
  },
  {
   "type": "peach",
   "x": 40,
   "y": 10
  },
  {
   "type": "crate",
   "x": 46,
   "y": 11
  },
  {
   "type": "crate",
   "x": 47,
   "y": 11
  },
  {
   "type": "jade",
   "x": 54,
   "y": 8
  },
  {
   "type": "crate",
   "x": 57,
   "y": 11
  },
  {
   "type": "heart",
   "x": 59,
   "y": 10
  },
  {
   "type": "peach",
   "x": 63,
   "y": 10
  },
  {
   "type": "jade",
   "x": 67,
   "y": 8
  },
  {
   "type": "checkpoint",
   "x": 72,
   "y": 11
  },
  {
   "type": "peach",
   "x": 74,
   "y": 11
  },
  {
   "type": "peach",
   "x": 75,
   "y": 11
  },
  {
   "type": "sign",
   "x": 77,
   "y": 11,
   "text": {
    "zh": "献甲台",
    "en": "Hall of Raiment"
   }
  },
  {
   "type": "npc",
   "x": 79,
   "y": 11,
   "variant": "dragonking",
   "lines": {
    "zh": "上仙请看：四海龙王特来献上披挂！",
    "en": "Behold, Great Sage: the Four Dragon Kings bring you raiment!"
   }
  },
  {
   "type": "npc",
   "x": 82,
   "y": 11,
   "variant": "dragonking_s",
   "lines": {
    "zh": "南海献上锁子黄金甲！",
    "en": "The Southern Sea brings the golden coat of mail!"
   }
  },
  {
   "type": "npc",
   "x": 84,
   "y": 11,
   "variant": "dragonking_w",
   "lines": {
    "zh": "西海献上凤翅紫金冠！",
    "en": "The Western Sea brings the phoenix-wing crown!"
   }
  },
  {
   "type": "npc",
   "x": 86,
   "y": 11,
   "variant": "dragonking_n",
   "lines": {
    "zh": "北海献上藕丝步云履！",
    "en": "The Northern Sea brings the cloud-walking boots!"
   }
  },
  {
   "type": "goal",
   "x": 89,
   "y": 11
  },
  {
   "type": "bamboo",
   "x": 70,
   "y": 11
  },
  {
   "type": "tree",
   "x": 76,
   "y": 11
  },
  {
   "type": "bamboo",
   "x": 87,
   "y": 11
  },
  {
   "type": "rock",
   "x": 88,
   "y": 11
  }
 ]
};
