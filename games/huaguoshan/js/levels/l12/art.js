// ============================================================
//  levels/l12/art.js —— 5-1 · 蟠桃园（theme: peachgarden 瑶池桃林）
// ============================================================
import { T, W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawTudigongArt, drawFairyArt } from '../../art/people.js';
import * as E from '../../art/entities.js';
import { hash } from '../../engine.js';

/* ---------------- 背景：瑶池桃林 ---------------- */
function drawPeachBg(ctx, t, camX) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#FFD3E0');
  g.addColorStop(0.3, '#FFE6D8');
  g.addColorStop(0.62, '#FFF2DC');
  g.addColorStop(1, '#F2D2C4');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 柔光
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sx = 240 - camX * 0.03;
  const sg = ctx.createRadialGradient(sx, 110, 10, sx, 110, 360);
  sg.addColorStop(0, 'rgba(255,248,214,0.55)');
  sg.addColorStop(0.4, 'rgba(255,228,190,0.18)');
  sg.addColorStop(1, 'rgba(255,210,170,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(sx - 380, 0, 760, 500);
  ctx.restore();

  // 远处天宫楼阁（淡粉剪影）
  const dx = 520 - camX * 0.06;
  ctx.fillStyle = 'rgba(230,190,200,0.75)';
  ctx.fillRect(dx + 40, 250, 120, 80);
  ctx.fillStyle = 'rgba(214,160,180,0.85)';
  ctx.beginPath(); ctx.moveTo(dx + 20, 254); ctx.quadraticCurveTo(dx + 100, 204, dx + 180, 254);
  ctx.lineTo(dx + 164, 268); ctx.lineTo(dx + 36, 268); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(230,190,200,0.7)';
  ctx.fillRect(dx + 190, 290, 76, 50);
  ctx.fillStyle = 'rgba(214,160,180,0.8)';
  ctx.beginPath(); ctx.moveTo(dx + 176, 294); ctx.quadraticCurveTo(dx + 228, 258, dx + 280, 294);
  ctx.lineTo(dx + 268, 306); ctx.lineTo(dx + 188, 306); ctx.closePath(); ctx.fill();

  // 远景桃林带（两层圆形树冠）
  const grove = (off, baseY, rad, col, alpha) => {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = col;
    for (let i = 0; i < 16; i++) {
      const x = (((i * 190 + off) % (W + 260)) + W + 260) % (W + 260) - 130;
      ctx.beginPath();
      ctx.arc(x, baseY, rad, 0, TAU);
      ctx.arc(x + rad * 0.8, baseY + 8, rad * 0.8, 0, TAU);
      ctx.arc(x - rad * 0.7, baseY + 8, rad * 0.72, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
  grove(60 - camX * 0.14, 316, 44, '#F7BFCB', 0.75);
  grove(420 - camX * 0.24, 356, 52, '#F2A6BC', 0.85);

  // 云海 / 云带
  const layer = (y0, amp, speed, col, alpha) => {
    ctx.fillStyle = col;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(-20, H);
    for (let x = -20; x <= W + 40; x += 40) {
      ctx.lineTo(x, y0 + Math.sin((x + camX * speed * 0.4 + t * speed * 4) * 0.006) * amp);
    }
    ctx.lineTo(W + 40, H); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;
  };
  layer(392, 14, 0.6, '#FFFDF8', 0.75);
  layer(444, 18, 1.0, '#FFF6EE', 0.9);

  // 飘飞花瓣
  for (let i = 0; i < 26; i++) {
    const sd = hash(i, 7);
    const sp = 14 + sd * 26;
    const x = (((i * 131 + t * sp - camX * 0.4) % (W + 80)) + W + 80) % (W + 80) - 40;
    const y = 60 + sd * 320 + Math.sin(t * 1.6 + i) * 22 + ((t * sp) % 60);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(t * 1.6 + i);
    ctx.fillStyle = `rgba(255,${170 + (i % 3) * 18},${196 + (i % 4) * 10},0.85)`;
    ctx.beginPath();
    ctx.ellipse(0, 0, 4.2, 2.4, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 瓦片 ---------------- */
function drawPeachTile(ctx, px, py, tx, ty, world) {
  const open = world.tile(tx, ty - 1) === ' ';
  const g = ctx.createLinearGradient(0, py, 0, py + T);
  g.addColorStop(0, open ? '#FFF6F0' : '#F0DCD8');
  g.addColorStop(1, open ? '#EED2CC' : '#D8B8B4');
  ctx.fillStyle = g;
  ctx.fillRect(px, py, T, T);
  ctx.strokeStyle = 'rgba(180,140,140,0.4)';
  ctx.lineWidth = 1;
  ctx.strokeRect(px + 0.5, py + 0.5, T - 1, T - 1);
  if (open) {
    // 粉边 + 落花
    ctx.fillStyle = '#F6A8BC';
    ctx.fillRect(px, py, T, 3.2);
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.fillRect(px + 2, py + 4, T - 4, 1.6);
    if ((tx * 7 + ty * 3) % 5 === 0) {
      ctx.fillStyle = 'rgba(248,150,180,0.85)';
      ctx.beginPath(); ctx.ellipse(px + 8 + (tx % 3) * 7, py + 9, 4, 2.4, 0.4, 0, TAU); ctx.fill();
    }
  }
}

function drawJadePlank(ctx, px, py) {
  const g = ctx.createLinearGradient(0, py, 0, py + 13);
  g.addColorStop(0, '#FFF6E2');
  g.addColorStop(1, '#E8C888');
  ctx.fillStyle = g;
  rr(ctx, px, py, T, 13, 5);
  ctx.fill();
  ctx.strokeStyle = 'rgba(150,110,50,0.6)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillRect(px + 5, py + 3, T - 10, 1.8);
}

function drawPeachSpike(ctx, px, py) {
  // 桃枝荆棘（护园）
  const cx = px + T / 2, by = py + T;
  ctx.strokeStyle = '#7A5A3A'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (const [dx, hh] of [[-7, 16], [2, 24], [9, 14]]) {
    ctx.beginPath(); ctx.moveTo(cx + dx, by); ctx.lineTo(cx + dx + (dx > 0 ? 4 : -4), by - hh); ctx.stroke();
    ctx.fillStyle = '#F6A8BC';
    ctx.beginPath(); ctx.arc(cx + dx + (dx > 0 ? 4 : -4), by - hh, 3.2, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(150,70,90,0.5)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.strokeStyle = '#7A5A3A'; ctx.lineWidth = 3;
  }
}

function drawCloudGap(ctx, px, py, tx, ty, world, t) {
  const g = ctx.createLinearGradient(0, py, 0, py + T);
  g.addColorStop(0, 'rgba(255,250,246,0.95)');
  g.addColorStop(1, 'rgba(240,222,216,0.98)');
  ctx.fillStyle = g;
  ctx.fillRect(px, py, T, T);
  if (world.tile(tx, ty - 1) !== '~') {
    ctx.fillStyle = 'rgba(255,255,255,0.98)';
    ctx.beginPath();
    ctx.arc(px + 8, py + 6 + Math.sin(t * 2 + tx * 0.5) * 1.8, 8.6, 0, TAU);
    ctx.arc(px + 20, py + 8 + Math.sin(t * 2 + tx * 0.5 + 1) * 1.8, 9.4, 0, TAU);
    ctx.arc(px + 30, py + 6.4, 7.4, 0, TAU);
    ctx.fill();
  }
  const ph = (t * 0.45 + tx * 0.3) % 1;
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.beginPath(); ctx.arc(px + 7 + ((tx * 13) % 20), py + T - ph * T, 2.2, 0, TAU); ctx.fill();
}

function drawPeachTiles(ctx, world, t, mode) {
  const cam = world.cam.x;
  const span = mode === 'static' ? world.w * T : W;
  const x0 = Math.max(0, Math.floor(cam / T) - 1);
  const x1 = Math.min(world.w - 1, Math.floor((cam + span) / T) + 1);
  for (let ty = 0; ty < world.h; ty++) {
    for (let tx = x0; tx <= x1; tx++) {
      const c = world.grid[ty][tx];
      if (c === ' ') continue;
      const px = tx * T - cam, py = ty * T;
      if (c === '~') { if (mode !== 'static') drawCloudGap(ctx, px, py, tx, ty, world, t); continue; }
      if (mode === 'live') continue;
      if (c === 'G' || c === '#') drawPeachTile(ctx, px, py, tx, ty, world);
      else if (c === '=') drawJadePlank(ctx, px, py);
      else if (c === '^') drawPeachSpike(ctx, px, py);
    }
  }
}

/* ---------------- 装饰：蟠桃树 / 宫灯 / 玉碑 ---------------- */
function drawPeachTree(ctx, x, y, t, seed, big) {
  ctx.save();
  ctx.translate(x, y);
  const sc = big ? 1.5 : 1;
  ctx.scale(sc, sc);
  const sw = Math.sin(t * 0.9 + seed) * 3;
  // 树干（褐紫，盘曲）
  ctx.strokeStyle = '#6A4A4E'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-8 + sw * 0.3, -24, -2 + sw * 0.6, -46);
  ctx.stroke();
  ctx.strokeStyle = '#8A6266'; ctx.lineWidth = 3;
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(-2 + sw * 0.6, -40);
    ctx.quadraticCurveTo(sd * 18 + sw, -46, sd * 24 + sw, -58);
    ctx.stroke();
  }
  // 花冠（三大团）
  const puff = (cx, cy, r, c1, c2) => {
    const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, 1, cx, cy, r);
    g.addColorStop(0, c1); g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx + sw * 0.5, cy, r, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(196,110,140,0.45)'; ctx.lineWidth = 1.2; ctx.stroke();
  };
  puff(-22, -58, 20, '#FFE0E8', '#F2A2BC');
  puff(22, -62, 19, '#FFE0E8', '#F2A2BC');
  puff(0, -80, 22, '#FFEBF0', '#F6B4C8');
  // 蟠桃（粉红带金晕）
  const peach = (px, py, r) => {
    const g = ctx.createRadialGradient(px - r * 0.3, py - r * 0.3, 1, px, py, r);
    g.addColorStop(0, '#FFE9E2'); g.addColorStop(0.55, '#FF9FA8'); g.addColorStop(1, '#E8707E');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(px, py - r);
    ctx.quadraticCurveTo(px + r * 1.05, py - r * 0.4, px + r * 0.72, py + r * 0.6);
    ctx.quadraticCurveTo(px, py + r * 1.15, px - r * 0.72, py + r * 0.6);
    ctx.quadraticCurveTo(px - r * 1.05, py - r * 0.4, px, py - r);
    ctx.fill();
    ctx.strokeStyle = 'rgba(180,70,90,0.55)'; ctx.lineWidth = 1.1; ctx.stroke();
    ctx.strokeStyle = 'rgba(180,70,90,0.4)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(px, py - r * 0.9); ctx.quadraticCurveTo(px - r * 0.24, py, px, py + r * 0.75); ctx.stroke();
    ctx.fillStyle = '#7AB86A';
    ctx.beginPath(); ctx.ellipse(px + r * 0.42, py - r * 0.86, r * 0.42, r * 0.2, -0.5, 0, TAU); ctx.fill();
  };
  if (big) {
    peach(-24, -54, 11); peach(20, -58, 10); peach(-2, -78, 12); peach(30, -76, 9);
  } else {
    peach(-18, -54, 8); peach(18, -60, 8); peach(0, -78, 9);
  }
  ctx.restore();
}

function drawPalaceLantern(ctx, x, y, t, seed) {
  // 宫灯（粉金灯罩，暖光呼吸）
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = '#8A5A3A'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -64); ctx.stroke();
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-12, -64); ctx.lineTo(12, -64); ctx.stroke();
  const sw = Math.sin(t * 1.6 + seed * 3) * 0.08;
  ctx.save();
  ctx.translate(0, -64);
  ctx.rotate(sw);
  ctx.strokeStyle = '#8A5A3A'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 10); ctx.stroke();
  oRR(ctx, -10, 10, 20, 26, 7, '#FFE6D2', '#B8744A', 1.4);
  ctx.fillStyle = '#F6A8BC';
  ctx.fillRect(-10, 16, 20, 3.4);
  ctx.fillRect(-10, 27, 20, 3.4);
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 1.6;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath(); ctx.moveTo(i * 4, 36); ctx.lineTo(i * 5, 48); ctx.stroke();
  }
  const fl = 0.72 + Math.sin(t * 4 + seed * 5) * 0.2;
  const fg = ctx.createRadialGradient(0, 23, 1, 0, 23, 30);
  fg.addColorStop(0, `rgba(255,232,180,${0.8 * fl})`);
  fg.addColorStop(1, 'rgba(255,190,140,0)');
  ctx.fillStyle = fg;
  ctx.fillRect(-32, -8, 64, 62);
  ctx.restore();
  ctx.restore();
}

