// ============================================================
//  levels/l4/art.js —— 2-3 · 学人礼（南赡部洲城镇，主题 town）
//  城镇背景 / 青石街面 / 屋檐平台 / 城门
// ============================================================
import { CFG } from '../../config.js';
import { clamp, hash } from '../../engine.js';
import { T, W, H, TAU, FONT, INK, rr, drawCloud, ridge, sparkle, oCircle, oRR } from '../../art/core.js';
import { getLang } from '../../i18n.js';
import * as E from '../../art/entities.js';

/* ---------- 背景：黄昏城镇 ---------- */
function drawTownBg(ctx, t, camX) {
  const HOR = 352;
  const sky = ctx.createLinearGradient(0, 0, 0, HOR);
  sky.addColorStop(0, '#3E4E7A');
  sky.addColorStop(0.5, '#9A7E96');
  sky.addColorStop(1, '#F2C08C');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, HOR);
  // 月牙
  oCircle(ctx, 840, 84, 22, '#FFF4D2', null);
  ctx.fillStyle = '#41527C';
  ctx.beginPath();
  ctx.arc(850, 76, 20, 0, TAU);
  ctx.fill();
  // 云
  for (let i = 0; i < 5; i++) {
    const cx = ((i * 230 + t * 6 - camX * 0.1) % (W + 340) + W + 340) % (W + 340) - 170;
    drawCloud(ctx, cx, 66 + (i % 3) * 44, 0.6 + (i % 2) * 0.3, 0.32);
  }
  // 远山与城墙剪影
  ridge(ctx, camX * 0.05, HOR - 4, 90, '#5B5A78', 1.3, 0.0034, 0.7);
  ctx.fillStyle = '#4A4360';
  ctx.fillRect(0, HOR - 46, W, 46);
  for (let i = 0; i < 20; i++) ctx.fillRect(i * 56 - ((camX * 0.2) % 56), HOR - 58, 26, 14);
  // 屋舍（视差）
  const off = camX * 0.35;
  for (let i = 0; i < 10; i++) {
    const bx = ((i * 176 - off) % (W + 360) + W + 360) % (W + 360) - 180;
    const bh = 96 + (i % 3) * 34;
    ctx.fillStyle = i % 2 ? '#6E5340' : '#7A5C46';
    ctx.fillRect(bx, HOR - bh, 132, bh);
    ctx.fillStyle = '#3E3330';
    ctx.beginPath();
    ctx.moveTo(bx - 18, HOR - bh);
    ctx.lineTo(bx + 66, HOR - bh - 34);
    ctx.lineTo(bx + 150, HOR - bh);
    ctx.closePath();
    ctx.fill();
    // 亮着的窗
    for (let k = 0; k < 3; k++) {
      ctx.fillStyle = 'rgba(255,214,140,0.92)';
      ctx.fillRect(bx + 14 + k * 40, HOR - bh + 30, 26, 30);
    }
    // 灯笼
    ctx.strokeStyle = 'rgba(40,26,16,0.7)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(bx + 66, HOR - bh + 2);
    ctx.lineTo(bx + 66, HOR - bh + 6);
    ctx.stroke();
    ctx.fillStyle = '#D9483E';
    ctx.beginPath();
    ctx.ellipse(bx + 66, HOR - bh + 14, 7, 9, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#FFD98A';
    ctx.beginPath();
    ctx.ellipse(bx + 66, HOR - bh + 14, 3, 6, 0, 0, TAU);
    ctx.fill();
  }
  // 街面石基
  const gg = ctx.createLinearGradient(0, HOR, 0, H);
  gg.addColorStop(0, '#7C6B58');
  gg.addColorStop(1, '#3A3028');
  ctx.fillStyle = gg;
  ctx.fillRect(0, HOR, W, H - HOR);
}

/* ---------- 瓦片 ---------- */
function drawTownTile(ctx, px, py, tx, ty, world) {
  const open = world.tile(tx, ty - 1) === ' ';
  // 砖墙
  ctx.fillStyle = '#5B4A3C';
  ctx.fillRect(px, py, T, T);
  ctx.strokeStyle = 'rgba(20,14,10,0.25)';
  ctx.lineWidth = 1;
  ctx.strokeRect(px + 0.5, py + 0.5, T - 1, T - 1);
  if (open) {
    // 青石板路沿
    const g = ctx.createLinearGradient(0, py - 4, 0, py + 12);
    g.addColorStop(0, '#B4A48E');
    g.addColorStop(1, '#8A7862');
    ctx.fillStyle = g;
    rr(ctx, px - 1, py - 4, T + 2, 16, 5);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.fillRect(px + 3, py - 3, T - 6, 2);
  }
}

