// ============================================================
//  render.js —— 所有画面：远山云海、瓦片、角色、妖怪、特效
//  全部用 Canvas 矢量绘制，零外部图片资源
// ============================================================
import { CFG } from './config.js';
import { clamp, hash, lerp } from './engine.js';
import { T as tr, t as trs, getLang } from './i18n.js';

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

export function drawBackground(ctx, t, camX) {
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
function drawStaff(ctx, len) {
  const half = len / 2;
  // 深色描边，保证在浅色背景上也看得清
  ctx.fillStyle = 'rgba(70,44,8,0.55)';
  rr(ctx, -half - 1, -3.6, len + 2, 7.2, 3.6);
  ctx.fill();
  const g = ctx.createLinearGradient(0, -2.8, 0, 2.8);
  g.addColorStop(0, '#FFF0B8');
  g.addColorStop(0.45, '#EFC247');
  g.addColorStop(1, '#B98A1C');
  ctx.fillStyle = g;
  rr(ctx, -half, -2.6, len, 5.2, 2.6);
  ctx.fill();
  ctx.fillStyle = '#C8302E';
  rr(ctx, -half, -3.2, 7, 6.4, 2.4);
  ctx.fill();
  rr(ctx, half - 7, -3.2, 7, 6.4, 2.4);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.fillRect(-half + 9, -1.6, len - 18, 1.2);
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

function drawMonkeyBody(ctx, p, t) {
  const P = CFG.PLAYER;
  const run = p.runPhase;
  const moving = p.onGround && Math.abs(p.vx) > 25;
  const air = !p.onGround;
  let swing = moving ? Math.sin(run) : 0;
  if (air) swing = p.vy < 0 ? -0.45 : 0.35;
  const bob = moving ? Math.abs(Math.sin(run)) * 1.6 : Math.sin(p.animT * 2.2) * 0.8;
  const atk = p.attackT > 0 ? 1 - p.attackT / P.ATTACK_TIME : -1;

  const BROWN = '#8B5A2B';
  const BROWN_D = '#6E4520';
  const SKIN = '#F6CBA0';
  const SKIN_D = '#E0A97A';
  const GOLD = '#F5C43B';
  const GOLD_D = '#C9971A';

  ctx.save();
  ctx.translate(0, -bob * 0.4);
  // 挥棒时身体前倾（绕腰部转）
  if (atk >= 0) {
    const lean = Math.sin(Math.min(1, atk / 0.95) * Math.PI) * 0.26;
    ctx.translate(0, -13);
    ctx.rotate(lean);
    ctx.translate(0, 13);
  }

  /* 尾巴 */
  ctx.strokeStyle = BROWN;
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  const wag = Math.sin(t * 4 + p.animT * 3) * 5;
  ctx.beginPath();
  ctx.moveTo(-7, -12);
  ctx.bezierCurveTo(-14, -12, -19, -19 + wag * 0.4, -12, -26 + wag);
  ctx.stroke();

  /* 红披风 */
  const fl = Math.sin(t * 8 + (moving ? run * 2 : 0)) * 3;
  ctx.fillStyle = '#E5484D';
  ctx.beginPath();
  ctx.moveTo(-2, -21);
  ctx.quadraticCurveTo(-13, -20 + fl, -21, -13 + fl * 1.4);
  ctx.quadraticCurveTo(-14, -16 + fl, -3, -17);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#C13338';
  ctx.beginPath();
  ctx.moveTo(-17, -14 + fl * 1.3);
  ctx.lineTo(-24, -9 + fl * 1.6);
  ctx.lineTo(-16, -12 + fl);
  ctx.closePath();
  ctx.fill();

  /* 背在身后的金箍棒 */
  if (atk < 0) {
    ctx.save();
    ctx.translate(0, -15);
    ctx.rotate(-0.62);
    drawStaff(ctx, 36);
    ctx.restore();
  }

  /* 后腿 */
  drawLeg(ctx, -4.6, swing, BROWN_D, '#3F2511');

  /* 身体 */
  ctx.fillStyle = BROWN;
  ctx.beginPath();
  ctx.ellipse(0, -15, 8.2, 8.8, 0, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#D9A96B';
  ctx.beginPath();
  ctx.ellipse(1.2, -13.4, 5, 5.5, 0, 0, TAU);
  ctx.fill();

  /* 金色肩甲 */
  ctx.fillStyle = GOLD_D;
  ctx.beginPath();
  ctx.ellipse(0, -21.4, 7.8, 3.2, 0, 0, TAU);
  ctx.fill();
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.ellipse(0, -22, 6.8, 2.3, 0, 0, TAU);
  ctx.fill();

  /* 前腿 */
  drawLeg(ctx, 4.6, -swing, BROWN, '#4A2C14');

  /* 头 */
  const hx = 0.5, hy = -26.5;
  for (const s of [-1, 1]) {
    ctx.fillStyle = BROWN;
    ctx.beginPath();
    ctx.arc(hx + s * 8.4, hy - 0.4, 3, 0, TAU);
    ctx.fill();
    ctx.fillStyle = SKIN_D;
    ctx.beginPath();
    ctx.arc(hx + s * 8.4, hy - 0.2, 1.5, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = BROWN;
  ctx.beginPath();
  ctx.arc(hx, hy, 8.1, 0, TAU);
  ctx.fill();

  ctx.fillStyle = SKIN;
  ctx.beginPath();
  ctx.ellipse(hx + 1.3, hy + 0.6, 5.9, 6.4, 0, 0, TAU);
  ctx.fill();

  ctx.fillStyle = 'rgba(240,140,130,0.45)';
  ctx.beginPath();
  ctx.arc(hx - 1.8, hy + 3.3, 1.7, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(hx + 4.8, hy + 3.3, 1.4, 0, TAU);
  ctx.fill();

  /* 眼睛 */
  ctx.fillStyle = '#2B1A0E';
  if (p.blink > 0) {
    ctx.fillRect(hx - 2.7, hy - 1.6, 2.5, 1.1);
    ctx.fillRect(hx + 1.4, hy - 1.6, 2.5, 1.1);
  } else {
    ctx.beginPath();
    ctx.arc(hx - 1.4, hy - 1.4, 1.5, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(hx + 2.9, hy - 1.4, 1.5, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(hx - 1.0, hy - 1.95, 0.58, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(hx + 3.3, hy - 1.95, 0.58, 0, TAU);
    ctx.fill();
  }

  /* 嘴 */
  ctx.strokeStyle = '#8A4B2A';
  ctx.lineWidth = 1.1;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (atk >= 0) ctx.arc(hx + 1.3, hy + 2.3, 1.9, 0.05 * Math.PI, 0.95 * Math.PI);
  else ctx.arc(hx + 1.3, hy + 2.1, 1.7, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  /* 金箍 */
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(hx - 7.4, hy - 2.4);
  ctx.quadraticCurveTo(hx, hy - 6.5, hx + 7.6, hy - 2.4);
  ctx.stroke();
  ctx.fillStyle = '#E23B3B';
  ctx.beginPath();
  ctx.arc(hx + 1.4, hy - 5.4, 1.6, 0, TAU);
  ctx.fill();

  /* 两根雉鸡翎 */
  const wob = Math.sin(t * 3.2 + (moving ? run : 0)) * 2.4;
  ctx.strokeStyle = '#E4572E';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  for (const [ox, k] of [[-2.6, 1], [0.9, 1.18]]) {
    ctx.beginPath();
    ctx.moveTo(hx + ox, hy - 7);
    ctx.quadraticCurveTo(hx + ox - 7, hy - 15 - k * 3, hx + ox - 16 - k * 2, hy - 21 + wob);
    ctx.stroke();
    ctx.strokeStyle = '#F2A13C';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(hx + ox, hy - 7);
    ctx.quadraticCurveTo(hx + ox - 7, hy - 15 - k * 3, hx + ox - 16 - k * 2, hy - 21 + wob);
    ctx.stroke();
    ctx.strokeStyle = '#E4572E';
    ctx.lineWidth = 1.8;
  }

  /* 手臂与挥棒：蓄力 → 挥出（弧月刀光 + 棒身残影 + 命中星芒） */
  if (atk >= 0) {
    const aerial = !p.onGround;
    const back = -1.55;
    const end = aerial ? back + TAU : 0.36;
    const sw = clamp((atk - 0.18) / 0.44, 0, 1);
    const ang = atk < 0.18
      ? lerp(-0.35, back, clamp(atk / 0.18, 0, 1))
      : lerp(back, end, easeOutQuad(sw));

    ctx.save();
    ctx.translate(2.5, -19);

    // 弧月刀光
    if (atk >= 0.18) {
      const tailA = lerp(back, end, easeOutQuad(Math.max(0, sw - 0.42)));
      if (ang - tailA > 0.02) {
        const alpha = 1 - clamp((atk - 0.6) / 0.4, 0, 1);
        const g = ctx.createRadialGradient(0, 0, 34, 0, 0, 62);
        g.addColorStop(0, 'rgba(255,255,255,0)');
        g.addColorStop(0.55, `rgba(255,240,170,${0.26 * alpha})`);
        g.addColorStop(0.88, `rgba(255,196,60,${0.58 * alpha})`);
        g.addColorStop(1, 'rgba(255,150,20,0)');
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, 62, tailA, ang);
        ctx.arc(0, 0, 34, ang, tailA, true);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = `rgba(255,252,230,${0.8 * alpha})`;
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(0, 0, 56, tailA, ang);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 手臂
    ctx.strokeStyle = BROWN;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-1, 0);
    ctx.lineTo(Math.cos(ang) * 8, Math.sin(ang) * 8);
    ctx.stroke();

    // 金箍棒 + 摆动残影
    ctx.translate(Math.cos(ang) * 8, Math.sin(ang) * 8);
    if (atk >= 0.18) {
      for (let k = 3; k >= 1; k--) {
        ctx.save();
        ctx.rotate(ang - k * 0.2);
        ctx.translate(15, 0);
        ctx.globalAlpha = 0.44 - k * 0.09;
        drawStaff(ctx, 44);
        ctx.restore();
      }
    }
    ctx.save();
    ctx.rotate(ang);
    ctx.translate(15, 0);
    drawStaff(ctx, 44);

    // 命中星芒
    if (p.hitFlash > 0) {
      const hk = clamp(p.hitFlash / 0.16, 0, 1);
      ctx.save();
      ctx.translate(44, 0);
      ctx.globalCompositeOperation = 'lighter';
      // 冲击环
      ctx.globalAlpha = hk * 0.9;
      ctx.strokeStyle = '#FFF0A8';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, 12 + (1 - hk) * 26, 0, TAU);
      ctx.stroke();
      // 五芒星爆
      ctx.globalAlpha = hk;
      ctx.fillStyle = '#FFFDE8';
      for (let i = 0; i < 5; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI * 2) / 5 + 0.3);
        ctx.beginPath();
        ctx.moveTo(0, -2.6);
        ctx.lineTo(26 * hk + 12, 0);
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
    ctx.fillStyle = BROWN;
    ctx.beginPath();
    ctx.arc(6.6, -16.6 + (moving ? swing * 1.6 : Math.sin(p.animT * 2.2) * 0.6), 2.7, 0, TAU);
    ctx.fill();
  }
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
  ctx.font = `600 12.5px ${FONT}`;
  const tw = Math.min(ctx.measureText(label).width, 300);
  const bw = tw + 20;
  const bh = 24;
  const bx = x - bw / 2;
  const by = baseY - 62 + wave;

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
  ctx.fillText(label, x, by + bh / 2 + 1, bw - 12);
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
export function drawEntities(ctx, world, t) {
  const cam = world.cam.x;
  for (const m of world.movers) drawMover(ctx, m, t, cam);

  for (const e of world.entities) {
    if (e.kind === 'deco') continue;
    const margin = e.kind === 'goal' ? 200 : 80;
    if (e.x + e.w < cam - margin || e.x > cam + W + margin) continue;
    switch (e.kind) {
      case 'walker': drawWalker(ctx, e, t, cam); break;
      case 'flyer': drawFlyer(ctx, e, t, cam); break;
      case 'peach': drawPeach(ctx, e, t, cam); break;
      case 'jade': drawJade(ctx, e, t, cam); break;
      case 'heart': drawHeartPickup(ctx, e, t, cam); break;
      case 'crate': drawCrate(ctx, e, t, cam); break;
      case 'checkpoint': drawCheckpoint(ctx, e, t, cam); break;
      case 'goal': drawGoal(ctx, e, t, cam); break;
      case 'sign': drawSign(ctx, e, t, cam); break;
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