function drawJadeTablet(ctx, x, y, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#EFE0E2';
  ctx.beginPath();
  ctx.moveTo(-12, 0); ctx.lineTo(-12, -34); ctx.quadraticCurveTo(0, -50, 12, -34); ctx.lineTo(12, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = 'rgba(200,120,140,0.6)';
  for (let i = 0; i < 3; i++) ctx.fillRect(-6, -28 + i * 8, 12, 2.6);
  ctx.restore();
}

function drawPeachDecos(ctx, world, t) {
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'deco') continue;
    const x = e.x - cam;
    if (x < -120 || x > W + 120) continue;
    if (e.variant === 'tree') drawPeachTree(ctx, x, e.y, t, e.seed * 6, e.big || (e.seed * 7 % 1) > 0.5);
    else if (e.variant === 'bamboo') drawPalaceLantern(ctx, x, e.y, t, e.seed * 6);
    else if (e.variant === 'rock') drawJadeTablet(ctx, x, e.y, t);
  }
}

/* ---------------- 实体：守园力士 / 仙鹤 / 蟠桃树 ---------------- */
function drawGardenGuard(ctx, e, t, cam) {
  const x = e.x + e.w / 2 - cam, y = e.y + e.h;
  if (x < -60 || x > W + 60) return;
  const dir = e.dir || 1;
  const seed = Number.isFinite(e.seed) ? e.seed : 0.3;
  const bob = Math.abs(Math.sin(t * 6 + seed * 6)) * 2;
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(dir < 0 ? -1 : 1, 1);
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.beginPath(); ctx.ellipse(0, bob + 1, 13, 4, 0, 0, TAU); ctx.fill();
  // 青袍 + 金腰
  const rg = ctx.createLinearGradient(0, -46, 0, -8);
  rg.addColorStop(0, '#6AA8A0'); rg.addColorStop(1, '#2E6460');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-11, -8); ctx.quadraticCurveTo(-14, -36, -6, -46);
  ctx.lineTo(6, -46); ctx.quadraticCurveTo(14, -36, 11, -8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  oRR(ctx, -11, -28, 22, 5, 2, '#E8C45A', INK, 1);
  // 头（小帽 + 憨厚脸）
  ctx.save();
  ctx.translate(0, -52);
  sph(ctx, 0, 0, 8.4, 8.2, '#FFF0DC', '#F2D6B8', '#C8A888', INK, 1.3);
  ctx.fillStyle = '#3A7A72';
  ctx.beginPath(); ctx.moveTo(-9, -3); ctx.quadraticCurveTo(0, -15, 9, -3); ctx.lineTo(7.4, 1); ctx.lineTo(-7.4, 1); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.fillStyle = '#1A1A22';
  ctx.beginPath(); ctx.arc(-3, 0, 1.3, 0, TAU); ctx.arc(3, 0, 1.3, 0, TAU); ctx.fill();
  ctx.restore();
  // 锄头/扁担? —— 用「桃木棍」
  ctx.strokeStyle = '#8A6A4A'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(12, -2); ctx.lineTo(16, -54); ctx.stroke();
  ctx.fillStyle = '#F6A8BC';
  ctx.beginPath(); ctx.arc(16, -56, 4.4, 0, TAU); ctx.fill();
  ctx.restore();
}

