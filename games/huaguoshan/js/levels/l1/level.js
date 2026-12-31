// 关卡数据（由 tools/level_build.py 生成；改关卡请改 Python 脚本）
export const LEVEL = {
 "id": "l1",
 "chapter": "ch1",
 "goalKind": "cave",
 "name": {
  "zh": "1-1 · 水帘洞",
  "en": "1-1 · The Water Curtain Cave"
 },
 "theme": "mountain",
 "rank": [
  5600,
  4300,
  2900
 ],
 "reward": [
  "item.title"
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
    "zh": "J 出拳砸木箱",
    "en": "J = punch a crate"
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
    "zh": "井绳可荡\n深涧要跳准",
    "en": "Leap the gorges\none at a time"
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
  },
  {
   "type": "jade",
   "x": 56,
   "y": 7
  },
  {
   "type": "jade",
   "x": 69,
   "y": 9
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
   "type": "bamboo",
   "x": 98,
   "y": 13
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
   "type": "heart",
   "x": 147,
   "y": 11
  }
 ]
};
