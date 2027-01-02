// ============================================================
//  art/heroes.js —— 主角立绘（唐僧 / 八戒 / 沙僧 / 白龙马 / 观音 / 唐王）
//  与 drawMonkeyBody 同约定：原点在脚底、朝向已翻好
//  画法：真实骨架（髋-膝-踝 / 肩-肘-手 双段 IK）+ 服装 + 武器 + 三态动作
// ============================================================
import { TAU, INK, sph, rr } from './core.js';
import { drawMonkeyBody } from './monkey.js';

const SKIN = '#FFE2C2', SKIN_D = '#EFC198', SKIN_S = '#C69064';
const GOLD = '#FFD45A', GOLD_D = '#C8912A', GOLD_L = '#FFF1BE';

/* ---------- 姿态 ---------- */
function pose(p) {
  const moving = p.onGround && Math.abs(p.vx || 0) > 25;
  const air = !p.onGround;
  const run = p.runPhase || 0;
  const ad = p.attackDur || 0.34;
  const atk = p.attackT > 0 ? Math.max(0, Math.min(1, 1 - p.attackT / ad)) : -1;
  const bob = air ? 0 : (moving ? Math.abs(Math.sin(run)) * 1.9 : Math.sin((p.animT || 0) * 2.2) * 0.55);
  const lean = air ? 0.05 : (moving ? 0.12 : 0);
  return { moving, air, run, atk, bob, lean };
}

/* ---------- 画笔 ---------- */
function bone(ctx, x1, y1, x2, y2, w, col, inkW = 1.5, ink = INK) {
  ctx.lineCap = 'round';
  if (inkW > 0) {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.strokeStyle = ink; ctx.lineWidth = w + inkW * 2; ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke();
}

function poly(ctx, pts, fill, ink = INK, inkW = 1.4) {
  ctx.beginPath();
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (inkW > 0) { ctx.strokeStyle = ink; ctx.lineWidth = inkW; ctx.lineJoin = 'round'; ctx.stroke(); }
}

function ell(ctx, x, y, rx, ry, rot, fill, ink = INK, inkW = 1.3) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (inkW > 0) { ctx.strokeStyle = ink; ctx.lineWidth = inkW; ctx.stroke(); }
}

function rrect(ctx, x, y, w, h, r, fill, ink = INK, inkW = 1.3) {
  rr(ctx, x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (inkW > 0) { ctx.strokeStyle = ink; ctx.lineWidth = inkW; ctx.stroke(); }
}

function ik(sx, sy, hx, hy, L1, L2, dirSign) {
  let dx = hx - sx, dy = hy - sy;
  let d = Math.hypot(dx, dy) || 0.001;
  const m = L1 + L2 - 0.6;
  if (d > m) { const f = m / d; dx *= f; dy *= f; d = m; }
  hx = sx + dx; hy = sy + dy;
  const a = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
  const ang = Math.atan2(dy, dx) + dirSign * a;
  return { ex: sx + Math.cos(ang) * L1, ey: sy + Math.sin(ang) * L1, hx, hy };
}

/* 手臂：肩→肘→手（袖子 + 袖口 + 手） */
function arm(ctx, sx, sy, hx, hy, o) {
  const r = ik(sx, sy, hx, hy, o.L1, o.L2, o.dir);
  bone(ctx, sx, sy, r.ex, r.ey, o.w + 1.8, o.sleeve, 1.5);
  bone(ctx, r.ex, r.ey, r.hx, r.hy, o.w, o.sleeve2 || o.sleeve, 1.5);
  if (o.cuff) {
    const a = Math.atan2(r.hy - r.ey, r.hx - r.ex);
    ctx.save();
    ctx.translate(r.ex + Math.cos(a) * o.L2 * 0.55, r.ey + Math.sin(a) * o.L2 * 0.55);
    ctx.rotate(a);
    rrect(ctx, -1.8, -(o.w * 0.8 + 1.2), 4.4, o.w * 1.6 + 2.4, 1.5, o.cuff, INK, 1.1);
    ctx.restore();
  }
  if (o.hand !== false) ell(ctx, r.hx, r.hy, o.hr || 3.1, o.hr || 3.1, 0, o.hand || SKIN, INK, 1.2);
  return r;
}

/* 腿：髋→膝→踝 + 鞋 */
function legGeom(p, side, o) {
  const q = pose(p);
  const a = q.run + (side > 0 ? 0 : Math.PI);
  let t1, bend;
  if (q.air) { t1 = side > 0 ? 0.62 : -0.42; bend = side > 0 ? 1.02 : 0.44; }
  else if (q.moving) { t1 = Math.sin(a) * 0.62; bend = 0.16 + Math.max(0, Math.sin(a - 1.0)) * 0.95; }
  else { t1 = side * 0.05; bend = 0.11; }
  const hx = side * o.hipSep, hy = -o.hipY;
  const kx = hx + Math.sin(t1) * o.L1, ky = hy + Math.cos(t1) * o.L1;
  const t2 = t1 - bend;
  const ax = kx + Math.sin(t2) * o.L2, ay = ky + Math.cos(t2) * o.L2;
  return { hx, hy, kx, ky, ax, ay, t2 };
}

function drawLeg(ctx, p, side, o) {
  const g = legGeom(p, side, o);
  const sh = side < 0 ? 1 : 0;
  bone(ctx, g.hx, g.hy, g.kx, g.ky, o.w, o.up[sh], 1.5);
  bone(ctx, g.kx, g.ky, g.ax, g.ay, o.w - 0.8, o.lo[sh], 1.5);
  ctx.save();
  ctx.translate(g.ax, g.ay);
  ctx.rotate(g.t2 * 0.5);
  rrect(ctx, -3.8, -3.4, o.footLen, o.footH, 2.2, o.foot, INK, 1.25);
  ctx.restore();
  return g;
}

/* 眼睛 */
function eye(ctx, x, y, r, look = 0.25, blink = false) {
  if (blink) {
    ctx.strokeStyle = '#3A2A22'; ctx.lineWidth = 1.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - r, y); ctx.quadraticCurveTo(x, y + r * 0.7, x + r, y); ctx.stroke();
    return;
  }
  ell(ctx, x, y, r, r * 1.08, 0, '#FFFFFF', 'rgba(58,42,34,0.55)', 0.8);
  ctx.beginPath(); ctx.arc(x + r * look, y + 0.3, r * 0.66, 0, TAU); ctx.fillStyle = '#2A1C16'; ctx.fill();
  ctx.beginPath(); ctx.arc(x + r * look - r * 0.22, y - r * 0.3, r * 0.26, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fill();
}

/* 嘴（弧形） */
function smile(ctx, x, y, w, up = 1, col = '#A05A46', lw = 1.3) {
  ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - w, y);
  ctx.quadraticCurveTo(x, y + up * w * 0.9, x + w, y);
  ctx.stroke();
}

/* 武器拖尾弧：以握点为圆心、刃长为半径，从「刃当前方向」往后扫 */
function trailArc(ctx, px, py, R, ang, sw, col = '#FFF3C0', a0 = 0.18, a1 = 0.9) {
  if (sw < a0 || sw >= a1) return;
  const k = (sw - a0) / (a1 - a0);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = (1 - k) * 0.82;
  ctx.strokeStyle = col;
  ctx.lineWidth = 6 - k * 3.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(px, py, R, ang - Math.PI / 2 - 1.05, ang - Math.PI / 2);
  ctx.stroke();
  ctx.restore();
}

/* ============================================================
   唐僧 —— 九环锡杖 · 毗卢帽 · 红金袈裟
   ============================================================ */
