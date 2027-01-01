// ============================================================
//  i18n.js —— 中英文双语（默认跟随浏览器语言，可手动切换并记住）
// ============================================================
const DICT = {
  zh: {
    'game.title': '美猴王 · 花果山',
    'title.badge': 'Journey to the West',
    'title.tagline': '横版闯关 · 中英双语',
    'title.story': '花果山的大石裂开，石猴出世！跳过水帘、挥棒打妖、收满仙桃，一路闯到水帘洞。',
    'ctrl.move': '移动',
    'ctrl.jump': '跳跃（空中再按 = 筋斗云）',
    'ctrl.attack': '攻击',
    'ctrl.attack.fist': '出拳',
    'ctrl.attack.staff': '挥金箍棒',
    'ctrl.pause': '暂停',
    'btn.levels': '目录选关',
    'levels.title': '选择关卡',
    'levels.sub': '测试用：点下面的任意一关，或直接按键盘 1 / 2 / 3 …',
    'levels.intro': '看序幕',
    'levels.play': '直接玩',
    'levels.back': '返回标题',
    'levels.hint': '按 1–9 可直达对应关卡，Esc 返回标题',
    'chapter.ch1': '第一回 · 灵根育孕源流出',
    'chapter.ch2': '第二回 · 悟彻菩提真妙理',
    'chapter.ch3': '第三回 · 四海千山皆拱伏',
    'chapter.ch4': '第四回 · 官封弼马心何足',
    'chapter.ch5': '第五回 · 乱蟠桃大圣偷丹',
    'chapter.ch6': '第六回 · 观音赴会问原因',
    'btn.start': '开始冒险',
    'btn.resume': '继续冒险',
    'btn.restart': '重新开始',
    'btn.again': '再玩一次',
    'btn.next': '下一关 →',
    'btn.title': '返回标题',
    'btn.pause': '停',
    'btn.resume2': '续',
    'btn.soundOn': '响',
    'btn.soundOff': '静',
    'btn.full': '全屏',
    'btn.fullExit': '退出',
    'btn.fullTitle': '进入/退出浏览器全屏',
    'btn.pad': '按键',
    'btn.lang': 'EN',
    'btn.langTitle': 'Switch to English',
    'hud.peach': '桃',
    'hud.jade': '玉',
    'hud.pearl': '珠',
    'hud.gem': '宝',
    'hud.time': '时',
    'hud.score': '分',
    'pad.left': '◀',
    'pad.right': '▶',
    'pad.jump': '跳',
    'pad.attack': '攻',
    'pad.attack.fist': '拳',
    'pad.attack.staff': '棒',
    'pause.badge': 'Paused',
    'pause.sub': '歇一歇，喝口仙露',
    'pause.hint': '← → 移动 · 空格 跳跃（空中再按 = 筋斗云） · J 挥棒 · P 继续',
    'win.clear': '关卡完成！',
    'win.newRecord': '新纪录！关卡完成',
    'win.allClear': '全部通关！',
    'stat.time': '用时',
    'stat.peach': '仙桃',
    'stat.jade': '灵石',
    'stat.kills': '打败妖怪',
    'stat.deaths': '倒地次数',
    'stat.bonus': '时间奖励',
    'stat.total': '总分',
    'win.best': '这是你的最好成绩！',
    'win.bestPrev': '最好成绩：{score} 分（{rank}）',
    'win.teaser': '更多关卡正在打造中，敬请期待。',
    'title.noBest': '还没有通关记录，来试试看吧！',
    'title.best': '最佳成绩：{score} 分 · 评价 {rank} · 用时 {time}',
    'tips.keyboard': '键盘：← → 移动 · 空格 跳跃（空中再按 = 筋斗云） · J 攻击 · P 暂停 · M 静音 · F 全屏 · Enter 开始',
    'tips.keyboard.fist': '键盘：← → 移动 · 空格 跳跃（空中再按 = 筋斗云） · J 出拳 · P 暂停 · M 静音 · F 全屏 · Enter 开始',
    'tips.keyboard.staff': '键盘：← → 移动 · 空格 跳跃（空中再按 = 筋斗云） · J 挥金箍棒 · P 暂停 · M 静音 · F 全屏 · Enter 开始',
    'fx.checkpoint': '存档点',
    'fx.life': '+1 生命',
    'fx.respawn': '别灰心，从存档点再来！',
    'goal.label': '水 帘 洞',
    'level.cleared': '已通关',
    'win.unlock': '获得：{items}',
    'item.cloud': '筋斗云',
    'item.72': '七十二变',
    'item.staff': '如意金箍棒',
    'item.armor': '锁子黄金甲',
    'item.oath': '七弟兄之盟',
    'item.cave': '水帘洞福地',
    'item.title': '称号·美猴王',
    'item.qitian': '称号·齐天大圣',
    'item.mansion': '齐天大圣府',
    'item.eyes': '火眼金睛',
    'item.seal': '六字真言帖',
    'outro.stats': '用时 {time} · 仙桃 {peach} · 灵玉 {jade} · 得分 {score} · {rank} 级',
    'btn.skipOutro': '跳过结局',
    'intro.hint': 'Enter / 点击继续 · Esc 跳过序幕',
    'btn.next': '下一幕 →',
    'btn.skip': '跳过序幕',
    'intro.auto': '自动播放中…',
    'intro.keys': 'D / → 下一幕 · A / ← 上一幕 · Esc 跳过',
  },
  en: {
    'game.title': 'Monkey King · Mount Huaguo',
    'title.badge': 'Journey to the West',
    'title.tagline': 'Side-scrolling platformer · English / 中文',
    'title.story': 'The great stone splits open and the Stone Monkey is born! Leap the water, swing the golden staff at demons, gather immortal peaches and fight your way to the Water Curtain Cave.',
    'ctrl.move': 'Move',
    'ctrl.jump': 'Jump (press again in air = cloud jump)',
    'ctrl.attack': 'Attack',
    'ctrl.attack.fist': 'Punch',
    'ctrl.attack.staff': 'Swing staff',
    'ctrl.pause': 'Pause',
    'btn.levels': 'Levels',
    'levels.title': 'Choose a Level',
    'levels.sub': 'For testing: tap any level below, or press 1 / 2 / 3 …',
    'levels.intro': 'With story',
    'levels.play': 'Play',
    'levels.back': 'Back',
    'levels.hint': 'Press 1–9 to jump straight in, Esc to go back',
    'chapter.ch1': 'Chapter 1 · The Root of the Spirit',
    'chapter.ch2': 'Chapter 2 · Awakening to the Way',
    'chapter.ch3': 'Chapter 3 · All the Seas Bow Down',
    'chapter.ch4': 'Chapter 4 · Keeper of the Stables',
    'chapter.ch5': 'Chapter 5 · Havoc at the Peach Banquet',
    'chapter.ch6': 'Chapter 6 · Guanyin Asks the Cause',
    'btn.start': 'Start Adventure',
    'btn.resume': 'Resume',
    'btn.restart': 'Restart',
    'btn.again': 'Play Again',
    'btn.next': 'Next Level →',
    'btn.title': 'Back to Title',
    'btn.pause': 'Pause',
    'btn.resume2': 'Play',
    'btn.soundOn': 'Sound',
    'btn.soundOff': 'Muted',
    'btn.full': 'Full',
    'btn.fullExit': 'Exit',
    'btn.fullTitle': 'Enter / exit browser fullscreen',
    'btn.pad': 'Keys',
    'btn.lang': '中文',
    'btn.langTitle': '切换到中文',
    'hud.peach': 'Peach',
    'hud.jade': 'Jade',
    'hud.pearl': 'Pearl',
    'hud.gem': 'Gem',
    'hud.time': 'Time',
    'hud.score': 'Score',
    'pad.left': '◀',
    'pad.right': '▶',
    'pad.jump': 'Jump',
    'pad.attack': 'Hit',
    'pad.attack.fist': 'Fist',
    'pad.attack.staff': 'Staff',
    'pause.badge': 'Paused',
    'pause.sub': 'Take a breather',
    'pause.hint': '← → move · Space jump (again in air = cloud jump) · J staff · P resume',
    'win.clear': 'Level Clear!',
    'win.newRecord': 'New Record! Level Clear',
    'win.allClear': 'All Levels Cleared!',
    'stat.time': 'Time',
    'stat.peach': 'Peaches',
    'stat.jade': 'Jade',
    'stat.kills': 'Demons beaten',
    'stat.deaths': 'Falls',
    'stat.bonus': 'Time bonus',
    'stat.total': 'Total',
    'win.best': 'That is your new best!',
    'win.bestPrev': 'Best: {score} pts ({rank})',
    'win.teaser': 'More chapters are on the way — stay tuned.',
    'title.noBest': 'No record yet — give it a try!',
    'title.best': 'Best: {score} pts · {rank} · {time}',
    'tips.keyboard': 'Keyboard: ← → move · Space jump (again in air = cloud jump) · J attack · P pause · M mute · F fullscreen · Enter start',
    'tips.keyboard.fist': 'Keyboard: ← → move · Space jump (again in air = cloud jump) · J punch · P pause · M mute · F fullscreen · Enter start',
    'tips.keyboard.staff': 'Keyboard: ← → move · Space jump (again in air = cloud jump) · J swing the staff · P pause · M mute · F fullscreen · Enter start',
    'fx.checkpoint': 'Checkpoint',
    'fx.life': '+1 HP',
    'fx.respawn': 'Do not give up — back to the checkpoint!',
    'goal.label': 'Water Curtain Cave',
    'level.cleared': 'cleared',
    'win.unlock': 'Unlocked: {items}',
    'item.cloud': 'Somersault Cloud',
    'item.72': 'Seventy-two Transformations',
    'item.staff': 'Golden Staff',
    'item.armor': 'Golden Coat of Mail',
    'item.cave': 'the Blessed Cave',
    'item.title': 'Title: Handsome Monkey King',
    'item.qitian': 'Title: Great Sage Equal to Heaven',
    'item.mansion': 'the Mansion of the Great Sage',
    'item.eyes': 'Golden Eyes that See Through All',
    'item.seal': 'the Six-Syllable Seal',
    'outro.stats': 'Time {time} · Peaches {peach} · Jade {jade} · Score {score} · Rank {rank}',
    'btn.skipOutro': 'Skip',
    'intro.hint': 'Enter / click to continue · Esc to skip',
    'btn.next': 'Next →',
    'btn.skip': 'Skip intro',
    'intro.auto': 'Auto-playing…',
    'intro.keys': 'D / → next · A / ← back · Esc skip',
  },
};

