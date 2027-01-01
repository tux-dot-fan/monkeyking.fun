// 关卡数据（由 tools/level_build.py 生成；改关卡请改 Python 脚本）
export const LEVEL = {
 "id": "l2",
 "chapter": "ch1",
 "goalKind": "pier",
 "name": {
  "zh": "2-1 · 怕死出海",
  "en": "2-1 · Fear of Death"
 },
 "theme": "sea",
 "rank": [
  2300,
  1700,
  1100
 ],
 "reward": [],
 "form": {
  "id": "seeker",
  "armor": false,
  "staff": false,
  "cloud": false,
  "name": {
   "zh": "寻道的美猴王",
   "en": "The Seeker"
  }
 },
 "width": 70,
 "height": 18,
 "tiles": [
  "                                                                      ",
  "                                                                      ",
  "                                                                      ",
  "                                                                      ",
  "                                                                      ",
  "                                                                      ",
  "                                                                      ",
  "                                                                      ",
  "                                                                      ",
  "                                                                      ",
  "                                                                      ",
  "                                                                      ",
  "                 ====             GGGGGGG                             ",
  "                           GGGGGGG#######                             ",
  "GGGGGGGGGGGGGGGGGGGGGGGGGGG##############GGGGGGGGGGGGGGGGGGGGGGGGGG   ",
  "###################################################################   ",
  "###################################################################   ",
  "###################################################################   "
 ],
 "entities": [
  {
   "type": "player",
   "x": 2,
   "y": 13
  },
  {
   "type": "npc",
   "x": 5,
   "y": 13,
   "variant": "kid",
   "lines": {
    "zh": "大王，您怎么哭了？",
    "en": "My king, why do you weep?"
   }
  },
  {
   "type": "sign",
   "x": 9,
   "y": 13,
   "text": {
    "zh": "← → 走 · 空格 跳",
    "en": "← → move\nSpace = jump"
   }
  },
  {
   "type": "peach",
   "x": 12,
   "y": 12
  },
  {
   "type": "peach",
   "x": 13,
   "y": 12
  },
  {
   "type": "peach",
   "x": 18,
   "y": 10
  },
  {
   "type": "crate",
   "x": 23,
   "y": 13
  },
  {
   "type": "peach",
   "x": 30,
   "y": 11
  },
  {
   "type": "peach",
   "x": 32,
   "y": 11
  },
  {
   "type": "peach",
   "x": 36,
   "y": 10
  },
  {
   "type": "jade",
   "x": 38,
   "y": 10
  },
  {
   "type": "checkpoint",
   "x": 43,
   "y": 13
  },
  {
   "type": "npc",
   "x": 47,
   "y": 13,
   "variant": "elder",
   "lines": {
    "zh": "大王此去，几时回来？",
    "en": "My king — when will you return?"
   }
  },
  {
   "type": "peach",
   "x": 52,
   "y": 12
  },
  {
   "type": "peach",
   "x": 53,
   "y": 12
  },
  {
   "type": "crate",
   "x": 56,
   "y": 13
  },
  {
   "type": "tree",
   "x": 58,
   "y": 13
  },
  {
   "type": "rock",
   "x": 60,
   "y": 13
  },
  {
   "type": "sign",
   "x": 62,
   "y": 13,
   "text": {
    "zh": "竹筏已备好",
    "en": "The raft is ready"
   }
  },
  {
   "type": "goal",
   "x": 66,
   "y": 13
  }
 ]
};