function drawTownRoof(ctx, px, py) {
  // 翘角瓦檐：中间厚、两端起翘
  const g = ctx.createLinearGradient(0, py - 8, 0, py + 16);
  g.addColorStop(0, '#6B7B8E');
  g.addColorStop(0.45, '#46556A');
  g.addColorStop(1, '#26303C');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(px - 12, py + 2);
  ctx.quadraticCurveTo(px - 2, py - 4, px + 4, py - 6);
  ctx.lineTo(px + T - 4, py - 6);
  ctx.quadraticCurveTo(px + T + 2, py - 4, px + T + 12, py + 2);
  ctx.quadraticCurveTo(px + T + 2, py + 14, px + T - 4, py + 16);
  ctx.lineTo(px + 4, py + 16);
  ctx.quadraticCurveTo(px - 2, py + 14, px - 12, py + 2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(14,20,28,0.55)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  // 瓦楞
  ctx.strokeStyle = 'rgba(18,26,36,0.5)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(px + 5 + i * 8, py - 5);
    ctx.lineTo(px + 5 + i * 8, py + 14);
    ctx.stroke();
  }
  // 檐口高光
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(px + 2, py - 6, T - 4, 2);
}

function drawTownSpike(ctx, px, py) {
  // 拒马（木刺栅）
  ctx.strokeStyle = '#6B4F30';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(px + 5 + i * 11, py + T);
    ctx.lineTo(px + 12 + i * 11, py + 8);
    ctx.stroke();
  }
  ctx.strokeStyle = '#8A6A40';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(px + 2, py + 18);
  ctx.lineTo(px + T - 2, py + 18);
  ctx.stroke();
}

function drawTownTiles(ctx, world, t, mode) {
  // 城镇瓦片全是静态的：mode==='live' 时直接不画
  if (mode === 'live') return;
  const cam = world.cam.x;
  const span = mode === 'static' ? world.w * T : W;
  const x0 = Math.max(0, Math.floor(cam / T) - 1);
  const x1 = Math.min(world.w - 1, Math.floor((cam + span) / T) + 1);
  for (let ty = 0; ty < world.h; ty++) {
    for (let tx = x0; tx <= x1; tx++) {
      const c = world.grid[ty][tx];
      if (c === ' ') continue;
      const px = tx * T - cam, py = ty * T;
      if (c === '=') drawTownRoof(ctx, px, py);
      else if (c === '^') drawTownSpike(ctx, px, py);
      else drawTownTile(ctx, px, py, tx, ty, world);
    }
  }
}

/* ---------- 装饰：行道树 / 旗杆幌子 / 石墩 ---------- */
function drawTownDecos(ctx, world, t) {
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'deco') continue;
    const x = e.x - cam;
    if (x < -140 || x > W + 140) continue;
    if (e.variant === 'tree') {
      ctx.fillStyle = '#5A4028';
      ctx.fillRect(x - 4, e.y - 44, 8, 44);
      ctx.fillStyle = '#3F6B4A';
      for (const [ox, oy, r] of [[0, -56, 24], [-14, -44, 16], [14, -46, 15]]) {
        ctx.beginPath();
        ctx.arc(x + ox, e.y + oy, r, 0, TAU);
        ctx.fill();
      }
    } else if (e.variant === 'bamboo') {
      // 幌子旗
      const sway = Math.sin(t * 1.6 + e.seed) * 3;
      ctx.strokeStyle = '#6B4F30';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x, e.y);
      ctx.lineTo(x, e.y - 62);
      ctx.stroke();
      ctx.fillStyle = '#C8563E';
      ctx.beginPath();
      ctx.moveTo(x, e.y - 62);
      ctx.lineTo(x + 22 + sway, e.y - 56);
      ctx.lineTo(x + 20 + sway, e.y - 30);
      ctx.lineTo(x, e.y - 34);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillStyle = '#6E6357';
      rr(ctx, x - 14, e.y - 18, 28, 18, 6);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      rr(ctx, x - 11, e.y - 16, 10, 5, 3);
      ctx.fill();
    }
  }
}