function drawTangsengBody(ctx, p, t) {
  const q = pose(p);
  const sw = q.atk;
  const swing = sw < 0 ? 0 : Math.sin(Math.min(1, sw) * Math.PI);
  const blink = p.blink > 0;
  const step = q.moving ? Math.sin(q.run) * 0.8 : 0;

  ctx.save();
  ctx.translate(swing * 2.0, -q.bob);
  ctx.rotate(q.lean + swing * 0.10);

  // 腿（僧裤僧鞋）
  const legO = {
    hipSep: 4.3, hipY: 19.4, L1: 9.8, L2: 9.8, w: 5.2,
    up: ['#D9CDB4', '#EDE4D2'], lo: ['#EFE6D6', '#D9CDB4'],
    foot: '#6E5334', footLen: 9.8, footH: 4.6,
  };
  drawLeg(ctx, p, -1, legO);
  drawLeg(ctx, p, 1, legO);

  // 身后的袈裟飘带
  const fl = Math.sin(t * 4.2 + (q.moving ? q.run * 2 : 0)) * 2.2 + (q.moving ? 3 : 1);
  ctx.beginPath();
  ctx.moveTo(-4, -34);
  ctx.quadraticCurveTo(-13, -33 + fl, -20 - swing * 4, -21 + fl * 1.5);
  ctx.quadraticCurveTo(-12, -22 + fl * 0.8, -5, -25);
  ctx.closePath();
  ctx.fillStyle = '#B22C26'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();

  // 白色僧衣下摆
  ctx.beginPath();
  ctx.moveTo(-10.5, -13); ctx.lineTo(10.5, -13);
  ctx.quadraticCurveTo(11.6, -5, 8.6, -4.2 + step * 0.4);
  ctx.quadraticCurveTo(0, -2.4, -8.6, -4.2 + step * 0.4);
  ctx.quadraticCurveTo(-11.6, -5, -10.5, -13);
  ctx.closePath();
  ctx.fillStyle = '#FBF7EC'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.strokeStyle = 'rgba(150,130,100,0.55)'; ctx.lineWidth = 1;
  for (const dx of [-5, 0, 5]) {
    ctx.beginPath(); ctx.moveTo(dx, -9); ctx.lineTo(dx * 1.15, -4.6); ctx.stroke();
  }

  // 袈裟主体（朱红）
  const rg = ctx.createLinearGradient(-11, -42, 11, -6);
  rg.addColorStop(0, '#E8553C'); rg.addColorStop(0.55, '#CB3A2E'); rg.addColorStop(1, '#9C231F');
  ctx.beginPath();
  ctx.moveTo(-10.8, -12);
  ctx.quadraticCurveTo(-13.2, -30, -8.4, -39.6);
  ctx.quadraticCurveTo(0, -43, 8.4, -39.6);
  ctx.quadraticCurveTo(13.2, -30, 10.8, -12);
  ctx.quadraticCurveTo(0, -9.4, -10.8, -12);
  ctx.closePath();
  ctx.fillStyle = rg; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();

  // 田相格金线
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = 'rgba(245,207,112,0.92)'; ctx.lineWidth = 1.5;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath(); ctx.moveTo(-14, -38 + i * 5.6); ctx.lineTo(14, -38 + i * 5.6); ctx.stroke();
  }
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(-10 + i * 5, -44); ctx.lineTo(-10 + i * 5, -8); ctx.stroke();
  }
  const shg = ctx.createLinearGradient(0, -44, 12, -8);
  shg.addColorStop(0, 'rgba(0,0,0,0)'); shg.addColorStop(1, 'rgba(70,10,10,0.30)');
  ctx.fillStyle = shg; ctx.fillRect(-14, -46, 28, 40);
  ctx.restore();

  // 交领（白）
  poly(ctx, [-6.4, -40, 1.4, -28.5, 6.6, -40, 3.4, -41.4, 1.4, -33, -3.2, -41.4], '#FBF7EC', INK, 1.1);

  // 腰带（金色）
  rrect(ctx, -11.4, -24.4, 22.8, 5.2, 2.4, '#F0CB70', INK, 1.2);
  ctx.strokeStyle = 'rgba(255,244,200,0.8)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-10, -22.6); ctx.lineTo(10, -22.6); ctx.stroke();
  ell(ctx, -4.5, -20.6, 2.5, 2.5, 0, GOLD, INK, 1.1);
  const ribbon = Math.sin(t * 3.6) * 1.4;
  ctx.beginPath();
  ctx.moveTo(4.2, -24.4);
  ctx.quadraticCurveTo(6.2 + ribbon, -18, 4.6 + ribbon, -11.5);
  ctx.lineTo(6.6 + ribbon, -11.2);
  ctx.quadraticCurveTo(8.4 + ribbon, -18, 6.4, -24.4);
  ctx.closePath();
  ctx.fillStyle = '#F0CB70'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();

  // 头
  ctx.save();
  ctx.translate(0, -50);
  ell(ctx, -9.2, 2.2, 2.4, 4.4, 0.1, SKIN_D, INK, 1.2);
  ell(ctx, 9.2, 2.2, 2.4, 4.4, -0.1, SKIN_D, INK, 1.2);
  sph(ctx, 0, 0, 9.5, 9.9, '#FFE8CC', SKIN, SKIN_S, INK, 1.5);
  ctx.globalAlpha = 0.32; ell(ctx, -6.4, 3.4, 2.6, 1.7, 0, '#F07C6C', null, 0);
  ell(ctx, 6.4, 3.4, 2.6, 1.7, 0, '#F07C6C', null, 0); ctx.globalAlpha = 1;
  eye(ctx, -4.2, 0.6, 2.0, 0.2, blink);
  eye(ctx, 4.4, 0.6, 2.0, 0.2, blink);
  ctx.strokeStyle = '#4A3A32'; ctx.lineWidth = 1.25; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-7.0, -2.6); ctx.quadraticCurveTo(-4.6, -4.2, -1.8, -2.9); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(7.2, -2.6); ctx.quadraticCurveTo(4.8, -4.2, 2.0, -2.9); ctx.stroke();
  ctx.strokeStyle = 'rgba(160,110,80,0.65)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0.2, 1.4); ctx.lineTo(1.0, 3.6); ctx.quadraticCurveTo(0.1, 4.2, -0.8, 3.6); ctx.stroke();
  smile(ctx, 0, 5.4, 2.6, 1, '#B0573F', 1.3);
  const halo = ctx.createRadialGradient(0, -1, 8, 0, -1, 20);
  halo.addColorStop(0, 'rgba(255,226,140,0.34)'); halo.addColorStop(1, 'rgba(255,226,140,0)');
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(0, -1, 20, 0, TAU); ctx.fill();

  // 毗卢帽（五叶冠）
  ctx.beginPath();
  ctx.moveTo(-10.6, -3.2);
  ctx.quadraticCurveTo(-10.6, -16.5, 0, -19.4);
  ctx.quadraticCurveTo(10.6, -16.5, 10.6, -3.2);
  ctx.quadraticCurveTo(0, -6.4, -10.6, -3.2);
  ctx.closePath();
  const cg = ctx.createLinearGradient(0, -20, 0, -2);
  cg.addColorStop(0, '#D8452F'); cg.addColorStop(1, '#9E241F');
  ctx.fillStyle = cg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 2.0;
  ctx.beginPath(); ctx.moveTo(-10.2, -4.2); ctx.quadraticCurveTo(0, -7.2, 10.2, -4.2); ctx.stroke();
  ctx.fillStyle = GOLD;
  for (const [dx, dy, s] of [[-7, -11, 0.8], [-3.4, -15, 0.95], [0, -17.6, 1.05], [3.4, -15, 0.95], [7, -11, 0.8]]) {
    ctx.beginPath();
    ctx.moveTo(dx, dy - 3.2 * s);
    ctx.quadraticCurveTo(dx + 2.4 * s, dy + 0.6, dx, dy + 2.2 * s);
    ctx.quadraticCurveTo(dx - 2.4 * s, dy + 0.6, dx, dy - 3.2 * s);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(120,80,20,0.7)'; ctx.lineWidth = 0.8; ctx.stroke();
  }
  ell(ctx, 0, -8.6, 2.0, 2.0, 0, '#7ED6E8', INK, 1.0);
  for (const sd of [-1, 1]) {
    const rb = Math.sin(t * 3.4 + sd) * 1.2;
    ctx.beginPath();
    ctx.moveTo(sd * 10, -3);
    ctx.quadraticCurveTo(sd * (12 + rb), 6, sd * (10.5 + rb), 14);
    ctx.quadraticCurveTo(sd * 8.6 + rb * 0.5, 8, sd * 9.0, -2.4);
    ctx.closePath();
    ctx.fillStyle = '#E8C060'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.0; ctx.stroke();
  }
  ctx.restore();

  // ---- 九环锡杖 ----
  const back = -1.95, end = 0.98, rest = 0.30;
  let ang = rest;
  if (sw >= 0) {
    ang = sw < 0.18 ? rest + (sw / 0.18) * (back - rest)
      : back + (end - back) * Math.min(1, (sw - 0.18) / 0.5);
  }
  const hx = 11.4 + swing * 4.2;
  const hy = -30.0 - swing * 1.0;

  arm(ctx, -7.0, -36.5, hx - 6.5 - swing * 2, hy + 3.5, {
    L1: 8, L2: 8, dir: 1, w: 4.2, sleeve: '#CB3A2E', sleeve2: '#A92823', cuff: '#F0CB70', hand: SKIN, hr: 2.9,
  });

  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(ang);
  bone(ctx, 0, 30, 0, -30, 3.4, '#A87C24', 1.5);
  ctx.strokeStyle = 'rgba(255,232,170,0.55)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-0.9, 26); ctx.lineTo(-0.9, -28); ctx.stroke();
  rrect(ctx, -2.8, 24, 5.6, 4.2, 1.4, GOLD_D, INK, 1.0);
  rrect(ctx, -2.8, -16, 5.6, 3.6, 1.4, GOLD_D, INK, 1.0);
  ctx.beginPath();
  ctx.moveTo(-6, -28);
  ctx.quadraticCurveTo(0, -42, 6, -28);
  ctx.quadraticCurveTo(0, -32.6, -6, -28);
  ctx.closePath();
  ctx.fillStyle = GOLD; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  for (const [dx, ph] of [[-7.2, 0], [0, 0.7], [7.2, 1.4]]) {
    const s2 = Math.sin(t * 8.6 + ph) * 0.42 + (swing ? -0.3 * swing : 0);
    ctx.save();
    ctx.translate(dx, -33.4);
    ctx.rotate(s2);
    ctx.beginPath(); ctx.ellipse(0, 5.4, 4.0, 6.0, 0, 0, TAU);
    ctx.strokeStyle = INK; ctx.lineWidth = 3.2; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 5.4, 4.0, 6.0, 0, 0, TAU);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-0.7, 4.0, 2.9, 4.4, 0.2, 0, TAU);
    ctx.strokeStyle = 'rgba(255,252,220,0.85)'; ctx.lineWidth = 0.9; ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  ell(ctx, hx, hy, 3.4, 3.4, 0, SKIN, INK, 1.3);
  ctx.strokeStyle = 'rgba(190,140,100,0.7)'; ctx.lineWidth = 0.9;
  ctx.beginPath(); ctx.arc(hx, hy, 1.5, 0.4, 2.6); ctx.stroke();

  trailArc(ctx, hx, hy, 44, ang, sw, '#FFF3C0');
  ctx.restore();
}

