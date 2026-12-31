// 关卡数据（由 tools/level_build.py 生成；改关卡请改 Python 脚本）
export const LEVEL = {
 "id": "l4",
 "chapter": "ch1",
 "goalKind": "gate",
 "name": {
  "zh": "2-3 · 学人礼",
  "en": "2-3 · Among Men"
 },
 "theme": "town",
 "rank": [
  2500,
  1900,
  1300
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
 "width": 80,
 "height": 18,
 "tiles": [
  "                                                                                ",
  "                                                                                ",
  "                                                                                ",
  "                                                                                ",
  "                                                                                ",
  "                                                                                ",
  "                                                                                ",
  "                                                                                ",
  "                                                                                ",
  "                                                                                ",
  "                                                                                ",
  "                                            ====                                ",
  "                  ====            =====                            ====         ",
  "                               ^                            ^                   ",
  "GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
  "################################################################################",
  "################################################################################",
  "################################################################################"
 ],
 "entities": [
  {
   "type": "player",
   "x": 2,
   "y": 13
  },
  {
   "type": "sign",
   "x": 5,
   "y": 13,
   "text": {
    "zh": "← → 走 · 空格 跳",
    "en": "← → move\nSpace = jump"
   }
  },
  {
   "type": "npc",
   "x": 9,
   "y": 13,
   "variant": "kid",
   "lines": {
    "zh": "这人怎么穿着衣裳？",
    "en": "Why is a monkey in clothes?"
   }
  },
  {
   "type": "peach",
   "x": 13,
   "y": 12
  },
  {
   "type": "peach",
   "x": 14,
   "y": 12
  },
  {
   "type": "peach",
   "x": 19,
   "y": 10
  },
  {
   "type": "jade",
   "x": 21,
   "y": 10
  },
  {
   "type": "crate",
   "x": 25,
   "y": 13
  },
  {
   "type": "crate",
   "x": 26,
   "y": 13
  },
  {
   "type": "peach",
   "x": 36,
   "y": 10
  },
  {
   "type": "peach",
   "x": 37,
   "y": 10
  },
  {
   "type": "heart",
   "x": 41,
   "y": 13
  },
  {
   "type": "peach",
   "x": 45,
   "y": 9
  },
  {
   "type": "jade",
   "x": 47,
   "y": 9
  },
  {
   "type": "checkpoint",
   "x": 51,
   "y": 13
  },
  {
   "type": "npc",
   "x": 55,
   "y": 13,
   "variant": "tudi",
   "lines": {
    "zh": "客官可是要访道？往西去。",
    "en": "Seeking the Way, sir? Head west."
   }
  },
  {
   "type": "peach",
   "x": 63,
   "y": 12
  },
  {
   "type": "peach",
   "x": 64,
   "y": 12
  },
  {
   "type": "peach",
   "x": 68,
   "y": 10
  },
  {
   "type": "crate",
   "x": 72,
   "y": 13
  },
  {
   "type": "sign",
   "x": 74,
   "y": 13,
   "text": {
    "zh": "城门",
    "en": "City gate"
   }
  },
  {
   "type": "goal",
   "x": 77,
   "y": 13
  }
 ]
};
