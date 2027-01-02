// ============================================================
//  art/people.js —— NPC 立绘（凡人与神仙妖魔）
//  约定：drawXxxArt(ctx, x, feetY, t, phase, ...) 原点在脚底
//  画法：共用骨架（肩-肘-手 IK / 髋-膝-踝）+ 脸 + 服装层次 + 道具 + 待机小动作
// ============================================================
import { sph, TAU, FONT, INK, SKIN, rr, oEllipse, oCircle, oRR } from './core.js';

const SKIN_L = '#FFE6C8', SKIN_M = '#F6CBA4', SKIN_D = '#D9A074';
const GOLD = '#FFD45A', GOLD_D = '#C8912A', GOLD_L = '#FFF3C4';

/* ---------- 画笔 ---------- */
function bone(ctx, x1, y1, x2, y2, w, col, inkW = 1.4, ink = INK) {
  ctx.lineCap = 'round';
  if (inkW > 0) {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.strokeStyle = ink; ctx.lineWidth = w + inkW * 2; ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke();
}

function poly(ctx, pts, fill, ink = INK, inkW = 1.3) {
  ctx.beginPath();
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (inkW > 0) { ctx.strokeStyle = ink; ctx.lineWidth = inkW; ctx.lineJoin = 'round'; ctx.stroke(); }
}

function ell(ctx, x, y, rx, ry, rot, fill, ink = INK, inkW = 1.2) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (inkW > 0) { ctx.strokeStyle = ink; ctx.lineWidth = inkW; ctx.stroke(); }
}

function rrect(ctx, x, y, w, h, r, fill, ink = INK, inkW = 1.2) {
  rr(ctx, x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (inkW > 0) { ctx.strokeStyle = ink; ctx.lineWidth = inkW; ctx.stroke(); }
}

function ik(sx, sy, hx, hy, L1, L2, dirSign) {
  let dx = hx - sx, dy = hy - sy;
  let d = Math.hypot(dx, dy) || 0.001;
  const m = L1 + L2 - 0.5;
  if (d > m) { const f = m / d; dx *= f; dy *= f; d = m; }
  hx = sx + dx; hy = sy + dy;
  const a = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
  const ang = Math.atan2(dy, dx) + dirSign * a;
  return { ex: sx + Math.cos(ang) * L1, ey: sy + Math.sin(ang) * L1, hx, hy };
}

/* 手臂（袖 + 手） */
function arm(ctx, sx, sy, hx, hy, o) {
  const r = ik(sx, sy, hx, hy, o.L1, o.L2, o.dir);
  bone(ctx, sx, sy, r.ex, r.ey, o.w + 1.6, o.sleeve, 1.4);
  bone(ctx, r.ex, r.ey, r.hx, r.hy, o.w, o.sleeve2 || o.sleeve, 1.4);
  if (o.cuff) {
    const a = Math.atan2(r.hy - r.ey, r.hx - r.ex);
    ctx.save();
    ctx.translate(r.ex + Math.cos(a) * o.L2 * 0.56, r.ey + Math.sin(a) * o.L2 * 0.56);
    ctx.rotate(a);
    rrect(ctx, -1.7, -(o.w * 0.78 + 1.2), 4.2, o.w * 1.56 + 2.4, 1.4, o.cuff, INK, 1.0);
    ctx.restore();
  }
  if (o.hand !== false) ell(ctx, r.hx, r.hy, o.hr || 2.9, o.hr || 2.9, 0, o.hand || SKIN_M, INK, 1.15);
  return r;
}

/* 腿（髋-膝-踝 + 鞋） */
function leg(ctx, hx, hy, t1, bend, o) {
  const kx = hx + Math.sin(t1) * o.L1, ky = hy + Math.cos(t1) * o.L1;
  const t2 = t1 - bend;
  const ax = kx + Math.sin(t2) * o.L2, ay = ky + Math.cos(t2) * o.L2;
  bone(ctx, hx, hy, kx, ky, o.w, o.up, 1.4);
  bone(ctx, kx, ky, ax, ay, o.w - 0.7, o.lo, 1.4);
  ctx.save();
  ctx.translate(ax, ay); ctx.rotate(t2 * 0.4);
  rrect(ctx, -3.2, -3.0, o.footLen || 8.6, o.footH || 4.4, 2.0, o.foot, INK, 1.15);
  ctx.restore();
  return { ax, ay };
}

/* 站立双腿（带轻微呼吸重心） */
function standLegs(ctx, t, phase, o) {
  const sw = Math.sin(t * 1.2 + phase) * 0.03;
  leg(ctx, -o.sep, -o.hipY, 0.06 + sw, 0.10, o);
  leg(ctx, o.sep, -o.hipY, -0.06 - sw, 0.10, o);
}

/* 眼睛（open / shut / angry / 小点） */
function eyes(ctx, x, y, r, mode = 'open', look = 0.2) {
  for (const sd of [-1, 1]) {
    const ex = x + sd * r;
    if (mode === 'shut') {
      ctx.strokeStyle = '#3A2A22'; ctx.lineWidth = 1.3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(ex - 1.7, y); ctx.quadraticCurveTo(ex, y + 1.6, ex + 1.7, y); ctx.stroke();
    } else if (mode === 'angry') {
      ell(ctx, ex, y, 1.9, 1.6, 0, '#FFFFFF', 'rgba(50,30,20,0.5)', 0.7);
      ctx.beginPath(); ctx.arc(ex + sd * -look, y + 0.2, 1.15, 0, TAU); ctx.fillStyle = '#2A1C16'; ctx.fill();
    } else if (mode === 'wide') {
      ell(ctx, ex, y, 2.1, 2.2, 0, '#FFFFFF', 'rgba(50,30,20,0.55)', 0.8);
      ctx.beginPath(); ctx.arc(ex + look, y + 0.2, 1.1, 0, TAU); ctx.fillStyle = '#2A1C16'; ctx.fill();
    } else {
      ell(ctx, ex, y, 1.85, 1.95, 0, '#FFFFFF', 'rgba(50,30,20,0.5)', 0.7);
      ctx.beginPath(); ctx.arc(ex + look, y + 0.3, 1.2, 0, TAU); ctx.fillStyle = '#2A1C16'; ctx.fill();
      ctx.beginPath(); ctx.arc(ex + look - 0.5, y - 0.5, 0.5, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.fill();
    }
  }
}

function mouth(ctx, x, y, w, mode = 'smile', col = '#9A5540') {
  ctx.strokeStyle = col; ctx.lineWidth = 1.25; ctx.lineCap = 'round';
  if (mode === 'open') {
    ell(ctx, x, y + 1.2, w * 0.75, w * 0.62, 0, '#7A3B33', col, 1.0);
  } else if (mode === 'flat') {
    ctx.beginPath(); ctx.moveTo(x - w, y); ctx.lineTo(x + w, y); ctx.stroke();
  } else if (mode === 'frown') {
    ctx.beginPath(); ctx.moveTo(x - w, y + 1); ctx.quadraticCurveTo(x, y - w * 0.8, x + w, y + 1); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x, y + w * 0.95, x + w, y); ctx.stroke();
  }
}

/* 一张脸：耳 + 头（sph）+ 腮红 + 眼 + 眉 + 鼻 + 嘴 */
function face(ctx, r, o = {}) {
  const sk = o.skin || SKIN_L, sk2 = o.skin2 || SKIN_M, sk3 = o.skin3 || SKIN_D;
  ell(ctx, -r * 0.95, 0.4, r * 0.24, r * 0.32, 0, sk2, INK, 1.1);
  ell(ctx, r * 0.95, 0.4, r * 0.24, r * 0.32, 0, sk2, INK, 1.1);
  sph(ctx, 0, 0, r, r * 1.04, o.light || '#FFF0DA', sk, sk3, INK, 1.5);
  if (o.blush !== 0) {
    ctx.globalAlpha = 0.28;
    ell(ctx, -r * 0.62, r * 0.34, r * 0.3, r * 0.2, 0, '#F0765F', null, 0);
    ell(ctx, r * 0.62, r * 0.34, r * 0.3, r * 0.2, 0, '#F0765F', null, 0);
    ctx.globalAlpha = 1;
  }
  eyes(ctx, 0, r * 0.02, r * 0.46, o.eyes || 'open', o.look === undefined ? 0.2 : o.look);
  // 眉
  ctx.strokeStyle = o.browCol || '#3A2A22'; ctx.lineWidth = o.browW || 1.2; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    const bx = sd * r * 0.46, by = -r * 0.34;
    const tilt = (o.brow || 0) * sd;
    ctx.beginPath(); ctx.moveTo(bx - sd * r * 0.22, by - tilt * r * 0.16);
    ctx.quadraticCurveTo(bx, by - r * 0.12 - tilt * r * 0.1, bx + sd * r * 0.22, by + tilt * r * 0.1);
    ctx.stroke();
  }
  // 鼻
  ctx.strokeStyle = 'rgba(160,110,80,0.6)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0.2, r * 0.18); ctx.lineTo(0.9, r * 0.38); ctx.quadraticCurveTo(0.1, r * 0.46, -0.7, r * 0.38); ctx.stroke();
  mouth(ctx, 0, r * 0.62, r * 0.28, o.mouth || 'smile', o.mouthCol);
}

/* 胡须（多种） */
function beard(ctx, r, kind, col = '#F2F2F2') {
  ctx.fillStyle = col; ctx.strokeStyle = 'rgba(60,50,40,0.55)'; ctx.lineWidth = 1;
  if (kind === 'long') {
    ctx.beginPath();
    ctx.moveTo(-r * 0.72, r * 0.52);
    ctx.quadraticCurveTo(-r * 0.9, r * 1.9, 0, r * 2.5);
    ctx.quadraticCurveTo(r * 0.9, r * 1.9, r * 0.72, r * 0.52);
    ctx.quadraticCurveTo(0, r * 0.86, -r * 0.72, r * 0.52);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (kind === 'goatee') {
    ctx.beginPath();
    ctx.moveTo(-r * 0.4, r * 0.7);
    ctx.quadraticCurveTo(-r * 0.42, r * 1.5, 0, r * 1.8);
    ctx.quadraticCurveTo(r * 0.42, r * 1.5, r * 0.4, r * 0.7);
    ctx.quadraticCurveTo(0, r * 1.0, -r * 0.4, r * 0.7);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (kind === 'full') {
    ctx.beginPath();
    ctx.moveTo(-r * 0.86, r * 0.28);
    ctx.quadraticCurveTo(-r * 0.92, r * 1.3, 0, r * 1.7);
    ctx.quadraticCurveTo(r * 0.92, r * 1.3, r * 0.86, r * 0.28);
    ctx.quadraticCurveTo(r * 0.6, r * 0.8, 0, r * 0.82);
    ctx.quadraticCurveTo(-r * 0.6, r * 0.8, -r * 0.86, r * 0.28);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  // 髭
  if (kind !== 'goatee') {
    ctx.beginPath();
    ctx.moveTo(-r * 0.44, r * 0.5);
    ctx.quadraticCurveTo(-r * 0.16, r * 0.26, 0, r * 0.46);
    ctx.quadraticCurveTo(r * 0.16, r * 0.26, r * 0.44, r * 0.5);
    ctx.quadraticCurveTo(r * 0.18, r * 0.66, 0, r * 0.62);
    ctx.quadraticCurveTo(-r * 0.18, r * 0.66, -r * 0.44, r * 0.5);
    ctx.closePath(); ctx.fill();
  }
}

/* 头光 */
function halo(ctx, y, r, col = '255,226,140', a = 0.34) {
  const g = ctx.createRadialGradient(0, y, r * 0.4, 0, y, r);
  g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, y, r, 0, TAU); ctx.fill();
}

/* 地面阴影 */
function shadow(ctx, w = 13) {
  ctx.save();
  ctx.globalAlpha = 0.2; ctx.fillStyle = '#1A0F06';
  ctx.beginPath(); ctx.ellipse(0, 0.6, w, 3.4, 0, 0, TAU); ctx.fill();
  ctx.restore();
}

/* 待机呼吸 */
function idle(t, phase, amp = 1.2) {
  return Math.sin(t * 1.4 + phase) * amp;
}

const DRAGON_PAL = {
  dragonking:   { robe: '#2F7F6E', robe2: '#1D5A4E', trim: '#F2C14E', scale: '#57A894', beard: '#E8F6EF', horn: '#E8D7A8' }, // 东海 · 青
  dragonking_s: { robe: '#A63A2E', robe2: '#7A241C', trim: '#F2C14E', scale: '#D2685A', beard: '#FFEDE4', horn: '#F0DCC0' }, // 南海 · 赤
  dragonking_w: { robe: '#D8DEE4', robe2: '#A8B2BC', trim: '#F2C14E', scale: '#F2F6FA', beard: '#FFFFFF', horn: '#EFE3C8' }, // 西海 · 白
  dragonking_n: { robe: '#2B3556', robe2: '#1B2340', trim: '#E8C15A', scale: '#4A5880', beard: '#DCE4F6', horn: '#D8D2B8' }, // 北海 · 玄
};

const DEMON_KINGS = {
  niu:    { fur: '#4A3B33', fur2: '#2E2521', face: '#C8A98A', trim: '#E8C15A', robe: '#7B2F25', robe2: '#4E1C16', band: '#F2B33D' }, // 牛魔王：黑牛 + 赤金甲
  jiao:   { fur: '#1F6B7A', fur2: '#124A57', face: '#9FD8E0', trim: '#D8E86A', robe: '#0F5A6E', robe2: '#0A3E4E', band: '#8CE0E8' }, // 蛟魔王：青蛟 + 水色甲
  peng:   { fur: '#6B4A2A', fur2: '#3F2A16', face: '#F2D28A', trim: '#F2C14E', robe: '#8A5A1E', robe2: '#5A3A10', band: '#FFE08A' }, // 鹏魔王：金翅大鹏
  shituo: { fur: '#8A6A3A', fur2: '#5A4322', face: '#E8C79A', trim: '#E8B84A', robe: '#6A4B22', robe2: '#43301A', band: '#FFD98A' }, // 狮驼王：狮鬃
  mihou:  { fur: '#6E4A30', fur2: '#452D1C', face: '#E2B98F', trim: '#BFC8D2', robe: '#3E4A5A', robe2: '#26303C', band: '#9FB4C8' }, // 猕猴王：灰蓝甲
  yurong: { fur: '#C8922E', fur2: '#8A5E17', face: '#F6E1B4', trim: '#FFE27A', robe: '#A8681E', robe2: '#6E4210', band: '#FFE9A8' }, // 禺狨王：金丝猴
};

function drawSpeechBubble(ctx, cx, topY, text, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = `600 13px ${FONT}`;
  const maxW = 210;
  const words = /[\u4e00-\u9fff]/.test(text) ? Array.from(text) : text.split(' ');
  const sep = /[\u4e00-\u9fff]/.test(text) ? '' : ' ';
  const lines = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? cur + sep + w : w;
    if (ctx.measureText(next).width > maxW && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = next;
    }
  }
  if (cur) lines.push(cur);
  let wmax = 0;
  for (const l of lines) wmax = Math.max(wmax, ctx.measureText(l).width);
  const bw = wmax + 20;
  const bh = lines.length * 17 + 14;
  const bx = cx - bw / 2;
  const by = topY - bh - 10;

  ctx.fillStyle = 'rgba(20,16,10,0.28)';
  rr(ctx, bx + 2, by + 3, bw, bh, 10);
  ctx.fill();
  ctx.fillStyle = '#FFF8E6';
  rr(ctx, bx, by, bw, bh, 10);
  ctx.fill();
  ctx.strokeStyle = '#B98A4E';
  ctx.lineWidth = 2;
  rr(ctx, bx, by, bw, bh, 10);
  ctx.stroke();
  // 小尾巴
  ctx.beginPath();
  ctx.moveTo(cx - 7, by + bh - 1);
  ctx.lineTo(cx, by + bh + 9);
  ctx.lineTo(cx + 7, by + bh - 1);
  ctx.closePath();
  ctx.fillStyle = '#FFF8E6';
  ctx.fill();
  ctx.strokeStyle = '#B98A4E';
  ctx.beginPath();
  ctx.moveTo(cx - 7, by + bh - 1);
  ctx.lineTo(cx, by + bh + 9);
  ctx.lineTo(cx + 7, by + bh - 1);
  ctx.stroke();

  ctx.fillStyle = '#3A2A14';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  lines.forEach((l, i) => ctx.fillText(l, cx, by + 12 + i * 17));
  ctx.restore();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}



/* ============================================================
   小童（花果山小猴 / 村童）
   ============================================================ */
function drawKidArt(ctx, x, feetY, sc, t, phase, cheer) {
  const bob = idle(t, phase, 1.0) + (cheer ? Math.abs(Math.sin(t * 5 + phase)) * 3.0 : 0);
  ctx.save();
  ctx.translate(x, feetY);
  ctx.scale(sc || 1, sc || 1);
  shadow(ctx, 10);
  ctx.translate(0, -bob);

  const legO = { sep: 3.6, L1: 8.4, L2: 8.4, hipY: 16.2, w: 4.6, up: '#8A5A34', lo: '#C98B58', foot: '#3A2A1E', footLen: 8.0, footH: 4.0 };
  standLegs(ctx, t, phase, legO);

  // 红肚兜 + 短衫
  const g = ctx.createLinearGradient(-9, -36, 9, -12);
  g.addColorStop(0, '#F0625A'); g.addColorStop(1, '#C1302E');
  ctx.beginPath();
  ctx.moveTo(-8.4, -14);
  ctx.quadraticCurveTo(-10.4, -28, -6.0, -35.6);
  ctx.quadraticCurveTo(0, -38.4, 6.0, -35.6);
  ctx.quadraticCurveTo(10.4, -28, 8.4, -14);
  ctx.quadraticCurveTo(0, -11.6, -8.4, -14);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 金腰带 + 肚兜金纹
  rrect(ctx, -8.6, -20.6, 17.2, 3.6, 1.6, GOLD, INK, 1.0);
  ctx.strokeStyle = 'rgba(255,232,170,0.85)'; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.arc(0, -28.4, 4.2, 0.15, Math.PI - 0.15); ctx.stroke();

  // 手（欢呼时上下挥）
  const wave = cheer ? Math.sin(t * 6 + phase) : Math.sin(t * 1.6 + phase) * 0.2;
  arm(ctx, -7.2, -33.6, -11.4 - wave * 2.0, -33.0 - wave * 8.0, { L1: 7.2, L2: 7.2, dir: 1, w: 4.0, sleeve: '#D9463C', hand: '#F6CBA4' });
  arm(ctx, 7.2, -33.6, 11.4 + wave * 2.0, -33.0 - wave * 8.0, { L1: 7.2, L2: 7.2, dir: -1, w: 4.0, sleeve: '#D9463C', hand: '#F6CBA4' });

  // 头（小猴/娃娃脸）
  ctx.save();
  ctx.translate(0, -45.4);
  // 头发/绒毛
  ell(ctx, 0, -2.6, 9.4, 8.8, 0, '#7A4A24', INK, 1.3);
  ctx.translate(0, 1.0);
  face(ctx, 8.0, { eyes: 'wide', mouth: cheer ? 'open' : 'smile', skin: '#FBD9B4', skin2: '#E9B98E', skin3: '#C08A5E' });
  // 刘海
  ctx.beginPath();
  ctx.moveTo(-8.2, -2.6);
  ctx.quadraticCurveTo(-2.0, -7.6, 2.6, -3.2);
  ctx.quadraticCurveTo(5.6, -6.6, 8.2, -2.4);
  ctx.quadraticCurveTo(0, -5.4, -8.2, -2.6);
  ctx.closePath();
  ctx.fillStyle = '#7A4A24'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  // 双耳（猴耳）
  for (const sd of [-1, 1]) ell(ctx, sd * 8.4, 1.2, 2.2, 2.6, 0, '#E9B98E', INK, 1.1);
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   老者（村中老丈）
   ============================================================ */
function drawElderArt(ctx, x, feetY, t, phase) {
  const bob = idle(t, phase, 0.9);
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 12);
  ctx.translate(0, -bob);
  const sway = Math.sin(t * 1.5 + phase) * 0.03;

  // 弯背（整体略前倾）
  ctx.rotate(0.05 + sway * 0.3);

  const legO = { sep: 3.8, L1: 8.6, L2: 8.6, hipY: 17.0, w: 5.2, up: '#8B7A5E', lo: '#8B7A5E', foot: '#4E3A26', footLen: 9.0, footH: 4.2 };
  standLegs(ctx, t, phase, legO);

  // 褐袍
  const g = ctx.createLinearGradient(-10, -38, 10, -8);
  g.addColorStop(0, '#B99A6E'); g.addColorStop(0.55, '#9A7C54'); g.addColorStop(1, '#6E5638');
  ctx.beginPath();
  ctx.moveTo(-9.4, -10);
  ctx.quadraticCurveTo(-11.6, -26, -7.4, -34.6);
  ctx.quadraticCurveTo(0, -37.6, 7.4, -34.6);
  ctx.quadraticCurveTo(11.6, -26, 9.4, -10);
  ctx.quadraticCurveTo(0, -7.4, -9.4, -10);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.45; ctx.stroke();
  // 交领 + 腰带
  poly(ctx, [-5.4, -34.4, 1.0, -24.6, 5.6, -34.4, 2.8, -35.6, 1.0, -29.6, -2.8, -35.6], '#E7DAC0', INK, 1.0);
  rrect(ctx, -10.0, -22.4, 20.0, 4.0, 1.8, '#5C6B4A', INK, 1.1);
  // 袍褶
  ctx.strokeStyle = 'rgba(70,50,30,0.35)'; ctx.lineWidth = 1;
  for (const dx of [-4.6, 0.6, 5.0]) { ctx.beginPath(); ctx.moveTo(dx, -18); ctx.lineTo(dx * 1.2, -8.6); ctx.stroke(); }

  // 左手拄拐杖
  arm(ctx, -7.6, -33.0, -10.6, -27.4, { L1: 7.6, L2: 7.6, dir: 1, w: 4.4, sleeve: '#9A7C54', sleeve2: '#7E6240', cuff: '#D8C6A4', hand: '#F0C49C' });
  bone(ctx, -10.6, 0.4, -10.2, -33.6, 2.6, '#8A6A3A', 1.2);
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-10.2, -33.6); ctx.quadraticCurveTo(-9.2, -37.4, -6.6, -36.2); ctx.stroke();
  // 右手摆
  arm(ctx, 7.6, -33.0, 10.8, -25.6, { L1: 7.6, L2: 7.6, dir: -1, w: 4.4, sleeve: '#9A7C54', sleeve2: '#7E6240', cuff: '#D8C6A4', hand: '#F0C49C' });

  // 头
  ctx.save();
  ctx.translate(1.0, -44.6);
  ctx.rotate(-0.05);
  face(ctx, 8.4, { eyes: 'shut', mouth: 'smile', skin: '#F6D6B4', skin2: '#E6BB92', skin3: '#BC8C60', browCol: '#EDEDED', browW: 1.6 });
  // 白须长发
  beard(ctx, 8.4, 'long', '#F0F0EC');
  // 头顶发髻（白）
  ell(ctx, 0, -7.6, 6.4, 4.2, 0, '#F0F0EC', INK, 1.2);
  ell(ctx, 0, -11.6, 2.8, 2.4, 0, '#E4E4DE', INK, 1.1);
  // 白眉
  ctx.strokeStyle = '#F4F4F0'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 2.2, -2.8); ctx.quadraticCurveTo(sd * 4.6, -4.6, sd * 6.6, -2.6); ctx.stroke(); }
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   土地（小神，持杖矮个）
   ============================================================ */