/* ============================================================
   猪八戒 —— 九齿钉耙 · 大肚短衫 · 猪脸
   ============================================================ */
function drawBajieBody(ctx, p, t) {
  const q = pose(p);
  const sw = q.atk;
  const swing = sw < 0 ? 0 : Math.sin(Math.min(1, sw) * Math.PI);
  const blink = p.blink > 0;

  ctx.save();
  ctx.translate(swing * 1.8, -q.bob);
  ctx.rotate(q.lean * 0.8 + swing * 0.09);

  // 腿
  const legO = {
    hipSep: 5.6, hipY: 20.2, L1: 9.6, L2: 9.4, w: 6.4,
    up: ['#3B455A', '#4B566D'], lo: ['#3B455A', '#4B566D'],
    foot: '#2E2620', footLen: 10.6, footH: 5.2,
  };
  drawLeg(ctx, p, -1, legO);
  drawLeg(ctx, p, 1, legO);

  // 大肚皮
  sph(ctx, 0, -22.4, 12.4, 11.6, '#FBD3C6', '#F3B4A6', '#D98E82', INK, 1.5);
  ctx.strokeStyle = 'rgba(190,110,95,0.75)'; ctx.lineWidth = 1.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(1.2, -18.4); ctx.quadraticCurveTo(2.4, -17, 1.4, -15.8); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(-3, -24, 8, 3.3, 4.4); ctx.stroke();

  // 短衫（敞开）
  const jg = ctx.createLinearGradient(-12, -40, 12, -18);
  jg.addColorStop(0, '#566478'); jg.addColorStop(1, '#333C4D');
  ctx.beginPath();
  ctx.moveTo(-11, -14);
  ctx.quadraticCurveTo(-14, -28, -8.4, -37.5);
  ctx.quadraticCurveTo(0, -40.6, 8.4, -37.5);
  ctx.quadraticCurveTo(14, -28, 11, -14);
  ctx.quadraticCurveTo(6.4, -19, 5.0, -30);
  ctx.quadraticCurveTo(0, -25, -5.4, -30);
  ctx.quadraticCurveTo(-7.4, -19, -11, -14);
  ctx.closePath();
  ctx.fillStyle = jg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.strokeStyle = 'rgba(190,205,225,0.75)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(5.6, -36); ctx.quadraticCurveTo(8, -26, 5.0, -16); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-5.8, -36); ctx.quadraticCurveTo(-8, -26, -5.4, -16); ctx.stroke();
  rrect(ctx, -12.2, -43.6, 24.4, 4.6, 2.2, '#7A5A38', INK, 1.2);

  // 耙的角度
  const back = -2.05, end = 0.92, rest = 0.40;
  let ang = rest;
  if (sw >= 0) {
    ang = sw < 0.2 ? rest + (sw / 0.2) * (back - rest)
      : back + (end - back) * Math.min(1, (sw - 0.2) / 0.5);
  }
  const hx = 11.6 + swing * 4.6;
  const hy = -31 + swing * 3.0;

  arm(ctx, -8.6, -37, hx - 5.4 - swing * 2, hy + 6.2, {
    L1: 8.4, L2: 8.0, dir: 1, w: 4.8, sleeve: '#3B455A', hand: SKIN, hr: 3.2,
  });

  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(ang);
  bone(ctx, 0, 30, 0, -26, 3.8, '#8A5F33', 1.5);
  ctx.strokeStyle = 'rgba(255,226,170,0.5)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-1.0, 26); ctx.lineTo(-1.0, -23); ctx.stroke();
  rrect(ctx, -3.0, 23, 6.0, 4.4, 1.4, '#5E4022', INK, 1.0);
  rrect(ctx, -15.4, -30.2, 30.8, 5.4, 2.2, '#C9CED6', INK, 1.3);
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-13.6, -28.6); ctx.lineTo(13.6, -28.6); ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const tx = -13.2 + i * 3.3;
    ctx.beginPath();
    ctx.moveTo(tx - 1.5, -25.4);
    ctx.lineTo(tx - 1.1, -17.4);
    ctx.quadraticCurveTo(tx, -14.6, tx + 1.1, -17.4);
    ctx.lineTo(tx + 1.5, -25.4);
    ctx.closePath();
    ctx.fillStyle = i % 2 ? '#D7DCE4' : '#B9C0CA';
    ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.0; ctx.stroke();
  }
  rrect(ctx, -4.2, -26.6, 8.4, 4.6, 1.8, GOLD, INK, 1.1);
  ctx.restore();

  ell(ctx, hx, hy, 3.4, 3.4, 0, SKIN, INK, 1.3);

  // 头（猪）
  ctx.save();
  ctx.translate(0, -48.4);
  for (const sd of [-1, 1]) {
    const ef = Math.sin(t * 4 + sd + (q.moving ? q.run : 0)) * 0.08;
    ctx.save();
    ctx.translate(sd * 9.6, -7.2);
    ctx.rotate(sd * (0.7 + ef));
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.quadraticCurveTo(sd * 5.4, -4.4, sd * 6.2, 4.6);
    ctx.quadraticCurveTo(sd * 2.0, 5.0, -0.4, 1.6);
    ctx.closePath();
    ctx.fillStyle = '#F0A79A'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sd * 1.2, 0.6);
    ctx.quadraticCurveTo(sd * 3.4, -0.6, sd * 4.0, 3.2);
    ctx.quadraticCurveTo(sd * 2.0, 2.8, sd * 1.2, 0.6);
    ctx.closePath();
    ctx.fillStyle = '#E08B84'; ctx.fill();
    ctx.restore();
  }
  sph(ctx, 0, 0, 10.2, 9.8, '#FCD5CF', '#F6B3A8', '#DB8C82', INK, 1.5);
  ctx.beginPath();
  ctx.moveTo(-5.4, -8.4);
  ctx.quadraticCurveTo(-2, -13.2, 1.6, -9.6);
  ctx.quadraticCurveTo(3.4, -12.6, 5.6, -8.2);
  ctx.quadraticCurveTo(0, -10.2, -5.4, -8.4);
  ctx.closePath();
  ctx.fillStyle = '#4A3B30'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  eye(ctx, -4.4, -1.6, 2.1, 0.3, blink);
  eye(ctx, 4.6, -1.6, 2.1, 0.3, blink);
  ctx.strokeStyle = '#4A3B30'; ctx.lineWidth = 1.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-7.2, -4.6); ctx.lineTo(-2.4, -5.6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(7.4, -4.6); ctx.lineTo(2.6, -5.6); ctx.stroke();
  ell(ctx, 0.6, 3.6, 5.6, 4.0, 0, '#F8AE9F', INK, 1.4);
  ell(ctx, -1.2, 3.8, 1.25, 1.65, 0, '#B4665C', null, 0);
  ell(ctx, 2.6, 3.8, 1.25, 1.65, 0, '#B4665C', null, 0);
  ctx.globalAlpha = 0.3; ell(ctx, -7.4, 2.6, 2.4, 1.6, 0, '#EE7C6C', null, 0);
  ell(ctx, 7.6, 2.6, 2.4, 1.6, 0, '#EE7C6C', null, 0); ctx.globalAlpha = 1;
  ctx.strokeStyle = '#5A4636'; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.moveTo(-2.6, 8.2); ctx.quadraticCurveTo(0.6, 9.6, 3.6, 8.0); ctx.stroke();
  ctx.restore();

  trailArc(ctx, hx, hy, 42, ang, sw, '#FFEFA8', 0.20, 0.92);
  ctx.restore();
}

/* ============================================================
   沙僧 —— 降妖宝杖（月牙铲）· 蓝袍 · 络腮胡 · 念珠
   ============================================================ */
