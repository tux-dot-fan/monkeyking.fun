// ============================================================
//  render.js —— 所有画面：远山云海、瓦片、角色、妖怪、特效
//  全部用 Canvas 矢量绘制，零外部图片资源
// ============================================================
import { CFG } from './config.js';
import { clamp, hash, lerp } from './engine.js';
import { T as tr, t as trs, getLang } from './i18n.js';
import { INTROS } from './story.js';

const T = CFG.TILE;
const W = CFG.W;
const H = CFG.H;
const TAU = Math.PI * 2;
const FONT = '"PingFang SC","Microsoft YaHei","Noto Sans SC",system-ui,sans-serif';

/* ---------------- 圆角矩形工具 ---------------- */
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
const easeOutQuad = (k) => 1 - (1 - k) * (1 - k);

/* ============================================================
   背景
   ============================================================ */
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

export function drawBackground(ctx, t, camX, theme) {
  if (theme === 'underwater') { drawUnderwaterBg(ctx, t, camX); return; }
  // 天空
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#58A9DC');
  g.addColorStop(0.42, '#A6D9EF');
  g.addColorStop(0.74, '#FFE8C6');
  g.addColorStop(1, '#FFD5A0');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 太阳
  const sx = 790, sy = 112;
  const sg = ctx.createRadialGradient(sx, sy, 6, sx, sy, 170);
  sg.addColorStop(0, 'rgba(255,252,228,0.98)');
  sg.addColorStop(0.22, 'rgba(255,241,196,0.55)');
  sg.addColorStop(1, 'rgba(255,236,184,0)');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(sx, sy, 170, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#FFF7DE';
  ctx.beginPath();
  ctx.arc(sx, sy, 32, 0, TAU);
  ctx.fill();

  // 云
  const wrapW = W + 560;
  for (const c of CLOUDS) {
    let x = (((c.x - camX * c.par + t * c.sp) % wrapW) + wrapW) % wrapW - 280;
    drawCloud(ctx, x, c.y, c.s, c.a);
  }

  // 远山四层
  ridge(ctx, camX * 0.10, 340, 116, '#BCDAEB', 1.0, 0.0042, 0.95);
  drawPagoda(ctx, 300 - camX * 0.10 + 60, 268, 0.85, '#A9C9DC');
  ridge(ctx, camX * 0.22, 404, 118, '#93C2C4', 2.3, 0.0054, 0.95);
  ridge(ctx, camX * 0.36, 458, 106, '#69A585', 3.9, 0.0068, 0.96);
  ridge(ctx, camX * 0.56, 516, 74, '#4B8165', 5.1, 0.0090, 0.97);

  // 山间薄雾
  const mg = ctx.createLinearGradient(0, 330, 0, 500);
  mg.addColorStop(0, 'rgba(255,255,255,0)');
  mg.addColorStop(0.55, 'rgba(255,255,255,0.28)');
  mg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = mg;
  ctx.fillRect(0, 330, W, 170);

  // 远处飞鸟
  ctx.strokeStyle = 'rgba(60,80,100,0.35)';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const bx = (((i * 240 + t * 16 - camX * 0.2) % (W + 300)) + (W + 300)) % (W + 300) - 150;
    const by = 96 + i * 17 + Math.sin(t * 0.9 + i) * 6;
    const flap = Math.sin(t * 6 + i * 1.3) * 3;
    ctx.beginPath();
    ctx.moveTo(bx - 6, by + flap);
    ctx.quadraticCurveTo(bx - 2, by - 3, bx, by);
    ctx.quadraticCurveTo(bx + 2, by - 3, bx + 6, by + flap);
    ctx.stroke();
  }

  // 飘动的雾团
  for (let i = 0; i < 6; i++) {
    const px = (((i * 320 + t * (6 + i * 2) - camX * 0.42) % (W + 500)) + (W + 500)) % (W + 500) - 250;
    const py = 430 + Math.sin(t * 0.4 + i) * 12;
    const pg = ctx.createRadialGradient(px, py, 4, px, py, 120);
    pg.addColorStop(0, 'rgba(255,255,255,0.22)');
    pg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.ellipse(px, py, 150, 34, 0, 0, TAU);
    ctx.fill();
  }
}

/* ============================================================
   瓦片
   ============================================================ */
function drawGrassTile(ctx, px, py, tx, ty, world) {
  const r1 = hash(tx, ty), r2 = hash(tx + 17, ty + 5);
  ctx.fillStyle = '#8B5E3C';
  ctx.fillRect(px, py, T, T);
  if (r1 > 0.55) { ctx.fillStyle = 'rgba(0,0,0,0.06)'; ctx.fillRect(px, py, T, T); }
  if (r1 < 0.3) { ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fillRect(px, py, T, T); }
  // 石粒
  ctx.fillStyle = 'rgba(255,255,255,0.10)';
  ctx.fillRect(px + ((6 + r1 * 16) | 0), py + ((14 + r2 * 10) | 0), 3, 3);
  ctx.fillRect(px + ((4 + r2 * 18) | 0), py + ((23 + r1 * 5) | 0), 2, 2);
  // 草皮
  ctx.fillStyle = '#4FA83C';
  ctx.fillRect(px, py, T, 10);
  ctx.fillStyle = '#7ED159';
  ctx.fillRect(px, py, T, 3);
  ctx.fillStyle = '#4FA83C';
  ctx.fillRect(px + ((tx * 7) % 3) * 9, py + 10, 7, 3);
  // 草叶
  if (world.tile(tx, ty - 1) === ' ') {
    ctx.fillStyle = '#6FCB4E';
    for (let i = 0; i < 3; i++) {
      const bx = px + 4 + i * 10 + r1 * 6;
      const hgt = 4 + ((hash(tx * 3 + i, ty) * 4) | 0);
      ctx.beginPath();
      ctx.moveTo(bx, py);
      ctx.lineTo(bx + 2, py - hgt);
      ctx.lineTo(bx + 4, py);
      ctx.closePath();
      ctx.fill();
    }
  }
  // 右侧立面阴影
  if (world.tile(tx + 1, ty) === ' ') {
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.fillRect(px + T - 3, py, 3, T);
  }
  if (world.tile(tx - 1, ty) === ' ') {
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(px, py, 2, T);
  }
}

function drawRockTile(ctx, px, py, tx, ty, world) {
  const r = hash(tx, ty);
  ctx.fillStyle = r > 0.5 ? '#7E5A3E' : '#75533A';
  ctx.fillRect(px, py, T, T);
  // 砖缝
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(px, py + T - 2, T, 2);
  const seam = (tx + ty) % 2 === 0 ? 0.5 : 0.25;
  ctx.fillRect(px + (T * seam) | 0, py, 2, T);
  // 斑点
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(px + ((4 + r * 18) | 0), py + ((6 + hash(tx, ty + 3) * 14) | 0), 3, 2);
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  ctx.fillRect(px + ((3 + hash(tx + 3, ty) * 16) | 0), py + ((18 + r * 8) | 0), 4, 2);
  // 裸露顶面
  const up = world.tile(tx, ty - 1);
  if (up !== '#' && up !== 'G') {
    ctx.fillStyle = 'rgba(0,0,0,0.20)';
    ctx.fillRect(px, py, T, 3);
  }
}