let lang = 'zh';

export function initLang() {
  let saved = null;
  try { saved = localStorage.getItem('mk_lang'); } catch (e) { /* ignore */ }
  const nav = (navigator.language || 'zh').toLowerCase();
  lang = saved === 'zh' || saved === 'en' ? saved : (nav.startsWith('zh') ? 'zh' : 'en');
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  applyDom();
  return lang;
}

export function getLang() { return lang; }

export function setLang(l) {
  if (l !== 'zh' && l !== 'en') return;
  lang = l;
  try { localStorage.setItem('mk_lang', l); } catch (e) { /* ignore */ }
  document.documentElement.lang = l === 'zh' ? 'zh-CN' : 'en';
  applyDom();
}

export function t(key, vars) {
  let s = (DICT[lang] && DICT[lang][key]) || DICT.zh[key] || key;
  if (vars) for (const k in vars) s = s.replace('{' + k + '}', vars[k]);
  return s;
}

// 关卡数据里存的 {zh, en} 文本
export function T(obj) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] || obj.zh || '';
}

export function applyDom() {
  for (const el of document.querySelectorAll('[data-i18n]')) {
    el.textContent = t(el.dataset.i18n);
  }
  for (const el of document.querySelectorAll('[data-i18n-title]')) {
    el.title = t(el.dataset.i18nTitle);
  }
}