function drawShaBody(ctx, p, t) {
  const q = pose(p);
  const sw = q.atk;
  const swing = sw < 0 ? 0 : Math.sin(Math.min(1, sw) * Math.PI);
  const blink = p.blink > 0;

  ctx.save();
  ctx.translate(swing * 1.8, -q.bob);
  ctx.rotate(q.lean * 0.9 + swing * 0.1);

  const legO = {
    hipSep: 4.6, hipY: 20.0, L1: 10, L2: 10, w: 5.6,
    up: ['#25405C', '#35536F'], lo: ['#25405C', '#35536F'],
    foot: '#6A5A44', footLen: 10.2, footH: 4.8,
  };
  drawLeg(ctx, p, -1, legO);
  drawLeg(ctx, p, 1, legO);

  const bg = ctx.createLinearGradient(-11, -42, 11, -10);
  bg.addColorStop(0, '#4E7BA8'); bg.addColorStop(0.55, '#3A6188'); bg.addColorStop(1, '#26445F');
  ctx.beginPath();
  ctx.moveTo(-10.6, -12);
  ctx.quadraticCurveTo(-13, -30, -8.6, -38.6);
  ctx.quadraticCurveTo(0, -42, 8.6, -38.6);
  ctx.quadraticCurveTo(13, -30, 10.6, -12);
  ctx.quadraticCurveTo(0, -9.2, -10.6, -12);
  ctx.closePath();
  ctx.fillStyle = bg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.strokeStyle = 'rgba(20,40,60,0.42)'; ctx.lineWidth = 1.1;
  for (const dx of [-6, 0.5, 6]) {
    ctx.beginPath(); ctx.moveTo(dx, -22); ctx.quadraticCurveTo(dx * 1.2, -16, dx * 1.4, -10.4); ctx.stroke();
  }
  poly(ctx, [-6.2, -38, 1.2, -27, 6.4, -38, 3.2, -39.4, 1.2, -32.2, -3.0, -39.4], '#DDE6EF', INK, 1.1);

  rrect(ctx, -11.4, -25.2, 22.8, 5.0, 2.2, '#C99A3C', INK, 1.2);
  ctx.beginPath();
  ctx.moveTo(-4.6, -21);
  ctx.quadraticCurveTo(-5.4, -15, -3.2, -10.2);
  ctx.lineTo(1.4, -10.6);
  ctx.quadraticCurveTo(-0.4, -16, 0.4, -21);
  ctx.closePath();
  ctx.fillStyle = '#D7AC4C'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();

  for (let i = 0; i < 11; i++) {
    const a = Math.PI * (0.18 + (i / 10) * 0.64) + Math.sin(t * 2.2) * 0.02;
    const bx = Math.cos(a) * 11.4, by = -38.4 + Math.sin(a) * 13.6;
    ell(ctx, bx, by, 2.1, 2.1, 0, i === 5 ? '#B2453C' : '#EFE7D4', INK, 1.0);
  }

  ctx.save();
  ctx.translate(0, -49.6);
  ell(ctx, 0, -3.6, 9.8, 9.4, 0, '#2A2320', INK, 1.3);
  sph(ctx, 0, 0, 9.2, 9.4, '#FCD8B8', '#F0BE94', '#C68E62', INK, 1.5);
  ctx.beginPath();
  ctx.moveTo(-9, -4.6);
  ctx.quadraticCurveTo(0, -9.4, 9, -4.6);
  ctx.quadraticCurveTo(0, -6.2, -9, -4.6);
  ctx.closePath();
  ctx.fillStyle = '#2A2320'; ctx.fill();
  // 络腮胡
  ctx.beginPath();
  ctx.moveTo(-9.2, 1.0);
  ctx.quadraticCurveTo(-9.6, 8.4, -4.6, 11.6);
  ctx.quadraticCurveTo(0, 13.6, 4.6, 11.6);
  ctx.quadraticCurveTo(9.6, 8.4, 9.2, 1.0);
  ctx.quadraticCurveTo(6.4, 6.2, 0, 6.4);
  ctx.quadraticCurveTo(-6.4, 6.2, -9.2, 1.0);
  ctx.closePath();
  ctx.fillStyle = '#3A2E26'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-5.4, 3.4);
  ctx.quadraticCurveTo(-2.2, 1.6, 0, 3.2);
  ctx.quadraticCurveTo(2.2, 1.6, 5.4, 3.4);
  ctx.quadraticCurveTo(2.2, 4.6, 0, 4.4);
  ctx.quadraticCurveTo(-2.2, 4.6, -5.4, 3.4);
  ctx.closePath();
  ctx.fillStyle = '#3A2E26'; ctx.fill();
  eye(ctx, -4.2, -0.6, 2.1, 0.25, blink);
  eye(ctx, 4.4, -0.6, 2.1, 0.25, blink);
  ctx.strokeStyle = '#2A2320'; ctx.lineWidth = 2.1; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-7.8, -4.2); ctx.lineTo(-2.0, -2.8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8.0, -4.2); ctx.lineTo(2.2, -2.8); ctx.stroke();
  ctx.strokeStyle = 'rgba(160,110,80,0.7)'; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.moveTo(0.4, -0.2); ctx.lineTo(1.4, 2.0); ctx.quadraticCurveTo(0.2, 2.8, -1.0, 2.0); ctx.stroke();
  ctx.strokeStyle = GOLD_D; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, -1.4, 9.4, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(0, -1.4, 9.4, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
  ctx.restore();

  // 降妖宝杖
  const back = -1.95, end = 0.95, rest = 0.34;
  let ang = rest;
  if (sw >= 0) {
    ang = sw < 0.18 ? rest + (sw / 0.18) * (back - rest)
      : back + (end - back) * Math.min(1, (sw - 0.18) / 0.5);
  }
  const hx = 11.4 + swing * 4.4;
  const hy = -30.6 - swing * 1.2;

  arm(ctx, -8.4, -37.4, hx - 5.6 - swing * 2, hy + 7.0, {
    L1: 8.2, L2: 8.2, dir: 1, w: 4.6, sleeve: '#3A6188', sleeve2: '#2A4A6B', cuff: '#C99A3C', hand: SKIN, hr: 3.0,
  });

  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(ang);
  bone(ctx, 0, 32, 0, -28, 3.8, '#8B5E33', 1.5);
  ctx.strokeStyle = 'rgba(255,228,175,0.5)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-1.0, 28); ctx.lineTo(-1.0, -25); ctx.stroke();
  ell(ctx, 0, 33.4, 4.0, 4.0, 0, GOLD_D, INK, 1.2);
  ell(ctx, -1.2, 32.2, 1.6, 1.6, 0, GOLD_L, null, 0);
  ctx.beginPath();
  ctx.moveTo(-8.6, -28.4);
  ctx.quadraticCurveTo(0, -21.2, 8.6, -28.4);
  ctx.quadraticCurveTo(6.0, -39.6, 0, -41.6);
  ctx.quadraticCurveTo(-6.0, -39.6, -8.6, -28.4);
  ctx.closePath();
  const sg = ctx.createLinearGradient(-8, -40, 8, -24);
  sg.addColorStop(0, '#F6E3A4'); sg.addColorStop(1, '#C99A3C');
  ctx.fillStyle = sg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,235,0.85)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-6.4, -29.4); ctx.quadraticCurveTo(0, -23.4, 6.4, -29.4); ctx.stroke();
  ctx.strokeStyle = 'rgba(120,80,20,0.5)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(0, -25); ctx.stroke();
  rrect(ctx, -3.2, -26, 6.4, 4.0, 1.4, GOLD_D, INK, 1.0);
  ctx.restore();

  ell(ctx, hx, hy, 3.3, 3.3, 0, SKIN, INK, 1.3);

  trailArc(ctx, hx, hy, 44, ang, sw, '#FFEFC0');
  ctx.restore();
}

/* ============================================================
   白龙马 —— 马身 + 龙角 / 鬃 / 鳞 / 须（四足奔跑）
   ============================================================ */