function drawPlank(ctx, px, py, tx, ty) {
  const y = py + 3;
  const h = 11;
  ctx.fillStyle = 'rgba(0,0,0,0.14)';
  rr(ctx, px + 1, y + 3, T - 2, h, 3);
  ctx.fill();
  ctx.fillStyle = '#C98F4E';
  rr(ctx, px, y, T, h, 3);
  ctx.fill();
  ctx.fillStyle = '#E9BF82';
  rr(ctx, px, y, T, 3.4, 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(90,50,20,0.22)';
  ctx.fillRect(px + 5, y + 6.5, T - 10, 1.4);
  ctx.fillStyle = 'rgba(90,50,20,0.32)';
  ctx.beginPath();
  ctx.arc(px + 7, y + h - 2.5, 1.3, 0, TAU);
  ctx.arc(px + T - 7, y + h - 2.5, 1.3, 0, TAU);
  ctx.fill();
}

function drawSpike(ctx, px, py) {
  ctx.fillStyle = '#5C6675';
  ctx.fillRect(px, py + T - 6, T, 6);
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.fillRect(px, py + T - 6, T, 1.5);
  const n = 3, w = T / n;
  for (let i = 0; i < n; i++) {
    const bx = px + i * w;
    const g = ctx.createLinearGradient(bx, py + T - 6, bx, py + 4);
    g.addColorStop(0, '#A9B6C6');
    g.addColorStop(1, '#EDF3FA');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(bx + 1.2, py + T - 6);
    ctx.lineTo(bx + w / 2, py + 4);
    ctx.lineTo(bx + w - 1.2, py + T - 6);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(40,52,66,0.35)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

function drawWater(ctx, px, py, tx, ty, world, t) {
  if (world.tile(tx, ty - 1) === '~') {
    ctx.fillStyle = 'rgba(32,132,188,0.90)';
    ctx.fillRect(px, py, T, T);
    const yy = ((t * 26 + tx * 13) % T);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fillRect(px, py + yy, T, 2);
    return;
  }
  const base = py + 10;
  const g = ctx.createLinearGradient(0, base - 4, 0, py + T + 30);
  g.addColorStop(0, 'rgba(130,224,250,0.94)');
  g.addColorStop(0.3, 'rgba(62,178,228,0.90)');
  g.addColorStop(1, 'rgba(22,104,164,0.94)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(px, py + T + 1);
  for (let i = 0; i <= 8; i++) {
    const sx = px + (T * i) / 8;
    const wx = tx * T + (T * i) / 8;
    ctx.lineTo(sx, base + Math.sin(t * 2.1 + wx * 0.045) * 3);
  }
  ctx.lineTo(px + T, py + T + 1);
  ctx.closePath();
  ctx.fill();
  // 泡沫高光
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i <= 8; i++) {
    const sx = px + (T * i) / 8;
    const wx = tx * T + (T * i) / 8;
    const y = base + Math.sin(t * 2.1 + wx * 0.045) * 3;
    if (i === 0) ctx.moveTo(sx, y);
    else ctx.lineTo(sx, y);
  }
  ctx.stroke();
}

export function drawTiles(ctx, world, t) {
  if (world.theme === 'underwater') { drawUnderwaterTiles(ctx, world, t); return; }
  const cam = world.cam.x;
  const x0 = Math.max(0, Math.floor(cam / T) - 1);
  const x1 = Math.min(world.w - 1, Math.floor((cam + W) / T) + 1);
  for (let ty = 0; ty < world.h; ty++) {
    for (let tx = x0; tx <= x1; tx++) {
      const c = world.grid[ty][tx];
      if (c === ' ') continue;
      const px = tx * T - cam, py = ty * T;
      if (c === 'G') drawGrassTile(ctx, px, py, tx, ty, world);
      else if (c === '#') drawRockTile(ctx, px, py, tx, ty, world);
      else if (c === '=') drawPlank(ctx, px, py, tx, ty);
      else if (c === '^') drawSpike(ctx, px, py);
      else if (c === '~') drawWater(ctx, px, py, tx, ty, world, t);
    }
  }
}

/* ============================================================
   装饰物（树 / 竹 / 石头）—— 画在瓦片后面
   ============================================================ */
export function drawDecos(ctx, world, t) {
  if (world.theme === 'underwater') { drawUnderwaterDecos(ctx, world, t); return; }
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'deco') continue;
    const x = e.x - cam;
    if (x < -140 || x > W + 140) continue;
    const sway = Math.sin(t * 1.4 + e.seed * 6) * 2.5;

    if (e.variant === 'tree') {
      ctx.fillStyle = '#7A5230';
      ctx.beginPath();
      ctx.moveTo(x - 5.5, e.y + 1);
      ctx.lineTo(x - 3, e.y - 34);
      ctx.lineTo(x + 3, e.y - 34);
      ctx.lineTo(x + 5.5, e.y + 1);
      ctx.closePath();
      ctx.fill();
      const blobs = [[0, -54, 24], [-17, -40, 15], [17, -41, 16], [1, -74, 17]];
      const cols = ['#2F7D4F', '#3E9A5F', '#57B872', '#3E9A5F'];
      blobs.forEach((b, i) => {
        ctx.fillStyle = cols[i % cols.length];
        ctx.beginPath();
        ctx.arc(x + b[0] * 0.85 + sway * 0.45, e.y + b[1], b[2], 0, TAU);
        ctx.fill();
      });
      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      ctx.beginPath();
      ctx.arc(x - 6 + sway * 0.45, e.y - 60, 9, 0, TAU);
      ctx.fill();
      // 仙桃点缀
      ctx.fillStyle = '#FF8FA3';
      ctx.beginPath();
      ctx.arc(x + 12 + sway * 0.5, e.y - 45, 3.2, 0, TAU);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x - 14 + sway * 0.5, e.y - 62, 2.8, 0, TAU);
      ctx.fill();
    } else if (e.variant === 'bamboo') {
      for (let i = -1; i <= 1; i++) {
        const bx = x + i * 11;
        const hgt = 64 + ((e.seed * 40 + (i + 1) * 17) % 28);
        ctx.strokeStyle = '#5DA63C';
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.moveTo(bx, e.y + 1);
        ctx.lineTo(bx + sway + i * 2, e.y - hgt);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(bx - 1.2, e.y + 1);
        ctx.lineTo(bx - 1.2 + sway, e.y - hgt);
        ctx.stroke();
        ctx.strokeStyle = '#3F7D28';
        ctx.lineWidth = 1.5;
        for (let s = 1; s <= 3; s++) {
          const ny = e.y - (hgt * s) / 4;
          const k = s / 4;
          ctx.beginPath();
          ctx.moveTo(bx - 2.2 + sway * k + i * 2 * k, ny);
          ctx.lineTo(bx + 2.2 + sway * k + i * 2 * k, ny);
          ctx.stroke();
        }
        ctx.save();
        ctx.translate(bx + sway + i * 2, e.y - hgt);
        ctx.fillStyle = '#4FA83C';
        for (const a of [-0.85, -0.2, 0.45]) {
          ctx.save();
          ctx.rotate(a);
          ctx.beginPath();
          ctx.ellipse(9, 0, 10, 2.4, 0, 0, TAU);
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();
      }
    } else {
      ctx.fillStyle = '#98A1A8';
      ctx.beginPath();
      ctx.ellipse(x, e.y - 4, 15, 10, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#B8C0C6';
      ctx.beginPath();
      ctx.ellipse(x - 4, e.y - 8, 7, 4.5, -0.3, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#5FA83C';
      ctx.beginPath();
      ctx.ellipse(x + 6, e.y - 11, 5, 2.2, 0.2, 0, TAU);
      ctx.fill();
    }
  }
}

/* ============================================================
   美猴王
   ============================================================ */
const INK = '#3A2110';

/* 带描边的卡通椭圆 / 圆 / 圆角矩形 —— 角色统一用这个，小尺寸下更清晰 */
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

/* 金箍棒：以原点为中心，两头红金，带深色描边 */
function drawStaff(ctx, len) {
  const half = len / 2;
  ctx.fillStyle = INK;
  rr(ctx, -half - 1.4, -4.2, len + 2.8, 8.4, 4.2);
  ctx.fill();
  const g = ctx.createLinearGradient(0, -3.2, 0, 3.2);
  g.addColorStop(0, '#FFF6CC');
  g.addColorStop(0.45, '#F2C544');
  g.addColorStop(1, '#B9840F');
  ctx.fillStyle = g;
  rr(ctx, -half, -3.2, len, 6.4, 3.2);
  ctx.fill();
  ctx.fillStyle = '#CE2E2E';
  rr(ctx, -half, -3.6, 8, 7.2, 3.2);
  ctx.fill();
  rr(ctx, half - 8, -3.6, 8, 7.2, 3.2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.fillRect(-half + 11, -1.9, len - 22, 1.4);
}

/* 腿部（后腿 / 前腿） */
function drawMonkeyLeg(ctx, x, swing, color) {
  ctx.save();
  ctx.translate(x, -9);
  ctx.rotate(swing * 0.5);
  oRR(ctx, -2.8, 0, 5.6, 9.6, 2.6, color, INK, 1.1);
  oEllipse(ctx, 1, 9.3, 3.7, 2.2, '#7A4B1E', INK, 1);
  ctx.restore();
}

function drawLeg(ctx, x, swing, color, footColor) {
  ctx.save();
  ctx.translate(x, -9);
  ctx.rotate(swing * 0.55);
  ctx.fillStyle = color;
  rr(ctx, -2.5, 0, 5, 9, 2.4);
  ctx.fill();
  ctx.fillStyle = footColor;
  ctx.beginPath();
  ctx.ellipse(0.8, 8.4, 3.3, 1.9, 0, 0, TAU);
  ctx.fill();
  ctx.restore();
}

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

function drawMonkeyBody(ctx, p, t) {
  const P = CFG.PLAYER;
  const fm = p.form || null;
  const armored = !fm || fm.armor !== false;   // 披挂：黄金甲 / 披风 / 金箍 / 雉翎 / 虎皮裙
  const hasStaff = !fm || fm.staff !== false;  // 金箍棒

  const run = p.runPhase;
  const moving = p.onGround && Math.abs(p.vx) > 25;
  const air = !p.onGround;
  let swing = moving ? Math.sin(run) : 0;
  if (air) swing = p.vy < 0 ? -0.5 : 0.4;
  const bob = moving ? Math.abs(Math.sin(run)) * 1.4 : Math.sin(p.animT * 2.2) * 0.7;
  const atk = p.attackT > 0 ? 1 - p.attackT / (p.attackDur || P.ATTACK_TIME) : -1;
  const lean = atk >= 0 ? Math.sin(Math.min(1, atk / 0.95) * Math.PI) * (hasStaff ? 0.24 : 0.16) : 0;

  /* 挥棒轨迹角度：手在身体中心，棍子两头一起扫 —— 真·抡棍 */
  const back = -2.15;
  const end = air ? back + TAU : 0.95;
  const sw = clamp((atk - 0.18) / 0.44, 0, 1);
  let ang = atk < 0 ? -0.78
    : (atk < 0.18 ? lerp(-0.78, back, clamp(atk / 0.18, 0, 1)) : lerp(back, end, easeOutQuad(sw)));
  if (p.forceAng != null) ang = p.forceAng;

  ctx.save();
  ctx.translate(0, -bob * 0.4);

  /* ---------- 尾巴 ---------- */
  const wag = Math.sin(t * 4 + p.animT * 3) * 6;
  ctx.lineCap = 'round';
  for (const [col, lw] of [[INK, 5.6], [FUR, 3.1]]) {
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(-6, -12);
    ctx.bezierCurveTo(-14, -11, -19, -18 + wag * 0.4, -12, -26 + wag);
    ctx.stroke();
  }

  /* ---------- 红披风（有披挂时才有） ---------- */
  if (armored) {
    const fl = Math.sin(t * 7 + (moving ? run * 2 : 0)) * 3.5;
    ctx.beginPath();
    ctx.moveTo(-1, -23);
    ctx.bezierCurveTo(-12, -22 + fl, -20, -17 + fl * 1.3, -25, -9 + fl * 1.5);
    ctx.bezierCurveTo(-17, -12 + fl, -10, -13 + fl * 0.6, -3, -15);
    ctx.closePath();
    ctx.fillStyle = RED;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-3, -15);
    ctx.quadraticCurveTo(-13, -13 + fl * 0.7, -24, -10 + fl * 1.4);
    ctx.stroke();
  }

  /* ---------- 腿 ---------- */
  drawMonkeyLeg(ctx, -4.8, swing, armored ? FUR_D : FUR);

  /* ---------- 上身（绕腰部前倾） ---------- */
  ctx.save();
  ctx.translate(0, -9);
  ctx.rotate(lean);
  ctx.translate(0, 9);

  if (armored) {
    // 虎皮裙
    ctx.beginPath();
    ctx.moveTo(-8, -8);
    ctx.lineTo(8, -8);
    ctx.lineTo(10, 0);
    ctx.lineTo(-10, 0);
    ctx.closePath();
    ctx.fillStyle = '#F0C05A';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.fillStyle = FUR_D;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 5 - 1.2, -7.4);
      ctx.lineTo(i * 5 + 1.2, -0.4);
      ctx.lineTo(i * 5 + 3, -0.4);
      ctx.lineTo(i * 5 + 0.6, -7.4);
      ctx.closePath();
      ctx.fill();
    }
    // 黄金甲躯干
    oEllipse(ctx, 0, -15, 8.8, 9.2, GOLD, INK, 1.3);
    oEllipse(ctx, 1, -17, 5.4, 5.6, '#FFE68C', null);
    // 腰带
    oRR(ctx, -9, -11.4, 18, 4.4, 2.2, RED, INK, 1.1);
    oCircle(ctx, 0.6, -9.2, 2.3, GOLD, INK, 1);
    // 肩甲
    oEllipse(ctx, -7, -20.5, 4.2, 3.4, GOLD_D, INK, 1.1);
    oEllipse(ctx, 7.2, -20.5, 4.2, 3.4, GOLD_D, INK, 1.1);
  } else {
    // 石猴：一身毛，腰间围树叶
    ctx.beginPath();
    ctx.moveTo(-8, -9);
    ctx.lineTo(8, -9);
    ctx.lineTo(10, 1);
    ctx.lineTo(-10, 1);
    ctx.closePath();
    ctx.fillStyle = '#4FA83C';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.fillStyle = '#6FCB4E';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 5 - 2.4, -8.4);
      ctx.lineTo(i * 5, -1);
      ctx.lineTo(i * 5 + 2.4, -8.4);
      ctx.closePath();
      ctx.fill();
    }
    // 毛茸茸的躯干
    oEllipse(ctx, 0, -15, 8.6, 9.2, FUR, INK, 1.3);
    oEllipse(ctx, 1, -14, 5.2, 5.6, SKIN, null);
  }

  /* ---------- 头 ---------- */
  const hy = -27;
  oCircle(ctx, -8.6, hy - 0.4, 3.3, FUR, INK, 1.2);
  oCircle(ctx, -8.6, hy - 0.2, 1.7, SKIN_D, null);
  oCircle(ctx, 8.8, hy - 0.4, 3.3, FUR, INK, 1.2);
  oCircle(ctx, 8.8, hy - 0.2, 1.7, SKIN_D, null);
  oCircle(ctx, 0.4, hy, 8.4, FUR, INK, 1.3);
  // 头顶一撮毛（无金箍时）
  if (!armored) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0.4, hy - 7.2);
    ctx.quadraticCurveTo(-2.4, hy - 12, 1.6 + Math.sin(t * 5) * 1.2, hy - 13.4);
    ctx.stroke();
    ctx.strokeStyle = FUR_L;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0.4, hy - 7.2);
    ctx.quadraticCurveTo(-2.4, hy - 12, 1.6 + Math.sin(t * 5) * 1.2, hy - 13.4);
    ctx.stroke();
  }
  // 脸
  ctx.beginPath();
  ctx.moveTo(1.4, hy - 6.4);
  ctx.bezierCurveTo(7.6, hy - 6.4, 8.6, hy + 0.4, 5, hy + 4.4);
  ctx.bezierCurveTo(2.6, hy + 6.8, -0.6, hy + 6.6, -2.6, hy + 4.2);
  ctx.bezierCurveTo(-6.2, hy + 0.4, -5.2, hy - 6.4, 1.4, hy - 6.4);
  ctx.closePath();
  ctx.fillStyle = SKIN;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 0.9;
  ctx.stroke();
  // 腮红
  ctx.fillStyle = 'rgba(240,150,140,0.5)';
  ctx.beginPath();
  ctx.arc(-2.2, hy + 2.6, 1.9, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(5.2, hy + 2.6, 1.6, 0, TAU);
  ctx.fill();

  // 眼睛
  if (p.blink > 0) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-3.4, hy - 1.2);
    ctx.lineTo(-0.6, hy - 1.2);
    ctx.moveTo(2.2, hy - 1.2);
    ctx.lineTo(5, hy - 1.2);
    ctx.stroke();
  } else {
    oEllipse(ctx, -2, hy - 1.4, 2.3, 2.6, '#FFFFFF', null);
    oEllipse(ctx, 3.8, hy - 1.4, 2.3, 2.6, '#FFFFFF', null);
    ctx.fillStyle = '#2B1A0E';
    ctx.beginPath();
    ctx.arc(-1.5, hy - 1.1, 1.35, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(4.2, hy - 1.1, 1.35, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-1.1, hy - 1.9, 0.55, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(4.6, hy - 1.9, 0.55, 0, TAU);
    ctx.fill();
  }
  // 眉毛
  ctx.strokeStyle = FUR_D;
  ctx.lineWidth = 1.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-4.4, hy - 4.4);
  ctx.lineTo(-0.8, hy - 5.2);
  ctx.moveTo(2, hy - 5.2);
  ctx.lineTo(5.6, hy - 4.4);
  ctx.stroke();
  // 嘴
  ctx.strokeStyle = '#8A4B2A';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  if (atk >= 0) ctx.arc(1.6, hy + 2.4, 2.1, 0.05 * Math.PI, 0.95 * Math.PI);
  else ctx.arc(1.6, hy + 2.2, 1.8, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  if (armored) {
    // 金箍 + 红宝石
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.moveTo(-7.8, hy - 2.6);
    ctx.quadraticCurveTo(0.4, hy - 7.4, 8.4, hy - 2.6);
    ctx.stroke();
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-7.8, hy - 2.6);
    ctx.quadraticCurveTo(0.4, hy - 7.4, 8.4, hy - 2.6);
    ctx.stroke();
    oCircle(ctx, 1.2, hy - 5.6, 1.8, '#E23B3B', INK, 0.8);
    // 两根雉鸡翎
    const wob = Math.sin(t * 3.4 + (moving ? run : 0)) * 2.6;
    for (const [ox, k, col] of [[-2.8, 1, '#E4572E'], [1.0, 1.2, '#F2A13C']]) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(ox, hy - 7);
      ctx.quadraticCurveTo(ox - 7, hy - 15 - k * 3, ox - 16 - k * 2, hy - 21 + wob);
      ctx.stroke();
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(ox, hy - 7);
      ctx.quadraticCurveTo(ox - 7, hy - 15 - k * 3, ox - 16 - k * 2, hy - 21 + wob);
      ctx.stroke();
    }
  }

  /* ---------- 武器：金箍棒 / 空手 ---------- */
  if (hasStaff) {
    ctx.save();
    ctx.translate(0, -16);
    if (atk >= 0) {
      if (atk >= 0.18) {
        const tailA = lerp(back, end, easeOutQuad(Math.max(0, sw - 0.42)));
        if (ang - tailA > 0.03) {
          const alpha = 1 - clamp((atk - 0.6) / 0.4, 0, 1);
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          const g = ctx.createRadialGradient(0, 0, 24, 0, 0, 52);
          g.addColorStop(0, 'rgba(255,255,255,0)');
          g.addColorStop(0.55, `rgba(255,240,170,${0.26 * alpha})`);
          g.addColorStop(0.88, `rgba(255,196,60,${0.58 * alpha})`);
          g.addColorStop(1, 'rgba(255,150,20,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(0, 0, 52, tailA, ang);
          ctx.arc(0, 0, 24, ang, tailA, true);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = `rgba(255,252,230,${0.8 * alpha})`;
          ctx.lineWidth = 2.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(0, 0, 46, tailA, ang);
          ctx.stroke();
          ctx.restore();
        }
      }
      for (let k = 3; k >= 1; k--) {
        ctx.save();
        ctx.rotate(ang - k * 0.22);
        ctx.globalAlpha = 0.34 - k * 0.08;
        ctx.fillStyle = '#FFE9A8';
        rr(ctx, -STAFF_LEN / 2, -2.6, STAFF_LEN, 5.2, 2.6);
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.save();
    ctx.rotate(ang);
    drawStaff(ctx, STAFF_LEN);
    oCircle(ctx, -10, 0, 2.6, SKIN, INK, 1);
    oCircle(ctx, 10, 0, 2.8, SKIN, INK, 1);
    if (p.hitFlash > 0) {
      const hk = clamp(p.hitFlash / 0.16, 0, 1);
      ctx.save();
      ctx.translate(STAFF_LEN / 2 + 4, 0);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = hk * 0.9;
      ctx.strokeStyle = '#FFF0A8';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, 12 + (1 - hk) * 24, 0, TAU);
      ctx.stroke();
      ctx.globalAlpha = hk;
      ctx.fillStyle = '#FFFDE8';
      for (let i = 0; i < 5; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI * 2) / 5 + 0.3);
        ctx.beginPath();
        ctx.moveTo(0, -2.6);
        ctx.lineTo(24 * hk + 12, 0);
        ctx.lineTo(0, 2.6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 7 * hk + 3, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
    ctx.restore();
  } else {
    /* 石猴：空手出拳 */
    const pp = atk >= 0 ? clamp((atk - 0.06) / 0.5, 0, 1) : 0;
    const ext = atk >= 0 ? Math.sin(Math.min(1, pp) * Math.PI) : 0;
    if (atk >= 0.1) {
      const k = 1 - clamp((atk - 0.5) / 0.5, 0, 1);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.55 * k;
      ctx.strokeStyle = '#FFF6D0';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(8, -18, 20 + (1 - k) * 12, -1.0, 1.0);
      ctx.stroke();
      ctx.restore();
    }
    const armLen = 15 + ext * 15;
    ctx.save();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(2, -19);
    ctx.lineTo(2 + armLen, -19 + ext * 2);
    ctx.stroke();
    ctx.strokeStyle = FUR;
    ctx.lineWidth = 5.6;
    ctx.beginPath();
    ctx.moveTo(2, -19);
    ctx.lineTo(2 + armLen, -19 + ext * 2);
    ctx.stroke();
    oCircle(ctx, 4 + armLen, -19 + ext * 2, 5, SKIN, INK, 1.3);
    if (p.hitFlash > 0) {
      const hk = clamp(p.hitFlash / 0.16, 0, 1);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = hk;
      ctx.fillStyle = '#FFFDE8';
      for (let i = 0; i < 5; i++) {
        ctx.save();
        ctx.translate(4 + armLen, -19 + ext * 2);
        ctx.rotate((i * Math.PI * 2) / 5 + 0.3);
        ctx.beginPath();
        ctx.moveTo(0, -2.4);
        ctx.lineTo(18 * hk + 8, 0);
        ctx.lineTo(0, 2.4);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
    ctx.restore();
    // 后手自然下垂
    ctx.save();
    ctx.translate(-6, -19);
    ctx.rotate(0.5 + Math.sin(t * 3) * 0.12);
    oRR(ctx, -2.4, 0, 4.8, 10, 2.4, FUR, INK, 1.1);
    ctx.restore();
  }

  ctx.restore(); // 上身 group

  // 前腿
  drawMonkeyLeg(ctx, 4.8, -swing, armored ? FUR : FUR_D);

  ctx.restore();
}

function drawGhost(ctx, g, cam) {
  const k = clamp(1 - g.age / 0.3, 0, 1);
  if (k <= 0) return;
  const cx = g.x + 12 - cam, feet = g.y + 32;
  ctx.save();
  ctx.globalAlpha = 0.36 * k;
  ctx.translate(cx, feet);
  ctx.scale(g.facing, 1);
  if (g.flip > 0) {
    ctx.translate(0, -17);
    ctx.rotate(g.flip * TAU);
    ctx.translate(0, 17);
  }
  ctx.fillStyle = g.attack ? '#FFE9A8' : '#BFE8FF';
  ctx.beginPath();
  ctx.ellipse(0, -15, 8.4, 9, 0, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0.5, -26, 8.2, 0, TAU);
  ctx.fill();
  if (g.attack) {
    ctx.save();
    ctx.translate(4, -19);
    ctx.rotate(g.ang);
    ctx.fillRect(10, -2, 34, 4);
    ctx.restore();
  }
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

function drawKinDouYun(ctx, cx, feet, k, tt, facing) {
  const grow = 1 - k;
  const sc = 1.1 + grow * 0.38;
  ctx.save();
  ctx.translate(cx, feet + 6);

  // 暖色光晕
  const halo = ctx.createRadialGradient(0, -2, 4, 0, -2, 48 * sc);
  halo.addColorStop(0, `rgba(255,246,200,${0.45 * k})`);
  halo.addColorStop(1, 'rgba(255,246,200,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, -2, 48 * sc, 0, TAU);
  ctx.fill();

  ctx.globalAlpha = Math.min(1, k * 1.6);

  // 上升气流（脚底往下的速度线）
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const lx = -24 + i * 12;
    const ph = (tt * 6 + i * 0.55) % 1;
    ctx.globalAlpha = Math.min(1, k * 1.6) * (1 - ph * 0.7);
    ctx.beginPath();
    ctx.moveTo(lx, 10 + ph * 16);
    ctx.lineTo(lx, 24 + ph * 22);
    ctx.stroke();
  }
  ctx.globalAlpha = Math.min(1, k * 1.6);

  // 云尾
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  for (let i = 1; i <= 3; i++) {
    const off = i * 15 * (0.6 + grow);
    ctx.beginPath();
    ctx.ellipse(-facing * off, 3 + i * 1.6, (18 - i * 3) * sc, (5 - i) * sc, 0, 0, TAU);
    ctx.fill();
  }

  // 云体五瓣
  const lobes = [[-21, 1, 10.5], [-9, -5.5, 13], [7, -6.5, 12.5], [21, -0.5, 10.5], [0, 3, 15.5]];
  const g = ctx.createLinearGradient(0, -18, 0, 16);
  g.addColorStop(0, '#FFFFFF');
  g.addColorStop(0.6, '#EAF6FF');
  g.addColorStop(1, '#B0D6F2');
  ctx.fillStyle = g;
  for (const [lx, ly, r] of lobes) {
    ctx.beginPath();
    ctx.ellipse(lx * sc, ly * sc, r * sc, r * 0.82 * sc, 0, 0, TAU);
    ctx.fill();
  }

  // 祥云卷纹（两侧小卷）
  ctx.strokeStyle = 'rgba(255,208,90,0.95)';
  ctx.lineWidth = 2.1;
  for (const s of [-1, 1]) {
    const bx = s * 19 * sc, by = -4 * sc;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + s * 8, by - 5, bx + s * 5, by - 10);
    ctx.quadraticCurveTo(bx - s * 0.5, by - 12.5, bx - s * 1.5, by - 7);
    ctx.stroke();
  }
  // 顶部金边高光
  ctx.strokeStyle = 'rgba(255,222,130,0.85)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(0, -8 * sc, 15 * sc, 5 * sc, 0, Math.PI, TAU);
  ctx.stroke();

  // 星芒（在云周围旋转上升）
  for (let i = 0; i < 6; i++) {
    const ph = (tt * 1.6 + i * 0.17) % 1;
    const ang = i * 1.05 + tt * 2.2;
    ctx.globalAlpha = Math.max(0, (1 - ph)) * Math.min(1, k * 1.6);
    sparkle(ctx, Math.cos(ang) * 33 * sc, -10 + Math.sin(ang) * 15 * sc - ph * 12, 5.4 - ph * 2.6, '#FFF7CF');
  }
  ctx.restore();
}

function drawPlayer(ctx, p, t, cam) {
  const cx = p.x + p.w / 2 - cam;
  const feet = p.y + p.h;

  // 残影（最底层）
  if (p.ghosts && p.ghosts.length) {
    for (const g of p.ghosts) drawGhost(ctx, g, cam);
  }

  // 影子
  if (p.onGround && !p.dead) {
    ctx.save();
    ctx.globalAlpha = 0.2;
    ctx.fillStyle = '#1A0F06';
    ctx.beginPath();
    ctx.ellipse(cx, feet + 1, 11, 3.6, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  // 筋斗云起跳冲击环
  if (p.burstT > 0) {
    const bk = 1 - p.burstT / 0.3;
    ctx.save();
    ctx.globalAlpha = (1 - bk) * 0.8;
    ctx.strokeStyle = '#FFF1BF';
    ctx.lineWidth = 3.2 * (1 - bk) + 1;
    ctx.beginPath();
    ctx.arc(cx, feet - 4, 12 + bk * 48, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }

  // 筋斗云
  if (p.cloudT > 0) {
    drawKinDouYun(ctx, cx, feet, clamp(p.cloudT / 0.46, 0, 1), t, p.facing);
  }

  if (p.dead) {
    const k = clamp(p.deadT / 0.75, 0, 1);
    ctx.save();
    ctx.globalAlpha = k;
    ctx.translate(cx, feet);
    ctx.rotate((1 - k) * 1.5);
    ctx.scale(p.facing, 1);
    drawMonkeyBody(ctx, p, t);
    ctx.restore();
    return;
  }

  ctx.save();
  if (p.invuln > 0 && p.hurtT <= 0 && Math.floor(p.invuln * 14) % 2 === 0) ctx.globalAlpha = 0.45;
  if (p.hurtT > 0.3) ctx.globalAlpha = 0.55;
  ctx.translate(cx, feet);
  // 筋斗云：翻滚气旋
  if (p.flipT > 0) {
    const fk = 1 - p.flipT / 0.44;
    ctx.save();
    ctx.globalAlpha = (1 - fk) * 0.8;
    ctx.strokeStyle = '#FFF3C4';
    ctx.lineWidth = 2.6;
    for (let i = 0; i < 3; i++) {
      const a0 = t * 13 + i * 2.1;
      ctx.beginPath();
      ctx.arc(0, -17, 20 + i * 5.5, a0, a0 + 1.5);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.scale(p.facing * p.sx, p.sy);
  // 筋斗云：空中前空翻
  if (p.flipT > 0) {
    const prog = 1 - p.flipT / 0.44;
    ctx.translate(0, -17);
    ctx.rotate(prog * TAU);
    ctx.translate(0, 17);
  }
  drawMonkeyBody(ctx, p, t);
  ctx.restore();
}

/* ============================================================
   妖怪
   ============================================================ */
function drawWalker(ctx, e, t, cam) {
  const cx = e.x + e.w / 2 - cam;
  const feet = e.y + e.h;
  const dead = e.dead;
  const k = dead ? clamp(e.deathT / 0.26, 0, 1) : 1;

  if (!dead) {
    ctx.save();
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.ellipse(cx, feet + 1, 13, 4, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  ctx.translate(cx, feet);
  if (dead) {
    ctx.globalAlpha = k;
    ctx.scale(1 + (1 - k) * 0.45, Math.max(0.18, k));
  }
  ctx.rotate(Math.sin(e.animT * 9) * 0.05 * (e.dir || 1));

  const GREEN = '#5FA83C';
  const GREEN_D = '#3F7D28';
  const GREEN_L = '#9BD86A';

  // 脚
  ctx.fillStyle = GREEN_D;
  ctx.beginPath();
  ctx.ellipse(-6.5, -1.5, 4.8, 2.5, 0, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(6.5, -1.5, 4.8, 2.5, 0, 0, TAU);
  ctx.fill();

  // 身体
  const sq = 1 + Math.sin(e.animT * 9) * 0.045;
  ctx.fillStyle = GREEN;
  ctx.beginPath();
  ctx.ellipse(0, -12, 12.5 / sq, 11 * sq, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.fillStyle = GREEN_L;
  ctx.beginPath();
  ctx.ellipse(0, -8.4, 8, 5.8, 0, 0, TAU);
  ctx.fill();

  // 尖耳
  ctx.fillStyle = GREEN_D;
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(s * 4, -21);
    ctx.lineTo(s * 9.5, -26);
    ctx.lineTo(s * 9.5, -18.5);
    ctx.closePath();
    ctx.fill();
  }

  // 眼睛
  const look = (e.dir || 1) * 1.6;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-4.6, -15.6, 4.3, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(4.6, -15.6, 4.3, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#22301A';
  ctx.beginPath();
  ctx.arc(-4.6 + look, -15.3, 2.1, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(4.6 + look, -15.3, 2.1, 0, TAU);
  ctx.fill();

  // 凶眉
  ctx.strokeStyle = GREEN_D;
  ctx.lineWidth = 1.9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-8.4, -20.8);
  ctx.lineTo(-2.6, -18.3);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(8.4, -20.8);
  ctx.lineTo(2.6, -18.3);
  ctx.stroke();

  // 嘴和小牙
  ctx.strokeStyle = '#27351A';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, -9.6, 3.8, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-1.6, -6.6);
  ctx.lineTo(0.1, -3.2);
  ctx.lineTo(1.8, -6.6);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawFlyer(ctx, e, t, cam) {
  const cx = e.x + e.w / 2 - cam;
  const cy = e.y + e.h / 2;
  const dead = e.dead;
  const k = dead ? clamp(e.deathT / 0.26, 0, 1) : 1;

  ctx.save();
  ctx.translate(cx, cy);
  if (dead) {
    ctx.globalAlpha = k;
    ctx.scale(1 + (1 - k) * 0.4, Math.max(0.2, k));
  }
  const flip = (e.facing || 1) >= 0 ? 1 : -1;
  ctx.scale(flip, 1);

  // 翅膀
  const flap = Math.sin(e.t * 15) * 8;
  for (const s of [-1, 1]) {
    ctx.save();
    ctx.scale(s, 1);
    ctx.fillStyle = '#6E45AC';
    ctx.beginPath();
    ctx.moveTo(2, -3);
    ctx.quadraticCurveTo(12, -15 + flap, 21, -7 + flap * 0.85);
    ctx.quadraticCurveTo(14, 0 + flap * 0.4, 4, 3);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#4A2C7A';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  // 身体
  ctx.fillStyle = '#7B4BB5';
  ctx.beginPath();
  ctx.ellipse(0, 0, 8.5, 8, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.fillStyle = '#9C6FD6';
  ctx.beginPath();
  ctx.ellipse(0, 2.6, 5, 4, 0, 0, TAU);
  ctx.fill();

  // 耳朵
  ctx.fillStyle = '#5B3A90';
  ctx.beginPath();
  ctx.moveTo(-5.5, -6);
  ctx.lineTo(-8, -13.5);
  ctx.lineTo(-1, -8.6);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(5.5, -6);
  ctx.lineTo(8, -13.5);
  ctx.lineTo(1, -8.6);
  ctx.closePath();
  ctx.fill();

  // 眼睛
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-3.2, -1.4, 3.1, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(3.2, -1.4, 3.1, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#2A1444';
  ctx.beginPath();
  ctx.arc(-3.2 + flip * 0.3, -1.1, 1.55, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(3.2 + flip * 0.3, -1.1, 1.55, 0, TAU);
  ctx.fill();

  // 小尖牙
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-1.9, 3.4);
  ctx.lineTo(-1, 6.4);
  ctx.lineTo(-0.1, 3.4);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0.5, 3.4);
  ctx.lineTo(1.4, 6.4);
  ctx.lineTo(2.3, 3.4);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

/* ============================================================
   收集物
   ============================================================ */
function drawPeach(ctx, e, t, cam) {
  const cx = e.x + e.w / 2 - cam;
  const cy = e.y + e.h / 2 + Math.sin(e.t * 3) * 3;
  const s = 1 + Math.sin(e.t * 4) * 0.05;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.fillStyle = 'rgba(255,190,205,0.30)';
  ctx.beginPath();
  ctx.arc(0, 0, 15, 0, TAU);
  ctx.fill();
  const g = ctx.createRadialGradient(-3, -4, 1, 0, 0, 11);
  g.addColorStop(0, '#FFE3E7');
  g.addColorStop(0.45, '#FF9AA9');
  g.addColorStop(1, '#F2607C');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, -9);
  ctx.bezierCurveTo(10.5, -10, 12, 3, 0, 10.5);
  ctx.bezierCurveTo(-12, 3, -10.5, -10, 0, -9);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(200,60,90,0.40)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, -7);
  ctx.quadraticCurveTo(-2.2, 0, 0, 8.5);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.beginPath();
  ctx.ellipse(-3.6, -3.6, 2.2, 3.3, -0.5, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#4FA83C';
  ctx.beginPath();
  ctx.moveTo(0, -9);
  ctx.quadraticCurveTo(6, -16, 12.5, -12);
  ctx.quadraticCurveTo(6.5, -9, 0, -9);
  ctx.closePath();
  ctx.fill();
  // 描边
  ctx.strokeStyle = 'rgba(140,50,70,0.55)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, -9);
  ctx.bezierCurveTo(10.5, -10, 12, 3, 0, 10.5);
  ctx.bezierCurveTo(-12, 3, -10.5, -10, 0, -9);
  ctx.stroke();
  // 星芒
  sparkle(ctx, 8, -10 + Math.sin(e.t * 5) * 1.5, 3.2, 'rgba(255,255,255,0.9)');
  ctx.restore();
}

function drawJade(ctx, e, t, cam) {
  const cx = e.x + e.w / 2 - cam;
  const cy = e.y + e.h / 2 + Math.sin(e.t * 2.6) * 3.6;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.sin(e.t * 1.8) * 0.35);
  ctx.shadowColor = '#7BF1E2';
  ctx.shadowBlur = 13;
  ctx.fillStyle = '#5FE3D8';
  ctx.beginPath();
  ctx.moveTo(0, -11.5);
  ctx.lineTo(9.2, 0);
  ctx.lineTo(0, 11.5);
  ctx.lineTo(-9.2, 0);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(230,255,252,0.92)';
  ctx.beginPath();
  ctx.moveTo(0, -7.2);
  ctx.lineTo(5.6, 0);
  ctx.lineTo(0, 7.2);
  ctx.lineTo(-5.6, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2FB8C6';
  ctx.beginPath();
  ctx.moveTo(0, -3.6);
  ctx.lineTo(2.8, 0);
  ctx.lineTo(0, 3.6);
  ctx.lineTo(-2.8, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawHeartPickup(ctx, e, t, cam) {
  const cx = e.x + e.w / 2 - cam;
  const cy = e.y + e.h / 2 + Math.sin(e.t * 3.4) * 3;
  const s = 1 + Math.sin(e.t * 6) * 0.07;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.fillStyle = 'rgba(255,120,150,0.26)';
  ctx.beginPath();
  ctx.arc(0, 0, 15, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#FF5C7A';
  ctx.beginPath();
  ctx.moveTo(0, 8.5);
  ctx.bezierCurveTo(-12.5, -1, -7.5, -12, 0, -5.5);
  ctx.bezierCurveTo(7.5, -12, 12.5, -1, 0, 8.5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.78)';
  ctx.beginPath();
  ctx.ellipse(-3.6, -3.2, 1.8, 2.4, -0.4, 0, TAU);
  ctx.fill();
  ctx.restore();
}

/* ============================================================
   木箱 / 存档点 / 路牌 / 水帘洞
   ============================================================ */
function drawCrate(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y;
  const shake = Math.sin(e.t * 2.2) * 0.6;
  ctx.save();
  ctx.translate(x + 14, y + 14);
  ctx.rotate(shake * 0.008);
  ctx.translate(-14, -14);
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  rr(ctx, 2, 4, 28, 27, 4);
  ctx.fill();
  ctx.fillStyle = '#C68B4E';
  rr(ctx, 0, 0, 28, 28, 4);
  ctx.fill();
  ctx.fillStyle = '#E3B273';
  rr(ctx, 2.5, 2.5, 23, 5, 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(96,58,24,0.55)';
  ctx.lineWidth = 1.8;
  rr(ctx, 1, 1, 26, 26, 4);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(2.5, 14);
  ctx.lineTo(25.5, 14);
  ctx.moveTo(14, 2.5);
  ctx.lineTo(14, 25.5);
  ctx.stroke();
  ctx.fillStyle = '#7E4F20';
  for (const [px, py] of [[4, 4], [24, 4], [4, 24], [24, 24]]) {
    ctx.beginPath();
    ctx.arc(px, py, 1.4, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

function drawCheckpoint(ctx, e, t, cam) {
  const x = e.x - cam;
  const baseY = e.y + e.h;
  const poleX = x + 8;

  ctx.fillStyle = '#8E8577';
  rr(ctx, poleX - 10, baseY - 8, 22, 9, 3.5);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.2)';
  rr(ctx, poleX - 10, baseY - 8, 22, 3, 2);
  ctx.fill();

  ctx.fillStyle = '#8A5A2E';
  rr(ctx, poleX - 2.2, e.y + 2, 4.4, e.h - 8, 2);
  ctx.fill();
  ctx.fillStyle = '#B07C45';
  rr(ctx, poleX - 2, e.y + 2, 1.6, e.h - 8, 1);
  ctx.fill();

  if (e.active) {
    ctx.save();
    ctx.globalAlpha = 0.22 + Math.sin(e.t * 4) * 0.07;
    ctx.fillStyle = '#FFD54A';
    ctx.beginPath();
    ctx.arc(poleX, e.y + 18, 28, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  ctx.fillStyle = e.active ? '#FFD54A' : '#C9B48E';
  ctx.beginPath();
  ctx.arc(poleX, e.y + 1, 4.4, 0, TAU);
  ctx.fill();

  const wave = Math.sin(e.t * 5) * 3;
  ctx.fillStyle = e.active ? '#E5484D' : '#9AA0A6';
  ctx.beginPath();
  ctx.moveTo(poleX + 2, e.y + 6);
  ctx.quadraticCurveTo(poleX + 16, e.y + 8 + wave, poleX + 29, e.y + 14 + wave);
  ctx.quadraticCurveTo(poleX + 16, e.y + 21 - wave * 0.5, poleX + 2, e.y + 25);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = e.active ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.moveTo(poleX + 2, e.y + 6);
  ctx.quadraticCurveTo(poleX + 14, e.y + 8 + wave, poleX + 24, e.y + 12 + wave);
  ctx.quadraticCurveTo(poleX + 14, e.y + 10 + wave, poleX + 2, e.y + 10);
  ctx.closePath();
  ctx.fill();

  if (e.active) {
    // 金色小星
    for (let i = 0; i < 3; i++) {
      const ph = (e.t * 0.7 + i / 3) % 1;
      const sx = poleX + 6 + i * 9 + Math.sin(e.t * 2 + i) * 4;
      const sy = e.y + 8 - ph * 30;
      ctx.globalAlpha = (1 - ph) * 0.9;
      ctx.fillStyle = '#FFF3B0';
      ctx.beginPath();
      ctx.arc(sx, sy, 2, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}

function drawSign(ctx, e, t, cam) {
  const x = e.x - cam;
  const baseY = e.y;
  const wave = Math.sin(t * 2 + e.tx) * 0.6;

  ctx.fillStyle = '#8A5A2E';
  rr(ctx, x - 2.6, baseY - 40, 5.2, 40, 2);
  ctx.fill();

  const label = typeof e.text === 'string' ? e.text : tr(e.text);
  const lines = label.split('\n');
  ctx.font = `600 12.5px ${FONT}`;
  let tw = 0;
  for (const ln of lines) tw = Math.max(tw, ctx.measureText(ln).width);
  tw = Math.min(tw, 300);
  const bw = tw + 20;
  const lh = 16;
  const bh = 14 + lines.length * lh;
  const bx = x - bw / 2;
  const by = baseY - 42 - bh + wave;

  ctx.fillStyle = 'rgba(0,0,0,0.20)';
  rr(ctx, bx + 2, by + 3, bw, bh, 5);
  ctx.fill();
  ctx.fillStyle = '#F4DDB4';
  rr(ctx, bx, by, bw, bh, 5);
  ctx.fill();
  ctx.strokeStyle = '#A9763C';
  ctx.lineWidth = 2;
  rr(ctx, bx + 1, by + 1, bw - 2, bh - 2, 4);
  ctx.stroke();

  ctx.fillStyle = '#4A2F1A';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  lines.forEach((ln, k) => {
    ctx.fillText(ln, x, by + 8 + k * lh + lh / 2, bw - 12);
  });
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

function drawGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w, h = e.h;
  if (x > W + 160 || x + w < -160) return;
  const cx = x + w / 2;

  /* 洞内金光 */
  const ig = ctx.createRadialGradient(cx, y + h * 0.62, 4, cx, y + h * 0.62, w * 0.75);
  ig.addColorStop(0, 'rgba(255,240,180,0.98)');
  ig.addColorStop(0.35, 'rgba(196,150,80,0.92)');
  ig.addColorStop(0.75, 'rgba(92,66,44,0.95)');
  ig.addColorStop(1, 'rgba(48,34,24,0.96)');
  ctx.fillStyle = ig;
  ctx.beginPath();
  ctx.moveTo(x + 12, y + h + 2);
  ctx.lineTo(x + 12, y + 66);
  ctx.quadraticCurveTo(cx, y + 2, x + w - 12, y + 66);
  ctx.lineTo(x + w - 12, y + h + 2);
  ctx.closePath();
  ctx.fill();

  /* 水帘 */
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + 12, y + h + 2);
  ctx.lineTo(x + 12, y + 66);
  ctx.quadraticCurveTo(cx, y + 2, x + w - 12, y + 66);
  ctx.lineTo(x + w - 12, y + h + 2);
  ctx.closePath();
  ctx.clip();
  const wg = ctx.createLinearGradient(0, y + 30, 0, y + h);
  wg.addColorStop(0, 'rgba(196,236,255,0.55)');
  wg.addColorStop(0.55, 'rgba(140,206,240,0.46)');
  wg.addColorStop(1, 'rgba(210,242,255,0.62)');
  ctx.fillStyle = wg;
  ctx.fillRect(x + 6, y + 10, w - 12, h);
  for (let i = 0; i < 16; i++) {
    const lx = x + 14 + (i * (w - 28)) / 15;
    const ph = (t * 0.85 + i * 0.29) % 1;
    const wob = Math.sin(t * 3 + i * 0.8) * 1.8;
    const y0 = y + 26 + ph * 70;
    ctx.strokeStyle = `rgba(255,255,255,${0.34 + 0.5 * (1 - ph)})`;
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(lx + wob, y0);
    ctx.lineTo(lx + wob * 1.4, y0 + 56);
    ctx.stroke();
  }
  // 顶部垂落的水帘亮边
  ctx.strokeStyle = 'rgba(255,255,255,0.8)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 14, y + 62);
  ctx.quadraticCurveTo(cx, y + 2, x + w - 14, y + 62);
  ctx.stroke();
  ctx.restore();

  /* 洞口岩石拱门 */
  ctx.save();
  ctx.lineWidth = 13;
  ctx.strokeStyle = '#7A6455';
  ctx.beginPath();
  ctx.moveTo(x + 5, y + h);
  ctx.lineTo(x + 5, y + 66);
  ctx.quadraticCurveTo(cx, y - 14, x + w - 5, y + 66);
  ctx.lineTo(x + w - 5, y + h);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.moveTo(x + 2, y + 60);
  ctx.quadraticCurveTo(cx, y - 22, x + w - 2, y + 60);
  ctx.stroke();
  ctx.restore();

  /* 两盏红灯笼 */
  for (const lx of [x + 16, x + w - 16]) {
    const swayL = Math.sin(t * 2 + lx) * 2.5;
    ctx.strokeStyle = 'rgba(50,34,20,0.8)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(lx, y + 44);
    ctx.lineTo(lx + swayL, y + 58);
    ctx.stroke();
    const lg = ctx.createRadialGradient(lx + swayL, y + 68, 2, lx + swayL, y + 68, 22);
    lg.addColorStop(0, 'rgba(255,170,90,0.55)');
    lg.addColorStop(1, 'rgba(255,170,90,0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.arc(lx + swayL, y + 68, 22, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#E23C42';
    ctx.beginPath();
    ctx.ellipse(lx + swayL, y + 68, 7, 9, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = '#FFD24A';
    ctx.fillRect(lx + swayL - 3.5, y + 57, 7, 2.5);
    ctx.fillRect(lx + swayL - 3.5, y + 76, 7, 2.5);
  }

  /* 洞口青苔 */
  ctx.fillStyle = '#4E9E56';
  for (let i = 0; i < 8; i++) {
    const k = i / 7;
    const mx = x + 8 + k * (w - 16);
    const my = y + 62 - Math.sin(k * Math.PI) * 46;
    ctx.beginPath();
    ctx.arc(mx, my, 5 + Math.sin(i * 2.1) * 2, 0, TAU);
    ctx.fill();
  }

  /* 底部水花 */
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.6 + i * 0.2) % 1;
    ctx.globalAlpha = (1 - ph) * 0.5;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(cx - 34 + i * 17, y + h - 4 - ph * 12, 9 + ph * 8, 4 + ph * 3, 0, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  /* 匾额文字 */
  ctx.save();
  const glabel = trs('goal.label');
  ctx.font = `800 ${getLang() === 'en' ? 17 : 22}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const ty = y - 26 + Math.sin(t * 2) * 3;
  ctx.lineWidth = 5;
  ctx.strokeStyle = 'rgba(60,34,10,0.72)';
  ctx.strokeText(glabel, cx, ty);
  const tg = ctx.createLinearGradient(0, ty - 14, 0, ty + 14);
  tg.addColorStop(0, '#FFF3B0');
  tg.addColorStop(0.5, '#FFD34D');
  tg.addColorStop(1, '#E8A020');
  ctx.fillStyle = tg;
  ctx.fillText(glabel, cx, ty);
  ctx.restore();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  /* 门口光点 */
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.5 + i * 0.2) % 1;
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.7;
    ctx.fillStyle = '#FFF6C8';
    ctx.beginPath();
    ctx.arc(cx + Math.sin(t * 1.4 + i * 2) * 26, y + h - 30 - ph * 90, 2.2, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawMover(ctx, m, t, cam) {
  const x = m.x - cam, y = m.y, w = m.w, h = m.h;
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  rr(ctx, x + 2, y + 5, w, h, 7);
  ctx.fill();
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#FFFFFF');
  g.addColorStop(1, '#C9E4F5');
  ctx.fillStyle = g;
  rr(ctx, x, y, w, h, 7);
  ctx.fill();
  ctx.fillStyle = 'rgba(150,200,232,0.5)';
  rr(ctx, x + 6, y + h - 5, w - 12, 4, 2);
  ctx.fill();
  const n = Math.max(2, Math.round(w / 34));
  ctx.fillStyle = '#FFFFFF';
  for (let i = 0; i < n; i++) {
    const px = x + ((i + 0.5) * w) / n;
    ctx.beginPath();
    ctx.arc(px, y + 2, 7, 0, TAU);
    ctx.fill();
  }
}

/* ============================================================
   汇总绘制
   ============================================================ */

/* ============================================================
   NPC 与序幕小猴（每个都有动作：晃、跳、挥手、眨眼）
   ============================================================ */
function drawKidArt(ctx, x, feetY, sc, t, phase, cheer) {
  ctx.save();
  ctx.translate(x, feetY);
  ctx.scale(sc, sc);
  const bounce = Math.abs(Math.sin(t * 3 + phase)) * (cheer ? 4.5 : 1.6);
  ctx.translate(0, -bounce);
  // 尾巴
  ctx.lineCap = 'round';
  for (const [col, lw] of [[INK, 4], ['#C08A50', 2]]) {
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(-5, -9);
    ctx.quadraticCurveTo(-13, -11, -11, -18 + Math.sin(t * 5 + phase) * 2.5);
    ctx.stroke();
  }
  // 身体
  oEllipse(ctx, 0, -9.5, 6.6, 7.2, '#B07A44', INK, 1.2);
  oEllipse(ctx, 0.4, -8.4, 3.6, 4.2, '#EBC48F', null);
  // 胳膊（举起来欢呼 / 垂下摆动）
  const armA = cheer ? -1.9 + Math.sin(t * 9 + phase) * 0.35 : 0.5 + Math.sin(t * 2.4 + phase) * 0.4;
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(side * 5.4, -12.5);
    ctx.rotate(side * armA * 0.8 + side * 0.3);
    oRR(ctx, -1.7, -0.8, 3.4, 8.6, 1.7, '#B07A44', INK, 1);
    ctx.restore();
  }
  // 头
  oCircle(ctx, -6.6, -18.6, 2.6, '#B07A44', INK, 1);
  oCircle(ctx, 7.2, -18.6, 2.6, '#B07A44', INK, 1);
  oCircle(ctx, 0.4, -18, 7.6, '#B07A44', INK, 1.3);
  ctx.beginPath();
  ctx.ellipse(1.4, -17.2, 5.2, 5.4, 0, 0, TAU);
  ctx.fillStyle = SKIN;
  ctx.fill();
  // 眼睛
  ctx.fillStyle = '#2B1A0E';
  ctx.beginPath();
  ctx.arc(0.4, -18.2, 1.15, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(3.8, -18.2, 1.15, 0, TAU);
  ctx.fill();
  // 嘴（欢呼时张大）
  ctx.fillStyle = cheer ? '#8A3A2A' : 'rgba(0,0,0,0)';
  if (cheer) {
    ctx.beginPath();
    ctx.ellipse(2.2, -14.4, 2, 1.5, 0, 0, TAU);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#8A4B2A';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(2, -15.6, 1.6, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
  ctx.restore();
}

function drawElderArt(ctx, x, feetY, t, phase) {
  ctx.save();
  ctx.translate(x, feetY);
  // 拐杖
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.4;
  ctx.lineCap = 'round';
  if (true) {
    const wob = Math.sin(t * 1.6 + phase) * 1.5;
    ctx.beginPath();
    ctx.moveTo(11, 1);
    ctx.lineTo(9 + wob, -34);
    ctx.stroke();
    ctx.strokeStyle = '#A9763C';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(11, 1);
    ctx.lineTo(9 + wob, -34);
    ctx.stroke();
  }
  // 身体（佝偻）
  ctx.save();
  ctx.rotate(0.12 + Math.sin(t * 1.4 + phase) * 0.03);
  oEllipse(ctx, 0, -13, 8.4, 9.6, '#9C8367', INK, 1.3);
  oEllipse(ctx, -1, -11, 5, 5.6, '#E4D3BC', null);
  // 头
  oCircle(ctx, 2, -27, 7.8, '#9C8367', INK, 1.3);
  ctx.beginPath();
  ctx.ellipse(3.4, -26, 5.2, 5.4, 0, 0, TAU);
  ctx.fillStyle = SKIN;
  ctx.fill();
  // 白眉白须
  ctx.strokeStyle = '#F4F1E8';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-1, -30.4);
  ctx.quadraticCurveTo(1, -32.4, 3, -30.6);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(3, -22.6);
  ctx.quadraticCurveTo(4, -14, 1 + Math.sin(t * 2 + phase), -6);
  ctx.stroke();
  // 眼睛（笑眯眯）
  ctx.strokeStyle = '#2B1A0E';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(1.2, -26.6, 1.8, 1.15 * Math.PI, 1.85 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(4.8, -26.6, 1.8, 1.15 * Math.PI, 1.85 * Math.PI);
  ctx.stroke();
  // 挥手
  const wave = Math.sin(t * 6 + phase) * 0.5;
  ctx.save();
  ctx.translate(-7, -19);
  ctx.rotate(-1.1 + wave);
  oRR(ctx, -1.7, 0, 3.4, 10, 1.7, '#9C8367', INK, 1);
  ctx.restore();
  ctx.restore();
  ctx.restore();
}

function drawTudiArt(ctx, x, feetY, t, phase) {
  ctx.save();
  ctx.translate(x, feetY);
  const nod = Math.sin(t * 2 + phase) * 0.06;
  // 木杖
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-12, 1);
  ctx.lineTo(-13, -30);
  ctx.stroke();
  ctx.strokeStyle = '#B98A4E';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-12, 1);
  ctx.lineTo(-13, -30);
  ctx.stroke();
  // 袍子
  ctx.beginPath();
  ctx.moveTo(-7, 0);
  ctx.quadraticCurveTo(-9, -16, -5, -22);
  ctx.lineTo(6, -22);
  ctx.quadraticCurveTo(10, -15, 8, 0);
  ctx.closePath();
  ctx.fillStyle = '#C8A24A';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.3;
  ctx.stroke();
  // 腰带
  oRR(ctx, -7.4, -14, 15, 3.6, 1.8, '#8A3A2A', INK, 1);
  // 头
  ctx.save();
  ctx.translate(0, -22);
  ctx.rotate(nod);
  oCircle(ctx, 0, -7, 6.6, SKIN, INK, 1.2);
  // 白须
  ctx.fillStyle = '#F4F1E8';
  ctx.beginPath();
  ctx.moveTo(-4, -4.6);
  ctx.quadraticCurveTo(0, -6.4, 4, -4.6);
  ctx.quadraticCurveTo(2.4, 5, 0, 6.4);
  ctx.quadraticCurveTo(-2.4, 5, -4, -4.6);
  ctx.closePath();
  ctx.fill();
  // 帽子
  oRR(ctx, -8, -16.5, 16, 4.6, 2, '#3C3A46', INK, 1);
  oRR(ctx, -4.6, -21, 9.2, 6, 2, '#4A4856', INK, 1);
  // 眼睛
  ctx.fillStyle = '#2B1A0E';
  ctx.beginPath();
  ctx.arc(-2.4, -8.6, 1.1, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(2.4, -8.6, 1.1, 0, TAU);
  ctx.fill();
  ctx.restore();
  ctx.restore();
}

/* 文字气泡（自动换行，左右留白） */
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

function drawNpc(ctx, e, t, cam, world) {
  const x = e.x - cam, y = e.y;
  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.ellipse(x, y + 1, 12, 4, 0, 0, TAU);
  ctx.fill();
  ctx.restore();

  if (e.variant === 'turtle') drawTurtleArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'elder') drawElderArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'tudi') drawTudiArt(ctx, x, y, t, e.seed * 6);
  else drawKidArt(ctx, x, y, 1, t, e.seed * 6, e.variant === 'kid_cheer');

  // 玩家靠近时说话
  const p = world.player;
  const d = Math.hypot((p.x + p.w / 2) - x, (p.y + p.h / 2) - y);
  const near = d < 110 && !p.dead;
  e.bubble = near ? Math.min(1, (e.bubble || 0) + 0.12) : Math.max(0, (e.bubble || 0) - 0.1);
  if (e.bubble > 0.02 && e.lines) {
    drawSpeechBubble(ctx, x, y - 46, tr(e.lines), e.bubble);
  }
}

export function drawEntities(ctx, world, t) {
  const cam = world.cam.x;
  const uw = world.theme === 'underwater';
  for (const m of world.movers) {
    if (uw) drawShellMover(ctx, m, t, cam);
    else drawMover(ctx, m, t, cam);
  }

  for (const e of world.entities) {
    if (e.kind === 'deco') continue;
    const margin = e.kind === 'goal' ? 200 : 80;
    if (e.x + e.w < cam - margin || e.x > cam + W + margin) continue;
    switch (e.kind) {
      case 'walker': uw ? drawCrab(ctx, e, t, cam) : drawWalker(ctx, e, t, cam); break;
      case 'flyer': uw ? drawJelly(ctx, e, t, cam) : drawFlyer(ctx, e, t, cam); break;
      case 'peach': uw ? drawPearl(ctx, e, t, cam) : drawPeach(ctx, e, t, cam); break;
      case 'jade': drawJade(ctx, e, t, cam); break;
      case 'heart': drawHeartPickup(ctx, e, t, cam); break;
      case 'crate': uw ? drawChest(ctx, e, t, cam) : drawCrate(ctx, e, t, cam); break;
      case 'checkpoint': drawCheckpoint(ctx, e, t, cam); break;
      case 'goal': uw ? drawPalace(ctx, e, t, cam) : drawGoal(ctx, e, t, cam); break;
      case 'sign': uw ? drawStele(ctx, e, t, cam) : drawSign(ctx, e, t, cam); break;
      case 'npc': drawNpc(ctx, e, t, cam, world); break;
      case 'player': drawPlayer(ctx, e, t, cam); break;
    }
  }

  // 玩家单独存在 world.player（不在 entities 里），放在最上层绘制
  if (world.player) drawPlayer(ctx, world.player, t, cam);
}

export function drawPopups(ctx, world) {
  ctx.save();
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const f of world.popups) {
    const k = 1 - f.t / f.life;
    ctx.globalAlpha = Math.min(1, k * 1.7);
    const x = f.x - world.cam.x, y = f.y;
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(46,26,10,0.75)';
    ctx.strokeText(f.text, x, y);
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, x, y);
  }
  ctx.restore();
}


/* ============================================================
   开场序幕（4 幕，画在 canvas 上）
   ============================================================ */
function pose(o) {
  return Object.assign({
    runPhase: 0, animT: 0, vx: 0, onGround: true, vy: 0, attackT: -1,
    blink: 0, hitFlash: 0, forceAng: null, sx: 1, sy: 1,
  }, o);
}

function drawWaterfallScene(ctx, cx, baseY, w, h, t, glow) {
  // 岩石拱门
  ctx.save();
  ctx.lineWidth = 16;
  ctx.strokeStyle = '#7A6455';
  ctx.beginPath();
  ctx.moveTo(cx - w / 2, baseY);
  ctx.lineTo(cx - w / 2, baseY - h + 66);
  ctx.quadraticCurveTo(cx, baseY - h - 18, cx + w / 2, baseY - h + 66);
  ctx.lineTo(cx + w / 2, baseY);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.beginPath();
  ctx.moveTo(cx - w / 2 - 3, baseY - h + 60);
  ctx.quadraticCurveTo(cx, baseY - h - 26, cx + w / 2 + 3, baseY - h + 60);
  ctx.stroke();
  // 洞内
  if (glow) {
    const rg = ctx.createRadialGradient(cx, baseY - h * 0.5, 4, cx, baseY - h * 0.5, w * 0.8);
    rg.addColorStop(0, 'rgba(255,238,170,0.95)');
    rg.addColorStop(0.5, 'rgba(150,110,60,0.85)');
    rg.addColorStop(1, 'rgba(40,28,20,0.9)');
    ctx.fillStyle = rg;
  } else {
    ctx.fillStyle = 'rgba(44,34,26,0.75)';
  }
  ctx.beginPath();
  ctx.moveTo(cx - w / 2 + 8, baseY);
  ctx.lineTo(cx - w / 2 + 8, baseY - h + 64);
  ctx.quadraticCurveTo(cx, baseY - h - 8, cx + w / 2 - 8, baseY - h + 64);
  ctx.lineTo(cx + w / 2 - 8, baseY);
  ctx.closePath();
  ctx.fill();
  // 水帘
  const wg = ctx.createLinearGradient(0, baseY - h + 20, 0, baseY);
  wg.addColorStop(0, 'rgba(196,236,255,0.55)');
  wg.addColorStop(1, 'rgba(210,242,255,0.35)');
  ctx.fillStyle = wg;
  ctx.beginPath();
  ctx.moveTo(cx - w / 2 + 10, baseY);
  ctx.lineTo(cx - w / 2 + 10, baseY - h + 62);
  ctx.quadraticCurveTo(cx, baseY - h - 8, cx + w / 2 - 10, baseY - h + 62);
  ctx.lineTo(cx + w / 2 - 10, baseY);
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 16; i++) {
    const lx = cx - w / 2 + 20 + (i * (w - 40)) / 15;
    const ph = (t * 0.9 + i * 0.31) % 1;
    const wob = Math.sin(t * 3 + i * 0.7) * 1.8;
    ctx.strokeStyle = `rgba(255,255,255,${0.25 + 0.45 * (1 - ph)})`;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(lx + wob, baseY - h + 46 + ph * 60);
    ctx.lineTo(lx + wob * 1.3, baseY - h + 110 + ph * 60);
    ctx.stroke();
  }
  // 水雾 + 池子
  ctx.fillStyle = 'rgba(150,215,240,0.75)';
  ctx.beginPath();
  ctx.ellipse(cx, baseY, w * 0.62, 12, 0, 0, TAU);
  ctx.fill();
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.7 + i * 0.25) % 1;
    ctx.globalAlpha = (1 - ph) * 0.5;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(cx - 30 + i * 20, baseY - 6 - ph * 16, 10 + ph * 8, 5 + ph * 3, 0, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

/* ============================================================
   水下主题：东海龙宫（背景 / 瓦片 / 生物 / 装饰 / 特效）
   ============================================================ */
function drawUnderwaterBg(ctx, t, camX) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2FA6C9');
  g.addColorStop(0.26, '#1478A0');
  g.addColorStop(0.6, '#0A4A6B');
  g.addColorStop(1, '#04263C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  /* 水面波光 + 光柱 */
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sg = ctx.createLinearGradient(0, 0, 0, 120);
  sg.addColorStop(0, 'rgba(190,245,255,0.5)');
  sg.addColorStop(1, 'rgba(190,245,255,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(0, 0, W, 120);
  ctx.strokeStyle = 'rgba(220,250,255,0.3)';
  ctx.lineWidth = 2;
  for (let k = 0; k < 3; k++) {
    ctx.beginPath();
    for (let x = -10; x <= W + 10; x += 14) {
      const y = 12 + k * 13 + Math.sin((x + camX * 0.3 + t * 70) * 0.02 + k) * 4;
      if (x === -10) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  for (let i = 0; i < 6; i++) {
    const bx = (((i * 190 - camX * 0.25) % (W + 320)) + W + 320) % (W + 320) - 160;
    const sway = Math.sin(t * 0.5 + i) * 24;
    const wTop = 44 + (i % 3) * 18;
    const lg = ctx.createLinearGradient(0, 0, 0, H * 0.9);
    lg.addColorStop(0, 'rgba(190,250,255,0.22)');
    lg.addColorStop(1, 'rgba(190,250,255,0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(bx + sway, 0);
    ctx.lineTo(bx + sway + wTop, 0);
    ctx.lineTo(bx + wTop * 2.6 + sway * 2 + 130, H * 0.9);
    ctx.lineTo(bx + wTop * 1.5 + sway * 2 + 30, H * 0.9);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  /* 远处礁山（视差） */
  ridge(ctx, camX * 0.08, 402, 150, '#0F5C7E', 1.3, 0.0034, 0.85);
  ridge(ctx, camX * 0.18, 466, 130, '#0B4A66', 2.7, 0.0050, 0.92);
  ridge(ctx, camX * 0.32, 530, 96, '#083A52', 4.1, 0.0072, 0.96);

  /* 鱼群剪影 */
  for (let sIdx = 0; sIdx < 3; sIdx++) {
    const dir = sIdx % 2 ? 1 : -1;
    const sp = 24 + sIdx * 16;
    const span = W + 460;
    const baseX = (((t * sp * dir + sIdx * 460 - camX * 0.5) % span) + span) % span - 230;
    const baseY = 140 + sIdx * 96 + Math.sin(t * 0.8 + sIdx) * 14;
    ctx.fillStyle = 'rgba(7,38,58,0.5)';
    for (let k = 0; k < 7; k++) {
      const fx = baseX + k * 26 - (dir > 0 ? 0 : 160);
      const fy = baseY + Math.sin(t * 3 + k * 0.7 + sIdx) * 7 + (k % 2) * 10;
      ctx.beginPath();
      ctx.ellipse(fx, fy, 9, 4, 0, 0, TAU);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(fx - 8 * dir, fy);
      ctx.lineTo(fx - 16 * dir, fy - 5);
      ctx.lineTo(fx - 16 * dir, fy + 5);
      ctx.closePath();
      ctx.fill();
    }
  }

  /* 上升气泡 */
  for (let i = 0; i < 26; i++) {
    const sd = hash(i, 5);
    const sp = 16 + sd * 34;
    const y = H - ((t * sp + sd * 620) % (H + 90));
    const x = (((i * 137 + sd * 220 - camX * 0.4) % (W + 60)) + W + 60) % (W + 60) - 30;
    const r = 2 + sd * 3.6;
    ctx.strokeStyle = 'rgba(220,250,255,0.42)';
    ctx.fillStyle = 'rgba(200,245,255,0.14)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(x + Math.sin(t * 2 + i) * 6, y, r, 0, TAU);
    ctx.fill();
    ctx.stroke();
  }

  /* 海底暗角 */
  const vg = ctx.createLinearGradient(0, H * 0.62, 0, H);
  vg.addColorStop(0, 'rgba(3,22,36,0)');
  vg.addColorStop(1, 'rgba(3,22,36,0.55)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, H * 0.62, W, H * 0.38);
}

function drawSandTile(ctx, px, py, tx, ty, world) {
  const open = world.tile(tx, ty - 1) === ' ';
  if (open) {
    const g = ctx.createLinearGradient(0, py - 4, 0, py + T);
    g.addColorStop(0, '#EBD2A0');
    g.addColorStop(0.35, '#D3B279');
    g.addColorStop(1, '#A8854E');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(px, py + T);
    ctx.lineTo(px, py + 11);
    ctx.quadraticCurveTo(px + T * 0.5, py - 5 + Math.sin(tx * 1.7) * 2, px + T, py + 11);
    ctx.lineTo(px + T, py + T);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,248,220,0.5)';
    ctx.beginPath();
    ctx.ellipse(px + T * 0.5, py + 8, T * 0.38, 3, 0, 0, TAU);
    ctx.fill();
  } else {
    const g = ctx.createLinearGradient(0, py, 0, py + T);
    g.addColorStop(0, '#C9A76A');
    g.addColorStop(1, '#96733F');
    ctx.fillStyle = g;
    ctx.fillRect(px, py, T, T);
  }
  ctx.fillStyle = 'rgba(110,80,40,0.32)';
  ctx.beginPath();
  ctx.arc(px + 7 + ((tx * 13) % 15), py + 17 + ((ty * 7) % 8), 1.7, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(px + 21 + ((tx * 7) % 8), py + 25 + ((ty * 5) % 5), 1.3, 0, TAU);
  ctx.fill();
}

function drawReefTile(ctx, px, py, tx, ty) {
  const g = ctx.createLinearGradient(0, py, 0, py + T);
  g.addColorStop(0, '#33586A');
  g.addColorStop(1, '#1B3242');
  ctx.fillStyle = g;
  ctx.fillRect(px, py, T, T);
  ctx.strokeStyle = 'rgba(8,24,34,0.55)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(px + ((tx * 11) % 20), py);
  ctx.lineTo(px + 6 + ((tx * 5) % 18), py + T);
  ctx.stroke();
  ctx.fillStyle = 'rgba(120,190,200,0.14)';
  ctx.beginPath();
  ctx.ellipse(px + T * 0.5, py + 8, T * 0.36, 4, 0, 0, TAU);
  ctx.fill();
  if ((tx * 7 + ty * 3) % 5 === 0) {
    ctx.fillStyle = 'rgba(240,138,155,0.6)';
    ctx.beginPath();
    ctx.arc(px + 10 + ((tx * 3) % 12), py + 14 + ((ty * 5) % 10), 2.6, 0, TAU);
    ctx.fill();
  }
}

function drawCoralPlank(ctx, px, py) {
  const g = ctx.createLinearGradient(0, py, 0, py + 14);
  g.addColorStop(0, '#FFC0CB');
  g.addColorStop(1, '#E2708A');
  ctx.fillStyle = g;
  rr(ctx, px, py, T, 13, 6);
  ctx.fill();
  ctx.strokeStyle = 'rgba(120,40,60,0.55)';
  ctx.lineWidth = 1.3;
  ctx.stroke();
  ctx.fillStyle = '#FFD9E2';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(px + 8 + i * 9, py + 3, 2.6, 0, TAU);
    ctx.fill();
  }
}

function drawUrchin(ctx, px, py) {
  const cx = px + T / 2;
  const by = py + T - 4;
  ctx.fillStyle = 'rgba(10,30,45,0.35)';
  ctx.beginPath();
  ctx.ellipse(cx, by + 3, 13, 4, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = '#6E2E7A';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const a = Math.PI + (i / 8) * Math.PI;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 7, by - 4 + Math.sin(a) * 7);
    ctx.lineTo(cx + Math.cos(a) * 15, by - 4 + Math.sin(a) * 15);
    ctx.stroke();
  }
  oCircle(ctx, cx, by - 4, 9.5, '#8E3EA0', INK, 1.4);
  oCircle(ctx, cx - 3, by - 7, 3, '#B96BC7', null);
  oCircle(ctx, cx + 3, by - 3, 1.5, '#2B1440', null);
  oCircle(ctx, cx - 3.4, by, 1.5, '#2B1440', null);
}

function drawAbyss(ctx, px, py, tx, ty, world, t) {
  const g = ctx.createLinearGradient(0, py, 0, py + T);
  g.addColorStop(0, 'rgba(6,32,52,0.9)');
  g.addColorStop(1, 'rgba(2,14,26,0.98)');
  ctx.fillStyle = g;
  ctx.fillRect(px, py, T, T);
  if (world.tile(tx, ty - 1) !== '~') {
    ctx.fillStyle = 'rgba(120,220,240,0.22)';
    ctx.beginPath();
    ctx.moveTo(px, py + 4);
    ctx.quadraticCurveTo(px + T / 2, py - 3 + Math.sin(t * 2 + tx) * 2, px + T, py + 4);
    ctx.lineTo(px + T, py + 9);
    ctx.quadraticCurveTo(px + T / 2, py + 3, px, py + 9);
    ctx.closePath();
    ctx.fill();
  }
  const ph = (t * 0.5 + tx * 0.13) % 1;
  ctx.fillStyle = 'rgba(180,235,255,0.3)';
  ctx.beginPath();
  ctx.arc(px + 10 + ((tx * 7) % 12), py + T - ph * T, 1.6, 0, TAU);
  ctx.fill();
}

function drawUnderwaterTiles(ctx, world, t) {
  const cam = world.cam.x;
  const x0 = Math.max(0, Math.floor(cam / T) - 1);
  const x1 = Math.min(world.w - 1, Math.floor((cam + W) / T) + 1);
  for (let ty = 0; ty < world.h; ty++) {
    for (let tx = x0; tx <= x1; tx++) {
      const c = world.grid[ty][tx];
      if (c === ' ') continue;
      const px = tx * T - cam, py = ty * T;
      if (c === 'G') drawSandTile(ctx, px, py, tx, ty, world);
      else if (c === '#') drawReefTile(ctx, px, py, tx, ty);
      else if (c === '=') drawCoralPlank(ctx, px, py);
      else if (c === '^') drawUrchin(ctx, px, py);
      else if (c === '~') drawAbyss(ctx, px, py, tx, ty, world, t);
    }
  }
}

function drawSeaweed(ctx, x, y, t, seed, h) {
  const sway = Math.sin(t * 1.3 + seed) * 5;
  for (let b = -1; b <= 1; b++) {
    ctx.strokeStyle = b === 0 ? '#2F9E6B' : '#237C55';
    ctx.lineWidth = 5 - Math.abs(b) * 1.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + b * 7, y);
    ctx.bezierCurveTo(x + b * 7 + sway, y - h * 0.4, x + b * 7 - sway * 1.4, y - h * 0.75, x + b * 7 + sway * 1.8, y - h);
    ctx.stroke();
  }
}

function drawCoralArt(ctx, x, y, t, seed) {
  const sway = Math.sin(t * 0.9 + seed) * 2.5;
  const branches = [[-10, -34], [0, -44], [11, -30]];
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  for (const [dx, dy] of branches) {
    ctx.strokeStyle = '#E2708A';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + dx * 0.4 + sway, y + dy * 0.5, x + dx + sway, y + dy);
    ctx.stroke();
  }
  ctx.fillStyle = '#FFC0CB';
  for (const [dx, dy] of branches) {
    ctx.beginPath();
    ctx.arc(x + dx + sway, y + dy, 4.4, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#F2A65A';
  ctx.beginPath();
  ctx.arc(x - 14 + sway, y - 26, 3, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 15 + sway, y - 22, 3, 0, TAU);
  ctx.fill();
}

function drawUnderwaterDecos(ctx, world, t) {
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'deco') continue;
    const x = e.x - cam;
    if (x < -140 || x > W + 140) continue;
    if (e.variant === 'tree') drawSeaweed(ctx, x, e.y, t, (e.seed || 0) * 6, 46 + (e.seed || 0) * 26);
    else if (e.variant === 'bamboo') drawCoralArt(ctx, x, e.y, t, (e.seed || 0) * 6);
    else {
      ctx.fillStyle = '#2B4A5C';
      ctx.beginPath();
      ctx.moveTo(x - 18, e.y + 1);
      ctx.quadraticCurveTo(x - 12, e.y - 20, x, e.y - 22);
      ctx.quadraticCurveTo(x + 14, e.y - 18, x + 19, e.y + 1);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(140,210,220,0.16)';
      ctx.beginPath();
      ctx.ellipse(x - 4, e.y - 12, 7, 4, -0.4, 0, TAU);
      ctx.fill();
    }
  }
}

/* ---------- 水下生物 ---------- */
function drawCrab(ctx, e, t, cam) {
  const x = e.x - cam + e.w / 2;
  const y = e.y + e.h;
  const face = e.dir >= 0 ? 1 : -1;
  const bob = Math.abs(Math.sin(t * 6 + (e.seed || 0) * 4)) * 2;
  ctx.save();
  ctx.globalAlpha = 0.2;
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.ellipse(x, y + 1, 15, 4.5, 0, 0, TAU);
  ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(face, 1);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const ph = Math.sin(t * 9 + i * 1.3 + (e.seed || 0)) * 2;
    for (const sgn of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sgn * 7, -8);
      ctx.lineTo(sgn * (15 + i * 1.5), -3 + ph * sgn);
      ctx.lineTo(sgn * (17 + i * 1.5), 2);
      ctx.stroke();
    }
  }
  for (const sgn of [-1, 1]) {
    const lift = Math.sin(t * 5 + (sgn > 0 ? 0 : 1.4)) * 3;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(sgn * 9, -14);
    ctx.lineTo(sgn * 18, -22 + lift);
    ctx.stroke();
    oCircle(ctx, sgn * 21, -25 + lift, 6.4, '#E4572E', INK, 1.5);
    ctx.fillStyle = '#FFD9C0';
    ctx.beginPath();
    ctx.arc(sgn * 21, -25 + lift, 2.6, 0.2, Math.PI - 0.2);
    ctx.fill();
  }
  oEllipse(ctx, 0, -12, 13.5, 9.4, '#E4572E', INK, 1.6);
  oEllipse(ctx, 0, -14, 8.5, 4.4, '#F27C52', null);
  for (const sgn of [-1, 1]) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(sgn * 5, -20);
    ctx.lineTo(sgn * 5, -26);
    ctx.stroke();
    oCircle(ctx, sgn * 5, -28, 3.1, '#FFFFFF', INK, 1.2);
    ctx.fillStyle = '#20130A';
    ctx.beginPath();
    ctx.arc(sgn * 5.6, -28, 1.5, 0, TAU);
    ctx.fill();
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, -9, 4, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();
  ctx.restore();
}

function drawJelly(ctx, e, t, cam) {
  const x = e.x - cam + e.w / 2;
  const cy = e.y + e.h * 0.45 + Math.sin(t * 2.2 + (e.seed || 0) * 6) * 5;
  const pulse = 1 + Math.sin(t * 3 + (e.seed || 0) * 6) * 0.07;
  ctx.save();
  ctx.translate(x, cy);
  ctx.globalCompositeOperation = 'lighter';
  const gg = ctx.createRadialGradient(0, 0, 2, 0, 0, 34);
  gg.addColorStop(0, 'rgba(196,160,255,0.35)');
  gg.addColorStop(1, 'rgba(196,160,255,0)');
  ctx.fillStyle = gg;
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, TAU);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(x, cy);
  ctx.strokeStyle = 'rgba(214,186,255,0.85)';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  for (let i = -2; i <= 2; i++) {
    const bx = i * 6;
    ctx.beginPath();
    ctx.moveTo(bx, 8);
    ctx.bezierCurveTo(bx + Math.sin(t * 3 + i) * 6, 18, bx - Math.sin(t * 3 + i) * 6, 26, bx + Math.sin(t * 2 + i) * 5, 34);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(-17 * pulse, 8);
  ctx.bezierCurveTo(-18 * pulse, -14, 18 * pulse, -14, 17 * pulse, 8);
  ctx.quadraticCurveTo(8 * pulse, 3, 0, 8);
  ctx.quadraticCurveTo(-8 * pulse, 13, -17 * pulse, 8);
  ctx.closePath();
  ctx.fillStyle = 'rgba(196,160,255,0.82)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(120,90,190,0.9)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.beginPath();
  ctx.ellipse(-5, -3, 6, 4, -0.4, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#2A1B45';
  ctx.beginPath();
  ctx.arc(-4, 1, 1.6, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(4, 1, 1.6, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawPearl(ctx, e, t, cam) {
  const x = e.x - cam + e.w / 2;
  const y = e.y + e.h / 2 + Math.sin(t * 3 + (e.seed || 0) * 5) * 3;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, 2, x, y, 20);
  g.addColorStop(0, 'rgba(255,255,255,0.55)');
  g.addColorStop(1, 'rgba(200,236,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, 20, 0, TAU);
  ctx.fill();
  ctx.restore();
  const bg = ctx.createRadialGradient(x - 3, y - 4, 1, x, y, 10);
  bg.addColorStop(0, '#FFFFFF');
  bg.addColorStop(0.6, '#F2E4F7');
  bg.addColorStop(1, '#CDBBE6');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(x, y, 9, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(110,86,150,0.7)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.beginPath();
  ctx.arc(x - 3, y - 3.4, 2.4, 0, TAU);
  ctx.fill();
}

function drawChest(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w, h = e.h;
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  rr(ctx, x + 2, y + h - 3, w, 5, 2);
  ctx.fill();
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#A9713C');
  g.addColorStop(1, '#7A4A22');
  ctx.fillStyle = g;
  rr(ctx, x + 1, y + 8, w - 2, h - 8, 3);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = '#B87C46';
  ctx.beginPath();
  ctx.moveTo(x + 1, y + 10);
  ctx.quadraticCurveTo(x + w / 2, y - 4, x + w - 1, y + 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#F0C24A';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 4, y + 14);
  ctx.lineTo(x + w - 4, y + 14);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y + 2);
  ctx.lineTo(x + w / 2, y + h - 4);
  ctx.stroke();
  oCircle(ctx, x + w / 2, y + 17, 4.2, '#FFD968', INK, 1.2);
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(x + w / 2, y + 17, 1.4, 0, TAU);
  ctx.fill();
}

function drawStele(ctx, e, t, cam) {
  const x = e.x - cam;
  const y = e.y;
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.beginPath();
  ctx.ellipse(x, y + 1, 24, 6, 0, 0, TAU);
  ctx.fill();
  const g = ctx.createLinearGradient(0, y - 70, 0, y);
  g.addColorStop(0, '#8AA6B2');
  g.addColorStop(1, '#4E6B79');
  ctx.fillStyle = g;
  rr(ctx, x - 32, y - 70, 64, 70, 8);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  rr(ctx, x - 27, y - 65, 54, 6, 3);
  ctx.fill();
  if (e.text) {
    const txt = tr(e.text);
    const lines = txt.split('\n');
    ctx.fillStyle = '#F4FFFC';
    ctx.font = `700 12px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    lines.slice(0, 4).forEach((ln, k) => {
      ctx.fillText(ln, x, y - 48 + k * 17, 58);
    });
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
  }
}

function drawShellMover(ctx, m, t, cam) {
  const x = m.x - cam, y = m.y, w = m.w, h = m.h;
  ctx.fillStyle = 'rgba(4,24,38,0.35)';
  rr(ctx, x + 3, y + 6, w, h, 10);
  ctx.fill();
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#9AD7B0');
  g.addColorStop(1, '#2E8B62');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.quadraticCurveTo(x, y, x + w / 2, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(10,60,40,0.45)';
  ctx.lineWidth = 1.2;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(x + (w * i) / 4, y + 5);
    ctx.lineTo(x + (w * i) / 4, y + h - 3);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(x + 4, y + h * 0.55);
  ctx.lineTo(x + w - 4, y + h * 0.55);
  ctx.stroke();
}

function drawTurtleArt(ctx, x, feetY, t, phase) {
  const bob = Math.sin(t * 1.8 + phase) * 2;
  const nod = Math.sin(t * 1.5 + phase) * 0.08;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath();
  ctx.ellipse(0, 1, 20, 6, 0, 0, TAU);
  ctx.fill();
  ctx.translate(0, bob);
  for (const sx of [-1, 1]) {
    ctx.fillStyle = '#3E9A6B';
    ctx.beginPath();
    ctx.ellipse(sx * 12, -3 + Math.sin(t * 2 + sx) * 1.2, 8, 5, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    ctx.stroke();
  }
  const g = ctx.createRadialGradient(-6, -26, 3, 0, -20, 26);
  g.addColorStop(0, '#7ED8A4');
  g.addColorStop(1, '#2C7C58');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, -18, 21, 17, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(8,54,36,0.45)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(0, -18, 9, 7, 0, 0, TAU);
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 9, -18 + Math.sin(a) * 7);
    ctx.lineTo(Math.cos(a) * 19, -18 + Math.sin(a) * 15);
    ctx.stroke();
  }
  // 头（会点头）
  ctx.save();
  ctx.translate(21, -26);
  ctx.rotate(nod);
  ctx.fillStyle = '#5FC48C';
  ctx.beginPath();
  ctx.ellipse(4, 0, 11, 9, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(6, -3, 2.6, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#1E2A22';
  ctx.beginPath();
  ctx.arc(6.8, -3, 1.3, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = '#F4F7F9';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(4 + i * 3, 5);
    ctx.quadraticCurveTo(6 + i * 4, 12, 2 + i * 5, 16);
    ctx.stroke();
  }
  ctx.restore();
  // 拐杖
  ctx.strokeStyle = '#8A5A2B';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-24, -2);
  ctx.lineTo(-20, -30);
  ctx.stroke();
  // 官帽
  ctx.fillStyle = '#2C4E7A';
  rr(ctx, 14, -40, 24, 8, 3);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = '#E8C24A';
  ctx.beginPath();
  ctx.arc(26, -40, 2.4, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawPalace(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w, h = e.h;
  if (x > W + 220 || x + w < -220) return;
  const cx = x + w / 2;
  const glow = 0.7 + Math.sin(t * 2) * 0.14;

  const dg = ctx.createRadialGradient(cx, y + h * 0.62, 6, cx, y + h * 0.62, w * 0.9);
  dg.addColorStop(0, `rgba(190,255,246,${0.55 * glow})`);
  dg.addColorStop(0.5, 'rgba(90,210,220,0.22)');
  dg.addColorStop(1, 'rgba(90,210,220,0)');
  ctx.fillStyle = dg;
  ctx.beginPath();
  ctx.arc(cx, y + h * 0.62, w * 0.95, 0, TAU);
  ctx.fill();

  // 台基
  ctx.fillStyle = '#B9D6DE';
  rr(ctx, x + 6, y + h - 26, w - 12, 26, 4);
  ctx.fill();
  ctx.strokeStyle = 'rgba(30,60,72,0.6)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  rr(ctx, x + 6, y + h - 26, w - 12, 6, 3);
  ctx.fill();

  // 宫门
  const gw = w * 0.36, gh = h * 0.44;
  const gx = cx - gw / 2, gy = y + h - 26 - gh;
  const ig = ctx.createLinearGradient(0, gy, 0, gy + gh);
  ig.addColorStop(0, '#DFFFF6');
  ig.addColorStop(1, '#38B6C4');
  ctx.fillStyle = ig;
  ctx.beginPath();
  ctx.moveTo(gx, gy + gh);
  ctx.lineTo(gx, gy + 16);
  ctx.quadraticCurveTo(cx, gy - 6, gx + gw, gy + 16);
  ctx.lineTo(gx + gw, gy + gh);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#1B4A56';
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // 柱子
  for (const sx of [-1, 1]) {
    const px = cx + sx * (w * 0.28);
    ctx.fillStyle = '#C8433F';
    rr(ctx, px - 5, gy - 6, 10, gh + 8, 3);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  // 屋顶
  const ry = gy - 4;
  ctx.beginPath();
  ctx.moveTo(x - 6, ry + 14);
  ctx.quadraticCurveTo(x + 2, ry, cx, ry - 18);
  ctx.quadraticCurveTo(x + w - 2, ry, x + w + 6, ry + 14);
  ctx.quadraticCurveTo(x + w - 16, ry + 6, cx, ry + 10);
  ctx.quadraticCurveTo(x + 16, ry + 6, x - 6, ry + 14);
  ctx.closePath();
  ctx.fillStyle = '#2FA48C';
  ctx.fill();
  ctx.strokeStyle = '#12463C';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.strokeStyle = '#F0C24A';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(x - 4, ry + 13);
  ctx.quadraticCurveTo(x + 14, ry + 5, cx, ry + 9);
  ctx.quadraticCurveTo(x + w - 14, ry + 5, x + w + 4, ry + 13);
  ctx.stroke();
  oCircle(ctx, cx, ry - 22, 6, '#FFE27A', INK, 1.6);
  oCircle(ctx, cx - 1.6, ry - 24, 2, '#FFFFFF', null);

  // 匾额
  ctx.fillStyle = '#143C46';
  rr(ctx, cx - 34, ry + 16, 68, 22, 5);
  ctx.fill();
  ctx.strokeStyle = '#F0C24A';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `800 14px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '水晶宫' : 'CRYSTAL PALACE', cx, ry + 27, 64);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  // 灯笼
  for (const sx of [-1, 1]) {
    const lx = cx + sx * (w * 0.42), ly = ry + 26 + Math.sin(t * 1.6 + sx) * 3;
    ctx.strokeStyle = 'rgba(255,220,150,0.75)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(lx, ry + 12);
    ctx.lineTo(lx, ly);
    ctx.stroke();
    const lg = ctx.createRadialGradient(lx, ly + 6, 2, lx, ly + 6, 26);
    lg.addColorStop(0, 'rgba(255,214,120,0.55)');
    lg.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.arc(lx, ly + 6, 26, 0, TAU);
    ctx.fill();
    oEllipse(ctx, lx, ly + 7, 6, 8, '#F0553F', INK, 1.3);
  }

  // 门口气泡
  for (let i = 0; i < 5; i++) {
    const ph = ((t * 0.5 + i * 0.2) % 1);
    ctx.fillStyle = `rgba(230,255,250,${0.5 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(cx + Math.sin(i * 2.1 + t) * 14, gy + gh - ph * 46, 2.4 + (i % 2), 0, TAU);
    ctx.fill();
  }
}

export function drawUnderwaterFx(ctx, world, t) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const cg = ctx.createLinearGradient(0, 0, W, H);
  cg.addColorStop(0, 'rgba(120,220,240,0.05)');
  cg.addColorStop(0.5, 'rgba(120,220,240,0.09)');
  cg.addColorStop(1, 'rgba(120,220,240,0.04)');
  ctx.fillStyle = cg;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(190,250,255,0.07)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    for (let x = 0; x <= W; x += 24) {
      const y = 60 + i * 110 + Math.sin((x + world.cam.x * 0.4 + t * 40) * 0.012 + i) * 18;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
}

/* ============================================================
   序幕（按关卡分幕）：第一关 3 幕（出世 / 群猴 / 水帘洞前）
                     第二关 3 幕（洞天福地 / 没有兵器 / 下东海）
   ============================================================ */
function drawCaveBackdrop(ctx, t, GY) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#12222A');
  g.addColorStop(0.45, '#2A3D46');
  g.addColorStop(1, '#15232A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 后层岩壁
  ridge(ctx, 30, GY - 20, 250, '#22343D', 1.4, 0.0038, 1);
  ridge(ctx, -60, GY - 6, 150, '#2B4049', 2.9, 0.0060, 1);

  // 钟乳石
  ctx.fillStyle = '#22343C';
  for (let i = 0; i < 13; i++) {
    const x = i * 82 + ((i * 37) % 30) - 10;
    const hgt = 54 + ((i * 53) % 76);
    ctx.beginPath();
    ctx.moveTo(x - 15, 0);
    ctx.lineTo(x + 15, 0);
    ctx.lineTo(x + 2, hgt);
    ctx.closePath();
    ctx.fill();
  }

  // 火把
  for (const tx of [150, 520, 880]) {
    const fl = 0.72 + Math.sin(t * 9 + tx) * 0.12 + Math.sin(t * 17 + tx * 0.5) * 0.08;
    const rg = ctx.createRadialGradient(tx, GY - 190, 4, tx, GY - 190, 170);
    rg.addColorStop(0, `rgba(255,196,110,${0.36 * fl})`);
    rg.addColorStop(0.5, `rgba(255,150,60,${0.14 * fl})`);
    rg.addColorStop(1, 'rgba(255,150,60,0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(tx, GY - 190, 170, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#5A4029';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(tx, GY - 200);
    ctx.lineTo(tx, GY - 168);
    ctx.stroke();
    oEllipse(ctx, tx, GY - 208, 7, 11 * fl, '#FFB347', 'rgba(120,50,10,0.6)', 1.2);
    oEllipse(ctx, tx, GY - 204, 3.6, 6 * fl, '#FFF0B8', null);
  }

  // 洞底地面
  const fg = ctx.createLinearGradient(0, GY, 0, H);
  fg.addColorStop(0, '#3E545C');
  fg.addColorStop(1, '#1B2A31');
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.moveTo(-20, H);
  ctx.lineTo(-20, GY + 6);
  ctx.quadraticCurveTo(300, GY - 6, 600, GY + 8);
  ctx.quadraticCurveTo(860, GY + 20, W + 20, GY + 2);
  ctx.lineTo(W + 20, H);
  ctx.closePath();
  ctx.fill();
}

function drawCaveProps(ctx, t, GY) {
  // 石床
  ctx.fillStyle = '#4A5C63';
  rr(ctx, 96, GY - 44, 132, 22, 6);
  ctx.fill();
  ctx.fillStyle = '#5D727A';
  rr(ctx, 104, GY - 52, 116, 12, 6);
  ctx.fill();
  ctx.fillStyle = '#3A4A51';
  rr(ctx, 106, GY - 22, 16, 24, 4);
  ctx.fill();
  rr(ctx, 202, GY - 22, 16, 24, 4);
  ctx.fill();
  // 石凳
  ctx.fillStyle = '#465860';
  rr(ctx, 250, GY - 22, 62, 12, 4);
  ctx.fill();
  rr(ctx, 258, GY - 10, 12, 12, 3);
  ctx.fill();
  rr(ctx, 292, GY - 10, 12, 12, 3);
  ctx.fill();

  // 洞内水潭 + 铁板桥
  const pondX = 560, pondW = 300;
  const pg = ctx.createLinearGradient(0, GY - 4, 0, GY + 40);
  pg.addColorStop(0, 'rgba(110,220,235,0.55)');
  pg.addColorStop(1, 'rgba(20,80,110,0.85)');
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.ellipse(pondX + pondW / 2, GY + 16, pondW / 2, 26, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(200,250,255,0.5)';
  ctx.lineWidth = 2;
  for (let k = 0; k < 3; k++) {
    ctx.beginPath();
    ctx.moveTo(pondX + 40 + k * 20, GY + 8 + k * 8);
    ctx.quadraticCurveTo(pondX + pondW / 2, GY + 2 + Math.sin(t * 2 + k) * 4, pondX + pondW - 40 - k * 26, GY + 10 + k * 7);
    ctx.stroke();
  }
  // 铁板桥（桥面）
  ctx.fillStyle = '#8A9AA3';
  rr(ctx, pondX + 6, GY - 8, pondW - 12, 10, 4);
  ctx.fill();
  ctx.strokeStyle = '#2B3A42';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = '#6F828C';
  for (let i = 0; i < 8; i++) {
    rr(ctx, pondX + 18 + i * 34, GY - 22, 5, 16, 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#98AAB4';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(pondX + 12, GY - 22);
  ctx.lineTo(pondX + pondW - 12, GY - 22);
  ctx.stroke();

  // 石碑
  const tx = 500, ty = GY;
  ctx.fillStyle = '#3F5158';
  rr(ctx, tx - 34, ty - 84, 68, 84, 8);
  ctx.fill();
  ctx.strokeStyle = '#0D1A1F';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.1)';
  rr(ctx, tx - 30, ty - 80, 60, 6, 3);
  ctx.fill();
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (getLang() === 'zh') {
    ctx.fillText('花果山福地', tx, ty - 62);
    ctx.fillText('水帘洞洞天', tx, ty - 40);
  } else {
    ctx.font = `700 9px ${FONT}`;
    ctx.fillText('BLESSED LAND', tx, ty - 64);
    ctx.fillText('OF HUAGUO', tx, ty - 52);
    ctx.fillText('CAVE OF HEAVEN', tx, ty - 36);
    ctx.fillText('BEHIND THE FALL', tx, ty - 24);
  }
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  // 石碗石盅
  oEllipse(ctx, 268, GY - 16, 10, 7, '#5D727A', '#0D1A1F', 1.2);
  oEllipse(ctx, 292, GY - 20, 7, 9, '#4E626A', '#0D1A1F', 1.2);
}

function drawSeaBackdrop(ctx, t) {
  const HOR = 208;
  // 天空
  const sk = ctx.createLinearGradient(0, 0, 0, HOR);
  sk.addColorStop(0, '#7FBEE6');
  sk.addColorStop(0.55, '#BFE3F4');
  sk.addColorStop(1, '#FFE6BE');
  ctx.fillStyle = sk;
  ctx.fillRect(0, 0, W, HOR);
  // 朝阳
  const sx = 810, sy = 92;
  const sg = ctx.createRadialGradient(sx, sy, 6, sx, sy, 150);
  sg.addColorStop(0, 'rgba(255,252,226,0.98)');
  sg.addColorStop(0.3, 'rgba(255,236,170,0.5)');
  sg.addColorStop(1, 'rgba(255,226,150,0)');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(sx, sy, 150, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#FFF6D8';
  ctx.beginPath();
  ctx.arc(sx, sy, 28, 0, TAU);
  ctx.fill();
  // 云
  for (let i = 0; i < 6; i++) {
    const cx = ((i * 210 + t * 8) % (W + 300)) - 150;
    drawCloud(ctx, cx, 60 + (i % 3) * 46, 0.8 + (i % 2) * 0.4, 0.75);
  }
  // 海鸥
  ctx.strokeStyle = 'rgba(50,70,90,0.7)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    const gx = 120 + i * 96 + Math.sin(t * 0.7 + i) * 20;
    const gy = 96 + (i % 3) * 26 + Math.sin(t * 2 + i) * 5;
    ctx.beginPath();
    ctx.moveTo(gx - 9, gy);
    ctx.quadraticCurveTo(gx - 4, gy - 7, gx, gy);
    ctx.quadraticCurveTo(gx + 4, gy - 7, gx + 9, gy);
    ctx.stroke();
  }

  // 海面以下
  const wg = ctx.createLinearGradient(0, HOR, 0, H);
  wg.addColorStop(0, '#2FAECE');
  wg.addColorStop(0.35, '#1577A0');
  wg.addColorStop(1, '#04263C');
  ctx.fillStyle = wg;
  ctx.fillRect(0, HOR, W, H - HOR);
  // 海面波浪
  ctx.fillStyle = '#9FE3F2';
  ctx.beginPath();
  ctx.moveTo(0, HOR + 6);
  for (let x = 0; x <= W; x += 16) {
    ctx.lineTo(x, HOR + Math.sin((x + t * 60) * 0.02) * 5);
  }
  ctx.lineTo(W, HOR + 20);
  ctx.lineTo(0, HOR + 20);
  ctx.closePath();
  ctx.globalAlpha = 0.7;
  ctx.fill();
  ctx.globalAlpha = 1;

  // 水下光柱
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 5; i++) {
    const bx = 120 + i * 190 + Math.sin(t * 0.6 + i) * 30;
    const lg = ctx.createLinearGradient(0, HOR, 0, H);
    lg.addColorStop(0, 'rgba(190,250,255,0.22)');
    lg.addColorStop(1, 'rgba(190,250,255,0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(bx, HOR);
    ctx.lineTo(bx + 40, HOR);
    ctx.lineTo(bx + 120, H);
    ctx.lineTo(bx + 20, H);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // 海底水晶宫剪影（露在文字条上方）
  const px = 720, py = 424;
  ctx.save();
  ctx.translate(px, py);
  ctx.scale(1.5, 1.5);
  ctx.fillStyle = 'rgba(8,52,76,0.9)';
  ctx.beginPath();
  ctx.moveTo(-86, 10);
  ctx.lineTo(-86, -16);
  ctx.quadraticCurveTo(-60, -56, 0, -74);
  ctx.quadraticCurveTo(60, -56, 86, -16);
  ctx.lineTo(86, 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(160,245,245,0.75)';
  ctx.beginPath();
  ctx.moveTo(-20, 10);
  ctx.lineTo(-20, -8);
  ctx.quadraticCurveTo(0, -24, 20, -8);
  ctx.lineTo(20, 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(240,200,90,0.85)';
  ctx.beginPath();
  ctx.arc(0, -44, 5, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(8,52,76,0.9)';
  for (const sx of [-1, 1]) {
    rr(ctx, sx * 52 - 5, -14, 10, 24, 3);
    ctx.fill();
  }
  ctx.restore();
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const pg = ctx.createRadialGradient(px, py - 22, 4, px, py - 22, 110);
  pg.addColorStop(0, 'rgba(170,255,250,0.5)');
  pg.addColorStop(1, 'rgba(170,255,250,0)');
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.arc(px, py - 22, 110, 0, TAU);
  ctx.fill();
  ctx.restore();
  // 气泡
  for (let i = 0; i < 12; i++) {
    const ph = (t * 0.28 + i * 0.09) % 1;
    const bx = px - 90 + ((i * 61) % 200);
    ctx.fillStyle = `rgba(220,250,255,${0.5 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(bx + Math.sin(t + i) * 6, H - ph * (H - HOR - 20), 2.4 + (i % 3), 0, TAU);
    ctx.fill();
  }
  // 鱼
  ctx.fillStyle = 'rgba(8,50,72,0.6)';
  for (let i = 0; i < 9; i++) {
    const fx = ((i * 140 + t * 34) % (W + 200)) - 100;
    const fy = HOR + 50 + ((i * 37) % 90);
    ctx.beginPath();
    ctx.ellipse(fx, fy, 9, 4, 0, 0, TAU);
    ctx.fill();
  }
}

export function drawPrologue(ctx, levelIdx, panelIdx, t, prog = 0) {
  const panels = INTROS[levelIdx] || INTROS[0];
  const panel = panels[Math.min(panelIdx, panels.length - 1)];
  const scene = panel.scene;
  const GY = 432;
  const BAND = 152;

  if (scene === 'sea') {
    drawSeaBackdrop(ctx, t);
  } else if (scene === 'cave' || scene === 'noweapon') {
    drawCaveBackdrop(ctx, t, GY);
  } else {
    drawBackground(ctx, t, 220 + panelIdx * 260, 'mountain');
    // 远山 + 草地 + 土坡
    ctx.fillStyle = '#4B8165';
    ctx.beginPath();
    ctx.moveTo(-20, H);
    ctx.lineTo(-20, GY - 26);
    ctx.quadraticCurveTo(260, GY - 76, 520, GY - 30);
    ctx.quadraticCurveTo(800, GY + 14, W + 20, GY - 44);
    ctx.lineTo(W + 20, H);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#5FA83C';
    ctx.beginPath();
    ctx.moveTo(-20, H);
    ctx.lineTo(-20, GY + 4);
    ctx.quadraticCurveTo(300, GY - 18, 560, GY + 10);
    ctx.quadraticCurveTo(820, GY + 34, W + 20, GY - 2);
    ctx.lineTo(W + 20, H);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#8B5E3C';
    ctx.beginPath();
    ctx.moveTo(-20, H);
    ctx.lineTo(-20, GY + 16);
    ctx.quadraticCurveTo(300, GY - 4, 560, GY + 22);
    ctx.quadraticCurveTo(820, GY + 44, W + 20, GY + 12);
    ctx.lineTo(W + 20, H);
    ctx.closePath();
    ctx.fill();
  }

  const bare = { armor: false, staff: false, cloud: false };
  const cloudForm = { armor: false, staff: false, cloud: true };

  if (scene === 'birth') {
    const cx = 512;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.22 + Math.sin(t * 0.7 + i) * 0.03;
      const g = ctx.createLinearGradient(cx, GY - 70, cx + Math.cos(a) * 380, GY - 70 + Math.sin(a) * 380);
      g.addColorStop(0, 'rgba(255,244,190,0.42)');
      g.addColorStop(1, 'rgba(255,244,190,0)');
      ctx.strokeStyle = g;
      ctx.lineWidth = 16;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, GY - 80);
      ctx.lineTo(cx + Math.cos(a) * 380, GY - 70 + Math.sin(a) * 380);
      ctx.stroke();
    }
    ctx.restore();

    // 裂成两半的仙石
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(cx + side * 30, GY + 4);
      ctx.rotate(side * 0.2);
      ctx.beginPath();
      ctx.moveTo(side * 4, -4);
      ctx.lineTo(side * 34, -20);
      ctx.lineTo(side * 56, -64);
      ctx.lineTo(side * 40, -104);
      ctx.lineTo(side * 8, -96);
      ctx.lineTo(side * 2, -52);
      ctx.closePath();
      ctx.fillStyle = '#8E7658';
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.restore();
    }
    const cg = ctx.createRadialGradient(cx, GY - 70, 4, cx, GY - 70, 90);
    cg.addColorStop(0, 'rgba(255,246,190,0.95)');
    cg.addColorStop(0.5, 'rgba(255,220,120,0.35)');
    cg.addColorStop(1, 'rgba(255,220,120,0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(cx, GY - 70, 90, 0, TAU);
    ctx.fill();

    const rise = Math.min(1, t * 1.6);
    ctx.save();
    ctx.translate(cx, GY - 26 - rise * 22 + Math.sin(t * 3) * 2);
    ctx.scale(3.1, 3.1);
    drawMonkeyBody(ctx, pose({ animT: t, attackT: -1, forceAng: -1.2, form: bare }), t);
    ctx.restore();

    for (let i = 0; i < 12; i++) {
      const ph = (t * 0.5 + i * 0.083) % 1;
      ctx.globalAlpha = (1 - ph) * 0.9;
      sparkle(ctx, cx + Math.sin(i * 2.1 + t) * 110, GY - 60 - ph * 250, 6 - ph * 3, '#FFF6C8');
    }
    ctx.globalAlpha = 1;
  } else if (scene === 'troop') {
    // 群猴在山上玩耍
    ctx.save();
    ctx.translate(300, GY + 2);
    ctx.scale(2.5, 2.5);
    drawMonkeyBody(ctx, pose({ animT: t, onGround: true, vx: 60, runPhase: t * 7, forceAng: -0.9, form: bare }), t);
    ctx.restore();
    drawKidArt(ctx, 430, GY + 4, 1.25, t, 0.3, false);
    drawKidArt(ctx, 500, GY + 8, 1.15, t, 1.5, true);
    drawKidArt(ctx, 570, GY + 10, 1.2, t, 2.6, false);
    drawKidArt(ctx, 660, GY + 6, 1.1, t, 3.7, true);
    // 树和飘落的仙桃
    ctx.fillStyle = '#7A5230';
    ctx.fillRect(770, GY - 86, 12, 90);
    ctx.fillStyle = '#3E9A5F';
    for (const b of [[0, -110, 40], [-30, -86, 26], [30, -88, 28], [2, -140, 28]]) {
      ctx.beginPath();
      ctx.arc(776 + b[0], GY + b[1], b[2], 0, TAU);
      ctx.fill();
    }
    ctx.fillStyle = '#FF8FA3';
    for (let i = 0; i < 6; i++) {
      const ph = ((t * 0.22 + i * 0.17) % 1);
      ctx.globalAlpha = 1 - ph * 0.5;
      ctx.beginPath();
      ctx.arc(748 + i * 12 + Math.sin(t * 2 + i) * 6, GY - 104 + i * 8 + ph * 90, 6, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    for (let i = 0; i < 8; i++) {
      const ph = (t * 0.35 + i * 0.125) % 1;
      ctx.globalAlpha = (1 - ph) * 0.7;
      sparkle(ctx, 250 + i * 70, GY - 120 - ph * 90, 4 - ph * 2, '#FFF6C8');
    }
    ctx.globalAlpha = 1;
  } else if (scene === 'waterfall') {
    drawWaterfallScene(ctx, 690, GY + 8, 250, 250, t, true);
    drawElderArt(ctx, 215, GY, t, 0.3);
    drawKidArt(ctx, 120, GY + 4, 1.15, t, 0.4, false);
    drawKidArt(ctx, 280, GY + 6, 1.05, t, 1.6, false);
    drawKidArt(ctx, 345, GY + 8, 1.0, t, 2.7, false);
    ctx.save();
    ctx.font = `800 30px ${FONT}`;
    ctx.fillStyle = '#FFF6C8';
    ctx.strokeStyle = 'rgba(40,24,8,0.8)';
    ctx.lineWidth = 6;
    ctx.strokeText('?', 196, GY - 96);
    ctx.fillText('?', 196, GY - 96);
    ctx.restore();
  } else if (scene === 'cave') {
    drawCaveProps(ctx, t, GY);
    // 美猴王站在铁板桥上，小猴朝拜
    ctx.save();
    ctx.translate(700, GY - 8);
    ctx.scale(2.5, 2.5);
    drawMonkeyBody(ctx, pose({ animT: t, onGround: true, forceAng: -1.35, form: bare }), t);
    ctx.restore();
    drawKidArt(ctx, 200, GY + 4, 1.2, t, 0.2, true);
    drawKidArt(ctx, 262, GY + 8, 1.05, t, 1.1, true);
    drawKidArt(ctx, 330, GY + 6, 1.1, t, 2.0, true);
    for (let i = 0; i < 10; i++) {
      const ph = (t * 0.4 + i * 0.1) % 1;
      ctx.globalAlpha = (1 - ph) * 0.85;
      sparkle(ctx, 620 + i * 26, GY - 90 - ph * 110, 5 - ph * 2.5, '#FFF2C0');
    }
    ctx.globalAlpha = 1;
  } else if (scene === 'noweapon') {
    drawCaveProps(ctx, t, GY);
    // 空空两手的美猴王
    ctx.save();
    ctx.translate(360, GY + 2);
    ctx.scale(2.5, 2.5);
    drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -0.9, form: bare }), t);
    ctx.restore();
    // 小猴拿竹竿当枪、木棍当刀
    drawKidArt(ctx, 560, GY + 4, 1.2, t, 0.4, false);
    drawKidArt(ctx, 680, GY + 8, 1.15, t, 1.6, false);
    drawKidArt(ctx, 800, GY + 6, 1.1, t, 2.8, false);
    // 竹竿 / 木棍
    ctx.strokeStyle = '#6FA83C';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(600, GY - 6 + Math.sin(t * 4) * 4);
    ctx.lineTo(636, GY - 62 + Math.sin(t * 4) * 6);
    ctx.stroke();
    ctx.strokeStyle = '#9A6B3A';
    ctx.beginPath();
    ctx.moveTo(716, GY - 4 + Math.sin(t * 4 + 1) * 4);
    ctx.lineTo(700, GY - 56 + Math.sin(t * 4 + 1) * 6);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(840, GY - 8 + Math.sin(t * 4 + 2) * 4);
    ctx.lineTo(876, GY - 54 + Math.sin(t * 4 + 2) * 6);
    ctx.stroke();
    // 空手提示：斜杠圈里的金箍棒
    const bx = 360, byy = GY - 150 + Math.sin(t * 2) * 4;
    ctx.save();
    ctx.translate(bx, byy);
    ctx.globalAlpha = 0.9;
    oCircle(ctx, 0, 0, 36, 'rgba(12,20,24,0.75)', 'rgba(255,220,150,0.7)', 2);
    ctx.rotate(-0.7);
    drawStaff(ctx, 46);
    ctx.restore();
    ctx.strokeStyle = '#FF6B6B';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx - 24, byy - 24);
    ctx.lineTo(bx + 24, byy + 24);
    ctx.stroke();
  } else if (scene === 'sea') {
    // 筋斗云上的美猴王，一头扎向海底龙宫
    const cxm = 330 + Math.sin(t * 0.8) * 24;
    const cym = 176 + Math.sin(t * 2.1) * 10;
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (let i = 0; i < 5; i++) {
      const ph = (t * 1.4 + i * 0.2) % 1;
      ctx.globalAlpha = 1 - ph;
      ctx.beginPath();
      ctx.moveTo(cxm - 90 - ph * 70, cym - 20 + i * 11);
      ctx.lineTo(cxm - 40 - ph * 70, cym - 20 + i * 11);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
    ctx.save();
    ctx.translate(cxm, cym);
    ctx.scale(2.3, 2.3);
    ctx.save();
    ctx.translate(0, 12);
    drawKinDouYun(ctx, 0, 8, 0.86, t, 1);
    ctx.restore();
    ctx.rotate(0.42);
    drawMonkeyBody(ctx, pose({ animT: t, onGround: false, vy: 60, forceAng: -0.4, form: cloudForm }), t);
    ctx.restore();
    // 入水处的浪花
    for (let i = 0; i < 8; i++) {
      const ph = (t * 0.9 + i * 0.125) % 1;
      ctx.globalAlpha = (1 - ph) * 0.8;
      ctx.strokeStyle = '#DFF8FF';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(600 + Math.sin(i * 2) * 30, 268, 14 + ph * 40, Math.PI * 1.05, Math.PI * 1.95);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  /* ---------- 文本条 ---------- */
  const zh = getLang() === 'zh';
  const by = H - BAND;
  const g = ctx.createLinearGradient(0, by - 46, 0, H);
  g.addColorStop(0, 'rgba(8,10,14,0)');
  g.addColorStop(0.4, 'rgba(8,10,14,0.88)');
  g.addColorStop(1, 'rgba(8,10,14,0.97)');
  ctx.fillStyle = g;
  ctx.fillRect(0, by - 46, W, BAND + 46);

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const top = by + 22;
  ctx.font = `800 ${zh ? 24 : 23}px ${FONT}`;
  ctx.fillStyle = '#FFD54A';
  ctx.fillText(tr(panel.title), W / 2, top);
  ctx.font = `500 ${zh ? 17.5 : 16.5}px ${FONT}`;
  ctx.fillStyle = '#F4E9D2';
  ctx.fillText(tr(panel.text), W / 2, top + 32, W - 150);
  ctx.font = `400 13px ${FONT}`;
  ctx.fillStyle = 'rgba(206,220,234,0.78)';
  ctx.fillText(zh ? panel.text.en : panel.text.zh, W / 2, top + 64, W - 150);

  // 分幕进度条
  const segW = 74;
  const gap = 10;
  const total = panels.length * segW + (panels.length - 1) * gap;
  const x0 = W / 2 - total / 2;
  const y0 = by + 108;
  for (let i = 0; i < panels.length; i++) {
    const bx = x0 + i * (segW + gap);
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    rr(ctx, bx, y0, segW, 5, 2.5);
    ctx.fill();
    const k = i < panelIdx ? 1 : i === panelIdx ? clamp(prog, 0, 1) : 0;
    if (k > 0) {
      ctx.fillStyle = '#FFD54A';
      rr(ctx, bx, y0, segW * k, 5, 2.5);
      ctx.fill();
    }
  }
  ctx.restore();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}