function drawTudiArt(ctx, x, feetY, t, phase) {
  const bob = idle(t, phase, 1.0);
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 11);
  ctx.translate(0, -bob);

  const legO = { sep: 3.6, L1: 7.4, L2: 7.4, hipY: 14.6, w: 5.0, up: '#C99A46', lo: '#C99A46', foot: '#3E2E1E', footLen: 8.4, footH: 4.0 };
  standLegs(ctx, t, phase, legO);

  // 土黄袍
  const g = ctx.createLinearGradient(-10, -32, 10, -8);
  g.addColorStop(0, '#E0B45A'); g.addColorStop(0.5, '#C4923A'); g.addColorStop(1, '#8E6522');
  ctx.beginPath();
  ctx.moveTo(-9.6, -9);
  ctx.quadraticCurveTo(-11.6, -24, -7.6, -30.6);
  ctx.quadraticCurveTo(0, -33.4, 7.6, -30.6);
  ctx.quadraticCurveTo(11.6, -24, 9.6, -9);
  ctx.quadraticCurveTo(0, -6.6, -9.6, -9);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.45; ctx.stroke();
  // 官带（红）+ 方补
  rrect(ctx, -10.2, -21.0, 20.4, 4.2, 1.8, '#B5443A', INK, 1.1);
  rrect(ctx, -3.4, -18.0, 6.8, 6.4, 1.2, '#F2E6C6', INK, 1.0);
  ctx.fillStyle = '#8E6522'; ctx.beginPath(); ctx.arc(0, -14.8, 1.7, 0, TAU); ctx.fill();

  // 手持拐/牌
  arm(ctx, -7.4, -28.6, -10.2, -23.0, { L1: 6.8, L2: 6.8, dir: 1, w: 4.2, sleeve: '#C4923A', sleeve2: '#A2762A', cuff: '#F2E6C6', hand: '#F2C79E' });
  bone(ctx, -10.6, 0.4, -10.2, -30.0, 2.4, '#6E4B22', 1.2);
  ell(ctx, -10.2, -31.4, 3.0, 3.0, 0, GOLD, INK, 1.1);
  arm(ctx, 7.4, -28.6, 10.4, -21.4, { L1: 6.8, L2: 6.8, dir: -1, w: 4.2, sleeve: '#C4923A', sleeve2: '#A2762A', cuff: '#F2E6C6', hand: '#F2C79E' });

  // 头
  ctx.save();
  ctx.translate(0, -38.6);
  face(ctx, 8.4, { eyes: 'shut', mouth: 'smile', skin: '#F8D8B6', skin2: '#E8BC94', skin3: '#BC8C60', browCol: '#F2F2EE', browW: 1.8 });
  beard(ctx, 8.4, 'long', '#F4F4F0');
  // 乌纱小帽（双翅）
  ctx.beginPath();
  ctx.moveTo(-8.6, -4.6);
  ctx.quadraticCurveTo(-8.0, -12.6, 0, -13.4);
  ctx.quadraticCurveTo(8.0, -12.6, 8.6, -4.6);
  ctx.quadraticCurveTo(0, -7.4, -8.6, -4.6);
  ctx.closePath();
  ctx.fillStyle = '#2A2A32'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  for (const sd of [-1, 1]) {
    const w2 = Math.sin(t * 3 + phase + sd) * 0.8;
    rrect(ctx, sd * 8.6 - (sd > 0 ? 0 : 6.4), -9.6 + w2, 6.4, 2.4, 1.2, '#2A2A32', INK, 1.0);
  }
  rrect(ctx, -8.8, -6.0, 17.6, 3.0, 1.4, '#3A3A44', INK, 1.0);
  ell(ctx, 0, -7.8, 2.0, 2.0, 0, '#B5443A', INK, 0.9);
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   土地公（老农神，拄拐）
   ============================================================ */
function drawTudigongArt(ctx, x, feetY, t, phase) {
  const bob = idle(t, phase, 1.0);
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 12);
  ctx.translate(0, -bob);
  ctx.rotate(0.04);

  const legO = { sep: 3.8, L1: 8.0, L2: 8.0, hipY: 15.8, w: 5.2, up: '#8A6A42', lo: '#8A6A42', foot: '#3A2A1C', footLen: 8.8, footH: 4.2 };
  standLegs(ctx, t, phase, legO);

  const g = ctx.createLinearGradient(-10, -34, 10, -8);
  g.addColorStop(0, '#C49A62'); g.addColorStop(0.5, '#A67C46'); g.addColorStop(1, '#7A5A2C');
  ctx.beginPath();
  ctx.moveTo(-9.8, -9.4);
  ctx.quadraticCurveTo(-12.0, -25, -7.8, -32.4);
  ctx.quadraticCurveTo(0, -35.2, 7.8, -32.4);
  ctx.quadraticCurveTo(12.0, -25, 9.8, -9.4);
  ctx.quadraticCurveTo(0, -7.0, -9.8, -9.4);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.45; ctx.stroke();
  // 围裙（土黄布）
  poly(ctx, [-6.4, -18, 6.4, -18, 5.6, -8.0, -5.6, -8.0], '#D8C08A', INK, 1.1);
  rrect(ctx, -10.2, -22.6, 20.4, 4.0, 1.8, '#7A4A2A', INK, 1.1);

  arm(ctx, -7.6, -30.0, -10.8, -24.0, { L1: 7.2, L2: 7.2, dir: 1, w: 4.4, sleeve: '#A67C46', sleeve2: '#876034', cuff: '#D8C08A', hand: '#F2C79E' });
  bone(ctx, -11.0, 0.4, -10.6, -31.4, 2.8, '#7A5A34', 1.2);
  arm(ctx, 7.6, -30.0, 11.0, -23.0, { L1: 7.2, L2: 7.2, dir: -1, w: 4.4, sleeve: '#A67C46', sleeve2: '#876034', cuff: '#D8C08A', hand: '#F2C79E' });

  ctx.save();
  ctx.translate(0, -40.0);
  face(ctx, 8.8, { eyes: 'shut', mouth: 'smile', skin: '#F4D2AE', skin2: '#E2B58C', skin3: '#B8885C', browCol: '#F2F2EE', browW: 2.0 });
  beard(ctx, 8.8, 'long', '#F4F4F0');
  // 土地公帽（软布帽 + 小方顶）
  ctx.beginPath();
  ctx.moveTo(-9.2, -4.4);
  ctx.quadraticCurveTo(-9.4, -12.0, 0, -13.6);
  ctx.quadraticCurveTo(9.4, -12.0, 9.2, -4.4);
  ctx.quadraticCurveTo(0, -7.6, -9.2, -4.4);
  ctx.closePath();
  ctx.fillStyle = '#8E5A2E'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  rrect(ctx, -4.6, -17.6, 9.2, 5.0, 1.6, '#A66C38', INK, 1.1);
  rrect(ctx, -10.0, -6.4, 20.0, 3.0, 1.4, '#C9873A', INK, 1.0);
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   樵夫（斗笠 + 斧）
   ============================================================ */
function drawWoodcutterArt(ctx, x, feetY, t, phase) {
  const bob = idle(t, phase, 1.0);
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 12);
  ctx.translate(0, -bob);

  const legO = { sep: 4.0, L1: 9.0, L2: 9.0, hipY: 18.0, w: 5.4, up: '#4E6B4A', lo: '#4E6B4A', foot: '#332517', footLen: 10.0, footH: 4.4 };
  standLegs(ctx, t, phase, legO);

  // 短打（绿）
  const g = ctx.createLinearGradient(-10, -38, 10, -10);
  g.addColorStop(0, '#6F9463'); g.addColorStop(0.55, '#557A4C'); g.addColorStop(1, '#375434');
  ctx.beginPath();
  ctx.moveTo(-9.4, -11);
  ctx.quadraticCurveTo(-11.4, -27, -7.4, -35.4);
  ctx.quadraticCurveTo(0, -38.2, 7.4, -35.4);
  ctx.quadraticCurveTo(11.4, -27, 9.4, -11);
  ctx.quadraticCurveTo(0, -8.4, -9.4, -11);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.45; ctx.stroke();
  // 布腰带 + 布巾
  rrect(ctx, -10.0, -22.6, 20.0, 4.4, 1.8, '#8A6A3A', INK, 1.1);
  ctx.beginPath();
  ctx.moveTo(3.4, -22.6); ctx.quadraticCurveTo(6.0, -16, 4.2, -10.6);
  ctx.lineTo(6.4, -10.4); ctx.quadraticCurveTo(8.2, -16, 5.8, -22.6);
  ctx.closePath(); ctx.fillStyle = '#8A6A3A'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.0; ctx.stroke();

  // 左臂垂下，右手扛斧在肩
  arm(ctx, -7.4, -33.0, -10.6, -25.0, { L1: 7.8, L2: 7.8, dir: 1, w: 4.4, sleeve: '#557A4C', sleeve2: '#3F5E3A', cuff: '#C8B48A', hand: '#F0C49C' });
  // 斧头（肩扛）
  ctx.save();
  ctx.translate(9.6, -32.0);
  ctx.rotate(-0.62 + Math.sin(t * 1.4 + phase) * 0.03);
  bone(ctx, 0, 14, 0, -20, 2.8, '#8A6A3A', 1.2);
  ctx.beginPath();
  ctx.moveTo(-1.6, -20.0);
  ctx.quadraticCurveTo(-9.0, -23.0, -11.0, -14.0);
  ctx.quadraticCurveTo(-6.6, -10.4, -0.6, -12.6);
  ctx.closePath();
  const ag = ctx.createLinearGradient(-11, -22, 0, -11);
  ag.addColorStop(0, '#E8EEF4'); ag.addColorStop(1, '#98A6B4');
  ctx.fillStyle = ag; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
  arm(ctx, 7.4, -33.0, 9.8, -32.4, { L1: 7.8, L2: 7.8, dir: -1, w: 4.4, sleeve: '#557A4C', sleeve2: '#3F5E3A', cuff: '#C8B48A', hand: '#F0C49C' });

  // 头 + 斗笠
  ctx.save();
  ctx.translate(0, -43.6);
  face(ctx, 8.2, { eyes: 'open', mouth: 'smile', skin: '#F6D4AE', skin2: '#E6BA90', skin3: '#BC8A5C', browCol: '#3A2A22' });
  beard(ctx, 8.2, 'goatee', '#3A2A22');
  // 斗笠
  ctx.beginPath();
  ctx.moveTo(-13.6, -4.6);
  ctx.quadraticCurveTo(-7.0, -14.6, 0, -15.4);
  ctx.quadraticCurveTo(7.0, -14.6, 13.6, -4.6);
  ctx.quadraticCurveTo(0, -8.6, -13.6, -4.6);
  ctx.closePath();
  ctx.fillStyle = '#D9C083'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  // 笠纹
  ctx.strokeStyle = 'rgba(120,90,40,0.5)'; ctx.lineWidth = 0.9;
  for (let i = 1; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(-12.4 + i * 3.0, -5.4 - i * 1.4); ctx.quadraticCurveTo(0, -7.6 - i * 1.6, 12.4 - i * 3.0, -5.4 - i * 1.4); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(0, -15.4); ctx.lineTo(0, -8.6); ctx.stroke();
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   菩提祖师（白袍道者，拂尘）
   ============================================================ */
function drawSageArt(ctx, x, feetY, t, phase) {
  const bob = idle(t, phase, 1.2);
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 13);
  ctx.translate(0, -bob);

  // 仙气（脚下云）
  ctx.save(); ctx.globalAlpha = 0.42;
  for (let i = 0; i < 3; i++) {
    const px = -12 + i * 12 + Math.sin(t * 1.2 + i) * 3.0;
    ell(ctx, px, 1.4, 8.4, 3.0, 0, '#F2FBFF', null, 0);
  }
  ctx.restore();

  const legO = { sep: 4.0, L1: 9.4, L2: 9.4, hipY: 18.6, w: 5.2, up: '#DCE6F0', lo: '#DCE6F0', foot: '#5A5A6A', footLen: 9.4, footH: 4.2 };
  standLegs(ctx, t, phase, legO);

  // 白道袍（宽袖）
  const g = ctx.createLinearGradient(-12, -42, 12, -8);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.55, '#EAF1F8'); g.addColorStop(1, '#BFD2E2');
  ctx.beginPath();
  ctx.moveTo(-11.0, -9.4);
  ctx.quadraticCurveTo(-13.6, -27, -8.6, -38.4);
  ctx.quadraticCurveTo(0, -41.4, 8.6, -38.4);
  ctx.quadraticCurveTo(13.6, -27, 11.0, -9.4);
  ctx.quadraticCurveTo(0, -6.6, -11.0, -9.4);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.45; ctx.stroke();
  // 卦纹紫边 + 交领
  ctx.strokeStyle = '#7A6BB0'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(-10.6, -12.4); ctx.quadraticCurveTo(0, -9.6, 10.6, -12.4); ctx.stroke();
  poly(ctx, [-5.6, -38.4, 1.0, -28.0, 5.8, -38.4, 2.8, -39.6, 1.0, -33.0, -2.8, -39.6], '#F6FAFF', INK, 1.0);
  // 太极纹
  ell(ctx, 0, -24.0, 4.2, 4.2, 0, '#F4F8FC', INK, 1.1);
  ctx.fillStyle = '#3A3A48';
  ctx.beginPath(); ctx.arc(0, -24.0, 4.2, -Math.PI / 2, Math.PI / 2); ctx.fill();
  ell(ctx, 0, -26.1, 1.3, 1.3, 0, '#F4F8FC', null, 0);
  ell(ctx, 0, -21.9, 1.3, 1.3, 0, '#3A3A48', null, 0);
  rrect(ctx, -11.0, -20.4, 22.0, 3.6, 1.6, '#7A6BB0', INK, 1.0);

  // 右臂持拂尘
  const sw = Math.sin(t * 1.6 + phase) * 0.08;
  const hand = { L1: 8.4, L2: 8.4, dir: -1, w: 4.6, sleeve: '#F2F8FD', sleeve2: '#DCE8F4', cuff: '#7A6BB0', hand: '#F6D3AE' };
  arm(ctx, -7.4, -34.8, -11.6, -28.0, { L1: 8.4, L2: 8.4, dir: 1, w: 4.6, sleeve: '#F2F8FD', sleeve2: '#DCE8F4', cuff: '#7A6BB0', hand: '#F6D3AE' });
  arm(ctx, 7.4, -34.8, 12.6, -33.0, hand);
  // 拂尘
  ctx.save();
  ctx.translate(12.6, -33.0);
  ctx.rotate(0.42 + sw);
  bone(ctx, 0, 4, 0, -16, 2.4, '#8A6A3A', 1.1);
  for (let i = 0; i < 7; i++) {
    const a = -0.6 + i * 0.2 + Math.sin(t * 2.0 + i) * 0.05;
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, -16);
    ctx.quadraticCurveTo(Math.sin(a) * 9, -24, Math.sin(a) * 15 + sw * 20, -18 + Math.cos(a) * 4);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(120,140,160,0.5)'; ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(0, -16);
    ctx.quadraticCurveTo(Math.sin(a) * 9, -24, Math.sin(a) * 15 + sw * 20, -18 + Math.cos(a) * 4);
    ctx.stroke();
  }
  ctx.restore();

  // 头
  ctx.save();
  ctx.translate(0, -45.6);
  halo(ctx, 0, 26, '200,230,255', 0.3);
  face(ctx, 8.8, { eyes: 'shut', mouth: 'smile', skin: '#FBE4C4', skin2: '#EEC6A0', skin3: '#C29268', browCol: '#F6F6F2', browW: 1.8 });
  beard(ctx, 8.8, 'long', '#F8F8F4');
  // 道冠（紫金小冠 + 发髻）
  ell(ctx, 0, -8.2, 6.6, 4.6, 0, '#F2F2EE', INK, 1.2);
  ctx.beginPath();
  ctx.moveTo(-5.4, -10.6);
  ctx.quadraticCurveTo(0, -17.6, 5.4, -10.6);
  ctx.quadraticCurveTo(0, -13.0, -5.4, -10.6);
  ctx.closePath();
  ctx.fillStyle = '#7A6BB0'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  ell(ctx, 0, -12.4, 1.8, 1.8, 0, GOLD, INK, 0.9);
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   太白金星（星冠 + 白袍 + 拂尘 + 星辉）
   ============================================================ */