function drawCrane(ctx, e, t, cam) {
  const sd = Number.isFinite(e.seed) ? e.seed : 0.41;
  const x = e.x + e.w / 2 - cam, y = e.y + e.h / 2 + Math.sin(t * 2.6 + sd * 6) * 5;
  if (x < -70 || x > W + 70) return;
  const dir = e.dir || 1;
  const flap = Math.sin(t * 8 + sd * 5);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir < 0 ? -1 : 1, 1);
  // 身体
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.ellipse(0, 0, 14, 8, -0.1, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#3A4456'; ctx.lineWidth = 1.4; ctx.stroke();
  // 翅
  ctx.beginPath();
  ctx.moveTo(-2, -4);
  ctx.quadraticCurveTo(-16, -16 - flap * 12, -26, -6 - flap * 14);
  ctx.quadraticCurveTo(-12, -2, -2, 2);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // 颈 + 头 + 红顶 + 长喙
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(11, -2); ctx.quadraticCurveTo(22, -12, 26, -16); ctx.stroke();
  ctx.strokeStyle = '#3A4456'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(11, -2); ctx.quadraticCurveTo(22, -12, 26, -16); ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(27, -17, 4.4, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.arc(27, -20.6, 2, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#E8B44A'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(30, -17); ctx.lineTo(40, -15); ctx.stroke();
  // 腿（拖在身后）
  ctx.strokeStyle = '#3A4456'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-8, 4); ctx.lineTo(-20, 12); ctx.moveTo(-6, 5); ctx.lineTo(-17, 15); ctx.stroke();
  ctx.restore();
}

function drawPeachTreeGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 280 || x + w < -280) return;
  const cx = x + w / 2, by = y + h;

  // 巨大蟠桃树（树干盘曲 + 三层花冠 + 大桃）
  ctx.save();
  ctx.translate(cx, by);
  // 树干
  const tg = ctx.createLinearGradient(-30, 0, 30, 0);
  tg.addColorStop(0, '#5A3A40'); tg.addColorStop(0.5, '#8A5E62'); tg.addColorStop(1, '#5A3A40');
  ctx.fillStyle = tg;
  ctx.beginPath();
  ctx.moveTo(-34, 0);
  ctx.quadraticCurveTo(-22, -70, -10, -140);
  ctx.lineTo(12, -140);
  ctx.quadraticCurveTo(26, -70, 36, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 树纹
  ctx.strokeStyle = 'rgba(40,20,24,0.45)'; ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-18 + i * 10, -10 - i * 30);
    ctx.quadraticCurveTo(-12 + i * 9, -30 - i * 30, -20 + i * 11, -48 - i * 28);
    ctx.stroke();
  }
  // 花冠
  const puff = (px, py, r, c1, c2) => {
    const g = ctx.createRadialGradient(px - r * 0.3, py - r * 0.3, 2, px, py, r);
    g.addColorStop(0, c1); g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(196,110,140,0.4)'; ctx.lineWidth = 1.4; ctx.stroke();
  };
  const sway = Math.sin(t * 1.1) * 4;
  puff(-84 + sway, -168, 58, '#FFE6EC', '#F2A6BC');
  puff(88 + sway, -172, 58, '#FFE6EC', '#F2A6BC');
  puff(0 + sway, -224, 74, '#FFF0F4', '#F4B0C4');
  puff(-40 + sway, -140, 46, '#FFEAF0', '#F2A2BC');
  puff(44 + sway, -140, 46, '#FFEAF0', '#F2A2BC');
  // 大蟠桃 ×5
  const peach = (px, py, r) => {
    const g = ctx.createRadialGradient(px - r * 0.3, py - r * 0.3, 1, px, py, r);
    g.addColorStop(0, '#FFEDE6'); g.addColorStop(0.5, '#FF9FA8'); g.addColorStop(1, '#E86A7A');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(px, py - r);
    ctx.quadraticCurveTo(px + r * 1.06, py - r * 0.4, px + r * 0.72, py + r * 0.62);
    ctx.quadraticCurveTo(px, py + r * 1.15, px - r * 0.72, py + r * 0.62);
    ctx.quadraticCurveTo(px - r * 1.06, py - r * 0.4, px, py - r);
    ctx.fill();
    ctx.strokeStyle = 'rgba(170,60,80,0.6)'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.strokeStyle = 'rgba(170,60,80,0.45)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(px, py - r * 0.9); ctx.quadraticCurveTo(px - r * 0.26, py, px, py + r * 0.75); ctx.stroke();
    ctx.fillStyle = '#7AB86A';
    ctx.beginPath(); ctx.ellipse(px + r * 0.44, py - r * 0.86, r * 0.44, r * 0.2, -0.5, 0, TAU); ctx.fill();
  };
  peach(-70 + sway, -170, 17);
  peach(64 + sway, -150, 16);
  peach(6 + sway, -200, 20);
  peach(-120 + sway, -128, 14);
  peach(116 + sway, -134, 13);
  // 云气托底
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.beginPath();
  ctx.arc(-46, 2, 26, 0, TAU); ctx.arc(0, -4, 30, 0, TAU); ctx.arc(48, 2, 26, 0, TAU);
  ctx.fill();
  ctx.restore();

  // 金色光晕 + 星屑
  const gl = ctx.createRadialGradient(cx, by - 180, 10, cx, by - 180, 200);
  gl.addColorStop(0, 'rgba(255,244,200,0.5)');
  gl.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 210, by - 400, 420, 400);
  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.4 + i * 0.07) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, cx - 110 + (i * 37) % 220, by - 60 - ph * 260, 2.4 + (i % 3), '#FFF2C8');
    ctx.restore();
  }
}

