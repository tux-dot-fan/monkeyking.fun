// 关卡数据（由 tools/level_build.py 生成；改关卡请改 Python 脚本）
export const LEVEL = {
 "id": "l2",
 "chapter": "ch1",
 "name": {
  "zh": "第二关 · 漂洋过海",
  "en": "Level 2 · Across the Sea"
 },
 "theme": "sea",
 "rank": [
  6200,
  4600,
  3200
 ],
 "reward": [
  "item.72",
  "item.cloud"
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
 "width": 155,
 "height": 18,
 "tiles": [
  "                                                                                                                                                           ",
  "                                                                                                                                                           ",
  "                                                                                                                                                           ",
  "                                                                                                                                                           ",
  "                                                                                                                                                           ",
  "                                                                                                                           ^                               ",
  "                                                                                                               GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG",
  "                                                                                                               ############################################",
  "                                                                                                         GGGGGG############################################",
  "                                                                                                ^        ##################################################",
  "                                                                                     GGGGGGGGGGGGGGGGGGGG##################################################",
  "                                                                                 ^   ######################################################################",
  "                                                                   ^       GGGGGGGGGG######################################################################",
  "                                                               GGGGGGGGGGGG################################################################################",
  "GGGGGGGGGGGGGGG ====  ====  ====  ====  ==== ===GGGGGGGGGGGGGGG############################################################################################",
  "###############                                 ###########################################################################################################",
  "###############~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~###########################################################################################################",
  "###############~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~###########################################################################################################"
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
    "zh": "← → 移动 · 空格 跳跃",
    "en": "← → move\nSpace = jump"
   }
  },
  {
   "type": "npc",
   "x": 6,
   "y": 13,
   "variant": "kid",
   "lines": {
    "zh": "大王，竹筏扎好啦！",
    "en": "The raft is ready, my king!"
   }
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
   "type": "peach",
   "x": 12,
   "y": 11
  },
  {
   "type": "peach",
   "x": 13,
   "y": 11
  },
  {
   "type": "sign",
   "x": 12,
   "y": 13,
   "text": {
    "zh": "竹筏会漂\n看准了再跳",
    "en": "Rafts drift —\ntime your jump"
   }
  },
  {
   "type": "rock",
   "x": 1,
   "y": 13
  },
  {
   "type": "bamboo",
   "x": 8,
   "y": 13
  },
  {
   "type": "peach",
   "x": 17,
   "y": 12
  },
  {
   "type": "peach",
   "x": 18,
   "y": 12
  },
  {
   "type": "peach",
   "x": 23,
   "y": 12
  },
  {
   "type": "peach",
   "x": 30,
   "y": 12
  },
  {
   "type": "peach",
   "x": 35,
   "y": 12
  },
  {
   "type": "peach",
   "x": 36,
   "y": 12
  },
  {
   "type": "crate",
   "x": 41,
   "y": 13
  },
  {
   "type": "peach",
   "x": 42,
   "y": 12
  },
  {
   "type": "checkpoint",
   "x": 50,
   "y": 13
  },
  {
   "type": "npc",
   "x": 53,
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
   "x": 57,
   "y": 12
  },
  {
   "type": "peach",
   "x": 58,
   "y": 12
  },
  {
   "type": "crate",
   "x": 60,
   "y": 13
  },
  {
   "type": "sign",
   "x": 61,
   "y": 13,
   "text": {
    "zh": "灵台方寸山",
    "en": "Spirit Terrace Mountain"
   }
  },
  {
   "type": "tree",
   "x": 56,
   "y": 13
  },
  {
   "type": "rock",
   "x": 63,
   "y": 13
  },
  {
   "type": "peach",
   "x": 70,
   "y": 12
  },
  {
   "type": "checkpoint",
   "x": 72,
   "y": 12
  },
  {
   "type": "bamboo",
   "x": 65,
   "y": 12
  },
  {
   "type": "crate",
   "x": 78,
   "y": 11
  },
  {
   "type": "peach",
   "x": 83,
   "y": 10
  },
  {
   "type": "peach",
   "x": 76,
   "y": 10
  },
  {
   "type": "peach",
   "x": 77,
   "y": 10
  },
  {
   "type": "tree",
   "x": 80,
   "y": 11
  },
  {
   "type": "jade",
   "x": 88,
   "y": 9
  },
  {
   "type": "peach",
   "x": 90,
   "y": 9
  },
  {
   "type": "peach",
   "x": 91,
   "y": 9
  },
  {
   "type": "peach",
   "x": 99,
   "y": 9
  },
  {
   "type": "peach",
   "x": 100,
   "y": 9
  },
  {
   "type": "crate",
   "x": 102,
   "y": 9
  },
  {
   "type": "peach",
   "x": 94,
   "y": 8
  },
  {
   "type": "bamboo",
   "x": 98,
   "y": 9
  },
  {
   "type": "checkpoint",
   "x": 107,
   "y": 7
  },
  {
   "type": "peach",
   "x": 113,
   "y": 5
  },
  {
   "type": "peach",
   "x": 114,
   "y": 5
  },
  {
   "type": "crate",
   "x": 120,
   "y": 5
  },
  {
   "type": "peach",
   "x": 126,
   "y": 5
  },
  {
   "type": "peach",
   "x": 118,
   "y": 4
  },
  {
   "type": "npc",
   "x": 130,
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
   "x": 133,
   "y": 5
  },
  {
   "type": "heart",
   "x": 136,
   "y": 5
  },
  {
   "type": "tree",
   "x": 140,
   "y": 5
  },
  {
   "type": "bamboo",
   "x": 145,
   "y": 5
  },
  {
   "type": "sign",
   "x": 147,
   "y": 5,
   "text": {
    "zh": "斜月三星洞",
    "en": "Cave of the\nSlanting Moon"
   }
  },
  {
   "type": "goal",
   "x": 150,
   "y": 5
  },
  {
   "type": "rock",
   "x": 152,
   "y": 5
  }
 ]
};
