// 关卡数据（由 tools/level_build.py 生成；改关卡请改 Python 脚本）
export const LEVEL = {
 "id": "l5",
 "chapter": "ch1",
 "goalKind": "saint",
 "name": {
  "zh": "2-4 · 得名悟空",
  "en": "2-4 · The Name Wukong"
 },
 "theme": "sea",
 "rank": [
  3000,
  2300,
  1600
 ],
 "reward": [
  "item.72"
 ],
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
 "width": 95,
 "height": 18,
 "tiles": [
  "                                                                                               ",
  "                                                                                               ",
  "                                                                                               ",
  "                                                                                               ",
  "                                                                                               ",
  "                                                                                               ",
  "                                                                  ^    GGGGGGGGGGGGGGGGGGGGGGGG",
  "                                                           GGGGGGGGGGGG########################",
  "                                                   ^       ####################################",
  "                                               GGGGGGGGGGGG####################################",
  "                                               ################################################",
  "                                   GGGGGGGGGGGG################################################",
  "                        ^          ############################################################",
  "                   GGGGGGGGGGGGGGGG############################################################",
  "GGGGGGGGGGGGGGGGGGG############################################################################",
  "###############################################################################################",
  "###############################################################################################",
  "###############################################################################################"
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
    "zh": "灵台方寸山",
    "en": "Spirit Terrace Mountain"
   }
  },
  {
   "type": "npc",
   "x": 9,
   "y": 13,
   "variant": "woodcutter",
   "lines": {
    "zh": "你要寻仙？这山便是灵台方寸山，山上有座斜月三星洞。",
    "en": "Seeking immortals? This is Spirit Terrace Mountain. The Cave of the Slanting Moon lies above."
   },
   "voice": "npc_wood"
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
   "type": "tree",
   "x": 22,
   "y": 12
  },
  {
   "type": "peach",
   "x": 28,
   "y": 12
  },
  {
   "type": "checkpoint",
   "x": 31,
   "y": 12
  },
  {
   "type": "crate",
   "x": 38,
   "y": 10
  },
  {
   "type": "peach",
   "x": 41,
   "y": 10
  },
  {
   "type": "jade",
   "x": 44,
   "y": 10
  },
  {
   "type": "bamboo",
   "x": 36,
   "y": 10
  },
  {
   "type": "peach",
   "x": 55,
   "y": 8
  },
  {
   "type": "peach",
   "x": 56,
   "y": 8
  },
  {
   "type": "crate",
   "x": 62,
   "y": 6
  },
  {
   "type": "peach",
   "x": 68,
   "y": 6
  },
  {
   "type": "checkpoint",
   "x": 72,
   "y": 5
  },
  {
   "type": "peach",
   "x": 77,
   "y": 5
  },
  {
   "type": "peach",
   "x": 78,
   "y": 5
  },
  {
   "type": "npc",
   "x": 80,
   "y": 5,
   "variant": "sage",
   "lines": {
    "zh": "你从东胜神洲来？进来罢。",
    "en": "You come from the Eastern Continent? Come in."
   },
   "voice": "npc_sage"
  },
  {
   "type": "jade",
   "x": 84,
   "y": 5
  },
  {
   "type": "heart",
   "x": 86,
   "y": 5
  },
  {
   "type": "tree",
   "x": 88,
   "y": 5
  },
  {
   "type": "bamboo",
   "x": 90,
   "y": 5
  },
  {
   "type": "sign",
   "x": 91,
   "y": 5,
   "text": {
    "zh": "斜月三星洞",
    "en": "Cave of the\nSlanting Moon"
   }
  },
  {
   "type": "goal",
   "x": 93,
   "y": 5
  }
 ]
};
