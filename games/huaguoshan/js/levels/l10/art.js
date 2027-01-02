// ============================================================
//  levels/l10/art.js —— 4-1 · 官封弼马温（theme: heaven 天宫）
//  云海背景 / 玉砖·金桥·云海瓦片 / 天马·雷丸 / 御马监衙门 / 两幕场景
// ============================================================
import { T, W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawTaibaiArt, drawStableOfficerArt, drawDemonKingArt } from '../../art/people.js';
import * as E from '../../art/entities.js';
import { hash } from '../../engine.js';
import { getLang } from '../../i18n.js';

/* ---------------- 背景：云海天宫 ---------------- */
function drawHeavenBg(ctx, t, camX) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#6FA8D6');
  g.addColorStop(0.28, '#9CC6DE');
  g.addColorStop(0.55, '#D9D2C2');
  g.addColorStop(0.8, '#E8CBB6');
  g.addColorStop(1, '#C8A898');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 霞光（从天宫方向放射）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sx = 300 - camX * 0.03, sy = 120;
  const sg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 330);
  sg.addColorStop(0, 'rgba(255,244,200,0.34)');
  sg.addColorStop(0.25, 'rgba(255,220,150,0.12)');
  sg.addColorStop(1, 'rgba(255,200,120,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(sx - 350, 0, 700, 576);
  ctx.restore();

  // 远处天宫金殿群（视差）
  const dx = 260 - camX * 0.07;
  ctx.save();
  ctx.translate(dx, 0);
  ctx.globalAlpha = 0.9;
  // 主殿
  ctx.fillStyle = '#E8DFC8';
  ctx.fillRect(210, 236, 150, 96);
  ctx.fillStyle = '#C8A050';
  ctx.beginPath(); ctx.moveTo(184, 240); ctx.quadraticCurveTo(285, 176, 386, 240); ctx.lineTo(364, 258); ctx.lineTo(206, 258); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6A2A'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#B89040';
  ctx.fillRect(200, 258, 170, 8);
  // 侧殿 ×2
  for (const [px, pw] of [[70, 96], [440, 96]]) {
    ctx.fillStyle = '#E8DFC8';
    ctx.fillRect(px + 10, 272, pw - 20, 62);
    ctx.fillStyle = '#C8A050';
    ctx.beginPath(); ctx.moveTo(px, 274); ctx.quadraticCurveTo(px + pw / 2, 232, px + pw, 274); ctx.lineTo(px + pw - 8, 286); ctx.lineTo(px + 8, 286); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8A6A2A'; ctx.lineWidth = 1.3; ctx.stroke();
  }
  // 台阶
  ctx.fillStyle = '#E0D6BE';
  ctx.fillRect(240, 332, 90, 14);
  ctx.fillStyle = '#D2C6AA';
  ctx.fillRect(228, 346, 114, 12);
  ctx.restore();

  // 浮空仙岛剪影
  for (let i = 0; i < 3; i++) {
    const x = (((i * 420 - camX * 0.16) % (W + 300)) + W + 300) % (W + 300) - 150;
    const y = 190 + i * 46;
    ctx.fillStyle = 'rgba(190,210,220,0.5)';
    ctx.beginPath();
    ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 50, y - 26, x + 100, y);
    ctx.quadraticCurveTo(x + 68, y + 14, x + 50, y + 44);
    ctx.quadraticCurveTo(x + 32, y + 14, x, y);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(120,170,140,0.55)';
    ctx.beginPath(); ctx.ellipse(x + 50, y - 4, 34, 8, 0, 0, TAU); ctx.fill();
  }

  // 云海层（多层横向云带）
  const layer = (y0, amp, speed, col, alpha) => {
    ctx.fillStyle = col;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(-20, H);
    for (let x = -20; x <= W + 40; x += 40) {
      const y = y0 + Math.sin((x + camX * speed * 0.4 + t * speed * 4) * 0.006) * amp
        + Math.sin((x + camX * 0.1) * 0.013) * amp * 0.5;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W + 40, H); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;
  };
  layer(336, 16, 0.6, '#E6EEF6', 0.8);
  layer(384, 22, 1.0, '#F2EDE4', 0.9);
  layer(442, 26, 1.4, '#E2D4C6', 0.96);

  // 仙鹤（远景）
  for (let i = 0; i < 4; i++) {
    const x = (((i * 260 + t * (10 + i * 4) - camX * 0.2) % (W + 160)) + W + 160) % (W + 160) - 80;
    const y = 120 + i * 34 + Math.sin(t * 0.8 + i) * 10;
    const fl = Math.sin(t * 6 + i * 1.3) * 8;
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 12, y - fl * 0.4); ctx.quadraticCurveTo(x - 5, y - 6 - fl, x, y);
    ctx.quadraticCurveTo(x + 5, y - 6 - fl, x + 12, y - fl * 0.4);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(200,60,50,0.8)';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 3, y + 3); ctx.stroke();
  }
}