function drawEntities(ctx, world, t) {
  const cam = world.cam.x;
  for (const m of world.movers) E.drawMover(ctx, m, t, cam);
  for (const e of world.entities) {
    if (e.kind === 'deco') continue;
    const margin = e.kind === 'goal' ? 300 : 100;
    if (e.x + e.w < cam - margin || e.x > cam + W + margin) continue;
    switch (e.kind) {
      case 'walker': drawGardenGuard(ctx, e, t, cam); break;
      case 'flyer': drawCrane(ctx, e, t, cam); break;
      case 'peach': E.drawPeach(ctx, e, t, cam); break;
      case 'jade': E.drawJade(ctx, e, t, cam); break;
      case 'heart': E.drawHeartPickup(ctx, e, t, cam); break;
      case 'crate': E.drawCrate(ctx, e, t, cam); break;
      case 'checkpoint': E.drawCheckpoint(ctx, e, t, cam); break;
      case 'goal': drawPeachTreeGoal(ctx, e, t, cam); break;
      case 'sign': E.drawSign(ctx, e, t, cam); break;
      case 'npc': E.drawNpc(ctx, e, t, cam, world); break;
      case 'player': E.drawPlayer(ctx, e, t, cam); break;
    }
  }
  if (world.player) E.drawPlayer(ctx, world.player, t, cam);
}

