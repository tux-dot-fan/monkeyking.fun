// ============================================================
//  levels/l12/art.js —— 5-1 · 蟠桃园（theme: peachgarden 瑶池桃林）
// ============================================================
import { T, W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawTudigongArt, drawFairyArt } from '../../art/people.js';
import * as E from '../../art/entities.js';
import { hash } from '../../engine.js';
import { drawBackdrop } from '../../art/atmosphere.js';
import { getLang } from '../../i18n.js';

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
/* 蟠桃树（按品级：0 三千年·花多桃小 / 1 六千年·桃中 / 2 九千年·大桃带金晕） */
function drawGradeTree(ctx, x, y, sc, grade, t, seed, few) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sc, sc);
  const sw = Math.sin(t * 0.85 + seed) * 3;
  // 树干（盘曲，节瘤）
  ctx.strokeStyle = '#5E4046'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-10 + sw * 0.3, -26, -3 + sw * 0.6, -52);
  ctx.stroke();
  ctx.strokeStyle = '#7E5A5E'; ctx.lineWidth = 3.4;
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(-3 + sw * 0.6, -46);
    ctx.quadraticCurveTo(sd * 22 + sw, -52, sd * 30 + sw, -66);
    ctx.stroke();
  }
  // 花冠（按品级调色：0 淡粉 / 1 桃粉 / 2 深绛金）
  const PAL = [
    ['#FFEFF3', '#F6B8CC', '#FBDDE6'],
    ['#FFE8EC', '#EF9DB8', '#F8C6D6'],
    ['#FFE2DA', '#E8707E', '#F6A6A0'],
  ][grade];
  const puff = (cx, cy, r, c1, c2) => {
    const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.32, 1, cx, cy, r);
    g.addColorStop(0, c1); g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx + sw * 0.5, cy, r, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = grade === 2 ? 'rgba(150,60,70,0.45)' : 'rgba(196,110,140,0.4)';
    ctx.lineWidth = 1.2; ctx.stroke();
  };
  puff(-30, -62, 24, PAL[0], PAL[1]);
  puff(30, -66, 23, PAL[0], PAL[1]);
  puff(0, -88, 27, PAL[0], PAL[2]);
  puff(-16, -104, 18, PAL[0], PAL[1]);
  puff(18, -100, 17, PAL[0], PAL[1]);
  // 桃（品级决定大小与色）
  const R = [7, 10.5, 15][grade];
  const peach = (px, py, r) => {
    if (grade === 2) {                       // 大桃金晕
      const hg = ctx.createRadialGradient(px, py, r * 0.4, px, py, r * 2.4);
      hg.addColorStop(0, `rgba(255,232,150,${0.34 + 0.1 * Math.sin(t * 2 + seed)})`);
      hg.addColorStop(1, 'rgba(255,220,140,0)');
      ctx.fillStyle = hg;
      ctx.beginPath(); ctx.arc(px, py, r * 2.4, 0, TAU); ctx.fill();
    }
    const g = ctx.createRadialGradient(px - r * 0.3, py - r * 0.34, 1, px, py, r);
    if (grade === 2) {
      g.addColorStop(0, '#FFF2E4'); g.addColorStop(0.5, '#F2606E'); g.addColorStop(1, '#C22E44');
    } else if (grade === 1) {
      g.addColorStop(0, '#FFF0E8'); g.addColorStop(0.55, '#FF9FA8'); g.addColorStop(1, '#E8707E');
    } else {
      g.addColorStop(0, '#FFF6F2'); g.addColorStop(0.55, '#FFC2C4'); g.addColorStop(1, '#F09AA4');
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(px, py - r);
    ctx.quadraticCurveTo(px + r * 1.05, py - r * 0.4, px + r * 0.72, py + r * 0.6);
    ctx.quadraticCurveTo(px, py + r * 1.15, px - r * 0.72, py + r * 0.6);
    ctx.quadraticCurveTo(px - r * 1.05, py - r * 0.4, px, py - r);
    ctx.fill();
    ctx.strokeStyle = 'rgba(160,58,74,0.6)'; ctx.lineWidth = 1.2; ctx.stroke();
    // 桃沟
    ctx.strokeStyle = 'rgba(160,58,74,0.45)'; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(px, py - r * 0.9);
    ctx.quadraticCurveTo(px - r * 0.24, py, px, py + r * 0.75);
    ctx.stroke();
    // 叶
    ctx.fillStyle = '#6FAE62';
    ctx.beginPath(); ctx.ellipse(px + r * 0.44, py - r * 0.88, r * 0.44, r * 0.2, -0.5, 0, TAU); ctx.fill();
  };
  if (grade === 2 && few) {
    // 被悟空吃得只剩两枚（枝叶间只留空枝与桃核）
    peach(-30, -58, R); peach(24, -66, R * 0.9);
  } else if (grade === 2) {
    peach(-30, -58, R); peach(26, -64, R * 0.92); peach(-4, -90, R * 1.06); peach(38, -86, R * 0.86); peach(-42, -82, R * 0.8);
  } else {
    peach(-22, -58, R); peach(22, -64, R); peach(0, -86, R * 1.06);
  }
  ctx.restore();
}