function drawTaibaiArt(ctx, x, feetY, t, phase) {
  const bob = Math.sin(t * 1.2 + phase) * 2.2 + 1.2;   // 飘浮
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 12);
  ctx.translate(0, -bob - 2);

  // 脚下祥云
  ctx.save(); ctx.globalAlpha = 0.75;
  for (let i = 0; i < 3; i++) {
    const px = -11 + i * 11 + Math.sin(t * 1.3 + i * 1.1) * 2.4;
    ell(ctx, px, 3.0, 8.0, 3.4, 0, '#FFFFFF', 'rgba(150,190,220,0.5)', 0.9);
  }
  ctx.restore();

  const legO = { sep: 3.8, L1: 8.8, L2: 8.8, hipY: 17.6, w: 5.0, up: '#E8F0F8', lo: '#E8F0F8', foot: '#5A6480', footLen: 9.0, footH: 4.0 };
  standLegs(ctx, t, phase, legO);

  const g = ctx.createLinearGradient(-11, -42, 11, -8);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.5, '#E6F0FA'); g.addColorStop(1, '#B4C8E0');
  ctx.beginPath();
  ctx.moveTo(-10.6, -9.6);
  ctx.quadraticCurveTo(-13.0, -27, -8.4, -37.6);
  ctx.quadraticCurveTo(0, -40.4, 8.4, -37.6);
  ctx.quadraticCurveTo(13.0, -27, 10.6, -9.6);
  ctx.quadraticCurveTo(0, -6.8, -10.6, -9.6);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.45; ctx.stroke();
  // 蓝边 + 星纹
  ctx.strokeStyle = '#6E9ED8'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-10.2, -12.6); ctx.quadraticCurveTo(0, -9.8, 10.2, -12.6); ctx.stroke();
  for (const [sx, sy, sr] of [[-5.0, -28.0, 2.0], [4.4, -22.0, 1.6], [-2.0, -18.6, 1.4]]) {
    ctx.fillStyle = 'rgba(255,224,120,0.95)';
    ctx.beginPath();
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4, rr2 = k % 2 ? sr * 0.38 : sr;
      ctx.lineTo(sx + Math.cos(a) * rr2, sy + Math.sin(a) * rr2);
    }
    ctx.closePath(); ctx.fill();
  }
  poly(ctx, [-5.4, -37.6, 1.0, -27.4, 5.6, -37.6, 2.8, -38.8, 1.0, -32.4, -2.8, -38.8], '#F8FCFF', INK, 1.0);
  rrect(ctx, -10.8, -21.0, 21.6, 3.6, 1.6, '#6E9ED8', INK, 1.0);

  // 左臂托星牌，右臂举拂尘
  arm(ctx, -7.2, -34.2, -11.4, -26.6, { L1: 8.0, L2: 8.0, dir: 1, w: 4.4, sleeve: '#F4FAFF', sleeve2: '#DCEAF8', cuff: '#6E9ED8', hand: '#F8D8B4' });
  arm(ctx, 7.2, -34.2, 12.2, -31.4, { L1: 8.0, L2: 8.0, dir: -1, w: 4.4, sleeve: '#F4FAFF', sleeve2: '#DCEAF8', cuff: '#6E9ED8', hand: '#F8D8B4' });
  ctx.save();
  ctx.translate(12.2, -31.4);
  ctx.rotate(0.38 + Math.sin(t * 1.5 + phase) * 0.07);
  bone(ctx, 0, 4, 0, -14, 2.2, '#8A6A3A', 1.1);
  for (let i = 0; i < 6; i++) {
    const a = -0.56 + i * 0.22;
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, -14);
    ctx.quadraticCurveTo(Math.sin(a) * 8, -21, Math.sin(a) * 13, -16 + Math.cos(a) * 3);
    ctx.stroke();
  }
  ctx.restore();

  // 头
  ctx.save();
  ctx.translate(0, -45.0);
  halo(ctx, -2, 28, '255,232,150', 0.36);
  face(ctx, 8.4, { eyes: 'shut', mouth: 'smile', skin: '#FBE6C8', skin2: '#EFC9A2', skin3: '#C4946A', browCol: '#F8F8F4', browW: 1.7 });
  beard(ctx, 8.4, 'long', '#F8F8F6');
  // 星冠（三层金星）
  ctx.save();
  ctx.translate(0, -8.0);
  ctx.beginPath();
  ctx.moveTo(-7.0, 0.6);
  ctx.lineTo(-5.4, -6.6);
  ctx.lineTo(0, -10.6);
  ctx.lineTo(5.4, -6.6);
  ctx.lineTo(7.0, 0.6);
  ctx.closePath();
  const cg = ctx.createLinearGradient(0, -10, 0, 1);
  cg.addColorStop(0, '#FFE9A0'); cg.addColorStop(1, '#D9A22C');
  ctx.fillStyle = cg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#FFF7DA';
  for (const dx of [-4.4, 0, 4.4]) {
    const sr = dx === 0 ? 2.4 : 1.8;
    ctx.beginPath();
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, rr2 = k % 2 ? sr * 0.36 : sr; ctx.lineTo(dx + Math.cos(a) * rr2, -3.6 + Math.sin(a) * rr2); }
    ctx.closePath(); ctx.fill();
  }
  ell(ctx, 0, -6.0, 1.9, 1.9, 0, '#6EC8F0', INK, 0.9);
  ctx.restore();
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   弼马温属下（绿袍小吏，名册）
   ============================================================ */
function drawStableOfficerArt(ctx, x, feetY, t, phase) {
  const bob = idle(t, phase, 1.0);
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 11);
  ctx.translate(0, -bob);

  const legO = { sep: 3.6, L1: 8.6, L2: 8.6, hipY: 17.4, w: 5.0, up: '#2E6B52', lo: '#2E6B52', foot: '#2A2118', footLen: 8.8, footH: 4.2 };
  standLegs(ctx, t, phase, legO);

  const g = ctx.createLinearGradient(-10, -38, 10, -8);
  g.addColorStop(0, '#4C9C78'); g.addColorStop(0.5, '#35775C'); g.addColorStop(1, '#204C3C');
  ctx.beginPath();
  ctx.moveTo(-9.6, -9.6);
  ctx.quadraticCurveTo(-11.6, -26, -7.6, -34.6);
  ctx.quadraticCurveTo(0, -37.4, 7.6, -34.6);
  ctx.quadraticCurveTo(11.6, -26, 9.6, -9.6);
  ctx.quadraticCurveTo(0, -7.0, -9.6, -9.6);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.45; ctx.stroke();
  // 补子（小方）+ 腰带
  rrect(ctx, -4.0, -30.0, 8.0, 7.0, 1.2, '#F2E8C8', INK, 1.0);
  ctx.fillStyle = '#35775C'; ctx.beginPath(); ctx.arc(0, -26.6, 1.8, 0, TAU); ctx.fill();
  rrect(ctx, -10.2, -21.2, 20.4, 3.8, 1.6, '#C8A24A', INK, 1.0);

  // 手持名册
  arm(ctx, -7.4, -32.6, -11.6, -26.4, { L1: 7.6, L2: 7.6, dir: 1, w: 4.2, sleeve: '#35775C', sleeve2: '#265B46', cuff: '#C8A24A', hand: '#F4CCA4' });
  arm(ctx, 7.4, -32.6, 10.6, -26.0, { L1: 7.6, L2: 7.6, dir: -1, w: 4.2, sleeve: '#35775C', sleeve2: '#265B46', cuff: '#C8A24A', hand: '#F4CCA4' });
  ctx.save();
  ctx.translate(11.0, -25.6); ctx.rotate(-0.12 + Math.sin(t * 1.5 + phase) * 0.04);
  rrect(ctx, -6.0, -5.0, 12.0, 9.0, 1.2, '#F4EBD0', INK, 1.1);
  ctx.strokeStyle = 'rgba(90,70,40,0.6)'; ctx.lineWidth = 0.8;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-4.0, -3.0 + i * 2.4); ctx.lineTo(4.0, -3.0 + i * 2.4); ctx.stroke(); }
  rrect(ctx, -0.8, -5.2, 1.6, 9.4, 0.6, '#3A3A48', INK, 0.8);
  ctx.restore();

  ctx.save();
  ctx.translate(0, -43.2);
  face(ctx, 8.0, { eyes: 'shut', mouth: 'flat', skin: '#F8DCB8', skin2: '#E8BE94', skin3: '#BE8E60', browCol: '#3A2A22' });
  beard(ctx, 8.0, 'goatee', '#3A2A22');
  // 官帽（乌纱 + 双翅）
  ctx.beginPath();
  ctx.moveTo(-8.6, -4.2);
  ctx.quadraticCurveTo(-8.2, -12.4, 0, -13.6);
  ctx.quadraticCurveTo(8.2, -12.4, 8.6, -4.2);
  ctx.quadraticCurveTo(0, -7.0, -8.6, -4.2);
  ctx.closePath();
  ctx.fillStyle = '#26262E'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  rrect(ctx, -9.0, -6.0, 18.0, 3.0, 1.4, '#34343E', INK, 1.0);
  for (const sd of [-1, 1]) {
    const w2 = Math.sin(t * 2.6 + phase + sd * 0.5) * 0.9;
    rrect(ctx, sd > 0 ? 8.6 : -13.4, -10.0 + w2, 4.8, 2.4, 1.2, '#26262E', INK, 0.9);
  }
  ctx.restore();
  ctx.restore();
}



/* ============================================================
   龟丞相（龟壳 + 绿袍 + 白须 + 笏板）
   ============================================================ */
function drawTurtleArt(ctx, x, feetY, t, phase) {
  const bob = idle(t, phase, 1.0);
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 14);
  ctx.translate(0, -bob);

  // 龟壳（在背后，大椭圆 + 甲片纹）
  ctx.beginPath(); ctx.ellipse(-3.4, -30.0, 13.4, 15.4, 0.08, 0, TAU);
  const sg = ctx.createLinearGradient(-16, -44, 8, -16);
  sg.addColorStop(0, '#8FC48C'); sg.addColorStop(0.5, '#5D9A64'); sg.addColorStop(1, '#33623F');
  ctx.fillStyle = sg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = 'rgba(30,70,40,0.45)'; ctx.lineWidth = 1.1;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-18, -42 + i * 6.2); ctx.lineTo(10, -42 + i * 6.2); ctx.stroke(); }
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-14 + i * 7, -46); ctx.lineTo(-14 + i * 7, -14); ctx.stroke(); }
  ctx.restore();

  const legO = { sep: 4.0, L1: 8.0, L2: 8.0, hipY: 16.4, w: 5.4, up: '#2E5E4A', lo: '#2E5E4A', foot: '#1E4234', footLen: 9.6, footH: 4.6 };
  standLegs(ctx, t, phase, legO);

  // 绿袍（鳞纹）
  const g = ctx.createLinearGradient(-10, -40, 10, -8);
  g.addColorStop(0, '#4F9C86'); g.addColorStop(0.5, '#357A66'); g.addColorStop(1, '#1E5044');
  ctx.beginPath();
  ctx.moveTo(-10.2, -9.4);
  ctx.quadraticCurveTo(-12.8, -27, -8.2, -37.4);
  ctx.quadraticCurveTo(0, -40.4, 8.2, -37.4);
  ctx.quadraticCurveTo(12.8, -27, 10.2, -9.4);
  ctx.quadraticCurveTo(0, -6.6, -10.2, -9.4);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.strokeStyle = 'rgba(210,245,230,0.42)'; ctx.lineWidth = 1;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
    const cx = -6.6 + c * 5.2 + (r % 2) * 2.6, cy = -32.6 + r * 4.6;
    ctx.beginPath(); ctx.arc(cx, cy, 2.6, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  }
  rrect(ctx, -11.2, -21.6, 22.4, 4.2, 1.8, GOLD, INK, 1.1);
  ell(ctx, 0, -19.4, 2.6, 2.6, 0, '#2C7A66', INK, 1.0);

  // 双手：右手托玉笏
  arm(ctx, -7.6, -34.4, -11.6, -27.0, { L1: 8.0, L2: 8.0, dir: 1, w: 4.6, sleeve: '#357A66', sleeve2: '#255E4E', cuff: GOLD, hand: '#BFE6CE' });
  arm(ctx, 7.6, -34.4, 11.6, -28.6, { L1: 8.0, L2: 8.0, dir: -1, w: 4.6, sleeve: '#357A66', sleeve2: '#255E4E', cuff: GOLD, hand: '#BFE6CE' });
  rrect(ctx, 10.2, -44.6, 4.6, 16.4, 1.8, '#F2F8E8', INK, 1.1);

  // 头（龟首 + 龙须）
  ctx.save();
  ctx.translate(0, -45.6);
  // 颈
  rrect(ctx, -4.4, 4.0, 8.8, 6.4, 3.0, '#6FAF86', INK, 1.2);
  ell(ctx, 0, 0.6, 8.8, 8.2, 0, '#8CC79A', INK, 1.5);
  // 吻（龟喙）
  ctx.beginPath();
  ctx.moveTo(-7.4, 1.6);
  ctx.quadraticCurveTo(-8.6, 6.0, -2.6, 7.0);
  ctx.quadraticCurveTo(3.4, 7.4, 6.4, 4.2);
  ctx.quadraticCurveTo(7.6, 1.2, 4.4, 0.4);
  ctx.closePath();
  ctx.fillStyle = '#A8D8AE'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  eyes(ctx, 0, -1.6, 4.0, 'open', 0.25);
  ctx.strokeStyle = '#2A4A34'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 1.8, -5.0); ctx.lineTo(sd * 6.0, -5.8); ctx.stroke(); }
  // 龙须（两根白须）
  ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    const w2 = Math.sin(t * 2.6 + phase + sd) * 2.0;
    ctx.beginPath(); ctx.moveTo(sd * 6.0, 3.0);
    ctx.quadraticCurveTo(sd * 13.0, 0.0 + w2, sd * 17.0, 5.0 + w2);
    ctx.strokeStyle = INK; ctx.lineWidth = 3.0; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sd * 6.0, 3.0);
    ctx.quadraticCurveTo(sd * 13.0, 0.0 + w2, sd * 17.0, 5.0 + w2);
    ctx.strokeStyle = '#F4F8E8'; ctx.lineWidth = 1.7; ctx.stroke();
  }
  // 白须（颌下）
  beard(ctx, 8.6, 'long', '#F0F6E8');
  // 冠（丞相巾 + 金梁）
  ctx.beginPath();
  ctx.moveTo(-9.4, -4.2);
  ctx.quadraticCurveTo(-9.4, -13.4, 0, -15.0);
  ctx.quadraticCurveTo(9.4, -13.4, 9.4, -4.2);
  ctx.quadraticCurveTo(0, -7.4, -9.4, -4.2);
  ctx.closePath();
  ctx.fillStyle = '#1E4E42'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  rrect(ctx, -9.8, -5.8, 19.6, 3.0, 1.4, GOLD, INK, 1.0);
  ctx.beginPath();
  ctx.moveTo(-6.4, -9.6); ctx.quadraticCurveTo(0, -20.6, 6.4, -9.6);
  ctx.quadraticCurveTo(0, -13.0, -6.4, -9.6); ctx.closePath();
  ctx.fillStyle = GOLD; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  ell(ctx, 0, -11.6, 2.0, 2.0, 0, '#4FC0E0', INK, 0.9);
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   四海龙王（pal 配色：青 / 赤 / 白 / 玄）
   ============================================================ */
