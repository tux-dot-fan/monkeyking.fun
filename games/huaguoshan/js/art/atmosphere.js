// ============================================================
//  art/atmosphere.js —— 序幕 / 结局幕 的统一气氛后期
//  在场景画完之后叠加：光束、氛围粒子、飘雾、暗角、底部过渡
//  一个入口 prologueAtmosphere(ctx, mood, t, prog) 覆盖全部 211 幕
// ============================================================
import { CFG } from '../config.js';
import { ridge, drawCloud, drawPagoda, CLOUDS } from './core.js';
import { hash } from '../engine.js';

const W = CFG.W;
const H = CFG.H;
const TAU = Math.PI * 2;

/* 主题 → 气氛（显式表，未命中回落 day） */
const MOOD_MAP = {
  fire: ['furnace', 'huoyan', 'huoyanshan', 'jindan', 'pingding', 'bajiao', 'haoshan'],
  water: ['sea', 'underwater', 'liusha', 'tongtian', 'shuizhai', 'bibo', 'heishui', 'jiangliu', 'shuilu', 'jingdi'],
  snow: ['binghe'],
  heaven: ['heaven', 'yaochi', 'lingxiao', 'rulai', 'xiaoleiyin', 'sanqing', 'yunti'],
  underworld: ['underworld', 'difu', 'wudi', 'nvguo'],
  night: ['heisong', 'pansidong', 'shituo', 'shituodong', 'huanghua', 'zhujie', 'muxian', 'qiuyu', 'caokou',
    'liuer', 'bujin', 'youguo', 'jinmaohou', 'qijue', 'biqiu', 'qinghua', 'miefa', 'yinwu', 'xuanying',
    'pilan', 'taiyi', 'jinping', 'mile', 'zhenjia', 'tianzhu', 'wuzi', 'shuangcha'],
};
const MOOD_LOOKUP = {};
for (const m of Object.keys(MOOD_MAP)) for (const k of MOOD_MAP[m]) MOOD_LOOKUP[k] = m;

export function moodOf(theme) {
  return MOOD_LOOKUP[String(theme || '')] || 'day';
}

/* 各气氛的调色板：光 / 粒子 / 雾 / 暗角 */
const PAL = {
  day:       { ray: [255, 246, 200], rayA: 0.20, part: 'petal', partCol: ['255,230,240', '255,255,255'], partA: 0.55, mist: [255, 255, 255], mistA: 0.16, vig: [40, 30, 20], vigA: 0.20 },
  dusk:      { ray: [255, 208, 140], rayA: 0.26, part: 'mote',  partCol: ['255,226,170'], partA: 0.55, mist: [255, 226, 190], mistA: 0.18, vig: [60, 30, 10], vigA: 0.28 },
  night:     { ray: [200, 220, 255], rayA: 0.14, part: 'star',  partCol: ['220,238,255'], partA: 0.75, mist: [180, 200, 240], mistA: 0.14, vig: [10, 14, 40], vigA: 0.38 },
  heaven:    { ray: [255, 232, 160], rayA: 0.32, part: 'mote',  partCol: ['255,240,190', '255,255,255'], partA: 0.65, mist: [255, 250, 230], mistA: 0.20, vig: [60, 40, 10], vigA: 0.20 },
  underwater:{ ray: [150, 230, 255], rayA: 0.22, part: 'bubble', partCol: ['210,244,255'], partA: 0.65, mist: [140, 210, 240], mistA: 0.18, vig: [4, 20, 40], vigA: 0.34 },
  fire:      { ray: [255, 170, 90], rayA: 0.24, part: 'ember', partCol: ['255,180,90', '255,230,150'], partA: 0.75, mist: [180, 90, 50], mistA: 0.16, vig: [50, 10, 0], vigA: 0.32 },
  snow:      { ray: [220, 240, 255], rayA: 0.20, part: 'snow',  partCol: ['255,255,255'], partA: 0.85, mist: [230, 244, 255], mistA: 0.20, vig: [30, 44, 70], vigA: 0.20 },
  underworld:{ ray: [170, 130, 220], rayA: 0.20, part: 'ember', partCol: ['160,230,190', '190,160,255'], partA: 0.7, mist: [120, 100, 170], mistA: 0.22, vig: [10, 4, 26], vigA: 0.44 },
};