function drawDragonBody(ctx, p, t) {
  const q = pose(p);
  const sw = q.atk;
  const swing = sw < 0 ? 0 : Math.sin(Math.min(1, sw) * Math.PI);
  const run = q.run || 0;
  const mov = q.moving;
  // 四拍奔跑相位（前左 / 前右 / 后左 / 后右）
  const ph = mov ? run : t * 1.4;
  const bob = q.air ? 0 : (mov ? Math.abs(Math.sin(ph * 2 + 0.4)) * 1.8 : Math.sin(t * 1.8) * 0.5);
  const pitch = q.air ? -0.18 * (p.vy > 0 ? 1 : -0.6) : (mov ? Math.sin(ph * 2) * 0.035 : 0);

  const leg = (hx, hy, phase, front, dark) => {
    const a = ph + phase;
    let t1, bend;
    if (q.air) { t1 = front ? 0.72 : -0.62; bend = front ? 0.85 : 0.95; }
    else if (mov) { t1 = Math.sin(a) * 0.66; bend = 0.12 + Math.max(0, Math.sin(a - 0.9)) * 0.95; }
    else { t1 = front ? 0.05 : -0.04; bend = 0.10; }
    const L1 = front ? 13.6 : 14.2, L2 = front ? 13.6 : 14.6;
    const dir = front ? 1 : -1;            // 后腿跗关节反向
    const kx = hx + Math.sin(t1) * L1, ky = hy + Math.cos(t1) * L1;
    const t2 = t1 + dir * bend;
    const ax = kx + Math.sin(t2) * L2, ay = ky + Math.cos(t2) * L2;
    const col = dark ? '#C3D6E7' : '#EDF4FB';
    bone(ctx, hx, hy, kx, ky, 5.6, col, 1.4);
    bone(ctx, kx, ky, ax, ay, 4.2, col, 1.4);
    // 蹄
    ctx.save();
    ctx.translate(ax, ay);
    ctx.rotate(t2 * 0.35);
    rrect(ctx, -3.4, -1.6, 8.0, 5.4, 1.8, dark ? '#2B3A4B' : '#3C4E62', INK, 1.1);
    ctx.restore();
    return { ax, ay };
  };

  ctx.save();
  ctx.scale(1.16, 1.12);
  ctx.translate(swing * 2.6, -bob);
  ctx.rotate(pitch + swing * 0.07);

  // ---- 远侧两腿（后腿→前腿，压在最底） ----
  leg(-13.4, -30.0, 2.9, false, true);
  leg(14.6, -30.4, 0.5, true, true);

  // ---- 尾（龙鬃长尾，飘动） ----
  ctx.save();
  ctx.translate(-21.4, -38.0);
  for (let i = 0; i < 5; i++) {
    const s2 = Math.sin(t * 5.0 + i * 0.7) * 2.2 + (mov ? 3.4 : 0);
    ctx.beginPath();
    ctx.moveTo(0, -2 + i * 1.4);
    ctx.quadraticCurveTo(-9 - i * 1.4, -6 + i * 2.6 + s2 * 0.5, -17.6 - i * 1.2, 2 + i * 3.4 + s2);
    ctx.quadraticCurveTo(-9, 1 + i * 2.4 + s2 * 0.7, -0.6, -0.4 + i * 1.8);
    ctx.closePath();
    ctx.fillStyle = i % 2 ? '#7FC4E8' : '#57A0CC'; ctx.fill();
    ctx.strokeStyle = 'rgba(28,48,68,0.6)'; ctx.lineWidth = 1.0; ctx.stroke();
  }
  ctx.restore();

  // ---- 躯干（臀 + 桶身 + 胸） ----
  const bg = ctx.createLinearGradient(0, -47, 0, -20);
  bg.addColorStop(0, '#FDFEFF'); bg.addColorStop(0.45, '#E2EDF8'); bg.addColorStop(1, '#A8C0D8');
  // 臀（大圆）
  ctx.beginPath(); ctx.ellipse(-12.4, -34.0, 10.6, 11.4, 0.06, 0, TAU);
  ctx.fillStyle = bg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 躯干
  ctx.beginPath();
  ctx.moveTo(-13.0, -44.6);
  ctx.quadraticCurveTo(2.0, -46.6, 14.0, -43.8);
  ctx.quadraticCurveTo(21.0, -41.6, 20.6, -32.2);
  ctx.quadraticCurveTo(19.6, -23.2, 8.0, -22.2);
  ctx.quadraticCurveTo(-3.0, -21.0, -12.0, -23.4);
  ctx.closePath();
  ctx.fillStyle = bg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 胸肌（前胸凸起）
  ctx.beginPath(); ctx.ellipse(16.4, -32.6, 6.4, 8.4, -0.2, 0, TAU);
  ctx.fillStyle = '#F2F8FE'; ctx.fill(); ctx.strokeStyle = 'rgba(58,33,16,0.55)'; ctx.lineWidth = 1.2; ctx.stroke();
  // 鳞纹（臀 + 腹）
  ctx.strokeStyle = 'rgba(104,152,194,0.5)'; ctx.lineWidth = 1.0;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 7; c++) {
      const cx = -19 + c * 5.6 + (r % 2) * 2.8;
      const cy = -41.0 + r * 4.0;
      if (cy < -24.4 + Math.abs(cx - 2) * 0.18) { ctx.beginPath(); ctx.arc(cx, cy, 3.2, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke(); }
    }
  }

  // ---- 鞍（红金，带铃） ----
  ctx.beginPath();
  ctx.moveTo(-8.4, -44.6);
  ctx.quadraticCurveTo(1.6, -47.6, 7.8, -43.2);
  ctx.quadraticCurveTo(7.0, -32.0, 1.2, -29.6);
  ctx.quadraticCurveTo(-5.4, -32.0, -8.4, -44.6);
  ctx.closePath();
  const sg = ctx.createLinearGradient(-8, -46, 8, -30);
  sg.addColorStop(0, '#D8452F'); sg.addColorStop(1, '#A6231F');
  ctx.fillStyle = sg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 1.7;
  ctx.beginPath(); ctx.moveTo(-7.0, -42.0); ctx.quadraticCurveTo(0.8, -38.2, 6.8, -42.2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-4.4, -33.2); ctx.quadraticCurveTo(1.4, -31.6, 5.2, -33.8); ctx.stroke();
  ell(ctx, 0.6, -35.6, 2.4, 2.4, 0, GOLD, INK, 1.0);

  // ---- 近侧两腿 ----
  leg(-11.6, -29.4, 2.1, false, false);
  leg(16.4, -30.0, -0.4, true, false);
  // 臀肌 / 肩肌（盖住腿根）
  ell(ctx, -12.4, -35.2, 5.0, 5.2, 0, '#E7F0F9', 'rgba(58,33,16,0.45)', 1.0);
  ell(ctx, 16.0, -35.4, 4.4, 4.8, -0.2, '#F4F9FE', 'rgba(58,33,16,0.45)', 1.0);

  // ---- 颈（弓形） ----
  ctx.beginPath();
  ctx.moveTo(9.0, -44.2);
  ctx.quadraticCurveTo(13.0, -52.4, 19.4, -57.6);
  ctx.quadraticCurveTo(26.2, -61.6, 28.4, -55.4);
  ctx.quadraticCurveTo(28.6, -49.6, 23.8, -47.0);
  ctx.quadraticCurveTo(21.6, -42.0, 20.4, -36.4);
  ctx.closePath();
  const ng = ctx.createLinearGradient(8, -60, 26, -36);
  ng.addColorStop(0, '#FDFEFF'); ng.addColorStop(1, '#C0D4E8');
  ctx.fillStyle = ng; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 颈鳞
  ctx.strokeStyle = 'rgba(104,152,194,0.5)'; ctx.lineWidth = 1.0;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(13.6 + i * 2.2, -47.4 - i * 2.2, 3.0, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  }
  // 鬃毛（蓝，随风飘）
  for (let i = 0; i < 8; i++) {
    const bx = 10.2 + i * 2.2, by = -45.6 - i * 1.85;
    const ks = Math.sin(t * 6.0 + i * 0.65) * 1.6 + (mov ? 2.8 : 0) + swing * 2.0;
    ctx.beginPath();
    ctx.moveTo(bx + 0.8, by);
    ctx.quadraticCurveTo(bx - 2.6 - ks, by - 2.4, bx - 6.4 - ks, by + 2.4);
    ctx.quadraticCurveTo(bx - 2.2, by + 1.6, bx - 0.2, by + 1.2);
    ctx.closePath();
    ctx.fillStyle = i % 2 ? '#8ACBE9' : '#5BA2CF'; ctx.fill();
    ctx.strokeStyle = 'rgba(28,48,68,0.55)'; ctx.lineWidth = 0.9; ctx.stroke();
  }

  // ---- 头（龙马） ----
  ctx.save();
  ctx.translate(26.4, -55.4);
  ctx.rotate(-0.16 - swing * 0.26);
  // 下颌
  ctx.beginPath();
  ctx.moveTo(-4.0, 3.6);
  ctx.quadraticCurveTo(2.0, 8.6, 8.6, 6.6);
  ctx.quadraticCurveTo(12.4, 5.4, 12.2, 3.0);
  ctx.quadraticCurveTo(6.0, 2.2, -2.6, 1.4);
  ctx.closePath();
  ctx.fillStyle = '#CBDCEC'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  // 头骨 + 长吻
  ctx.beginPath();
  ctx.moveTo(-7.6, -5.0);
  ctx.quadraticCurveTo(-8.6, 1.4, -4.6, 4.6);
  ctx.quadraticCurveTo(2.0, 6.6, 8.4, 5.4);
  ctx.quadraticCurveTo(13.4, 4.2, 13.6, 1.6);
  ctx.quadraticCurveTo(11.0, -2.0, 4.2, -3.2);
  ctx.quadraticCurveTo(-1.4, -5.6, -7.6, -5.0);
  ctx.closePath();
  const hg = ctx.createLinearGradient(-8, -6, 12, 6);
  hg.addColorStop(0, '#FDFEFF'); hg.addColorStop(1, '#C4D7EA');
  ctx.fillStyle = hg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.45; ctx.stroke();
  // 鼻孔 + 嘴线
  ell(ctx, 10.4, 1.0, 1.5, 1.1, 0.3, '#6F8199', null, 0);
  ctx.strokeStyle = 'rgba(52,66,86,0.75)'; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.moveTo(11.6, 3.4); ctx.quadraticCurveTo(5.0, 5.0, 0.2, 4.0); ctx.stroke();
  // 眼（竖瞳）
  ell(ctx, 1.6, -0.8, 2.6, 2.4, 0, '#FFFFFF', 'rgba(40,30,20,0.6)', 0.9);
  if (p.blink > 0) {
    ctx.strokeStyle = '#2A1C16'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-0.6, -0.8); ctx.lineTo(3.8, -0.8); ctx.stroke();
  } else {
    ell(ctx, 1.8, -0.8, 1.3, 1.9, 0, '#1F2E44', null, 0);
    ell(ctx, 1.1, -1.6, 0.55, 0.55, 0, 'rgba(255,255,255,0.95)', null, 0);
  }
  // 耳（尖，后掠）
  ctx.beginPath();
  ctx.moveTo(-3.6, -5.2);
  ctx.quadraticCurveTo(-7.6, -11.2, -1.6, -8.0);
  ctx.quadraticCurveTo(-0.4, -6.4, -0.8, -4.8);
  ctx.closePath();
  ctx.fillStyle = '#E4EEF8'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  // 龙角（金，分叉）
  ctx.save();
  ctx.translate(0.8, -6.0);
  ctx.rotate(0.30 + Math.sin(t * 2.2) * 0.05);
  ctx.scale(1.35, 1.35);
  ctx.beginPath();
  ctx.moveTo(-2.4, 0.8);
  ctx.quadraticCurveTo(-1.6, -8.0, 5.2, -14.2);
  ctx.quadraticCurveTo(3.0, -6.4, 3.4, -0.4);
  ctx.closePath();
  ctx.fillStyle = GOLD; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0.8, -5.4);
  ctx.quadraticCurveTo(5.4, -8.0, 8.6, -11.6);
  ctx.quadraticCurveTo(5.2, -6.0, 2.2, -2.0);
  ctx.closePath();
  ctx.fillStyle = GOLD; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.0; ctx.stroke();
  ctx.restore();
  // 额顶鬃毛（额毛）
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-3.4 + i * 1.6, -5.6);
    ctx.quadraticCurveTo(-5.6 + i * 1.8 + Math.sin(t * 5 + i) * 1.0, -8.6, -6.6 + i * 2.0, -5.2);
    ctx.quadraticCurveTo(-4.6 + i * 1.6, -6.0, -3.4 + i * 1.6, -5.6);
    ctx.closePath();
    ctx.fillStyle = i % 2 ? '#8ACBE9' : '#5BA2CF'; ctx.fill();
    ctx.strokeStyle = 'rgba(28,48,68,0.55)'; ctx.lineWidth = 0.8; ctx.stroke();
  }
  // 龙须（两根飘须）
  ctx.lineCap = 'round';
  for (let i = 0; i < 2; i++) {
    const w2 = Math.sin(t * 4.4 + i * 1.2) * 2.2;
    const y0 = 1.0 + i * 1.6;
    ctx.beginPath();
    ctx.moveTo(10.6, y0);
    ctx.quadraticCurveTo(18.0, -4.0 + i * 2.4 + w2, 26.4, 1.2 + i * 3.0 + w2 * 1.7);
    ctx.strokeStyle = INK; ctx.lineWidth = 4.4; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(10.6, y0);
    ctx.quadraticCurveTo(18.0, -4.0 + i * 2.4 + w2, 26.4, 1.2 + i * 3.0 + w2 * 1.7);
    ctx.strokeStyle = i ? '#CDEEFF' : '#F2FCFF'; ctx.lineWidth = 2.8; ctx.stroke();
  }
  ctx.restore();

  // 缰绳
  ctx.strokeStyle = '#7A5A38'; ctx.lineWidth = 1.5; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(5.6, -43.2);
  ctx.quadraticCurveTo(16.4, -46.6, 23.6, -50.6);
  ctx.stroke();

  // 蹄下云雾（奔跑/腾空时的龙马气象）
  if (mov || q.air) {
    ctx.save();
    ctx.globalAlpha = 0.55;
    for (let i = 0; i < 4; i++) {
      const px = -20 + i * 12 + ((t * 26 + i * 17) % 12) - 6;
      const py = -1.2 - (i % 2) * 2.2;
      ctx.beginPath(); ctx.ellipse(px, py, 7.0 - i * 0.6, 2.6, 0, 0, TAU);
      ctx.fillStyle = 'rgba(190,232,252,0.85)'; ctx.fill();
    }
    ctx.restore();
  }

  // 攻击：龙息
  if (sw >= 0.14 && sw < 0.94) {
    const k = (sw - 0.14) / 0.8;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = (1 - k) * 0.92;
    const gx = 38 + k * 20, gy = -55;
    const gg = ctx.createRadialGradient(gx, gy, 1, gx, gy, 22);
    gg.addColorStop(0, 'rgba(240,253,255,0.98)'); gg.addColorStop(0.45, 'rgba(130,215,255,0.72)'); gg.addColorStop(1, 'rgba(80,180,255,0)');
    ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(gx, gy, 22, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(190,242,255,0.85)'; ctx.lineWidth = 3.6 - k * 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(28, -55, 26, -0.5 + k * 0.5, 0.35 + k * 0.5); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

/* ============================================================
   观音 —— 白衣 · 飘带 · 净瓶柳枝 · 莲座
   ============================================================ */
function drawGuanyinBody(ctx, p, t) {
  const q = pose(p);
  const sw = q.atk;
  const swing = sw < 0 ? 0 : Math.sin(Math.min(1, sw) * Math.PI);
  const blink = p.blink > 0;
  const flowing = q.moving || q.air ? 1.8 : 0;

  ctx.save();
  ctx.translate(swing * 1.6, -q.bob * 0.7);
  ctx.rotate(q.lean * 0.5 + swing * 0.06);

  const halo = ctx.createRadialGradient(0, -50, 10, 0, -50, 30);
  halo.addColorStop(0, 'rgba(255,240,190,0.55)'); halo.addColorStop(0.6, 'rgba(255,236,170,0.18)'); halo.addColorStop(1, 'rgba(255,236,170,0)');
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(0, -50, 30, 0, TAU); ctx.fill();

  // 漂带
  for (const sd of [-1, 1]) {
    const w1 = Math.sin(t * 3.0 + sd * 1.4) * 3.2;
    ctx.beginPath();
    ctx.moveTo(sd * 6, -30);
    ctx.quadraticCurveTo(sd * (16 + flowing * 4), -34 + w1, sd * (22 + flowing * 5), -12 + w1 * 1.6);
    ctx.quadraticCurveTo(sd * (18 + flowing * 3), -22 + w1, sd * 8, -26);
    ctx.closePath();
    ctx.fillStyle = sd > 0 ? '#9BD3F0' : '#7FC0E4';
    ctx.globalAlpha = 0.95; ctx.fill(); ctx.globalAlpha = 1;
    ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  }

  // 鞋
  if (q.onGround !== false) {
    rrect(ctx, -7.4, -4.4, 6.4, 4.0, 1.8, '#D7C3A6', INK, 1.1);
    rrect(ctx, 1.2, -4.4, 6.4, 4.0, 1.8, '#D7C3A6', INK, 1.1);
  }

  // 长裙
  const sg = ctx.createLinearGradient(-12, -40, 12, -4);
  sg.addColorStop(0, '#FFFFFF'); sg.addColorStop(0.6, '#F1F6FB'); sg.addColorStop(1, '#CBDDEB');
  ctx.beginPath();
  ctx.moveTo(-8.6, -30);
  ctx.quadraticCurveTo(-13.0, -18, -11.6, -4.6);
  ctx.quadraticCurveTo(-4, -2.4 + Math.sin(t * 3) * 0.4, 1.0, -4.2);
  ctx.quadraticCurveTo(6.4, -2.6, 11.8, -5.0);
  ctx.quadraticCurveTo(13.4, -18, 8.6, -30);
  ctx.closePath();
  ctx.fillStyle = sg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.45; ctx.stroke();
  ctx.strokeStyle = 'rgba(120,150,180,0.45)'; ctx.lineWidth = 1.1;
  for (const dx of [-6, -1.6, 3.4, 7]) {
    ctx.beginPath(); ctx.moveTo(dx * 0.7, -26); ctx.quadraticCurveTo(dx * 1.05, -16, dx * 1.25, -5.4); ctx.stroke();
  }

  // 上衣
  const tg = ctx.createLinearGradient(0, -44, 0, -26);
  tg.addColorStop(0, '#FFFFFF'); tg.addColorStop(1, '#E2ECF5');
  ctx.beginPath();
  ctx.moveTo(-8.4, -29);
  ctx.quadraticCurveTo(-11, -38, -4.6, -42.2);
  ctx.quadraticCurveTo(0, -44.4, 4.6, -42.2);
  ctx.quadraticCurveTo(11, -38, 8.4, -29);
  ctx.quadraticCurveTo(0, -26.4, -8.4, -29);
  ctx.closePath();
  ctx.fillStyle = tg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.45; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-4.2, -42.2);
  ctx.quadraticCurveTo(0, -36.6, 4.2, -42.2);
  ctx.quadraticCurveTo(0, -43.4, -4.2, -42.2);
  ctx.closePath();
  ctx.fillStyle = '#7FBFE4'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.0; ctx.stroke();
  rrect(ctx, -9.2, -30.4, 18.4, 4.2, 2.0, GOLD, INK, 1.1);
  const bow = Math.sin(t * 3.4) * 1.4;
  ctx.beginPath();
  ctx.moveTo(-1.6, -27);
  ctx.quadraticCurveTo(-3.2 + bow, -18, -2.0 + bow, -9.6);
  ctx.lineTo(1.2 + bow, -10.0);
  ctx.quadraticCurveTo(1.2 + bow, -18, 1.6, -27);
  ctx.closePath();
  ctx.fillStyle = '#86C7E8'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.0; ctx.stroke();

  const hx = 11.4 + swing * 3.6;
  const hy = -36.4 - swing * 0.6;
  // 左臂
  arm(ctx, -6.8, -39.4, -8.6 - swing * 0.6, -26.6, {
    L1: 8.4, L2: 8.4, dir: 1, w: 4.6, sleeve: '#FDFEFF', sleeve2: '#EAF2F9', cuff: '#86C7E8', hand: SKIN, hr: 3.0,
  });

  // 净瓶 + 柳枝
  ctx.save();
  ctx.translate(-9.2 - swing * 0.6, -30.4);
  ctx.rotate(Math.sin(t * 2.6) * 0.03);
  ctx.beginPath();
  ctx.moveTo(-2.6, 0);
  ctx.quadraticCurveTo(-5.4, -3.0, -4.0, -7.4);
  ctx.quadraticCurveTo(-2.0, -9.8, -2.2, -12.4);
  ctx.lineTo(2.2, -12.4);
  ctx.quadraticCurveTo(2.0, -9.8, 4.0, -7.4);
  ctx.quadraticCurveTo(5.4, -3.0, 2.6, 0);
  ctx.closePath();
  const bg2 = ctx.createLinearGradient(-4, -12, 4, 0);
  bg2.addColorStop(0, '#F4FFFB'); bg2.addColorStop(1, '#A9D8CE');
  ctx.fillStyle = bg2; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  rrect(ctx, -2.6, -14.4, 5.2, 2.6, 1.2, GOLD, INK, 1.0);
  // 瓶口垂下一小串甘露光
  ctx.globalAlpha = 0.65;
  for (let i = 0; i < 3; i++) ell(ctx, 0, -17.4 - i * 2.4 - ((t * 8) % 3), 1.2, 1.6, 0, 'rgba(190,240,255,0.9)', null, 0);
  ctx.globalAlpha = 1;
  ctx.restore();

  // 右臂（举杨柳枝）
  arm(ctx, 6.6, -39.4, hx, hy, {
    L1: 8.4, L2: 8.4, dir: -1, w: 4.6, sleeve: '#FFFFFF', sleeve2: '#E6EFF8', cuff: '#86C7E8', hand: SKIN, hr: 3.0,
  });
  // 杨柳枝（右手持，向前上方，随挥击摆动）
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(-0.55 + swing * 0.9 + Math.sin(t * 2.6) * 0.06);
  ctx.strokeStyle = '#3F8A4B'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 2); ctx.quadraticCurveTo(1.0, -8, 2.6, -16.6); ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const ly = -4.6 - i * 2.5, lx = 0.6 + i * 0.35;
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(-0.62 - i * 0.1 + Math.sin(t * 3.4 + i) * 0.12);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(3.2, -1.8, 5.6, 0.4); ctx.quadraticCurveTo(2.8, 1.8, 0, 0); ctx.closePath();
    ctx.fillStyle = i % 2 ? '#79C77D' : '#5BAB67'; ctx.fill(); ctx.strokeStyle = 'rgba(20,60,30,0.6)'; ctx.lineWidth = 0.8; ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // 头
  ctx.save();
  ctx.translate(0, -50.6);
  ell(ctx, 0, -2.6, 9.6, 9.4, 0, '#2E2A30', INK, 1.3);
  ell(ctx, 0, -11.6, 4.4, 3.6, 0, '#2E2A30', INK, 1.2);
  sph(ctx, 0, 0.6, 8.6, 8.8, '#FFF3E6', '#FDE6D2', '#DDB596', INK, 1.5);
  ctx.beginPath();
  ctx.moveTo(-9.4, -3.4);
  ctx.quadraticCurveTo(-9.8, -13.4, 0, -15.4);
  ctx.quadraticCurveTo(9.8, -13.4, 9.4, -3.4);
  ctx.quadraticCurveTo(5.0, -8.6, 0, -8.0);
  ctx.quadraticCurveTo(-5.0, -8.6, -9.4, -3.4);
  ctx.closePath();
  ctx.fillStyle = '#FDFDFB'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(0, -4.4, 8.6, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke();
  ell(ctx, 0, -13.4, 2.2, 2.2, 0, GOLD, INK, 1.0);
  ell(ctx, 0, -13.4, 1.0, 1.0, 0, '#C8362E', null, 0);
  ell(ctx, -8.6, 3.4, 1.5, 2.4, 0.1, GOLD, INK, 0.9);
  ell(ctx, 8.6, 3.4, 1.5, 2.4, -0.1, GOLD, INK, 0.9);
  ctx.strokeStyle = '#3A3038'; ctx.lineWidth = 1.1; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-6.6, -2.2); ctx.quadraticCurveTo(-4.0, -3.6, -1.8, -2.6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6.8, -2.2); ctx.quadraticCurveTo(4.2, -3.6, 2.0, -2.6); ctx.stroke();
  ctx.strokeStyle = '#2E2630'; ctx.lineWidth = 1.5;
  if (blink) {
    ctx.beginPath(); ctx.moveTo(-6.0, 0.8); ctx.lineTo(-2.2, 0.8); ctx.moveTo(2.2, 0.8); ctx.lineTo(6.0, 0.8); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(-6.0, 0.4); ctx.quadraticCurveTo(-4.2, 2.6, -2.2, 0.4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(2.2, 0.4); ctx.quadraticCurveTo(4.2, 2.6, 6.0, 0.4); ctx.stroke();
  }
  ell(ctx, 0, -4.4, 1.25, 1.5, 0, '#D24A4A', null, 0);
  ctx.strokeStyle = 'rgba(170,120,95,0.6)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0.2, 1.6); ctx.lineTo(0.8, 3.2); ctx.stroke();
  smile(ctx, 0, 5.4, 2.2, 0.9, '#C0604E', 1.2);
  ctx.globalAlpha = 0.22; ell(ctx, -6.0, 3.4, 2.4, 1.5, 0, '#F0838A', null, 0);
  ell(ctx, 6.0, 3.4, 2.4, 1.5, 0, '#F0838A', null, 0); ctx.globalAlpha = 1;
  ctx.restore();

  ell(ctx, hx, hy, 3.0, 3.0, 0, SKIN, INK, 1.25);

  // 莲座（更宽更平，带金环）
  if (q.onGround) {
    ctx.save();
    ctx.translate(0, 1.0);
    const breathe = Math.sin(t * 2.0) * 0.5;
    for (let i = 0; i < 7; i++) {
      const u = (i - 3) / 3;                 // -1..1
      const px = u * 15.0;
      const curl = -Math.abs(u) * 2.6 + breathe;
      ctx.save();
      ctx.translate(px, -0.6);
      ctx.rotate(u * 0.5);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(3.6, -4.6 + curl, 6.4 - Math.abs(u) * 2.0, -0.4);
      ctx.quadraticCurveTo(3.0, 1.8, 0, 0);
      ctx.closePath();
      ctx.fillStyle = i % 2 ? '#FBC1CE' : '#F29BB0';
      ctx.fill(); ctx.strokeStyle = 'rgba(196,86,116,0.75)'; ctx.lineWidth = 1.0; ctx.stroke();
      ctx.restore();
    }
    // 金座环
    ctx.strokeStyle = GOLD_D; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-13.0, -0.6); ctx.quadraticCurveTo(0, 1.8, 13.0, -0.6); ctx.stroke();
    ctx.strokeStyle = GOLD; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-12.6, -0.8); ctx.quadraticCurveTo(0, 1.5, 12.6, -0.8); ctx.stroke();
    ctx.restore();
  }

  // 攻击：杨柳甘露光点
  if (sw >= 0.16 && sw < 0.9) {
    const k = (sw - 0.16) / 0.74;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = (1 - k) * 0.9;
    for (let i = 0; i < 7; i++) {
      const px = 16 + i * 5.0 + k * 8, py = -34 - Math.sin(i * 1.3) * 12 + k * 6;
      ctx.beginPath(); ctx.arc(px, py, 2.4 - i * 0.18, 0, TAU);
      ctx.fillStyle = 'rgba(190,240,255,0.95)'; ctx.fill();
    }
    ctx.strokeStyle = 'rgba(150,225,255,0.8)'; ctx.lineWidth = 3.0 - k * 1.8;
    ctx.beginPath(); ctx.arc(10, -34, 30, -0.9 + k * 0.7, 0.1 + k * 0.7); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

/* ============================================================
   唐王 —— 冕旒 · 明黄袍 · 金甲 · 长剑 · 红披风
   ============================================================ */
function drawTaizongBody(ctx, p, t) {
  const q = pose(p);
  const sw = q.atk;
  const swing = sw < 0 ? 0 : Math.sin(Math.min(1, sw) * Math.PI);
  const blink = p.blink > 0;

  ctx.save();
  ctx.translate(swing * 2.0, -q.bob);
  ctx.rotate(q.lean + swing * 0.08);

  // 披风
  const capFl = Math.sin(t * 4.0 + (q.moving ? q.run * 2 : 0)) * 2.6 + (q.moving ? 3.4 : 0);
  ctx.beginPath();
  ctx.moveTo(-8, -41);
  ctx.quadraticCurveTo(-18, -30, -22 - swing * 4, -8 + capFl * 0.6);
  ctx.quadraticCurveTo(-14, -13 + capFl, -7.6, -12);
  ctx.closePath();
  const cg2 = ctx.createLinearGradient(-20, -38, -4, -8);
  cg2.addColorStop(0, '#B52B2B'); cg2.addColorStop(1, '#7E1C1F');
  ctx.fillStyle = cg2; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();

  // 腿
  const legO = {
    hipSep: 4.4, hipY: 19.6, L1: 9.8, L2: 9.8, w: 5.6,
    up: ['#9AA3AF', '#C5CCD6'], lo: ['#8E97A4', '#B6BEC9'],
    foot: '#2A2230', footLen: 11.0, footH: 5.2,
  };
  drawLeg(ctx, p, -1, legO);
  drawLeg(ctx, p, 1, legO);
  for (const sd of [-1, 1]) {
    const g = legGeom(p, sd, legO);
    ell(ctx, g.kx, g.ky, 3.2, 3.0, 0, GOLD, INK, 1.1);
  }

  // 甲裙
  const pg = ctx.createLinearGradient(-11, -34, 11, -6);
  pg.addColorStop(0, '#F6CD55'); pg.addColorStop(0.5, '#E2AE2E'); pg.addColorStop(1, '#B5851F');
  ctx.beginPath();
  ctx.moveTo(-10.6, -12);
  ctx.quadraticCurveTo(-12.6, -24, -9.6, -34);
  ctx.lineTo(9.6, -34);
  ctx.quadraticCurveTo(12.6, -24, 10.6, -12);
  ctx.quadraticCurveTo(0, -9.0, -10.6, -12);
  ctx.closePath();
  ctx.fillStyle = pg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.strokeStyle = 'rgba(140,95,20,0.5)'; ctx.lineWidth = 1.1;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(-10.6, -15.6 - i * 4.4); ctx.lineTo(10.6, -15.6 - i * 4.4); ctx.stroke();
  }
  // 袍摆云龙纹（金线）
  ctx.save();
  ctx.strokeStyle = 'rgba(255,240,180,0.85)'; ctx.lineWidth = 1.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-8.0, -20.4); ctx.quadraticCurveTo(-5.0, -25.6, -1.6, -22.4); ctx.quadraticCurveTo(1.4, -19.6, 4.8, -23.8); ctx.stroke();
  for (const dx of [-6.0, -1.0, 4.0]) { ctx.beginPath(); ctx.arc(dx, -18.2, 1.3, 0.2, 2.9); ctx.stroke(); }
  ctx.restore();
  rrect(ctx, -11.6, -35.6, 23.2, 5.6, 2.4, '#2E5285', INK, 1.2);
  ell(ctx, 0.4, -32.8, 3.4, 3.4, 0, GOLD, INK, 1.1);
  ell(ctx, -0.6, -33.8, 1.2, 1.2, 0, GOLD_L, null, 0);

  // 胸甲
  const ag = ctx.createLinearGradient(-10, -48, 10, -30);
  ag.addColorStop(0, '#FFE28A'); ag.addColorStop(0.5, '#E9BE4E'); ag.addColorStop(1, '#B98E25');
  ctx.beginPath();
  ctx.moveTo(-10.4, -35.2);
  ctx.quadraticCurveTo(-11.6, -42, -6.4, -45.4);
  ctx.quadraticCurveTo(0, -47.6, 6.4, -45.4);
  ctx.quadraticCurveTo(11.6, -42, 10.4, -35.2);
  ctx.quadraticCurveTo(0, -33.0, -10.4, -35.2);
  ctx.closePath();
  ctx.fillStyle = ag; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  ell(ctx, -0.4, -40.6, 3.6, 3.6, 0, '#93C6E0', INK, 1.2);
  ell(ctx, -1.4, -41.8, 1.4, 1.4, 0, 'rgba(255,255,255,0.85)', null, 0);
  for (const sd of [-1, 1]) {
    ell(ctx, sd * 9.2, -43.4, 4.2, 3.6, sd * 0.3, GOLD, INK, 1.2);
  }

  // 头
  ctx.save();
  ctx.translate(0, -51.4);
  sph(ctx, 0, 0, 9.0, 9.4, '#FBE2C4', '#EFC198', '#C68E62', INK, 1.5);
  ctx.beginPath();
  ctx.moveTo(-9.4, -2.4);
  ctx.quadraticCurveTo(-9.8, -13.0, 0, -13.4);
  ctx.quadraticCurveTo(9.8, -13.0, 9.4, -2.4);
  ctx.quadraticCurveTo(6.0, -8.4, 0, -8.6);
  ctx.quadraticCurveTo(-6.0, -8.4, -9.4, -2.4);
  ctx.closePath();
  ctx.fillStyle = '#2B2320'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-5.6, 5.4);
  ctx.quadraticCurveTo(-4.4, 9.4, 0, 10.2);
  ctx.quadraticCurveTo(4.4, 9.4, 5.6, 5.4);
  ctx.quadraticCurveTo(0, 7.4, -5.6, 5.4);
  ctx.closePath();
  ctx.fillStyle = '#2B2320'; ctx.fill();
  eye(ctx, -4.0, 0.2, 2.0, 0.3, blink);
  eye(ctx, 4.2, 0.2, 2.0, 0.3, blink);
  ctx.strokeStyle = '#2B2320'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-7.4, -3.0); ctx.lineTo(-1.8, -4.2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(7.6, -3.0); ctx.lineTo(2.0, -4.2); ctx.stroke();
  ctx.strokeStyle = 'rgba(160,110,80,0.65)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0.4, 1.2); ctx.lineTo(1.2, 3.4); ctx.quadraticCurveTo(0.2, 4.0, -0.8, 3.4); ctx.stroke();
  ctx.strokeStyle = '#A05A46'; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(-2.4, 6.6); ctx.quadraticCurveTo(0, 7.6, 2.4, 6.6); ctx.stroke();
  // 冕冠
  ctx.save();
  ctx.translate(0, -12.0);
  const hg2 = ctx.createLinearGradient(0, -8, 0, 4);
  hg2.addColorStop(0, '#3A3340'); hg2.addColorStop(1, '#1F1A24');
  rrect(ctx, -7.4, -7.0, 14.8, 10.4, 2.2, hg2, INK, 1.3);
  rrect(ctx, -7.8, -1.6, 15.6, 2.6, 1.2, GOLD, INK, 1.0);
  rrect(ctx, -13.6, -10.4, 27.2, 4.2, 1.6, '#2A2431', INK, 1.3);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-13.0, -8.2); ctx.lineTo(13.0, -8.2); ctx.stroke();
  for (const sd of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const bx = sd * (4.4 + i * 3.0);
      const sw2 = Math.sin(t * 4.4 + i + sd) * 0.9 + swing * 1.4;
      ctx.strokeStyle = 'rgba(220,220,230,0.7)'; ctx.lineWidth = 0.7;
      ctx.beginPath(); ctx.moveTo(bx, -6.4); ctx.lineTo(bx + sw2, 1.4); ctx.stroke();
      for (let j = 0; j < 3; j++) {
        const py = -5.0 + j * 2.6;
        ell(ctx, bx + sw2 * ((j + 1) / 3), py, 1.15, 1.15, 0, j % 2 ? '#E8EEF6' : '#9EC4E6', null, 0);
        ell(ctx, bx + sw2 * ((j + 1) / 3), py, 1.15, 1.15, 0, null, 'rgba(40,50,70,0.55)', 0.5);
      }
    }
  }
  ctx.restore();
  ctx.restore();

  // 长剑
  const back = -1.95, end = 0.92, rest = 0.24;
  let ang = rest;
  if (sw >= 0) {
    ang = sw < 0.18 ? rest + (sw / 0.18) * (back - rest)
      : back + (end - back) * Math.min(1, (sw - 0.18) / 0.5);
  }
  const hx = 11.8 + swing * 4.2;
  const hy = -33.0 - swing * 0.8;

  arm(ctx, -8.0, -40.4, hx - 6.6 - swing * 2, hy + 6.6, {
    L1: 8.2, L2: 8.2, dir: 1, w: 4.4, sleeve: '#E9BE4E', sleeve2: '#C79E2E', cuff: GOLD, hand: SKIN, hr: 2.9,
  });

  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(ang);
  bone(ctx, 0, 6, 0, -4, 3.4, '#5A3A24', 1.3);
  ell(ctx, 0, 7.4, 2.4, 2.4, 0, GOLD_D, INK, 1.0);
  rrect(ctx, -6.4, -7.6, 12.8, 3.6, 1.6, GOLD, INK, 1.1);
  const blg = ctx.createLinearGradient(-3, -8, 3, -8);
  blg.addColorStop(0, '#FFFFFF'); blg.addColorStop(0.5, '#DCE4EE'); blg.addColorStop(1, '#A6B3C4');
  ctx.beginPath();
  ctx.moveTo(-3.4, -7.6);
  ctx.lineTo(3.4, -7.6);
  ctx.lineTo(2.6, -34.0);
  ctx.lineTo(0, -38.6);
  ctx.lineTo(-2.6, -34.0);
  ctx.closePath();
  ctx.fillStyle = blg; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 0.9;
  ctx.beginPath(); ctx.moveTo(0, -9.4); ctx.lineTo(0, -35.4); ctx.stroke();
  ctx.restore();

  ell(ctx, hx, hy, 3.2, 3.2, 0, SKIN, INK, 1.3);

  trailArc(ctx, hx, hy, 40, ang, sw, '#FFF6D2');
  ctx.restore();
}

/* ============================================================
   分派
   ============================================================ */
export function drawHeroBody(ctx, p, t) {
  const body = (p.hero && p.hero.body) || 'wukong';
  switch (body) {
    case 'tangseng': return drawTangsengBody(ctx, p, t);
    case 'bajie': return drawBajieBody(ctx, p, t);
    case 'sha': return drawShaBody(ctx, p, t);
    case 'dragon': return drawDragonBody(ctx, p, t);
    case 'guanyin': return drawGuanyinBody(ctx, p, t);
    case 'taizong': return drawTaizongBody(ctx, p, t);
    default: return drawMonkeyBody(ctx, p, t);
  }
}