/* ---------- 城门（终点） ---------- */
function drawCityGate(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w, h = e.h;
  if (x > W + 240 || x + w < -240) return;
  const cx = x + w / 2;
  // 城台
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, '#8C7A64');
  g.addColorStop(1, '#4E4336');
  ctx.fillStyle = g;
  ctx.fillRect(x - 20, y + h * 0.42, w + 40, h * 0.58);
  // 城门洞
  ctx.fillStyle = '#251C14';
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.22, y + h);
  ctx.lineTo(cx - w * 0.22, y + h * 0.66);
  ctx.quadraticCurveTo(cx, y + h * 0.5, cx + w * 0.22, y + h * 0.66);
  ctx.lineTo(cx + w * 0.22, y + h);
  ctx.closePath();
  ctx.fill();
  // 城楼
  ctx.fillStyle = '#6E5744';
  ctx.fillRect(cx - w * 0.36, y + h * 0.2, w * 0.72, h * 0.24);
  // 飞檐屋顶
  ctx.fillStyle = '#2E3A48';
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.52, y + h * 0.22);
  ctx.quadraticCurveTo(cx - w * 0.3, y + h * 0.02, cx, y - h * 0.04);
  ctx.quadraticCurveTo(cx + w * 0.3, y + h * 0.02, cx + w * 0.52, y + h * 0.22);
  ctx.closePath();
  ctx.fill();
  // 匾
  ctx.fillStyle = '#25180F';
  rr(ctx, cx - 46, y + h * 0.24, 92, 22, 4);
  ctx.fill();
  ctx.fillStyle = '#FFE09A';
  ctx.font = `800 12px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '南赡部洲' : 'SOUTHERN CONTINENT', cx, y + h * 0.24 + 11, 86);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  // 两盏灯笼
  for (const dx of [-w * 0.3, w * 0.3]) {
    const ly = y + h * 0.46 + Math.sin(t * 2 + dx) * 1.5;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const lg = ctx.createRadialGradient(cx + dx, ly, 2, cx + dx, ly, 46);
    lg.addColorStop(0, 'rgba(255,190,110,0.5)');
    lg.addColorStop(1, 'rgba(255,190,110,0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.arc(cx + dx, ly, 46, 0, TAU);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#D9483E';
    ctx.beginPath();
    ctx.ellipse(cx + dx, ly, 8, 11, 0, 0, TAU);
    ctx.fill();
  }
}

/* ---------- 实体 ---------- */
function drawEntities(ctx, world, t) {
  const cam = world.cam.x;
  for (const m of world.movers) E.drawMover(ctx, m, t, cam);
  for (const e of world.entities) {
    if (e.kind === 'deco') continue;
    const margin = e.kind === 'goal' ? 220 : 90;
    if (e.x + e.w < cam - margin || e.x > cam + W + margin) continue;
    switch (e.kind) {
      case 'walker': E.drawWalker(ctx, e, t, cam); break;
      case 'flyer': E.drawFlyer(ctx, e, t, cam); break;
      case 'peach': E.drawPeach(ctx, e, t, cam); break;
      case 'jade': E.drawJade(ctx, e, t, cam); break;
      case 'heart': E.drawHeartPickup(ctx, e, t, cam); break;
      case 'crate': E.drawCrate(ctx, e, t, cam); break;
      case 'checkpoint': E.drawCheckpoint(ctx, e, t, cam); break;
      case 'goal': drawCityGate(ctx, e, t, cam); break;
      case 'sign': E.drawSign(ctx, e, t, cam); break;
      case 'npc': E.drawNpc(ctx, e, t, cam, world); break;
      case 'player': break;
    }
  }
  if (world.player) E.drawPlayer(ctx, world.player, t, cam);
}

export const art = {
  name: 'town',
  music: 'theme',
  staticTiles: true,
  drawBackground: drawTownBg,
  drawTiles: drawTownTiles,
  drawDecos: drawTownDecos,
  drawEntities,
  scenes: {},
};