function drawDragonKingArt(ctx, x, feetY, t, phase, pal) {
  const P = pal || DRAGON_PAL.dragonking;
  const bob = idle(t, phase, 1.4);
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 15);
  ctx.translate(0, -bob);

  // 龙尾（身后）
  ctx.save();
  ctx.translate(-8.6, -12.0);
  ctx.rotate(Math.sin(t * 1.6 + phase) * 0.06);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-10.0, -2.0, -15.0, -14.0);
  ctx.quadraticCurveTo(-9.0, -10.0, -3.0, -8.4);
  ctx.closePath();
  ctx.fillStyle = P.scale; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  // 尾鳍
  ctx.beginPath();
  ctx.moveTo(-15.0, -14.0);
  ctx.quadraticCurveTo(-19.0, -19.6, -14.4, -21.0);
  ctx.quadraticCurveTo(-13.0, -17.6, -10.6, -16.4);
  ctx.closePath();
  ctx.fillStyle = P.trim; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.0; ctx.stroke();
  ctx.restore();

  const legO = { sep: 4.4, L1: 9.4, L2: 9.4, hipY: 18.6, w: 5.8, up: P.robe2, lo: P.robe2, foot: '#2A2A30', footLen: 10.4, footH: 4.8 };
  standLegs(ctx, t, phase, legO);

  // 龙袍
  const g = ctx.createLinearGradient(-12, -42, 12, -6);
  g.addColorStop(0, P.scale); g.addColorStop(0.4, P.robe); g.addColorStop(1, P.robe2);
  ctx.beginPath();
  ctx.moveTo(-11.4, -9.0);
  ctx.quadraticCurveTo(-14.0, -27, -9.0, -38.4);
  ctx.quadraticCurveTo(0, -41.4, 9.0, -38.4);
  ctx.quadraticCurveTo(14.0, -27, 11.4, -9.0);
  ctx.quadraticCurveTo(0, -6.2, -11.4, -9.0);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.55; ctx.stroke();
  // 龙鳞（腹部）
  ctx.strokeStyle = 'rgba(255,255,255,0.34)'; ctx.lineWidth = 1;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
    const cx = -7.0 + c * 5.4 + (r % 2) * 2.7, cy = -34.0 + r * 4.6;
    ctx.beginPath(); ctx.arc(cx, cy, 2.6, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  }
  // 金甲肩 + 腰带 + 玉带钩
  for (const sd of [-1, 1]) ell(ctx, sd * 9.6, -36.4, 4.6, 3.8, sd * 0.28, P.trim, INK, 1.2);
  rrect(ctx, -12.0, -22.4, 24.0, 4.8, 2.0, P.trim, INK, 1.2);
  ell(ctx, 0, -20.0, 3.0, 3.0, 0, '#7FE0F0', INK, 1.0);

  // 双爪（龙爪）
  const sw = Math.sin(t * 1.5 + phase) * 0.06;
  for (const sd of [-1, 1]) {
    const hx = sd * 12.4, hy = -25.4 + sd * sw * 6;
    arm(ctx, sd * 7.6, -34.4, hx, hy, { L1: 8.4, L2: 8.4, dir: sd < 0 ? 1 : -1, w: 4.8, sleeve: P.robe, sleeve2: P.robe2, cuff: P.trim, hand: P.scale });
    // 爪尖
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(hx + sd * 1.4, hy - 2.4 + i * 2.4);
      ctx.lineTo(hx + sd * 5.6, hy - 3.6 + i * 2.6);
      ctx.lineTo(hx + sd * 1.8, hy - 0.4 + i * 2.4);
      ctx.closePath();
      ctx.fillStyle = '#FFF4D8'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.9; ctx.stroke();
    }
  }

  // 头（龙首 + 角 + 须 + 王冠）
  ctx.save();
  ctx.translate(0, -46.4);
  // 颈
  rrect(ctx, -4.6, 3.6, 9.2, 6.6, 3.0, P.scale, INK, 1.2);
  // 头
  ell(ctx, 0, 0.2, 9.6, 9.0, 0, P.scale, INK, 1.5);
  // 吻部（突出）
  ctx.beginPath();
  ctx.moveTo(-6.8, 1.6);
  ctx.quadraticCurveTo(-8.6, 6.4, -2.4, 7.6);
  ctx.quadraticCurveTo(3.6, 8.2, 6.8, 5.0);
  ctx.quadraticCurveTo(8.2, 1.8, 4.6, 0.6);
  ctx.closePath();
  ctx.fillStyle = P.scale; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  // 鼻孔
  ell(ctx, -3.6, 3.6, 1.2, 1.0, 0, '#3A2A22', null, 0);
  ell(ctx, 3.0, 3.8, 1.2, 1.0, 0, '#3A2A22', null, 0);
  // 牙 + 舌
  if (Math.sin(t * 2 + phase) > -0.2) {
    ctx.beginPath();
    ctx.moveTo(-2.6, 6.6); ctx.lineTo(-1.6, 9.2); ctx.lineTo(-0.4, 6.8); ctx.closePath();
    ctx.fillStyle = '#FFF8E8'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.8; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(1.6, 6.8); ctx.lineTo(2.6, 9.4); ctx.lineTo(3.6, 6.6); ctx.closePath();
    ctx.fillStyle = '#FFF8E8'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.8; ctx.stroke();
  }
  // 眼（金瞳，竖瞳）
  for (const sd of [-1, 1]) {
    ell(ctx, sd * 4.4, -1.6, 2.6, 2.2, 0, '#FFF6D8', INK, 1.0);
    ell(ctx, sd * 4.6, -1.6, 1.0, 1.7, 0, '#B4342A', null, 0);
  }
  // 眉（火焰眉）
  ctx.strokeStyle = P.horn; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(sd * 2.2, -4.6); ctx.quadraticCurveTo(sd * 5.6, -7.2, sd * 8.0, -4.2); ctx.stroke();
  }
  // 鹿角（分叉）
  for (const sd of [-1, 1]) {
    ctx.save();
    ctx.translate(sd * 5.0, -7.4);
    ctx.rotate(sd * 0.42 + Math.sin(t * 1.5 + phase) * 0.02);
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.quadraticCurveTo(sd * 1.6, -6.6, sd * 2.6, -11.0);
    ctx.quadraticCurveTo(sd * 3.4, -6.4, sd * 2.6, -0.4);
    ctx.closePath();
    ctx.fillStyle = P.horn; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sd * 1.4, -5.0); ctx.quadraticCurveTo(sd * 4.4, -7.4, sd * 5.2, -9.6);
    ctx.quadraticCurveTo(sd * 3.6, -5.6, sd * 2.2, -2.4); ctx.closePath();
    ctx.fillStyle = P.horn; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.0; ctx.stroke();
    ctx.restore();
  }
  // 长须（两根）
  ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    const w2 = Math.sin(t * 2.2 + phase + sd) * 2.2;
    ctx.beginPath(); ctx.moveTo(sd * 6.4, 3.6);
    ctx.quadraticCurveTo(sd * 13.6, 1.0 + w2, sd * 18.0, 7.0 + w2 * 1.4);
    ctx.strokeStyle = INK; ctx.lineWidth = 3.2; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sd * 6.4, 3.6);
    ctx.quadraticCurveTo(sd * 13.6, 1.0 + w2, sd * 18.0, 7.0 + w2 * 1.4);
    ctx.strokeStyle = P.beard; ctx.lineWidth = 1.9; ctx.stroke();
  }
  // 鬃毛 / 下颌须
  beard(ctx, 8.4, 'long', P.beard);
  // 王冠（金冠 + 珠）
  ctx.beginPath();
  ctx.moveTo(-9.2, -5.4);
  ctx.quadraticCurveTo(-9.6, -13.0, 0, -14.6);
  ctx.quadraticCurveTo(9.6, -13.0, 9.2, -5.4);
  ctx.quadraticCurveTo(0, -8.6, -9.2, -5.4);
  ctx.closePath();
  ctx.fillStyle = P.trim; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.25; ctx.stroke();
  for (const dx of [-5.6, 0, 5.6]) ell(ctx, dx, -10.4, 1.9, 1.9, 0, '#B4342A', INK, 0.9);
  // 定海珠（额中）
  ell(ctx, 0, -6.8, 2.4, 2.4, 0, '#8FE8F8', INK, 0.9);
  ctx.globalAlpha = 0.6 + Math.sin(t * 3 + phase) * 0.3;
  ell(ctx, 0, -6.8, 4.0, 4.0, 0, 'rgba(160,240,255,0.4)', null, 0);
  ctx.globalAlpha = 1;
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   六大魔王（kind: niu / jiao / peng / shituo / mihou / yurong）
   ============================================================ */
function drawDemonKingArt(ctx, x, feetY, t, phase, kind) {
  const P = DEMON_KINGS[kind] || DEMON_KINGS.niu;
  const bob = idle(t, phase, 1.4);
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 18);
  ctx.translate(0, -bob);
  const sw = Math.sin(t * 1.3 + phase);

  // 背后翅 / 鬃（按种类）
  if (kind === 'peng') {
    for (const sd of [-1, 1]) {
      ctx.save();
      ctx.translate(sd * 8.0, -40.0);
      ctx.rotate(sd * (0.5 + sw * 0.05));
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(sd * 12.0, -14.0, sd * 26.0, -6.0);
      ctx.quadraticCurveTo(sd * 14.0, -4.0, sd * 4.0, 5.0);
      ctx.closePath();
      ctx.fillStyle = P.trim; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
      ctx.strokeStyle = 'rgba(120,80,20,0.55)'; ctx.lineWidth = 1;
      for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(sd * 2.0, 1.0); ctx.lineTo(sd * (14.0 + i * 2.4), -8.0 + i * 1.8); ctx.stroke(); }
      ctx.restore();
    }
  }
  if (kind === 'shituo' || kind === 'mihou' || kind === 'yurong') {
    // 鬃毛 / 长毛披肩
    for (let i = 0; i < 9; i++) {
      const a = -1.35 + i * 0.34;
      const bx = Math.sin(a) * 11.0, by = -42.0 - Math.cos(a) * 4.0;
      ctx.beginPath();
      ctx.moveTo(bx * 0.6, by + 4.0);
      ctx.quadraticCurveTo(bx * 1.5 + sw * 1.4, by - 4.0, bx * 1.2 + sw * 2.4, by + 8.0);
      ctx.quadraticCurveTo(bx * 0.9, by + 4.0, bx * 0.6, by + 4.0);
      ctx.closePath();
      ctx.fillStyle = i % 2 ? P.fur : P.fur2; ctx.fill();
      ctx.strokeStyle = 'rgba(30,20,12,0.6)'; ctx.lineWidth = 0.9; ctx.stroke();
    }
  }
  if (kind === 'jiao') {
    // 蛟尾
    ctx.save();
    ctx.translate(-10.0, -14.0);
    ctx.rotate(sw * 0.07);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-12.0, -2.0, -17.0, -16.0);
    ctx.quadraticCurveTo(-10.0, -11.0, -3.0, -9.0);
    ctx.closePath();
    ctx.fillStyle = P.fur; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.restore();
  }

  // 腿 + 甲裙
  const legO = { sep: 5.0, L1: 9.6, L2: 9.6, hipY: 19.2, w: 6.6, up: P.robe2, lo: P.robe2, foot: '#2A1C14', footLen: 11.6, footH: 5.4 };
  standLegs(ctx, t, phase, legO);

  const g = ctx.createLinearGradient(-13, -44, 13, -6);
  g.addColorStop(0, P.robe); g.addColorStop(0.5, P.robe2); g.addColorStop(1, '#1E1210');
  ctx.beginPath();
  ctx.moveTo(-12.6, -9.0);
  ctx.quadraticCurveTo(-15.2, -28, -9.8, -40.4);
  ctx.quadraticCurveTo(0, -43.6, 9.8, -40.4);
  ctx.quadraticCurveTo(15.2, -28, 12.6, -9.0);
  ctx.quadraticCurveTo(0, -6.0, -12.6, -9.0);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 甲片（横条 + 铆钉）
  ctx.strokeStyle = P.trim; ctx.lineWidth = 1.3;
  for (let i = 0; i < 4; i++) {
    const y = -36.6 + i * 6.4;
    ctx.beginPath(); ctx.moveTo(-11.4, y); ctx.quadraticCurveTo(0, y + 2.4, 11.4, y); ctx.stroke();
  }
  ctx.fillStyle = P.trim;
  for (let i = 0; i < 3; i++) for (let c = 0; c < 2; c++) ell(ctx, -5.4 + c * 10.8, -34.0 + i * 6.4, 1.3, 1.3, 0, P.trim, null, 0);
  // 肩吞（兽面护肩）
  for (const sd of [-1, 1]) ell(ctx, sd * 10.8, -40.6, 5.6, 4.6, sd * 0.3, P.trim, INK, 1.3);
  // 腰带 + 骷髅扣
  rrect(ctx, -13.0, -23.4, 26.0, 5.6, 2.2, P.band, INK, 1.3);
  ell(ctx, 0, -20.6, 3.8, 3.8, 0, P.face, INK, 1.1);
  ell(ctx, -1.4, -21.2, 1.0, 1.2, 0, '#2A1C14', null, 0);
  ell(ctx, 1.4, -21.2, 1.0, 1.2, 0, '#2A1C14', null, 0);

  // 手臂 + 兵器（右手举）
  const hx = 15.6, hy = -32.4 - sw * 1.6;
  arm(ctx, -8.4, -38.4, -13.6, -28.4, { L1: 9.4, L2: 9.4, dir: 1, w: 5.4, sleeve: P.robe, sleeve2: P.robe2, cuff: P.trim, hand: P.face });
  arm(ctx, 8.4, -38.4, hx, hy, { L1: 9.4, L2: 9.4, dir: -1, w: 5.4, sleeve: P.robe, sleeve2: P.robe2, cuff: P.trim, hand: P.face });
  // 兵器：狼牙棒 / 长刀（按种类）
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(0.34 + sw * 0.05);
  if (kind === 'peng') {
    // 长柄金戟
    bone(ctx, 0, 24, 0, -30, 3.6, '#6E4A22', 1.4);
    ctx.beginPath();
    ctx.moveTo(-6.0, -30.0); ctx.quadraticCurveTo(0, -44.0, 6.0, -30.0);
    ctx.quadraticCurveTo(0, -34.0, -6.0, -30.0); ctx.closePath();
    ctx.fillStyle = P.trim; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  } else {
    // 狼牙棒
    bone(ctx, 0, 22, 0, -22, 4.2, '#6E4A22', 1.4);
    ell(ctx, 0, -26.0, 6.6, 8.4, 0, '#8A8F98', INK, 1.4);
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI * 0.86 + i * 0.62;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 5.6, -26.0 + Math.sin(a) * 7.4);
      ctx.lineTo(Math.cos(a) * 10.4, -26.0 + Math.sin(a) * 12.0);
      ctx.lineTo(Math.cos(a + 0.24) * 5.8, -26.0 + Math.sin(a + 0.24) * 7.6);
      ctx.closePath();
      ctx.fillStyle = '#C8CED8'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.9; ctx.stroke();
    }
  }
  ctx.restore();

  // 头（按种类兽首）
  ctx.save();
  ctx.translate(0, -47.6);
  // 颈
  rrect(ctx, -5.4, 3.4, 10.8, 7.4, 3.2, P.fur, INK, 1.2);
  // 头骨
  ell(ctx, 0, 0.2, 10.4, 9.8, 0, P.fur, INK, 1.6);
  // 面颊（浅色）
  ctx.beginPath();
  ctx.moveTo(-6.8, 1.0); ctx.quadraticCurveTo(-8.0, 7.0, 0, 8.6);
  ctx.quadraticCurveTo(8.0, 7.0, 6.8, 1.0);
  ctx.quadraticCurveTo(0, 3.6, -6.8, 1.0); ctx.closePath();
  ctx.fillStyle = P.face; ctx.fill(); ctx.strokeStyle = 'rgba(40,28,18,0.6)'; ctx.lineWidth = 1.0; ctx.stroke();

  if (kind === 'niu') {
    // 牛角 + 鼻环
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sd * 6.4, -5.4);
      ctx.quadraticCurveTo(sd * 14.6, -12.0, sd * 11.4, -19.6);
      ctx.quadraticCurveTo(sd * 10.4, -11.0, sd * 4.4, -3.0);
      ctx.closePath();
      ctx.fillStyle = P.trim; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
    }
    ell(ctx, 0, 5.2, 5.2, 3.8, 0, '#8E6A52', INK, 1.3);
    ell(ctx, -1.8, 5.4, 1.2, 1.4, 0, '#3A2A22', null, 0);
    ell(ctx, 1.8, 5.4, 1.2, 1.4, 0, '#3A2A22', null, 0);
    // 鼻环
    ctx.strokeStyle = P.trim; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.arc(0, 8.2, 2.6, 0.15, Math.PI - 0.15); ctx.stroke();
  } else if (kind === 'jiao') {
    // 蛟：小龙角 + 须 + 鳞
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sd * 5.0, -6.4); ctx.quadraticCurveTo(sd * 9.4, -13.0, sd * 7.4, -17.0);
      ctx.quadraticCurveTo(sd * 6.0, -11.0, sd * 3.4, -4.4); ctx.closePath();
      ctx.fillStyle = P.trim; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
    }
    ell(ctx, 0, 4.6, 5.4, 3.4, 0, P.face, INK, 1.2);
    ell(ctx, -2.0, 4.6, 1.1, 1.2, 0, '#1A464E', null, 0);
    ell(ctx, 2.0, 4.6, 1.1, 1.2, 0, '#1A464E', null, 0);
    ctx.lineCap = 'round';
    for (const sd of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(sd * 6.0, 3.4);
      ctx.quadraticCurveTo(sd * 12.0, 1.0 + sw * 2, sd * 16.0, 6.0 + sw * 2.6);
      ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(sd * 6.0, 3.4);
      ctx.quadraticCurveTo(sd * 12.0, 1.0 + sw * 2, sd * 16.0, 6.0 + sw * 2.6);
      ctx.strokeStyle = '#D8F4FA'; ctx.lineWidth = 1.5; ctx.stroke();
    }
  } else if (kind === 'peng') {
    // 鹏：金喙
    ctx.beginPath();
    ctx.moveTo(-3.6, 2.4); ctx.quadraticCurveTo(0, 1.0, 3.6, 2.4);
    ctx.lineTo(0, 10.4); ctx.closePath();
    ctx.fillStyle = P.trim; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
    // 额羽
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(-7.0 + i * 3.4, -6.6);
      ctx.quadraticCurveTo(-5.4 + i * 3.4, -12.6, -3.2 + i * 3.4, -7.2);
      ctx.closePath(); ctx.fillStyle = P.trim; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.9; ctx.stroke();
    }
  } else if (kind === 'shituo') {
    // 狮：大鼻 + 獠牙 + 鬃
    ell(ctx, 0, 4.8, 5.8, 4.0, 0, '#8E5A44', INK, 1.3);
    ell(ctx, -2.0, 4.8, 1.3, 1.4, 0, '#33201A', null, 0);
    ell(ctx, 2.0, 4.8, 1.3, 1.4, 0, '#33201A', null, 0);
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sd * 3.4, 7.4); ctx.lineTo(sd * 4.4, 11.4); ctx.lineTo(sd * 1.8, 8.0); ctx.closePath();
      ctx.fillStyle = '#FFF6E0'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.9; ctx.stroke();
    }
  } else if (kind === 'mihou' || kind === 'yurong') {
    // 猕猴 / 禺狨：猴面 + 尖耳 + 金毛
    for (const sd of [-1, 1]) ell(ctx, sd * 10.2, 1.0, 3.2, 3.8, sd * 0.2, P.face, INK, 1.2);
    ell(ctx, 0, 4.2, 4.6, 3.2, 0, P.face, INK, 1.2);
    ell(ctx, -1.8, 4.0, 1.1, 1.2, 0, '#3A2A22', null, 0);
    ell(ctx, 1.8, 4.0, 1.1, 1.2, 0, '#3A2A22', null, 0);
    ctx.strokeStyle = '#3A2A22'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-2.6, 6.6); ctx.quadraticCurveTo(0, 7.8, 2.6, 6.6); ctx.stroke();
  }

  // 眼（凶，金瞳）
  for (const sd of [-1, 1]) {
    ell(ctx, sd * 4.4, -1.6, 2.8, 2.2, 0, '#FFF4D4', INK, 1.0);
    ell(ctx, sd * 4.6, -1.6, 1.1, 1.6, 0, '#C4382A', null, 0);
  }
  // 凶眉
  ctx.strokeStyle = P.fur2; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(sd * 1.6, -5.4); ctx.lineTo(sd * 7.6, -3.2); ctx.stroke();
  }
  // 金箍（部分种类）
  if (kind === 'mihou' || kind === 'niu') {
    ctx.strokeStyle = P.trim; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, -1.6, 9.6, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}



