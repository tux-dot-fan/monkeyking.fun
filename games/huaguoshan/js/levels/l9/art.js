// ============================================================
//  levels/l9/art.js —— 3-4 · 大闹地府（theme: underworld 幽冥界）
//  背景 / 瓦片（支持 static|live 离屏缓存）/ 装饰 / 实体 / 两幕场景
// ============================================================
import { T, W, H, TAU, FONT, INK, rr, sparkle, sph, oEllipse, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawBackdrop } from '../../art/atmosphere.js';
import { drawGhostArt, drawOxHeadArt, drawHorseFaceArt, drawYamaArt } from '../../art/people.js';
import * as E from '../../art/entities.js';
import { hash } from '../../engine.js';
import { getLang } from '../../i18n.js';

/* ---------------- 背景：幽冥界 · 鬼门关 ---------------- */
function drawUnderworldBg(ctx, t, camX) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0A0F1E');
  g.addColorStop(0.35, '#141A32');
  g.addColorStop(0.7, '#1A1230');
  g.addColorStop(1, '#070610');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 惨白的冥月
  const mx = 830 - camX * 0.02;
  const mg = ctx.createRadialGradient(mx, 92, 8, mx, 92, 96);
  mg.addColorStop(0, 'rgba(232,224,200,0.85)');
  mg.addColorStop(0.35, 'rgba(200,190,170,0.32)');
  mg.addColorStop(1, 'rgba(180,170,150,0)');
  ctx.fillStyle = mg;
  ctx.fillRect(mx - 110, 0, 220, 200);
  ctx.fillStyle = '#E8E0C8';
  ctx.beginPath(); ctx.arc(mx, 92, 26, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(120,110,100,0.35)';
  ctx.beginPath(); ctx.arc(mx - 8, 86, 6, 0, TAU); ctx.arc(mx + 7, 98, 4, 0, TAU); ctx.fill();

  // 远山剪影（两层）
  const far = (off, base, amp, col) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-20, H);
    for (let x = -20; x <= W + 20; x += 40) {
      const y = base - Math.abs(Math.sin((x + off) * 0.004)) * amp - Math.sin((x + off) * 0.011) * amp * 0.3;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W + 20, H); ctx.closePath(); ctx.fill();
  };
  far(camX * 0.06 + 120, 400, 130, 'rgba(16,16,34,0.9)');
  far(camX * 0.12 + 500, 450, 96, 'rgba(10,10,24,0.94)');

  // 远处的鬼门关城楼剪影
  const gx = 300 - camX * 0.1;
  ctx.save();
  ctx.fillStyle = 'rgba(8,8,18,0.92)';
  ctx.fillRect(gx - 90, 330, 180, 130);
  ctx.fillRect(gx - 46, 250, 92, 90);
  ctx.beginPath();
  ctx.moveTo(gx - 104, 332); ctx.quadraticCurveTo(gx, 300, gx + 104, 332);
  ctx.lineTo(gx + 92, 344); ctx.lineTo(gx - 92, 344); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(gx - 60, 252); ctx.quadraticCurveTo(gx, 222, gx + 60, 252);
  ctx.lineTo(gx + 50, 264); ctx.lineTo(gx - 50, 264); ctx.closePath(); ctx.fill();
  // 门洞（透出幽幽绿光）
  const dg = ctx.createLinearGradient(gx, 380, gx, 460);
  dg.addColorStop(0, 'rgba(120,220,170,0.35)');
  dg.addColorStop(1, 'rgba(60,140,110,0.05)');
  ctx.fillStyle = dg;
  ctx.fillRect(gx - 26, 380, 52, 80);
  ctx.restore();

  // 低垂的雾带
  for (let i = 0; i < 4; i++) {
    const y = 330 + i * 52;
    const ph = (t * 0.04 + i * 0.25) % 1;
    const gg = ctx.createLinearGradient(0, y, 0, y + 46);
    gg.addColorStop(0, 'rgba(120,110,160,0)');
    gg.addColorStop(0.5, `rgba(120,110,160,${0.10 - i * 0.015})`);
    gg.addColorStop(1, 'rgba(120,110,160,0)');
    ctx.fillStyle = gg;
    ctx.fillRect(0, y, W, 46);
    void ph;
  }

  // 漂浮的鬼火
  for (let i = 0; i < 12; i++) {
    const sd = hash(i, 3);
    const x = (((i * 137 + sd * 300 - camX * 0.3) % (W + 120)) + W + 120) % (W + 120) - 60;
    const y = 250 + sd * 200 + Math.sin(t * 1.3 + i * 1.7) * 16;
    const fl = 0.55 + Math.sin(t * 5 + i * 2) * 0.25;
    const fg = ctx.createRadialGradient(x, y, 1, x, y, 26);
    fg.addColorStop(0, `rgba(150,255,196,${0.5 * fl})`);
    fg.addColorStop(0.5, `rgba(90,200,150,${0.18 * fl})`);
    fg.addColorStop(1, 'rgba(60,160,120,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(x - 28, y - 28, 56, 56);
    ctx.fillStyle = `rgba(210,255,230,${0.75 * fl})`;
    ctx.beginPath();
    ctx.ellipse(x, y, 2.6, 4.2 + Math.sin(t * 7 + i) * 1.1, 0, 0, TAU);
    ctx.fill();
  }

  // 底部暗角
  const vg = ctx.createLinearGradient(0, H * 0.6, 0, H);
  vg.addColorStop(0, 'rgba(4,4,10,0)');
  vg.addColorStop(1, 'rgba(4,4,10,0.68)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, H * 0.6, W, H * 0.4);
}

/* ---------------- 瓦片 ---------------- */
function drawStoneTile(ctx, px, py, tx, ty, world) {
  const open = world.tile(tx, ty - 1) === ' ';
  const g = ctx.createLinearGradient(0, py, 0, py + T);
  g.addColorStop(0, open ? '#4A4E62' : '#2A2C3C');
  g.addColorStop(1, '#1A1B28');
  ctx.fillStyle = g;
  ctx.fillRect(px, py, T, T);
  // 砖缝
  ctx.strokeStyle = 'rgba(8,8,16,0.6)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(px + 0.5, py + 0.5, T - 1, T - 1);
  if ((tx + ty) % 3 === 0) {
    ctx.strokeStyle = 'rgba(120,130,160,0.16)';
    ctx.beginPath(); ctx.moveTo(px + 5, py + 18); ctx.lineTo(px + 24, py + 10); ctx.stroke();
  }
  if (open) {
    ctx.fillStyle = '#6C7390';
    ctx.fillRect(px, py, T, 3);
    // 阴苔
    if ((tx * 7 + ty * 5) % 4 === 0) {
      ctx.fillStyle = 'rgba(110,190,150,0.35)';
      ctx.beginPath();
      ctx.ellipse(px + 10 + (tx % 3) * 6, py + 2, 7, 2.4, 0, 0, TAU);
      ctx.fill();
    }
  }
}

function drawBridgePlank(ctx, px, py) {
  const g = ctx.createLinearGradient(0, py, 0, py + 13);
  g.addColorStop(0, '#5A4A46');
  g.addColorStop(1, '#30262A');
  ctx.fillStyle = g;
  rr(ctx, px, py, T, 13, 4);
  ctx.fill();
  ctx.strokeStyle = 'rgba(8,8,16,0.7)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = 'rgba(160,140,120,0.25)';
  ctx.fillRect(px + 4, py + 3, T - 8, 1.6);
}

function drawBladeSpike(ctx, px, py) {
  // 刀山
  const cx = px + T / 2, by = py + T;
  for (const [dx, hh] of [[-9, 16], [0, 24], [9, 16]]) {
    ctx.fillStyle = '#9AA2B4';
    ctx.beginPath();
    ctx.moveTo(cx + dx - 4, by); ctx.lineTo(cx + dx, by - hh); ctx.lineTo(cx + dx + 4, by);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath(); ctx.moveTo(cx + dx - 1, by); ctx.lineTo(cx + dx, by - hh); ctx.lineTo(cx + dx + 1, by); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = 'rgba(150,40,40,0.5)';
  ctx.beginPath(); ctx.ellipse(cx, by - 1, 13, 2.6, 0, 0, TAU); ctx.fill();
}

function drawBloodRiver(ctx, px, py, tx, ty, world, t) {
  // 忘川 / 血河
  const g = ctx.createLinearGradient(0, py, 0, py + T);
  g.addColorStop(0, 'rgba(96,22,34,0.94)');
  g.addColorStop(1, 'rgba(24,8,14,0.98)');
  ctx.fillStyle = g;
  ctx.fillRect(px, py, T, T);
  if (world.tile(tx, ty - 1) !== '~') {
    ctx.fillStyle = 'rgba(220,110,110,0.35)';
    ctx.beginPath();
    ctx.moveTo(px, py + 6);
    ctx.quadraticCurveTo(px + T / 2, py - 4 + Math.sin(t * 2.2 + tx) * 2.4, px + T, py + 6);
    ctx.lineTo(px + T, py + 10);
    ctx.quadraticCurveTo(px + T / 2, py + 1, px, py + 10);
    ctx.closePath();
    ctx.fill();
  }
  const ph = (t * 0.4 + tx * 0.21) % 1;
  ctx.fillStyle = 'rgba(255,170,170,0.25)';
  ctx.beginPath();
  ctx.arc(px + 8 + ((tx * 9) % 16), py + T - ph * T, 1.6, 0, TAU);
  ctx.fill();
}

function drawUnderworldTiles(ctx, world, t, mode) {
  const cam = world.cam.x;
  const span = mode === 'static' ? world.w * T : W;
  const x0 = Math.max(0, Math.floor(cam / T) - 1);
  const x1 = Math.min(world.w - 1, Math.floor((cam + span) / T) + 1);
  for (let ty = 0; ty < world.h; ty++) {
    for (let tx = x0; tx <= x1; tx++) {
      const c = world.grid[ty][tx];
      if (c === ' ') continue;
      const px = tx * T - cam, py = ty * T;
      if (c === '~') { if (mode !== 'static') drawBloodRiver(ctx, px, py, tx, ty, world, t); continue; }
      if (mode === 'live') continue;
      if (c === 'G' || c === '#') drawStoneTile(ctx, px, py, tx, ty, world);
      else if (c === '=') drawBridgePlank(ctx, px, py);
      else if (c === '^') drawBladeSpike(ctx, px, py);
    }
  }
}

/* ---------------- 装饰：枯树 / 石灯笼 / 冥碑 ---------------- */
function drawDeadTree(ctx, x, y, t, seed) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = '#2A2434';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(Math.sin(t * 0.7 + seed) * 3, -30, -2, -54);
  ctx.stroke();
  ctx.lineWidth = 3.4;
  for (const [dx, dy, ex, ey] of [[-2, -40, -22, -58], [-1, -48, 16, -66], [-2, -54, -10, -78]]) {
    ctx.beginPath();
    ctx.moveTo(dx, dy);
    ctx.quadraticCurveTo(dx + (ex - dx) * 0.5, dy + (ey - dy) * 0.4 - 6, ex + Math.sin(t * 1.2 + seed) * 2, ey);
    ctx.stroke();
  }
  ctx.restore();
}

function drawLantern(ctx, x, y, t, seed) {
  // 石灯笼，笼中一点幽绿鬼火
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#3A3A4A';
  ctx.fillRect(-4, -26, 8, 26);
  ctx.fillStyle = '#4A4A5C';
  oRR(ctx, -11, -44, 22, 20, 3, '#4A4A5C', INK, 1.2);
  ctx.fillStyle = '#2A2A38';
  ctx.beginPath();
  ctx.moveTo(-14, -44); ctx.lineTo(0, -56); ctx.lineTo(14, -44); ctx.closePath(); ctx.fill();
  const fl = 0.5 + Math.sin(t * 4 + seed * 3) * 0.3;
  const fg = ctx.createRadialGradient(0, -34, 1, 0, -34, 16);
  fg.addColorStop(0, `rgba(170,255,206,${0.85 * fl})`);
  fg.addColorStop(0.6, `rgba(90,210,150,${0.35 * fl})`);
  fg.addColorStop(1, 'rgba(60,160,120,0)');
  ctx.fillStyle = fg;
  ctx.fillRect(-18, -52, 36, 36);
  ctx.fillStyle = `rgba(220,255,236,${0.9 * fl})`;
  ctx.beginPath(); ctx.ellipse(0, -34, 3, 5, 0, 0, TAU); ctx.fill();
  ctx.restore();
}

function drawStele(ctx, x, y, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#3A3C4E';
  ctx.beginPath();
  ctx.moveTo(-11, 0); ctx.lineTo(-11, -30); ctx.quadraticCurveTo(0, -44, 11, -30); ctx.lineTo(11, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = 'rgba(160,170,200,0.35)';
  for (let i = 0; i < 3; i++) ctx.fillRect(-6, -30 + i * 8, 12, 2.4);
  ctx.restore();
}

function drawUnderworldDecos(ctx, world, t) {
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'deco') continue;
    const x = e.x - cam;
    if (x < -80 || x > W + 80) continue;
    const y = e.y;
    if (e.variant === 'tree') drawDeadTree(ctx, x, y, t, e.seed * 6);
    else if (e.variant === 'bamboo') drawLantern(ctx, x, y, t, e.seed * 6);
    else if (e.variant === 'rock') drawStele(ctx, x, y, t);
  }
}

