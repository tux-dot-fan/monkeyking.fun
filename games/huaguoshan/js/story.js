// ============================================================
//  story.js —— 第一回《灵根育孕源流出 心性修持大道生》
//  分幕（自动播放 + 老者旁白语音 audio/s<关>_<幕>_<lang>.mp3）
//    L1 序幕：一·混沌未分 → 二·盘古开天 → 三·四大部洲 → 四·花果山
//             → 五·石猴出世 → 六·水帘洞前
//    L2 序幕：一·怕死出海 → 二·寻得名师 → 三·学成归来去龙宫
// ============================================================
export const INTROS = [
  [
    {
      scene: 'chaos',
      title: { zh: '第一回 · 一 · 混沌未分', en: 'Ch.1 · I · Before Heaven and Earth' },
      text: {
        zh: '天地未分的时候，没有光，也没有声音，只有一团化不开的混沌——古人说：混沌未分天地乱，茫茫渺渺无人见。',
        en: 'Before heaven and earth were parted there was no light and no sound, only a blind unbroken dark. As the old verse says: when chaos lay unbroken, heaven and earth were drowned in the dark, seen by none.',
      },
    },
    {
      scene: 'split',
      title: { zh: '第一回 · 二 · 盘古开天', en: 'Ch.1 · II · Pangu Parts the Chaos' },
      text: {
        zh: '忽然，混沌里响起一声巨响。盘古一斧劈开黑暗：清的气飘上去，成了天；浊的气沉下来，成了地。',
        en: 'Then a sound like thunder rolled through the dark. Pangu split the chaos with one stroke of his axe: the clear rose and became the sky, the heavy sank and became the earth.',
      },
    },
    {
      scene: 'fourlands',
      title: { zh: '第一回 · 三 · 四大部洲', en: 'Ch.1 · III · The Four Continents' },
      text: {
        zh: '又不知过了多少万年，日月星辰各归其位，四海环绕着四块大陆：东胜神洲，西牛贺洲，南赡部洲，北俱芦洲。',
        en: 'Ages unknowable passed. The sun, the moon and the stars took their places, and four seas circled four great lands: the Eastern, the Western, the Southern, and the Northern.',
      },
    },
    {
      scene: 'huaguo',
      title: { zh: '第一回 · 四 · 花果山', en: 'Ch.1 · IV · Mount Huaguo' },
      text: {
        zh: '单说东胜神洲。海外有座傲来国，国近大海，海里立着一座花果山——十洲之祖脉，三岛之来龙。山顶上，有一块仙石。',
        en: 'Now the Eastern Continent. Off its shore lies Aolai, and in its sea rises Mount Huaguo — the root of the ten isles, the source of the three peaks. On its summit stands a single divine stone.',
      },
    },
    {
      scene: 'birth',
      title: { zh: '第一回 · 五 · 石猴出世', en: 'Ch.1 · V · The Stone Monkey' },
      text: {
        zh: '那仙石高三丈六尺五寸，按周天三百六十五度；上有九窍八孔，按九宫八卦。一日迸裂，产下一枚石卵，见风化作石猴，眼运金光，直冲斗府。',
        en: 'The stone was three spans and six feet tall, with nine holes and eight sockets. One day it split open and laid a stone egg, which hatched in the wind into a stone monkey, golden light flashing from his eyes up to the heavens.',
      },
    },
    {
      scene: 'troop',
      title: { zh: '第一回 · 六 · 猕猿为亲', en: 'Ch.1 · VI · Among the Apes' },
      text: {
        zh: '石猴出世，见风就长。他食草木，饮涧泉，采山花，觅树果；夜宿石崖之下，朝游峰洞之中。山中的猕猿见他灵性，便与他结为亲族——从此满山的猴子，都是他的伙伴。',
        en: 'The stone monkey grew with the wind. He ate grass and fruit, drank from the spring and gathered mountain flowers; by night he slept beneath the cliffs, by day he roamed the caves. The mountain apes saw his spirit and took him as kin, and from that day the whole troop were his companions.',
      },
    },
    {
      scene: 'waterfall',
      title: { zh: '第一回 · 七 · 水帘洞前', en: 'Ch.1 · VII · Before the Waterfall' },
      text: {
        zh: '群猴在涧边洗澡，忽见一股瀑布飞泉。老猴说：谁敢钻进去，寻个源头出来，不伤身体，就拜他为王。',
        en: 'The troop bathed by the stream when a waterfall came into view. Whoever dares leap through and find its source unharmed shall be king, said the old monkey.',
      },
    },
  ],
  [
    {
      scene: 'fear',
      title: { zh: '第一回 · 四 · 怕死出海', en: 'Ch.1 · IV · Fear of Death' },
      text: {
        zh: '三五百年过去，猴王忽然哭了起来：我虽欢喜，却有一点远虑——将来年老血衰，暗中有阎王管着。通背猿猴说：只有佛、仙、神圣躲得过轮回。',
        en: 'Three hundred years passed and the king wept: one day I shall grow old, and the King of Death will hold my name. Only Buddhas, immortals and sages escape the wheel, said the wise old ape.',
      },
    },
    {
      scene: 'master',
      title: { zh: '第一回 · 五 · 寻得名师', en: 'Ch.1 · V · Finding a Master' },
      text: {
        zh: '他扎木筏漂过汪洋，在南赡部洲学人话、学人礼；再渡海到西牛贺洲，遇樵夫指路，找到灵台方寸山斜月三星洞，拜菩提祖师为师，得名孙悟空。',
        en: 'He drifts across the sea on a raft, learns human speech and manners, then crosses to the Western Continent. A woodcutter points the way to the Cave of the Slanting Moon, where Master Subhuti names him Sun Wukong.',
      },
    },
    {
      scene: 'sea',
      title: { zh: '学成归来 · 去龙宫借宝', en: 'Home Again · To the Dragon Palace' },
      text: {
        zh: '学成归来，老猴说：东海龙宫宝贝最多，大王何不去借一件兵器？于是美猴王一个筋斗云，往海底的水晶宫去了。',
        en: 'Home again, the old monkey says: the Dragon Palace of the Eastern Sea is full of treasure. So the Handsome Monkey King somersaults down to the crystal palace under the sea.',
      },
    },
  ],
];
