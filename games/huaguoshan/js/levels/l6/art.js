// ============================================================
//  levels/l2/art.js —— 第二关 · 东海龙宫（水下外景）
//  背景 / 瓦片 / 装饰 / 水下生物 / 第二关序幕三幕的场景
// ============================================================
import { T, W, H, TAU, FONT, INK, rr, drawCloud, ridge, sparkle, oEllipse, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, drawKinDouYun, pose } from '../../art/monkey.js';
import { drawKidArt, drawElderArt, drawDragonKingArt } from '../../art/people.js';
import * as E from '../../art/entities.js';
import { clamp, hash } from '../../engine.js';
import { drawMountainBg } from '../../art/scenery.js';
import { T as tr, getLang } from '../../i18n.js';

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

  /* 整屏青蓝薄雾（原先在 drawFx 里做全屏 lighter 混合，移到缓存背景里免费） */
  const tint = ctx.createLinearGradient(0, 0, W, H);
  tint.addColorStop(0, 'rgba(120,220,240,0.05)');
  tint.addColorStop(0.5, 'rgba(120,220,240,0.09)');
  tint.addColorStop(1, 'rgba(120,220,240,0.04)');
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, W, H);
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

function drawUnderwaterTiles(ctx, world, t, mode) {
  // mode === 'static'：整关静态瓦片（写进离屏缓存，只画一次）
  // mode === 'live'  ：只画会动的瓦片（水/深渊），每帧画
  // mode == null     ：全画（兼容旧调用）
  const cam = world.cam.x;
  const span = mode === 'static' ? world.w * T : W;
  const x0 = Math.max(0, Math.floor(cam / T) - 1);
  const x1 = Math.min(world.w - 1, Math.floor((cam + span) / T) + 1);
  for (let ty = 0; ty < world.h; ty++) {
    for (let tx = x0; tx <= x1; tx++) {
      const c = world.grid[ty][tx];
      if (c === ' ') continue;
      const px = tx * T - cam, py = ty * T;
      if (c === '~') {
        if (mode !== 'static') drawAbyss(ctx, px, py, tx, ty, world, t);
        continue;
      }
      if (mode === 'live') continue;
      if (c === 'G') drawSandTile(ctx, px, py, tx, ty, world);
      else if (c === '#') drawReefTile(ctx, px, py, tx, ty);
      else if (c === '=') drawCoralPlank(ctx, px, py);
      else if (c === '^') drawUrchin(ctx, px, py);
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

// 水下整体色调（原来用 'lighter' 全屏混合 + 5 条长波纹，软件光栅下一个就吃掉半个核）
// 现在：整屏青色罩子直接画进背景缓存（见 drawUnderwaterBg），这里只画 3 条海水光纹，普通混合
function drawFx(ctx, world, t) {
  ctx.save();
  ctx.strokeStyle = 'rgba(190,250,255,0.075)';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    for (let x = 0; x <= W; x += 32) {
      const y = 80 + i * 165 + Math.sin((x + world.cam.x * 0.4 + t * 40) * 0.012 + i * 1.7) * 20;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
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

function drawFearScene(ctx, t, prog) {
  // 黄昏的花果山
  drawMountainBg(ctx, t, 320);
  const GY = 404;
  ctx.fillStyle = '#5E8A4A';
  ctx.beginPath();
  ctx.moveTo(-20, H);
  ctx.lineTo(-20, GY - 8);
  ctx.quadraticCurveTo(300, GY - 46, 600, GY - 6);
  ctx.quadraticCurveTo(840, GY + 20, W + 20, GY - 16);
  ctx.lineTo(W + 20, H);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4A6B3A';
  ctx.beginPath();
  ctx.moveTo(-20, H);
  ctx.lineTo(-20, GY + 24);
  ctx.quadraticCurveTo(320, GY + 6, 620, GY + 28);
  ctx.quadraticCurveTo(840, GY + 46, W + 20, GY + 20);
  ctx.lineTo(W + 20, H);
  ctx.closePath();
  ctx.fill();

  // 哭丧脸的猴王（坐着）
  ctx.save();
  ctx.translate(430, GY + 6);
  ctx.scale(2.7, 2.7);
  const sad = { armor: false, staff: false, cloud: false };
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -0.95, form: sad, blink: 0 }), t);
  ctx.restore();
  // 泪水
  for (let i = 0; i < 2; i++) {
    const ph = (t * 0.6 + i * 0.5) % 1;
    ctx.fillStyle = `rgba(180,230,255,${0.85 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(430 + 22 + i * 7, GY - 74 + ph * 40, 3, 0, TAU);
    ctx.fill();
  }
  // 心里的忧虑（气泡：一只沙漏）
  ctx.save();
  ctx.translate(430, GY - 190 + Math.sin(t * 2) * 4);
  oEllipse(ctx, 0, 0, 74, 54, 'rgba(255,255,255,0.92)', 'rgba(60,44,30,0.5)', 2.5);
  // 沙漏
  ctx.strokeStyle = '#8A5A2B';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-14, -26); ctx.lineTo(14, -26);
  ctx.moveTo(-14, 26); ctx.lineTo(14, 26);
  ctx.stroke();
  ctx.fillStyle = 'rgba(190,230,255,0.7)';
  ctx.beginPath();
  ctx.moveTo(-13, -25); ctx.lineTo(13, -25); ctx.lineTo(0, 0); ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-13, 25); ctx.lineTo(13, 25); ctx.lineTo(0, 0); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#E8B23C';
  const sand = 12 - ((t * 6) % 12);
  ctx.beginPath();
  ctx.moveTo(-11, 24); ctx.lineTo(11, 24); ctx.lineTo(0, 24 - sand); ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 通背猿猴（老猴）在左侧出主意
  drawElderArt(ctx, 190, GY + 2, t, 0.3);
  // 佛、仙、神圣 三个字
  ctx.save();
  ctx.translate(150, GY - 168 + Math.sin(t * 1.7) * 3);
  oEllipse(ctx, 0, 0, 86, 46, 'rgba(255,252,238,0.94)', 'rgba(60,44,30,0.5)', 2.4);
  ctx.fillStyle = '#5A3A1A';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '佛 · 仙 · 神圣' : 'Buddha · Sage', 0, 0);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.restore();

  // 远处的竹筏（伏笔）
  const rx = 800 + Math.sin(t * 0.8) * 12;
  ctx.save();
  ctx.translate(rx, 214);
  ctx.rotate(Math.sin(t * 1.6) * 0.04);
  ctx.strokeStyle = '#8A6A3A';
  ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-34, i * 5 - 8);
    ctx.lineTo(34, i * 5 - 8);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.lineTo(0, -52);
  ctx.stroke();
  ctx.fillStyle = 'rgba(240,236,220,0.9)';
  ctx.beginPath();
  ctx.moveTo(2, -50);
  ctx.quadraticCurveTo(26, -36, 2, -22);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // 小猴子在沙滩上敲竹子造筏
  drawKidArt(ctx, 700, GY + 6, 1.05, t, 1.2, false);
}

function drawMasterScene(ctx, t, prog) {
  // 黄昏转夜：方寸山
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, '#101C3A');
  sky.addColorStop(0.5, '#243A62');
  sky.addColorStop(1, '#5A6E8E');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 340);
  // 斜月三星（心字的谜面）
  const mx = 150, my = 92;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const mg = ctx.createRadialGradient(mx, my, 3, mx, my, 120);
  mg.addColorStop(0, 'rgba(200,226,255,0.5)');
  mg.addColorStop(1, 'rgba(200,226,255,0)');
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.arc(mx, my, 120, 0, TAU);
  ctx.fill();
  ctx.restore();
  // 弯月
  ctx.fillStyle = '#EAF2FF';
  ctx.beginPath();
  ctx.arc(mx, my, 30, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#16264A';
  ctx.beginPath();
  ctx.arc(mx + 14, my - 8, 28, 0, TAU);
  ctx.fill();
  // 三颗星
  for (const [dx, dy, r] of [[-52, -34, 4], [46, -40, 3.4], [66, 16, 3]]) {
    const tw = 0.6 + 0.4 * Math.sin(t * 2.4 + dx);
    sparkle(ctx, mx + dx, my + dy, r * (1.6 + tw), '#DDEBFF');
  }
  // 云
  for (let i = 0; i < 6; i++) {
    const cx = ((i * 224 + t * 6) % (W + 300)) - 150;
    drawCloud(ctx, cx, 96 + (i % 3) * 54, 0.8 + (i % 2) * 0.4, 0.4);
  }
  // 远山
  ridge(ctx, 20, 340, 130, '#2E4A66', 2.1, 0.0044, 0.9);
  ridge(ctx, -60, 366, 100, '#22384E', 4.3, 0.0068, 0.95);
  // 山脚
  ctx.fillStyle = '#1B2E3E';
  ctx.beginPath();
  ctx.moveTo(-20, H);
  ctx.lineTo(-20, 360);
  ctx.quadraticCurveTo(300, 336, 640, 356);
  ctx.quadraticCurveTo(840, 368, W + 20, 348);
  ctx.lineTo(W + 20, H);
  ctx.closePath();
  ctx.fill();

  // 斜月三星洞（山崖上的洞府）
  const gx = 640, gy = 360;
  // 崖壁
  const cg = ctx.createLinearGradient(gx - 220, 150, gx + 220, 380);
  cg.addColorStop(0, '#4C5A6A');
  cg.addColorStop(1, '#2A3442');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.moveTo(gx - 220, gy + 6);
  ctx.quadraticCurveTo(gx - 190, 210, gx - 60, 132);
  ctx.quadraticCurveTo(gx + 40, 92, gx + 130, 168);
  ctx.quadraticCurveTo(gx + 210, 236, gx + 226, gy + 6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.beginPath();
  ctx.moveTo(gx - 60, 132);
  ctx.quadraticCurveTo(gx + 40, 92, gx + 130, 168);
  ctx.quadraticCurveTo(gx + 40, 150, gx - 40, 190);
  ctx.closePath();
  ctx.fill();
  // 洞门（内暖光）
  const dw = 92, dh = 116;
  const dx0 = gx - dw / 2, dy0 = gy - dh;
  const ig = ctx.createLinearGradient(0, dy0, 0, gy);
  ig.addColorStop(0, 'rgba(255,236,180,0.95)');
  ig.addColorStop(0.6, 'rgba(255,190,90,0.6)');
  ig.addColorStop(1, 'rgba(70,44,26,0.9)');
  ctx.fillStyle = ig;
  ctx.beginPath();
  ctx.moveTo(dx0, gy + 4);
  ctx.lineTo(dx0, dy0 + 34);
  ctx.quadraticCurveTo(gx, dy0 - 10, dx0 + dw, dy0 + 34);
  ctx.lineTo(dx0 + dw, gy + 4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#0D1620';
  ctx.lineWidth = 4;
  ctx.stroke();
  // 门内光晕
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const dg = ctx.createRadialGradient(gx, gy - 44, 6, gx, gy - 44, 150);
  dg.addColorStop(0, `rgba(255,222,150,${0.42 + Math.sin(t * 1.7) * 0.06})`);
  dg.addColorStop(1, 'rgba(255,222,150,0)');
  ctx.fillStyle = dg;
  ctx.beginPath();
  ctx.arc(gx, gy - 44, 150, 0, TAU);
  ctx.fill();
  ctx.restore();
  // 匾额
  ctx.fillStyle = '#1A1410';
  rr(ctx, gx - 78, gy - dh - 40, 156, 30, 6);
  ctx.fill();
  ctx.strokeStyle = '#D8B25A';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `800 15px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '斜月三星洞' : 'CAVE OF THE SLANTING MOON', gx, gy - dh - 24, 146);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  // 石阶
  ctx.fillStyle = '#39485A';
  for (let i = 0; i < 4; i++) {
    rr(ctx, gx - 54 + i * 8, gy - 6 + i * 10, 108 - i * 16, 9, 3);
    ctx.fill();
  }
  // 松树
  for (const [tx, ts] of [[gx - 200, 0.9], [gx + 210, 1.05], [gx - 130, 0.7]]) {
    ctx.fillStyle = '#2A2018';
    ctx.fillRect(tx - 4, gy - 78 * ts, 8, 78 * ts);
    ctx.fillStyle = '#2E5A46';
    for (const [ox, oy, r] of [[0, -92, 30], [-24, -70, 22], [24, -68, 22], [0, -112, 20]]) {
      ctx.beginPath();
      ctx.arc(tx + ox * ts, gy + oy * ts, r * ts, 0, TAU);
      ctx.fill();
    }
  }

  // 樵夫（左）指路
  ctx.save();
  ctx.translate(240, 400);
  ctx.scale(1.35, 1.35);
  // 斗笠
  ctx.fillStyle = '#B98A4A';
  ctx.beginPath();
  ctx.moveTo(-22, -74);
  ctx.lineTo(0, -96);
  ctx.lineTo(22, -74);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  // 脸
  oCircle(ctx, 0, -66, 11, '#F0CFA6', INK, 1.6);
  // 身体
  oRR(ctx, -13, -56, 26, 34, 8, '#6A7C8E', INK, 1.6);
  // 腿
  oRR(ctx, -9, -24, 7, 24, 3, '#4E5D6E', INK, 1.3);
  oRR(ctx, 2, -24, 7, 24, 3, '#4E5D6E', INK, 1.3);
  // 指路的手
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(8, -46);
  ctx.lineTo(34, -58 + Math.sin(t * 3) * 2);
  ctx.stroke();
  // 斧头
  ctx.strokeStyle = '#7A5A30';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-16, -10);
  ctx.lineTo(-26, -62);
  ctx.stroke();
  ctx.fillStyle = '#C8D2DA';
  ctx.beginPath();
  ctx.moveTo(-26, -62);
  ctx.lineTo(-44, -58);
  ctx.lineTo(-40, -42);
  ctx.lineTo(-24, -46);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 菩提祖师（右，白须、拂尘）
  ctx.save();
  ctx.translate(838, 402);
  ctx.scale(1.5, 1.5);
  const sageBob = Math.sin(t * 1.6) * 1.2;
  ctx.translate(0, sageBob);
  // 道袍
  ctx.beginPath();
  ctx.moveTo(-18, 0);
  ctx.quadraticCurveTo(-22, -58, -8, -70);
  ctx.lineTo(8, -70);
  ctx.quadraticCurveTo(22, -58, 18, 0);
  ctx.closePath();
  ctx.fillStyle = '#E8E4D8';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // 头
  oCircle(ctx, 0, -80, 11, '#F2D7B4', INK, 1.5);
  // 白须
  ctx.fillStyle = '#F4F7FA';
  ctx.beginPath();
  ctx.moveTo(-8, -74);
  ctx.quadraticCurveTo(0, -24, 8, -74);
  ctx.quadraticCurveTo(0, -70, -8, -74);
  ctx.closePath();
  ctx.fill();
  // 长眉
  ctx.strokeStyle = '#F4F7FA';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-7, -84); ctx.quadraticCurveTo(-13, -78, -11, -70);
  ctx.moveTo(7, -84); ctx.quadraticCurveTo(13, -78, 11, -70);
  ctx.stroke();
  // 眼睛（慈和）
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-5, -81); ctx.quadraticCurveTo(-3, -83, -1, -81);
  ctx.moveTo(1, -81); ctx.quadraticCurveTo(3, -83, 5, -81);
  ctx.stroke();
  // 拂尘
  ctx.strokeStyle = '#8A6A3A';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(16, -58);
  ctx.lineTo(24, -18);
  ctx.stroke();
  ctx.strokeStyle = '#EDF2F6';
  ctx.lineWidth = 1.6;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(24, -18);
    ctx.quadraticCurveTo(28 + i * 4, -4, 26 + i * 5 + Math.sin(t * 2 + i) * 2, 8);
    ctx.stroke();
  }
  ctx.restore();

  // 跪拜的孙悟空（小猴）
  ctx.save();
  ctx.translate(700, 402);
  ctx.scale(1.8, 1.8);
  const bow = 0.25 + Math.sin(t * 1.4) * 0.05;
  ctx.rotate(bow);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1.05, form: { armor: false, staff: false, cloud: false } }), t);
  ctx.restore();

  // 洞口的香炉青烟
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.25 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(220,232,240,${0.25 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(gx - 66, gy - 4);
    ctx.bezierCurveTo(gx - 78, gy - 40 - ph * 60, gx - 54, gy - 70 - ph * 70, gx - 70 + Math.sin(t + i) * 10, gy - 110 - ph * 80);
    ctx.stroke();
  }
}