/* ---------------- 瓦片 ---------------- */
function drawJadeTile(ctx, px, py, tx, ty, world) {
  const open = world.tile(tx, ty - 1) === ' ';
  const g = ctx.createLinearGradient(0, py, 0, py + T);
  g.addColorStop(0, open ? '#BFE0CE' : '#8FBFAA');
  g.addColorStop(1, open ? '#93C4AC' : '#6C9E8A');
  ctx.fillStyle = g;
  ctx.fillRect(px, py, T, T);
  ctx.strokeStyle = 'rgba(30,70,56,0.4)';
  ctx.lineWidth = 1;
  ctx.strokeRect(px + 0.5, py + 0.5, T - 1, T - 1);
  if (open) {
    // 金边 + 云纹
    ctx.fillStyle = '#D8B45A';
    ctx.fillRect(px, py, T, 3.2);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(px + 2, py + 4, T - 4, 1.6);
    ctx.strokeStyle = 'rgba(220,180,90,0.7)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(px + 10, py + 12, 4.4, Math.PI * 0.15, Math.PI * 0.85);
    ctx.arc(px + 21, py + 12, 4.4, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }
}

function drawGoldPlank(ctx, px, py) {
  const g = ctx.createLinearGradient(0, py, 0, py + 13);
  g.addColorStop(0, '#F2D98A');
  g.addColorStop(1, '#C89E44');
  ctx.fillStyle = g;
  rr(ctx, px, py, T, 13, 5);
  ctx.fill();
  ctx.strokeStyle = 'rgba(120,90,30,0.65)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.fillRect(px + 5, py + 3, T - 10, 1.8);
}

function drawThunderSpike(ctx, px, py) {
  // 天雷钉（金尖 + 电光）
  const cx = px + T / 2, by = py + T;
  for (const [dx, hh] of [[-8, 19], [1, 27], [10, 17]]) {
    ctx.fillStyle = '#F2F0E8';
    ctx.beginPath();
    ctx.moveTo(cx + dx - 4.6, by); ctx.lineTo(cx + dx, by - hh); ctx.lineTo(cx + dx + 4.6, by);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#3A4A66'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = 'rgba(120,160,220,0.55)';
    ctx.beginPath(); ctx.moveTo(cx + dx, by - hh); ctx.lineTo(cx + dx + 3, by); ctx.lineTo(cx + dx, by); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = 'rgba(200,60,50,0.75)';
  ctx.beginPath(); ctx.ellipse(cx, by - 3, 13, 3.4, 0, 0, TAU); ctx.fill();
}

function drawCloudSea(ctx, px, py, tx, ty, world, t) {
  // 云海（可掉下去）
  const g = ctx.createLinearGradient(0, py, 0, py + T);
  g.addColorStop(0, 'rgba(255,250,244,0.92)');
  g.addColorStop(1, 'rgba(228,214,206,0.98)');
  ctx.fillStyle = g;
  ctx.fillRect(px, py, T, T);
  if (world.tile(tx, ty - 1) !== '~') {
    ctx.fillStyle = 'rgba(255,255,255,0.96)';
    ctx.beginPath();
    ctx.arc(px + 8, py + 6 + Math.sin(t * 2 + tx * 0.6) * 1.6, 8, 0, TAU);
    ctx.arc(px + 20, py + 8 + Math.sin(t * 2 + tx * 0.6 + 1) * 1.6, 9, 0, TAU);
    ctx.arc(px + 30, py + 7, 7, 0, TAU);
    ctx.fill();
  }
  const ph = (t * 0.5 + tx * 0.3) % 1;
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.beginPath(); ctx.arc(px + 6 + ((tx * 11) % 20), py + T - ph * T, 2, 0, TAU); ctx.fill();
}

function drawHeavenTiles(ctx, world, t, mode) {
  const cam = world.cam.x;
  const span = mode === 'static' ? world.w * T : W;
  const x0 = Math.max(0, Math.floor(cam / T) - 1);
  const x1 = Math.min(world.w - 1, Math.floor((cam + span) / T) + 1);
  for (let ty = 0; ty < world.h; ty++) {
    for (let tx = x0; tx <= x1; tx++) {
      const c = world.grid[ty][tx];
      if (c === ' ') continue;
      const px = tx * T - cam, py = ty * T;
      if (c === '~') { if (mode !== 'static') drawCloudSea(ctx, px, py, tx, ty, world, t); continue; }
      if (mode === 'live') continue;
      if (c === 'G' || c === '#') drawJadeTile(ctx, px, py, tx, ty, world);
      else if (c === '=') drawGoldPlank(ctx, px, py);
      else if (c === '^') drawThunderSpike(ctx, px, py);
    }
  }
}

/* ---------------- 装饰：玉树 / 金灯柱 / 云石 ---------------- */
function drawJadeTree(ctx, x, y, t, seed) {
  ctx.save();
  ctx.translate(x, y);
  const sw = Math.sin(t * 0.9 + seed) * 3;
  // 白干
  ctx.strokeStyle = '#E8E4D4'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(sw, -26, -2, -48); ctx.stroke();
  ctx.strokeStyle = '#B8AED0'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-1.6, -4); ctx.quadraticCurveTo(sw - 1.6, -26, -3.6, -46); ctx.stroke();
  // 金叶团
  const leaf = (cx, cy, r, c1, c2) => {
    const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, 1, cx, cy, r);
    g.addColorStop(0, c1); g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx + sw * 0.4, cy, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(150,110,40,0.5)'; ctx.lineWidth = 1.1; ctx.stroke();
  };
  leaf(-14, -54, 14, '#F6E6A8', '#D8B45A');
  leaf(14, -58, 13, '#F6E6A8', '#D8B45A');
  leaf(0, -72, 15, '#FFF0B8', '#E0BC64');
  // 仙桃
  for (const [px, py] of [[-8, -44], [11, -46]]) {
    ctx.fillStyle = '#F6A8A8';
    ctx.beginPath(); ctx.arc(px + sw * 0.4, py, 4, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(150,60,60,0.5)'; ctx.lineWidth = 1; ctx.stroke();
  }
  ctx.restore();
}

function drawGoldPillarLantern(ctx, x, y, t, seed) {
  // 金灯柱
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#D8B45A';
  ctx.fillRect(-5, -58, 10, 58);
  ctx.fillStyle = '#B89040';
  ctx.fillRect(-8, -6, 16, 6);
  ctx.fillStyle = '#F2D98A';
  oRR(ctx, -13, -78, 26, 22, 5, '#F2D98A', INK, 1.3);
  ctx.fillStyle = '#C89E44';
  ctx.beginPath(); ctx.moveTo(-16, -78); ctx.lineTo(0, -92); ctx.lineTo(16, -78); ctx.closePath(); ctx.fill();
  const fl = 0.7 + Math.sin(t * 4 + seed * 3) * 0.25;
  const fg = ctx.createRadialGradient(0, -67, 1, 0, -67, 22);
  fg.addColorStop(0, `rgba(255,244,190,${0.95 * fl})`);
  fg.addColorStop(0.5, `rgba(255,206,110,${0.35 * fl})`);
  fg.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = fg;
  ctx.fillRect(-24, -92, 48, 48);
  ctx.fillStyle = `rgba(255,250,220,${0.95 * fl})`;
  ctx.beginPath(); ctx.ellipse(0, -67, 4, 6.6, 0, 0, TAU); ctx.fill();
  ctx.restore();
}

function drawCloudStone(ctx, x, y, t) {
  ctx.fillStyle = '#D8D2C4';
  ctx.beginPath();
  ctx.moveTo(x - 16, y);
  ctx.quadraticCurveTo(x - 14, y - 16, x - 2, y - 20);
  ctx.quadraticCurveTo(x + 12, y - 18, x + 14, y);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.strokeStyle = 'rgba(150,130,90,0.5)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(x - 4, y - 8, 4, 0.2, 1.4); ctx.arc(x + 5, y - 8, 4, 1.7, 2.9); ctx.stroke();
}

function drawHeavenDecos(ctx, world, t) {
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'deco') continue;
    const x = e.x - cam;
    if (x < -90 || x > W + 90) continue;
    if (e.variant === 'tree') drawJadeTree(ctx, x, e.y, t, e.seed * 6);
    else if (e.variant === 'bamboo') drawGoldPillarLantern(ctx, x, e.y, t, e.seed * 6);
    else if (e.variant === 'rock') drawCloudStone(ctx, x, e.y, t);
  }
}

