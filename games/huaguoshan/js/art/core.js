// ============================================================
//  art/core.js —— 公共美术基元（常量 / 配色 / 基础图元 / 云与山）
//  各关的美术文件只依赖这里，不互相依赖
// ============================================================
import { CFG } from '../config.js';
import { clamp, hash } from '../engine.js';

const T = CFG.TILE;
const W = CFG.W;
const H = CFG.H;
const TAU = Math.PI * 2;
const FONT = '"PingFang SC","Microsoft YaHei","Noto Sans SC",system-ui,sans-serif';
const INK = '#3A2110';
const FUR = '#A06A36';
const FUR_D = '#7A4C22';
const FUR_L = '#C98A4B';
const SKIN = '#FFDCB5';
const SKIN_D = '#E8A879';
const GOLD = '#FFD24A';
const GOLD_D = '#C98E1B';
const RED = '#E23C42';
const RED_D = '#A8232A';
const STAFF_LEN = 68;
const easeOutQuad = (k) => 1 - (1 - k) * (1 - k);

const CLOUDS = [];
for (let i = 0; i < 14; i++) {
  CLOUDS.push({
    x: i * 210 + hash(i, 7) * 170,
    y: 30 + hash(i, 3) * 170,
    s: 0.55 + hash(i, 9) * 0.85,
    sp: 4 + hash(i, 11) * 9,
    par: 0.18 + hash(i, 13) * 0.12,
    a: 0.55 + hash(i, 17) * 0.35,
  });
}

function rr(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCloud(ctx, x, y, s, a) {
  ctx.save();
  ctx.globalAlpha = a;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(x, y, 46 * s, 19 * s, 0, 0, TAU);
  ctx.ellipse(x - 36 * s, y + 6 * s, 27 * s, 14 * s, 0, 0, TAU);
  ctx.ellipse(x + 38 * s, y + 5 * s, 30 * s, 15 * s, 0, 0, TAU);
  ctx.ellipse(x + 8 * s, y - 13 * s, 26 * s, 17 * s, 0, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function ridge(ctx, off, baseY, amp, color, seed, freq, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.moveTo(-20, H);
  for (let x = -20; x <= W + 20; x += 8) {
    const wx = x + off;
    let h =
      Math.sin(wx * freq + seed) * 0.5 +
      Math.sin(wx * freq * 2.3 + seed * 1.7) * 0.28 +
      Math.sin(wx * freq * 0.51 + seed * 0.6) * 0.6;
    h = (h + 1.38) / 2.76;
    h = Math.pow(clamp(h, 0, 1), 1.3);
    ctx.lineTo(x, baseY - h * amp);
  }
  ctx.lineTo(W + 20, H);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function drawPagoda(ctx, x, baseY, s, color) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(s, s);
  ctx.fillStyle = color;
  for (let i = 0; i < 4; i++) {
    const w = 30 - i * 6;
    const y = -i * 17;
    rr(ctx, -w / 2, y - 13, w, 13, 1);
    ctx.fill();
    // 檐
    ctx.beginPath();
    ctx.moveTo(-w / 2 - 7, y - 12);
    ctx.quadraticCurveTo(-w / 2 - 2, y - 17, 0, y - 17);
    ctx.quadraticCurveTo(w / 2 + 2, y - 17, w / 2 + 7, y - 12);
    ctx.closePath();
    ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(0, -68);
  ctx.lineTo(0, -84);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -66, 4, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function sparkle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.lineTo(x + r * 0.3, y - r * 0.3);
  ctx.lineTo(x + r, y);
  ctx.lineTo(x + r * 0.3, y + r * 0.3);
  ctx.lineTo(x, y + r);
  ctx.lineTo(x - r * 0.3, y + r * 0.3);
  ctx.lineTo(x - r, y);
  ctx.lineTo(x - r * 0.3, y - r * 0.3);
  ctx.closePath();
  ctx.fill();
}

function oEllipse(ctx, x, y, rx, ry, fill, stroke = INK, lw = 1.2) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

function oCircle(ctx, x, y, r, fill, stroke = INK, lw = 1.2) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

function oRR(ctx, x, y, w, h, r, fill, stroke = INK, lw = 1.2) {
  rr(ctx, x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

export { sph, T, W, H, TAU, FONT, CLOUDS, INK, FUR, FUR_D, FUR_L, SKIN, SKIN_D, GOLD, GOLD_D, RED, RED_D, STAFF_LEN, easeOutQuad, rr, drawCloud, ridge, drawPagoda, sparkle, oEllipse, oCircle, oRR };

/* ---------- 2.5D 立体：左上有光、右下有影的球体 ---------- */
function sph(ctx, cx, cy, rx, ry, cLight, cBase, cDark, stroke = INK, lw = 1.2) {
  const rmax = Math.max(rx, ry);
  const g = ctx.createRadialGradient(cx - rx * 0.42, cy - ry * 0.46, Math.max(0.6, rmax * 0.12), cx + rx * 0.12, cy + ry * 0.16, rmax * 1.32);
  g.addColorStop(0, cLight);
  g.addColorStop(0.5, cBase);
  g.addColorStop(1, cDark);
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = g;
  ctx.fill();
  if (stroke && lw > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}