/* 品级牌（立在树下：三千年 / 六千年 / 九千年 一熟） */
function drawGradePlaque(ctx, x, y, label, sub, col, t, ph) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.3 + ph) * 1.6);
  // 石座 + 杆
  ctx.fillStyle = '#C9C2B2';
  ctx.fillRect(-12, -6, 24, 8);
  ctx.strokeStyle = 'rgba(90,80,60,0.7)'; ctx.lineWidth = 1.2;
  ctx.strokeRect(-12, -6, 24, 8);
  ctx.fillStyle = '#7A5228';
  ctx.fillRect(-3, -40, 6, 34);
  // 牌面
  oRR(ctx, -26, -74, 52, 38, 5, col, '#E8C45A', 2);
  ctx.fillStyle = '#FFF3CE';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(label, 0, -62);
  ctx.font = `600 11px ${FONT}`;
  ctx.fillStyle = 'rgba(255,240,200,0.9)';
  ctx.fillText(sub, 0, -46);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

function sceneOrchard(ctx, t, prog) {
  const GY = 386;

  /* ---- 天幕：天宫云海 + 桃色霞光 ---- */
  drawBackdrop(ctx, 'heaven', t);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sun = ctx.createRadialGradient(760, 110, 8, 760, 110, 300);
  sun.addColorStop(0, 'rgba(255,236,196,0.42)');
  sun.addColorStop(0.45, 'rgba(255,204,196,0.2)');
  sun.addColorStop(1, 'rgba(255,190,180,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(430, 0, 594, 420);
  ctx.restore();
  // 远景：天宫楼阁剪影（三重檐，云中）
  ctx.save();
  ctx.globalAlpha = 0.34;
  for (const [hx, hs] of [[300, 0.72], [352, 0.6]]) {
    ctx.save();
    ctx.translate(hx, GY - 84);
    ctx.scale(hs, hs);
    for (let i = 0; i < 3; i++) {
      const w2 = 150 - i * 34, yy = i * -40;
      ctx.beginPath();
      ctx.moveTo(-w2 / 2, yy);
      ctx.quadraticCurveTo(-w2 / 2 + 8, yy - 16, -w2 * 0.28, yy - 30);
      ctx.lineTo(w2 * 0.28, yy - 30);
      ctx.quadraticCurveTo(w2 / 2 - 8, yy - 16, w2 / 2, yy);
      ctx.closePath();
      ctx.fillStyle = '#C8A864'; ctx.fill();
      ctx.fillStyle = '#D9C69A';
      ctx.fillRect(-w2 * 0.34, yy - 62, w2 * 0.68, 32);
    }
    ctx.restore();
  }
  ctx.restore();

  /* ---- 云海地面 ---- */
  const cg = ctx.createLinearGradient(0, GY - 20, 0, H);
  cg.addColorStop(0, '#FFF6F2');
  cg.addColorStop(0.35, '#F6E4E6');
  cg.addColorStop(1, '#C9A8B6');
  ctx.fillStyle = cg;
  ctx.fillRect(0, GY - 6, W, H - GY + 6);
  for (let layer = 0; layer < 3; layer++) {
    ctx.fillStyle = ['rgba(255,252,250,0.85)', 'rgba(250,232,236,0.8)', 'rgba(238,216,228,0.75)'][layer];
    ctx.beginPath();
    ctx.moveTo(0, GY - 6 + layer * 30);
    for (let x = 0; x <= W; x += 36) {
      ctx.lineTo(x, GY - 6 + layer * 30 + Math.sin((x + t * (10 + layer * 6)) * 0.011) * 11);
    }
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  }

  /* ---- 三段桃林（左→右：三千年 → 六千年 → 九千年，逐段更大更红） ---- */
  // 远景桃林带（朦胧一片，暗示「三千六百株」）
  for (let i = 0; i < 22; i++) {
    const bx = 420 + i * 28 + (i % 2) * 10;
    const sc2 = 0.42 + (i % 3) * 0.06;
    ctx.save();
    ctx.globalAlpha = 0.5;
    drawGradeTree(ctx, bx, GY - 30 - (i % 2) * 8, sc2, i % 3, t, i * 1.3);
    ctx.restore();
  }
  // 云雾带（把远景桃林与近景分开）
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = `rgba(255,250,250,${0.5 - i * 0.05})`;
    ctx.beginPath();
    ctx.ellipse(((i * 250 + t * 8) % (W + 260)) - 130, GY - 30, 150, 16, 0, 0, TAU);
    ctx.fill();
  }
  const groves = [
    { g: 0, trees: [[456, 0.84], [506, 0.94], [556, 0.86], [600, 0.76]], label: '三千年', sub: '一 熟', col: '#C7758C', px: 528 },
    { g: 1, trees: [[664, 1.04], [714, 1.14], [764, 1.06], [812, 0.94]], label: '六千年', sub: '一 熟', col: '#B85A74', px: 738 },
    { g: 2, trees: [[868, 1.3], [922, 1.18], [968, 1.0]], label: '九千年', sub: '一 熟', col: '#9A2E44', px: 918 },
  ];
  for (const gr of groves) {
    gr.trees.forEach(([tx2, ts], i) => {
      // 树影
      ctx.save();
      ctx.globalAlpha = 0.14; ctx.fillStyle = '#5A2E3A';
      ctx.beginPath(); ctx.ellipse(tx2, GY + 4, 30 * ts, 7 * ts, 0, 0, TAU); ctx.fill();
      ctx.restore();
      // 树后柔光（品级越高越暖）
      if (gr.g === 2) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const hg = ctx.createRadialGradient(tx2, GY - 90 * ts, 8, tx2, GY - 90 * ts, 110 * ts);
        hg.addColorStop(0, 'rgba(255,224,150,0.28)');
        hg.addColorStop(1, 'rgba(255,214,140,0)');
        ctx.fillStyle = hg;
        ctx.beginPath(); ctx.arc(tx2, GY - 90 * ts, 110 * ts, 0, TAU); ctx.fill();
        ctx.restore();
      }
      drawGradeTree(ctx, tx2, GY + 2, ts, gr.g, t, gr.g * 2.1 + i * 1.7);
    });
    drawGradePlaque(ctx, gr.px, GY + 8, gr.label, gr.sub, gr.col, t, gr.g);
  }

  /* ---- 园门牌楼「蟠桃园」（左中，斜向的入园门） ---- */
  const fx = 300;
  for (const sgn of [-1, 1]) {
    const cg2 = ctx.createLinearGradient(fx + sgn * 60 - 10, 0, fx + sgn * 60 + 10, 0);
    cg2.addColorStop(0, '#8E2E24'); cg2.addColorStop(0.45, '#D8563E'); cg2.addColorStop(1, '#8E2E24');
    ctx.fillStyle = cg2;
    ctx.fillRect(fx + sgn * 60 - 9, 190, 18, GY - 196);
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(fx + sgn * 60 - 13, 186, 26, 8);
  }
  // 单檐（翘角 + 瓦垄）
  ctx.beginPath();
  ctx.moveTo(fx - 96, 196);
  ctx.quadraticCurveTo(fx - 86, 176, fx - 62, 168);
  ctx.lineTo(fx + 62, 168);
  ctx.quadraticCurveTo(fx + 86, 176, fx + 96, 196);
  ctx.closePath();
  const eg2 = ctx.createLinearGradient(0, 166, 0, 196);
  eg2.addColorStop(0, '#F8DA86'); eg2.addColorStop(1, '#B9852A');
  ctx.fillStyle = eg2; ctx.fill();
  ctx.strokeStyle = 'rgba(88,58,12,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,246,206,0.45)'; ctx.lineWidth = 1.2;
  for (let i = 0; i <= 7; i++) {
    ctx.beginPath();
    ctx.moveTo(fx - 56 + i * 16, 168); ctx.lineTo(fx - 82 + i * 23, 194); ctx.stroke();
  }
  for (const sgn of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(fx + sgn * 96, 196);
    ctx.quadraticCurveTo(fx + sgn * 110, 190, fx + sgn * 108, 180);
    ctx.quadraticCurveTo(fx + sgn * 98, 188, fx + sgn * 84, 192);
    ctx.closePath(); ctx.fillStyle = '#B9862A'; ctx.fill();
    ctx.strokeStyle = 'rgba(88,58,12,0.85)'; ctx.lineWidth = 1.6; ctx.stroke();
  }
  ctx.fillStyle = '#7A5218'; ctx.fillRect(fx - 92, 196, 184, 6);
  // 匾额
  oRR(ctx, fx - 62, 200, 124, 34, 5, '#1E2A4A', '#E8C45A', 2.4);
  ctx.fillStyle = '#F8E6A6';
  ctx.font = `800 21px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '蟠 桃 园' : 'PEACH GARDEN', fx, 218);
  // 门槛 + 两侧 云台
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(fx - 74, GY - 12, 148, 8);

  /* ---- 土地公（左，拄杖引路 + 抬手介绍） ---- */
  ctx.save();
  ctx.globalAlpha = 0.2; ctx.fillStyle = '#5A2E3A';
  ctx.beginPath(); ctx.ellipse(120, GY + 16, 36, 9, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(120, GY + 12);
  ctx.scale(2.5, 2.5);
  drawTudigongArt(ctx, 0, 0, t, 0.4);
  ctx.restore();
  // 土地公气泡
  ctx.save();
  ctx.translate(132, GY - 196 + Math.sin(t * 1.6) * 5);
  ctx.beginPath(); ctx.ellipse(0, 0, 118, 30, 0, 0, TAU);
  ctx.fillStyle = 'rgba(255,252,240,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(120,90,60,0.6)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-70, 24); ctx.lineTo(-96, 44); ctx.lineTo(-56, 28); ctx.closePath();
  ctx.fillStyle = 'rgba(255,252,240,0.94)'; ctx.fill();
  ctx.fillStyle = '#5A3A1A';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '此园三千六百株' : '3,600 trees in all', 0, -8);
  ctx.font = `600 12px ${FONT}`;
  ctx.fillStyle = '#7A5A2A';
  ctx.fillText(getLang() === 'zh' ? '吃一枚，与天地齐寿' : 'One peach = life eternal', 0, 11);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 悟空（中右，仰头看桃，手搭凉棚） ---- */
  ctx.save();
  ctx.globalAlpha = 0.2; ctx.fillStyle = '#5A2E3A';
  ctx.beginPath(); ctx.ellipse(408, GY + 14, 34, 9, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(408, GY + 10);
  ctx.scale(2.35, 2.35);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -0.5, form: { armor: true, staff: false, cloud: false } }), t);
  ctx.restore();

  /* ---- 石栏（前景左右） ---- */
  for (const [bx0, bx1] of [[0, 46], [1000, 1024]]) {
    ctx.fillStyle = '#F2ECDE';
    ctx.fillRect(bx0, GY - 30, bx1 - bx0, 46);
    ctx.strokeStyle = 'rgba(150,132,96,0.5)'; ctx.lineWidth = 1.4;
    ctx.strokeRect(bx0, GY - 30, bx1 - bx0, 46);
  }

  /* ---- 落花 + 金屑 ---- */
  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.2 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    const x = 30 + ((i * 157) % (W - 60)) + Math.sin(t * 1.4 + i) * 26;
    ctx.translate(x, 10 + ph * 350);
    ctx.rotate(t * 1.6 + i);
    ctx.fillStyle = i % 3 === 0 ? '#FFF0C8' : (i % 2 ? '#FFB6C8' : '#FFD8E2');
    ctx.beginPath(); ctx.ellipse(0, 0, 6, 3.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.26 + i * 0.11) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, 60 + ((i * 149) % (W - 120)) + Math.sin(t + i) * 12, 30 + ph * 300, 2.2 + (i % 3), '#FFF0C0');
    ctx.restore();
  }
}

/* ---------------- 结局幕：定身七仙女 ---------------- */
/* 桃核（吃剩） */
function drawPit(ctx, x, y, r, rot) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(0, -r); ctx.quadraticCurveTo(r, -r * 0.3, r * 0.5, r);
  ctx.quadraticCurveTo(0, r * 1.2, -r * 0.5, r);
  ctx.quadraticCurveTo(-r, -r * 0.3, 0, -r);
  ctx.fillStyle = '#A8763E'; ctx.fill();
  ctx.strokeStyle = 'rgba(80,52,20,0.8)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.strokeStyle = 'rgba(80,52,20,0.45)'; ctx.lineWidth = 0.9;
  ctx.beginPath(); ctx.moveTo(-r * 0.4, -r * 0.3); ctx.quadraticCurveTo(0, 0, r * 0.35, r * 0.6); ctx.stroke();
  ctx.restore();
}

function sceneFreeze(ctx, t, prog) {
  const GY = 352;

  /* ---- 天幕 + 远景桃林 ---- */
  drawBackdrop(ctx, 'heaven', t);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sun = ctx.createRadialGradient(820, 96, 8, 820, 96, 320);
  sun.addColorStop(0, 'rgba(255,238,200,0.42)');
  sun.addColorStop(0.45, 'rgba(255,206,196,0.2)');
  sun.addColorStop(1, 'rgba(255,190,180,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(500, 0, 524, 420);
  ctx.restore();
  // 压暗一层（暖紫罩），让金光/符咒跳出来
  ctx.fillStyle = 'rgba(64,38,72,0.26)';
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 14; i++) {
    ctx.save();
    ctx.globalAlpha = 0.42;
    drawGradeTree(ctx, 520 + i * 36 + (i % 2) * 8, GY - 34 - (i % 2) * 6, 0.44 + (i % 3) * 0.05, i % 3, t, i * 1.1);
    ctx.restore();
  }
  // 云雾带
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = `rgba(255,250,250,${0.5 - i * 0.05})`;
    ctx.beginPath();
    ctx.ellipse(((i * 260 + t * 7) % (W + 260)) - 130, GY - 26, 150, 15, 0, 0, TAU);
    ctx.fill();
  }

  /* ---- 云海地面 ---- */
  const cg = ctx.createLinearGradient(0, GY - 10, 0, H);
  cg.addColorStop(0, '#FFF6F2');
  cg.addColorStop(0.4, '#F6E4E6');
  cg.addColorStop(1, '#C9A8B6');
  ctx.fillStyle = cg;
  ctx.fillRect(0, GY - 6, W, H - GY + 6);
  for (let layer = 0; layer < 3; layer++) {
    ctx.fillStyle = ['rgba(255,252,250,0.85)', 'rgba(250,232,236,0.8)', 'rgba(234,212,224,0.75)'][layer];
    ctx.beginPath();
    ctx.moveTo(0, GY - 6 + layer * 28);
    for (let x = 0; x <= W; x += 36) {
      ctx.lineTo(x, GY - 6 + layer * 28 + Math.sin((x + t * (9 + layer * 6)) * 0.011) * 10);
    }
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  }

  /* ---- 大蟠桃树（右，九千年大桃被吃得只剩三枚 + 一地桃核） ---- */
  const TX = 890;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const hg2 = ctx.createRadialGradient(TX, GY - 110, 10, TX, GY - 110, 150);
  hg2.addColorStop(0, 'rgba(255,226,150,0.26)');
  hg2.addColorStop(1, 'rgba(255,214,140,0)');
  ctx.fillStyle = hg2;
  ctx.beginPath(); ctx.arc(TX, GY - 110, 150, 0, TAU); ctx.fill();
  ctx.restore();
  drawGradeTree(ctx, TX, GY + 2, 1.82, 2, t, 0.4, true);
  // 断枝（空枝：叶少、挂桃核）
  ctx.save();
  ctx.translate(TX - 54, GY - 92);
  ctx.strokeStyle = '#5E4046'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-14, -8, -22, -2); ctx.stroke();
  drawPit(ctx, -22, 0, 6.4, 0.4);
  ctx.restore();
  // 地上桃核一堆（吃了很多）
  const pits = [[796, GY + 8, 9.0, 0.2], [820, GY + 16, 8.4, 1.2], [844, GY + 6, 9.2, 2.1],
                [868, GY + 18, 8.6, 0.8], [892, GY + 8, 9.4, 1.6], [916, GY + 18, 8.8, 2.6],
                [940, GY + 8, 9.0, 0.5], [964, GY + 16, 8.4, 1.9]];
  for (const [px2, py2, r, rot] of pits) drawPit(ctx, px2, py2, r, rot);

  /* ---- 七仙女（左，被定住：惊愕 + 空盘 + 「定」符 + 金光柱） ---- */
  const girls = [120, 194, 268, 342, 416, 490, 564];
  for (let i = 0; i < girls.length; i++) {
    const gx = girls[i];
    const sc = 1.72;
    // 定身光柱
    const pg = ctx.createLinearGradient(0, GY - 200, 0, GY + 4);
    pg.addColorStop(0, 'rgba(255,240,170,0)');
    pg.addColorStop(0.35, 'rgba(255,240,170,0.42)');
    pg.addColorStop(1, 'rgba(255,232,140,0.7)');
    ctx.fillStyle = pg;
    ctx.fillRect(gx - 20, GY - 200, 40, 206);
    // 脚下光牢（双层环 + 旋转符点）
    const pulse = 0.6 + Math.sin(t * 3 + i * 0.6) * 0.25;
    ctx.save();
    ctx.strokeStyle = `rgba(255,222,120,${(0.9 * pulse).toFixed(3)})`;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(gx, GY + 4, 26, 8, 0, 0, TAU); ctx.stroke();
    ctx.strokeStyle = `rgba(255,246,190,${(0.7 * pulse).toFixed(3)})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(gx, GY + 4, 33, 11, 0, 0, TAU); ctx.stroke();
    for (let j = 0; j < 5; j++) {
      const ang = t * 1.2 + j * 1.2566 + i;
      sparkle(ctx, gx + Math.cos(ang) * 30, GY + 4 + Math.sin(ang) * 10, 2.6, '#FFF4C0');
    }
    ctx.restore();
    // 仙女（固定 t → 完全静止）
    ctx.save();
    ctx.globalAlpha = 0.22; ctx.fillStyle = '#5A2E3A';
    ctx.beginPath(); ctx.ellipse(gx, GY + 12, 22, 6, 0, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.translate(gx, GY + 6);
    ctx.scale(sc, sc);
    drawFairyArt(ctx, 0, 0, 0.55, i * 1.1);
    ctx.restore();
    // 头顶「定」符
    ctx.save();
    ctx.translate(gx, GY - 150 + Math.sin(t * 3 + i) * 2);
    ctx.rotate(-0.08 + Math.sin(t * 4 + i) * 0.05);
    oRR(ctx, -9, -12, 18, 24, 3, '#FFE9A8', '#B8742E', 1.4);
    ctx.fillStyle = '#B3322C';
    ctx.font = `700 14px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('定', 0, 1);
    ctx.restore();
    // 惊愕（！）+ 汗滴（定身后的僵住）
    ctx.save();
    ctx.translate(gx + 22, GY - 118);
    ctx.fillStyle = '#C8402A';
    ctx.font = `800 20px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('!', 0, 0);
    ctx.fillStyle = 'rgba(170,226,255,0.9)';
    ctx.beginPath();
    ctx.moveTo(-18, -8); ctx.quadraticCurveTo(-14, 2, -18, 6); ctx.quadraticCurveTo(-22, 2, -18, -8);
    ctx.fill();
    ctx.restore();
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  }
  // 仙女脚边的空桃篮（大桃大半没了）
  for (const [bx2, by2, til] of [[244, GY + 22, 0.2], [588, GY + 20, -0.15]]) {
    ctx.save();
    ctx.translate(bx2, by2); ctx.rotate(til); ctx.scale(1.35, 1.35);
    // 篮身
    ctx.beginPath();
    ctx.moveTo(-18, -10); ctx.quadraticCurveTo(-16, 12, 0, 12);
    ctx.quadraticCurveTo(16, 12, 18, -10);
    ctx.closePath();
    ctx.fillStyle = '#C89A5A'; ctx.fill();
    ctx.strokeStyle = 'rgba(80,50,20,0.8)'; ctx.lineWidth = 1.4; ctx.stroke();
    // 编纹
    ctx.strokeStyle = 'rgba(90,58,24,0.55)'; ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(-16 + i * 2, -4 + i * 5); ctx.lineTo(16 - i * 2, -4 + i * 5); ctx.stroke();
    }
    // 篮梁
    ctx.strokeStyle = '#8A5E2E'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, -10, 14, Math.PI, 0); ctx.stroke();
    // 篮里空空，只剩两枚桃核
    drawPit(ctx, -6, -12, 5.6, 0.4);
    drawPit(ctx, 7, -11, 5.2, -0.7);
    ctx.restore();
  }

  /* ---- 悟空（右中，掐诀施定身法：指诀金光扇形射向七仙女） ---- */
  const wx = 660;
  ctx.save();
  ctx.globalAlpha = 0.22; ctx.fillStyle = '#5A2E3A';
  ctx.beginPath(); ctx.ellipse(wx, GY + 14, 40, 10, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const gl = ctx.createRadialGradient(wx - 40, GY - 90, 8, wx - 40, GY - 90, 130);
  gl.addColorStop(0, 'rgba(255,236,170,0.5)');
  gl.addColorStop(1, 'rgba(255,220,120,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(wx - 170, GY - 220, 260, 260);
  ctx.restore();
  ctx.save();
  ctx.translate(wx, GY + 8);
  ctx.scale(2.7, 2.7);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1.35, form: { armor: true, staff: false, cloud: false } }), t);
  ctx.restore();

  // 指诀金光 → 七仙女（扇形光束，带虚线符圈）
  const sx = wx - 52, sy = GY - 96;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < girls.length; i++) {
    const gxx = girls[i], gyy = GY - 110;
    ctx.strokeStyle = 'rgba(150,74,12,0.5)';
    ctx.lineWidth = 15;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + gxx) / 2, GY - 190, gxx, gyy); ctx.stroke();
    const rg = ctx.createLinearGradient(sx, sy, gxx, gyy);
    rg.addColorStop(0, `rgba(255,186,72,${0.85 + Math.sin(t * 4 + i) * 0.14})`);
    rg.addColorStop(0.55, 'rgba(255,206,110,0.5)');
    rg.addColorStop(1, 'rgba(255,224,130,0)');
    ctx.strokeStyle = rg;
    ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + gxx) / 2, GY - 190, gxx, gyy); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,248,214,0.9)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + gxx) / 2, GY - 190, gxx, gyy); ctx.stroke();
  }
  sparkle(ctx, sx, sy, 15 + Math.sin(t * 8) * 3, '#FFF6D0');
  ctx.restore();
  // 咒环（绕悟空旋转的符文圈）
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(t * 1.4);
  ctx.setLineDash([12, 9]);
  ctx.strokeStyle = 'rgba(255,182,60,0.95)'; ctx.lineWidth = 4.4;
  ctx.beginPath(); ctx.arc(0, 0, 48, 0, TAU); ctx.stroke();
  ctx.setLineDash([]);
  for (let i = 0; i < 4; i++) {
    const ang = i * 1.5708;
    ctx.save();
    ctx.translate(Math.cos(ang) * 48, Math.sin(ang) * 48);
    ctx.rotate(ang);
    ctx.fillStyle = '#FFE9A8';
    ctx.fillRect(-5, -5, 10, 10);
    ctx.restore();
  }
  ctx.restore();
  // 悟空气泡「定！」
  ctx.save();
  ctx.translate(wx - 6, GY - 214 + Math.sin(t * 2) * 4);
  ctx.beginPath(); ctx.ellipse(0, 0, 44, 25, 0, 0, TAU);
  ctx.fillStyle = 'rgba(255,252,238,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(150,90,40,0.7)'; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-16, 21); ctx.lineTo(-34, 38); ctx.lineTo(-2, 25); ctx.closePath();
  ctx.fillStyle = 'rgba(255,252,238,0.94)'; ctx.fill();
  ctx.fillStyle = '#B3322C';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '定！' : 'FREEZE!', 0, 1);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 落花 ---- */
  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.22 + i * 0.137) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    const x = 30 + ((i * 149) % (W - 60)) + Math.sin(t * 1.4 + i) * 22;
    ctx.translate(x, 10 + ph * 330); ctx.rotate(t * 1.5 + i);
    ctx.fillStyle = i % 2 ? '#FFB6C8' : '#FFD8E2';
    ctx.beginPath(); ctx.ellipse(0, 0, 5.6, 3.2, 0, 0, TAU); ctx.fill();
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
