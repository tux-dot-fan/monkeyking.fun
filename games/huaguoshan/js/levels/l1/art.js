// ============================================================
//  levels/l1/art.js —— 第一关 · 花果山（白天山景）
//  背景 / 瓦片 / 装饰 / 实体 / 第一回序幕与结局幕的场景
// ============================================================
import { T, W, H, TAU, FONT, CLOUDS, INK, rr, drawCloud, ridge, drawPagoda, sparkle, oEllipse, oCircle } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawKidArt, drawElderArt } from '../../art/people.js';
import * as E from '../../art/entities.js';
import { hash } from '../../engine.js';
import { getLang } from '../../i18n.js';
import { drawMountainBg } from '../../art/scenery.js';
import { drawBackdrop } from '../../art/atmosphere.js';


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

function drawMountainDecos(ctx, world, t) {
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

function drawMountainTiles(ctx, world, t, mode) {
  // mode: 'static' 整关静态瓦片（进离屏缓存）/ 'live' 只画会动的（水）/ null 全画
  const cam = world.cam.x;
  const span = mode === 'static' ? world.w * T : W;
  const x0 = Math.max(0, Math.floor(cam / T) - 1);
  const x1 = Math.min(world.w - 1, Math.floor((cam + span) / T) + 1);
  for (let ty = 0; ty < world.h; ty++) {
    for (let tx = x0; tx <= x1; tx++) {
      const c = world.grid[ty][tx];
      if (c === ' ') continue;
      const px = tx * T - cam, py = ty * T;
      if (c === '~') { if (mode !== 'static') drawWater(ctx, px, py, tx, ty, world, t); continue; }
      if (mode === 'live') continue;
      if (c === 'G') drawGrassTile(ctx, px, py, tx, ty, world);
      else if (c === '#') drawRockTile(ctx, px, py, tx, ty, world);
      else if (c === '=') drawPlank(ctx, px, py, tx, ty);
      else if (c === '^') drawSpike(ctx, px, py);
    }
  }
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

function drawChaosScene(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#05060D');
  g.addColorStop(0.5, '#0A0E1C');
  g.addColorStop(1, '#04050B');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  /* 一团化不开的墨：用模糊的墨云团叠出来 */
  ctx.save();
  ctx.filter = 'blur(26px)';
  for (let i = 0; i < 9; i++) {
    const sd = hash(i, 41);
    const bx = 120 + hash(i, 17) * (W - 240) + Math.sin(t * 0.13 + i * 1.3) * 80;
    const by = 70 + hash(i, 23) * 280 + Math.cos(t * 0.1 + i * 1.7) * 50;
    const r = 190 + sd * 170;
    const rg = ctx.createRadialGradient(bx, by, 6, bx, by, r);
    rg.addColorStop(0, 'rgba(58,74,124,0.62)');
    rg.addColorStop(0.5, 'rgba(34,44,80,0.34)');
    rg.addColorStop(1, 'rgba(10,14,26,0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(bx, by, r, 0, TAU);
    ctx.fill();
    // 墨团里再叠两个小团，边缘就不圆了
    for (let k = 0; k < 2; k++) {
      const ox = Math.cos(i * 2.1 + k * 2.4) * r * 0.42;
      const oy = Math.sin(i * 1.3 + k * 1.9) * r * 0.3;
      const rg2 = ctx.createRadialGradient(bx + ox, by + oy, 4, bx + ox, by + oy, r * 0.55);
      rg2.addColorStop(0, 'rgba(44,58,98,0.34)');
      rg2.addColorStop(1, 'rgba(12,16,30,0)');
      ctx.fillStyle = rg2;
      ctx.beginPath();
      ctx.arc(bx + ox, by + oy, r * 0.55, 0, TAU);
      ctx.fill();
    }
  }
  ctx.restore();

  /* 卷动的墨丝（不是圆环，是不规则的带状） */
  ctx.save();
  ctx.filter = 'blur(9px)';
  for (let i = 0; i < 7; i++) {
    const sd = hash(i, 53);
    const a = t * (0.08 + sd * 0.06) + i * 1.1;
    const rr2 = 90 + sd * 210;
    const x0 = 512 + Math.cos(a) * rr2;
    const y0 = 240 + Math.sin(a) * rr2 * 0.5;
    const a2 = a + 1.1 + sd;
    const x1 = 512 + Math.cos(a2) * rr2 * 0.8;
    const y1 = 240 + Math.sin(a2) * rr2 * 0.45;
    ctx.strokeStyle = `rgba(132,156,214,${0.2 + sd * 0.16})`;
    ctx.lineWidth = 16 + sd * 22;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(512 + (x0 + x1) * 0.1, 240 - rr2 * 0.35, x1, y1);
    ctx.stroke();
  }
  ctx.restore();

  /* 混沌深处：一点还没睁开的暖光（像蛋里透出来的） */
  ctx.save();
  const pulse = 0.5 + Math.sin(t * 1.4) * 0.22;
  ctx.filter = 'blur(12px)';
  const cg = ctx.createRadialGradient(512, 236, 2, 512, 236, 110);
  cg.addColorStop(0, `rgba(255,208,124,${0.62 * pulse})`);
  cg.addColorStop(0.55, `rgba(170,110,50,${0.3 * pulse})`);
  cg.addColorStop(1, 'rgba(80,50,20,0)');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.ellipse(512, 236, 110, 86, 0.3, 0, TAU);
  ctx.fill();
  ctx.restore();
  // 极暗的核
  const ng = ctx.createRadialGradient(508, 230, 2, 512, 236, 34);
  ng.addColorStop(0, 'rgba(52,40,22,0.85)');
  ng.addColorStop(1, 'rgba(6,7,12,0.6)');
  ctx.fillStyle = ng;
  ctx.beginPath();
  ctx.ellipse(512, 236, 30, 24, 0.3, 0, TAU);
  ctx.fill();

  /* 浮尘 */
  for (let i = 0; i < 80; i++) {
    const sd = hash(i, 3);
    const x = (hash(i, 7) * W + t * (5 + sd * 16)) % W;
    const y = ((hash(i, 11) * (H - 160) + t * (3 + sd * 9)) % (H - 160));
    ctx.fillStyle = `rgba(226,212,176,${0.05 + sd * 0.12})`;
    ctx.beginPath();
    ctx.arc(x, y, 0.7 + sd * 1.6, 0, TAU);
    ctx.fill();
  }

  /* 暗角 */
  const vg = ctx.createRadialGradient(512, 250, 90, 512, 250, 600);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.82)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
}

function drawSplitScene(ctx, t, prog) {
  const SPLIT = 252;
  const RIFT = 664;
  const k = Math.min(1, Math.max(0.06, prog * 1.25 + 0.12));

  // 天
  const sg = ctx.createLinearGradient(0, 0, 0, SPLIT);
  sg.addColorStop(0, '#060E22');
  sg.addColorStop(0.55, '#15325C');
  sg.addColorStop(1, '#3E6492');
  ctx.fillStyle = sg;
  ctx.fillRect(0, 0, W, SPLIT);
  for (let i = 0; i < 120; i++) {
    const sd = hash(i, 21);
    const x = hash(i, 17) * W;
    const y = hash(i, 23) * (SPLIT - 22);
    const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * (1 + sd * 2) + i));
    ctx.fillStyle = `rgba(226,238,255,${(0.2 + sd * 0.65) * tw * k})`;
    ctx.beginPath();
    ctx.arc(x, y, 0.7 + sd * 1.7, 0, TAU);
    ctx.fill();
  }
  // 初生的日月
  const sunA = Math.min(1, prog * 1.4);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sunx = 874, suny = 82;
  const srg = ctx.createRadialGradient(sunx, suny, 4, sunx, suny, 150);
  srg.addColorStop(0, `rgba(255,236,170,${0.72 * sunA})`);
  srg.addColorStop(0.4, `rgba(255,196,96,${0.24 * sunA})`);
  srg.addColorStop(1, 'rgba(255,196,96,0)');
  ctx.fillStyle = srg;
  ctx.beginPath();
  ctx.arc(sunx, suny, 150, 0, TAU);
  ctx.fill();
  ctx.restore();
  oCircle(ctx, sunx, suny, 21, `rgba(255,248,214,${0.55 + 0.45 * sunA})`, null);

  // 地
  const eg = ctx.createLinearGradient(0, SPLIT, 0, H);
  eg.addColorStop(0, '#5E4228');
  eg.addColorStop(0.5, '#38261B');
  eg.addColorStop(1, '#150F0C');
  ctx.fillStyle = eg;
  ctx.fillRect(0, SPLIT, W, H - SPLIT);
  // 大地的山（多边形，清楚看得见）
  const mts = [
    [40, 300, 150, 96], [180, 340, 250, 70], [300, 320, 420, 118],
    [430, 356, 520, 80], [760, 344, 880, 104], [880, 360, 1000, 78],
  ];
  for (let i = 0; i < mts.length; i++) {
    const [x0, x1, px, ph] = mts[i];
    ctx.beginPath();
    ctx.moveTo(x0, SPLIT + 96);
    ctx.lineTo(x0 + (x1 - x0) * 0.42, SPLIT + 96 - ph * 0.62);
    ctx.lineTo(x0 + (x1 - x0) * 0.52, SPLIT + 96 - ph);
    ctx.lineTo(x0 + (x1 - x0) * 0.62, SPLIT + 96 - ph * 0.7);
    ctx.lineTo(x0 + (x1 - x0) * 0.78, SPLIT + 96 - ph * 0.5);
    ctx.lineTo(x1, SPLIT + 96);
    ctx.closePath();
    ctx.fillStyle = i % 2 ? '#4A3320' : '#553A24';
    ctx.fill();
    // 朝裂缝一侧受光
    ctx.fillStyle = 'rgba(255,196,120,0.16)';
    ctx.beginPath();
    ctx.moveTo(x0 + (x1 - x0) * 0.52, SPLIT + 96 - ph);
    ctx.lineTo(x0 + (x1 - x0) * 0.62, SPLIT + 96 - ph * 0.7);
    ctx.lineTo(x0 + (x1 - x0) * 0.55, SPLIT + 96);
    ctx.closePath();
    ctx.fill();
  }

  // 劈开的裂缝
  const crack = [0, 0.16, 0.3, 0.42, 0.58, 0.72, 0.86, 1];
  const jag = [0, -10, 8, -6, 10, -8, 6, 0];
  ctx.save();
  ctx.filter = 'blur(6px)';
  ctx.beginPath();
  for (let i2 = 0; i2 < crack.length; i2++) {
    const yy = crack[i2] * H;
    const xx = RIFT + jag[i2] + Math.sin(t * 2.2 + i2) * 2;
    if (i2 === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.lineWidth = 30;
  ctx.strokeStyle = 'rgba(255,206,110,0.55)';
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.filter = 'blur(3px)';
  ctx.beginPath();
  for (let i2 = 0; i2 < crack.length; i2++) {
    const yy = crack[i2] * H;
    const xx = RIFT + jag[i2] + Math.sin(t * 2.2 + i2) * 2;
    if (i2 === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.lineWidth = 12 + Math.sin(t * 5) * 2;
  ctx.strokeStyle = 'rgba(255,250,232,0.96)';
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();

  // 从裂缝里荡出的光（柔和的椭圆波，只画两道）
  ctx.save();
  ctx.filter = 'blur(8px)';
  for (let i2 = 0; i2 < 2; i2++) {
    const ph = (((t * 0.45 + i2 * 0.5) % 1) + 1) % 1;
    ctx.strokeStyle = `rgba(255,214,130,${0.28 * (1 - ph)})`;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.ellipse(RIFT, SPLIT + 70, 60 + ph * 380, 30 + ph * 120, 0, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();

  // 斜射的暖光（朝盘古那侧）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.filter = 'blur(18px)';
  const ray = ctx.createLinearGradient(RIFT, 0, RIFT - 420, SPLIT);
  ray.addColorStop(0, 'rgba(255,214,130,0.5)');
  ray.addColorStop(1, 'rgba(255,214,130,0)');
  ctx.fillStyle = ray;
  ctx.beginPath();
  ctx.moveTo(RIFT - 6, 40);
  ctx.lineTo(RIFT + 10, 60);
  ctx.lineTo(RIFT - 420, SPLIT + 30);
  ctx.lineTo(RIFT - 440, SPLIT - 30);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // ---------- 盘古（剪影 + 暖色轮廓光） ----------
  const fx = 512, fy = SPLIT + 168;
  const rim = () => {
    // 腿（前后跨开）
    ctx.beginPath();
    ctx.moveTo(fx - 16, fy - 104);
    ctx.quadraticCurveTo(fx - 52, fy - 56, fx - 64, fy);
    ctx.lineTo(fx - 22, fy);
    ctx.quadraticCurveTo(fx - 18, fy - 50, fx + 4, fy - 96);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(fx + 6, fy - 100);
    ctx.quadraticCurveTo(fx + 34, fy - 54, fx + 38, fy);
    ctx.lineTo(fx + 76, fy);
    ctx.quadraticCurveTo(fx + 58, fy - 60, fx + 30, fy - 106);
    ctx.closePath();
    ctx.fill();
    // 躯干（宽肩、微前倾）
    ctx.beginPath();
    ctx.moveTo(fx - 34, fy - 100);
    ctx.quadraticCurveTo(fx - 44, fy - 170, fx - 18, fy - 206);
    ctx.quadraticCurveTo(fx + 40, fy - 220, fx + 56, fy - 188);
    ctx.quadraticCurveTo(fx + 52, fy - 150, fx + 34, fy - 100);
    ctx.closePath();
    ctx.fill();
    // 头 + 发髻
    oCircle(ctx, fx + 14, fy - 226, 22, '#000', null);
    ctx.beginPath();
    ctx.arc(fx + 2, fy - 248, 11, 0, TAU);
    ctx.fill();
    // 手臂高举
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 24;
    ctx.beginPath();
    ctx.moveTo(fx + 44, fy - 190);
    ctx.quadraticCurveTo(fx + 92, fy - 214, fx + 116, fy - 250);
    ctx.stroke();
    ctx.lineWidth = 20;
    ctx.beginPath();
    ctx.moveTo(fx + 10, fy - 186);
    ctx.quadraticCurveTo(fx + 62, fy - 206, fx + 92, fy - 238);
    ctx.stroke();
    // 斧柄
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(fx + 72, fy - 226);
    ctx.lineTo(fx + 158, fy - 296);
    ctx.stroke();
    // 斧刃（大弧刃，刃口正对裂缝）
    ctx.beginPath();
    ctx.moveTo(fx + 132, fy - 306);
    ctx.quadraticCurveTo(fx + 212, fy - 330, fx + 206, fy - 232);
    ctx.quadraticCurveTo(fx + 172, fy - 254, fx + 132, fy - 306);
    ctx.closePath();
    ctx.fill();
  };
  // 轮廓光（暖色，糊开）
  ctx.save();
  ctx.filter = 'blur(5px)';
  ctx.fillStyle = 'rgba(255,206,130,0.95)';
  ctx.translate(15, -4);
  rim();
  ctx.restore();
  // 本体
  ctx.fillStyle = '#070911';
  rim();

  // 斧刃与裂缝相交处的爆闪
  const ix = RIFT - 6, iy = fy - 276;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.filter = 'blur(8px)';
  const ig = ctx.createRadialGradient(ix, iy, 2, ix, iy, 110);
  ig.addColorStop(0, `rgba(255,250,226,${0.85 * k})`);
  ig.addColorStop(0.4, `rgba(255,196,96,${0.34 * k})`);
  ig.addColorStop(1, 'rgba(255,196,96,0)');
  ctx.fillStyle = ig;
  ctx.beginPath();
  ctx.arc(ix, iy, 110, 0, TAU);
  ctx.fill();
  ctx.restore();
  // 星芒
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = `rgba(255,248,214,${0.75 * k})`;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i2 = 0; i2 < 6; i2++) {
    const a = -0.6 + i2 * 0.62 + Math.sin(t * 3 + i2) * 0.1;
    const len = 34 + (i2 % 2) * 26;
    ctx.beginPath();
    ctx.moveTo(ix, iy);
    ctx.lineTo(ix + Math.cos(a) * len, iy + Math.sin(a) * len);
    ctx.stroke();
  }
  ctx.restore();

  // 崩开的石块
  for (let i2 = 0; i2 < 16; i2++) {
    const ph = (t * 0.55 + i2 * 0.0625) % 1;
    const a = -2.6 + i2 * 0.28;
    const rx = ix + Math.cos(a) * (50 + ph * 330);
    const ry = iy + Math.sin(a) * (40 + ph * 210) + ph * ph * 240;
    ctx.save();
    ctx.translate(rx, ry);
    ctx.rotate(ph * 6 + i2);
    ctx.fillStyle = `rgba(58,44,32,${0.85 * (1 - ph)})`;
    ctx.fillRect(-4, -3, 8 + (i2 % 3) * 2, 6 + (i2 % 2) * 3);
    ctx.restore();
  }
}

function drawFourLandsScene(ctx, t, prog) {
  // 海天
  const hz = 300;
  const sky = ctx.createLinearGradient(0, 0, 0, hz);
  sky.addColorStop(0, '#1E3C6A');
  sky.addColorStop(0.45, '#4E86B4');
  sky.addColorStop(1, '#F0D9A6');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, hz);
  // 星子退场、日头升起
  for (let i = 0; i < 50; i++) {
    const sd = hash(i, 31);
    ctx.fillStyle = `rgba(230,240,255,${0.2 * (1 - prog)})`;
    ctx.beginPath();
    ctx.arc(hash(i, 13) * W, hash(i, 29) * (hz - 90), 0.8 + sd * 1.4, 0, TAU);
    ctx.fill();
  }
  const sg = ctx.createRadialGradient(792, 132, 4, 792, 132, 160);
  sg.addColorStop(0, 'rgba(255,246,206,0.95)');
  sg.addColorStop(0.4, 'rgba(255,206,130,0.35)');
  sg.addColorStop(1, 'rgba(255,206,130,0)');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(792, 132, 160, 0, TAU);
  ctx.fill();
  oCircle(ctx, 792, 132, 24, '#FFF6DC', null);
  // 云
  for (let i = 0; i < 6; i++) {
    const cx = ((i * 220 + t * 7) % (W + 300)) - 150;
    drawCloud(ctx, cx, 96 + (i % 3) * 44, 0.75 + (i % 2) * 0.4, 0.6);
  }
  // 四海
  const wg = ctx.createLinearGradient(0, hz, 0, H);
  wg.addColorStop(0, '#3E9FBF');
  wg.addColorStop(0.5, '#1C6A93');
  wg.addColorStop(1, '#082E4A');
  ctx.fillStyle = wg;
  ctx.fillRect(0, hz, W, H - hz);
  for (let k = 0; k < 5; k++) {
    ctx.strokeStyle = `rgba(200,240,255,${0.14 - k * 0.02})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 18) {
      const y = hz + 16 + k * 26 + Math.sin((x + t * 40) * 0.02 + k) * 4;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // 四块大陆
  const zh = getLang() === 'zh';
  const lands = [
    { x: 152, y: 300, s: 0.76, hot: false, col: '#C9B98A', colD: '#8E7A4E', label: zh ? '南赡部洲' : 'Southern' },
    { x: 372, y: 294, s: 0.82, hot: false, col: '#8FB36A', colD: '#5E8A4B', label: zh ? '西牛贺洲' : 'Western' },
    { x: 636, y: 292, s: 1.04, hot: true, col: '#A8CE6E', colD: '#4F8C42', label: zh ? '东胜神洲' : 'Eastern' },
    { x: 880, y: 300, s: 0.74, hot: false, col: '#CFE2EE', colD: '#8FAFC4', label: zh ? '北俱芦洲' : 'Northern' },
  ];
  for (let i = 0; i < lands.length; i++) {
    const L = lands[i];
    const bob = Math.sin(t * 1.1 + i) * 3;
    ctx.save();
    ctx.translate(L.x, L.y + bob);
    ctx.scale(L.s, L.s);
    if (L.hot) {
      // 东胜神洲：金色光环
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const rg = ctx.createRadialGradient(0, -6, 8, 0, -6, 190);
      rg.addColorStop(0, `rgba(255,232,150,${0.34 + Math.sin(t * 2) * 0.08})`);
      rg.addColorStop(1, 'rgba(255,232,150,0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(0, -6, 190, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
    // 岛身
    ctx.beginPath();
    ctx.moveTo(-128, 20);
    ctx.quadraticCurveTo(-96, -10, -40, -26);
    ctx.quadraticCurveTo(0, -52, 52, -30);
    ctx.quadraticCurveTo(108, -14, 132, 20);
    ctx.closePath();
    ctx.fillStyle = L.colD;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-116, 12);
    ctx.quadraticCurveTo(-86, -14, -34, -26);
    ctx.quadraticCurveTo(2, -44, 48, -26);
    ctx.quadraticCurveTo(98, -12, 118, 12);
    ctx.closePath();
    ctx.fillStyle = L.col;
    ctx.fill();
    // 岛上山峰
    ctx.fillStyle = L.hot ? '#3F7B4E' : 'rgba(60,80,70,0.7)';
    for (const [mx, mh] of [[-58, 40], [-14, 62], [38, 46], [78, 30]]) {
      ctx.beginPath();
      ctx.moveTo(mx - 26, -6);
      ctx.lineTo(mx, -6 - mh);
      ctx.lineTo(mx + 26, -6);
      ctx.closePath();
      ctx.fill();
    }
    // 海浪底
    ctx.strokeStyle = 'rgba(220,248,255,0.5)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-132, 22);
    ctx.quadraticCurveTo(-60, 36, 0, 22);
    ctx.quadraticCurveTo(70, 34, 136, 22);
    ctx.stroke();
    ctx.restore();
    // 名牌（固定字号，小岛也看得清）
    ctx.save();
    ctx.font = `800 ${L.hot ? 28 : 20}px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(12,24,38,0.78)';
    ctx.strokeText(L.label, L.x, L.y + bob - 114 * L.s);
    ctx.fillStyle = L.hot ? '#FFE9A8' : 'rgba(236,246,255,0.92)';
    ctx.fillText(L.label, L.x, L.y + bob - 114 * L.s);
    ctx.restore();
  }
}

function drawHuaguoScene(ctx, t, prog) {
  // 天
  const sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, '#3E86C4');
  sky.addColorStop(0.5, '#8FC6E6');
  sky.addColorStop(1, '#FCE2B8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 340);
  // 朝阳
  const sx = 806, sy = 108;
  const sg = ctx.createRadialGradient(sx, sy, 6, sx, sy, 190);
  sg.addColorStop(0, 'rgba(255,250,220,0.98)');
  sg.addColorStop(0.3, 'rgba(255,228,150,0.5)');
  sg.addColorStop(1, 'rgba(255,228,150,0)');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(sx, sy, 190, 0, TAU);
  ctx.fill();
  oCircle(ctx, sx, sy, 28, '#FFF8E0', null);
  // 云
  for (let i = 0; i < 7; i++) {
    const cx = ((i * 190 + t * 8) % (W + 320)) - 160;
    drawCloud(ctx, cx, 70 + (i % 3) * 52, 0.7 + (i % 2) * 0.35, 0.66);
  }
  // 远山（十洲之祖脉）
  ridge(ctx, 30, 348, 150, '#6E9CB6', 1.1, 0.0048, 0.55);
  ridge(ctx, -40, 356, 110, '#5D8E86', 3.3, 0.0066, 0.6);
  // 海
  const wg = ctx.createLinearGradient(0, 336, 0, H);
  wg.addColorStop(0, '#4BACC8');
  wg.addColorStop(0.45, '#1E6E92');
  wg.addColorStop(1, '#0A3350');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 336, W, H - 336);
  for (let k = 0; k < 5; k++) {
    ctx.strokeStyle = `rgba(214,246,255,${0.18 - k * 0.025})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 18) {
      const y = 352 + k * 26 + Math.sin((x + t * 46) * 0.02 + k) * 4;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // 花果山主峰
  ctx.beginPath();
  ctx.moveTo(132, 356);
  ctx.quadraticCurveTo(250, 318, 356, 268);
  ctx.quadraticCurveTo(436, 220, 512, 150);
  ctx.quadraticCurveTo(584, 220, 668, 268);
  ctx.quadraticCurveTo(776, 318, 892, 356);
  ctx.closePath();
  const mg = ctx.createLinearGradient(0, 140, 0, 356);
  mg.addColorStop(0, '#5C9C5E');
  mg.addColorStop(0.5, '#3F7B4C');
  mg.addColorStop(1, '#2C5B3E');
  ctx.fillStyle = mg;
  ctx.fill();
  // 山体阴面
  ctx.fillStyle = 'rgba(20,52,40,0.35)';
  ctx.beginPath();
  ctx.moveTo(512, 150);
  ctx.quadraticCurveTo(584, 220, 668, 268);
  ctx.quadraticCurveTo(776, 318, 892, 356);
  ctx.lineTo(596, 356);
  ctx.quadraticCurveTo(576, 252, 512, 150);
  ctx.closePath();
  ctx.fill();
  // 瀑布（帘）
  ctx.strokeStyle = 'rgba(228,250,255,0.85)';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(468, 232);
  ctx.quadraticCurveTo(450, 296, 458, 352);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(180,232,250,0.5)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(486, 236);
  ctx.quadraticCurveTo(476, 298, 480, 352);
  ctx.stroke();
  // 入海的水花
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.8 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(228,250,255,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(470, 352, 14 + ph * 26, 4 + ph * 8, 0, Math.PI, 0);
    ctx.stroke();
  }
  // 桃林点缀
  for (let i = 0; i < 18; i++) {
    const px = 170 + i * 46 + ((i * 37) % 26);
    const py = 338 - Math.abs(px - 512) * 0.34;
    if (i % 3 === 0 && px > 180 && px < 850) {
      // 一棵小桃树
      ctx.fillStyle = '#4A3320';
      ctx.fillRect(px - 1.6, py - 10, 3.2, 12);
      ctx.fillStyle = '#3E8450';
      ctx.beginPath();
      ctx.arc(px, py - 14, 8.4, 0, TAU);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,150,170,0.95)';
      ctx.beginPath();
      ctx.arc(px - 3, py - 16 + Math.sin(t * 1.6 + i) * 1.2, 2.4, 0, TAU);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(px + 3.4, py - 12 + Math.sin(t * 1.6 + i + 1) * 1.2, 2.2, 0, TAU);
      ctx.fill();
    } else {
      ctx.fillStyle = i % 3 ? 'rgba(255,150,170,0.8)' : 'rgba(255,196,120,0.8)';
      ctx.beginPath();
      ctx.arc(px, py + Math.sin(t * 1.4 + i) * 1.5, 2.6, 0, TAU);
      ctx.fill();
    }
  }
  // 山腰间的小猴剪影
  ctx.fillStyle = 'rgba(22,44,32,0.8)';
  for (const [mx, my, ms] of [[210, 314, 1], [246, 310, 0.85], [700, 296, 0.9], [736, 302, 0.8]]) {
    const hop = Math.abs(Math.sin(t * 3 + mx)) * 4;
    ctx.beginPath();
    ctx.ellipse(mx, my - hop, 6 * ms, 7 * ms, 0, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(mx + 4 * ms, my - 8 * ms - hop, 3.6 * ms, 0, TAU);
    ctx.fill();
  }
  // 山顶仙石 + 光
  const rx = 512, ry = 152;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const halo = 0.55 + Math.sin(t * 1.9) * 0.15;
  // 向上的光柱
  const lg = ctx.createLinearGradient(0, ry - 240, 0, ry + 10);
  lg.addColorStop(0, 'rgba(255,236,170,0)');
  lg.addColorStop(1, `rgba(255,236,170,${0.4 * halo})`);
  ctx.fillStyle = lg;
  ctx.beginPath();
  ctx.moveTo(rx - 16, ry);
  ctx.lineTo(rx - 74, ry - 250);
  ctx.lineTo(rx + 74, ry - 250);
  ctx.lineTo(rx + 16, ry);
  ctx.closePath();
  ctx.fill();
  const rg = ctx.createRadialGradient(rx, ry, 4, rx, ry, 120);
  rg.addColorStop(0, `rgba(255,244,196,${0.85 * halo})`);
  rg.addColorStop(0.45, `rgba(255,208,120,${0.3 * halo})`);
  rg.addColorStop(1, 'rgba(255,208,120,0)');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.arc(rx, ry, 120, 0, TAU);
  ctx.fill();
  ctx.restore();
  // 石头本体
  ctx.beginPath();
  ctx.moveTo(rx - 18, ry + 6);
  ctx.quadraticCurveTo(rx - 22, ry - 22, rx - 6, ry - 34);
  ctx.quadraticCurveTo(rx + 12, ry - 40, rx + 20, ry - 16);
  ctx.quadraticCurveTo(rx + 24, ry, rx + 18, ry + 8);
  ctx.closePath();
  const stg = ctx.createLinearGradient(rx - 20, ry - 36, rx + 20, ry + 8);
  stg.addColorStop(0, '#D9C7A4');
  stg.addColorStop(1, '#8B7A5C');
  ctx.fillStyle = stg;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.stroke();
  // 石上九窍八孔
  ctx.fillStyle = 'rgba(40,32,20,0.55)';
  for (const [ox, oy, or] of [[-8, -18, 2], [2, -22, 1.6], [8, -10, 2.2], [-4, -6, 1.6], [12, -24, 1.4]]) {
    ctx.beginPath();
    ctx.arc(rx + ox, ry + oy, or, 0, TAU);
    ctx.fill();
  }
  // 飞鸟
  ctx.strokeStyle = 'rgba(40,60,80,0.6)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const bx = 150 + i * 88 + Math.sin(t * 0.6 + i) * 18;
    const by = 96 + (i % 2) * 26 + Math.sin(t * 2 + i) * 5;
    ctx.beginPath();
    ctx.moveTo(bx - 9, by);
    ctx.quadraticCurveTo(bx - 4, by - 7, bx, by);
    ctx.quadraticCurveTo(bx + 4, by - 7, bx + 9, by);
    ctx.stroke();
  }
}

/* ------------------------------------------------------------
   序幕公共小工具：草坡 / 山岩 / 飘落花瓣 / 前景草丛
   ------------------------------------------------------------ */
function sceneGround(ctx, y, t, opt = {}) {
  const top = opt.top || '#5FBF63';
  const dirt = opt.dirt || '#8A6544';
  // 土坡
  const g = ctx.createLinearGradient(0, y, 0, H);
  g.addColorStop(0, dirt);
  g.addColorStop(1, 'rgba(40,28,20,0.92)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-10, y + 6);
  ctx.quadraticCurveTo(W * 0.25, y - 8, W * 0.5, y);
  ctx.quadraticCurveTo(W * 0.76, y + 8, W + 10, y - 2);
  ctx.lineTo(W + 10, H); ctx.lineTo(-10, H);
  ctx.closePath(); ctx.fill();
  // 草皮（波浪边 + 光泽）
  ctx.beginPath();
  ctx.moveTo(-10, y + 6);
  ctx.quadraticCurveTo(W * 0.25, y - 8, W * 0.5, y);
  ctx.quadraticCurveTo(W * 0.76, y + 8, W + 10, y - 2);
  ctx.quadraticCurveTo(W * 0.76, y + 18, W * 0.5, y + 12);
  ctx.quadraticCurveTo(W * 0.25, y + 6, -10, y + 20);
  ctx.closePath();
  const cg = ctx.createLinearGradient(0, y - 10, 0, y + 22);
  cg.addColorStop(0, '#8CE07A'); cg.addColorStop(1, top);
  ctx.fillStyle = cg; ctx.fill();
  ctx.strokeStyle = 'rgba(30,70,40,0.5)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 草叶
  ctx.strokeStyle = 'rgba(120,220,120,0.85)'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const gx = (i * 53.7) % W;
    const gyy = y + 4 + Math.sin(gx * 0.02) * 6;
    const bend = Math.sin(t * 2.2 + i) * 2.4;
    ctx.beginPath();
    ctx.moveTo(gx, gyy + 4);
    ctx.quadraticCurveTo(gx + bend, gyy - 6, gx + bend * 1.6 + 2, gyy - 12);
    ctx.stroke();
  }
}

function scenePetals(ctx, t, n = 22, col = '#FFD3E2') {
  for (let i = 0; i < n; i++) {
    const ph = (t * (0.10 + (i % 5) * 0.03) + i * 0.137) % 1;
    const x = ((i * 137.5 + Math.sin(t * 0.7 + i) * 40) % (W + 80)) - 40;
    const y = -20 + ph * (H - 140);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(t * 1.4 + i * 1.3);
    ctx.globalAlpha = 0.55 + 0.35 * Math.sin(t * 3 + i);
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(0, 0, 4.2, 2.2, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

function sceneFgGrass(ctx, t, y) {
  for (const [bx, sc] of [[40, 1.25], [W - 60, 1.1]]) {
    ctx.save();
    ctx.translate(bx, H);
    ctx.scale(sc, sc);
    ctx.fillStyle = '#1F5A32';
    for (let i = 0; i < 7; i++) {
      const dx = -34 + i * 11;
      const bend = Math.sin(t * 1.6 + i * 0.6) * 5;
      ctx.beginPath();
      ctx.moveTo(dx - 4, 0);
      ctx.quadraticCurveTo(dx + bend, -46, dx + bend * 1.6 + 3, -86 - (i % 3) * 12);
      ctx.quadraticCurveTo(dx + 6 + bend, -44, dx + 5, 0);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
}

/* ============================================================
   第一回 · 仙石开 → 石猴出世
   ============================================================ */
function sceneBirth(ctx, t, prog) {
  const GY = 438;
  const bare = { armor: false, staff: false, cloud: false };
  const cx = 512;

  // 天幕 + 中景山崖
  drawBackdrop(ctx, 'day', t);
  ctx.save();
  ctx.globalAlpha = 0.9;
  ridge(ctx, 0, 372, 96, '#6FAE86', 4.2, 0.0060, 0.9);
  ctx.restore();

  // 光柱（从仙石直冲云宵）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.20 + Math.sin(t * 0.7 + i) * 0.03;
    const g = ctx.createLinearGradient(cx, GY - 72, cx + Math.cos(a) * 460, GY - 72 + Math.sin(a) * 460);
    g.addColorStop(0, 'rgba(255,246,196,0.52)');
    g.addColorStop(1, 'rgba(255,240,180,0)');
    ctx.strokeStyle = g;
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, GY - 84);
    ctx.lineTo(cx + Math.cos(a) * 460, GY - 72 + Math.sin(a) * 460);
    ctx.stroke();
  }
  ctx.restore();

  // 草地
  sceneGround(ctx, GY, t);

  // 石座（仙石基座 + 皴纹）
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - 74, GY + 4);
  ctx.lineTo(cx - 56, GY - 26);
  ctx.quadraticCurveTo(cx, GY - 40, cx + 56, GY - 26);
  ctx.lineTo(cx + 74, GY + 4);
  ctx.closePath();
  const pg = ctx.createLinearGradient(cx - 70, GY - 36, cx + 70, GY + 6);
  pg.addColorStop(0, '#B49A78'); pg.addColorStop(0.5, '#8E7658'); pg.addColorStop(1, '#5E4A34');
  ctx.fillStyle = pg; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.strokeStyle = 'rgba(60,42,26,0.45)'; ctx.lineWidth = 1.4;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(cx - 50 + i * 26, GY - 24 + (i % 2) * 6);
    ctx.lineTo(cx - 40 + i * 26, GY + 2);
    ctx.stroke();
  }
  ctx.restore();

  // 裂成两半的仙石（带刻纹 + 崩落碎石）
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(cx + side * 32, GY - 6);
    ctx.rotate(side * (0.2 + Math.sin(t * 0.8) * 0.01));
    ctx.beginPath();
    ctx.moveTo(side * 4, 4);
    ctx.lineTo(side * 34, -18);
    ctx.lineTo(side * 56, -64);
    ctx.lineTo(side * 40, -104);
    ctx.lineTo(side * 8, -96);
    ctx.lineTo(side * 2, -52);
    ctx.closePath();
    const sg = ctx.createLinearGradient(0, -100, side * 56, 4);
    sg.addColorStop(0, '#C0A582'); sg.addColorStop(0.55, '#8E7658'); sg.addColorStop(1, '#5A4630');
    ctx.fillStyle = sg; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
    // 石纹（灵纹）
    ctx.strokeStyle = 'rgba(255,232,150,0.55)'; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(side * 16, -22); ctx.quadraticCurveTo(side * 26, -52, side * 14, -86);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(side * 30, -30); ctx.quadraticCurveTo(side * 38, -54, side * 30, -78);
    ctx.stroke();
    // 内壁金光
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const ig = ctx.createLinearGradient(0, -100, 0, 0);
    ig.addColorStop(0, 'rgba(255,244,180,0.0)');
    ig.addColorStop(0.5, 'rgba(255,240,160,0.55)');
    ig.addColorStop(1, 'rgba(255,236,140,0.15)');
    ctx.fillStyle = ig;
    ctx.beginPath();
    ctx.moveTo(side * 2, 2); ctx.lineTo(side * 2, -52); ctx.lineTo(side * 8, -95); ctx.lineTo(0, -88); ctx.lineTo(0, 4);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  // 崩落碎石（抛物线）
  for (let i = 0; i < 12; i++) {
    const ph = (t * 0.42 + i * 0.083) % 1;
    const dir = i % 2 ? 1 : -1;
    const rxp = cx + dir * (40 + ph * 150 + (i % 3) * 18);
    const ryp = GY - 96 + ph * ph * 220 - Math.sin(ph * Math.PI) * 60;
    ctx.save();
    ctx.translate(rxp, ryp);
    ctx.rotate(ph * 6 + i);
    ctx.globalAlpha = 1 - ph * 0.85;
    ctx.fillStyle = i % 3 ? '#9C8460' : '#7C6444';
    ctx.beginPath();
    ctx.moveTo(-7, -4); ctx.lineTo(5, -7); ctx.lineTo(8, 3); ctx.lineTo(-4, 6);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.restore();
  }
  ctx.globalAlpha = 1;

  // 中心光核
  const cg = ctx.createRadialGradient(cx, GY - 76, 4, cx, GY - 76, 96);
  cg.addColorStop(0, 'rgba(255,250,214,0.98)');
  cg.addColorStop(0.42, 'rgba(255,224,128,0.42)');
  cg.addColorStop(1, 'rgba(255,220,120,0)');
  ctx.fillStyle = cg;
  ctx.beginPath(); ctx.arc(cx, GY - 76, 96, 0, TAU); ctx.fill();

  // 石猴升起（带落地光晕 + 影）
  const rise = Math.min(1, t * 1.2);
  const my = GY - 30 - rise * 26 + Math.sin(t * 3) * 2.4;
  ctx.save();
  ctx.globalAlpha = 0.22; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(cx, GY + 6, 30, 8, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(cx, my);
  ctx.scale(3.1, 3.1);
  drawMonkeyBody(ctx, pose({ animT: t, attackT: -1, forceAng: -1.2, form: bare }), t);
  ctx.restore();
  // 轮廓金光
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const rim = ctx.createRadialGradient(cx, my - 44, 14, cx, my - 44, 78);
  rim.addColorStop(0, 'rgba(255,240,170,0)');
  rim.addColorStop(0.62, 'rgba(255,232,150,0.24)');
  rim.addColorStop(1, 'rgba(255,232,150,0)');
  ctx.fillStyle = rim;
  ctx.beginPath(); ctx.arc(cx, my - 44, 78, 0, TAU); ctx.fill();
  ctx.restore();

  // 光屑
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.5 + i * 0.0625) % 1;
    ctx.globalAlpha = (1 - ph) * 0.9;
    sparkle(ctx, cx + Math.sin(i * 2.1 + t) * 120, GY - 60 - ph * 260, 6 - ph * 3.4, '#FFF6C8');
  }
  ctx.globalAlpha = 1;

  // 前景：花瓣 + 草丛
  scenePetals(ctx, t, 18, '#FFE3EE');
  sceneFgGrass(ctx, t, GY);
}

/* ============================================================
   第一回 · 群猴结伴
   ============================================================ */
function sceneTroop(ctx, t, prog) {
  const GY = 438;
  const bare = { armor: false, staff: false, cloud: false };

  drawBackdrop(ctx, 'day', t);
  // 中景：远瀑布 + 竹林剪影
  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = 'rgba(226,244,255,0.9)';
  ctx.beginPath();
  ctx.moveTo(880, 250); ctx.quadraticCurveTo(910, 330, 900, 424); ctx.lineTo(960, 424);
  ctx.quadraticCurveTo(950, 320, 930, 250); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.globalAlpha = 0.75;
  for (let i = 0; i < 7; i++) {
    const bx = 640 + i * 46 + Math.sin(i * 2.1) * 14;
    ctx.fillStyle = i % 2 ? '#4E9A63' : '#3F8555';
    ctx.fillRect(bx, 260 + (i % 3) * 18, 9, 180);
    for (let k = 0; k < 4; k++) {
      const ly = 280 + k * 34 + (i % 3) * 12;
      ctx.beginPath();
      ctx.ellipse(bx + (k % 2 ? 16 : -12), ly, 18, 5, k % 2 ? 0.4 : -0.4, 0, TAU);
      ctx.fill();
    }
  }
  ctx.restore();

  // 草地
  sceneGround(ctx, GY, t);

  // 石猴（跑过来）
  ctx.save();
  ctx.translate(250, GY + 4);
  ctx.scale(2.4, 2.4);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, vx: 60, runPhase: t * 6, forceAng: -0.9, form: bare }), t);
  ctx.restore();

  // 群猴围上来
  const kids = [
    [366, 0, 1.16, 0.3, true],
    [442, 8, 1.06, 1.4, false],
    [516, -4, 1.12, 2.5, true],
    [598, 6, 1.04, 3.6, true],
    [682, 12, 1.16, 4.7, false],
  ];
  for (let i = 0; i < kids.length; i++) {
    const [kx, dy, sc, ph, cheer] = kids[i];
    const hop = cheer ? Math.abs(Math.sin(t * 3.2 + ph)) * 12 : Math.sin(t * 2 + ph) * 2;
    ctx.save();
    ctx.globalAlpha = 0.2; ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.ellipse(kx, GY + 8 + dy, 15 * sc, 4.6, 0, 0, TAU); ctx.fill();
    ctx.restore();
    drawKidArt(ctx, kx, GY + 6 + dy - hop, sc, t, ph, cheer);
  }

  // 结拜的粉色心心
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.35 + i * 0.2) % 1;
    const hx = 320 + i * 62 + Math.sin(t * 2 + i) * 10;
    const hy = GY - 96 - ph * 96;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.9;
    ctx.translate(hx, hy);
    const hs = 1.1 - ph * 0.3;
    ctx.scale(hs, hs);
    ctx.fillStyle = '#FF8FA3';
    ctx.beginPath();
    ctx.moveTo(0, 3);
    ctx.bezierCurveTo(-11, -7, -4, -13, 0, -6);
    ctx.bezierCurveTo(4, -13, 11, -7, 0, 3);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // 桃树（带树干纹理 + 分层树冠 + 桃）
  const tx = 830;
  ctx.save();
  ctx.globalAlpha = 0.2; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(tx, GY + 8, 46, 12, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#7A5230';
  ctx.beginPath();
  ctx.moveTo(tx - 11, GY + 6);
  ctx.quadraticCurveTo(tx - 6, GY - 48, tx - 5, GY - 86);
  ctx.lineTo(tx + 5, GY - 86);
  ctx.quadraticCurveTo(tx + 7, GY - 46, tx + 12, GY + 6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  // 枝
  ctx.strokeStyle = '#7A5230'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(tx, GY - 70); ctx.quadraticCurveTo(tx - 26, GY - 86, tx - 40, GY - 104); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(tx, GY - 76); ctx.quadraticCurveTo(tx + 26, GY - 92, tx + 40, GY - 108); ctx.stroke();
  // 树冠（三层，带亮面）
  const canopy = [[0, -112, 46, '#3E9A5F'], [-38, -88, 30, '#4BAA66'], [38, -90, 32, '#359055'], [2, -150, 32, '#55BA70']];
  for (const [ox, oy, r, c] of canopy) {
    ctx.beginPath(); ctx.arc(tx + ox, GY + oy, r, 0, TAU);
    ctx.fillStyle = c; ctx.fill();
    ctx.strokeStyle = 'rgba(24,70,40,0.5)'; ctx.lineWidth = 1.6; ctx.stroke();
    // 高光
    ctx.beginPath(); ctx.arc(tx + ox - r * 0.3, GY + oy - r * 0.34, r * 0.42, 0, TAU);
    ctx.fillStyle = 'rgba(180,240,180,0.30)'; ctx.fill();
  }
  // 桃
  for (const [ox, oy] of [[-22, -104], [8, -128], [30, -96], [-8, -84], [18, -152], [42, -116]]) {
    const sway = Math.sin(t * 2.2 + ox) * 1.4;
    ctx.fillStyle = '#FF8FA3';
    ctx.beginPath(); ctx.arc(tx + ox + sway, GY + oy, 6.6, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(160,60,80,0.55)'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = 'rgba(255,226,232,0.95)';
    ctx.beginPath(); ctx.arc(tx + ox + sway - 2.2, GY + oy - 2.2, 2.3, 0, TAU); ctx.fill();
  }

  // 光斑 + 花瓣 + 前景草
  for (let i = 0; i < 12; i++) {
    const ph = (t * 0.3 + i * 0.083) % 1;
    ctx.globalAlpha = (1 - ph) * 0.7;
    sparkle(ctx, 200 + i * 66, GY - 150 - ph * 80, 4 - ph * 2, '#FFF6C8');
  }
  ctx.globalAlpha = 1;
  scenePetals(ctx, t, 20, '#FFE0EC');
  sceneFgGrass(ctx, t, GY);
}

/* ============================================================
   第一回 · 水帘洞
   ============================================================ */
function sceneWaterfall(ctx, t, prog) {
  const GY = 432;

  drawBackdrop(ctx, 'day', t);
  // 中景：远处群山 + 主瀑布岩体
  ctx.save();
  ctx.globalAlpha = 0.8;
  ridge(ctx, 0, 356, 104, '#63A88A', 6.3, 0.0052, 0.92);
  ctx.restore();

  // 草地 + 岩石平台
  sceneGround(ctx, GY, t);

  // 岩石拱门与洞（水帘洞）
  drawWaterfallScene(ctx, 690, GY + 10, 262, 262, t, true);

  // 洞内暖光溢出（地面反光）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const warm = ctx.createRadialGradient(690, GY - 40, 10, 690, GY - 40, 200);
  warm.addColorStop(0, 'rgba(255,226,150,0.34)');
  warm.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = warm;
  ctx.beginPath(); ctx.ellipse(690, GY - 20, 200, 90, 0, 0, TAU); ctx.fill();
  ctx.restore();

  // 池边涟漪
  ctx.save();
  ctx.strokeStyle = 'rgba(240,252,255,0.6)'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.35 + i * 0.25) % 1;
    ctx.globalAlpha = (1 - ph) * 0.6;
    ctx.beginPath();
    ctx.ellipse(690, GY + 14, 60 + ph * 110, 8 + ph * 16, 0, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();

  // 彩虹（细弧，随水汽显隐）
  ctx.save();
  ctx.globalAlpha = 0.28 + Math.sin(t * 0.9) * 0.08;
  const rb = ['#FF6B6B', '#FFB74D', '#FFE66D', '#7ED957', '#4FC3F7', '#9575CD'];
  for (let i = 0; i < rb.length; i++) {
    ctx.strokeStyle = rb[i]; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(690, GY + 6, 168 - i * 3.4, Math.PI * 1.12, Math.PI * 1.86);
    ctx.stroke();
  }
  ctx.restore();

  // 老猴 + 小猴们
  ctx.save();
  ctx.globalAlpha = 0.2; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(215, GY + 8, 22, 6, 0, 0, TAU); ctx.fill();
  ctx.restore();
  drawElderArt(ctx, 215, GY, t, 0.3);
  drawKidArt(ctx, 120, GY + 4, 1.15, t, 0.4, false);
  drawKidArt(ctx, 280, GY + 6, 1.05, t, 1.6, false);
  drawKidArt(ctx, 345, GY + 8, 1.0, t, 2.7, false);

  // 问号（老猴疑惑）
  ctx.save();
  const qb = Math.sin(t * 2.4) * 3;
  ctx.translate(196, GY - 118 + qb);
  ctx.rotate(Math.sin(t * 1.8) * 0.08);
  ctx.font = `800 32px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.strokeStyle = 'rgba(40,24,8,0.85)'; ctx.lineWidth = 7;
  ctx.strokeText('?', 0, 0);
  ctx.fillStyle = '#FFF6C8';
  ctx.fillText('?', 0, 0);
  ctx.restore();

  // 花瓣 + 前景草
  scenePetals(ctx, t, 16, '#FFE3EE');
  sceneFgGrass(ctx, t, GY);
}

function drawEntities(ctx, world, t) {
  const cam = world.cam.x;
  for (const m of world.movers) E.drawMover(ctx, m, t, cam);
  for (const e of world.entities) {
    if (e.kind === 'deco') continue;
    const margin = e.kind === 'goal' ? 200 : 80;
    if (e.x + e.w < cam - margin || e.x > cam + W + margin) continue;
    switch (e.kind) {
      case 'walker': E.drawWalker(ctx, e, t, cam); break;
      case 'flyer': E.drawFlyer(ctx, e, t, cam); break;
      case 'peach': E.drawPeach(ctx, e, t, cam); break;
      case 'jade': E.drawJade(ctx, e, t, cam); break;
      case 'heart': E.drawHeartPickup(ctx, e, t, cam); break;
      case 'crate': E.drawCrate(ctx, e, t, cam); break;
      case 'checkpoint': E.drawCheckpoint(ctx, e, t, cam); break;
      case 'goal': E.drawGoal(ctx, e, t, cam); break;
      case 'sign': E.drawSign(ctx, e, t, cam); break;
      case 'npc': E.drawNpc(ctx, e, t, cam, world); break;
      case 'player': E.drawPlayer(ctx, e, t, cam); break;
    }
  }
  if (world.player) E.drawPlayer(ctx, world.player, t, cam);
}

/* ---------- 结局幕 1：一跃入洞 ---------- */
function drawLeapScene(ctx, t, prog) {
  const GY = 424;
  drawMountainBg(ctx, t, 420);
  ctx.fillStyle = '#5B7F52';
  ctx.beginPath();
  ctx.moveTo(-20, H);
  ctx.lineTo(-20, GY - 30);
  ctx.quadraticCurveTo(240, GY - 60, 520, GY - 8);
  ctx.quadraticCurveTo(800, GY + 26, W + 20, GY - 20);
  ctx.lineTo(W + 20, H);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4A6B44';
  ctx.beginPath();
  ctx.moveTo(-20, H);
  ctx.lineTo(-20, GY + 10);
  ctx.quadraticCurveTo(300, GY - 12, 600, GY + 14);
  ctx.quadraticCurveTo(820, GY + 34, W + 20, GY + 4);
  ctx.lineTo(W + 20, H);
  ctx.closePath();
  ctx.fill();
  // 崖上观战的猴群（放在文字条压不到的高处）
  ctx.fillStyle = '#557C4C';
  ctx.beginPath();
  ctx.moveTo(60, 392);
  ctx.quadraticCurveTo(200, 330, 420, 384);
  ctx.lineTo(420, 400);
  ctx.lineTo(60, 400);
  ctx.closePath();
  ctx.fill();
  drawKidArt(ctx, 118, 376, 1.05, t, 0.3, true);
  drawKidArt(ctx, 176, 378, 1.0, t, 1.5, true);
  drawElderArt(ctx, 240, 382, t, 0.6);
  // 瀑布 + 洞门
  drawWaterfallScene(ctx, 700, GY + 6, 280, 330, t, true);
  // 石猴：闭眼纵身，落进水帘里
  const arc = Math.min(1, prog * 1.15 + 0.06);
  const px = 360 + arc * 330;
  const py = GY - 54 - Math.sin(arc * Math.PI) * 150;
  const tuck = arc < 0.5 ? arc * 2 : (1 - arc) * 1.2;
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(0.35 + tuck * 1.6);
  ctx.scale(2.2, 2.2);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: false, vy: arc < 0.5 ? -80 : 90, forceAng: -0.3, blink: 1, form: { armor: false, staff: false, cloud: false } }), t);
  ctx.restore();
  // 入帘时的水花
  if (arc > 0.62) {
    const k = (arc - 0.62) / 0.38;
    for (let i = 0; i < 14; i++) {
      const a = -Math.PI / 2 + (i - 6.5) * 0.2;
      const r0 = 20 + k * 60;
      ctx.strokeStyle = `rgba(232,252,255,${0.75 * (1 - k * 0.7)})`;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(690 + Math.cos(a) * r0, GY - 70 + Math.sin(a) * r0);
      ctx.lineTo(690 + Math.cos(a) * (r0 + 22), GY - 70 + Math.sin(a) * (r0 + 22));
      ctx.stroke();
    }
    for (let i = 0; i < 8; i++) {
      const a = -Math.PI / 2 + (i - 3.5) * 0.34;
      const rr2 = 24 + k * 86;
      ctx.fillStyle = `rgba(236,252,255,${0.8 * (1 - k)})`;
      ctx.beginPath();
      ctx.arc(690 + Math.cos(a) * rr2, GY - 70 + Math.sin(a) * rr2 + k * k * 60, 3.4 - k * 1.6, 0, TAU);
      ctx.fill();
    }
  }
}

/* ---------- 结局幕 2：洞天福地 ---------- */
function drawCaveInsideScene(ctx, t, prog) {
  const GY = 424;
  drawCaveBackdrop(ctx, t, GY);
  drawCaveProps(ctx, t, GY);
  ctx.save();
  ctx.translate(706, GY - 8);
  ctx.scale(2.5, 2.5);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, forceAng: -1.35, form: { armor: false, staff: false, cloud: false } }), t);
  ctx.restore();
  for (let i = 0; i < 6; i++) {
    const ph = (t * 0.7 + i * 0.17) % 1;
    ctx.fillStyle = `rgba(200,240,255,${0.7 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(700 + Math.sin(i * 2.1) * 26, GY - 96 + ph * 62, 2.4, 0, TAU);
    ctx.fill();
  }
  drawKidArt(ctx, 190, GY + 4, 1.25, t, 0.2, true);
  drawKidArt(ctx, 258, GY + 8, 1.08, t, 1.2, true);
  drawKidArt(ctx, 326, GY + 6, 1.14, t, 2.2, true);
  drawElderArt(ctx, 398, GY, t, 0.5);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(706, GY - 90, 8, 706, GY - 90, 220);
  g.addColorStop(0, `rgba(255,238,170,${0.3 + Math.sin(t * 1.6) * 0.06})`);
  g.addColorStop(1, 'rgba(255,238,170,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(706, GY - 90, 220, 0, TAU);
  ctx.fill();
  ctx.restore();
  for (let i = 0; i < 10; i++) {
    const ph = (t * 0.4 + i * 0.1) % 1;
    ctx.globalAlpha = (1 - ph) * 0.85;
    sparkle(ctx, 556 + i * 26, GY - 70 - ph * 120, 5 - ph * 2.5, '#FFF2C0');
  }
  ctx.globalAlpha = 1;
}

export const art = {
  name: 'mountain',
  music: 'huaguo',
  staticTiles: true,
  drawBackground: drawMountainBg,
  drawTiles: drawMountainTiles,
  drawDecos: drawMountainDecos,
  drawEntities,
  scenes: {
    chaos: drawChaosScene,
    split: drawSplitScene,
    fourlands: drawFourLandsScene,
    huaguo: drawHuaguoScene,
    birth: sceneBirth,
    troop: sceneTroop,
    waterfall: sceneWaterfall,
    leap: drawLeapScene,
    caveInside: drawCaveInsideScene,
  },
};