/* ---------------- 实体：鬼卒 / 鬼火 / 判台 ---------------- */
function drawGhostSoldier(ctx, e, t, cam) {
  const x = e.x + e.w / 2 - cam, y = e.y + e.h;
  if (x < -60 || x > W + 60) return;
  const bob = Math.abs(Math.sin(t * 6 + (Number.isFinite(e.seed) ? e.seed : 0.3) * 6)) * 2.2;
  const dir = e.dir || 1;
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(dir < 0 ? -1 : 1, 1);
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(0, bob + 1, 13, 4, 0, 0, TAU); ctx.fill();
  // 鬼火披风 + 短甲
  const rg = ctx.createLinearGradient(0, -44, 0, 0);
  rg.addColorStop(0, '#3E6E5A');
  rg.addColorStop(1, '#16302A');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-11, -2); ctx.quadraticCurveTo(-13, -30, -6, -42);
  ctx.lineTo(6, -42); ctx.quadraticCurveTo(13, -30, 11, -2);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  oRR(ctx, -9, -30, 18, 6, 2.5, '#8C7A3C', INK, 1);
  // 头：青面獠牙
  sph(ctx, 0, -47, 7.6, 7.6, '#CFE8D2', '#8FBF9E', '#4E7E66', INK, 1.3);
  ctx.fillStyle = '#B6F8D2';
  ctx.beginPath(); ctx.arc(-2.4, -47, 1.5, 0, TAU); ctx.arc(3, -47, 1.5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFF6E0';
  ctx.beginPath();
  ctx.moveTo(-3, -43); ctx.lineTo(-1.6, -40); ctx.lineTo(-0.4, -43);
  ctx.moveTo(2, -43); ctx.lineTo(3.4, -40); ctx.lineTo(4.6, -43);
  ctx.closePath(); ctx.fill();
  // 斗笠尖顶
  ctx.fillStyle = '#2A3A34';
  ctx.beginPath(); ctx.moveTo(-11, -51); ctx.lineTo(0, -68); ctx.lineTo(11, -51); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
  // 长矛
  ctx.strokeStyle = '#6A6A78'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(13, -4); ctx.lineTo(17, -56); ctx.stroke();
  ctx.fillStyle = '#C8CEDC';
  ctx.beginPath(); ctx.moveTo(17, -56); ctx.lineTo(15, -66); ctx.lineTo(19.4, -64); ctx.closePath(); ctx.fill();
  ctx.restore();
}