/* ---------- 光束 ---------- */
function godRays(ctx, c, t) {
  const ox = W * 0.5, oy = -H * 0.32;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.20 + Math.sin(t * 0.22 + i * 1.7) * 0.035;
    const wd = 0.085 + ((i * 37) % 5) * 0.012;
    const len = H * 1.5;
    const x1 = ox + Math.cos(a - wd) * len, y1 = oy + Math.sin(a - wd) * len;
    const x2 = ox + Math.cos(a + wd) * len, y2 = oy + Math.sin(a + wd) * len;
    const g = ctx.createLinearGradient(ox, oy, ox + Math.cos(a) * len, oy + Math.sin(a) * len);
    const a0 = c.rayA * 1.5 * (0.6 + 0.4 * Math.sin(t * 0.5 + i * 0.9));
    g.addColorStop(0, `rgba(${c.ray.join(',')},${a0.toFixed(3)})`);
    g.addColorStop(0.55, `rgba(${c.ray.join(',')},${(a0 * 0.34).toFixed(3)})`);
    g.addColorStop(1, `rgba(${c.ray.join(',')},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

/* ---------- 氛围粒子 ---------- */
function particles(ctx, c, t) {
  const N = c.part === 'star' ? 46 : c.part === 'snow' ? 60 : 34;
  ctx.save();
  for (let i = 0; i < N; i++) {
    const seed = i * 7.13;
    const col = c.partCol[i % c.partCol.length];
    const depth = 0.35 + hash(i, 21) * 0.9;      // 0.35 远 → 1.25 近
    if (c.part === 'bubble') {
      const rise = (t * (18 + (i % 5) * 9) + i * 61) % (H + 120);
      const x = (hash(i, 3) * W + Math.sin(t * 1.4 + i) * 14 + W) % W;
      const y = H - rise + 40;
      const r = 2.2 + hash(i, 11) * 4.4;
      ctx.strokeStyle = `rgba(${col},${(c.partA * 0.7).toFixed(3)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
      ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.24, 0, TAU);
      ctx.fillStyle = `rgba(255,255,255,${(c.partA * 0.8).toFixed(3)})`; ctx.fill();
    } else if (c.part === 'star') {
      const x = hash(i, 5) * W;
      const y = hash(i, 9) * H * 0.62;
      const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (0.6 + (i % 5) * 0.2) + seed));
      ctx.fillStyle = `rgba(${col},${(c.partA * tw * 0.85).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(x, y, 1.1 + (i % 3) * 0.5, 0, TAU); ctx.fill();
    } else if (c.part === 'snow') {
      const fall = (t * (16 + (i % 6) * 7) + i * 53) % (H + 60);
      const x = (hash(i, 4) * W + Math.sin(t * 0.8 + i) * 26 + W) % W;
      ctx.fillStyle = `rgba(${col},${(c.partA * depth * (0.55 + hash(i, 2) * 0.45)).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(x, fall - 30, (1.1 + hash(i, 6) * 2.4) * depth, 0, TAU); ctx.fill();
    } else if (c.part === 'ember') {
      const rise = (t * (14 + (i % 4) * 8) + i * 47) % (H + 80);
      const x = (hash(i, 3) * W + Math.sin(t * 1.1 + i * 1.9) * 22 + W) % W;
      const y = H - rise + 20;
      const fl = 0.5 + 0.5 * Math.sin(t * 5 + i);
      ctx.fillStyle = `rgba(${col},${(c.partA * depth * (0.35 + fl * 0.55)).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(x, y, (1.0 + (i % 3) * 0.9) * depth, 0, TAU); ctx.fill();
    } else if (c.part === 'petal') {
      const fall = (t * (12 + (i % 5) * 6) + i * 71) % (H + 80);
      const x = (hash(i, 4) * W + Math.sin(t * 0.7 + i * 1.3) * 34 + W) % W;
      const y = fall - 30;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(t * 0.9 + i);
      ctx.fillStyle = `rgba(${col},${(c.partA * 0.5 * depth).toFixed(3)})`;
      ctx.beginPath(); ctx.ellipse(0, 0, 3.4 * depth, 2.0 * depth, 0, 0, TAU); ctx.fill();
      ctx.restore();
    } else {
      // mote：缓慢漂浮的光点
      const x = (hash(i, 4) * W + Math.sin(t * 0.35 + i * 1.7) * 40 + W) % W;
      const y = (hash(i, 6) * H * 0.8 + Math.cos(t * 0.28 + i) * 26 + H) % (H * 0.9);
      const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 0.9 + i * 2.1));
      ctx.fillStyle = `rgba(${col},${(c.partA * tw * 0.8 * depth).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(x, y, (0.9 + hash(i, 8) * 1.6) * depth, 0, TAU); ctx.fill();
    }
  }
  ctx.restore();
}

/* ---------- 飘雾 ---------- */
function mistBands(ctx, c, t) {
  ctx.save();
  for (let i = 0; i < 7; i++) {
    const y = H * (0.40 + i * 0.09);
    const x = ((t * (10 + i * 6) + i * 260) % (W + 700)) - 350;
    const g = ctx.createLinearGradient(x - 300, y, x + 300, y);
    g.addColorStop(0, `rgba(${c.mist.join(',')},0)`);
    g.addColorStop(0.5, `rgba(${c.mist.join(',')},${(c.mistA * (0.6 + 0.4 * Math.sin(t * 0.4 + i))).toFixed(3)})`);
    g.addColorStop(1, `rgba(${c.mist.join(',')},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, 320, 26 + i * 5, 0, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

/* ---------- 贴地低雾（画面下部浮动的一层，制造纵深） ---------- */
function lowFog(ctx, c, t) {
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const y = H * (0.78 + i * 0.055);
    const drift = Math.sin(t * 0.35 + i * 1.7) * 60;
    const g = ctx.createLinearGradient(0, y - 44, 0, y + 44);
    g.addColorStop(0, `rgba(${c.mist.join(',')},0)`);
    g.addColorStop(0.5, `rgba(${c.mist.join(',')},${(c.mistA * (1.1 - i * 0.25)).toFixed(3)})`);
    g.addColorStop(1, `rgba(${c.mist.join(',')},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(W * (0.5 + (i === 1 ? 0.16 : -0.1)), y + Math.sin(t * 0.5 + i) * 6, W * 0.7, 34, 0, 0, TAU);
    ctx.fill();
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = `rgba(${c.mist.join(',')},${(c.mistA * 0.8).toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(W * 0.3 + drift, y - 8, W * 0.34, 20, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

/* ---------- 暗角 + 上下渐隐 ---------- */
function grade(ctx, c) {
  ctx.save();
  // 暗角
  const vg = ctx.createRadialGradient(W * 0.5, H * 0.46, H * 0.34, W * 0.5, H * 0.5, H * 0.95);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(0.72, `rgba(${c.vig.join(',')},${(c.vigA * 0.35).toFixed(3)})`);
  vg.addColorStop(1, `rgba(${c.vig.join(',')},${c.vigA.toFixed(3)})`);
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
  // 顶部压暗（画面更聚焦）
  const tg = ctx.createLinearGradient(0, 0, 0, H * 0.22);
  tg.addColorStop(0, 'rgba(0,0,0,0.20)');
  tg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = tg;
  ctx.fillRect(0, 0, W, H * 0.22);
  // 底部过渡（文字条自己已有渐变，这里只做轻托，别把画面压黑）
  const bg = ctx.createLinearGradient(0, H * 0.74, 0, H);
  bg.addColorStop(0, 'rgba(6,8,12,0)');
  bg.addColorStop(1, 'rgba(6,8,12,0.46)');
  ctx.fillStyle = bg;
  ctx.fillRect(0, H * 0.74, W, H * 0.26);
  ctx.restore();
}

/* 主入口：场景画完后调用 */
export function prologueAtmosphere(ctx, mood, t) {
  const c = PAL[mood] || PAL.day;
  ctx.save();
  godRays(ctx, c, t);
  particles(ctx, c, t);
  mistBands(ctx, c, t);
  lowFog(ctx, c, t);
  grade(ctx, c);
  ctx.restore();
}

export { PAL as ATMOS_PAL };

/* ============================================================
   通用远景天幕：序幕场景若没自己画满屏背景，这里兜底
   （天空渐变 + 天体 + 云/星 + 三层远山 + 地平线辉光）
   ============================================================ */
const SKY = {
  day: { top: '#4FA6E0', mid: '#8FD0EC', bot: '#FFE9C4', ridge: ['#B9D8EC', '#8FBFBF', '#68A183'], sun: '255,248,214', cloud: 0.85 },
  dusk: { top: '#3B2A62', mid: '#B85C6A', bot: '#FFC178', ridge: ['#B07A80', '#7A5470', '#4B3550'], sun: '255,196,120', cloud: 0.7 },
  night: { top: '#0B1533', mid: '#24406E', bot: '#4B6499', ridge: ['#6683B4', '#42568C', '#283766'], sun: '232,242,255', cloud: 0.28 },
  heaven: { top: '#F6D77A', mid: '#FFE9A8', bot: '#FFF7DE', ridge: ['#F0DCB0', '#E2C58C', '#CFA96A'], sun: '255,255,240', cloud: 1.0 },
  underwater: { top: '#0A4468', mid: '#11779E', bot: '#2AA6C0', ridge: ['#2E9CB6', '#1E7C98', '#145C76'], sun: '180,245,255', cloud: 0 },
  fire: { top: '#2E0C08', mid: '#7A1E12', bot: '#D8561E', ridge: ['#8A3A18', '#5E2212', '#3A120B'], sun: '255,180,100', cloud: 0.22 },
  snow: { top: '#A9D4EE', mid: '#CFE7F8', bot: '#EFF8FF', ridge: ['#B6D6EA', '#8FB6D2', '#6E90AE'], sun: '255,255,255', cloud: 0.6 },
  underworld: { top: '#0B0820', mid: '#2A1A54', bot: '#4A3178', ridge: ['#6A4EA6', '#4E3A80', '#33245C'], sun: '150,235,196', cloud: 0.14 },
};

export function drawBackdrop(ctx, mood, t) {
  const c = SKY[mood] || SKY.day;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, c.top);
  g.addColorStop(0.55, c.mid);
  g.addColorStop(1, c.bot);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 星（夜 / 幽冥 / 深海）
  if (mood === 'night' || mood === 'underworld' || mood === 'underwater') {
    ctx.save();
    for (let i = 0; i < 70; i++) {
      const x = hash(i, 31) * W, y = hash(i, 37) * H * 0.58;
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * (0.5 + (i % 5) * 0.17) + i));
      ctx.fillStyle = `rgba(226,238,255,${(0.55 * tw).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(x, y, 0.9 + (i % 3) * 0.5, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  // 天体（日 / 月）
  const sx = W * 0.74, sy = H * 0.20;
  const sr = mood === 'night' ? 30 : 34;
  const sg = ctx.createRadialGradient(sx, sy, sr * 0.3, sx, sy, sr * 5.2);
  sg.addColorStop(0, `rgba(${c.sun},0.95)`);
  sg.addColorStop(0.18, `rgba(${c.sun},0.42)`);
  sg.addColorStop(1, `rgba(${c.sun},0)`);
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.arc(sx, sy, sr * 5.2, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(sx, sy, sr, 0, TAU);
  ctx.fillStyle = `rgba(${c.sun},0.95)`; ctx.fill();
  if (mood === 'night') {
    ctx.save();
    ctx.beginPath(); ctx.arc(sx, sy, sr, 0, TAU); ctx.clip();
    ctx.fillStyle = c.top;
    ctx.beginPath(); ctx.arc(sx - sr * 0.5, sy - sr * 0.28, sr * 0.94, 0, TAU); ctx.fill();
    ctx.restore();
  }

  // 云（按气氛强度）
  if (c.cloud > 0) {
    ctx.save();
    ctx.globalAlpha = c.cloud;
    for (let i = 0; i < CLOUDS.length; i += 2) {
      const q = CLOUDS[i];
      const x = ((q.x + t * q.sp * 3) % (W + 480)) - 240;
      const y = 40 + q.y * 0.55;
      drawCloud(ctx, x, y, q.s * 1.25, q.a * 0.9);
    }
    ctx.restore();
  }

  // 远山三层（空气透视）
  const baseY = H * 0.84;
  ridge(ctx, 0, baseY - 30, 120, c.ridge[0], 1.0 + (mood.length % 3), 0.0042, 0.85);
  if (mood === 'day' || mood === 'dusk' || mood === 'heaven') {
    drawPagoda(ctx, W * 0.20, baseY - 78, 0.9, c.ridge[0]);
  }
  ridge(ctx, 0, baseY + 26, 110, c.ridge[1], 2.3, 0.0056, 0.92);
  ridge(ctx, 0, baseY + 86, 78, c.ridge[2], 3.7, 0.0078, 0.96);
  // 最远一层山脊的受光边（让层次在暗场面也读得出来）
  ctx.save();
  ctx.globalAlpha = 0.5;
  ridge(ctx, 0, baseY - 28, 120, `rgba(${c.sun},0.55)`, 1.0 + (mood.length % 3), 0.0042, 0.5);
  ctx.restore();

  // 地平线辉光
  const hg = ctx.createLinearGradient(0, H * 0.74, 0, H);
  hg.addColorStop(0, `rgba(${c.sun},0)`);
  hg.addColorStop(0.5, `rgba(${c.sun},0.30)`);
  hg.addColorStop(1, `rgba(${c.sun},0)`);
  ctx.fillStyle = hg;
  ctx.fillRect(0, H * 0.74, W, H * 0.26);
}