/* ---------------- 实体：天马（敌）/ 雷丸 / 御马监 ---------------- */
function drawWildHorse(ctx, e, t, cam) {
  const x = e.x + e.w / 2 - cam, y = e.y + e.h;
  if (x < -70 || x > W + 70) return;
  const dir = e.dir || 1;
  const gallop = Math.sin(t * 9 + (e.seed ?? 0.3) * 5);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir < 0 ? -1 : 1, 1);
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath(); ctx.ellipse(0, 1, 22, 5, 0, 0, TAU); ctx.fill();
  const bob = Math.abs(gallop) * 2.6;
  ctx.translate(0, -bob);
  // 四腿（细长、有金蹄）
  for (const [lx, ly, ph, far] of [[-13, -22, 0, 1], [-9, -21, 1.2, 0], [11, -22, 0.6, 0], [15, -21, 1.8, 1]]) {
    const sw = Math.sin(t * 9 + ph) * 6;
    ctx.strokeStyle = far ? '#B8AFA0' : '#F6F0E2';
    ctx.lineWidth = 4.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + sw, ly + 14); ctx.lineTo(lx + sw + 2, -1); ctx.stroke();
    ctx.strokeStyle = '#3A4A66'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(lx + sw, -2); ctx.lineTo(lx + sw + 4, -2); ctx.stroke();
  }
  // 身（带腹部阴影）
  const body = ctx.createLinearGradient(0, -38, 0, -10);
  body.addColorStop(0, '#FFFBF0'); body.addColorStop(0.55, '#F2E8D6'); body.addColorStop(1, '#CDBFA8');
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.ellipse(0, -26, 21, 13, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#2E3A50'; ctx.lineWidth = 2; ctx.stroke();
  // 尾（蓝金双色）
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#3E5E8A'; ctx.lineWidth = 4.4;
  ctx.beginPath(); ctx.moveTo(-20, -30);
  ctx.quadraticCurveTo(-32, -34 + gallop * 4, -33, -46 + gallop * 5); ctx.stroke();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-20, -30);
  ctx.quadraticCurveTo(-30, -33 + gallop * 4, -31, -42 + gallop * 5); ctx.stroke();
  // 颈
  ctx.fillStyle = '#FBF5E8';
  ctx.beginPath();
  ctx.moveTo(10, -36); ctx.quadraticCurveTo(20, -44, 21, -56);
  ctx.lineTo(30, -58); ctx.quadraticCurveTo(32, -46, 22, -28);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2E3A50'; ctx.lineWidth = 2; ctx.stroke();
  // 头（长脸 + 吻）
  ctx.fillStyle = '#FFFBF0';
  ctx.beginPath();
  ctx.moveTo(21, -58); ctx.lineTo(33, -58); ctx.lineTo(40, -52); ctx.lineTo(38, -46);
  ctx.lineTo(30, -45); ctx.lineTo(21, -47);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2E3A50'; ctx.lineWidth = 2; ctx.stroke();
  // 耳
  ctx.beginPath(); ctx.moveTo(24, -58); ctx.lineTo(25, -66); ctx.lineTo(29, -59); ctx.closePath();
  ctx.fillStyle = '#FBF5E8'; ctx.fill(); ctx.stroke();
  // 鬃毛（蓝金）
  ctx.strokeStyle = '#3E5E8A'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const bx = 18 - i * 2.4, by0 = -50 - i * 2;
    ctx.beginPath(); ctx.moveTo(bx, by0);
    ctx.quadraticCurveTo(bx - 8, by0 - 3 + gallop * 2, bx - 10, by0 + 8); ctx.stroke();
  }
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 4; i++) {
    const bx = 16.4 - i * 2.4, by0 = -48 - i * 2;
    ctx.beginPath(); ctx.moveTo(bx, by0);
    ctx.quadraticCurveTo(bx - 7, by0 - 2 + gallop * 2, bx - 9, by0 + 7); ctx.stroke();
  }
  // 眼 + 鼻息
  ctx.fillStyle = '#1A2230'; ctx.beginPath(); ctx.arc(29, -53, 2, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(180,220,250,0.7)';
  ctx.beginPath(); ctx.arc(39, -49, 2, 0, TAU); ctx.fill();
  ctx.restore();
}