/* ============================================================
   鬼差（无常：高帽 + 锁链 + 青面）
   ============================================================ */
function drawGhostArt(ctx, x, feetY, t, phase) {
  const bob = Math.sin(t * 1.1 + phase) * 2.0;
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 11);
  ctx.translate(0, -bob - 1.0);
  ctx.globalAlpha = 0.94;

  // 袍（下摆飘浮无腿）
  const g = ctx.createLinearGradient(-11, -40, 11, -2);
  g.addColorStop(0, '#9AB4C8'); g.addColorStop(0.5, '#6E8CA8'); g.addColorStop(1, '#3E5670');
  ctx.beginPath();
  ctx.moveTo(-9.4, -2.0);
  ctx.quadraticCurveTo(-13.0, -22, -8.6, -37.0);
  ctx.quadraticCurveTo(0, -40.0, 8.6, -37.0);
  ctx.quadraticCurveTo(13.0, -22, 9.8, -2.0);
  ctx.quadraticCurveTo(2.0, 1.6 + Math.sin(t * 2 + phase) * 1.2, -9.4, -2.0);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.45; ctx.stroke();
  // 白襟 + 腰牌
  poly(ctx, [-4.6, -36.6, 0.8, -26.0, 5.2, -36.6, 2.4, -37.8, 0.8, -31.4, -2.2, -37.8], '#E8EEF4', INK, 1.0);
  rrect(ctx, -5.4, -24.0, 10.8, 7.4, 1.4, '#E8D8A8', INK, 1.0);
  ctx.fillStyle = '#8A2A22'; ctx.font = '700 6px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('令', 0, -18.4);

  // 锁链（斜挎）
  ctx.strokeStyle = '#B8C0C8'; ctx.lineWidth = 2.2; ctx.setLineDash([3.2, 2.4]);
  ctx.beginPath(); ctx.moveTo(-9.0, -34.0); ctx.quadraticCurveTo(2.0, -22.0, 11.0, -14.0); ctx.stroke();
  ctx.setLineDash([]);

  // 手（一持哭丧棒）
  arm(ctx, -7.2, -33.4, -11.8, -25.4, { L1: 7.8, L2: 7.8, dir: 1, w: 4.4, sleeve: '#6E8CA8', sleeve2: '#4E6C8A', cuff: '#D8E4F0', hand: '#ACD0BC' });
  arm(ctx, 7.2, -33.4, 11.6, -26.0, { L1: 7.8, L2: 7.8, dir: -1, w: 4.4, sleeve: '#6E8CA8', sleeve2: '#4E6C8A', cuff: '#D8E4F0', hand: '#ACD0BC' });
  ctx.save();
  ctx.translate(11.6, -26.0);
  ctx.rotate(0.26 + Math.sin(t * 1.8 + phase) * 0.06);
  bone(ctx, 0, 14, 0, -22, 2.6, '#5A4632', 1.2);
  rrect(ctx, -3.0, -26.0, 6.0, 6.0, 1.6, '#E8D8A8', INK, 1.1);
  ctx.restore();

  // 头（青面 + 吐舌）
  ctx.save();
  ctx.translate(0, -43.4);
  face(ctx, 8.4, { eyes: 'wide', mouth: 'open', skin: '#C6E0D0', skin2: '#A6C8B8', skin3: '#6E9484', browCol: '#2E4A40', look: 0.1 });
  // 吐出舌头
  const tl = 3.4 + Math.sin(t * 3 + phase) * 0.8;
  ctx.beginPath();
  ctx.moveTo(-1.6, 5.0); ctx.quadraticCurveTo(-1.8, 5.0 + tl + 2.0, 0.2, 5.4 + tl + 2.4);
  ctx.quadraticCurveTo(2.2, 5.0 + tl, 1.4, 5.0); ctx.closePath();
  ctx.fillStyle = '#D2544E'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.0; ctx.stroke();
  // 高帽（白无常高帽 + 红纹）
  ctx.beginPath();
  ctx.moveTo(-7.4, -4.4);
  ctx.lineTo(-6.4, -26.0);
  ctx.quadraticCurveTo(0, -29.4, 6.4, -26.0);
  ctx.lineTo(7.4, -4.4);
  ctx.quadraticCurveTo(0, -7.4, -7.4, -4.4);
  ctx.closePath();
  const hg = ctx.createLinearGradient(0, -29, 0, -4);
  hg.addColorStop(0, '#F4F4F0'); hg.addColorStop(1, '#D2D2CC');
  ctx.fillStyle = hg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.25; ctx.stroke();
  // 帽上红字（三横）
  ctx.strokeStyle = '#B2342A'; ctx.lineWidth = 2.0; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-3.4, -20.4 + i * 5.0); ctx.lineTo(3.4, -20.4 + i * 5.0); ctx.stroke(); }
  rrect(ctx, -7.8, -6.2, 15.6, 3.0, 1.4, '#B2342A', INK, 1.0);
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   牛头（牛头 + 角 + 鼻环 + 叉）
   ============================================================ */
function drawOxHeadArt(ctx, x, feetY, t, phase) {
  const bob = idle(t, phase, 1.2);
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 14);
  ctx.translate(0, -bob);

  const legO = { sep: 4.6, L1: 9.6, L2: 9.6, hipY: 19.0, w: 6.0, up: '#3E3550', lo: '#3E3550', foot: '#241C30', footLen: 10.6, footH: 4.8 };
  standLegs(ctx, t, phase, legO);

  const g = ctx.createLinearGradient(-12, -44, 12, -6);
  g.addColorStop(0, '#5E5478'); g.addColorStop(0.5, '#3E3554'); g.addColorStop(1, '#241E36');
  ctx.beginPath();
  ctx.moveTo(-11.6, -9.0);
  ctx.quadraticCurveTo(-14.0, -28, -9.0, -40.0);
  ctx.quadraticCurveTo(0, -43.0, 9.0, -40.0);
  ctx.quadraticCurveTo(14.0, -28, 11.6, -9.0);
  ctx.quadraticCurveTo(0, -6.0, -11.6, -9.0);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.55; ctx.stroke();
  // 甲片 + 金腰带
  ctx.strokeStyle = 'rgba(220,200,120,0.6)'; ctx.lineWidth = 1.2;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-11.0, -34.0 + i * 6.4); ctx.quadraticCurveTo(0, -31.6 + i * 6.4, 11.0, -34.0 + i * 6.4); ctx.stroke(); }
  rrect(ctx, -12.2, -23.0, 24.4, 5.0, 2.0, GOLD_D, INK, 1.2);

  // 右手持钢叉
  const sw = Math.sin(t * 1.4 + phase) * 0.05;
  arm(ctx, -8.0, -38.0, -13.2, -28.6, { L1: 9.0, L2: 9.0, dir: 1, w: 5.2, sleeve: '#3E3554', sleeve2: '#2A2440', cuff: GOLD_D, hand: '#B48A78' });
  arm(ctx, 8.0, -38.0, 14.2, -32.0, { L1: 9.0, L2: 9.0, dir: -1, w: 5.2, sleeve: '#3E3554', sleeve2: '#2A2440', cuff: GOLD_D, hand: '#B48A78' });
  ctx.save();
  ctx.translate(14.2, -32.0);
  ctx.rotate(0.18 + sw);
  bone(ctx, 0, 26, 0, -30, 3.2, '#5A4030', 1.3);
  // 三齿叉头
  ctx.fillStyle = '#C8CED8'; ctx.strokeStyle = INK; ctx.lineWidth = 1.2;
  for (const dx of [-5.0, 0, 5.0]) {
    ctx.beginPath();
    ctx.moveTo(dx - 1.6, -30.0); ctx.lineTo(dx - 1.2, -40.0); ctx.lineTo(dx, -44.0); ctx.lineTo(dx + 1.2, -40.0); ctx.lineTo(dx + 1.6, -30.0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  rrect(ctx, -7.0, -31.6, 14.0, 3.0, 1.2, '#9AA2AE', INK, 1.1);
  ctx.restore();

  // 头（牛首）
  ctx.save();
  ctx.translate(0, -46.6);
  rrect(ctx, -5.0, 3.0, 10.0, 7.0, 3.0, '#4A3A34', INK, 1.2);
  ell(ctx, 0, 0.4, 10.2, 9.6, 0, '#5A4A42', INK, 1.6);
  // 角（金色，粗壮）
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 6.2, -5.6);
    ctx.quadraticCurveTo(sd * 16.0, -11.0, sd * 13.4, -20.4);
    ctx.quadraticCurveTo(sd * 11.0, -11.6, sd * 4.2, -3.0);
    ctx.closePath();
    const cg = ctx.createLinearGradient(sd * 6, -6, sd * 13, -20);
    cg.addColorStop(0, '#E8D8A8'); cg.addColorStop(1, '#FFF2CC');
    ctx.fillStyle = cg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  }
  // 耳
  for (const sd of [-1, 1]) ell(ctx, sd * 10.2, 0.6, 2.6, 2.0, sd * 0.4, '#4A3A34', INK, 1.1);
  // 眼（红，凶）
  for (const sd of [-1, 1]) {
    ell(ctx, sd * 4.4, -1.8, 2.8, 2.2, 0, '#FFE8C0', INK, 1.0);
    ell(ctx, sd * 4.6, -1.8, 1.1, 1.5, 0, '#C43A2A', null, 0);
  }
  ctx.strokeStyle = '#2A1E1A'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 1.6, -5.6); ctx.lineTo(sd * 7.6, -3.6); ctx.stroke(); }
  // 鼻（大鼻盘 + 鼻环）
  ell(ctx, 0, 5.0, 5.8, 4.0, 0, '#8E6A5A', INK, 1.3);
  ell(ctx, -1.8, 5.2, 1.2, 1.5, 0, '#3A2620', null, 0);
  ell(ctx, 1.8, 5.2, 1.2, 1.5, 0, '#3A2620', null, 0);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(0, 9.0, 2.8, 0.15, Math.PI - 0.15); ctx.stroke();
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   马面（长马脸 + 鬃 + 叉）
   ============================================================ */
function drawHorseFaceArt(ctx, x, feetY, t, phase) {
  const bob = idle(t, phase, 1.2);
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 14);
  ctx.translate(0, -bob);

  const legO = { sep: 4.6, L1: 9.6, L2: 9.6, hipY: 19.0, w: 6.0, up: '#2E4258', lo: '#2E4258', foot: '#1A2532', footLen: 10.6, footH: 4.8 };
  standLegs(ctx, t, phase, legO);

  const g = ctx.createLinearGradient(-12, -44, 12, -6);
  g.addColorStop(0, '#4E6C8A'); g.addColorStop(0.5, '#2E445C'); g.addColorStop(1, '#1C2C3E');
  ctx.beginPath();
  ctx.moveTo(-11.6, -9.0);
  ctx.quadraticCurveTo(-14.0, -28, -9.0, -40.0);
  ctx.quadraticCurveTo(0, -43.0, 9.0, -40.0);
  ctx.quadraticCurveTo(14.0, -28, 11.6, -9.0);
  ctx.quadraticCurveTo(0, -6.0, -11.6, -9.0);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.55; ctx.stroke();
  ctx.strokeStyle = 'rgba(200,220,240,0.42)'; ctx.lineWidth = 1.2;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-11.0, -34.0 + i * 6.4); ctx.quadraticCurveTo(0, -31.6 + i * 6.4, 11.0, -34.0 + i * 6.4); ctx.stroke(); }
  rrect(ctx, -12.2, -23.0, 24.4, 5.0, 2.0, GOLD_D, INK, 1.2);

  const sw = Math.sin(t * 1.4 + phase) * 0.05;
  arm(ctx, -8.0, -38.0, -13.0, -28.4, { L1: 9.0, L2: 9.0, dir: 1, w: 5.2, sleeve: '#2E445C', sleeve2: '#1C2C3E', cuff: GOLD_D, hand: '#C8A898' });
  arm(ctx, 8.0, -38.0, 14.0, -32.0, { L1: 9.0, L2: 9.0, dir: -1, w: 5.2, sleeve: '#2E445C', sleeve2: '#1C2C3E', cuff: GOLD_D, hand: '#C8A898' });
  ctx.save();
  ctx.translate(14.0, -32.0);
  ctx.rotate(0.16 + sw);
  bone(ctx, 0, 26, 0, -30, 3.2, '#4A3A2A', 1.3);
  ctx.fillStyle = '#C8CED8'; ctx.strokeStyle = INK; ctx.lineWidth = 1.2;
  for (const dx of [-5.0, 0, 5.0]) {
    ctx.beginPath();
    ctx.moveTo(dx - 1.6, -30.0); ctx.lineTo(dx - 1.2, -40.0); ctx.lineTo(dx, -44.0); ctx.lineTo(dx + 1.2, -40.0); ctx.lineTo(dx + 1.6, -30.0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  rrect(ctx, -7.0, -31.6, 14.0, 3.0, 1.2, '#9AA2AE', INK, 1.1);
  ctx.restore();

  // 头（长马脸，侧向伸出）
  ctx.save();
  ctx.translate(0, -46.6);
  rrect(ctx, -4.6, 2.0, 9.2, 7.6, 3.0, '#3E5468', INK, 1.2);
  ell(ctx, 0, 0.4, 9.4, 9.0, 0, '#5A7288', INK, 1.6);
  // 长吻（向下前方）
  ctx.beginPath();
  ctx.moveTo(-6.4, 2.4);
  ctx.quadraticCurveTo(-8.6, 10.4, -3.6, 15.0);
  ctx.quadraticCurveTo(1.6, 16.6, 5.4, 13.4);
  ctx.quadraticCurveTo(7.6, 8.0, 5.2, 2.0);
  ctx.closePath();
  ctx.fillStyle = '#6C869C'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  // 鼻孔 + 牙
  ell(ctx, -2.6, 12.6, 1.4, 1.1, 0, '#2A3642', null, 0);
  ell(ctx, 2.6, 12.2, 1.4, 1.1, 0, '#2A3642', null, 0);
  // 鬃毛（竖立）
  for (let i = 0; i < 7; i++) {
    const bx = -7.6 + i * 2.2, by = -6.6 - i * 0.4;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + 0.6, by - 4.4, bx + 2.4, by - 1.0);
    ctx.closePath(); ctx.fillStyle = '#2A3A4C'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.8; ctx.stroke();
  }
  // 耳（尖）
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 5.6, -6.6); ctx.quadraticCurveTo(sd * 8.6, -12.0, sd * 4.4, -9.0);
    ctx.closePath(); ctx.fillStyle = '#4A6278'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.0; ctx.stroke();
  }
  // 眼（凶）
  for (const sd of [-1, 1]) {
    ell(ctx, sd * 4.2, -1.8, 2.7, 2.1, 0, '#FFF2D8', INK, 1.0);
    ell(ctx, sd * 4.4, -1.8, 1.1, 1.4, 0, '#B8382A', null, 0);
  }
  ctx.strokeStyle = '#1E2A36'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 1.4, -5.4); ctx.lineTo(sd * 7.2, -3.6); ctx.stroke(); }
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   阎王（紫面 + 冕旒 + 长须 + 笏板）
   ============================================================ */
function drawYamaArt(ctx, x, feetY, t, phase) {
  const bob = idle(t, phase, 1.2);
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 15);
  ctx.translate(0, -bob);

  const legO = { sep: 4.6, L1: 9.6, L2: 9.6, hipY: 18.8, w: 5.8, up: '#2E2440', lo: '#2E2440', foot: '#1E1628', footLen: 10.4, footH: 4.8 };
  standLegs(ctx, t, phase, legO);

  const g = ctx.createLinearGradient(-12, -42, 12, -6);
  g.addColorStop(0, '#5A4478'); g.addColorStop(0.5, '#3E2E58'); g.addColorStop(1, '#261A3A');
  ctx.beginPath();
  ctx.moveTo(-11.4, -9.0);
  ctx.quadraticCurveTo(-14.0, -28, -9.0, -38.6);
  ctx.quadraticCurveTo(0, -41.6, 9.0, -38.6);
  ctx.quadraticCurveTo(14.0, -28, 11.4, -9.0);
  ctx.quadraticCurveTo(0, -6.0, -11.4, -9.0);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.55; ctx.stroke();
  // 金边 + 腰带 + 佩玉
  ctx.strokeStyle = GOLD; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-11.0, -12.0); ctx.quadraticCurveTo(0, -9.4, 11.0, -12.0); ctx.stroke();
  rrect(ctx, -12.0, -24.0, 24.0, 4.8, 2.0, GOLD_D, INK, 1.2);
  ell(ctx, 0, -21.6, 3.2, 3.2, 0, '#7FE0C8', INK, 1.0);

  // 手：右持生死簿，左托判官笔
  arm(ctx, -8.0, -35.0, -12.8, -27.6, { L1: 8.4, L2: 8.4, dir: 1, w: 5.0, sleeve: '#3E2E58', sleeve2: '#2C2044', cuff: GOLD, hand: '#C8B0D8' });
  arm(ctx, 8.0, -35.0, 13.4, -29.0, { L1: 8.4, L2: 8.4, dir: -1, w: 5.0, sleeve: '#3E2E58', sleeve2: '#2C2044', cuff: GOLD, hand: '#C8B0D8' });
  // 笏板
  rrect(ctx, 11.8, -44.0, 4.8, 15.0, 1.8, '#F2EEDA', INK, 1.1);

  // 头（紫面）
  ctx.save();
  ctx.translate(0, -44.6);
  face(ctx, 9.0, { eyes: 'angry', mouth: 'frown', skin: '#C4A8D8', skin2: '#A88AC0', skin3: '#7C6098', browCol: '#2A1E36', browW: 2.4, brow: 1.2, look: 0.1 });
  beard(ctx, 9.0, 'long', '#EDEAF4');
  // 冕冠（平顶 + 垂旒）
  ctx.save();
  ctx.translate(0, -10.4);
  rrect(ctx, -7.6, -6.6, 15.2, 9.6, 2.0, '#221A30', INK, 1.3);
  rrect(ctx, -8.0, -1.6, 16.0, 2.6, 1.2, GOLD, INK, 1.0);
  rrect(ctx, -14.0, -10.0, 28.0, 4.0, 1.6, '#2A2040', INK, 1.3);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(-13.4, -8.0); ctx.lineTo(13.4, -8.0); ctx.stroke();
  for (const sd of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const bx = sd * (4.6 + i * 2.8);
      const w2 = Math.sin(t * 3.4 + phase + i) * 0.8;
      ctx.strokeStyle = 'rgba(230,230,240,0.75)'; ctx.lineWidth = 0.7;
      ctx.beginPath(); ctx.moveTo(bx, -6.0); ctx.lineTo(bx + w2, 1.8); ctx.stroke();
      for (let j = 0; j < 3; j++) ell(ctx, bx + w2 * ((j + 1) / 3), -4.6 + j * 2.5, 1.1, 1.1, 0, j % 2 ? '#E8EEF6' : '#9EC4E6', null, 0);
    }
  }
  ctx.restore();
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   巨灵神（金甲巨神 + 巨斧）
   ============================================================ */
