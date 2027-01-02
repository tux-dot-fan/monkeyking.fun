// ============================================================
//  heroes.js —— 可选主角定义（取经路上每一位都可以是主角）
//  每关在 meta 里写 hero: '<id>'，未写则默认 wukong。
//  数值覆盖 CFG.PLAYER，其余行为由 heroes 字段驱动。
// ============================================================
export const HEROES = {
  // 孙悟空：金箍棒 + 筋斗云（二段跳 1 次）
  wukong: {
    id: 'wukong',
    name: { zh: '孙悟空', en: 'Sun Wukong' },
    body: 'wukong',
    w: 24, h: 32, hp: 3,
    speed: 200, accel: 1700, airAccel: 1200,
    jumpV: -455, airJumps: 1, airJumpV: -400, airKind: 'cloud',
    attack: { dur: 0.30, cd: 0.36, reach: 50, h: 36, sfx: 'swing', fx: '#FFE9A8' },
    waterSafe: false,
    perk: 'cloud',
  },
  // 唐僧：九环锡杖近身横击（慢但范围大），袈裟飘 1 段；心多（4）
  tangseng: {
    id: 'tangseng',
    name: { zh: '唐僧', en: 'Tang Sanzang' },
    body: 'tangseng',
    w: 24, h: 33, hp: 4,
    speed: 178, accel: 1500, airAccel: 1050,
    jumpV: -436, airJumps: 1, airJumpV: -372, airKind: 'kasaya',
    attack: { dur: 0.34, cd: 0.44, reach: 96, h: 46, sfx: 'swing_bell', fx: '#FFF3C0', smite: true, spell: true },
    waterSafe: false,
    perk: 'smite',
  },
  // 猪八戒：九齿钉耙大开大合（慢、范围最广）+ 贪吃（吃桃双倍分 & 回血）+ 心 4
  bajie: {
    id: 'bajie',
    name: { zh: '猪八戒', en: 'Zhu Bajie' },
    body: 'bajie',
    w: 30, h: 34, hp: 4,
    speed: 186, accel: 1560, airAccel: 1080,
    jumpV: -468, airJumps: 1, airJumpV: -388, airKind: 'cloud',
    attack: { dur: 0.42, cd: 0.50, reach: 74, h: 52, sfx: 'swing_rake', fx: '#FFD9A0', knock: 260 },
    waterSafe: false,
    perk: 'glutton',
  },
  // 沙僧：降妖宝杖 + 水行（不淹、水中不失速）
  sha: {
    id: 'sha',
    name: { zh: '沙僧', en: 'Sha Wujing' },
    body: 'sha',
    w: 26, h: 34, hp: 4,
    speed: 194, accel: 1600, airAccel: 1160,
    jumpV: -446, airJumps: 1, airJumpV: -386, airKind: 'water',
    attack: { dur: 0.31, cd: 0.35, reach: 62, h: 42, sfx: 'swing_spade', fx: '#9BE7FF' },
    waterSafe: true,
    perk: 'water',
  },
  // 观音菩萨（支线 1）：净瓶甘露挥洒 + 莲步腾云（两段）+ 莲台渡水
  guanyin: {
    id: 'guanyin',
    name: { zh: '观音菩萨', en: 'Guanyin' },
    body: 'guanyin',
    w: 24, h: 33, hp: 4,
    speed: 196, accel: 1700, airAccel: 1250,
    jumpV: -468, airJumps: 2, airJumpV: -396, airKind: 'lotus',
    attack: { dur: 0.30, cd: 0.34, reach: 94, h: 46, sfx: 'swing_bell', fx: '#BFEFFF', spell: true },
    waterSafe: true,
    perk: 'mercy',
  },
  // 唐太宗李世民（支线 s3 · 唐王游地府）：天子剑 + 龙威（击杀震退）
  taizong: {
    id: 'taizong',
    name: { zh: '唐太宗', en: 'Emperor Taizong' },
    body: 'taizong',
    w: 26, h: 34, hp: 4,
    speed: 190, accel: 1620, airAccel: 1140,
    jumpV: -448, airJumps: 1, airJumpV: -380, airKind: 'cloud',
    attack: { dur: 0.31, cd: 0.36, reach: 62, h: 42, sfx: 'swing_sword', fx: '#FFE08A' },
    waterSafe: false,
    perk: 'dragon',
  },
  // 小白龙（白龙马）：最快、攻最快、能腾云两段（共三段跳）、入水不伤
  dragon: {
    id: 'dragon',
    name: { zh: '白龙马', en: 'The White Dragon Horse' },
    body: 'dragon',
    w: 26, h: 30, hp: 3,
    speed: 232, accel: 2000, airAccel: 1400,
    jumpV: -448, airJumps: 2, airJumpV: -384, airKind: 'dragon',
    attack: { dur: 0.24, cd: 0.28, reach: 52, h: 36, sfx: 'swing_sword', fx: '#CFE9FF' },
    waterSafe: true,
    perk: 'dragon',
  },
};

export function getHero(id) {
  return HEROES[id] || HEROES.wukong;
}

// 把英雄数值合并成一份「像 CFG.PLAYER 一样」的参数包
export function heroParams(hero, form) {
  const hasStaff = !form || form.staff !== false;
  const canCloud = !form || form.cloud !== false;
  const atk = hero.attack || {};
  const airJumps = hero.airJumps != null ? hero.airJumps : 1;
  return {
    W: hero.w, H: hero.h,
    SPEED: hero.speed, ACCEL: hero.accel, AIR_ACCEL: hero.airAccel,
    FRICTION: 2000, AIR_FRICTION: 320,
    JUMP_V: hero.jumpV, JUMP_CUT: 0.42, COYOTE: 0.10, BUFFER: 0.12,
    AIR_JUMPS: hero.id === 'wukong' && !canCloud ? 0 : airJumps,
    AIR_JUMP_V: hero.airJumpV, AIR_KIND: hero.airKind || 'cloud',
    ATTACK_TIME: atk.dur || 0.30, ATTACK_CD: atk.cd || 0.36,
    PUNCH_TIME: 0.24, PUNCH_CD: 0.28,
    ATTACK_REACH: atk.reach || 50, ATTACK_H: atk.h || 36,
    ATTACK_SFX: atk.sfx || 'swing', ATTACK_FX: atk.fx || '#FFE9A8',
    SMITE: !!atk.smite,
    SPELL: !!atk.spell, KNOCK: atk.knock || 0,
    INVULN: 1.35,
    hasStaff,
  };
}