function drawThunderBall(ctx, e, t, cam) {
  const sd = Number.isFinite(e.seed) ? e.seed : 0.41;
  const x = e.x + e.w / 2 - cam, y = e.y + e.h / 2;
  if (x < -60 || x > W + 60) return;
  // 小雷云
  ctx.fillStyle = 'rgba(120,140,170,0.9)';
  ctx.beginPath();
  ctx.arc(x - 8, y + 2, 8, 0, TAU); ctx.arc(x, y - 3, 10, 0, TAU); ctx.arc(x + 9, y + 2, 8, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(70,90,120,0.8)'; ctx.lineWidth = 1.3; ctx.stroke();
  // 电弧
  const fl = Math.sin(t * 14 + sd * 9);
  if (fl > 0.1) {
    ctx.strokeStyle = 'rgba(180,235,255,0.95)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 2, y + 6);
    ctx.lineTo(x + 3, y + 12); ctx.lineTo(x - 3, y + 14); ctx.lineTo(x + 2, y + 20);
    ctx.stroke();
    const fg = ctx.createRadialGradient(x, y, 2, x, y, 26);
    fg.addColorStop(0, `rgba(190,235,255,${0.5 * fl})`);
    fg.addColorStop(1, 'rgba(120,180,255,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(x - 28, y - 28, 56, 56);
  }
}

function drawStableGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 260 || x + w < -260) return;
  const cx = x + w / 2;
  const by = y + h;

  // 御马监宫门
  ctx.save();
  ctx.fillStyle = '#E8DFC8';
  ctx.fillRect(cx - 110, by - 168, 220, 168);
  ctx.fillStyle = '#C8A050';
  ctx.beginPath();
  ctx.moveTo(cx - 134, by - 168); ctx.quadraticCurveTo(cx, by - 236, cx + 134, by - 168);
  ctx.lineTo(cx + 118, by - 150); ctx.lineTo(cx - 118, by - 150); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6A2A'; ctx.lineWidth = 2; ctx.stroke();
  // 匾额
  oRR(ctx, cx - 50, by - 146, 100, 30, 5, '#1E2A4A', '#D8B45A', 2.2);
  ctx.fillStyle = '#F2D98A';
  ctx.font = `700 20px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('御 马 监', cx, by - 131);
  // 朱红大门（半开）
  ctx.fillStyle = '#8E2E2A';
  ctx.fillRect(cx - 46, by - 112, 42, 112);
  ctx.fillRect(cx + 4, by - 112, 42, 112);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
  ctx.strokeRect(cx - 46, by - 112, 42, 112);
  ctx.strokeRect(cx + 4, by - 112, 42, 112);
  ctx.fillStyle = '#E8C45A';
  for (const gx of [cx - 38, cx - 22, cx - 6, cx + 12, cx + 28, cx + 44]) {
    for (let r = 0; r < 3; r++) { ctx.beginPath(); ctx.arc(gx, by - 92 + r * 30, 2.4, 0, TAU); ctx.fill(); }
  }
  // 柱
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#B8433A';
    ctx.fillRect(cx + sd * 104 - 7, by - 150, 14, 150);
    ctx.fillStyle = '#D8B45A';
    ctx.fillRect(cx + sd * 104 - 10, by - 154, 20, 8);
  }
  ctx.restore();

  // 门前公案（审马政的案桌）+ 簿册
  oRR(ctx, cx - 52, by - 40, 104, 10, 3, '#7A4E24', INK, 1.4);
  oRR(ctx, cx - 44, by - 30, 88, 30, 3, '#5A381A', INK, 1.2);
  ctx.fillStyle = '#F0E8D0';
  ctx.beginPath();
  ctx.moveTo(cx - 24, by - 46); ctx.quadraticCurveTo(cx - 10, by - 54, cx, by - 48);
  ctx.quadraticCurveTo(cx + 10, by - 54, cx + 24, by - 46);
  ctx.lineTo(cx + 20, by - 32); ctx.quadraticCurveTo(cx + 8, by - 38, cx, by - 33);
  ctx.quadraticCurveTo(cx - 8, by - 38, cx - 20, by - 32);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.strokeStyle = '#8A2A2A'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(cx, by - 49); ctx.lineTo(cx, by - 34); ctx.stroke();
  // 金云栏杆
  ctx.strokeStyle = '#D8B45A'; ctx.lineWidth = 3;
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(cx + sd * 132, by);
    ctx.lineTo(cx + sd * 132, by - 30);
    ctx.stroke();
  }
  // 天马剪影 + 金光
  const gl = ctx.createRadialGradient(cx, by - 90, 10, cx, by - 90, 130);
  gl.addColorStop(0, 'rgba(255,244,190,0.55)');
  gl.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 140, by - 230, 280, 240);
  for (let i = 0; i < 8; i++) {
    const ph = (t * 0.4 + i * 0.125) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, cx - 76 + (i * 23) % 152, by - 30 - ph * 150, 2.4 + (i % 3), '#FFF2B8');
    ctx.restore();
  }
}

function drawEntities(ctx, world, t) {
  const cam = world.cam.x;
  for (const m of world.movers) E.drawMover(ctx, m, t, cam);
  for (const e of world.entities) {
    if (e.kind === 'deco') continue;
    const margin = e.kind === 'goal' ? 280 : 100;
    if (e.x + e.w < cam - margin || e.x > cam + W + margin) continue;
    switch (e.kind) {
      case 'walker': drawWildHorse(ctx, e, t, cam); break;
      case 'flyer': drawThunderBall(ctx, e, t, cam); break;
      case 'peach': E.drawPeach(ctx, e, t, cam); break;
      case 'jade': E.drawJade(ctx, e, t, cam); break;
      case 'heart': E.drawHeartPickup(ctx, e, t, cam); break;
      case 'crate': E.drawCrate(ctx, e, t, cam); break;
      case 'checkpoint': E.drawCheckpoint(ctx, e, t, cam); break;
      case 'goal': drawStableGoal(ctx, e, t, cam); break;
      case 'sign': E.drawSign(ctx, e, t, cam); break;
      case 'npc': E.drawNpc(ctx, e, t, cam, world); break;
      case 'player': E.drawPlayer(ctx, e, t, cam); break;
    }
  }
  if (world.player) E.drawPlayer(ctx, world.player, t, cam);
}

/* ---------------- 场景一：太白金星宣诏（序幕） ---------------- */
/* 玉帝（坐于御座之上）：冕旒 + 金袍 + 玉笏。局部坐标：脚底 y=0，面朝画面前方。 */
function drawYudiArt(ctx, t) {
  const bob = Math.sin(t * 1.2) * 0.7;
  ctx.save();
  ctx.translate(0, bob);
  // 金袍（宽大坐姿）
  const rg = ctx.createLinearGradient(-22, -60, 22, 0);
  rg.addColorStop(0, '#F2D37A');
  rg.addColorStop(0.45, '#D8A93C');
  rg.addColorStop(1, '#9A7420');
  ctx.beginPath();
  ctx.moveTo(-24, 2); ctx.quadraticCurveTo(-30, -34, -14, -52);
  ctx.quadraticCurveTo(0, -58, 14, -52);
  ctx.quadraticCurveTo(30, -34, 24, 2);
  ctx.closePath();
  ctx.fillStyle = rg; ctx.fill();
  ctx.strokeStyle = 'rgba(70,46,10,0.85)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 袍纹（云纹 + 竖襟）
  ctx.strokeStyle = 'rgba(120,80,20,0.55)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(0, -50); ctx.lineTo(0, 0); ctx.stroke();
  for (const sgn of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(sgn * 12, -22, 7, 0.4, Math.PI * 1.5);
    ctx.stroke();
  }
  // 玉带
  ctx.fillStyle = '#B8302A';
  ctx.fillRect(-22, -26, 44, 6);
  ctx.fillStyle = '#FFF2C8';
  ctx.beginPath(); ctx.arc(0, -23, 4, 0, TAU); ctx.fill();
  // 袖 + 捧玉笏（双手）
  ctx.fillStyle = '#E4BE5A';
  for (const sgn of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(sgn * 20, -22, 9, 14, sgn * 0.3, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(70,46,10,0.8)'; ctx.lineWidth = 1.4; ctx.stroke();
  }
  ctx.fillStyle = '#F6F2E4';
  ctx.beginPath();
  ctx.moveTo(-5, -20); ctx.lineTo(5, -20); ctx.lineTo(4, -46); ctx.lineTo(-4, -46);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(70,60,40,0.7)'; ctx.lineWidth = 1.2; ctx.stroke();
  // 头
  ctx.fillStyle = '#F2D3A8';
  ctx.beginPath(); ctx.arc(0, -60, 12, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(80,56,26,0.85)'; ctx.lineWidth = 1.4; ctx.stroke();
  // 白须
  ctx.fillStyle = '#F7F4EA';
  ctx.beginPath();
  ctx.moveTo(-9, -56); ctx.quadraticCurveTo(0, -34, 9, -56);
  ctx.quadraticCurveTo(0, -50, -9, -56);
  ctx.closePath(); ctx.fill();
  // 眉 + 眼 + 嘴
  ctx.strokeStyle = '#4A3620'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-7, -64); ctx.lineTo(-2, -63); ctx.moveTo(2, -63); ctx.lineTo(7, -64); ctx.stroke();
  ctx.fillStyle = '#2E2216';
  ctx.beginPath(); ctx.arc(-4.4, -60, 1.4, 0, TAU); ctx.arc(4.4, -60, 1.4, 0, TAU); ctx.fill();
  // 冕冠（宽平顶冕板 + 珠旒垂穗，辨认为玉帝的关键）
  ctx.fillStyle = '#231C2E';
  ctx.fillRect(-22, -80, 44, 6);
  ctx.fillStyle = '#E8C86A';
  ctx.fillRect(-22, -80, 44, 2.4);
  ctx.strokeStyle = 'rgba(40,30,14,0.8)'; ctx.lineWidth = 1;
  ctx.strokeRect(-22, -80, 44, 6);
  // 前后珠旒（垂到眉际，珠粒串）
  for (let i = 0; i < 7; i++) {
    const rx = -19 + i * 6.4;
    const sway = Math.sin(t * 1.9 + i * 0.7) * 1.8;
    ctx.strokeStyle = 'rgba(255,232,150,0.95)'; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(rx, -74); ctx.lineTo(rx + sway, -58); ctx.stroke();
    for (let j = 0; j < 3; j++) {
      const k2 = (j + 1) / 3;
      ctx.fillStyle = j % 2 ? '#FFF6D8' : '#F2C14E';
      ctx.beginPath();
      ctx.arc(rx + sway * k2, -74 + 16 * k2, 1.8, 0, TAU);
      ctx.fill();
    }
  }
  ctx.restore();
}

function sceneEdict(ctx, t, prog) {
  const FLOOR = 396;

  /* ---- 天宫云海底 ---- */
  drawHeavenBg(ctx, t, 0);

  /* ---- 灵霄宝殿：玉阶 / 金柱 / 匾额 / 御座 ---- */
  // 殿内暖光罩（把朝堂从云海里托出来）
  ctx.save();
  const zg = ctx.createLinearGradient(0, 0, 0, FLOOR + 30);
  zg.addColorStop(0, 'rgba(255,246,214,0.55)');
  zg.addColorStop(0.6, 'rgba(255,236,186,0.35)');
  zg.addColorStop(1, 'rgba(255,230,176,0.15)');
  ctx.fillStyle = zg;
  ctx.fillRect(0, 0, W, FLOOR + 30);
  ctx.restore();

  // 玉阶（三层，中间高台）
  for (let i = 0; i < 3; i++) {
    const w2 = 300 - i * 46, y2 = FLOOR - 34 - i * 26;
    ctx.beginPath();
    ctx.moveTo(512 - w2, y2); ctx.lineTo(512 + w2, y2);
    ctx.lineTo(512 + w2 - 8, y2 - 24); ctx.lineTo(512 - w2 + 8, y2 - 24);
    ctx.closePath();
    const sg2 = ctx.createLinearGradient(0, y2 - 24, 0, y2);
    sg2.addColorStop(0, '#FBF6E8'); sg2.addColorStop(1, '#DFD3B6');
    ctx.fillStyle = sg2; ctx.fill();
    ctx.strokeStyle = 'rgba(150,128,88,0.55)'; ctx.lineWidth = 1.6; ctx.stroke();
    // 台阶中缝
    ctx.strokeStyle = 'rgba(160,140,100,0.4)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(512, y2); ctx.lineTo(512, y2 - 24); ctx.stroke();
  }
  // 殿基（前地面）
  const flg = ctx.createLinearGradient(0, FLOOR, 0, H);
  flg.addColorStop(0, '#F4ECDA');
  flg.addColorStop(0.5, '#E2D6BE');
  flg.addColorStop(1, '#B9A98C');
  ctx.fillStyle = flg;
  ctx.fillRect(0, FLOOR, W, H - FLOOR);
  ctx.fillStyle = 'rgba(216,180,90,0.75)';
  ctx.fillRect(0, FLOOR, W, 5);
  // 金砖缝
  ctx.strokeStyle = 'rgba(160,140,100,0.35)'; ctx.lineWidth = 1.4;
  for (let i = -6; i <= 6; i++) {
    ctx.beginPath();
    ctx.moveTo(512 + i * 96, FLOOR + 5);
    ctx.lineTo(512 + i * 190, H);
    ctx.stroke();
  }

  // 四根蟠龙金柱
  for (const cx0 of [56, 226, 798, 968]) {
    const pg = ctx.createLinearGradient(cx0 - 24, 0, cx0 + 24, 0);
    pg.addColorStop(0, '#9A7420');
    pg.addColorStop(0.4, '#F0CE72');
    pg.addColorStop(0.65, '#D8A93C');
    pg.addColorStop(1, '#8A6618');
    ctx.fillStyle = pg;
    ctx.fillRect(cx0 - 22, 0, 44, FLOOR - 30);
    // 柱础
    ctx.fillStyle = '#E6DCC0';
    ctx.fillRect(cx0 - 30, FLOOR - 30, 60, 16);
    ctx.strokeStyle = 'rgba(140,116,70,0.7)'; ctx.lineWidth = 1.6;
    ctx.strokeRect(cx0 - 30, FLOOR - 30, 60, 16);
    // 盘龙（螺旋金线 + 云纹）
    ctx.strokeStyle = 'rgba(255,246,206,0.75)'; ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 34; i++) {
      const yy = 20 + (i / 34) * (FLOOR - 90);
      const xx = cx0 + Math.sin(i * 0.46 + t * 0.5) * 15;
      if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.stroke();
    // 柱顶金箍
    ctx.fillStyle = '#FFF0BE';
    ctx.fillRect(cx0 - 26, 0, 52, 14);
  }

  // 匾额「灵霄宝殿」
  ctx.fillStyle = '#2A2242';
  oRR(ctx, 512 - 130, 20, 260, 48, 8, '#2A2242', '#E8C86A', 3);
  ctx.fillStyle = '#FFE8A6';
  ctx.font = `700 28px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('灵 霄 宝 殿', 512, 45);

  // 御座（高台正中）
  ctx.save();
  ctx.translate(512, FLOOR - 158);
  // 椅背
  ctx.beginPath();
  ctx.moveTo(-58, 0); ctx.lineTo(-58, -74);
  ctx.quadraticCurveTo(0, -104, 58, -74);
  ctx.lineTo(58, 0);
  ctx.closePath();
  const bg2 = ctx.createLinearGradient(-58, -100, 58, 0);
  bg2.addColorStop(0, '#6E5622'); bg2.addColorStop(0.4, '#C9A046'); bg2.addColorStop(1, '#5E481C');
  ctx.fillStyle = bg2; ctx.fill();
  ctx.strokeStyle = '#F2D98A'; ctx.lineWidth = 2.6; ctx.stroke();
  // 椅背云纹
  ctx.strokeStyle = 'rgba(255,240,190,0.7)'; ctx.lineWidth = 2;
  for (const sgn of [-1, 1]) {
    ctx.beginPath(); ctx.arc(sgn * 30, -44, 13, 0.4, Math.PI * 1.5); ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(0, -64, 11, 0.4, Math.PI * 1.5); ctx.stroke();
  // 座面 + 扶手（龙头）
  ctx.fillStyle = '#D8A93C';
  ctx.fillRect(-62, -14, 124, 14);
  for (const sgn of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(sgn * 58, -18, 12, 9, 0, 0, TAU);
    ctx.fillStyle = '#F0CE72'; ctx.fill();
    ctx.strokeStyle = '#6E5622'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.beginPath(); ctx.arc(sgn * 62, -24, 6, 0, TAU);
    ctx.fillStyle = '#FFF0BE'; ctx.fill();
  }
  // 玉帝
  ctx.save();
  ctx.translate(0, 2);
  ctx.scale(1.95, 1.95);
  drawYudiArt(ctx, t);
  ctx.restore();
  ctx.restore();

  /* ---- 御案：两份告状表章（龙王表 / 阎王表） ---- */
  ctx.save();
  ctx.translate(512, FLOOR - 46);
  oRR(ctx, -104, 0, 208, 12, 4, '#7A5A2E', INK, 1.6);
  oRR(ctx, -94, 12, 188, 34, 4, '#5A3E1E', INK, 1.4);
  ctx.fillStyle = '#B8302A';
  ctx.beginPath();
  ctx.moveTo(-88, 12); ctx.lineTo(88, 12); ctx.lineTo(78, 46); ctx.lineTo(-78, 46);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#F2D98A'; ctx.lineWidth = 1.6; ctx.stroke();
  // 表章（两卷并置，微微起伏）
  for (const [dx2, rot, col, label] of [[-48, -0.08, '#FBF3DA', '龙王表'], [48, 0.09, '#F6EED4', '阎王表']]) {
    ctx.save();
    ctx.translate(dx2, -6);
    ctx.rotate(rot + Math.sin(t * 1.4 + dx2) * 0.02);
    oRR(ctx, -38, -12, 76, 26, 3, col, '#8A6A3A', 1.6);
    ctx.strokeStyle = 'rgba(120,96,56,0.5)'; ctx.lineWidth = 1.2;
    for (let i = 0; i < 2; i++) {
      ctx.beginPath(); ctx.moveTo(-26, -2 + i * 7); ctx.lineTo(26, -2 + i * 7); ctx.stroke();
    }
    ctx.fillStyle = '#8A2418';
    ctx.font = `700 15px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(label, 0, 1);
    ctx.restore();
  }
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 天兵两队（殿前左右，持戟肃立） ---- */
  for (const [gx, gd] of [[318, 1], [706, -1]]) {
    ctx.save();
    ctx.translate(gx, FLOOR + 6);
    ctx.scale(gd * 1.35, 1.35);
    // 甲身
    ctx.fillStyle = '#C9D6E6';
    ctx.beginPath();
    ctx.moveTo(-11, 0); ctx.quadraticCurveTo(-14, -28, -8, -38);
    ctx.lineTo(8, -38); ctx.quadraticCurveTo(14, -28, 11, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(40,52,70,0.85)'; ctx.lineWidth = 1.4; ctx.stroke();
    // 甲片
    ctx.strokeStyle = 'rgba(70,88,112,0.6)'; ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(-11, -12 - i * 8); ctx.lineTo(11, -12 - i * 8); ctx.stroke();
    }
    // 头盔 + 盔缨
    ctx.beginPath(); ctx.arc(0, -46, 9, 0, TAU);
    ctx.fillStyle = '#E8C86A'; ctx.fill();
    ctx.strokeStyle = 'rgba(70,52,16,0.85)'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -56, 4.6, 0, TAU);
    ctx.fillStyle = '#C8402A'; ctx.fill();
    // 长戟
    ctx.strokeStyle = '#7A5230'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(16, 12); ctx.lineTo(16, -74); ctx.stroke();
    ctx.strokeStyle = '#DCE6F2'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(16, -72); ctx.lineTo(16, -92); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(18, -84); ctx.quadraticCurveTo(30, -78, 24, -68);
    ctx.stroke();
    ctx.restore();
  }

  /* ---- 龙王（左，举表告状）与阎王（右，举表告状） ---- */
  // 龙王：需 palette 参数 → 用 drawMonkey 之类不行；用 drawDragonKingArt 需要 import，此处以通用剪影代替
  // （若该图未导入，则以下用简化龙王立绘）
  for (const [kx2, kd, kcol, klbl] of [[176, 1, '#2F7F6E', '龙 王'], [850, -1, '#5A3A6A', '阎 王']]) {
    ctx.save();
    ctx.translate(kx2, FLOOR + 8);
    ctx.scale(kd * 1.35, 1.35);
    // 袍
    const kg = ctx.createLinearGradient(-20, -52, 20, 0);
    kg.addColorStop(0, kcol); kg.addColorStop(1, 'rgba(20,16,26,0.9)');
    ctx.beginPath();
    ctx.moveTo(-20, 0); ctx.quadraticCurveTo(-24, -30, -12, -46);
    ctx.lineTo(12, -46); ctx.quadraticCurveTo(24, -30, 20, 0);
    ctx.closePath(); ctx.fillStyle = kg; ctx.fill();
    ctx.strokeStyle = 'rgba(20,16,26,0.85)'; ctx.lineWidth = 1.5; ctx.stroke();
    // 头 + 冠角
    ctx.beginPath(); ctx.arc(0, -54, 11, 0, TAU);
    ctx.fillStyle = '#E6BFA0'; ctx.fill();
    ctx.strokeStyle = 'rgba(40,26,16,0.85)'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.strokeStyle = '#E8C86A'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-7, -62); ctx.quadraticCurveTo(-13, -72, -8, -74); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(7, -62); ctx.quadraticCurveTo(13, -72, 8, -74); ctx.stroke();
    // 白须
    ctx.fillStyle = '#F5F2E8';
    ctx.beginPath();
    ctx.moveTo(-8, -50); ctx.quadraticCurveTo(0, -30, 8, -50);
    ctx.quadraticCurveTo(0, -45, -8, -50);
    ctx.closePath(); ctx.fill();
    // 举着的告状表
    ctx.save();
    ctx.translate(18, -40 + Math.sin(t * 1.6 + kx2) * 3);
    ctx.rotate(-0.18);
    oRR(ctx, -16, -10, 32, 20, 3, '#FBF3DA', '#8A6A3A', 1.4);
    ctx.strokeStyle = 'rgba(120,96,56,0.55)'; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(-11, -3); ctx.lineTo(11, -3); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-11, 4); ctx.lineTo(11, 4); ctx.stroke();
    ctx.restore();
    ctx.restore();
    // 名牌
    ctx.save();
    ctx.fillStyle = 'rgba(28,22,40,0.85)';
    oRR(ctx, kx2 - 32, FLOOR - 124, 64, 20, 5, 'rgba(28,22,40,0.85)', '#E8C86A', 1.4);
    ctx.fillStyle = '#FFE8A6';
    ctx.font = `700 12px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(klbl, kx2, FLOOR - 114);
    ctx.restore();
  }
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 太白金星（殿前中央，捧笏奏事） ---- */
  ctx.save();
  ctx.globalAlpha = 0.22; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(512, FLOOR + 14, 46, 10, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(318, FLOOR + 10);
  ctx.scale(2.24, 2.24);
  drawTaibaiArt(ctx, 0, 0, t, 0.3);
  ctx.restore();
  // 笏板
  ctx.save();
  ctx.translate(356, FLOOR - 78 + Math.sin(t * 4) * 2);
  ctx.rotate(0.3);
  oRR(ctx, -5, -26, 10, 34, 3, '#F6F2E4', 'rgba(80,66,40,0.8)', 1.4);
  ctx.restore();
  // 奏事气泡
  ctx.save();
  ctx.translate(228, FLOOR - 200 + Math.sin(t * 1.6) * 5);
  ctx.beginPath(); ctx.ellipse(0, 0, 130, 34, 0, 0, TAU);
  ctx.fillStyle = 'rgba(255,252,238,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(120,90,50,0.55)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(92, 26); ctx.lineTo(120, 46); ctx.lineTo(80, 30); ctx.closePath();
  ctx.fillStyle = 'rgba(255,252,238,0.94)'; ctx.fill();
  ctx.fillStyle = '#5A3A1A';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('不如降一道招安圣旨', 0, -8);
  ctx.font = `600 12px ${FONT}`;
  ctx.fillStyle = '#7A5A2A';
  ctx.fillText('宣他上界，授他一个官职', 0, 12);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 圣旨卷轴（自玉帝御案飞下，金光随行） ---- */
  ctx.save();
  const kk = (Math.sin(t * 0.8) * 0.5 + 0.5);         // 0..1 缓缓往返
  const sx3 = 706;                                     // 悬于殿前右侧，不压气泡
  const sy3 = FLOOR - 252 + kk * 26;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sg2 = ctx.createRadialGradient(sx3, sy3, 6, sx3, sy3, 90);
  sg2.addColorStop(0, 'rgba(255,238,170,0.5)');
  sg2.addColorStop(1, 'rgba(255,230,150,0)');
  ctx.fillStyle = sg2;
  ctx.beginPath(); ctx.arc(sx3, sy3, 90, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.translate(sx3, sy3);
  ctx.rotate(-0.05 + Math.sin(t * 1.2) * 0.02);
  ctx.scale(0.86, 0.86);
  // 黄绫卷身
  oRR(ctx, -96, -22, 192, 44, 4, '#FBF0C8', '#8A6A3A', 2);
  // 两端金轴
  for (const sgn of [-1, 1]) {
    oRR(ctx, sgn * 96 - 10, -28, 20, 56, 6, '#D8A93C', INK, 1.6);
    oCircle(ctx, sgn * 96, -30, 5, '#FFF0BE', INK, 1.2);
  }
  // 诏文
  ctx.fillStyle = '#8A2418';
  ctx.font = `700 20px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '招  安  圣  旨' : 'DECREE OF AMNESTY', 0, -4);
  ctx.strokeStyle = 'rgba(140,110,60,0.45)'; ctx.lineWidth = 1.4;
  for (let i = 0; i < 2; i++) {
    ctx.beginPath(); ctx.moveTo(-70, 8 + i * 7); ctx.lineTo(70, 8 + i * 7); ctx.stroke();
  }
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 飘云 / 金屑 ---- */
  for (let i = 0; i < 5; i++) {
    const x = ((i * 260 + t * 12) % (W + 320)) - 160;
    ctx.fillStyle = 'rgba(255,255,255,0.42)';
    ctx.beginPath();
    ctx.arc(x, 520, 44, 0, TAU);
    ctx.arc(x + 52, 534, 34, 0, TAU);
    ctx.arc(x - 46, 536, 30, 0, TAU);
    ctx.fill();
  }
  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.3 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8;
    sparkle(ctx, 50 + ((i * 131) % (W - 100)) + Math.sin(t + i) * 12, 40 + ph * 330, 2.2 + (i % 3), '#FFE9A8');
    ctx.restore();
  }
}

/* ---------------- 场景二：自封「齐天大圣」（结局幕） ---------------- */
function sceneQitian(ctx, t, prog) {
  // 花果山朝霞 + 云海
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#F6C88A');
  g.addColorStop(0.4, '#F2B37A');
  g.addColorStop(0.7, '#D98A6A');
  g.addColorStop(1, '#8A5A52');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 朝阳
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sx = 512, sy = 250;
  const sg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 320);
  sg.addColorStop(0, 'rgba(255,246,200,0.8)');
  sg.addColorStop(0.3, 'rgba(255,214,140,0.32)');
  sg.addColorStop(1, 'rgba(255,180,110,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
  ctx.fillStyle = '#FFF0C0';
  ctx.beginPath(); ctx.arc(sx, sy, 58, 0, TAU); ctx.fill();

  // 以下整组（山/台/人物/旗）上移，避开下方文字条
  ctx.save();
  ctx.translate(0, -84);
  // 花果山剪影
  ctx.fillStyle = '#6A4A4A';
  ctx.beginPath();
  ctx.moveTo(140, 420);
  ctx.quadraticCurveTo(280, 250, 420, 300);
  ctx.quadraticCurveTo(520, 330, 610, 250);
  ctx.quadraticCurveTo(760, 180, 900, 420);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7A5A50';
  ctx.beginPath();
  ctx.moveTo(0, 420); ctx.quadraticCurveTo(120, 360, 260, 420); ctx.closePath(); ctx.fill();

  // 山石平台
  ctx.fillStyle = '#4A3A3A';
  ctx.beginPath();
  ctx.moveTo(0, 420); ctx.lineTo(W, 420); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5E4A46';
  ctx.beginPath();
  ctx.moveTo(0, 420); ctx.lineTo(W, 420); ctx.lineTo(W, 434); ctx.lineTo(0, 434); ctx.closePath(); ctx.fill();

  // 六位兄长（后排，剪影感：缩小立在两侧）
  const KINGS = [
    { kind: 'niu', x: 104, sc: 1.5 }, { kind: 'jiao', x: 196, sc: 1.38 }, { kind: 'peng', x: 278, sc: 1.32 },
    { kind: 'shituo', x: 764, sc: 1.4 }, { kind: 'mihou', x: 846, sc: 1.34 }, { kind: 'yurong', x: 930, sc: 1.42 },
  ];
  ctx.save();
  ctx.globalAlpha = 0.92;
  KINGS.forEach((k, i) => {
    ctx.save();
    ctx.translate(k.x, 424);
    ctx.scale(k.sc, k.sc);
    drawDemonKingArt(ctx, 0, 0, t, i * 1.3, k.kind);
    ctx.restore();
  });
  ctx.restore();

  // 大旗（齐天大圣）—— 立在山岩上，旗面随风猎猎
  const poleX = 600;
  ctx.strokeStyle = '#3A2A22'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(poleX, 424); ctx.lineTo(poleX - 6, 120); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.arc(poleX - 6, 114, 7, 0, TAU); ctx.fill();
  // 旗面
  ctx.save();
  ctx.translate(poleX, 126);
  const wave = (u) => Math.sin(u * 5 - t * 4) * 8 * u;
  ctx.beginPath();
  ctx.moveTo(2, 0);
  for (let i = 0; i <= 10; i++) { const u = i / 10; ctx.lineTo(2 + u * 160, 18 * u + wave(u) * 0.4); }
  for (let i = 10; i >= 0; i--) { const u = i / 10; ctx.lineTo(2 + u * 160, 18 * u + wave(u) * 0.4 + 190); }
  ctx.closePath();
  const fg = ctx.createLinearGradient(0, 0, 190, 200);
  fg.addColorStop(0, '#C8362E'); fg.addColorStop(1, '#8E1F1C');
  ctx.fillStyle = fg;
  ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 3; ctx.stroke();
  // 旗上四个大字（竖排，随旗起伏）
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 46px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const chars = ['齐', '天', '大', '圣'];
  for (let i = 0; i < 4; i++) {
    const u = 0.52;
    ctx.save();
    ctx.translate(2 + u * 160, 18 * u + wave(u) * 0.4 + 26 + i * 44);
    ctx.rotate(Math.sin(u * 5 - t * 4) * 0.06);
    ctx.fillText(chars[i], 0, 0);
    ctx.restore();
  }
  // 旗边金穗
  ctx.strokeStyle = '#F2D98A'; ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    const u = 0.1 + i * 0.12;
    const bx = 2 + u * 160, byy = 18 * u + wave(u) * 0.4 + 190;
    ctx.beginPath(); ctx.moveTo(bx, byy); ctx.lineTo(bx - 2, byy + 14); ctx.stroke();
  }
  ctx.restore();

  // 悟空（站在旗前岩石上，叉腰仰头）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const gl = ctx.createRadialGradient(500, 330, 8, 500, 330, 160);
  gl.addColorStop(0, 'rgba(255,236,170,0.42)');
  gl.addColorStop(1, 'rgba(255,220,120,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(330, 150, 340, 280);
  ctx.restore();
  // 岩石
  ctx.fillStyle = '#4E3C38';
  ctx.beginPath();
  ctx.moveTo(400, 424); ctx.quadraticCurveTo(440, 372, 512, 376);
  ctx.quadraticCurveTo(566, 378, 590, 424); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.save();
  ctx.translate(494, 380);
  ctx.scale(3.1, 3.1);
  ctx.translate(0, Math.sin(t * 1.6) * 1.2);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, form: { armor: true, staff: true, cloud: true } }), t);
  ctx.restore();

  // 群猴欢呼（小剪影）
  for (let i = 0; i < 7; i++) {
    const x = 330 + i * 70 + (i % 2) * 12;
    const hop = Math.abs(Math.sin(t * 4 + i * 0.8)) * 8;
    ctx.fillStyle = 'rgba(60,42,40,0.8)';
    ctx.beginPath();
    ctx.ellipse(x, 418 - hop, 9, 11, 0, 0, TAU);
    ctx.fill();
    ctx.beginPath(); ctx.arc(x, 404 - hop, 6.4, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(60,42,40,0.8)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x + 6, 416 - hop); ctx.lineTo(x + 16, 408 - hop - Math.abs(Math.sin(t * 6 + i)) * 6); ctx.stroke();
  }

  // 远处被撞破的南天门（残破门框 + 断梁，云中）
  ctx.save();
  ctx.translate(838, 300);
  ctx.globalAlpha = 0.9;
  // 门柱
  for (const sgn of [-1, 1]) {
    ctx.fillStyle = '#8E7A4A';
    ctx.beginPath();
    ctx.moveTo(sgn * 46 - 11, 0);
    ctx.lineTo(sgn * 46 - 11, -64 - (sgn > 0 ? 26 : 0));
    ctx.lineTo(sgn * 46 + 11, -64 - (sgn > 0 ? 26 : 0));
    ctx.lineTo(sgn * 46 + 11, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(50,36,16,0.75)'; ctx.lineWidth = 1.4; ctx.stroke();
  }
  // 断梁（斜挂）
  ctx.save();
  ctx.translate(-10, -72);
  ctx.rotate(0.34 + Math.sin(t * 1.3) * 0.02);
  ctx.fillStyle = '#A08A52';
  ctx.fillRect(-58, -8, 116, 16);
  ctx.strokeStyle = 'rgba(50,36,16,0.75)'; ctx.lineWidth = 1.4;
  ctx.strokeRect(-58, -8, 116, 16);
  ctx.restore();
  // 断裂木屑 + 飘散
  ctx.fillStyle = '#C0A66A';
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.4 + i * 0.2) % 1;
    ctx.globalAlpha = (1 - ph) * 0.8;
    ctx.beginPath();
    ctx.ellipse(20 + i * 14 - ph * 30, -46 + ph * 70, 6, 3, i, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // 落下的匾（倒挂）
  ctx.save();
  ctx.translate(-52, 10);
  ctx.rotate(0.6);
  oRR(ctx, -34, -12, 68, 24, 4, '#3A2E52', '#D8B45A', 1.6);
  ctx.fillStyle = '#FFE8A6';
  ctx.font = `700 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '南天门' : 'S. GATE', 0, 1);
  ctx.restore();
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  // 地上扔掉的「弼马温」官帽与官印（被推倒公案后甩出）
  ctx.save();
  ctx.translate(690, 420);
  // 官帽（乌纱，倒扣）
  ctx.save();
  ctx.translate(0, -6);
  ctx.rotate(-0.5);
  ctx.fillStyle = '#2C2C3A';
  ctx.beginPath();
  ctx.ellipse(0, 0, 16, 10, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,232,170,0.7)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 双翅
  for (const sgn of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(sgn * 22, -3, 12, 4.6, sgn * 0.2, 0, TAU);
    ctx.fillStyle = '#2C2C3A'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,232,170,0.6)'; ctx.lineWidth = 1.2; ctx.stroke();
  }
  ctx.fillStyle = '#E8C86A';
  ctx.beginPath(); ctx.arc(0, -6, 3.4, 0, TAU); ctx.fill();
  ctx.restore();
  // 官印（方印，半埋土）
  ctx.save();
  ctx.translate(34, -4);
  ctx.rotate(0.22);
  oRR(ctx, -13, -14, 26, 20, 3, '#B87A3A', 'rgba(60,36,14,0.85)', 1.4);
  oRR(ctx, -13, -24, 26, 10, 3, '#E8C86A', 'rgba(60,36,14,0.85)', 1.2);
  ctx.fillStyle = 'rgba(180,40,30,0.85)';
  ctx.font = `700 11px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '印' : 'SEAL', 0, -4);
  ctx.restore();
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  ctx.restore();   // 结束整体上移
  // 金屑
  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.3 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8;
    sparkle(ctx, 40 + ((i * 149) % (W - 80)) + Math.sin(t + i) * 14, 20 + ph * 320, 2.2 + (i % 3), '#FFEFB0');
    ctx.restore();
  }
}

export const art = {
  name: 'heaven',
  music: 'theme',
  staticTiles: true,
  drawBackground: drawHeavenBg,
  drawTiles: drawHeavenTiles,
  drawDecos: drawHeavenDecos,
  drawEntities,
  scenes: {
    edict: sceneEdict,
    qitian: sceneQitian,
  },
};