function drawJulingArt(ctx, x, feetY, t, phase) {
  const bob = idle(t, phase, 1.6);
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 22);
  ctx.translate(0, -bob - 2.0);

  // 腿（粗壮，带护腿）
  const legO = { sep: 6.4, L1: 11.4, L2: 11.4, hipY: 22.6, w: 8.0, up: '#4E5F86', lo: '#3A4A6E', foot: '#1E2836', footLen: 13.6, footH: 6.0 };
  standLegs(ctx, t, phase, legO);
  // 护膝
  for (const sd of [-1, 1]) ell(ctx, sd * 6.4, -11.6, 4.4, 4.0, 0, GOLD, INK, 1.3);

  // 甲裙
  const g = ctx.createLinearGradient(-16, -50, 16, -8);
  g.addColorStop(0, '#7E92BE'); g.addColorStop(0.5, '#51658E'); g.addColorStop(1, '#2A3550');
  ctx.beginPath();
  ctx.moveTo(-14.6, -10.6);
  ctx.quadraticCurveTo(-17.6, -32, -11.6, -46.4);
  ctx.quadraticCurveTo(0, -50.0, 11.6, -46.4);
  ctx.quadraticCurveTo(17.6, -32, 14.6, -10.6);
  ctx.quadraticCurveTo(0, -7.4, -14.6, -10.6);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.7; ctx.stroke();
  // 金胸甲
  ctx.beginPath();
  ctx.moveTo(-12.4, -34.0);
  ctx.quadraticCurveTo(-13.6, -43.0, -7.0, -47.0);
  ctx.quadraticCurveTo(0, -49.4, 7.0, -47.0);
  ctx.quadraticCurveTo(13.6, -43.0, 12.4, -34.0);
  ctx.quadraticCurveTo(0, -31.4, -12.4, -34.0);
  ctx.closePath();
  const ag = ctx.createLinearGradient(-12, -48, 12, -31);
  ag.addColorStop(0, '#FFE69A'); ag.addColorStop(0.5, '#E2B23E'); ag.addColorStop(1, '#A87E1E');
  ctx.fillStyle = ag; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 护心镜
  ell(ctx, 0, -40.4, 4.6, 4.6, 0, '#8FD6F0', INK, 1.3);
  ell(ctx, -1.2, -41.6, 1.6, 1.6, 0, 'rgba(255,255,255,0.9)', null, 0);
  // 腰甲
  rrect(ctx, -15.0, -33.0, 30.0, 6.2, 2.6, GOLD_D, INK, 1.3);
  // 肩吞（大）
  for (const sd of [-1, 1]) {
    ell(ctx, sd * 13.8, -45.6, 6.6, 5.6, sd * 0.3, GOLD, INK, 1.4);
    ell(ctx, sd * 13.8, -45.6, 3.4, 2.8, sd * 0.3, '#C4372A', null, 0);
  }

  // 巨斧（右手举起）
  const sw = Math.sin(t * 1.2 + phase) * 0.06;
  arm(ctx, -10.0, -45.0, -16.6, -33.0, { L1: 11.0, L2: 11.0, dir: 1, w: 6.4, sleeve: '#51658E', sleeve2: '#3A4A6E', cuff: GOLD, hand: '#E4B88A' });
  arm(ctx, 10.0, -45.0, 18.0, -37.0, { L1: 11.0, L2: 11.0, dir: -1, w: 6.4, sleeve: '#51658E', sleeve2: '#3A4A6E', cuff: GOLD, hand: '#E4B88A' });
  ctx.save();
  ctx.translate(18.0, -37.0);
  ctx.rotate(0.34 + sw);
  bone(ctx, 0, 34, 0, -40, 4.4, '#6E4A22', 1.4);
  // 斧头（双刃）
  ctx.beginPath();
  ctx.moveTo(-1.0, -36.0);
  ctx.quadraticCurveTo(-16.0, -40.0, -18.0, -27.0);
  ctx.quadraticCurveTo(-10.0, -24.0, -1.0, -26.0);
  ctx.quadraticCurveTo(10.0, -24.0, 18.0, -27.0);
  ctx.quadraticCurveTo(16.0, -40.0, 1.0, -36.0);
  ctx.closePath();
  const bg = ctx.createLinearGradient(-18, -40, 18, -24);
  bg.addColorStop(0, '#EFF4FA'); bg.addColorStop(0.5, '#B8C4D2'); bg.addColorStop(1, '#7C8A9A');
  ctx.fillStyle = bg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-15.4, -36.6); ctx.quadraticCurveTo(0, -39.0, 15.4, -36.6); ctx.stroke();
  ctx.restore();

  // 头（金盔 + 怒目）
  ctx.save();
  ctx.translate(0, -54.4);
  face(ctx, 9.8, { eyes: 'angry', mouth: 'frown', skin: '#F0C89A', skin2: '#DCAD80', skin3: '#A87A50', browCol: '#2A1C14', browW: 3.0, brow: 1.4, look: 0.1 });
  // 短须
  beard(ctx, 9.8, 'full', '#2A1C14');
  // 金盔（带龙角 + 红缨）
  ctx.beginPath();
  ctx.moveTo(-10.6, -4.6);
  ctx.quadraticCurveTo(-11.0, -15.0, 0, -17.4);
  ctx.quadraticCurveTo(11.0, -15.0, 10.6, -4.6);
  ctx.quadraticCurveTo(0, -8.4, -10.6, -4.6);
  ctx.closePath();
  const hg = ctx.createLinearGradient(0, -18, 0, -4);
  hg.addColorStop(0, '#FFE79E'); hg.addColorStop(1, '#C8912A');
  ctx.fillStyle = hg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  // 盔缨
  for (let i = 0; i < 4; i++) {
    const bxx = -3.4 + i * 2.4, sw2 = Math.sin(t * 2.0 + phase + i) * 1.6;
    ctx.beginPath();
    ctx.moveTo(bxx, -17.0);
    ctx.quadraticCurveTo(bxx + sw2, -24.0, bxx + sw2 * 1.4, -30.0);
    ctx.quadraticCurveTo(bxx + 1.6, -23.0, bxx + 1.4, -17.0);
    ctx.closePath();
    ctx.fillStyle = '#C4372A'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.9; ctx.stroke();
  }
  // 盔额金饰
  ell(ctx, 0, -8.6, 3.0, 3.0, 0, '#8FD6F0', INK, 1.1);
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   哪吒（双髻 + 红肚兜 + 混天绫 + 乾坤圈 + 火尖枪 + 风火轮）
   ============================================================ */
function drawNezhaArt(ctx, x, feetY, t, phase) {
  const bob = idle(t, phase, 1.0);
  ctx.save(); ctx.translate(x, feetY);
  // 风火轮（脚下两只，旋转火圈）
  for (const sd of [-1, 1]) {
    const cx = sd * 6.4, cy = -3.6 + Math.sin(t * 4 + phase + sd) * 0.6;
    ctx.save();
    ctx.translate(cx, cy);
    const fg = ctx.createRadialGradient(0, 0, 1.4, 0, 0, 9.0);
    fg.addColorStop(0, 'rgba(255,244,190,0.95)'); fg.addColorStop(0.5, 'rgba(255,150,60,0.72)'); fg.addColorStop(1, 'rgba(255,90,30,0)');
    ctx.fillStyle = fg; ctx.beginPath(); ctx.ellipse(0, 0, 8.6, 5.4, 0, 0, TAU); ctx.fill();
    ctx.rotate(t * 6 + phase);
    ctx.strokeStyle = '#FFD45A'; ctx.lineWidth = 2.0; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const a = i * TAU / 3;
      ctx.beginPath(); ctx.arc(0, 0, 5.6, a, a + 1.5); ctx.stroke();
    }
    ctx.restore();
  }
  shadow(ctx, 11);
  ctx.translate(0, -bob - 5.0);

  // 腿（短，赤足）
  const legO = { sep: 3.8, L1: 7.4, L2: 7.4, hipY: 14.6, w: 4.8, up: '#F6D2A8', lo: '#F0C094', foot: '#E8C088', footLen: 8.0, footH: 3.8 };
  // 特殊：裸足（画脚趾）
  const pw = Math.sin(t * 2.6 + phase) * 0.4;
  leg(ctx, -3.8, -14.6, 0.06 + pw, 0.12, legO);
  leg(ctx, 3.8, -14.6, -0.06 - pw, 0.12, legO);

  // 红肚兜
  const g = ctx.createLinearGradient(-9, -34, 9, -8);
  g.addColorStop(0, '#F0625A'); g.addColorStop(0.5, '#D33D33'); g.addColorStop(1, '#A22420');
  ctx.beginPath();
  ctx.moveTo(-8.0, -12.6);
  ctx.quadraticCurveTo(-10.0, -25, -5.6, -32.6);
  ctx.quadraticCurveTo(0, -35.2, 5.6, -32.6);
  ctx.quadraticCurveTo(10.0, -25, 8.0, -12.6);
  ctx.quadraticCurveTo(0, -10.0, -8.0, -12.6);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.45; ctx.stroke();
  // 金边 + 莲纹
  ctx.strokeStyle = GOLD; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(-7.6, -14.0); ctx.quadraticCurveTo(0, -11.4, 7.6, -14.0); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -24.6, 3.6, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  ctx.beginPath(); ctx.arc(-3.4, -24.6, 2.6, Math.PI * 0.25, Math.PI * 0.9); ctx.stroke();
  ctx.beginPath(); ctx.arc(3.4, -24.6, 2.6, Math.PI * 0.1, Math.PI * 0.75); ctx.stroke();
  // 荷叶裙边
  for (let i = 0; i < 5; i++) {
    const bx = -6.0 + i * 3.0;
    ctx.beginPath();
    ctx.moveTo(bx - 1.6, -11.6); ctx.quadraticCurveTo(bx, -7.0, bx + 1.6, -11.6);
    ctx.closePath(); ctx.fillStyle = '#7CC46A'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.0; ctx.stroke();
  }

  // 混天绫（飘带，绕肩后飘）
  const sw2 = Math.sin(t * 2.4 + phase);
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 5.0, -28.0);
    ctx.quadraticCurveTo(sd * (16.0 + sw2 * 2.0), -32.0 + sw2 * 3.0, sd * (24.0 + sw2 * 3.0), -14.0 + sw2 * 5.0);
    ctx.quadraticCurveTo(sd * (15.0 + sw2 * 1.6), -22.0 + sw2 * 2.0, sd * 6.0, -24.0);
    ctx.closePath();
    ctx.fillStyle = sd > 0 ? '#F05A5A' : '#D84040'; ctx.globalAlpha = 0.9; ctx.fill(); ctx.globalAlpha = 1;
    ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  }

  // 右手举火尖枪，左手转乾坤圈
  const sw = Math.sin(t * 1.6 + phase) * 0.05;
  arm(ctx, -6.6, -29.6, -10.6, -22.0, { L1: 6.8, L2: 6.8, dir: 1, w: 3.8, sleeve: '#F0625A', hand: '#F8D4AC', hr: 2.6 });
  arm(ctx, 6.6, -29.6, 12.4, -27.0, { L1: 6.8, L2: 6.8, dir: -1, w: 3.8, sleeve: '#F0625A', hand: '#F8D4AC', hr: 2.6 });
  // 火尖枪
  ctx.save();
  ctx.translate(12.4, -27.0);
  ctx.rotate(0.42 + sw);
  bone(ctx, 0, 20, 0, -26, 2.4, '#8A4A2A', 1.2);
  // 枪尖（火焰形）
  ctx.beginPath();
  ctx.moveTo(-3.0, -26.0);
  ctx.quadraticCurveTo(-1.6, -34.0, 0, -40.0);
  ctx.quadraticCurveTo(1.6, -34.0, 3.0, -26.0);
  ctx.closePath();
  ctx.fillStyle = '#FFE07A'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  // 火焰尾
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-1.8 + i * 1.8, -25.0);
    ctx.quadraticCurveTo(-3.0 + i * 2.6, -29.0, 0.6 + i * 1.8, -32.6);
    ctx.quadraticCurveTo(1.0 + i * 1.6, -27.6, 1.4 + i * 1.8, -25.0);
    ctx.closePath(); ctx.fillStyle = '#FF8A3A'; ctx.fill();
  }
  ctx.restore();
  // 乾坤圈（左手上方）
  ctx.save();
  ctx.translate(-10.6, -26.6);
  ctx.rotate(t * 3.0);
  ctx.strokeStyle = INK; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.arc(0, 0, 5.4, 0, TAU); ctx.stroke();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.arc(0, 0, 5.4, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 5.4, 0.3, 1.6); ctx.strokeStyle = 'rgba(255,255,220,0.9)'; ctx.lineWidth = 0.9; ctx.stroke();
  ctx.restore();

  // 头（娃娃脸 + 双髻）
  ctx.save();
  ctx.translate(0, -39.4);
  face(ctx, 8.4, { eyes: 'wide', mouth: 'smile', skin: '#FBDCBC', skin2: '#EFC49C', skin3: '#C0906A', look: 0.3 });
  // 双髻
  for (const sd of [-1, 1]) {
    ell(ctx, sd * 7.8, -7.0, 4.0, 3.6, sd * 0.4, '#2A2228', INK, 1.2);
    // 红发绳
    ctx.strokeStyle = '#D84040'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(sd * 7.6, -4.2, 3.0, 0.1, Math.PI - 0.1); ctx.stroke();
  }
  // 刘海
  ctx.beginPath();
  ctx.moveTo(-8.2, -3.0);
  ctx.quadraticCurveTo(-3.0, -8.4, 1.0, -4.6);
  ctx.quadraticCurveTo(4.4, -7.6, 8.2, -3.0);
  ctx.quadraticCurveTo(0, -6.0, -8.2, -3.0);
  ctx.closePath();
  ctx.fillStyle = '#2A2228'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.0; ctx.stroke();
  // 额间红点
  ell(ctx, 0, -2.6, 1.3, 1.5, 0, '#D84040', null, 0);
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   李天王（金甲 + 长须 + 托塔 + 戟）
   ============================================================ */