/* ---------------- 序幕：土地引路看桃园 ---------------- */
function sceneOrchard(ctx, t, prog) {
  drawPeachBg(ctx, t, 0);
  // 远处桃林
  for (let i = 0; i < 6; i++) {
    const x = 70 + i * 178;
    ctx.save();
    ctx.translate(0, -40);
    drawPeachTree(ctx, x, 430, t, i * 1.3, true);
    ctx.restore();
  }
  // 云上平台
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  for (let i = 0; i < 9; i++) ctx.beginPath(), ctx.arc(40 + i * 122, 452, 44, 0, TAU), ctx.fill();

  // 土地公（左）与悟空（右）
  ctx.save();
  ctx.translate(240, 446); ctx.scale(2.9, 2.9);
  drawTudigongArt(ctx, 0, 0, t, 0.4);
  ctx.restore();
  ctx.save();
  ctx.translate(560, 446); ctx.scale(2.9, 2.9);
  ctx.translate(0, Math.sin(t * 1.6) * 1.2);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, form: { armor: true, staff: true, cloud: true } }), t);
  ctx.restore();

  // 飘落花瓣
  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.22 + i * 0.137) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    const x = 40 + ((i * 157) % (W - 80)) + Math.sin(t * 1.4 + i) * 26;
    const y = 20 + ph * 360;
    ctx.translate(x, y); ctx.rotate(t * 1.6 + i);
    ctx.fillStyle = i % 2 ? '#FFB6C8' : '#FFD8E2';
    ctx.beginPath(); ctx.ellipse(0, 0, 6, 3.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 结局幕：定身七仙女 ---------------- */
function sceneFreeze(ctx, t, prog) {
  drawPeachBg(ctx, t, 0);
  ctx.save();
  ctx.translate(0, -86);            // 整组上移，避开下方文字条

  // 超大蟠桃树（右后）
  drawPeachTreeGoal(ctx, { x: 842, y: 470, w: 64, h: 64 }, t, 0);

  // 云地
  ctx.fillStyle = 'rgba(255,255,255,0.96)';
  for (let i = 0; i < 10; i++) ctx.beginPath(), ctx.arc(20 + i * 112, 468, 46, 0, TAU), ctx.fill();
  ctx.fillStyle = 'rgba(246,220,222,0.9)';
  for (let i = 0; i < 10; i++) ctx.beginPath(), ctx.arc(70 + i * 112, 476, 34, 0, TAU), ctx.fill();

  // 七仙女（左，被定身：姿势僵直 + 金色光柱 + 定字符 + 光环）
  const girls = [88, 164, 240, 316, 392, 468, 544];
  for (let i = 0; i < girls.length; i++) {
    const gx = girls[i];
    // 被定身的金光柱
    const pg = ctx.createLinearGradient(0, 250, 0, 452);
    pg.addColorStop(0, 'rgba(255,240,170,0)');
    pg.addColorStop(0.3, 'rgba(255,240,170,0.5)');
    pg.addColorStop(1, 'rgba(255,236,150,0.75)');
    ctx.fillStyle = pg;
    ctx.fillRect(gx - 22, 250, 44, 202);
    ctx.save();
    ctx.translate(gx, 452);
    ctx.scale(1.9, 1.9);
    drawFairyArt(ctx, 0, 0, 0.55, i * 1.1);      // 固定 t → 完全静止
    ctx.restore();
    // 金光圈（贴地）
    const pulse = 0.6 + Math.sin(t * 3 + i * 0.6) * 0.25;
    ctx.strokeStyle = `rgba(255,226,130,${0.9 * pulse})`;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(gx, 452, 26, 8, 0, 0, TAU); ctx.stroke();
    // 头顶定字符（小黄符悬空）
    ctx.save();
    ctx.translate(gx, 296 + Math.sin(t * 3 + i) * 2);
    ctx.rotate(-0.08 + Math.sin(t * 4 + i) * 0.05);
    oRR(ctx, -8, -11, 16, 22, 3, '#FFE9A8', '#B8742E', 1.4);
    ctx.fillStyle = '#B3322C';
    ctx.font = `700 14px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('定', 0, 1);
    ctx.restore();
    // 光环
    const hg = ctx.createRadialGradient(gx, 268, 4, gx, 268, 44);
    hg.addColorStop(0, `rgba(255,244,190,${0.55 * pulse})`);
    hg.addColorStop(1, 'rgba(255,220,130,0)');
    ctx.fillStyle = hg;
    ctx.fillRect(gx - 46, 222, 92, 92);
  }

  // 悟空（中右，指尖金光射向七仙女，另一手掐诀）
  const wx = 648;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const gl = ctx.createRadialGradient(wx, 380, 8, wx, 380, 120);
  gl.addColorStop(0, 'rgba(255,236,170,0.5)');
  gl.addColorStop(1, 'rgba(255,220,120,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(wx - 120, 260, 240, 240);
  ctx.restore();
  ctx.save();
  ctx.translate(wx, 456); ctx.scale(3.0, 3.0);
  ctx.translate(0, Math.sin(t * 1.7) * 1.1);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, form: { armor: true, staff: true, cloud: true } }), t);
  ctx.restore();

  // 指尖金光 → 七仙女（扇形光束）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sx = wx - 46, sy = 360;
  for (let i = 0; i < girls.length; i++) {
    const gx = girls[i] + 6, gy = 320;
    const rg = ctx.createLinearGradient(sx, sy, gx, gy);
    rg.addColorStop(0, `rgba(255,238,150,${0.8 + Math.sin(t * 4 + i) * 0.15})`);
    rg.addColorStop(1, 'rgba(255,224,130,0)');
    ctx.strokeStyle = rg;
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + gx) / 2, 318, gx, gy); ctx.stroke();
  }
  // 指尖星芒
  sparkle(ctx, sx, sy, 14 + Math.sin(t * 8) * 3, '#FFF6D0');
  ctx.restore();

  ctx.restore();   // 上移结束

  // 落花
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.24 + i * 0.137) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    const x = 40 + ((i * 149) % (W - 80)) + Math.sin(t * 1.4 + i) * 22;
    ctx.translate(x, 20 + ph * 340); ctx.rotate(t * 1.5 + i);
    ctx.fillStyle = i % 2 ? '#FFB6C8' : '#FFD8E2';
    ctx.beginPath(); ctx.ellipse(0, 0, 6, 3.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

export const art = {
  name: 'peachgarden',
  music: 'theme',
  staticTiles: true,
  drawBackground: drawPeachBg,
  drawTiles: drawPeachTiles,
  drawDecos: drawPeachDecos,
  drawEntities,
  scenes: {
    orchard: sceneOrchard,
    freeze: sceneFreeze,
  },
};