function sceneSea(ctx, t, prog) {
  const SURF = 212;        // 海面

  /* ---- 天（上午，刚学成归来） ---- */
  const sky = ctx.createLinearGradient(0, 0, 0, SURF + 10);
  sky.addColorStop(0, '#3E86C8');
  sky.addColorStop(0.55, '#8CBBE0');
  sky.addColorStop(1, '#DCE9E8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, SURF + 12);
  // 云 + 日
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.globalAlpha = 0.8;
    drawCloud(ctx, ((i * 236 + t * 8) % (W + 300)) - 140, 46 + (i % 3) * 32, 0.9 + (i % 2) * 0.3, 0.7);
    ctx.restore();
  }
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sg = ctx.createRadialGradient(880, 54, 4, 880, 54, 120);
  sg.addColorStop(0, 'rgba(255,250,220,0.7)');
  sg.addColorStop(0.3, 'rgba(255,238,160,0.22)');
  sg.addColorStop(1, 'rgba(255,230,150,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.arc(880, 54, 120, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.arc(880, 54, 22, 0, TAU);
  ctx.fillStyle = '#FFF6D2'; ctx.fill();

  /* ---- 花果山崖岸（左）＋ 老猴指点 ---- */
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-20, SURF + 6);
  ctx.lineTo(-20, 96);
  ctx.quadraticCurveTo(70, 86, 118, 132);
  ctx.quadraticCurveTo(158, 168, 200, SURF + 6);
  ctx.closePath();
  const cg = ctx.createLinearGradient(0, 90, 60, SURF);
  cg.addColorStop(0, '#8FA878');
  cg.addColorStop(0.4, '#6E8A5C');
  cg.addColorStop(1, '#4A5E44');
  ctx.fillStyle = cg; ctx.fill();
  ctx.strokeStyle = 'rgba(28,40,28,0.6)'; ctx.lineWidth = 2; ctx.stroke();
  // 崖顶草地 + 松
  ctx.fillStyle = '#5E9A5C';
  ctx.beginPath();
  ctx.moveTo(-20, 96); ctx.quadraticCurveTo(70, 86, 118, 132);
  ctx.quadraticCurveTo(60, 112, -20, 112); ctx.closePath(); ctx.fill();
  // 老猴（拄杖向东指）
  ctx.save();
  ctx.translate(84, 168);
  ctx.scale(2.0, 2.0);
  drawElderArt(ctx, 0, 0, t, 0.4);
  ctx.restore();
  // 手势/指向线（指向海里的龙宫）
  ctx.save();
  ctx.strokeStyle = 'rgba(255,244,206,0.75)';
  ctx.lineWidth = 2.4;
  ctx.setLineDash([8, 10]);
  ctx.beginPath();
  ctx.moveTo(160, 118);
  ctx.quadraticCurveTo(420, 150, 690, 320);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  ctx.restore();

  /* ---- 海面 ---- */
  ctx.beginPath();
  ctx.moveTo(-10, SURF + 8);
  for (let x = -10; x <= W + 10; x += 18) {
    ctx.lineTo(x, SURF + Math.sin((x + t * 40) * 0.02) * 5);
  }
  ctx.lineTo(W + 10, H); ctx.lineTo(-10, H); ctx.closePath();
  const sea = ctx.createLinearGradient(0, SURF, 0, H);
  sea.addColorStop(0, '#3BB0C8');
  sea.addColorStop(0.24, '#1E7FA4');
  sea.addColorStop(0.6, '#10506E');
  sea.addColorStop(1, '#072B42');
  ctx.fillStyle = sea; ctx.fill();
  // 海面高光带
  ctx.fillStyle = 'rgba(226,250,255,0.55)';
  ctx.fillRect(0, SURF - 2, W, 4);

  /* ---- 水下水光柱 ---- */
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 6; i++) {
    const bx = 300 + i * 130 + Math.sin(t * 0.3 + i) * 22;
    const lg = ctx.createLinearGradient(bx, SURF, bx + 110, H);
    lg.addColorStop(0, 'rgba(180,238,255,0.20)');
    lg.addColorStop(1, 'rgba(180,238,255,0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(bx, SURF); ctx.lineTo(bx + 60, SURF);
    ctx.lineTo(bx + 150, H); ctx.lineTo(bx - 40, H);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  /* ---- 猴王：筋斗云一头扎进海面 ---- */
  const cxm = 628 + Math.sin(t * 0.7) * 10;
  const cym = 182 + Math.sin(t * 2.1) * 6;
  ctx.save();
  // 速度线
  ctx.strokeStyle = 'rgba(255,255,255,0.6)';
  ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const ph = (t * 1.4 + i * 0.2) % 1;
    ctx.globalAlpha = 1 - ph;
    ctx.beginPath();
    ctx.moveTo(cxm - 96 - ph * 72, cym - 18 + i * 11);
    ctx.lineTo(cxm - 44 - ph * 72, cym - 18 + i * 11);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.restore();
  // 俯冲尾迹（左上 → 猴王 → 海面）
  ctx.save();
  ctx.globalAlpha = 0.5;
  const tr2 = ctx.createLinearGradient(cxm - 220, cym - 100, cxm + 30, cym + 26);
  tr2.addColorStop(0, 'rgba(255,246,214,0)');
  tr2.addColorStop(1, 'rgba(255,246,214,0.85)');
  ctx.strokeStyle = tr2; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cxm - 210, cym - 96);
  ctx.quadraticCurveTo(cxm - 90, cym - 40, cxm + 16, cym + 18);
  ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.translate(cxm, cym);
  ctx.scale(2.35, 2.35);
  ctx.save();
  ctx.translate(-14, -10);
  ctx.globalAlpha = 0.75;
  drawKinDouYun(ctx, 0, 8, 0.62, t, 1);
  ctx.globalAlpha = 1;
  ctx.restore();
  ctx.rotate(1.12);                                 // 斜向俯冲入海（头下脚上）
  drawMonkeyBody(ctx, pose({ animT: t, onGround: false, vy: 60, forceAng: -0.4, form: { armor: false, staff: false, cloud: true } }), t);
  ctx.restore();
  // 入水点：水柱 + 飞溅
  ctx.save();
  ctx.globalAlpha = 0.85;
  for (let i = 0; i < 7; i++) {
    const ph = (t * 1.1 + i * 0.14) % 1;
    const px3 = 628 + (i - 3) * 18;
    ctx.strokeStyle = `rgba(228,250,255,${(0.8 * (1 - ph)).toFixed(3)})`;
    ctx.lineWidth = 4 - ph * 2;
    ctx.beginPath();
    ctx.moveTo(px3, SURF + 4);
    ctx.quadraticCurveTo(px3 + (i - 3) * 6, SURF - 24 - ph * 26, px3 + (i - 3) * 14, SURF - 6 - ph * 30);
    ctx.stroke();
  }
  ctx.restore();
  // 入水处的水花/泡沫环
  for (let i = 0; i < 10; i++) {
    const ph = (t * 0.9 + i * 0.1) % 1;
    const rx = 628 + Math.sin(i * 1.9) * 50;
    ctx.globalAlpha = (1 - ph) * 0.8;
    ctx.strokeStyle = '#E4FAFF';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(rx, SURF + 6 + ph * 34, 18 + ph * 44, 6 + ph * 16, 0, 0, TAU);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // 气泡从入水点往下走
  for (let i = 0; i < 12; i++) {
    const ph = (t * 0.35 + i * 0.083) % 1;
    const bx = 624 + Math.sin(i * 2.3) * 34 + Math.sin(t * 1.6 + i) * 8;
    const by = SURF + 20 + ph * 200;
    ctx.globalAlpha = (1 - ph) * 0.8;
    ctx.strokeStyle = 'rgba(226,250,255,0.9)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(bx, by, 3 + (i % 4) * 1.6, 0, TAU); ctx.stroke();
  }
  ctx.globalAlpha = 1;

  /* ---- 远处水晶宫（右下，透亮 + 珠光） ---- */
  const px = 834, py = 424;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const pg = ctx.createRadialGradient(px, py, 6, px, py, 190);
  pg.addColorStop(0, `rgba(150,236,255,${(0.34 + Math.sin(t * 1.2) * 0.06).toFixed(3)})`);
  pg.addColorStop(1, 'rgba(120,220,255,0)');
  ctx.fillStyle = pg;
  ctx.beginPath(); ctx.arc(px, py, 190, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(px, py);
  ctx.scale(2.2, 2.2);
  // 宫体（三层透明水晶）
  const build = (w, h, y, alpha) => {
    const bg = ctx.createLinearGradient(0, y - h, 0, y);
    bg.addColorStop(0, `rgba(186,240,255,${alpha})`);
    bg.addColorStop(1, `rgba(84,178,226,${alpha * 0.8})`);
    ctx.fillStyle = bg;
    ctx.fillRect(-w / 2, y - h, w, h);
    ctx.strokeStyle = 'rgba(236,252,255,0.75)'; ctx.lineWidth = 1.6;
    ctx.strokeRect(-w / 2, y - h, w, h);
    // 立柱
    for (let i = 1; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-w / 2 + (w / 4) * i, y - h);
      ctx.lineTo(-w / 2 + (w / 4) * i, y);
      ctx.stroke();
    }
  };
  build(112, 40, 0, 0.5);
  build(84, 34, -40, 0.62);
  // 屋顶（重檐翘角）
  for (const [w2, y2] of [[124, 0], [92, -40]]) {
    ctx.beginPath();
    ctx.moveTo(-w2 / 2 - 10, y2 - 0);
    ctx.quadraticCurveTo(-w2 / 2 + 4, y2 - 14, -w2 / 2 + 14, y2 - 20);
    ctx.lineTo(w2 / 2 - 14, y2 - 20);
    ctx.quadraticCurveTo(w2 / 2 - 4, y2 - 14, w2 / 2 + 10, y2);
    ctx.closePath();
    ctx.fillStyle = 'rgba(120,206,236,0.85)'; ctx.fill();
    ctx.strokeStyle = 'rgba(240,252,255,0.8)'; ctx.lineWidth = 1.4; ctx.stroke();
  }
  // 宫门（发光）
  ctx.beginPath();
  ctx.moveTo(-17, 0); ctx.lineTo(-17, -22);
  ctx.quadraticCurveTo(0, -36, 17, -22);
  ctx.lineTo(17, 0); ctx.closePath();
  ctx.fillStyle = 'rgba(255,244,196,0.9)'; ctx.fill();
  // 匾额「水晶宫」
  ctx.fillStyle = 'rgba(14,52,74,0.9)';
  ctx.fillRect(-28, -58, 56, 14);
  ctx.strokeStyle = 'rgba(255,232,150,0.85)'; ctx.lineWidth = 1.2;
  ctx.strokeRect(-28, -58, 56, 14);
  ctx.save();
  ctx.font = `700 9px ${FONT}`;
  ctx.fillStyle = '#FFE6A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '水晶宫' : 'CRYSTAL PALACE', 0, -50);
  ctx.restore();
  // 宫顶明珠
  const gl = 0.6 + 0.4 * Math.abs(Math.sin(t * 1.6));
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const gg = ctx.createRadialGradient(0, -76, 2, 0, -76, 46);
  gg.addColorStop(0, `rgba(255,246,210,${(gl * 0.8).toFixed(3)})`);
  gg.addColorStop(1, 'rgba(255,240,190,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(0, -76, 46, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.arc(0, -76, 7, 0, TAU);
  ctx.fillStyle = '#FFF4CE'; ctx.fill();
  // 宫前龙王（小剪影，坐等）
  ctx.save();
  ctx.globalAlpha = 0.9;
  ctx.translate(-76, 8);
  ctx.scale(0.66, 0.66);
  drawDragonKingArt(ctx, 0, 0, t, 0.3);
  ctx.restore();
  ctx.restore();

  /* ---- 鱼群 / 水母 / 珊瑚 / 海草 ---- */
  ctx.save();
  ctx.save();
  for (let i = 0; i < 36; i++) {
    const k = i / 35;
    const fx = 180 + k * 520 + Math.sin(t * 0.1 + k * 6) * 20;
    const fy = 322 - Math.sin(k * Math.PI) * 54 + (i % 3 - 1) * 12 + Math.sin(t * 1.4 + i) * 4;
    const sc = 0.6 + (i % 3) * 0.18;
    ctx.save();
    ctx.translate(fx, fy);
    ctx.scale(sc, sc);
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255,214,150,0.85)' : 'rgba(186,236,255,0.8)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 11, 5.4, 0, 0, TAU);
    ctx.moveTo(9, 0); ctx.lineTo(19, -5); ctx.lineTo(19, 5);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  // 水母
  for (const [jx, jy, jph] of [[640, 250, 0.2], [700, 300, 1.5], [372, 300, 2.4]]) {
    const bob = Math.sin(t * 1.2 + jph) * 8;
    ctx.save();
    ctx.globalAlpha = 0.62;
    ctx.translate(jx, jy + bob);
    ctx.beginPath();
    ctx.arc(0, 0, 14, Math.PI, TAU);
    ctx.closePath();
    ctx.fillStyle = 'rgba(214,206,255,0.8)'; ctx.fill();
    ctx.strokeStyle = 'rgba(238,236,255,0.85)'; ctx.lineWidth = 1.4;
    for (let k = -2; k <= 2; k++) {
      ctx.beginPath();
      ctx.moveTo(k * 5, 0);
      ctx.quadraticCurveTo(k * 5 + Math.sin(t * 2 + k) * 5, 14, k * 5 + Math.sin(t * 2 + k) * 2, 26);
      ctx.stroke();
    }
    ctx.restore();
  }
  // 珊瑚 + 海草（底部）
  for (let i = 0; i < 9; i++) {
    const gx = 60 + i * 118;
    const gh = 46 + ((i * 31) % 44);
    ctx.save();
    ctx.translate(gx, 430);
    ctx.strokeStyle = i % 2 ? 'rgba(96,190,150,0.85)' : 'rgba(70,158,132,0.85)';
    ctx.lineWidth = 6 - (i % 3);
    ctx.lineCap = 'round';
    for (let k = 0; k < 3; k++) {
      const bend = Math.sin(t * 1.5 + i + k) * 12;
      ctx.beginPath();
      ctx.moveTo(k * 8 - 8, 0);
      ctx.quadraticCurveTo(k * 8 - 8 + bend, -gh * 0.6, k * 8 - 8 + bend * 1.5, -gh - k * 8);
      ctx.stroke();
    }
    ctx.restore();
  }
  for (const [cx2, col] of [[170, 'rgba(255,150,160,0.8)'], [520, 'rgba(255,196,120,0.8)'], [980, 'rgba(206,160,255,0.8)']]) {
    ctx.save();
    ctx.translate(cx2, 418);
    ctx.fillStyle = col;
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      ctx.ellipse(-16 + k * 8, -k * 4, 5, 15, (k - 2) * 0.3, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();

  /* ---- 小气泡（全屏微光） ---- */
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.14 + i * 0.05) % 1;
    const bx = (i * 137.5) % W;
    const by = H - 40 - ph * 260;
    ctx.fillStyle = `rgba(214,246,255,${(0.25 * (1 - ph)).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(bx + Math.sin(t * 1.6 + i) * 6, by, 2 + (i % 3), 0, TAU); ctx.fill();
  }
}

/* ============================================================
   第三回场景 1 —— 定海神针 → 如意金箍棒（海藏深处）
   ============================================================ */
function sceneStaff(ctx, t, prog) {
  const k = clamp(prog, 0, 1);
  const GY = 392;                     // 海藏地面

  /* ---- 海水 ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0E4E64');
  g.addColorStop(0.4, '#083244');
  g.addColorStop(1, '#03151F');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  /* ---- 上方水光柱 ---- */
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 7; i++) {
    const bx = 90 + i * 140 + Math.sin(t * 0.3 + i) * 24;
    const lg = ctx.createLinearGradient(bx, 0, bx + 110, H);
    lg.addColorStop(0, 'rgba(140,228,255,0.16)');
    lg.addColorStop(1, 'rgba(140,228,255,0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(bx, 0); ctx.lineTo(bx + 50, 0);
    ctx.lineTo(bx + 170, H); ctx.lineTo(bx - 30, H);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  /* ---- 宝库：远处岩柱 + 珊瑚 + 宝藏堆 ---- */
  for (const [cx, cw, ch] of [[36, 96, 250], [930, 110, 280], [200, 54, 170]]) {
    const cg = ctx.createLinearGradient(cx - cw, 0, cx + cw, 0);
    cg.addColorStop(0, 'rgba(6,32,44,0.95)');
    cg.addColorStop(0.5, 'rgba(22,74,94,0.95)');
    cg.addColorStop(1, 'rgba(4,26,36,0.95)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.moveTo(cx - cw, GY + 40);
    ctx.quadraticCurveTo(cx - cw * 0.6, GY - ch * 0.6, cx, GY - ch);
    ctx.quadraticCurveTo(cx + cw * 0.6, GY - ch * 0.6, cx + cw, GY + 40);
    ctx.closePath(); ctx.fill();
    // 柱身水纹
    ctx.strokeStyle = 'rgba(120,206,236,0.14)'; ctx.lineWidth = 2;
    for (let j = 0; j < 4; j++) {
      ctx.beginPath();
      ctx.moveTo(cx - cw * 0.5, GY - ch * 0.2 - j * ch * 0.16);
      ctx.quadraticCurveTo(cx, GY - ch * 0.26 - j * ch * 0.16, cx + cw * 0.5, GY - ch * 0.2 - j * ch * 0.16);
      ctx.stroke();
    }
  }
  // 海藏地面（石台 + 海床）
  ctx.beginPath();
  ctx.moveTo(-10, GY);
  ctx.quadraticCurveTo(260, GY - 16, 520, GY + 2);
  ctx.quadraticCurveTo(800, GY + 18, W + 10, GY - 6);
  ctx.lineTo(W + 10, H); ctx.lineTo(-10, H); ctx.closePath();
  const flg = ctx.createLinearGradient(0, GY, 0, H);
  flg.addColorStop(0, '#1E5C70');
  flg.addColorStop(0.4, '#0E3546');
  flg.addColorStop(1, '#04161F');
  ctx.fillStyle = flg; ctx.fill();
  ctx.strokeStyle = 'rgba(140,216,240,0.22)'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-10, GY);
  ctx.quadraticCurveTo(260, GY - 16, 520, GY + 2);
  ctx.quadraticCurveTo(800, GY + 18, W + 10, GY - 6);
  ctx.stroke();
  // 宝箱 + 珠宝堆（右侧）
  ctx.save();
  ctx.translate(898, GY + 6);
  ctx.fillStyle = '#6E4A20';
  ctx.fillRect(-34, -30, 68, 30);
  ctx.fillStyle = '#8A6028';
  ctx.beginPath();
  ctx.moveTo(-34, -30); ctx.quadraticCurveTo(0, -58, 34, -30); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#D8B24C'; ctx.lineWidth = 3;
  ctx.strokeRect(-34, -30, 68, 30);
  ctx.beginPath(); ctx.moveTo(-34, -30); ctx.quadraticCurveTo(0, -58, 34, -30); ctx.stroke();
  ctx.fillStyle = '#FFD870';
  ctx.beginPath(); ctx.arc(0, -34, 6, 0, TAU); ctx.fill();
  // 宝珠堆
  for (let i = 0; i < 6; i++) {
    const px2 = 56 + (i % 3) * 15 + (i > 2 ? 8 : 0);
    const py2 = 6 - Math.floor(i / 3) * 12;
    ctx.beginPath(); ctx.arc(px2, py2, 8, 0, TAU);
    ctx.fillStyle = i % 2 ? 'rgba(255,232,150,0.9)' : 'rgba(196,246,255,0.9)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 1.2; ctx.stroke();
  }
  ctx.restore();
  // 珊瑚（左）
  for (const [cx2, col] of [[118, 'rgba(255,146,158,0.85)'], [78, 'rgba(206,160,255,0.8)']]) {
    ctx.save();
    ctx.translate(cx2, GY + 4);
    ctx.fillStyle = col;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.ellipse((i - 2) * 9, -Math.abs(i - 2) * 6 - 12, 5, 16, (i - 2) * 0.26, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }
  // 海草摆动
  ctx.strokeStyle = 'rgba(96,200,158,0.7)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const gx of [40, 66, 970, 1000]) {
    const bend = Math.sin(t * 1.4 + gx) * 12;
    ctx.beginPath();
    ctx.moveTo(gx, GY + 8);
    ctx.quadraticCurveTo(gx + bend, GY - 40, gx + bend * 1.4, GY - 82);
    ctx.stroke();
  }

  /* ---- 定海神针（巨大铁柱 → 缩成金箍棒） ---- */
  const px = 512;
  const bigW = 186 - 162 * k;            // 斗来粗 → 碗口粗
  const bigH = 400 - 300 * k;            // 二丈余长 → 短短一棒
  const bigAlpha = Math.max(0, 1 - k * 0.25);
  ctx.save();
  ctx.globalAlpha = bigAlpha;
  // 柱身（乌铁 + 水纹高光）
  const ironG = ctx.createLinearGradient(px - bigW / 2, 0, px + bigW / 2, 0);
  ironG.addColorStop(0, '#14202A');
  ironG.addColorStop(0.28, '#3E5C6E');
  ironG.addColorStop(0.5, '#7E9BAC');
  ironG.addColorStop(0.72, '#2C4254');
  ironG.addColorStop(1, '#0C161E');
  ctx.fillStyle = ironG;
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(px - bigW / 2, GY - bigH, bigW, bigH, 10)
    : ctx.rect(px - bigW / 2, GY - bigH, bigW, bigH);
  ctx.fill();
  ctx.strokeStyle = 'rgba(190,230,246,0.55)'; ctx.lineWidth = 2.5; ctx.stroke();
  // 水锈/珠光斑
  for (let i = 0; i < 8; i++) {
    const ry2 = GY - bigH + 26 + i * (bigH - 52) / 7;
    ctx.fillStyle = `rgba(150,224,245,${0.10 + (i % 3) * 0.05})`;
    ctx.beginPath();
    ctx.ellipse(px - bigW * 0.18 + (i % 2) * bigW * 0.3, ry2, bigW * 0.12, 9, 0, 0, TAU);
    ctx.fill();
  }
  // 两端金箍
  for (const gy2 of [GY - bigH, GY - 26]) {
    const hh = Math.max(14, 26 - k * 12);
    const gg = ctx.createLinearGradient(px - bigW / 2, 0, px + bigW / 2, 0);
    gg.addColorStop(0, '#8A6416');
    gg.addColorStop(0.4, '#FFD970');
    gg.addColorStop(0.7, '#FFEFA8');
    gg.addColorStop(1, '#8A6416');
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(px - bigW / 2 - 4, gy2, bigW + 8, hh, 6)
      : ctx.rect(px - bigW / 2 - 4, gy2, bigW + 8, hh);
    ctx.fill();
    ctx.strokeStyle = 'rgba(70,44,8,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  }
  // 柱上刻字（缩小时显形）
  if (k > 0.6) {
    ctx.save();
    ctx.globalAlpha = (k - 0.6) / 0.4 * 0.95;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFE7A6';
    if (getLang() === 'zh') {
      ctx.font = `700 ${Math.max(8, bigW * 0.2)}px ${FONT}`;
      for (let i = 0; i < 4; i++) ctx.fillText('如意金箍棒'[i], px, GY - bigH + 40 + i * (bigW * 0.24));
      ctx.font = `600 ${Math.max(6, bigW * 0.13)}px ${FONT}`;
      ctx.fillText('重一万三千五百斤', px, GY - bigH + 44 + 4 * bigW * 0.24);
    } else {
      ctx.font = `700 ${Math.max(8, bigW * 0.16)}px ${FONT}`;
      ctx.fillText('RUYI JINGU BANG', px, GY - bigH * 0.5);
      ctx.fillText('13500 JIN', px, GY - bigH * 0.5 + bigW * 0.3);
    }
    ctx.restore();
  }
  ctx.restore();
  // 缩放过程中的光爆
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const burst = Math.sin(Math.PI * clamp(k, 0, 1));
  const fg = ctx.createRadialGradient(px, GY - 190, 10, px, GY - 190, 260);
  fg.addColorStop(0, `rgba(255,236,170,${(0.34 * burst + 0.06).toFixed(3)})`);
  fg.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = fg;
  ctx.beginPath(); ctx.arc(px, GY - 190, 260, 0, TAU); ctx.fill();
  // 竖光柱（神针位置）
  const lg2 = ctx.createLinearGradient(px, 0, px, GY);
  lg2.addColorStop(0, 'rgba(255,246,200,0)');
  lg2.addColorStop(0.5, `rgba(255,240,170,${(0.16 + 0.1 * burst).toFixed(3)})`);
  lg2.addColorStop(1, 'rgba(255,240,170,0)');
  ctx.fillStyle = lg2;
  ctx.fillRect(px - 26, 0, 52, GY);
  ctx.restore();

  /* ---- 龙王（左，拱手引路） ---- */
  ctx.save();
  ctx.globalAlpha = 0.24; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(228, GY + 14, 46, 11, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(228, GY + 8);
  ctx.scale(1.5, 1.5);
  drawDragonKingArt(ctx, 0, 0, t, 0.3);
  ctx.restore();

  /* ---- 悟空（右，捧着缩小的金箍棒） ---- */
  ctx.save();
  ctx.globalAlpha = 0.24; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(742, GY + 14, 46, 11, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(742, GY - 2);
  // 缩小后的棒（在悟空手上，随 k 渐显）
  const show = clamp((k - 0.55) / 0.45, 0, 1);
  if (show > 0.02) {
    ctx.save();
    ctx.globalAlpha = show;
    ctx.translate(-64, -104);
    ctx.rotate(-0.24 + Math.sin(t * 1.6) * 0.05);
    // 棒身：乌铁中段 + 金箍两头
    const bg2 = ctx.createLinearGradient(0, -9, 0, 9);
    bg2.addColorStop(0, '#141C22');
    bg2.addColorStop(0.4, '#4E6C7C');
    bg2.addColorStop(0.58, '#16202A');
    bg2.addColorStop(1, '#0A1218');
    ctx.fillStyle = bg2;
    ctx.fillRect(-78, -8, 156, 16);
    ctx.strokeStyle = 'rgba(200,236,250,0.5)'; ctx.lineWidth = 1.4;
    ctx.strokeRect(-78, -8, 156, 16);
    for (const bx of [-84, 68]) {
      const gg2 = ctx.createLinearGradient(0, -12, 0, 12);
      gg2.addColorStop(0, '#A87A1C');
      gg2.addColorStop(0.42, '#FFDE7C');
      gg2.addColorStop(1, '#9A6E18');
      ctx.fillStyle = gg2;
      ctx.fillRect(bx, -11, 16, 22);
      ctx.strokeStyle = 'rgba(70,44,8,0.8)'; ctx.lineWidth = 1.6;
      ctx.strokeRect(bx, -11, 16, 22);
    }
    // 棒上金光
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const bgl = ctx.createLinearGradient(-84, 0, 84, 0);
    bgl.addColorStop(0, `rgba(255,236,170,${(0.26 + Math.sin(t * 2.4) * 0.1).toFixed(3)})`);
    bgl.addColorStop(0.5, 'rgba(255,246,206,0.06)');
    bgl.addColorStop(1, `rgba(255,236,170,${(0.26 + Math.sin(t * 2.4) * 0.1).toFixed(3)})`);
    ctx.fillStyle = bgl;
    ctx.fillRect(-86, -14, 172, 28);
    ctx.restore();
    ctx.restore();
  }
  ctx.save();
  ctx.scale(2.1, 2.1);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, forceAng: -1.05, form: { armor: false, staff: false, cloud: false } }), t);
  ctx.restore();
  ctx.restore();

  // 悟空的话泡：「忒粗忒长了些」
  if (k < 0.78) {
    ctx.save();
    const ba = clamp(1 - k / 0.78, 0, 1) * 0.95;
    ctx.globalAlpha = ba;
    ctx.translate(778, GY - 186 + Math.sin(t * 1.7) * 4);
    ctx.beginPath(); ctx.ellipse(0, 0, 96, 30, 0, 0, TAU);
    ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
    ctx.strokeStyle = 'rgba(80,54,28,0.6)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-18, 26); ctx.lineTo(-6, 44); ctx.lineTo(8, 24); ctx.closePath();
    ctx.fillStyle = 'rgba(255,252,238,0.94)'; ctx.fill();
    ctx.fillStyle = '#5A3A1A';
    ctx.font = `700 17px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(getLang() === 'zh' ? '忒粗忒长了些！' : 'Too thick, too long!', 0, 1);
    ctx.restore();
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  }

  /* ---- 气泡 + 星点 ---- */
  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.18 + i * 0.042) % 1;
    const bx = (i * 131.7) % W;
    const by = H - 30 - ph * 330;
    ctx.fillStyle = `rgba(206,242,255,${(0.28 * (1 - ph)).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(bx + Math.sin(t * 1.5 + i) * 7, by, 2 + (i % 3), 0, TAU); ctx.fill();
  }
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.4 + i * 0.07) % 1;
    ctx.globalAlpha = (1 - ph) * 0.8;
    sparkle(ctx, 300 + (i * 67) % 460, GY - 20 - ph * 240, 3.6 - ph * 2, '#FFF2C0');
  }
  ctx.globalAlpha = 1;
}

/* ============================================================
   第三回场景 2 —— 一身披挂（四海龙王献甲，悟空披挂停当）
   ============================================================ */
function sceneArmor(ctx, t, prog) {
  const GY = 398;                    // 殿内地面

  /* ---- 水晶殿：青碧渐变 + 顶光 ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0A4456');
  g.addColorStop(0.42, '#12606E');
  g.addColorStop(0.8, '#0A3A48');
  g.addColorStop(1, '#052229');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  /* ---- 殿顶垂帘 + 匾额 ---- */
  ctx.save();
  for (let i = 0; i < 26; i++) {
    const bx = i * 42 + 10;
    const len = 26 + ((i * 17) % 22);
    const sway = Math.sin(t * 0.9 + i * 0.7) * 4;
    ctx.strokeStyle = 'rgba(196,240,250,0.22)'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(bx, 0);
    ctx.quadraticCurveTo(bx + sway, len * 0.6, bx + sway * 1.6, len);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(bx + sway * 1.6, len + 4, 3.4, 0, TAU);
    ctx.fillStyle = 'rgba(246,242,224,0.85)'; ctx.fill();
  }
  ctx.fillStyle = 'rgba(6,30,40,0.9)';
  ctx.fillRect(432, 22, 160, 34);
  ctx.strokeStyle = 'rgba(255,224,150,0.85)'; ctx.lineWidth = 2.4;
  ctx.strokeRect(432, 22, 160, 34);
  ctx.font = `700 22px ${FONT}`;
  ctx.fillStyle = '#FFE3A2';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '水晶宫' : 'CRYSTAL PALACE', 512, 40);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.restore();

  /* ---- 四根水晶龙柱（带金箍 + 柱身水纹） ---- */
  for (const x of [40, 214, 792, 966]) {
    const pg = ctx.createLinearGradient(x, 0, x + 44, 0);
    pg.addColorStop(0, 'rgba(160,214,236,0.14)');
    pg.addColorStop(0.42, 'rgba(232,252,255,0.42)');
    pg.addColorStop(0.7, 'rgba(180,228,242,0.22)');
    pg.addColorStop(1, 'rgba(120,186,204,0.12)');
    ctx.fillStyle = pg;
    ctx.fillRect(x, 40, 44, GY - 40);
    // 柱头柱脚金箍
    ctx.fillStyle = 'rgba(242,193,78,0.72)';
    ctx.fillRect(x - 8, 40, 60, 14);
    ctx.fillRect(x - 8, GY - 16, 60, 16);
    // 盘龙（简化的螺旋线）
    ctx.strokeStyle = 'rgba(255,226,150,0.35)'; ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const yy = 70 + (i / 40) * (GY - 100);
      const xx = x + 22 + Math.sin(i * 0.5 + t * 0.6) * 15;
      if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.stroke();
  }

  /* ---- 殿顶光柱 ---- */
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const tg = ctx.createLinearGradient(0, 0, 0, 300);
  tg.addColorStop(0, 'rgba(255,236,170,0.34)');
  tg.addColorStop(1, 'rgba(255,236,170,0)');
  ctx.fillStyle = tg;
  ctx.fillRect(0, 0, W, 300);
  const beam = ctx.createLinearGradient(620, 0, 700, 300);
  beam.addColorStop(0, 'rgba(255,244,196,0.22)');
  beam.addColorStop(1, 'rgba(255,244,196,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(596, 0); ctx.lineTo(700, 0); ctx.lineTo(772, GY); ctx.lineTo(540, GY);
  ctx.closePath(); ctx.fill();
  ctx.restore();

  /* ---- 地面（水晶地砖 + 反光） ---- */
  const flg = ctx.createLinearGradient(0, GY, 0, H);
  flg.addColorStop(0, '#1C6A7E');
  flg.addColorStop(0.4, '#0E4254');
  flg.addColorStop(1, '#041C24');
  ctx.fillStyle = flg;
  ctx.fillRect(0, GY, W, H - GY);
  ctx.fillStyle = 'rgba(246,204,102,0.5)';
  ctx.fillRect(0, GY - 3, W, 4);
  ctx.strokeStyle = 'rgba(180,236,250,0.2)'; ctx.lineWidth = 1.6;
  for (let i = -6; i <= 6; i++) {
    ctx.beginPath();
    ctx.moveTo(512 + i * 90, GY);
    ctx.lineTo(512 + i * 170, H);
    ctx.stroke();
  }
  for (let r = 0; r < 3; r++) {
    ctx.beginPath();
    ctx.moveTo(0, GY + 16 + r * r * 14 + r * 12);
    ctx.lineTo(W, GY + 16 + r * r * 14 + r * 12);
    ctx.stroke();
  }
  // 悟空脚下的金光倒影
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const refl = ctx.createRadialGradient(700, GY + 12, 6, 700, GY + 12, 210);
  refl.addColorStop(0, 'rgba(255,214,120,0.5)');
  refl.addColorStop(1, 'rgba(255,200,90,0)');
  ctx.fillStyle = refl;
  ctx.beginPath(); ctx.ellipse(700, GY + 16, 210, 52, 0, 0, TAU); ctx.fill();
  ctx.restore();

  /* ---- 四海龙王（左侧四位，色系不同，齐声喝彩） ---- */
  const kings = [0, 1, 2, 3];
  kings.forEach((i, idx) => {
    const kx = idx === 0 ? 142 : 96 + idx * 104;
    const bob = Math.sin(t * 1.5 + idx * 1.1) * 3;
    ctx.save();
    ctx.globalAlpha = 0.24; ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.ellipse(kx, GY + 10, 40, 10, 0, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.translate(kx, GY + 8 + bob);
    const ksc = idx === 0 ? 2.15 : 1.6;
    ctx.scale(ksc, ksc);
    drawDragonKingArt(ctx, 0, 0, t, i * 1.3, absent(i));
    ctx.restore();
  });
  // 龙王们的气泡「好一位美猴王！」
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.34 + i * 0.25) % 1;
    ctx.save();
    ctx.globalAlpha = Math.max(0.28, (1 - ph) * 0.95);
    const bx = 116 + i * 100 + Math.sin(t * 1.2 + i) * 6;
    const by = GY - 168 - (i % 2) * 22 - ph * 14;
    ctx.translate(bx, by);
    ctx.beginPath(); ctx.ellipse(0, 0, 50, 22, 0, 0, TAU);
    ctx.fillStyle = 'rgba(255,252,240,0.95)'; ctx.fill();
    ctx.strokeStyle = 'rgba(70,50,30,0.55)'; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = '#5A3A1A';
    ctx.font = `700 15px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const say = getLang() === 'zh'
      ? ['好威风！', '贺大王！', '美猴王！', '好披挂！'][i % 4]
      : ['Splendid!', 'Hail, King!', 'Handsome!', 'Fine armor!'][i % 4];
    ctx.fillText(say, 0, 1);
    ctx.restore();
  }
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 悟空全身披挂（居中偏右，金甲 + 紫金冠 + 步云履 + 金箍棒） ---- */
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const gl = ctx.createRadialGradient(700, 250, 20, 700, 250, 270);
  gl.addColorStop(0, `rgba(255,226,140,${(0.42 + Math.sin(t * 1.8) * 0.05).toFixed(3)})`);
  gl.addColorStop(0.5, 'rgba(255,190,70,0.14)');
  gl.addColorStop(1, 'rgba(255,180,60,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(420, 30, 560, 540);
  ctx.restore();
  ctx.save();
  ctx.globalAlpha = 0.26; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(700, GY + 12, 76, 16, 0, 0, TAU); ctx.fill();
  ctx.restore();
  // 金箍棒（自绘，斜靠在身旁 → 不挡身）
  ctx.save();
  ctx.translate(700, GY + 2);
  ctx.rotate(-0.34 + Math.sin(t * 1.4) * 0.02);
  ctx.translate(96, -30);
  const rb = ctx.createLinearGradient(0, -9, 0, 9);
  rb.addColorStop(0, '#141C22'); rb.addColorStop(0.4, '#55707E');
  rb.addColorStop(0.6, '#16202A'); rb.addColorStop(1, '#0A1218');
  ctx.fillStyle = rb;
  ctx.fillRect(-126, -9, 252, 18);
  ctx.strokeStyle = 'rgba(210,240,252,0.5)'; ctx.lineWidth = 1.6;
  ctx.strokeRect(-126, -9, 252, 18);
  for (const bx of [-134, 110]) {
    const gg3 = ctx.createLinearGradient(0, -13, 0, 13);
    gg3.addColorStop(0, '#A87A1C'); gg3.addColorStop(0.42, '#FFE388'); gg3.addColorStop(1, '#9A6E18');
    ctx.fillStyle = gg3;
    ctx.fillRect(bx, -12, 24, 24);
    ctx.strokeStyle = 'rgba(70,44,8,0.8)'; ctx.lineWidth = 1.8;
    ctx.strokeRect(bx, -12, 24, 24);
  }
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const rgl = ctx.createLinearGradient(-134, 0, 134, 0);
  rgl.addColorStop(0, `rgba(255,232,150,${(0.3 + Math.sin(t * 2.2) * 0.1).toFixed(3)})`);
  rgl.addColorStop(0.5, 'rgba(255,244,200,0.06)');
  rgl.addColorStop(1, `rgba(255,232,150,${(0.3 + Math.sin(t * 2.2) * 0.1).toFixed(3)})`);
  ctx.fillStyle = rgl;
  ctx.fillRect(-140, -16, 280, 32);
  ctx.restore();
  ctx.restore();
  // 悟空披挂
  ctx.save();
  ctx.translate(700, GY + 2);
  ctx.scale(3.0, 3.0);
  ctx.translate(0, Math.sin(t * 1.4) * 1.1);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1.0, form: { armor: true, staff: false, cloud: true } }), t);
  ctx.restore();

  /* ---- 金甲闪光（一道宽金带自上而下扫过悟空全身） ---- */
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sw = (t * 0.42) % 1;
  const bandY = 96 + sw * 300;
  const sg2 = ctx.createLinearGradient(600, bandY - 60, 800, bandY + 60);
  sg2.addColorStop(0, 'rgba(255,244,190,0)');
  sg2.addColorStop(0.45, 'rgba(255,246,206,0.34)');
  sg2.addColorStop(0.55, 'rgba(255,252,236,0.42)');
  sg2.addColorStop(1, 'rgba(255,244,190,0)');
  ctx.fillStyle = sg2;
  ctx.beginPath();
  ctx.moveTo(520, bandY - 46);
  ctx.lineTo(880, bandY + 18);
  ctx.lineTo(880, bandY + 66);
  ctx.lineTo(520, bandY + 2);
  ctx.closePath(); ctx.fill();
  ctx.restore();

  /* ---- 金屑 + 珠光 + 星芒 ---- */
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 52; i++) {
    const ph = (t * 0.3 + i * 0.077) % 1;
    const px = 470 + ((i * 137) % 470) + Math.sin(t + i) * 18;
    const py = 70 + ph * 420;
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8;
    sparkle(ctx, px, py, 2.8 + (i % 4) * 1.5, i % 3 ? '#FFE28A' : '#FFF3C4');
  }
  ctx.restore();
  // 上升的气泡
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.16 + i * 0.06) % 1;
    const bx = 420 + ((i * 173) % 560);
    const by = H - 20 - ph * 300;
    ctx.fillStyle = `rgba(214,246,255,${(0.24 * (1 - ph)).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(bx + Math.sin(t * 1.4 + i) * 8, by, 2 + (i % 3), 0, TAU); ctx.fill();
  }
}

/* ============================================================
   第三回 · 四海龙王献披挂（三海龙王各献一件宝贝）
   ============================================================ */
function sceneKings(ctx, t, prog) {
  const GY = 402;
  const k = clamp(prog, 0, 1);

  /* ---- 水晶殿背景 ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#083E50');
  g.addColorStop(0.45, '#10586A');
  g.addColorStop(1, '#041E26');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 殿柱
  for (const x of [26, 196, 792, 962]) {
    const pg = ctx.createLinearGradient(x, 0, x + 44, 0);
    pg.addColorStop(0, 'rgba(160,214,236,0.12)');
    pg.addColorStop(0.45, 'rgba(232,252,255,0.4)');
    pg.addColorStop(1, 'rgba(120,186,204,0.12)');
    ctx.fillStyle = pg;
    ctx.fillRect(x, 30, 44, GY - 30);
    ctx.fillStyle = 'rgba(242,193,78,0.7)';
    ctx.fillRect(x - 8, 30, 60, 14);
    ctx.fillRect(x - 8, GY - 16, 60, 16);
  }
  // 匾额
  ctx.fillStyle = 'rgba(6,30,40,0.9)';
  ctx.fillRect(432, 18, 160, 32);
  ctx.strokeStyle = 'rgba(255,224,150,0.85)'; ctx.lineWidth = 2.4;
  ctx.strokeRect(432, 18, 160, 32);
  ctx.font = `700 21px ${FONT}`;
  ctx.fillStyle = '#FFE3A2';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '水晶宫' : 'CRYSTAL PALACE', 512, 35);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  // 顶光
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const tg = ctx.createLinearGradient(0, 0, 0, 300);
  tg.addColorStop(0, 'rgba(255,236,170,0.28)');
  tg.addColorStop(1, 'rgba(255,236,170,0)');
  ctx.fillStyle = tg;
  ctx.fillRect(0, 0, W, 300);
  ctx.restore();
  // 地面
  const flg = ctx.createLinearGradient(0, GY, 0, H);
  flg.addColorStop(0, '#1A6478');
  flg.addColorStop(0.4, '#0C3E50');
  flg.addColorStop(1, '#04191F');
  ctx.fillStyle = flg;
  ctx.fillRect(0, GY, W, H - GY);
  ctx.fillStyle = 'rgba(246,204,102,0.45)';
  ctx.fillRect(0, GY - 3, W, 4);
  // 地毯
  ctx.beginPath();
  ctx.moveTo(300, GY); ctx.lineTo(724, GY); ctx.lineTo(860, H); ctx.lineTo(164, H);
  ctx.closePath();
  ctx.fillStyle = 'rgba(150,36,44,0.5)'; ctx.fill();
  ctx.strokeStyle = 'rgba(250,214,120,0.55)'; ctx.lineWidth = 2; ctx.stroke();

  /* ---- 三件宝贝（悬浮在金云上，各带光晕） ---- */
  const gems = [
    { x: 300, y: 250, kind: 'armor' },   // 锁子黄金甲
    { x: 512, y: 212, kind: 'crown' },   // 凤翅紫金冠
    { x: 724, y: 250, kind: 'boots' },   // 藕丝步云履
  ];
  for (let i = 0; i < gems.length; i++) {
    const gm = gems[i];
    const show = 1;
    const bob = Math.sin(t * 1.6 + i * 1.4) * 6;
    ctx.save();
    ctx.translate(gm.x, gm.y + bob);
    ctx.globalAlpha = show;
    ctx.scale(1, 1);
    // 光晕
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const hg = ctx.createRadialGradient(0, 0, 4, 0, 0, 78);
    hg.addColorStop(0, `rgba(255,236,170,${(0.4 + Math.sin(t * 2 + i) * 0.08).toFixed(3)})`);
    hg.addColorStop(1, 'rgba(255,220,130,0)');
    ctx.fillStyle = hg;
    ctx.beginPath(); ctx.arc(0, 0, 78, 0, TAU); ctx.fill();
    ctx.restore();
    if (gm.kind === 'armor') {
      // 锁子黄金甲：甲身 + 肩吞 + 甲裙 + 护心镜 + 锁子纹
      ctx.beginPath();
      ctx.moveTo(-30, -26); ctx.lineTo(30, -26);
      ctx.lineTo(26, 12); ctx.lineTo(14, 34); ctx.lineTo(-14, 34); ctx.lineTo(-26, 12);
      ctx.closePath();
      const ag = ctx.createLinearGradient(-30, -26, 30, 34);
      ag.addColorStop(0, '#A87A1C'); ag.addColorStop(0.35, '#FFE58C');
      ag.addColorStop(0.62, '#E8B43C'); ag.addColorStop(1, '#8A5E14');
      ctx.fillStyle = ag; ctx.fill();
      ctx.strokeStyle = 'rgba(70,44,8,0.9)'; ctx.lineWidth = 2; ctx.stroke();
      // 肩吞
      for (const sgn of [-1, 1]) {
        ctx.beginPath();
        ctx.ellipse(sgn * 32, -20, 15, 12, sgn * 0.4, 0, TAU);
        ctx.fillStyle = '#E8BC46'; ctx.fill();
        ctx.stroke();
      }
      // 护心镜
      ctx.beginPath(); ctx.arc(0, -2, 11, 0, TAU);
      ctx.fillStyle = '#FFF0B8'; ctx.fill();
      ctx.strokeStyle = 'rgba(90,60,12,0.9)'; ctx.lineWidth = 1.8; ctx.stroke();
      // 锁子纹
      ctx.strokeStyle = 'rgba(110,70,12,0.45)'; ctx.lineWidth = 1.1;
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 6; c++) {
          ctx.beginPath();
          ctx.arc(-25 + c * 10 + (r % 2 ? 4 : 0), -20 + r * 10, 3.4, 0, TAU);
          ctx.stroke();
        }
      }
      // 甲裙金边
      ctx.strokeStyle = '#FFF0B0'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(-14, 34); ctx.lineTo(14, 34); ctx.stroke();
    } else if (gm.kind === 'crown') {
      // 凤翅紫金冠：冠身 + 双凤翅 + 雉翎两根
      ctx.beginPath();
      ctx.moveTo(-24, 0); ctx.quadraticCurveTo(0, -34, 24, 0);
      ctx.quadraticCurveTo(0, 12, -24, 0);
      ctx.closePath();
      const cg2 = ctx.createLinearGradient(-24, -20, 24, 6);
      cg2.addColorStop(0, '#6A3E8E'); cg2.addColorStop(0.45, '#C88BE8');
      cg2.addColorStop(1, '#4A2A66');
      ctx.fillStyle = cg2; ctx.fill();
      ctx.strokeStyle = 'rgba(255,226,150,0.9)'; ctx.lineWidth = 2; ctx.stroke();
      // 双凤翅
      for (const sgn of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(sgn * 22, -4);
        ctx.quadraticCurveTo(sgn * 62, -26, sgn * 70, -2);
        ctx.quadraticCurveTo(sgn * 52, -6, sgn * 26, 8);
        ctx.closePath();
        ctx.fillStyle = '#FFD970'; ctx.fill();
        ctx.strokeStyle = 'rgba(120,80,16,0.85)'; ctx.lineWidth = 1.6; ctx.stroke();
      }
      // 雉翎（两根长翎，摆动）
      for (const sgn of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(sgn * 8, -18);
        const sw = Math.sin(t * 1.8 + sgn) * 12;
        ctx.quadraticCurveTo(sgn * 30 + sw, -66, sgn * 52 + sw * 1.6, -96);
        ctx.strokeStyle = 'rgba(255,214,120,0.95)'; ctx.lineWidth = 3.4; ctx.stroke();
        ctx.beginPath();
        ctx.arc(sgn * 52 + sw * 1.6, -96, 5, 0, TAU);
        ctx.fillStyle = '#FFE9A8'; ctx.fill();
      }
      // 冠前珠
      ctx.beginPath(); ctx.arc(0, -12, 5, 0, TAU);
      ctx.fillStyle = '#FFF2C0'; ctx.fill();
      ctx.strokeStyle = 'rgba(90,60,12,0.85)'; ctx.lineWidth = 1.4; ctx.stroke();
    } else {
      // 藕丝步云履：一双靴 + 云纹靴底
      for (const sgn of [-1, 1]) {
        ctx.save();
        ctx.translate(sgn * 20, 0);
        ctx.scale(sgn, 1);
        ctx.beginPath();
        ctx.moveTo(-12, -14); ctx.lineTo(6, -14);
        ctx.quadraticCurveTo(16, -12, 20, 4);
        ctx.quadraticCurveTo(8, 10, -10, 6);
        ctx.closePath();
        const bg3 = ctx.createLinearGradient(-12, -14, 20, 8);
        bg3.addColorStop(0, '#F4F0E2'); bg3.addColorStop(0.5, '#FFFDF2'); bg3.addColorStop(1, '#C8BEA4');
        ctx.fillStyle = bg3; ctx.fill();
        ctx.strokeStyle = 'rgba(90,74,40,0.85)'; ctx.lineWidth = 1.8; ctx.stroke();
        // 靴口金边
        ctx.strokeStyle = '#F0C250'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(-12, -14); ctx.lineTo(6, -14); ctx.stroke();
        // 云纹靴底
        ctx.strokeStyle = 'rgba(255,236,170,0.95)'; ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(-2, 8, 6, Math.PI, TAU);
        ctx.arc(8, 8, 4, Math.PI, TAU);
        ctx.stroke();
        ctx.restore();
      }
    }
    // 宝贝下方的小云托
    ctx.save();
    ctx.globalAlpha = 0.55 * show;
    ctx.fillStyle = '#FFF4DA';
    for (const [dx, dy, rr2] of [[-18, 44, 12], [0, 40, 16], [20, 46, 11]]) {
      ctx.beginPath(); ctx.arc(dx, dy, rr2, 0, TAU); ctx.fill();
    }
    ctx.restore();
    ctx.restore();
  }

  /* ---- 四海龙王（左：东海；右：南海/西海/北海） ---- */
  const kingPos = [[104, 0], [236, 3], [812, 1], [928, 2]];
  for (const [kx, idx] of kingPos) {
    const bob = Math.sin(t * 1.5 + idx) * 3;
    ctx.save();
    ctx.globalAlpha = 0.24; ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.ellipse(kx, GY + 12, 34, 9, 0, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.translate(kx, GY + 8 + bob);
    ctx.scale(1.34, 1.34);
    drawDragonKingArt(ctx, 0, 0, t, idx * 1.3, absent(idx));
    ctx.restore();
  }

  /* ---- 悟空（中下方，持金箍棒，仰头看宝贝） ---- */
  ctx.save();
  ctx.globalAlpha = 0.24; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(512, GY + 32, 52, 12, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(512, GY + 26);
  ctx.scale(2.2, 2.2);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, forceAng: -1.35, form: { armor: false, staff: true, cloud: false } }), t);
  ctx.restore();
  // 悟空的气泡
  {
    ctx.save();
    ctx.globalAlpha = 0.95;
    ctx.translate(608, GY - 146 + Math.sin(t * 1.7) * 4);
    ctx.beginPath(); ctx.ellipse(0, 0, 62, 24, 0, 0, TAU);
    ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
    ctx.strokeStyle = 'rgba(80,54,28,0.6)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-16, 20); ctx.lineTo(-4, 36); ctx.lineTo(6, 19); ctx.closePath();
    ctx.fillStyle = 'rgba(255,252,238,0.94)'; ctx.fill();
    ctx.fillStyle = '#5A3A1A';
    ctx.font = `700 17px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(getLang() === 'zh' ? '好宝贝！' : 'Treasure!', 0, 1);
    ctx.restore();
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  }

  /* ---- 气泡 + 星芒 ---- */
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.16 + i * 0.055) % 1;
    const bx = (i * 149.3) % W;
    const by = H - 20 - ph * 320;
    ctx.fillStyle = `rgba(214,246,255,${(0.24 * (1 - ph)).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(bx + Math.sin(t * 1.4 + i) * 8, by, 2 + (i % 3), 0, TAU); ctx.fill();
  }
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    ctx.globalAlpha = (1 - ph) * 0.75;
    sparkle(ctx, 260 + (i * 83) % 520, 160 + (i * 47) % 200 - ph * 40, 2.6 + (i % 3), '#FFF2C0');
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

// 龙王立绘的配色表（与 art/people.js 的 DRAGON_PAL 保持一致）
const KING_PALS = [
  { robe: '#2F7F6E', robe2: '#1D5A4E', trim: '#F2C14E', scale: '#57A894', beard: '#E8F6EF', horn: '#E8D7A8' },
  { robe: '#A63A2E', robe2: '#7A241C', trim: '#F2C14E', scale: '#D2685A', beard: '#FFEDE4', horn: '#F0DCC0' },
  { robe: '#D8DEE4', robe2: '#A8B2BC', trim: '#F2C14E', scale: '#F2F6FA', beard: '#FFFFFF', horn: '#EFE3C8' },
  { robe: '#2B3556', robe2: '#1B2340', trim: '#E8C15A', scale: '#4A5880', beard: '#DCE4F6', horn: '#D8D2B8' },
];
function absent(i) { return KING_PALS[i % KING_PALS.length]; }

function drawEntities(ctx, world, t) {
  const cam = world.cam.x;
  for (const m of world.movers) drawShellMover(ctx, m, t, cam);
  for (const e of world.entities) {
    if (e.kind === 'deco') continue;
    const margin = e.kind === 'goal' ? 200 : 80;
    if (e.x + e.w < cam - margin || e.x > cam + W + margin) continue;
    switch (e.kind) {
      case 'walker': drawCrab(ctx, e, t, cam); break;
      case 'flyer': drawJelly(ctx, e, t, cam); break;
      case 'peach': drawPearl(ctx, e, t, cam); break;
      case 'jade': E.drawJade(ctx, e, t, cam); break;
      case 'heart': E.drawHeartPickup(ctx, e, t, cam); break;
      case 'crate': drawChest(ctx, e, t, cam); break;
      case 'checkpoint': E.drawCheckpoint(ctx, e, t, cam); break;
      case 'goal': drawPalace(ctx, e, t, cam); break;
      case 'sign': drawStele(ctx, e, t, cam); break;
      case 'npc': E.drawNpc(ctx, e, t, cam, world); break;
      case 'player': E.drawPlayer(ctx, e, t, cam); break;
    }
  }
  if (world.player) E.drawPlayer(ctx, world.player, t, cam);
}

export const art = {
  name: 'underwater',
  music: 'theme',
  staticTiles: true,
  drawBackground: drawUnderwaterBg,
  drawTiles: drawUnderwaterTiles,
  drawDecos: drawUnderwaterDecos,
  drawEntities,
  drawFx,
  scenes: {
    fear: drawFearScene,
    master: drawMasterScene,
    sea: sceneSea,
    staff: sceneStaff,
    armor: sceneArmor,
    kings: sceneKings,
  },
};