function drawWillOWisp(ctx, e, t, cam) {
  const sd = (Number.isFinite(e.seed) ? e.seed : 0.37) * 6;
  const x = e.x + e.w / 2 - cam, y = e.y + e.h / 2;
  if (x < -60 || x > W + 60) return;
  const fl = 0.7 + Math.sin(t * 6 + sd) * 0.25;
  const g = ctx.createRadialGradient(x, y, 2, x, y, 30);
  g.addColorStop(0, `rgba(200,255,224,${0.9 * fl})`);
  g.addColorStop(0.35, `rgba(110,230,170,${0.42 * fl})`);
  g.addColorStop(1, 'rgba(60,180,130,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - 32, y - 32, 64, 64);
  // 鬼脸
  ctx.fillStyle = `rgba(236,255,244,${0.92 * fl})`;
  ctx.beginPath();
  ctx.ellipse(x, y - 2, 7.4, 9, 0, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x, y + 6);
  ctx.quadraticCurveTo(x + Math.sin(t * 8 + sd * 0.5) * 6, y + 14, x - 2, y + 20);
  ctx.quadraticCurveTo(x + 2, y + 13, x, y + 6);
  ctx.fill();
  ctx.fillStyle = 'rgba(20,50,40,0.85)';
  ctx.beginPath(); ctx.arc(x - 2.6, y - 3, 1.5, 0, TAU); ctx.arc(x + 2.6, y - 3, 1.5, 0, TAU); ctx.fill();
}

function drawLedgerGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 240 || x + w < -240) return;
  const cx = x + w / 2;
  const by = y + h;

  // 殿宇背景（匾 + 柱）
  ctx.save();
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = '#20182E';
  ctx.fillRect(cx - 120, by - 210, 240, 210);
  ctx.fillStyle = '#2E2244';
  ctx.beginPath();
  ctx.moveTo(cx - 146, by - 210); ctx.quadraticCurveTo(cx, by - 262, cx + 146, by - 210);
  ctx.lineTo(cx + 132, by - 196); ctx.lineTo(cx - 132, by - 196); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#6A5A3A'; ctx.lineWidth = 2; ctx.stroke();
  // 匾额
  ctx.fillStyle = '#17102A';
  oRR(ctx, cx - 44, by - 190, 88, 28, 4, '#17102A', '#C8A050', 2);
  ctx.fillStyle = '#E8C86A';
  ctx.font = `700 18px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('森 罗 殿', cx, by - 176);
  // 柱
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#3A2A4E';
    ctx.fillRect(cx + sd * 104 - 8, by - 196, 16, 196);
    ctx.fillStyle = '#6A4A3A';
    ctx.fillRect(cx + sd * 104 - 10, by - 200, 20, 8);
  }
  ctx.restore();

  // 判台（大案）
  oRR(ctx, cx - 80, by - 54, 160, 14, 4, '#4A3220', INK, 1.5);
  oRR(ctx, cx - 70, by - 42, 140, 42, 4, '#33221A', INK, 1.4);
  ctx.fillStyle = '#5A2A2E';
  ctx.beginPath();
  ctx.moveTo(cx - 62, by - 42); ctx.lineTo(cx + 62, by - 42);
  ctx.lineTo(cx + 54, by - 6); ctx.lineTo(cx - 54, by - 6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#C8A050'; ctx.lineWidth = 1.6; ctx.stroke();
  // 生死簿（摊开）
  const bx = cx - 6, byy = by - 58;
  ctx.fillStyle = '#E8E0C8';
  ctx.beginPath();
  ctx.moveTo(bx - 30, byy); ctx.quadraticCurveTo(bx - 12, byy - 8, bx, byy - 2);
  ctx.quadraticCurveTo(bx + 12, byy - 8, bx + 30, byy);
  ctx.lineTo(bx + 26, byy + 12); ctx.quadraticCurveTo(bx + 8, byy + 6, bx, byy + 11);
  ctx.quadraticCurveTo(bx - 8, byy + 6, bx - 26, byy + 12);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.strokeStyle = '#8A2A2A'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(bx, byy - 1); ctx.lineTo(bx, byy + 10); ctx.stroke();
  // 朱笔划掉的名字（一条条红线）
  ctx.strokeStyle = 'rgba(190,50,40,0.8)'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(bx - 22 + i * 0.6, byy + 2 + i * 2.2);
    ctx.lineTo(bx - 8, byy - 1 + i * 2.2);
    ctx.stroke();
  }
  // 惊堂木 + 官印
  oRR(ctx, cx + 46, by - 68, 20, 12, 2, '#2A2A36', INK, 1.2);
  oRR(ctx, cx + 42, by - 62, 14, 8, 2, '#C84A3A', INK, 1.1);
  // 鬼火烛台
  for (const sd of [-1, 1]) {
    const lx = cx + sd * 92;
    oRR(ctx, lx - 3, by - 76, 6, 76, 2, '#4A3A2A', INK, 1.1);
    const fl = 0.7 + Math.sin(t * 7 + sd * 2) * 0.25;
    const fg = ctx.createRadialGradient(lx, by - 84, 1, lx, by - 84, 22);
    fg.addColorStop(0, `rgba(210,255,228,${0.9 * fl})`);
    fg.addColorStop(0.5, `rgba(110,220,170,${0.35 * fl})`);
    fg.addColorStop(1, 'rgba(60,160,120,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(lx - 24, by - 108, 48, 48);
    ctx.fillStyle = `rgba(230,255,240,${0.9 * fl})`;
    ctx.beginPath(); ctx.ellipse(lx, by - 84, 3.2, 5.6, 0, 0, TAU); ctx.fill();
  }
  // 幽光点
  for (let i = 0; i < 10; i++) {
    const ph = (t * 0.45 + i * 0.1) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8;
    sparkle(ctx, cx - 92 + (i * 23) % 184, by - 20 - ph * 150, 2.2 + (i % 3), '#D8FFE8');
    ctx.restore();
  }
}

function drawEntities(ctx, world, t) {
  const cam = world.cam.x;
  for (const m of world.movers) E.drawMover(ctx, m, t, cam);
  for (const e of world.entities) {
    if (e.kind === 'deco') continue;
    const margin = e.kind === 'goal' ? 260 : 90;
    if (e.x + e.w < cam - margin || e.x > cam + W + margin) continue;
    switch (e.kind) {
      case 'walker': drawGhostSoldier(ctx, e, t, cam); break;
      case 'flyer': drawWillOWisp(ctx, e, t, cam); break;
      case 'peach': E.drawPeach(ctx, e, t, cam); break;
      case 'jade': E.drawJade(ctx, e, t, cam); break;
      case 'heart': E.drawHeartPickup(ctx, e, t, cam); break;
      case 'crate': E.drawCrate(ctx, e, t, cam); break;
      case 'checkpoint': E.drawCheckpoint(ctx, e, t, cam); break;
      case 'goal': drawLedgerGoal(ctx, e, t, cam); break;
      case 'sign': E.drawSign(ctx, e, t, cam); break;
      case 'npc': E.drawNpc(ctx, e, t, cam, world); break;
      case 'player': E.drawPlayer(ctx, e, t, cam); break;
    }
  }
  if (world.player) E.drawPlayer(ctx, world.player, t, cam);
}

/* ---------------- 场景一：醉后被勾（序幕） ---------------- */
/* 远景崖线：一列锯齿状山崖剪影，带受光边 */
function drawCliffRange(ctx, baseY, amp, col, seed) {
  ctx.beginPath();
  ctx.moveTo(-20, H);
  ctx.lineTo(-20, baseY);
  const N = 26;
  for (let i = 0; i <= N; i++) {
    const x = -20 + (i * (W + 40)) / N;
    const h = Math.pow(Math.abs(Math.sin(i * 1.7 + seed)), 1.5) * amp;
    const h2 = Math.sin(i * 0.7 + seed * 2.3) * amp * 0.22;
    ctx.lineTo(x, baseY - h - h2);
    ctx.lineTo(x + ((W + 40) / N) * 0.45, baseY - h * 0.55 - h2);
  }
  ctx.lineTo(W + 20, H);
  ctx.closePath();
  ctx.fillStyle = col;
  ctx.fill();
  ctx.strokeStyle = 'rgba(160,140,220,0.16)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
}

function sceneSummon(ctx, t, prog) {
  // 夜色：统一天幕（星、月、三层远山）+ 幽冥氛围
  drawBackdrop(ctx, 'underworld', t);

  // 远山剪影（两层，更深更实，压在天幕前面）
  ctx.save();
  ctx.globalAlpha = 0.92;
  drawCliffRange(ctx, 300, 150, '#1A1330', 0.8);
  ctx.globalAlpha = 0.96;
  drawCliffRange(ctx, 420, 96, '#120D24', 1.6);
  ctx.restore();

  // 低空鬼雾（横向流动）
  for (let i = 0; i < 4; i++) {
    const py = 330 + i * 26;
    const px = ((t * (14 + i * 9) + i * 320) % (W + 480)) - 240;
    ctx.save();
    ctx.globalAlpha = 0.16 + i * 0.02;
    const fg = ctx.createRadialGradient(px, py, 10, px, py, 260);
    fg.addColorStop(0, 'rgba(140,220,190,0.55)');
    fg.addColorStop(1, 'rgba(120,200,180,0)');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.ellipse(px, py, 280, 46, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }

  // 地府幽光（从右侧门洞外溢）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const spill = ctx.createRadialGradient(790, 330, 10, 790, 330, 320);
  spill.addColorStop(0, `rgba(150,235,200,${(0.20 + Math.sin(t * 1.2) * 0.04).toFixed(3)})`);
  spill.addColorStop(1, 'rgba(120,200,180,0)');
  ctx.fillStyle = spill;
  ctx.beginPath(); ctx.arc(790, 330, 320, 0, TAU); ctx.fill();
  ctx.restore();

  // 前景两侧的鬼火灯柱（框架式构图）
  for (const [bx, sc] of [[96, 1.0], [614, 0.86]]) {
    ctx.save();
    ctx.translate(bx, 424);
    ctx.scale(sc, sc);
    ctx.fillStyle = '#1B1630';
    ctx.fillRect(-7, -150, 14, 150);
    ctx.fillStyle = '#261E3E';
    ctx.fillRect(-13, -158, 26, 10);
    // 灯盆
    ctx.beginPath();
    ctx.moveTo(-18, -158); ctx.lineTo(18, -158); ctx.lineTo(12, -142); ctx.lineTo(-12, -142);
    ctx.closePath();
    ctx.fillStyle = '#2E2447'; ctx.fill();
    ctx.strokeStyle = '#4A3A62'; ctx.lineWidth = 1.5; ctx.stroke();
    // 鬼火
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 3; k++) {
      const fl = Math.sin(t * 4.2 + k * 1.7 + bx) * 3.0;
      const gz = ctx.createRadialGradient(0, -168 - k * 6 + fl, 2, 0, -168 - k * 6 + fl, 46 - k * 10);
      gz.addColorStop(0, 'rgba(190,255,220,0.85)');
      gz.addColorStop(0.4, 'rgba(110,225,180,0.42)');
      gz.addColorStop(1, 'rgba(80,200,160,0)');
      ctx.fillStyle = gz;
      ctx.beginPath(); ctx.arc(0, -168 - k * 6 + fl, 46 - k * 10, 0, TAU); ctx.fill();
    }
    ctx.restore();
    ctx.restore();
  }

  // 远处幽冥界门（右侧）
  ctx.save();
  ctx.globalAlpha = 0.85;
  ctx.fillStyle = '#12101E';
  ctx.fillRect(650, 180, 280, 246);
  ctx.beginPath();
  ctx.moveTo(628, 184); ctx.quadraticCurveTo(794, 112, 960, 184);
  ctx.lineTo(942, 206); ctx.lineTo(646, 206); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4A3A5A'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#1B1830';
  ctx.fillRect(730, 228, 120, 198);
  const dg = ctx.createLinearGradient(0, 250, 0, 426);
  dg.addColorStop(0, 'rgba(140,240,190,0.5)');
  dg.addColorStop(1, 'rgba(60,150,110,0)');
  ctx.fillStyle = dg;
  ctx.fillRect(746, 250, 88, 176);
  ctx.fillStyle = '#F2D98A';
  ctx.font = `700 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('幽 冥 界', 790, 272);
  ctx.restore();

  // 地面：暗紫石地 + 门前受光 + 砖缝
  const gg = ctx.createLinearGradient(0, 424, 0, H);
  gg.addColorStop(0, '#2A2340');
  gg.addColorStop(0.35, '#1E1A2E');
  gg.addColorStop(1, '#120F1C');
  ctx.fillStyle = gg;
  ctx.fillRect(0, 424, W, H - 424);
  // 门前绿色受光洒在地上
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const gl = ctx.createLinearGradient(700, 424, 890, 424);
  gl.addColorStop(0, 'rgba(120,220,180,0)');
  gl.addColorStop(0.5, 'rgba(130,230,190,0.26)');
  gl.addColorStop(1, 'rgba(120,220,180,0)');
  ctx.fillStyle = gl;
  ctx.beginPath();
  ctx.moveTo(690, 424); ctx.lineTo(900, 424); ctx.lineTo(980, 470); ctx.lineTo(620, 470);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  // 地砖缝（透视收敛）
  ctx.strokeStyle = 'rgba(10,8,18,0.55)'; ctx.lineWidth = 1.4;
  for (let i = -6; i <= 6; i++) {
    ctx.beginPath();
    ctx.moveTo(W / 2 + i * 110, 424);
    ctx.lineTo(W / 2 + i * 190, H);
    ctx.stroke();
  }
  for (let r = 0; r < 3; r++) {
    const yy = 440 + r * r * 16 + r * 12;
    ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke();
  }
  // 地面边缘高光
  ctx.fillStyle = 'rgba(150,130,200,0.34)';
  ctx.fillRect(0, 424, W, 2.4);
  ctx.fillStyle = 'rgba(150,235,200,0.5)';
  ctx.fillRect(748, 424, 86, 2.4);

  // 悟空（醉倒在地）
  ctx.save();
  ctx.translate(250, 424);
  ctx.scale(2.4, 2.4);
  ctx.rotate(-1.35);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, form: { armor: true, staff: true, cloud: true } }), t);
  ctx.restore();
  // 酒坛
  ctx.fillStyle = '#3E4A5A';
  ctx.beginPath(); ctx.ellipse(180, 406, 20, 24, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  oRR(ctx, 170, 378, 20, 10, 4, '#C8A050', INK, 1.2);

  // 两个青衣鬼差（一左一右，拿着批文与勾魂索）
  const gx1 = 548 + Math.sin(t * 1.4) * 10;
  const gx2 = 652 + Math.sin(t * 1.4 + 1.2) * 10;
  ctx.save();
  ctx.translate(gx1, 424); ctx.rotate(0.34); ctx.scale(2.2, 2.2);
  drawGhostArt(ctx, 0, 0, t, 0.4);
  ctx.restore();
  ctx.save();
  ctx.translate(gx2, 424); ctx.rotate(0.4); ctx.scale(2.2, 2.2);
  drawGhostArt(ctx, 0, 0, t, 2.1);
  ctx.restore();

  // 勾魂索（从鬼差手里牵向悟空）
  ctx.strokeStyle = 'rgba(206,214,232,0.9)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(gx1 - 30, 356);
  ctx.quadraticCurveTo(400, 336 + Math.sin(t * 2) * 5, 268, 404);
  ctx.stroke();
  // 系在悟空腰上的绳圈
  ctx.strokeStyle = 'rgba(206,214,232,0.9)';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(262, 406, 15, 22, -1.2, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(150,160,180,0.9)';
  ctx.lineWidth = 2;
  for (const [kx, ky] of [[486, 348], [420, 343], [350, 352]]) {
    ctx.beginPath(); ctx.ellipse(kx, ky, 6, 4, 0.4, 0, TAU); ctx.stroke();
  }

  // 飘过的阴雾
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.12 + i * 0.33) % 1;
    const x = ph * (W + 300) - 150;
    const fg = ctx.createRadialGradient(x, 440, 10, x, 440, 150);
    fg.addColorStop(0, 'rgba(150,140,190,0.16)');
    fg.addColorStop(1, 'rgba(150,140,190,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(x - 160, 340, 320, 200);
  }
  // 鬼火
  for (let i = 0; i < 9; i++) {
    const x = 60 + i * 112 + Math.sin(t * 1.2 + i) * 16;
    const y = 300 + Math.sin(t * 1.6 + i * 2) * 20 + (i % 3) * 24;
    const fl = 0.6 + Math.sin(t * 6 + i) * 0.25;
    const fg = ctx.createRadialGradient(x, y, 1, x, y, 20);
    fg.addColorStop(0, `rgba(170,255,206,${0.6 * fl})`);
    fg.addColorStop(1, 'rgba(70,180,130,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(x - 22, y - 22, 44, 44);
  }
}

/* ---------------- 场景二：勾生死簿（结局幕） ---------------- */
function sceneLedger(ctx, t, prog) {
  const GY = 372;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0C1020');
  g.addColorStop(0.5, '#181428');
  g.addColorStop(1, '#0A0810');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 殿柱 + 匾
  for (const cx0 of [70, 954]) {
    const pg = ctx.createLinearGradient(cx0 - 22, 0, cx0 + 22, 0);
    pg.addColorStop(0, '#221A34');
    pg.addColorStop(0.5, '#3A2A52');
    pg.addColorStop(1, '#221A34');
    ctx.fillStyle = pg;
    ctx.fillRect(cx0 - 22, 0, 44, GY + 10);
    ctx.fillStyle = '#6A5A3A';
    ctx.fillRect(cx0 - 28, 30, 56, 12);
  }
  ctx.fillStyle = '#17102A';
  oRR(ctx, W / 2 - 110, 42, 220, 46, 6, '#17102A', '#C8A050', 2.4);
  ctx.fillStyle = '#E8C86A';
  ctx.font = `700 26px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('森 罗 殿', W / 2, 66);

  // 地面
  ctx.fillStyle = '#1C1828';
  ctx.fillRect(0, GY, W, H - GY);
  ctx.fillStyle = '#2A2438';
  ctx.fillRect(0, GY, W, 5);

  // 判案（右中）
  const tx = 706;
  const deskTop = GY - 74;
  oRR(ctx, tx - 118, deskTop, 236, 16, 4, '#4A3220', INK, 1.6);
  oRR(ctx, tx - 104, deskTop + 14, 208, GY - deskTop - 14, 4, '#33221A', INK, 1.4);
  ctx.fillStyle = '#5A2A2E';
  ctx.beginPath();
  ctx.moveTo(tx - 94, deskTop + 14); ctx.lineTo(tx + 94, deskTop + 14);
  ctx.lineTo(tx + 82, GY - 4); ctx.lineTo(tx - 82, GY - 4);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#C8A050'; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.strokeStyle = 'rgba(200,160,80,0.6)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(tx, deskTop + 46, 16, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(tx - 16, deskTop + 46); ctx.lineTo(tx + 16, deskTop + 46); ctx.stroke();

  // 阎罗王（坐于案后，微微后仰）
  ctx.save();
  ctx.translate(tx + 6 + Math.sin(t * 22) * 0.8, deskTop + 4);
  ctx.rotate(0.10 + Math.sin(t * 14) * 0.020);
  ctx.scale(2.1, 2.1);
  drawYamaArt(ctx, 0, 0, t, 0.6);
  ctx.restore();
  // 阎罗冷汗
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.9 + i * 0.25) % 1;
    const sx2 = tx - 40 + i * 26 + Math.sin(t * 3 + i) * 6;
    const sy2 = deskTop - 96 + ph * 80;
    ctx.globalAlpha = (1 - ph) * 0.9;
    ctx.fillStyle = 'rgba(178,232,255,0.95)';
    ctx.beginPath();
    ctx.moveTo(sx2, sy2);
    ctx.quadraticCurveTo(sx2 + 5, sy2 + 9, sx2, sy2 + 13);
    ctx.quadraticCurveTo(sx2 - 5, sy2 + 9, sx2, sy2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // 其余几位阎罗在案后弯腰赔罪（小只）
  for (const [kx2, ksc, kph] of [[556, 0.92, 0.2], [604, 0.86, 1.1], [836, 0.9, 2.0], [884, 0.84, 2.9]]) {
    ctx.save();
    ctx.globalAlpha = 0.9;
    ctx.translate(kx2, GY - 2 + Math.sin(t * 9 + kph) * 1.4);
    ctx.rotate(0.16 + Math.sin(t * 6 + kph) * 0.02);
    ctx.scale(ksc, ksc);
    drawYamaArt(ctx, 0, 0, t, kph);
    ctx.restore();
  }

  // 生死簿（摊在案上，朱笔正一行行勾掉）
  const bx = tx - 46, bTop = deskTop - 6;
  ctx.save();
  ctx.translate(bx, bTop);
  ctx.scale(1.75, 1.75);                            // 生死簿放大，成为焦点
  ctx.fillStyle = '#EFE7CE';
  ctx.beginPath();
  ctx.moveTo(-56, 2); ctx.quadraticCurveTo(-24, -12, 0, -4);
  ctx.quadraticCurveTo(24, -12, 56, 2);
  ctx.lineTo(50, 24); ctx.quadraticCurveTo(20, 16, 0, 22);
  ctx.quadraticCurveTo(-20, 16, -50, 24);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.strokeStyle = '#8A2A2A'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(0, 21); ctx.stroke();
  // 名字（两栏小字）
  ctx.strokeStyle = 'rgba(90,60,40,0.5)'; ctx.lineWidth = 1.6;
  for (const side of [-1, 1]) {
    for (let r = 0; r < 5; r++) {
      const ly = 2 + r * 4.4;
      ctx.beginPath();
      ctx.moveTo(side * 10, ly); ctx.lineTo(side * 44, ly);
      ctx.stroke();
    }
  }
  // 被朱笔勾掉的红线（逐行出现）
  const prog2 = (t * 1.6) % 9;
  const done = Math.floor(prog2);
  ctx.strokeStyle = 'rgba(214,56,42,0.95)'; ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  for (let k = 0; k <= Math.min(9, done); k++) {
    const side = k < 5 ? -1 : 1;
    const r = k % 5;
    const ly = 2 + r * 4.4;
    const x0 = side * 10, x1 = side * 44;
    if (k === done) {
      const frac = prog2 - done;
      ctx.beginPath(); ctx.moveTo(x0, ly + 1); ctx.lineTo(x0 + (x1 - x0) * frac, ly - 0.5); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(x0, ly + 1); ctx.lineTo(x1, ly - 0.5); ctx.stroke();
    }
  }
  ctx.restore();

  // 悟空（案前左侧，举朱笔正勾）
  const wx = 444;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const gl = ctx.createRadialGradient(wx, GY - 80, 8, wx, GY - 80, 140);
  gl.addColorStop(0, 'rgba(255,232,160,0.42)');
  gl.addColorStop(1, 'rgba(255,220,120,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(wx - 150, GY - 220, 300, 230);
  ctx.restore();
  // 怒气爆芒（背后橙红放射）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const rage = 0.5 + 0.5 * Math.sin(t * 5.5);
  for (let i = 0; i < 12; i++) {
    const ang2 = -Math.PI + i * (Math.PI / 11);
    const len = 74 + (i % 3) * 26 + rage * 22;
    const x1 = wx + Math.cos(ang2) * 58, y1 = GY - 96 + Math.sin(ang2) * 62;
    const x2 = wx + Math.cos(ang2) * len, y2 = GY - 96 + Math.sin(ang2) * (len * 0.9);
    ctx.strokeStyle = `rgba(255,${120 + (i % 3) * 30},60,${(0.22 + rage * 0.2).toFixed(3)})`;
    ctx.lineWidth = 7 - (i % 3);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  ctx.restore();
  // 悟空（大怒：举棒抖动）
  ctx.save();
  ctx.translate(wx + Math.sin(t * 26) * 1.4, GY + 6);
  ctx.rotate(-0.06 + Math.sin(t * 9) * 0.02);
  ctx.scale(3.0, 3.0);
  ctx.translate(0, Math.sin(t * 1.7) * 1.2);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1.55, form: { armor: true, staff: true, cloud: true } }), t);
  ctx.restore();
  // 咆哮气泡「了帐！了帐！」
  ctx.save();
  ctx.translate(wx - 150, GY - 176 + Math.sin(t * 2.4) * 5);
  ctx.beginPath(); ctx.ellipse(0, 0, 84, 26, 0, 0, TAU);
  ctx.fillStyle = 'rgba(255,250,236,0.95)'; ctx.fill();
  ctx.strokeStyle = 'rgba(120,40,30,0.75)'; ctx.lineWidth = 2.6; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(52, 20); ctx.lineTo(74, 34); ctx.lineTo(40, 22); ctx.closePath();
  ctx.fillStyle = 'rgba(255,250,236,0.94)'; ctx.fill();
  ctx.fillStyle = '#8A2418';
  ctx.font = `800 20px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '了帐！了帐！' : 'SETTLED! SETTLED!', 0, 1);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  // 朱笔（举在手里，白杆金箍红毫）+ 从笔尖甩向簿子的朱红笔迹
  const handX = wx + 40, handY = GY - 62 + Math.sin(t * 3.2) * 5;
  const ang = -0.5 + Math.sin(t * 3.2) * 0.08;
  ctx.save();
  ctx.translate(handX, handY);
  ctx.rotate(ang);
  oRR(ctx, -4.4, -86, 8.8, 86, 3.4, '#EFE6D2', INK, 1.4);      // 白杆（底端在手心）
  oRR(ctx, -5.4, -92, 10.8, 10, 3, '#E0B44A', INK, 1.3);       // 金箍笔帽
  ctx.fillStyle = '#D0342A';
  ctx.beginPath();
  ctx.moveTo(-4.6, 0); ctx.quadraticCurveTo(-2.6, 14, 0, 22); ctx.quadraticCurveTo(2.6, 14, 4.6, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
  // 握笔的手（盖在笔杆上）+ 小臂
  ctx.strokeStyle = '#7A4E24'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(wx + 22, handY + 14); ctx.lineTo(handX - 2, handY + 2); ctx.stroke();
  oCircle(ctx, handX - 1, handY + 1, 7.0, '#F2D7B4', INK, 1.5);
  // 手指压笔
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(handX - 6, handY - 2); ctx.lineTo(handX + 5, handY - 4); ctx.stroke();
  // 笔迹（从笔尖甩向簿子的红弧）
  ctx.save();
  ctx.strokeStyle = 'rgba(214,60,44,0.92)';
  ctx.lineWidth = 4.4;
  ctx.lineCap = 'round';
  const bx0 = handX + Math.cos(ang) * 108, by0 = handY + Math.sin(ang) * 108;
  ctx.beginPath();
  ctx.moveTo(bx0, by0 + 10);
  ctx.quadraticCurveTo((bx0 + bx) / 2 + 20, bTop - 34, bx - 10, bTop + 4);
  ctx.stroke();
  ctx.restore();

  // 牛头（左）/ 马面（右）
  ctx.save();
  ctx.translate(196, GY + 4); ctx.scale(2.0, 2.0);
  drawOxHeadArt(ctx, 0, 0, t, 0.2);
  ctx.restore();
  ctx.save();
  ctx.translate(896, GY + 4); ctx.scale(1.95, 1.95);
  drawHorseFaceArt(ctx, 0, 0, t, 1.4);
  ctx.restore();

  // 两个鬼差丢下兵刃逃跑（左右边缘，带速度线）
  for (const [ex, ed, esc, eph] of [[64, 1, 1.0, 0.3], [966, -1, 0.94, 1.9]]) {
    const run = (t * 2.2 + eph) % 1;
    const ey = GY + 6 - Math.abs(Math.sin(t * 9 + eph)) * 5;
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.translate(ex + Math.sin(t * 6 + eph) * 4 * ed, ey);
    ctx.scale(ed * esc, esc);
    ctx.fillStyle = '#4E5A86';
    ctx.beginPath();
    ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-14, -34, 0, -42);
    ctx.quadraticCurveTo(14, -34, 12, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -50, 11, 0, TAU);
    ctx.fillStyle = '#7EA890'; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.strokeStyle = '#2E3654'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    const leg = Math.sin(t * 11 + eph) * 10;
    ctx.beginPath(); ctx.moveTo(-4, -2); ctx.lineTo(-4 - leg, 16); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(4, -2); ctx.lineTo(4 + leg, 16); ctx.stroke();
    ctx.strokeStyle = 'rgba(200,232,255,0.6)'; ctx.lineWidth = 2.4;
    for (let i = 0; i < 3; i++) {
      const ly = -44 + i * 16;
      ctx.beginPath();
      ctx.moveTo(18 + i * 4, ly); ctx.lineTo(40 + i * 4 + run * 8, ly);
      ctx.stroke();
    }
    ctx.restore();
  }
  // 残页飞散（掷簿后散页打旋）
  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.24 + i * 0.071) % 1;
    const px2 = 640 + Math.sin(ph * 7 + i * 1.3) * 150 + ph * 90;
    const py2 = GY - 96 - ph * 190 + Math.cos(ph * 5 + i) * 20;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.9;
    ctx.translate(px2, py2);
    ctx.rotate(t * 2.6 + i * 1.1);
    ctx.fillStyle = '#EFE7CE';
    ctx.beginPath();
    ctx.moveTo(-9, -6); ctx.lineTo(9, -7); ctx.lineTo(8, 6); ctx.lineTo(-8, 5);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(140,110,70,0.7)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.strokeStyle = 'rgba(190,50,40,0.8)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(6, -1); ctx.stroke();
    ctx.restore();
  }
  ctx.globalAlpha = 1;

  // 幽绿鬼火点
  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.3 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.7;
    sparkle(ctx, 60 + ((i * 137) % (W - 120)) + Math.sin(t + i) * 12, 60 + ph * (GY - 40), 2.2 + (i % 3), '#B8FFD8');
    ctx.restore();
  }
  // 案上绿烛
  for (const sd of [-1, 1]) {
    const lx = tx + sd * 96;
    oRR(ctx, lx - 4, deskTop - 26, 8, 26, 3, '#3A3348', INK, 1.1);
    const fl = 0.7 + Math.sin(t * 7 + sd) * 0.25;
    const fg = ctx.createRadialGradient(lx, deskTop - 34, 1, lx, deskTop - 34, 22);
    fg.addColorStop(0, `rgba(210,255,228,${0.9 * fl})`);
    fg.addColorStop(0.5, `rgba(110,220,170,${0.32 * fl})`);
    fg.addColorStop(1, 'rgba(60,160,120,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(lx - 24, deskTop - 58, 48, 48);
    ctx.fillStyle = `rgba(232,255,242,${0.9 * fl})`;
    ctx.beginPath(); ctx.ellipse(lx, deskTop - 34, 3, 5.4, 0, 0, TAU); ctx.fill();
  }
}

export const art = {
  name: 'underworld',
  music: 'theme',
  staticTiles: true,
  drawBackground: drawUnderworldBg,
  drawTiles: drawUnderworldTiles,
  drawDecos: drawUnderworldDecos,
  drawEntities,
  scenes: {
    summon: sceneSummon,
    ledger: sceneLedger,
  },
};
