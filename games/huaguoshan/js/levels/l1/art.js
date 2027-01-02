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
  const CX = 512, CY = 238;

  /* ---- 底：不可测的深渊 ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#04050C');
  g.addColorStop(0.42, '#0A0F1E');
  g.addColorStop(0.72, '#131A2E');
  g.addColorStop(1, '#05060D');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  /* ---- 化不开的墨云（大团，模糊） ---- */
  ctx.save();
  ctx.filter = 'blur(28px)';
  for (let i = 0; i < 10; i++) {
    const sd = hash(i, 41);
    const bx = 90 + hash(i, 17) * (W - 180) + Math.sin(t * 0.12 + i * 1.3) * 90;
    const by = 60 + hash(i, 23) * 300 + Math.cos(t * 0.09 + i * 1.7) * 56;
    const r = 190 + sd * 180;
    const rg = ctx.createRadialGradient(bx, by, 6, bx, by, r);
    rg.addColorStop(0, 'rgba(64,82,138,0.58)');
    rg.addColorStop(0.48, 'rgba(34,46,84,0.34)');
    rg.addColorStop(1, 'rgba(10,14,26,0)');
    ctx.fillStyle = rg;
    ctx.beginPath(); ctx.arc(bx, by, r, 0, TAU); ctx.fill();
    for (let k = 0; k < 2; k++) {
      const ox = Math.cos(i * 2.1 + k * 2.4) * r * 0.44;
      const oy = Math.sin(i * 1.3 + k * 1.9) * r * 0.32;
      const rg2 = ctx.createRadialGradient(bx + ox, by + oy, 4, bx + ox, by + oy, r * 0.56);
      rg2.addColorStop(0, 'rgba(46,60,102,0.32)');
      rg2.addColorStop(1, 'rgba(12,16,30,0)');
      ctx.fillStyle = rg2;
      ctx.beginPath(); ctx.arc(bx + ox, by + oy, r * 0.56, 0, TAU); ctx.fill();
    }
  }
  ctx.restore();

  /* ---- 混沌之气：三条对数螺旋云臂（缓缓旋转，带墨笔颗粒） ---- */
  ctx.save();
  ctx.filter = 'blur(7px)';
  ctx.lineCap = 'round';
  for (let arm = 0; arm < 3; arm++) {
    const base = t * 0.13 + arm * (TAU / 3);
    for (let k = 0; k < 22; k++) {
      const a0 = base + k * 0.30;
      const a1 = a0 + 0.34;
      const r0 = 46 + k * 17, r1 = 46 + (k + 1) * 17;
      const x0 = CX + Math.cos(a0) * r0, y0 = CY + Math.sin(a0) * r0 * 0.50;
      const x1 = CX + Math.cos(a1) * r1, y1 = CY + Math.sin(a1) * r1 * 0.50;
      const warm = 1 - Math.min(1, k / 14);
      const al = (0.16 + 0.24 * warm) * (1 - Math.min(1, k / 21) * 0.55);
      ctx.strokeStyle = `rgba(${Math.round(112 + 128 * warm)},${Math.round(140 + 52 * warm)},${Math.round(206 - 62 * warm)},${al.toFixed(3)})`;
      ctx.lineWidth = 26 - k * 0.6;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo((x0 + x1) / 2 + Math.sin(a0) * 16, (y0 + y1) / 2 - Math.cos(a0) * 16, x1, y1);
      ctx.stroke();
    }
  }
  // 墨笔颗粒（沿螺旋分布，强化"云气"不是光带）
  for (let i = 0; i < 150; i++) {
    const arm = i % 3;
    const base = t * 0.13 + arm * (TAU / 3);
    const k = (i * 0.37) % 22;
    const a = base + k * 0.30 + (i % 7) * 0.05;
    const rad = 46 + k * 17 + Math.sin(i * 2.7) * 14;
    const x = CX + Math.cos(a) * rad, y = CY + Math.sin(a) * rad * 0.50 + Math.cos(i * 1.9) * 8;
    ctx.fillStyle = `rgba(${i % 3 ? 168 : 220},${i % 3 ? 178 : 190},${i % 3 ? 224 : 214},${(0.06 + (i % 5) * 0.03).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(x, y, 5 + (i % 4) * 3.4, 0, TAU); ctx.fill();
  }
  ctx.restore();

  /* ---- 混沌如鸡子：裹着混沌的卵膜 ---- */
  const pulse = 0.55 + Math.sin(t * 1.5) * 0.2;
  // 外晕（暖）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const halo = ctx.createRadialGradient(CX, CY, 20, CX, CY, 290);
  halo.addColorStop(0, `rgba(255,216,140,${(0.42 * pulse).toFixed(3)})`);
  halo.addColorStop(0.40, `rgba(196,134,60,${(0.20 * pulse).toFixed(3)})`);
  halo.addColorStop(1, 'rgba(90,60,26,0)');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(CX, CY, 290, 0, TAU); ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(CX, CY);
  ctx.rotate(-0.14);
  const EW = 146, EH = 120;

  // 膜内体（半透明，中心亮）
  ctx.save();
  ctx.filter = 'blur(1.5px)';
  ctx.beginPath(); ctx.ellipse(0, 0, EW, EH, 0, 0, TAU);
  const eg = ctx.createRadialGradient(-26, -30, 6, 0, 0, EH * 1.5);
  eg.addColorStop(0, `rgba(255,244,206,${(0.46 + pulse * 0.30).toFixed(3)})`);
  eg.addColorStop(0.34, 'rgba(214,158,80,0.34)');
  eg.addColorStop(0.72, 'rgba(92,62,30,0.32)');
  eg.addColorStop(1, 'rgba(20,16,24,0.5)');
  ctx.fillStyle = eg; ctx.fill();
  ctx.restore();

  // 膜（不闭合的软弧，粗细/透明度不一，带呼吸）
  ctx.save();
  ctx.filter = 'blur(3px)';
  ctx.lineCap = 'round';
  const arcs = [
    [0.10, 1.42, 4.6, 0.42], [1.52, 2.72, 3.2, 0.30], [2.86, 4.28, 5.2, 0.36],
    [4.40, 5.62, 2.8, 0.24], [5.72, 6.62, 3.8, 0.30],
  ];
  for (let i = 0; i < arcs.length; i++) {
    const [a0, a1, lw, al] = arcs[i];
    const breath = 1 + Math.sin(t * 1.3 + i * 1.1) * 0.014;
    ctx.beginPath();
    ctx.ellipse(0, 0, (EW + 2) * breath, (EH + 2) * breath, 0, a0, a1);
    ctx.strokeStyle = `rgba(255,232,178,${(al * (0.8 + pulse * 0.4)).toFixed(3)})`;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
  ctx.restore();

  // 膜内的两团"未分之气"：一暖一冷，互相吞抱、缠绕（不是太极符号）
  ctx.save();
  ctx.beginPath(); ctx.ellipse(0, 0, EW - 10, EH - 10, 0, 0, TAU); ctx.clip();
  ctx.rotate(t * 0.10);
  ctx.filter = 'blur(14px)';
  for (const [ang, rr, col] of [[0.0, 62, 'rgba(255,236,190,0.55)'], [Math.PI * 0.92, 66, 'rgba(18,20,36,0.72)'],
                                [Math.PI * 0.48, 44, 'rgba(255,222,154,0.34)'], [Math.PI * 1.44, 46, 'rgba(26,28,48,0.5)']]) {
    const bx = Math.cos(ang) * 44, by = Math.sin(ang) * 32;
    for (let q = 0; q < 3; q++) {
      const ox = bx + Math.cos(ang + q * 2.1) * rr * 0.34;
      const oy = by + Math.sin(ang + q * 2.1) * rr * 0.26;
      const g2 = ctx.createRadialGradient(ox, oy, 4, ox, oy, rr);
      g2.addColorStop(0, col);
      g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g2;
      ctx.beginPath(); ctx.arc(ox, oy, rr, 0, TAU); ctx.fill();
    }
  }
  ctx.restore();

  // 将分未分的交界：几道缓慢游走的细丝（气被撕开一线的感觉）
  ctx.save();
  ctx.beginPath(); ctx.ellipse(0, 0, EW - 14, EH - 14, 0, 0, TAU); ctx.clip();
  ctx.filter = 'blur(4px)';
  ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const a = t * 0.22 + i * 1.26;
    ctx.beginPath();
    ctx.ellipse(Math.cos(a) * 10, Math.sin(a) * 8, 78, 44, a, 0.2, 1.9);
    ctx.strokeStyle = `rgba(255,244,206,${(0.10 + 0.16 * Math.abs(Math.sin(t * 0.9 + i))).toFixed(3)})`;
    ctx.lineWidth = 5;
    ctx.stroke();
  }
  ctx.restore();

  // 微涡核（一点暖光，脉动）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const core = ctx.createRadialGradient(0, 0, 1, 0, 0, 40 + Math.sin(t * 1.6) * 6);
  core.addColorStop(0, `rgba(255,252,232,${(0.86 + pulse * 0.14).toFixed(3)})`);
  core.addColorStop(0.30, `rgba(255,226,152,${(0.42 * pulse).toFixed(3)})`);
  core.addColorStop(1, 'rgba(255,214,130,0)');
  ctx.fillStyle = core;
  ctx.beginPath(); ctx.arc(0, 0, 44, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.restore();

  /* ---- 膜缝里漏出的光（少而柔，不是星芒） ---- */
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.filter = 'blur(8px)';
  ctx.translate(CX, CY);
  ctx.rotate(t * 0.05);
  for (let i = 0; i < 4; i++) {
    ctx.rotate(TAU / 4);
    const len = 250 + (i % 2) * 70 + Math.sin(t * 0.9 + i) * 18;
    const lg = ctx.createLinearGradient(140, 0, len, 0);
    lg.addColorStop(0, `rgba(255,232,168,${(0.16 + pulse * 0.10).toFixed(3)})`);
    lg.addColorStop(1, 'rgba(255,220,140,0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(140, -22);
    ctx.lineTo(len, -46);
    ctx.lineTo(len, 46);
    ctx.lineTo(140, 22);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  /* ---- 浮尘（沿螺旋缓慢绕行 + 闪烁） ---- */
  for (let i = 0; i < 110; i++) {
    const sd = hash(i, 3);
    const ang = hash(i, 7) * TAU + t * (0.05 + sd * 0.09);
    const rad = 80 + hash(i, 11) * 520;
    const x = CX + Math.cos(ang) * rad;
    const y = CY + Math.sin(ang) * rad * 0.55;
    if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue;
    const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * (1 + sd * 2.4) + i));
    const near = 1 - Math.min(1, rad / 600);
    ctx.fillStyle = `rgba(${232 - near * 20},${214 + near * 16},${176 + near * 20},${((0.08 + sd * 0.22) * tw).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(x, y, 0.7 + sd * 1.8, 0, TAU); ctx.fill();
  }

  /* ---- 远一点的星点（像还没长成的星） ---- */
  for (let i = 0; i < 46; i++) {
    const x = hash(i, 61) * W, y = hash(i, 67) * H;
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (0.6 + (i % 4) * 0.4) + i));
    const d2 = Math.hypot(x - CX, y - CY) / 620;
    ctx.fillStyle = `rgba(214,228,255,${((0.06 + 0.30 * tw) * (0.35 + d2)).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(x, y, 0.8 + (i % 3) * 0.5, 0, TAU); ctx.fill();
  }

  /* ---- 暗角 ---- */
  const vg = ctx.createRadialGradient(CX, CY, 120, CX, CY, 620);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(0.62, 'rgba(0,0,0,0.34)');
  vg.addColorStop(1, 'rgba(0,0,0,0.86)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
}

function drawSplitScene(ctx, t, prog) {
  const SPLIT = 252;          // 天地分界
  const RIFT = 664;           // 裂缝（斧劈处）x
  const k = Math.min(1, Math.max(0.06, prog * 1.25 + 0.12));

  /* ---------- 天（清者上升） ---------- */
  const sg = ctx.createLinearGradient(0, 0, 0, SPLIT);
  sg.addColorStop(0, '#050A1A');
  sg.addColorStop(0.5, '#12304F');
  sg.addColorStop(1, '#3B6490');
  ctx.fillStyle = sg;
  ctx.fillRect(0, 0, W, SPLIT);
  // 星
  for (let i = 0; i < 130; i++) {
    const sd = hash(i, 21);
    const x = hash(i, 17) * W;
    const y = hash(i, 23) * (SPLIT - 16);
    const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * (1 + sd * 2) + i));
    ctx.fillStyle = `rgba(226,238,255,${((0.18 + sd * 0.62) * tw * k).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(x, y, 0.7 + sd * 1.6, 0, TAU); ctx.fill();
  }
  // 上升的清气（流带）
  ctx.save();
  for (let i = 0; i < 9; i++) {
    const bx = 80 + i * 108 + Math.sin(t * 0.5 + i) * 16;
    const ph = (t * 0.16 + i * 0.11) % 1;
    const y = SPLIT - 20 - ph * (SPLIT - 30);
    const g = ctx.createLinearGradient(0, y + 70, 0, y - 40);
    g.addColorStop(0, 'rgba(190,230,255,0)');
    g.addColorStop(0.5, `rgba(190,230,255,${(0.16 * (1 - ph * 0.4)).toFixed(3)})`);
    g.addColorStop(1, 'rgba(210,240,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(bx, y, 46 + (i % 3) * 16, 62, 0, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
  // 初生的日月
  const sunA = Math.min(1, prog * 1.4);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sunx = 878, suny = 78;
  const srg = ctx.createRadialGradient(sunx, suny, 4, sunx, suny, 150);
  srg.addColorStop(0, `rgba(255,238,178,${(0.76 * sunA).toFixed(3)})`);
  srg.addColorStop(0.4, `rgba(255,196,96,${(0.26 * sunA).toFixed(3)})`);
  srg.addColorStop(1, 'rgba(255,196,96,0)');
  ctx.fillStyle = srg;
  ctx.beginPath(); ctx.arc(sunx, suny, 150, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.arc(sunx, suny, 22, 0, TAU);
  ctx.fillStyle = `rgba(255,249,218,${(0.6 + 0.4 * sunA).toFixed(3)})`; ctx.fill();
  // 月（左侧，半明）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const mg0 = ctx.createRadialGradient(150, 78, 4, 150, 78, 90);
  mg0.addColorStop(0, `rgba(214,232,255,${(0.5 * sunA).toFixed(3)})`);
  mg0.addColorStop(1, 'rgba(200,224,255,0)');
  ctx.fillStyle = mg0;
  ctx.beginPath(); ctx.arc(150, 78, 90, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.arc(150, 78, 17, 0, TAU);
  ctx.fillStyle = 'rgba(226,238,252,0.92)'; ctx.fill();
  ctx.beginPath(); ctx.arc(143, 73, 15, 0, TAU);
  ctx.fillStyle = '#0B1730'; ctx.fill();

  /* ---------- 地（浊者下沉） ---------- */
  const eg = ctx.createLinearGradient(0, SPLIT, 0, H);
  eg.addColorStop(0, '#6B4A2A');
  eg.addColorStop(0.4, '#3E2A1C');
  eg.addColorStop(1, '#120D0A');
  ctx.fillStyle = eg;
  ctx.fillRect(0, SPLIT, W, H - SPLIT);
  // 下沉的浊气（暗色团块向下）
  ctx.save();
  for (let i = 0; i < 8; i++) {
    const bx = 60 + i * 122 + Math.sin(t * 0.4 + i * 1.4) * 22;
    const ph = (t * 0.12 + i * 0.13) % 1;
    const y = SPLIT + 30 + ph * 180;
    const g = ctx.createLinearGradient(0, y - 60, 0, y + 60);
    g.addColorStop(0, 'rgba(40,24,12,0)');
    g.addColorStop(0.5, `rgba(30,18,10,${(0.34 * (1 - ph * 0.5)).toFixed(3)})`);
    g.addColorStop(1, 'rgba(30,18,10,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(bx, y, 54 + (i % 3) * 18, 40, 0, 0, TAU); ctx.fill();
  }
  ctx.restore();
  // 山（低多边形 + 朝向裂缝的受光面）
  const mts = [
    [30, 300, 150, 98], [170, 336, 236, 72], [300, 322, 418, 118],
    [430, 356, 520, 82], [756, 344, 878, 106], [880, 362, 1010, 80],
  ];
  for (let i = 0; i < mts.length; i++) {
    const [x0, x1, px, ph] = mts[i];
    const baseY = SPLIT + 100;
    ctx.beginPath();
    ctx.moveTo(x0, baseY);
    ctx.lineTo(x0 + (x1 - x0) * 0.42, baseY - ph * 0.62);
    ctx.lineTo(x0 + (x1 - x0) * 0.52, baseY - ph);
    ctx.lineTo(x0 + (x1 - x0) * 0.62, baseY - ph * 0.7);
    ctx.lineTo(x0 + (x1 - x0) * 0.78, baseY - ph * 0.5);
    ctx.lineTo(x1, baseY);
    ctx.closePath();
    ctx.fillStyle = i % 2 ? '#48301E' : '#553A24';
    ctx.fill();
    ctx.strokeStyle = 'rgba(20,12,6,0.7)'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = 'rgba(255,198,124,0.2)';
    ctx.beginPath();
    ctx.moveTo(x0 + (x1 - x0) * 0.52, baseY - ph);
    ctx.lineTo(x0 + (x1 - x0) * 0.62, baseY - ph * 0.7);
    ctx.lineTo(x0 + (x1 - x0) * 0.55, baseY);
    ctx.closePath(); ctx.fill();
  }
  // 地面受光带（裂缝的暖光洒在地上）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const gl = ctx.createRadialGradient(RIFT, SPLIT, 6, RIFT, SPLIT, 300);
  gl.addColorStop(0, `rgba(255,214,130,${(0.34 + Math.sin(t * 2.2) * 0.06).toFixed(3)})`);
  gl.addColorStop(1, 'rgba(255,200,110,0)');
  ctx.fillStyle = gl;
  ctx.beginPath(); ctx.ellipse(RIFT, SPLIT + 8, 320, 110, 0, 0, TAU); ctx.fill();
  ctx.restore();

  /* ---------- 裂缝 + 冲天的光 ---------- */
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const beamW = 42 + Math.sin(t * 3) * 8;
  const bg = ctx.createLinearGradient(RIFT - beamW, 0, RIFT + beamW, 0);
  bg.addColorStop(0, 'rgba(255,236,170,0)');
  bg.addColorStop(0.5, 'rgba(255,248,214,0.86)');
  bg.addColorStop(1, 'rgba(255,236,170,0)');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(RIFT - beamW * 0.5, -10);
  ctx.lineTo(RIFT + beamW * 0.5, -10);
  ctx.lineTo(RIFT + beamW, SPLIT + 130);
  ctx.lineTo(RIFT - beamW, SPLIT + 130);
  ctx.closePath(); ctx.fill();
  // 核心细亮线
  ctx.strokeStyle = 'rgba(255,255,240,0.95)'; ctx.lineWidth = 5 + Math.sin(t * 5) * 1.6;
  ctx.beginPath(); ctx.moveTo(RIFT, -10); ctx.lineTo(RIFT - 4, SPLIT + 120); ctx.stroke();
  // 放射光线
  for (let i = 0; i < 16; i++) {
    const a = -Math.PI * 0.5 + (i - 7.5) * 0.16;
    const len = 170 + ((i * 37) % 5) * 26 + Math.sin(t * 2 + i) * 12;
    const g = ctx.createLinearGradient(RIFT, SPLIT + 40, RIFT + Math.cos(a) * len, SPLIT + 40 + Math.sin(a) * len);
    g.addColorStop(0, 'rgba(255,246,196,0.42)');
    g.addColorStop(1, 'rgba(255,240,180,0)');
    ctx.strokeStyle = g; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(RIFT, SPLIT + 40);
    ctx.lineTo(RIFT + Math.cos(a) * len, SPLIT + 40 + Math.sin(a) * len);
    ctx.stroke();
  }
  ctx.restore();

  // 冲击波环（每 2.4s 一圈）
  for (let i = 0; i < 2; i++) {
    const ph = (t * 0.5 + i * 0.5) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.55;
    ctx.strokeStyle = 'rgba(255,238,182,0.9)';
    ctx.lineWidth = 4 - ph * 2.6;
    ctx.beginPath();
    ctx.ellipse(RIFT, SPLIT + 40, 30 + ph * 280, 12 + ph * 96, 0, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }

  // 碎石（被震飞，旋转）
  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.34 + i * 0.045) % 1;
    const dir = i % 2 ? 1 : -1;
    const x = RIFT + dir * (24 + ph * (120 + (i * 53) % 160));
    const y = SPLIT + 34 - ph * 60 + ph * ph * 210 + ((i * 29) % 40);
    const sz = 5 + (i % 4) * 3;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ph * 8 + i);
    ctx.globalAlpha = 1 - ph * 0.7;
    ctx.beginPath();
    ctx.moveTo(-sz, -sz * 0.5); ctx.lineTo(sz * 0.8, -sz * 0.7);
    ctx.lineTo(sz, sz * 0.5); ctx.lineTo(-sz * 0.6, sz * 0.8);
    ctx.closePath();
    ctx.fillStyle = i % 3 ? '#4A3320' : '#6B4A2A'; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.restore();
  }
  ctx.globalAlpha = 1;

  /* ---------- 盘古（剪影 + 金边逆光 + 挥斧） ---------- */
  ctx.save();
  // 整体动态：斧从右上劈下
  const swing = 0.34 + Math.sin(t * 1.6) * 0.06;
  ctx.translate(RIFT - 96, SPLIT + 112);
  ctx.scale(1.42, 1.42);
  ctx.rotate(-0.05);

  // 腿（粗壮，弓步）
  for (const [hx, t1, bend, foot] of [[-9, -0.30, 0.30, -20], [11, 0.42, 0.24, 26]]) {
    const kx = hx + Math.sin(t1) * 22, ky = -30 + Math.cos(t1) * 22;
    const a2 = t1 - bend;
    const ax = kx + Math.sin(a2) * 21, ay = ky + Math.cos(a2) * 21;
    ctx.strokeStyle = '#0B0A10'; ctx.lineCap = 'round';
    ctx.lineWidth = 17;
    ctx.beginPath(); ctx.moveTo(hx, -30); ctx.lineTo(kx, ky); ctx.stroke();
    ctx.lineWidth = 14;
    ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(ax, ay); ctx.stroke();
    // 足
    ctx.beginPath(); ctx.ellipse(ax + foot * 0.14, ay + 2, 11, 5.4, 0, 0, TAU); ctx.fillStyle = '#0B0A10'; ctx.fill();
    // 逆光金边（面向裂缝的一侧）
    ctx.strokeStyle = 'rgba(255,222,150,0.85)'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(ax, ay); ctx.stroke();
  }
  // 躯干（宽肩窄腰的剪影）
  ctx.beginPath();
  ctx.moveTo(-16, -28);
  ctx.quadraticCurveTo(-22, -62, -8, -78);
  ctx.quadraticCurveTo(0, -84, 10, -78);
  ctx.quadraticCurveTo(24, -62, 18, -28);
  ctx.quadraticCurveTo(0, -22, -16, -28);
  ctx.closePath();
  ctx.fillStyle = '#0B0A10'; ctx.fill();
  // 兽皮裙
  for (let i = 0; i < 6; i++) {
    const fx = -14 + i * 5.2;
    ctx.beginPath();
    ctx.moveTo(fx, -26); ctx.lineTo(fx + 2.6, -8 - (i % 2) * 4); ctx.lineTo(fx + 5.4, -26);
    ctx.closePath(); ctx.fillStyle = '#161320'; ctx.fill();
  }
  // 胸腹逆光边
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = 'rgba(255,226,158,0.75)'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(10, -76); ctx.quadraticCurveTo(23, -60, 18, -30);
  ctx.stroke();
  ctx.restore();
  // 头发（披散）
  ctx.beginPath();
  ctx.moveTo(-9, -84);
  ctx.quadraticCurveTo(-24, -74, -27, -52);
  ctx.quadraticCurveTo(-16, -62, -8, -70);
  ctx.closePath(); ctx.fillStyle = '#0B0A10'; ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -88, 11.5, 0, TAU); ctx.fillStyle = '#0B0A10'; ctx.fill();
  // 发髻
  ctx.beginPath(); ctx.arc(2, -99, 5.2, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,224,156,0.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -88, 11.5, -Math.PI * 0.42, Math.PI * 0.30); ctx.stroke();
  // 面部剪影的侧脸（眉骨 + 鼻 + 下颌）
  ctx.beginPath();
  ctx.moveTo(6, -92); ctx.lineTo(13, -88); ctx.lineTo(9, -84);
  ctx.lineTo(12, -80); ctx.lineTo(6, -76); ctx.closePath();
  ctx.fillStyle = '#0B0A10'; ctx.fill();

  // 手臂 + 巨斧（右手挥出）
  const shx = 16, shy = -72;
  const ax2 = shx + Math.cos(swing) * 26, ay2 = shy - Math.sin(swing) * 12 + 6;
  // 上臂
  ctx.strokeStyle = '#0B0A10'; ctx.lineWidth = 15; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(shx, shy); ctx.lineTo(ax2, ay2); ctx.stroke();
  // 斧柄（从手向右上）
  ctx.save();
  ctx.translate(ax2, ay2);
  ctx.rotate(-0.62);
  ctx.strokeStyle = '#0B0A10'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(0, 16); ctx.lineTo(0, -62); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,224,156,0.55)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(3, 10); ctx.lineTo(3, -58); ctx.stroke();
  // 斧头（宽刃弯月）
  ctx.beginPath();
  ctx.moveTo(-2, -58);
  ctx.quadraticCurveTo(30, -70, 36, -34);
  ctx.quadraticCurveTo(20, -30, 4, -38);
  ctx.closePath();
  ctx.fillStyle = '#0B0A10'; ctx.fill();
  // 斧刃逆光
  ctx.strokeStyle = 'rgba(255,232,172,0.9)'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(10, -62);
  ctx.quadraticCurveTo(31, -64, 36, -34);
  ctx.stroke();
  ctx.restore();
  // 左手（前伸扶柄）
  ctx.strokeStyle = '#0B0A10'; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(4, -68); ctx.lineTo(ax2 - 10, ay2 + 16); ctx.stroke();
  // 肌肉逆光
  ctx.strokeStyle = 'rgba(255,224,156,0.6)'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(shx + 2, shy + 4); ctx.lineTo(ax2 - 2, ay2 - 2); ctx.stroke();
  ctx.restore();

  // 斧劈处的火花
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 12; i++) {
    const ph = (t * 1.2 + i * 0.083) % 1;
    const a = -1.2 + i * 0.22;
    const r = 18 + ph * 92;
    ctx.globalAlpha = (1 - ph) * 0.9;
    ctx.strokeStyle = '#FFF6D2'; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(RIFT + Math.cos(a) * r, SPLIT + 42 + Math.sin(a) * r * 0.8);
    ctx.lineTo(RIFT + Math.cos(a) * (r + 12), SPLIT + 42 + Math.sin(a) * (r + 12) * 0.8);
    ctx.stroke();
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

function drawFourLandsScene(ctx, t, prog) {
  const HZ = 300;          // 海平线
  const CX = 512;          // 须弥山（世界中心）

  /* ---- 天 ---- */
  const sky = ctx.createLinearGradient(0, 0, 0, HZ + 20);
  sky.addColorStop(0, '#0B1636');
  sky.addColorStop(0.42, '#1E3F72');
  sky.addColorStop(0.78, '#6C8FB4');
  sky.addColorStop(1, '#FFE2B0');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, HZ + 20);

  // 星（上半，越近地平越淡）
  for (let i = 0; i < 90; i++) {
    const x = hash(i, 41) * W;
    const y = hash(i, 47) * (HZ - 40);
    const fade = 1 - y / (HZ - 30);
    const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * (0.8 + (i % 5) * 0.3) + i));
    ctx.fillStyle = `rgba(226,240,255,${((0.25 + hash(i, 53) * 0.6) * tw * fade).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(x, y, 0.8 + hash(i, 59) * 1.5, 0, TAU); ctx.fill();
  }

  // 日（右上）与月（左上）——"日月星辰各归其位"
  const sx = 838, sy = 96;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sgl = ctx.createRadialGradient(sx, sy, 6, sx, sy, 170);
  sgl.addColorStop(0, 'rgba(255,246,206,0.92)');
  sgl.addColorStop(0.24, 'rgba(255,208,120,0.42)');
  sgl.addColorStop(1, 'rgba(255,200,110,0)');
  ctx.fillStyle = sgl;
  ctx.beginPath(); ctx.arc(sx, sy, 170, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.arc(sx, sy, 30, 0, TAU);
  ctx.fillStyle = '#FFF6D8'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,236,170,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  // 光芒（12 道，缓转）
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(t * 0.14);
  for (let i = 0; i < 12; i++) {
    ctx.rotate(TAU / 12);
    ctx.fillStyle = 'rgba(255,238,178,0.42)';
    ctx.beginPath();
    ctx.moveTo(34, -4); ctx.lineTo(56 + (i % 3) * 8, 0); ctx.lineTo(34, 4);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  const mx = 182, my = 86;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const mgl = ctx.createRadialGradient(mx, my, 4, mx, my, 120);
  mgl.addColorStop(0, 'rgba(214,232,255,0.5)');
  mgl.addColorStop(1, 'rgba(200,224,255,0)');
  ctx.fillStyle = mgl;
  ctx.beginPath(); ctx.arc(mx, my, 120, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.arc(mx, my, 26, 0, TAU);
  ctx.fillStyle = '#E6EEFF'; ctx.fill();
  ctx.beginPath(); ctx.arc(mx - 10 + Math.sin(t * 0.4) * 2, my - 6, 22, 0, TAU);
  ctx.fillStyle = '#17305A'; ctx.fill();

  // 云（低空，暖边）
  for (let i = 0; i < 7; i++) {
    const cx2 = ((i * 208 + t * 6) % (W + 320)) - 160;
    drawCloud(ctx, cx2, 168 + (i % 4) * 30, i % 2 ? 0.62 : 0.94, i % 3 ? 0.55 : 0.8);
  }

  /* ---- 海 ---- */
  const wg = ctx.createLinearGradient(0, HZ, 0, H);
  wg.addColorStop(0, '#8FBFD0');
  wg.addColorStop(0.16, '#3B84A8');
  wg.addColorStop(0.55, '#1B5A82');
  wg.addColorStop(1, '#0A2C46');
  ctx.fillStyle = wg;
  ctx.fillRect(0, HZ, W, H - HZ);
  // 波纹（越近越粗）
  for (let k = 0; k < 9; k++) {
    const y0 = HZ + 8 + k * k * 3.4 + k * 8;
    ctx.strokeStyle = `rgba(206,242,255,${(0.30 - k * 0.024).toFixed(3)})`;
    ctx.lineWidth = 1.4 + k * 0.24;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 14) {
      const y = y0 + Math.sin((x + t * (26 + k * 9)) * 0.016 + k) * (2.4 + k * 1.0);
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  /* ---- 须弥山（世界中心，金色阶梯山 + 光环 + 四海环） ---- */
  // 四海涟漪（一圈圈同心）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.28 + i * 0.33) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.42;
    ctx.strokeStyle = 'rgba(210,244,255,0.95)';
    ctx.lineWidth = 2.6 - ph;
    ctx.beginPath();
    ctx.ellipse(CX, HZ + 66, 90 + ph * 300, 22 + ph * 66, 0, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }
  // 须弥山体
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(CX - 74, HZ + 56);
  ctx.quadraticCurveTo(CX - 46, HZ + 20, CX - 40, HZ - 20);
  ctx.lineTo(CX - 26, HZ - 96);
  ctx.quadraticCurveTo(CX - 12, HZ - 140, CX, HZ - 156);
  ctx.quadraticCurveTo(CX + 12, HZ - 140, CX + 26, HZ - 96);
  ctx.lineTo(CX + 40, HZ - 20);
  ctx.quadraticCurveTo(CX + 46, HZ + 20, CX + 74, HZ + 56);
  ctx.quadraticCurveTo(CX, HZ + 84, CX - 74, HZ + 56);
  ctx.closePath();
  const mg = ctx.createLinearGradient(CX - 60, HZ - 150, CX + 70, HZ + 70);
  mg.addColorStop(0, '#F6E4B4'); mg.addColorStop(0.45, '#D4AE68'); mg.addColorStop(1, '#8A6A3A');
  ctx.fillStyle = mg; ctx.fill();
  ctx.strokeStyle = 'rgba(60,40,18,0.65)'; ctx.lineWidth = 2; ctx.stroke();
  // 阶梯层线 + 受光面
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(CX - 74, HZ + 56); ctx.quadraticCurveTo(CX - 46, HZ + 20, CX - 40, HZ - 20);
  ctx.lineTo(CX - 26, HZ - 96); ctx.quadraticCurveTo(CX - 12, HZ - 140, CX, HZ - 156);
  ctx.quadraticCurveTo(CX + 12, HZ - 140, CX + 26, HZ - 96); ctx.lineTo(CX + 40, HZ - 20);
  ctx.quadraticCurveTo(CX + 46, HZ + 20, CX + 74, HZ + 56);
  ctx.quadraticCurveTo(CX, HZ + 84, CX - 74, HZ + 56);
  ctx.closePath(); ctx.clip();
  ctx.strokeStyle = 'rgba(90,64,30,0.35)'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 6; i++) {
    const yy = HZ + 44 - i * 34;
    ctx.beginPath(); ctx.moveTo(CX - 80, yy); ctx.quadraticCurveTo(CX, yy - 16, CX + 80, yy); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,244,200,0.26)';
  ctx.beginPath(); ctx.moveTo(CX, HZ - 156); ctx.lineTo(CX - 30, HZ + 60); ctx.lineTo(CX, HZ + 78); ctx.closePath(); ctx.fill();
  ctx.restore();
  // 山顶天宫（很小，暗示忉利天）
  ctx.fillStyle = '#8A5A34';
  ctx.fillRect(CX - 9, HZ - 172, 18, 14);
  ctx.beginPath();
  ctx.moveTo(CX - 16, HZ - 172); ctx.quadraticCurveTo(CX, HZ - 190, CX + 16, HZ - 172); ctx.closePath();
  ctx.fillStyle = '#D94E3A'; ctx.fill();
  // 顶光
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const tg = ctx.createRadialGradient(CX, HZ - 178, 2, CX, HZ - 178, 96);
  tg.addColorStop(0, `rgba(255,246,204,${(0.5 + Math.sin(t * 1.6) * 0.1).toFixed(3)})`);
  tg.addColorStop(1, 'rgba(255,240,180,0)');
  ctx.fillStyle = tg; ctx.beginPath(); ctx.arc(CX, HZ - 178, 96, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.restore();
  // 名称牌
  landLabel(ctx, CX, HZ + 96, '须弥山', '#F2E2B8', 0.72);

  /* ---- 四大部洲（方位：东右 / 西左 / 南前下 / 北后上） ---- */
  const land = (cx2, cy2, w, pal, tier, seed) => {
    const relY = (cy2 - HZ) / (H - HZ);
    const sc = 0.66 + relY * 0.6;
    // 岛在水中的倒影/暗影
    ctx.save();
    ctx.globalAlpha = 0.3 * sc;
    ctx.fillStyle = '#04203A';
    ctx.beginPath(); ctx.ellipse(cx2, cy2 + 16 * sc, w * 1.04, 22 * sc, 0, 0, TAU); ctx.fill();
    ctx.restore();
    // 底座（上亮下暗）
    ctx.beginPath(); ctx.ellipse(cx2, cy2 + 12 * sc, w, 26 * sc, 0, 0, TAU);
    ctx.fillStyle = pal.rim; ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx2, cy2, w, 24 * sc, 0, 0, TAU);
    const bg2 = ctx.createLinearGradient(cx2 - w, cy2 - 24 * sc, cx2 + w, cy2 + 24 * sc);
    bg2.addColorStop(0, pal.top); bg2.addColorStop(1, pal.bot);
    ctx.fillStyle = bg2; ctx.fill();
    ctx.strokeStyle = pal.line; ctx.lineWidth = 1.8; ctx.stroke();
    // 山（多峰，右侧受光）
    const peaks = tier;
    for (let i = 0; i < peaks.length; i++) {
      const [ox, hw, ph] = peaks[i];
      const bx = cx2 + ox * sc;
      const by = cy2 - 4 * sc;
      ctx.beginPath();
      ctx.moveTo(bx - hw * sc, by);
      ctx.quadraticCurveTo(bx - hw * 0.4 * sc, by - ph * 0.6 * sc, bx, by - ph * sc);
      ctx.quadraticCurveTo(bx + hw * 0.4 * sc, by - ph * 0.6 * sc, bx + hw * sc, by);
      ctx.closePath();
      const pg2 = ctx.createLinearGradient(bx - hw * sc, by - ph * sc, bx + hw * sc, by);
      pg2.addColorStop(0, pal.mtnLit); pg2.addColorStop(1, pal.mtn);
      ctx.fillStyle = pg2; ctx.fill();
      ctx.strokeStyle = pal.line; ctx.lineWidth = 1.5; ctx.stroke();
      // 雪顶 / 高光
      if (pal.snow) {
        ctx.beginPath();
        ctx.moveTo(bx + hw * sc, by);
        ctx.quadraticCurveTo(bx + hw * 0.4 * sc, by - ph * 0.6 * sc, bx, by - ph * sc);
        ctx.quadraticCurveTo(bx + hw * 0.2 * sc, by - ph * 0.72 * sc, bx + hw * 0.62 * sc, by - ph * 0.26 * sc);
        ctx.quadraticCurveTo(bx + hw * 0.8 * sc, by - ph * 0.1 * sc, bx + hw * sc, by);
        ctx.closePath();
        ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fill();
      }
    }
    // 岛上小树（东/西）
    if (pal.trees) {
      for (let i = 0; i < 5; i++) {
        const tx2 = cx2 + (-w * 0.7 + i * w * 0.34 + Math.sin(seed + i) * 6) * sc;
        const ty2 = cy2 + (6 + (i % 2) * 6) * sc;
        ctx.fillStyle = pal.tree; 
        ctx.beginPath(); ctx.arc(tx2, ty2 - 8 * sc, 6 * sc, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(20,60,34,0.5)'; ctx.lineWidth = 1.2; ctx.stroke();
      }
    }
    return sc;
  };
  const P_DONG = { top: '#8FD46A', bot: '#3E8C4A', rim: '#265F3A', line: 'rgba(20,58,34,0.75)',
    mtn: '#3E8C52', mtnLit: '#8FD07A', trees: true, tree: '#3E9A5F' };
  const P_NAN  = { top: '#D8B87A', bot: '#96683C', rim: '#5C3E22', line: 'rgba(50,30,14,0.75)',
    mtn: '#8A6A3E', mtnLit: '#D8B478' };
  const P_XI   = { top: '#CFC77A', bot: '#6E8A4A', rim: '#3E5230', line: 'rgba(38,54,26,0.75)',
    mtn: '#5E7C46', mtnLit: '#C2C878', trees: true, tree: '#7A9A4E' };
  const P_BEI  = { top: '#E4F4FF', bot: '#A8C8E0', rim: '#6A8EA8', line: 'rgba(60,90,116,0.75)',
    mtn: '#7F9EB8', mtnLit: '#DCEFFF', snow: true };

  // 东胜神洲（右，焦点：最大、最亮）
  const dong = { x: 792, y: 392, w: 118 };
  land(dong.x, dong.y, dong.w, P_DONG, [[-58, 30, 54], [-16, 34, 84], [30, 30, 62], [66, 20, 40]], 1);
  // 焦点辉光（花果山仙石）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const fgl = ctx.createRadialGradient(dong.x - 12, dong.y - 84, 4, dong.x - 12, dong.y - 84, 92);
  fgl.addColorStop(0, `rgba(255,248,200,${(0.55 + Math.sin(t * 1.8) * 0.12).toFixed(3)})`);
  fgl.addColorStop(1, 'rgba(255,240,170,0)');
  ctx.fillStyle = fgl;
  ctx.beginPath(); ctx.arc(dong.x - 12, dong.y - 84, 92, 0, TAU); ctx.fill();
  // 仙石本体（小）
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(dong.x - 20, dong.y - 50); ctx.lineTo(dong.x - 16, dong.y - 72);
  ctx.lineTo(dong.x - 6, dong.y - 82); ctx.lineTo(dong.x + 6, dong.y - 76);
  ctx.lineTo(dong.x + 10, dong.y - 56); ctx.lineTo(dong.x + 2, dong.y - 46);
  ctx.closePath();
  ctx.fillStyle = '#FFF3C8'; ctx.fill();
  ctx.strokeStyle = 'rgba(120,90,30,0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.restore();

  // 西牛贺洲（左）
  land(250, 380, 106, P_XI, [[-52, 26, 62], [-12, 30, 78], [34, 26, 52]], 2);
  // 南赡部洲（前下）
  land(376, 434, 126, P_NAN, [[-58, 30, 60], [-14, 34, 86], [38, 28, 54], [70, 20, 32]], 3);
  // 北俱芦洲（后上，雪）
  land(660, 326, 78, P_BEI, [[-34, 18, 40], [-6, 22, 58], [28, 18, 38]], 4);

  // 名号牌
  landLabel(ctx, dong.x, dong.y - 86, '东胜神洲', '#FFE79A', 1.0);
  landLabel(ctx, 250, 380 - 82, '西牛贺洲', '#F6EEDC', 0.88);
  landLabel(ctx, 340, 322, '南赡部洲', '#F8EBD0', 0.92);
  landLabel(ctx, 660, 326 + 36, '北俱芦洲', '#E4F2FF', 0.82);

  /* ---- 左下角罗盘（东南西北） ---- */
  ctx.save();
  ctx.translate(96, 322);
  ctx.globalAlpha = 0.85;
  ctx.beginPath(); ctx.arc(0, 0, 30, 0, TAU);
  ctx.fillStyle = 'rgba(10,26,40,0.42)'; ctx.fill();
  ctx.strokeStyle = 'rgba(226,240,255,0.5)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(5, 0); ctx.lineTo(0, 22); ctx.lineTo(-5, 0);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,232,150,0.85)'; ctx.fill();
  ctx.strokeStyle = 'rgba(226,240,255,0.4)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.stroke();
  ctx.font = `700 12px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(240,248,255,0.9)';
  ctx.fillText('北', 0, -22);
  ctx.fillText('南', 0, 24);
  ctx.fillStyle = 'rgba(255,232,150,0.95)';
  ctx.fillText('东', 24, 0);
  ctx.fillText('西', -24, 0);
  ctx.restore();

  // 花瓣/光点
  scenePetals(ctx, t, 12, '#FFE8C8');
}

/* 名称牌：深色透明底 + 细描边文字（避免重描边锯齿） */
function landLabel(ctx, x, y, txt, col, sc) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sc, sc);
  ctx.font = `700 19px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width + 22;
  ctx.fillStyle = 'rgba(8,20,32,0.78)';
  ctx.beginPath();
  const h = 15;
  ctx.moveTo(-w / 2 + 7, -h); ctx.lineTo(w / 2 - 7, -h);
  ctx.quadraticCurveTo(w / 2, -h, w / 2, -h + 7);
  ctx.lineTo(w / 2, h - 7);
  ctx.quadraticCurveTo(w / 2, h, w / 2 - 7, h);
  ctx.lineTo(-w / 2 + 7, h);
  ctx.quadraticCurveTo(-w / 2, h, -w / 2, h - 7);
  ctx.lineTo(-w / 2, -h + 7);
  ctx.quadraticCurveTo(-w / 2, -h, -w / 2 + 7, -h);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,236,180,0.35)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = col;
  ctx.fillText(txt, 0, 1);
  ctx.restore();
}

function drawHuaguoScene(ctx, t, prog) {
  /* ---- 天 ---- */
  const sky = ctx.createLinearGradient(0, 0, 0, 360);
  sky.addColorStop(0, '#2E6FBE');
  sky.addColorStop(0.42, '#7FC0E6');
  sky.addColorStop(0.78, '#F7DDB4');
  sky.addColorStop(1, '#FFE9C0');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 360);

  // 朝阳
  const sx = 806, sy = 112;
  const sg = ctx.createRadialGradient(sx, sy, 6, sx, sy, 210);
  sg.addColorStop(0, 'rgba(255,252,232,1)');
  sg.addColorStop(0.22, 'rgba(255,232,168,0.55)');
  sg.addColorStop(1, 'rgba(255,226,150,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.arc(sx, sy, 210, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(sx, sy, 30, 0, TAU);
  ctx.fillStyle = '#FFF9E4'; ctx.fill();

  // 云（分层，远小近大）
  for (let i = 0; i < 8; i++) {
    const cx = ((i * 197 + t * 7) % (W + 340)) - 170;
    drawCloud(ctx, cx, 62 + (i % 4) * 44, i % 2 ? 0.62 : 0.92, i % 3 === 0 ? 0.78 : 0.6);
  }
  // 飞鸟
  ctx.strokeStyle = 'rgba(40,60,90,0.42)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const bx2 = ((i * 168 + t * 24) % (W + 200)) - 100;
    const by2 = 120 + (i % 3) * 34 + Math.sin(t * 0.9 + i) * 6;
    const flap = Math.sin(t * 6 + i * 1.3) * 3.4;
    ctx.beginPath();
    ctx.moveTo(bx2 - 7, by2 + flap);
    ctx.quadraticCurveTo(bx2 - 2.4, by2 - 3.4, bx2, by2);
    ctx.quadraticCurveTo(bx2 + 2.4, by2 - 3.4, bx2 + 7, by2 + flap);
    ctx.stroke();
  }

  // 远岛与远山（空气透视）
  ridge(ctx, 20, 350, 132, '#7FA9C6', 1.1, 0.0046, 0.52);
  ridge(ctx, -30, 358, 96, '#5E8E8C', 3.3, 0.0066, 0.62);
  // 远处小岛剪影
  ctx.fillStyle = 'rgba(58,96,104,0.55)';
  ctx.beginPath(); ctx.ellipse(190, 356, 70, 16, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(940, 358, 90, 18, 0, 0, TAU); ctx.fill();

  /* ---- 海 ---- */
  const wg = ctx.createLinearGradient(0, 344, 0, H);
  wg.addColorStop(0, '#57B6D2');
  wg.addColorStop(0.36, '#1E7AA0');
  wg.addColorStop(1, '#082B46');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 344, W, H - 344);
  // 海面波光（横向波纹，越远越细）
  for (let k = 0; k < 7; k++) {
    const y0 = 350 + k * 16 + k * k * 2.4;
    ctx.strokeStyle = `rgba(216,248,255,${(0.26 - k * 0.028).toFixed(3)})`;
    ctx.lineWidth = 2.2 - k * 0.18;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 16) {
      const y = y0 + Math.sin((x + t * 52) * 0.017 + k * 0.8) * (3.4 + k * 0.9);
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // 夕阳在海面的光柱（碎光）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 16; i++) {
    const px = 806 + Math.sin(t * 1.2 + i * 1.7) * (18 + i * 3.4);
    const py = 352 + i * 9.6;
    const w2 = 30 - i * 1.4;
    ctx.fillStyle = `rgba(255,238,186,${(0.30 - i * 0.014).toFixed(3)})`;
    ctx.beginPath(); ctx.ellipse(px, py, Math.max(4, w2), 2.6, 0, 0, TAU); ctx.fill();
  }
  ctx.restore();

  /* ---- 花果山主峰（多峰剪影 + 分面受光 + 岩层） ---- */
  const peakPath = () => {
    ctx.beginPath();
    ctx.moveTo(96, 366);
    ctx.quadraticCurveTo(180, 344, 250, 322);
    ctx.quadraticCurveTo(300, 306, 336, 268);
    ctx.quadraticCurveTo(378, 226, 430, 200);
    ctx.quadraticCurveTo(462, 178, 490, 156);
    ctx.quadraticCurveTo(512, 140, 528, 150);
    ctx.quadraticCurveTo(566, 186, 606, 226);
    ctx.quadraticCurveTo(650, 268, 700, 300);
    ctx.quadraticCurveTo(770, 342, 884, 366);
    ctx.closePath();
  };
  peakPath();
  const mg = ctx.createLinearGradient(0, 140, 0, 366);
  mg.addColorStop(0, '#6FB267');
  mg.addColorStop(0.42, '#4A8C54');
  mg.addColorStop(1, '#26553C');
  ctx.fillStyle = mg; ctx.fill();
  ctx.strokeStyle = 'rgba(24,58,38,0.6)'; ctx.lineWidth = 2; ctx.stroke();
  // 阴面（右半边）
  ctx.save();
  peakPath(); ctx.clip();
  ctx.fillStyle = 'rgba(18,50,36,0.38)';
  ctx.beginPath();
  ctx.moveTo(512, 140);
  ctx.quadraticCurveTo(590, 200, 660, 280);
  ctx.quadraticCurveTo(760, 340, 900, 372);
  ctx.lineTo(900, 380); ctx.lineTo(512, 380);
  ctx.closePath(); ctx.fill();
  // 受光坡面
  ctx.fillStyle = 'rgba(190,240,170,0.22)';
  ctx.beginPath();
  ctx.moveTo(336, 268);
  ctx.quadraticCurveTo(380, 226, 436, 196);
  ctx.quadraticCurveTo(420, 250, 360, 300);
  ctx.closePath(); ctx.fill();
  // 岩层线
  ctx.strokeStyle = 'rgba(16,44,30,0.28)'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(120, 340 - i * 12);
    ctx.quadraticCurveTo(420, 300 - i * 26, 860, 350 - i * 8);
    ctx.stroke();
  }
  ctx.restore();

  // 山腰薄雾
  ctx.save();
  ctx.globalAlpha = 0.5;
  const mst = ctx.createLinearGradient(0, 296, 0, 348);
  mst.addColorStop(0, 'rgba(255,255,255,0)');
  mst.addColorStop(0.5, 'rgba(255,255,255,0.5)');
  mst.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = mst;
  ctx.beginPath(); ctx.ellipse(480, 322, 340, 26, 0, 0, TAU); ctx.fill();
  ctx.restore();

  /* ---- 水帘洞瀑布（两条，带水雾与水花） ---- */
  for (const [wx, ww] of [[476, 26], [540, 15]]) {
    const wf = ctx.createLinearGradient(0, 196, 0, 356);
    wf.addColorStop(0, 'rgba(226,248,255,0.85)');
    wf.addColorStop(0.6, 'rgba(206,240,255,0.55)');
    wf.addColorStop(1, 'rgba(230,250,255,0.20)');
    ctx.fillStyle = wf;
    ctx.beginPath();
    ctx.moveTo(wx - ww * 0.4, 198);
    ctx.quadraticCurveTo(wx - ww * 0.7, 280, wx - ww, 352);
    ctx.lineTo(wx + ww, 352);
    ctx.quadraticCurveTo(wx + ww * 0.7, 280, wx + ww * 0.4, 198);
    ctx.closePath(); ctx.fill();
    // 水帘竖条
    ctx.strokeStyle = 'rgba(255,255,255,0.62)'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 5; i++) {
      const ph = (t * 0.9 + i * 0.22) % 1;
      const lx = wx - ww + (i + 0.5) * (ww * 2 / 5);
      ctx.beginPath();
      ctx.moveTo(lx, 206 + ph * 120);
      ctx.lineTo(lx, 232 + ph * 120);
      ctx.stroke();
    }
  }
  // 落水水花与水雾
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.8 + i * 0.22) % 1;
    ctx.globalAlpha = (1 - ph) * 0.55;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.ellipse(500 + Math.sin(i * 2.1) * 42, 356 - ph * 26, 16 + ph * 22, 7 + ph * 8, 0, 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1;

  /* ---- 山上树木（大小错落 + 高光 + 桃点） ---- */
  const tree = (tx, ty, sc, seed) => {
    ctx.save();
    ctx.translate(tx, ty);
    ctx.scale(sc, sc);
    ctx.fillStyle = '#5A3E26';
    ctx.beginPath();
    ctx.moveTo(-3.4, 0); ctx.quadraticCurveTo(-2, -16, -2.6, -28);
    ctx.lineTo(2.6, -28); ctx.quadraticCurveTo(2.4, -16, 3.4, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(40,26,14,0.7)'; ctx.lineWidth = 1.2; ctx.stroke();
    for (const [ox, oy, r, c] of [[0, -40, 17, '#3E9A5F'], [-14, -30, 11, '#4BAA66'], [15, -31, 12, '#359055']]) {
      ctx.beginPath(); ctx.arc(ox, oy, r, 0, TAU);
      ctx.fillStyle = c; ctx.fill();
      ctx.strokeStyle = 'rgba(20,64,36,0.5)'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.beginPath(); ctx.arc(ox - r * 0.3, oy - r * 0.34, r * 0.42, 0, TAU);
      ctx.fillStyle = 'rgba(190,244,180,0.32)'; ctx.fill();
    }
    // 桃
    ctx.fillStyle = '#FF93A8';
    for (const [ox, oy] of [[-6, -42], [8, -36], [2, -50]]) {
      ctx.beginPath(); ctx.arc(ox + Math.sin(t * 2 + seed + ox) * 0.8, oy, 3.0, 0, TAU); ctx.fill();
    }
    ctx.restore();
  };
  const trees = [[300, 316, 1.0, 1], [346, 292, 0.86, 2], [392, 268, 0.95, 3], [438, 236, 0.8, 4],
    [610, 262, 0.9, 5], [664, 292, 1.0, 6], [736, 318, 0.88, 7], [268, 336, 0.78, 8], [790, 338, 0.72, 9]];
  for (const [tx, ty, sc, sd] of trees) tree(tx, ty, sc, sd);

  // 山坡上的小猴剪影（呼应"花果山有猴"）
  ctx.fillStyle = 'rgba(40,32,24,0.82)';
  for (const [mx, my] of [[352, 300], [372, 296], [676, 296], [700, 304], [318, 322]]) {
    const hop = Math.abs(Math.sin(t * 3.4 + mx * 0.1)) * 3.0;
    ctx.beginPath(); ctx.ellipse(mx, my - hop, 4.4, 6.0, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(mx + 0.6, my - 7.4 - hop, 3.4, 0, TAU); ctx.fill();
  }

  /* ---- 山顶仙石（分面 + 灵纹 + 天光） ---- */
  const stoneX = 512, stoneY = 148;
  // 天光柱
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const beam = ctx.createLinearGradient(stoneX, -20, stoneX, stoneY + 30);
  beam.addColorStop(0, 'rgba(226,244,255,0.55)');
  beam.addColorStop(0.6, 'rgba(255,246,200,0.30)');
  beam.addColorStop(1, 'rgba(255,240,180,0.10)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(stoneX - 46, -20); ctx.lineTo(stoneX + 46, -20);
  ctx.lineTo(stoneX + 70, stoneY + 24); ctx.lineTo(stoneX - 70, stoneY + 24);
  ctx.closePath(); ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(stoneX, stoneY);
  // 石身（三丈六尺五寸：高而有棱）
  ctx.beginPath();
  ctx.moveTo(-26, 20);
  ctx.lineTo(-30, -18);
  ctx.quadraticCurveTo(-18, -52, 0, -62);
  ctx.quadraticCurveTo(18, -52, 30, -18);
  ctx.lineTo(26, 20);
  ctx.closePath();
  const stg = ctx.createLinearGradient(-30, -60, 30, 22);
  stg.addColorStop(0, '#D8C49A'); stg.addColorStop(0.45, '#A98F62'); stg.addColorStop(1, '#6E5734');
  ctx.fillStyle = stg; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 分面（棱线）
  ctx.strokeStyle = 'rgba(70,50,26,0.45)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(0, -62); ctx.lineTo(-4, 20); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-18, -40); ctx.lineTo(-22, 12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(16, -44); ctx.lineTo(22, 14); ctx.stroke();
  // 九窍八孔 + 灵纹
  ctx.fillStyle = 'rgba(58,40,20,0.7)';
  for (const [ox, oy, r] of [[-10, -34, 2.2], [6, -40, 2.4], [-2, -18, 2.6], [14, -14, 2.2], [-16, -6, 2.0], [8, 4, 2.4]]) {
    ctx.beginPath(); ctx.arc(ox, oy, r, 0, TAU); ctx.fill();
  }
  ctx.strokeStyle = `rgba(255,238,168,${(0.55 + Math.sin(t * 1.6) * 0.25).toFixed(3)})`;
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-14, -44); ctx.quadraticCurveTo(0, -56, 14, -42); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-20, -10); ctx.quadraticCurveTo(0, -2, 20, -12); ctx.stroke();
  // 石周光晕
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const stGlow = ctx.createRadialGradient(0, -22, 4, 0, -22, 74);
  stGlow.addColorStop(0, `rgba(255,246,200,${(0.44 + Math.sin(t * 1.5) * 0.1).toFixed(3)})`);
  stGlow.addColorStop(1, 'rgba(255,240,180,0)');
  ctx.fillStyle = stGlow;
  ctx.beginPath(); ctx.arc(0, -22, 74, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.restore();

  // 石座草丛
  ctx.fillStyle = '#2E6B44';
  for (let i = 0; i < 6; i++) {
    const gx = stoneX - 26 + i * 10;
    ctx.beginPath();
    ctx.moveTo(gx, stoneY + 22);
    ctx.quadraticCurveTo(gx + 2, stoneY + 8, gx + 4, stoneY + 2 + Math.sin(t * 2 + i) * 2);
    ctx.quadraticCurveTo(gx + 6, stoneY + 12, gx + 8, stoneY + 22);
    ctx.closePath(); ctx.fill();
  }

  /* ---- 前景：礁石 + 浪花（构图框架） ---- */
  for (const [fx, fs] of [[70, 1.0], [W - 80, 0.86]]) {
    ctx.save();
    ctx.translate(fx, H);
    ctx.scale(fs, fs);
    ctx.beginPath();
    ctx.moveTo(-70, 0);
    ctx.quadraticCurveTo(-54, -60, -18, -78);
    ctx.quadraticCurveTo(10, -86, 34, -56);
    ctx.quadraticCurveTo(62, -34, 74, 0);
    ctx.closePath();
    const rg = ctx.createLinearGradient(-60, -80, 60, 0);
    rg.addColorStop(0, '#2E4152'); rg.addColorStop(1, '#101A24');
    ctx.fillStyle = rg; ctx.fill();
    ctx.strokeStyle = 'rgba(10,16,22,0.9)'; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.restore();
  }
  // 浪花
  for (let i = 0; i < 6; i++) {
    const ph = (t * 0.6 + i * 0.17) % 1;
    ctx.globalAlpha = (1 - ph) * 0.5;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.ellipse(90 + i * 150, H - 26 - ph * 24, 26 - ph * 8, 6, 0, 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1;

  // 飘落花瓣 + 飞鸟光点
  scenePetals(ctx, t, 16, '#FFE0EC');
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