function drawLiTianwangArt(ctx, x, feetY, t, phase) {
  const bob = idle(t, phase, 1.4);
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 18);
  ctx.translate(0, -bob - 1.0);

  // 红披风
  const cf = Math.sin(t * 1.6 + phase) * 2.0;
  ctx.beginPath();
  ctx.moveTo(-9.0, -45.0);
  ctx.quadraticCurveTo(-20.0, -32.0, -24.0, -10.0 + cf);
  ctx.quadraticCurveTo(-14.0, -14.0 + cf * 0.7, -8.0, -13.0);
  ctx.closePath();
  ctx.fillStyle = '#A8262A'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();

  const legO = { sep: 5.2, L1: 10.2, L2: 10.2, hipY: 20.0, w: 6.6, up: '#4A5C86', lo: '#3A4A6E', foot: '#1E2836', footLen: 11.6, footH: 5.4 };
  standLegs(ctx, t, phase, legO);
  for (const sd of [-1, 1]) ell(ctx, sd * 5.2, -10.4, 3.8, 3.4, 0, GOLD, INK, 1.2);

  // 甲裙 + 胸甲
  const g = ctx.createLinearGradient(-13, -46, 13, -8);
  g.addColorStop(0, '#7A8FBC'); g.addColorStop(0.5, '#4E628E'); g.addColorStop(1, '#2A3550');
  ctx.beginPath();
  ctx.moveTo(-12.0, -10.0);
  ctx.quadraticCurveTo(-14.6, -30, -9.6, -43.0);
  ctx.quadraticCurveTo(0, -46.2, 9.6, -43.0);
  ctx.quadraticCurveTo(14.6, -30, 12.0, -10.0);
  ctx.quadraticCurveTo(0, -7.0, -12.0, -10.0);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 金胸甲
  ctx.beginPath();
  ctx.moveTo(-10.4, -31.0);
  ctx.quadraticCurveTo(-11.4, -39.6, -6.0, -43.4);
  ctx.quadraticCurveTo(0, -45.4, 6.0, -43.4);
  ctx.quadraticCurveTo(11.4, -39.6, 10.4, -31.0);
  ctx.quadraticCurveTo(0, -28.8, -10.4, -31.0);
  ctx.closePath();
  const ag = ctx.createLinearGradient(-10, -44, 10, -29);
  ag.addColorStop(0, '#FFE69A'); ag.addColorStop(0.5, '#E2B23E'); ag.addColorStop(1, '#A87E1E');
  ctx.fillStyle = ag; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ell(ctx, 0, -37.0, 4.0, 4.0, 0, '#8FD6F0', INK, 1.2);
  ell(ctx, -1.0, -38.0, 1.4, 1.4, 0, 'rgba(255,255,255,0.9)', null, 0);
  rrect(ctx, -12.4, -30.0, 24.8, 5.6, 2.2, GOLD_D, INK, 1.2);
  // 肩吞
  for (const sd of [-1, 1]) ell(ctx, sd * 11.6, -42.4, 5.6, 4.8, sd * 0.3, GOLD, INK, 1.3);

  // 左臂托宝塔，右臂持戟
  arm(ctx, -8.4, -41.6, -15.6, -33.0, { L1: 9.4, L2: 9.4, dir: 1, w: 5.4, sleeve: '#4E628E', sleeve2: '#3A4A6E', cuff: GOLD, hand: '#F0C89A' });
  arm(ctx, 8.4, -41.6, 15.0, -34.0, { L1: 9.4, L2: 9.4, dir: -1, w: 5.4, sleeve: '#4E628E', sleeve2: '#3A4A6E', cuff: GOLD, hand: '#F0C89A' });

  // 宝塔（左手掌心，七层金塔，微微发光）
  ctx.save();
  ctx.translate(-15.6, -33.0);
  const tw = Math.sin(t * 1.4 + phase) * 0.8;
  ctx.globalAlpha = 0.5;
  ell(ctx, 0, -18, 12.0, 16.0, 0, 'rgba(255,230,150,0.35)', null, 0);
  ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++) {
    const w = 9.2 - i * 1.6, y = -3.4 - i * 5.0;
    rrect(ctx, -w / 2, y - 3.6, w, 4.0, 1.0, i % 2 ? '#E8C264' : '#F4D684', INK, 1.1);
    // 檐
    ctx.beginPath();
    ctx.moveTo(-w / 2 - 2.6, y);
    ctx.quadraticCurveTo(-w / 2, y - 1.2, -w / 2 - 0.6, y - 3.2);
    ctx.lineTo(w / 2 + 0.6, y - 3.2);
    ctx.quadraticCurveTo(w / 2, y - 1.2, w / 2 + 2.6, y);
    ctx.closePath();
    ctx.fillStyle = '#C8912A'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.9; ctx.stroke();
  }
  // 塔刹
  bone(ctx, 0, -23.4, 0, -28.4 + tw * 0.2, 1.6, GOLD, 1.0);
  ell(ctx, 0, -28.8, 1.9, 1.9, 0, '#FFF3C0', INK, 0.9);
  ctx.restore();

  // 长戟
  ctx.save();
  ctx.translate(15.0, -34.0);
  ctx.rotate(0.22 + Math.sin(t * 1.3 + phase) * 0.04);
  bone(ctx, 0, 30, 0, -34, 3.0, '#6E4A22', 1.3);
  // 戟头（枪尖 + 月牙）
  ctx.beginPath();
  ctx.moveTo(-2.4, -34.0); ctx.lineTo(0, -46.0); ctx.lineTo(2.4, -34.0); ctx.closePath();
  ctx.fillStyle = '#DCE4EE'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(2.6, -36.0); ctx.quadraticCurveTo(9.6, -32.0, 6.6, -28.0);
  ctx.quadraticCurveTo(5.0, -31.0, 2.6, -31.6); ctx.closePath();
  ctx.fillStyle = '#C8D2DE'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.0; ctx.stroke();
  ctx.restore();

  // 头
  ctx.save();
  ctx.translate(0, -49.0);
  face(ctx, 8.8, { eyes: 'angry', mouth: 'flat', skin: '#F4CEA0', skin2: '#E0B484', skin3: '#AC7E52', browCol: '#2A1C14', browW: 2.4, brow: 1.2 });
  beard(ctx, 8.8, 'long', '#2A1C14');
  // 金盔
  ctx.beginPath();
  ctx.moveTo(-9.4, -4.6);
  ctx.quadraticCurveTo(-9.6, -13.6, 0, -15.8);
  ctx.quadraticCurveTo(9.6, -13.6, 9.4, -4.6);
  ctx.quadraticCurveTo(0, -8.0, -9.4, -4.6);
  ctx.closePath();
  const hg = ctx.createLinearGradient(0, -16, 0, -4);
  hg.addColorStop(0, '#FFE79E'); hg.addColorStop(1, '#C8912A');
  ctx.fillStyle = hg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.25; ctx.stroke();
  // 盔缨
  for (let i = 0; i < 3; i++) {
    const bxx = -2.4 + i * 2.4, sw2 = Math.sin(t * 2.0 + phase + i) * 1.4;
    ctx.beginPath();
    ctx.moveTo(bxx, -15.4);
    ctx.quadraticCurveTo(bxx + sw2, -21.0, bxx + sw2 * 1.3, -26.0);
    ctx.quadraticCurveTo(bxx + 1.4, -20.6, bxx + 1.2, -15.4);
    ctx.closePath(); ctx.fillStyle = '#C4372A'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.9; ctx.stroke();
  }
  ell(ctx, 0, -8.6, 2.6, 2.6, 0, '#8FD6F0', INK, 1.0);
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   仙女（粉裙 + 飘带 + 托盘仙桃）
   ============================================================ */
function drawFairyArt(ctx, x, feetY, t, phase) {
  const bob = Math.sin(t * 1.3 + phase) * 1.8;
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 11);
  ctx.translate(0, -bob - 1.0);
  const sw = Math.sin(t * 1.6 + phase);

  // 飘带（天蓝，绕身飘）
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 5.0, -32.0);
    ctx.quadraticCurveTo(sd * (16.0 + sw * 2.4), -36.0 + sw * 2.6, sd * (23.0 + sw * 3.0), -16.0 + sw * 4.6);
    ctx.quadraticCurveTo(sd * (14.0 + sw * 1.8), -24.0 + sw * 2.2, sd * 6.0, -27.0);
    ctx.closePath();
    ctx.fillStyle = sd > 0 ? '#A6DCF2' : '#84C6E8'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  }

  // 长裙（粉）
  const sg = ctx.createLinearGradient(-11, -36, 11, -4);
  sg.addColorStop(0, '#FDE4EC'); sg.addColorStop(0.5, '#F7C2D2'); sg.addColorStop(1, '#DC8AA4');
  ctx.beginPath();
  ctx.moveTo(-7.4, -26.0);
  ctx.quadraticCurveTo(-12.4, -14.0, -11.4, -3.4);
  ctx.quadraticCurveTo(-4.0, -1.0 + sw * 0.6, 1.0, -3.2);
  ctx.quadraticCurveTo(6.4, -1.4, 11.6, -3.8);
  ctx.quadraticCurveTo(12.6, -14.0, 7.4, -26.0);
  ctx.closePath();
  ctx.fillStyle = sg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.strokeStyle = 'rgba(190,110,140,0.4)'; ctx.lineWidth = 1;
  for (const dx of [-5, -1.4, 3.0, 6.4]) { ctx.beginPath(); ctx.moveTo(dx * 0.7, -22); ctx.quadraticCurveTo(dx * 1.05, -13, dx * 1.25, -4.0); ctx.stroke(); }

  // 上衣（白绿短襦）
  const tg = ctx.createLinearGradient(0, -40, 0, -24);
  tg.addColorStop(0, '#FBFEFE'); tg.addColorStop(1, '#DCEEEC');
  ctx.beginPath();
  ctx.moveTo(-7.2, -25.0);
  ctx.quadraticCurveTo(-9.6, -33.6, -4.0, -37.4);
  ctx.quadraticCurveTo(0, -39.4, 4.0, -37.4);
  ctx.quadraticCurveTo(9.6, -33.6, 7.2, -25.0);
  ctx.quadraticCurveTo(0, -22.8, -7.2, -25.0);
  ctx.closePath();
  ctx.fillStyle = tg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 绿腰封 + 结
  rrect(ctx, -8.0, -26.6, 16.0, 3.8, 1.6, '#86C6A4', INK, 1.1);
  const bow = Math.sin(t * 2.2 + phase) * 1.0;
  ctx.beginPath();
  ctx.moveTo(-1.4, -23.2); ctx.quadraticCurveTo(-3.0 + bow, -14.0, -2.0 + bow, -5.6);
  ctx.lineTo(1.2 + bow, -5.8); ctx.quadraticCurveTo(1.0 + bow, -14.0, 1.4, -23.2);
  ctx.closePath(); ctx.fillStyle = '#A6DCF2'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.0; ctx.stroke();

  // 手臂：左手托盘，右手拈花
  arm(ctx, -6.4, -33.4, -11.6, -28.6, { L1: 7.2, L2: 7.2, dir: 1, w: 4.0, sleeve: '#FBFEFE', sleeve2: '#E2F0EE', cuff: '#86C6A4', hand: '#FBDCC0' });
  arm(ctx, 6.4, -33.4, 11.8, -31.0, { L1: 7.2, L2: 7.2, dir: -1, w: 4.0, sleeve: '#FBFEFE', sleeve2: '#E2F0EE', cuff: '#86C6A4', hand: '#FBDCC0' });
  // 托盘 + 仙桃
  ctx.save();
  ctx.translate(-11.6, -29.4); ctx.rotate(-0.06);
  ell(ctx, 0, -1.0, 8.0, 2.4, 0, '#F6E6C0', INK, 1.1);
  for (const dx of [-3.4, 0.2, 3.6]) {
    const py = -4.6 + Math.abs(dx) * 0.3;
    ctx.beginPath();
    ctx.moveTo(dx - 2.6, py + 1.4);
    ctx.quadraticCurveTo(dx - 1.8, py - 2.6, dx, py - 3.0);
    ctx.quadraticCurveTo(dx + 1.8, py - 2.6, dx + 2.6, py + 1.4);
    ctx.quadraticCurveTo(dx, py + 2.6, dx - 2.6, py + 1.4);
    ctx.closePath();
    ctx.fillStyle = '#F7A0A8'; ctx.fill(); ctx.strokeStyle = '#B4525E'; ctx.lineWidth = 1.0; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(dx, py - 3.0); ctx.lineTo(dx + 1.2, py - 4.4); ctx.strokeStyle = '#5EA862'; ctx.lineWidth = 1.2; ctx.stroke();
  }
  ctx.restore();

  // 头
  ctx.save();
  ctx.translate(0, -42.0);
  // 高髻
  ell(ctx, 0, -8.6, 6.6, 5.4, 0, '#241E26', INK, 1.2);
  ell(ctx, 0, -14.0, 3.8, 3.4, 0, '#241E26', INK, 1.15);
  // 发簪 + 粉花
  ctx.strokeStyle = GOLD; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-8.6, -11.6); ctx.lineTo(6.4, -15.6); ctx.stroke();
  for (let i = 0; i < 5; i++) {
    const a = i * TAU / 5;
    ell(ctx, 6.4 + Math.cos(a) * 2.2, -15.6 + Math.sin(a) * 2.2, 1.7, 1.7, a, '#F79AB0', 'rgba(150,60,90,0.6)', 0.7);
  }
  ell(ctx, 6.4, -15.6, 1.2, 1.2, 0, '#FFE07A', null, 0);
  face(ctx, 8.0, { eyes: 'shut', mouth: 'smile', skin: '#FDE2C8', skin2: '#F0C4A2', skin3: '#C6926A', browCol: '#3A2A2E', browW: 1.1 });
  // 额间花钿
  ell(ctx, 0, -2.8, 1.2, 1.8, 0, '#E0607A', null, 0);
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   赤脚大仙（赤脚 + 胖 + 蓝袍 + 芭蕉扇）
   ============================================================ */
function drawChijiaoArt(ctx, x, feetY, t, phase) {
  const bob = idle(t, phase, 1.4);
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 15);
  ctx.translate(0, -bob);

  // 赤脚（两只大脚丫）
  for (const sd of [-1, 1]) {
    ctx.save();
    ctx.translate(sd * 5.6, -2.2);
    ctx.rotate(sd * 0.12);
    ell(ctx, 0, 0, 4.6, 2.6, 0, '#F2C79C', INK, 1.2);
    for (let i = 0; i < 4; i++) ell(ctx, -3.0 + i * 1.9, 1.6, 1.0, 1.0, 0, '#F6D0A6', INK, 0.8);
    ctx.restore();
  }
  // 小腿
  bone(ctx, -4.6, -2.4, -4.4, -9.0, 5.2, '#3E6A96', 1.4);
  bone(ctx, 4.6, -2.4, 4.4, -9.0, 5.2, '#3E6A96', 1.4);

  // 大肚 + 蓝袍（敞开）
  sph(ctx, 0, -22.0, 13.0, 12.0, '#FBD3C6', '#F3B4A6', '#D98E82', INK, 1.5);
  ctx.strokeStyle = 'rgba(190,110,95,0.7)'; ctx.lineWidth = 1.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(1.4, -18.0); ctx.quadraticCurveTo(2.6, -16.6, 1.6, -15.4); ctx.stroke();
  const g = ctx.createLinearGradient(-14, -42, 14, -8);
  g.addColorStop(0, '#4E84B8'); g.addColorStop(0.5, '#36648F'); g.addColorStop(1, '#224468');
  ctx.beginPath();
  ctx.moveTo(-12.0, -11.0);
  ctx.quadraticCurveTo(-15.0, -26, -9.4, -38.6);
  ctx.quadraticCurveTo(0, -42.0, 9.4, -38.6);
  ctx.quadraticCurveTo(15.0, -26, 12.0, -11.0);
  ctx.quadraticCurveTo(7.0, -17.6, 5.4, -30.0);
  ctx.quadraticCurveTo(0, -25.0, -5.8, -30.0);
  ctx.quadraticCurveTo(-8.0, -17.6, -12.0, -11.0);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  rrect(ctx, -13.0, -24.6, 26.0, 4.6, 2.0, '#D8B24C', INK, 1.2);
  // 披发
  for (let i = 0; i < 5; i++) {
    const a = -1.1 + i * 0.55;
    ctx.beginPath();
    ctx.moveTo(Math.sin(a) * 8.4, -40.0 - Math.cos(a) * 2.0);
    ctx.quadraticCurveTo(Math.sin(a) * 13.6 + Math.sin(t * 1.5 + i) * 1.6, -30.0, Math.sin(a) * 12.6, -22.0);
    ctx.quadraticCurveTo(Math.sin(a) * 9.6, -31.0, Math.sin(a) * 7.6, -38.0);
    ctx.closePath();
    ctx.fillStyle = i % 2 ? '#2E2A32' : '#423C48'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 0.9; ctx.stroke();
  }

  // 右手芭蕉扇，左手摸肚
  const sw = Math.sin(t * 1.5 + phase) * 0.06;
  arm(ctx, -9.4, -38.4, -15.6, -31.0, { L1: 9.0, L2: 9.0, dir: 1, w: 5.2, sleeve: '#36648F', sleeve2: '#27496C', cuff: '#D8B24C', hand: '#FBD3B0' });
  arm(ctx, 9.4, -38.4, 14.8, -25.0, { L1: 9.0, L2: 9.0, dir: -1, w: 5.2, sleeve: '#36648F', sleeve2: '#27496C', cuff: '#D8B24C', hand: '#FBD3B0' });
  // 芭蕉扇
  ctx.save();
  ctx.translate(-15.6, -31.0);
  ctx.rotate(-0.42 + sw);
  bone(ctx, 0, 16, 0, -6, 2.8, '#7A5A32', 1.2);
  ctx.beginPath();
  ctx.moveTo(-2.0, -6.0);
  ctx.quadraticCurveTo(-16.0, -12.0, -14.0, -28.0);
  ctx.quadraticCurveTo(-6.0, -34.0, 0.4, -30.0);
  ctx.quadraticCurveTo(7.0, -34.0, 14.0, -27.0);
  ctx.quadraticCurveTo(15.0, -11.0, 2.0, -6.0);
  ctx.closePath();
  const fg = ctx.createLinearGradient(-14, -32, 14, -8);
  fg.addColorStop(0, '#9ED88A'); fg.addColorStop(0.5, '#6DBE68'); fg.addColorStop(1, '#3E8A4C');
  ctx.fillStyle = fg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.strokeStyle = 'rgba(30,80,40,0.45)'; ctx.lineWidth = 1;
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(0, -7.0); ctx.lineTo(i * 4.2, -28.0 + Math.abs(i) * 1.6); ctx.stroke(); }
  ctx.restore();

  // 头（胖脸 + 笑）
  ctx.save();
  ctx.translate(0, -45.0);
  face(ctx, 9.4, { eyes: 'shut', mouth: 'open', skin: '#FBD9B8', skin2: '#EFC49C', skin3: '#C08E64' });
  // 头顶发髻
  ell(ctx, 0, -9.4, 4.2, 3.4, 0, '#2E2A32', INK, 1.2);
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   二郎神（银甲 + 三眼 + 三尖两刃刀 + 红披风）
   ============================================================ */
