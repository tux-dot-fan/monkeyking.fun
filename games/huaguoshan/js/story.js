// ============================================================
//  story.js —— 开场序幕（5 幕，参考《西游记》第一回 + 学艺）
//  form：这一幕里美猴王的形态（石猴=无披挂无兵器无筋斗云；学艺后才有筋斗云）
//  voice：audio/actN_<lang>.mp3 里的旁白
// ============================================================
export const STORY = [
  {
    form: { armor: false, staff: false, cloud: false },
    title: { zh: '第一幕 · 石猴出世', en: 'Act 1 · The Stone Monkey' },
    text: {
      zh: '花果山顶有一块仙石，受日月精华，忽然裂开，蹦出一只石猴，见风就长，眼里有两道金光。',
      en: 'On the summit of Mount Huaguo a divine stone, ripened by sun and moon, cracks open — out leaps a stone monkey, golden light flashing from his eyes.',
    },
  },
  {
    form: { armor: false, staff: false, cloud: false },
    title: { zh: '第二幕 · 水帘洞前', en: 'Act 2 · Before the Water Curtain' },
    text: {
      zh: '石猴和群猴找到一道瀑布。老猴说：谁能钻进瀑布又平安出来，就拜他为王。可谁也不敢跳。',
      en: 'The stone monkey and his troop find a waterfall. The old monkey says: whoever leaps through and comes back safe shall be king. But none dares.',
    },
  },
  {
    form: { armor: false, staff: false, cloud: false },
    title: { zh: '第三幕 · 一跃入洞', en: 'Act 3 · The Leap' },
    text: {
      zh: '石猴闭眼纵身一跃——轰！他穿过水帘，里面竟是一座洞天福地：石床石凳，铁板桥，还有一块石碑。',
      en: 'He shuts his eyes and leaps — whoosh! Through the curtain lies a blessed cave: stone beds, stone benches, an iron bridge and a tablet.',
    },
  },
  {
    form: { armor: false, staff: false, cloud: false },
    title: { zh: '第四幕 · 美猴王', en: 'Act 4 · The Handsome Monkey King' },
    text: {
      zh: '众猴拜他为王，称他"美猴王"。可他没有兵器，也没有披挂——于是漂洋过海，寻仙访道去了。',
      en: 'The troop hails him king — the Handsome Monkey King. Yet he has no weapon and no armour, so he sails across the sea to seek a master.',
    },
  },
  {
    form: { armor: false, staff: false, cloud: true },
    title: { zh: '第五幕 · 学艺归来', en: 'Act 5 · The Arts Learned' },
    text: {
      zh: '美猴王拜菩提祖师为师，学会了七十二变和筋斗云；回到花果山，又去东海龙宫借宝……',
      en: 'He studies under Master Subhuti, learning seventy-two transformations and the somersault cloud. Home again, he heads for the Dragon Palace to borrow a weapon...',
    },
  },
];
