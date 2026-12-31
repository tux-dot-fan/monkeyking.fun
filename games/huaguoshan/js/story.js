// ============================================================
//  story.js —— 分关序幕（每关 3 幕，自动播放 + 旁白语音）
//  INTROS[关卡][幕] = { scene, title{zh,en}, text{zh,en} }
//  第一关：石猴出世 → 群猴 → 水帘洞前（打完 = 进洞）
//  第二关：洞天福地 → 没有兵器 → 下东海去龙宫借宝
// ============================================================
export const INTROS = [
  [
    {
      scene: 'birth',
      title: { zh: '第一幕 · 石猴出世', en: 'Act 1 · The Stone Monkey' },
      text: {
        zh: '花果山顶有一块仙石，受日月精华，忽然裂开，蹦出一只石猴，眼里放出两道金光。',
        en: 'On the summit of Mount Huaguo a divine stone, ripened by sun and moon, cracks open — out leaps a stone monkey, golden light flashing from his eyes.',
      },
    },
    {
      scene: 'troop',
      title: { zh: '第二幕 · 花果山群猴', en: 'Act 2 · The Troop' },
      text: {
        zh: '他走下山来，和满山的猴子成了伙伴。白天摘果子，夜里睡石崖，谁也不知道山里有座水帘洞。',
        en: 'He climbs down and joins the monkey troop. They pick fruit by day and sleep on the cliffs by night. Nobody knows a cave hides behind the waterfall.',
      },
    },
    {
      scene: 'waterfall',
      title: { zh: '第三幕 · 水帘洞前', en: 'Act 3 · Before the Waterfall' },
      text: {
        zh: '这天猴子们在瀑布前打赌：谁敢钻进瀑布，又平安出来，就拜他为王。可谁也不敢跳。',
        en: 'One day the troop bets before the waterfall: whoever leaps through it and comes back safe shall be king. But none dares.',
      },
    },
  ],
  [
    {
      scene: 'cave',
      title: { zh: '第一幕 · 洞天福地', en: 'Act 1 · The Blessed Cave' },
      text: {
        zh: '他穿过水帘，里面竟是一座洞天福地：石床石凳，铁板桥，石碗石盅。众猴拜他为王，称他美猴王。',
        en: 'Behind the water curtain lies a blessed cave: stone beds, stone benches, an iron bridge. The troop hails him king — the Handsome Monkey King.',
      },
    },
    {
      scene: 'noweapon',
      title: { zh: '第二幕 · 没有兵器', en: 'Act 2 · No Weapon' },
      text: {
        zh: '可是洞里没有一件趁手的兵器，也没有披挂。小猴子们练武，只好砍竹子当枪，削木棍当刀。',
        en: 'But the cave holds no weapon and no armour. The little monkeys drill with bamboo spears and wooden sticks.',
      },
    },
    {
      scene: 'sea',
      title: { zh: '第三幕 · 去龙宫借宝', en: 'Act 3 · To the Dragon Palace' },
      text: {
        zh: '老猴说：东海龙宫宝贝最多，大王何不去借一件兵器？于是美猴王一个筋斗云，往海底的水晶宫去了。',
        en: 'The old monkey says: the Dragon Palace of the Eastern Sea is full of treasure. So the Handsome Monkey King somersaults down through the clouds to the crystal palace under the sea.',
      },
    },
  ],
];