function drawErlangArt(ctx, x, feetY, t, phase) {
  const bob = idle(t, phase, 1.4);
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 17);
  ctx.translate(0, -bob - 1.0);

  // 红披风
  const cf = Math.sin(t * 1.6 + phase) * 2.2;
  ctx.beginPath();
  ctx.moveTo(-8.6, -44.0);
  ctx.quadraticCurveTo(-19.0, -32.0, -23.0, -11.0 + cf);
  ctx.quadraticCurveTo(-13.0, -15.0 + cf * 0.7, -7.6, -14.0);
  ctx.closePath();
  ctx.fillStyle = '#A8262A'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();

  const legO = { sep: 5.0, L1: 10.0, L2: 10.0, hipY: 19.6, w: 6.2, up: '#8A98AC', lo: '#BAC6D6', foot: '#2A3038', footLen: 11.0, footH: 5.0 };
  standLegs(ctx, t, phase, legO);
  for (const sd of [-1, 1]) ell(ctx, sd * 5.0, -10.2, 3.4, 3.2, 0, GOLD, INK, 1.1);

  // 银甲 + 战裙
  const g = ctx.createLinearGradient(-12, -45, 12, -8);
  g.addColorStop(0, '#E4EBF4'); g.addColorStop(0.5, '#A9B8CA'); g.addColorStop(1, '#6C7C90');
  ctx.beginPath();
  ctx.moveTo(-11.4, -10.0);
  ctx.quadraticCurveTo(-14.0, -29, -9.2, -42.0);
  ctx.quadraticCurveTo(0, -45.0, 9.2, -42.0);
  ctx.quadraticCurveTo(14.0, -29, 11.4, -10.0);
  ctx.quadraticCurveTo(0, -7.0, -11.4, -10.0);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.55; ctx.stroke();
  // 甲片横纹
  ctx.strokeStyle = 'rgba(70,90,110,0.45)'; ctx.lineWidth = 1.1;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-10.4, -33.0 + i * 5.6); ctx.quadraticCurveTo(0, -30.6 + i * 5.6, 10.4, -33.0 + i * 5.6); ctx.stroke(); }
  // 金肩甲 + 腰带
  for (const sd of [-1, 1]) ell(ctx, sd * 11.0, -41.4, 5.4, 4.6, sd * 0.3, GOLD, INK, 1.3);
  rrect(ctx, -12.0, -29.6, 24.0, 5.0, 2.0, GOLD_D, INK, 1.2);
  ell(ctx, 0, -27.0, 3.0, 3.0, 0, '#6EC8F0', INK, 1.0);

  // 三尖两刃刀
  const sw = Math.sin(t * 1.4 + phase) * 0.05;
  arm(ctx, -8.2, -40.6, -13.6, -30.6, { L1: 9.0, L2: 9.0, dir: 1, w: 5.0, sleeve: '#A9B8CA', sleeve2: '#8496AC', cuff: GOLD, hand: '#F4D0AA' });
  arm(ctx, 8.2, -40.6, 15.4, -34.0, { L1: 9.0, L2: 9.0, dir: -1, w: 5.0, sleeve: '#A9B8CA', sleeve2: '#8496AC', cuff: GOLD, hand: '#F4D0AA' });
  ctx.save();
  ctx.translate(15.4, -34.0);
  ctx.rotate(0.22 + sw);
  bone(ctx, 0, 30, 0, -32, 3.2, '#5A4632', 1.3);
  // 三尖刀头
  const bg = ctx.createLinearGradient(-8, -44, 8, -30);
  bg.addColorStop(0, '#FFFFFF'); bg.addColorStop(0.5, '#D2DCE8'); bg.addColorStop(1, '#94A2B2');
  ctx.fillStyle = bg; ctx.strokeStyle = INK; ctx.lineWidth = 1.2;
  // 中尖
  ctx.beginPath();
  ctx.moveTo(-2.6, -32.0); ctx.lineTo(0, -48.0); ctx.lineTo(2.6, -32.0); ctx.closePath();
  ctx.fill(); ctx.stroke();
  // 两侧刃
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 2.4, -36.0);
    ctx.quadraticCurveTo(sd * 10.4, -37.0, sd * 9.6, -31.0);
    ctx.quadraticCurveTo(sd * 6.0, -32.6, sd * 2.4, -32.0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();

  // 头
  ctx.save();
  ctx.translate(0, -48.2);
  face(ctx, 8.8, { eyes: 'open', mouth: 'flat', skin: '#F8DABC', skin2: '#E8BE98', skin3: '#BA8A60', browCol: '#2A1E1A', browW: 2.0, brow: 0.8 });
  // 额上天眼
  ell(ctx, 0, -5.2, 2.4, 1.8, 0, '#FFF6E0', INK, 1.0);
  ell(ctx, 0, -5.2, 0.9, 1.3, 0, '#8FD6F0', null, 0);
  ctx.globalAlpha = 0.5 + Math.sin(t * 3 + phase) * 0.3;
  ell(ctx, 0, -5.2, 3.6, 2.8, 0, 'rgba(150,225,255,0.45)', null, 0);
  ctx.globalAlpha = 1;
  // 银冠
  ctx.beginPath();
  ctx.moveTo(-8.8, -4.4);
  ctx.quadraticCurveTo(-9.2, -12.8, 0, -15.0);
  ctx.quadraticCurveTo(9.2, -12.8, 8.8, -4.4);
  ctx.quadraticCurveTo(0, -7.8, -8.8, -4.4);
  ctx.closePath();
  const hg = ctx.createLinearGradient(0, -15, 0, -4);
  hg.addColorStop(0, '#F4F8FC'); hg.addColorStop(1, '#9AA8BA');
  ctx.fillStyle = hg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.25; ctx.stroke();
  rrect(ctx, -9.2, -6.2, 18.4, 3.0, 1.4, GOLD, INK, 1.0);
  ctx.beginPath();
  ctx.moveTo(-2.0, -14.4); ctx.lineTo(0, -21.0); ctx.lineTo(2.0, -14.4); ctx.closePath();
  ctx.fillStyle = GOLD; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.0; ctx.stroke();
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   太上老君（紫袍 + 太极 + 白须 + 拂尘 + 葫芦）
   ============================================================ */
function drawLaoziArt(ctx, x, feetY, t, phase) {
  const bob = idle(t, phase, 1.3);
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 13);
  ctx.translate(0, -bob);

  // 脚下云气
  ctx.save(); ctx.globalAlpha = 0.5;
  for (let i = 0; i < 3; i++) ell(ctx, -12 + i * 12 + Math.sin(t * 1.2 + i) * 3.0, 1.6, 9.0, 3.4, 0, '#F4F6FF', null, 0);
  ctx.restore();

  const legO = { sep: 4.0, L1: 9.2, L2: 9.2, hipY: 18.4, w: 5.4, up: '#3E2A5E', lo: '#3E2A5E', foot: '#241A36', footLen: 9.6, footH: 4.4 };
  standLegs(ctx, t, phase, legO);

  // 紫道袍
  const g = ctx.createLinearGradient(-12, -42, 12, -6);
  g.addColorStop(0, '#7E5CB8'); g.addColorStop(0.5, '#5B3E92'); g.addColorStop(1, '#37225E');
  ctx.beginPath();
  ctx.moveTo(-11.0, -9.4);
  ctx.quadraticCurveTo(-13.6, -27, -8.8, -38.4);
  ctx.quadraticCurveTo(0, -41.4, 8.8, -38.4);
  ctx.quadraticCurveTo(13.6, -27, 11.0, -9.4);
  ctx.quadraticCurveTo(0, -6.6, -11.0, -9.4);
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 金边 + 八卦纹
  ctx.strokeStyle = GOLD; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-10.6, -12.4); ctx.quadraticCurveTo(0, -9.6, 10.6, -12.4); ctx.stroke();
  poly(ctx, [-5.6, -38.4, 1.0, -28.2, 5.8, -38.4, 2.8, -39.6, 1.0, -33.2, -2.8, -39.6], '#EFE6FA', INK, 1.0);
  // 太极图（胸前）
  ell(ctx, 0, -24.4, 4.6, 4.6, 0, '#F4F0FA', INK, 1.2);
  ctx.fillStyle = '#2E2244';
  ctx.beginPath(); ctx.arc(0, -24.4, 4.6, -Math.PI / 2, Math.PI / 2); ctx.fill();
  ell(ctx, 0, -26.6, 1.4, 1.4, 0, '#F4F0FA', null, 0);
  ell(ctx, 0, -22.2, 1.4, 1.4, 0, '#2E2244', null, 0);
  // 八卦短线
  ctx.strokeStyle = GOLD; ctx.lineWidth = 1.2;
  for (let i = 0; i < 6; i++) {
    const a = i * TAU / 6 + 0.3;
    const cx = Math.cos(a) * 8.0, cy = -24.4 + Math.sin(a) * 6.6;
    ctx.beginPath(); ctx.moveTo(cx - 1.8, cy); ctx.lineTo(cx + 1.8, cy); ctx.stroke();
  }
  rrect(ctx, -11.0, -19.6, 22.0, 3.6, 1.6, GOLD_D, INK, 1.0);

  // 左手托葫芦，右手拂尘
  arm(ctx, -8.0, -34.6, -13.4, -27.0, { L1: 8.4, L2: 8.4, dir: 1, w: 4.8, sleeve: '#5B3E92', sleeve2: '#422C70', cuff: GOLD, hand: '#F6D3AE' });
  arm(ctx, 8.0, -34.6, 13.4, -32.0, { L1: 8.4, L2: 8.4, dir: -1, w: 4.8, sleeve: '#5B3E92', sleeve2: '#422C70', cuff: GOLD, hand: '#F6D3AE' });
  // 葫芦
  ctx.save();
  ctx.translate(-13.4, -27.0);
  ctx.rotate(-0.2 + Math.sin(t * 1.4 + phase) * 0.04);
  const hg2 = ctx.createLinearGradient(-5, -14, 5, 4);
  hg2.addColorStop(0, '#F6D07A'); hg2.addColorStop(1, '#C88A2A');
  ctx.beginPath();
  ctx.moveTo(0, 3.4);
  ctx.quadraticCurveTo(-6.6, 2.0, -5.6, -4.0);
  ctx.quadraticCurveTo(-4.6, -7.6, -2.4, -8.6);
  ctx.quadraticCurveTo(-4.2, -11.6, -2.0, -14.0);
  ctx.lineTo(2.0, -14.0);
  ctx.quadraticCurveTo(4.2, -11.6, 2.4, -8.6);
  ctx.quadraticCurveTo(4.6, -7.6, 5.6, -4.0);
  ctx.quadraticCurveTo(6.6, 2.0, 0, 3.4);
  ctx.closePath();
  ctx.fillStyle = hg2; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  rrect(ctx, -2.2, -16.6, 4.4, 2.6, 1.0, '#8A5A2A', INK, 0.9);
  ctx.strokeStyle = '#B2342A'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, -9.4, 3.2, 0.1, Math.PI - 0.1); ctx.stroke();
  ctx.restore();
  // 拂尘
  ctx.save();
  ctx.translate(13.4, -32.0);
  ctx.rotate(0.34 + Math.sin(t * 1.5 + phase) * 0.06);
  bone(ctx, 0, 4, 0, -16, 2.4, '#8A6A3A', 1.1);
  for (let i = 0; i < 7; i++) {
    const a = -0.6 + i * 0.2;
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, -16);
    ctx.quadraticCurveTo(Math.sin(a) * 8, -23, Math.sin(a) * 13, -17 + Math.cos(a) * 3);
    ctx.stroke();
  }
  ctx.restore();

  // 头
  ctx.save();
  ctx.translate(0, -45.6);
  halo(ctx, -1, 26, '200,170,255', 0.3);
  face(ctx, 9.0, { eyes: 'shut', mouth: 'smile', skin: '#FBE4C6', skin2: '#EFC8A2', skin3: '#C29468', browCol: '#F6F6F2', browW: 2.0 });
  beard(ctx, 9.0, 'long', '#F8F8F6');
  // 道冠（紫金）+ 白发髻
  ell(ctx, 0, -8.4, 6.8, 4.6, 0, '#F2F2EE', INK, 1.2);
  ctx.beginPath();
  ctx.moveTo(-5.8, -10.6);
  ctx.lineTo(-4.4, -16.6);
  ctx.lineTo(0, -19.6);
  ctx.lineTo(4.4, -16.6);
  ctx.lineTo(5.8, -10.6);
  ctx.closePath();
  const cg = ctx.createLinearGradient(0, -20, 0, -10);
  cg.addColorStop(0, '#C8A8F0'); cg.addColorStop(1, '#6A4C9E');
  ctx.fillStyle = cg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ell(ctx, 0, -14.4, 2.2, 2.2, 0, GOLD, INK, 0.9);
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   如来佛祖（金身 + 肉髻 + 大佛光 + 莲座）
   ============================================================ */
function drawRulaiArt(ctx, x, feetY, t, phase) {
  const bob = Math.sin(t * 1.0 + phase) * 1.6;
  ctx.save(); ctx.translate(x, feetY); shadow(ctx, 20);
  ctx.translate(0, -bob - 3.0);

  // 大佛光（背光双层）
  const breathe = 0.5 + Math.sin(t * 1.4 + phase) * 0.06;
  const hg = ctx.createRadialGradient(0, -44, 12, 0, -44, 54);
  hg.addColorStop(0, `rgba(255,246,200,${0.55 * breathe + 0.2})`);
  hg.addColorStop(0.55, `rgba(255,214,120,${0.28 * breathe})`);
  hg.addColorStop(1, 'rgba(255,200,90,0)');
  ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(0, -44, 54, 0, TAU); ctx.fill();
  // 光环圈
  ctx.strokeStyle = `rgba(255,232,150,${0.55 + breathe * 0.4})`;
  ctx.lineWidth = 2.0;
  ctx.beginPath(); ctx.arc(0, -44, 36, 0, TAU); ctx.stroke();
  ctx.lineWidth = 1.0;
  ctx.beginPath(); ctx.arc(0, -44, 42, 0, TAU); ctx.stroke();

  // 莲座（大，多层花瓣）
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 7; i++) {
      const u = (i - 3) / 3;
      const px = u * (13.0 - row * 3.6);
      const py = -1.0 - row * 2.2;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(u * 0.55);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(4.4, -5.6, 8.0 - Math.abs(u) * 2.4, -0.6);
      ctx.quadraticCurveTo(3.6, 2.2, 0, 0);
      ctx.closePath();
      ctx.fillStyle = row ? '#F29BB0' : (i % 2 ? '#FBC1CE' : '#F7A8BC');
      ctx.fill(); ctx.strokeStyle = 'rgba(190,80,112,0.8)'; ctx.lineWidth = 1.0; ctx.stroke();
      ctx.restore();
    }
  }
  ell(ctx, 0, -6.6, 12.0, 3.4, 0, '#FDEFF2', INK, 1.1);

  // 金身（坐姿：盘腿）
  const sg = ctx.createLinearGradient(-15, -46, 15, -6);
  sg.addColorStop(0, '#FFF0C6'); sg.addColorStop(0.5, '#F2CE7E'); sg.addColorStop(1, '#C8912A');
  // 盘腿
  ctx.beginPath();
  ctx.moveTo(-14.6, -8.0);
  ctx.quadraticCurveTo(-16.0, -16.0, -6.0, -18.0);
  ctx.quadraticCurveTo(0, -19.4, 6.0, -18.0);
  ctx.quadraticCurveTo(16.0, -16.0, 14.6, -8.0);
  ctx.quadraticCurveTo(0, -4.0, -14.6, -8.0);
  ctx.closePath();
  ctx.fillStyle = '#E8B94E'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 躯干
  ctx.beginPath();
  ctx.moveTo(-11.0, -14.0);
  ctx.quadraticCurveTo(-13.6, -30, -8.8, -42.0);
  ctx.quadraticCurveTo(0, -45.4, 8.8, -42.0);
  ctx.quadraticCurveTo(13.6, -30, 11.0, -14.0);
  ctx.quadraticCurveTo(0, -10.6, -11.0, -14.0);
  ctx.closePath();
  ctx.fillStyle = sg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.55; ctx.stroke();
  // 袈裟（橙红，斜披）
  ctx.beginPath();
  ctx.moveTo(-11.0, -15.0);
  ctx.quadraticCurveTo(-13.4, -30, -8.8, -41.0);
  ctx.quadraticCurveTo(-2.0, -43.0, 4.0, -40.0);
  ctx.quadraticCurveTo(-3.0, -32.0, -3.6, -15.0);
  ctx.closePath();
  const rg = ctx.createLinearGradient(-12, -41, 4, -15);
  rg.addColorStop(0, '#E8623A'); rg.addColorStop(1, '#A82A24');
  ctx.fillStyle = rg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  // 袈裟金格
  ctx.strokeStyle = 'rgba(255,226,140,0.85)'; ctx.lineWidth = 1.1;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-11.4, -36.0 + i * 5.6); ctx.lineTo(0.0, -33.4 + i * 5.6); ctx.stroke(); }
  // 胸口「卍」纹
  ctx.save(); ctx.translate(5.4, -30.0); ctx.rotate(Math.PI / 4);
  ctx.strokeStyle = '#B5701A'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -3.4); ctx.moveTo(0, 0); ctx.lineTo(3.4, 0); ctx.stroke(); ctx.restore(); }
  ctx.restore();

  // 双手（施无畏印 / 与愿印）
  arm(ctx, -9.4, -38.6, -12.6, -22.6, { L1: 9.4, L2: 9.4, dir: 1, w: 5.2, sleeve: '#E8B94E', sleeve2: '#D2A23C', cuff: '#B5701A', hand: '#F8DCA8' });
  arm(ctx, 9.4, -38.6, 12.6, -22.6, { L1: 9.4, L2: 9.4, dir: -1, w: 5.2, sleeve: '#E8B94E', sleeve2: '#D2A23C', cuff: '#B5701A', hand: '#F8DCA8' });
  // 掌（竖起，画指）
  for (const sd of [-1, 1]) {
    const px = sd * 12.6, py = -22.6;
    ell(ctx, px, py, 3.6, 4.0, 0, '#F8DCA8', INK, 1.2);
    ctx.strokeStyle = 'rgba(160,110,60,0.6)'; ctx.lineWidth = 0.9;
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(px - 1.6 + i * 1.6, py - 3.0); ctx.lineTo(px - 1.6 + i * 1.6, py - 0.4); ctx.stroke(); }
  }

  // 头（金面 + 肉髻 + 白毫）
  ctx.save();
  ctx.translate(0, -48.6);
  // 肉髻（发髻，蓝，螺发）
  for (let i = 0; i < 3; i++) {
    ell(ctx, 0, -12.0 - i * 3.0, 8.6 - i * 2.0, 4.2 - i * 0.8, 0, '#3A5C8E', INK, 1.1);
  }
  sph(ctx, 0, -1.4, 10.4, 10.6, '#4A6E9E', '#33527C', '#22385A', INK, 1.4);
  // 螺发点
  ctx.fillStyle = 'rgba(120,160,210,0.5)';
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI * 0.86 + i * 0.4;
    ell(ctx, Math.cos(a) * 7.4, -1.4 + Math.sin(a) * 7.0, 1.5, 1.5, 0, 'rgba(120,160,210,0.5)', null, 0);
  }
  // 面部（金）
  ctx.save();
  ctx.translate(0, 2.2);
  face(ctx, 8.8, { eyes: 'shut', mouth: 'smile', skin: '#FBE0A8', skin2: '#EFC67E', skin3: '#C2903E', browCol: '#2E3A52', browW: 1.5, light: '#FFF0C8' });
  // 白毫（眉间旋）
  ell(ctx, 0, -2.6, 1.9, 1.9, 0, '#FFFFFF', '#B5701A', 0.9);
  ctx.beginPath(); ctx.arc(0, -2.6, 0.9, 0.4, 4.2); ctx.strokeStyle = GOLD_D; ctx.lineWidth = 0.8; ctx.stroke();
  // 长耳垂
  for (const sd of [-1, 1]) {
    ell(ctx, sd * 9.4, 2.6, 2.0, 4.4, sd * 0.1, '#F2CE7E', INK, 1.1);
  }
  ctx.restore();
  ctx.restore();
  ctx.restore();
}

/* ============================================================
   导出
   ============================================================ */
export { drawWoodcutterArt, drawSageArt, drawDragonKingArt, DRAGON_PAL, drawDemonKingArt, DEMON_KINGS, drawGhostArt, drawOxHeadArt, drawHorseFaceArt, drawYamaArt, drawTaibaiArt, drawStableOfficerArt, drawJulingArt, drawNezhaArt, drawLiTianwangArt, drawTudigongArt, drawFairyArt, drawChijiaoArt, drawErlangArt, drawLaoziArt, drawRulaiArt };
export { drawKidArt, drawElderArt, drawTudiArt, drawTurtleArt, drawSpeechBubble };
