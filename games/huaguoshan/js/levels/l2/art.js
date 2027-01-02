// ============================================================
//  levels/l2/art.js —— 第二关 · 漂洋过海 · 灵台方寸山（主题 sea）
//  海景 / 礁石与山石 / 竹筏 / 松树白鹤 / 斜月三星洞 / 4 幕序幕 + 2 幕结局幕
// ============================================================
import { CFG } from '../../config.js';
import { clamp, hash } from '../../engine.js';
import { T, W, H, TAU, FONT, INK, rr, drawCloud, ridge, sparkle, oEllipse, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose, drawKinDouYun } from '../../art/monkey.js';
import { drawKidArt, drawElderArt, drawWoodcutterArt, drawSageArt } from '../../art/people.js';
import { drawMountainBg } from '../../art/scenery.js';
import { drawBackdrop } from '../../art/atmosphere.js';
import { T as tr, getLang } from '../../i18n.js';
import * as E from '../../art/entities.js';

const SEA = {
  sky0: '#8FCBEA', sky1: '#CFE9F6', sky2: '#FBE7C2',
  sea0: '#3FA8C8', sea1: '#15658C', sea2: '#082A44',
  rock: '#6E7C86', rockD: '#3C4A55', moss: '#7FB25A',
};

/* ---------- 背景：海天 + 远岛 + 方寸山 ---------- */
function drawSeaBg(ctx, t, camX) {
  const HOR = 336;
  const sky = ctx.createLinearGradient(0, 0, 0, HOR);
  sky.addColorStop(0, SEA.sky0);
  sky.addColorStop(0.55, SEA.sky1);
  sky.addColorStop(1, SEA.sky2);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, HOR);
  // 朝阳
  const sx = 812, sy = 118;
  const sg = ctx.createRadialGradient(sx, sy, 6, sx, sy, 190);
  sg.addColorStop(0, 'rgba(255,250,222,0.98)');
  sg.addColorStop(0.3, 'rgba(255,228,152,0.5)');
  sg.addColorStop(1, 'rgba(255,228,152,0)');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(sx, sy, 190, 0, TAU);
  ctx.fill();
  oCircle(ctx, sx, sy, 27, '#FFF8E2', null);
  // 云
  for (let i = 0; i < 7; i++) {
    const cx = ((i * 196 + t * 8 - camX * 0.12) % (W + 320) + W + 320) % (W + 320) - 160;
    drawCloud(ctx, cx, 62 + (i % 3) * 50, 0.7 + (i % 2) * 0.4, 0.66);
  }
  // 远处海岛（视差）
  ridge(ctx, camX * 0.06, HOR - 6, 70, '#8FB6C4', 1.1, 0.0030, 0.55);
  // 方寸山（过了海峡才出现）
  const mountainK = clamp((camX - 1300) / 900, 0, 1);
  if (mountainK > 0.01) {
    ctx.save();
    ctx.globalAlpha = 0.5 * mountainK;
    ridge(ctx, camX * 0.14, HOR + 6, 250, '#6C8FA4', 2.7, 0.0038, 1);
    ridge(ctx, camX * 0.24, HOR + 20, 175, '#4E7388', 4.3, 0.0056, 1);
    ctx.restore();
  }
  // 海
  const wg = ctx.createLinearGradient(0, HOR, 0, H);
  wg.addColorStop(0, SEA.sea0);
  wg.addColorStop(0.45, SEA.sea1);
  wg.addColorStop(1, SEA.sea2);
  ctx.fillStyle = wg;
  ctx.fillRect(0, HOR, W, H - HOR);
  // 海面波光
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 6; k++) {
    ctx.strokeStyle = `rgba(214,246,255,${0.16 - k * 0.02})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 16) {
      const y = HOR + 14 + k * 28 + Math.sin((x + camX * 0.3 + t * 50) * 0.02 + k) * 4;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
  // 太阳倒影
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 9; i++) {
    const yy = HOR + 10 + i * 22;
    const ww = 70 - i * 5;
    ctx.fillStyle = `rgba(255,236,180,${0.16 - i * 0.014})`;
    ctx.beginPath();
    ctx.ellipse(sx + Math.sin(t * 1.6 + i) * 8, yy, ww, 5, 0, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

/* ---------- 瓦片 ---------- */
function drawSeaRockTile(ctx, px, py, tx, ty, world) {
  const open = world.tile(tx, ty - 1) === ' ';
  ctx.fillStyle = SEA.rockD;
  ctx.fillRect(px, py, T, T);
  if (open) {
    const g = ctx.createLinearGradient(0, py - 2, 0, py + 12);
    g.addColorStop(0, '#93A2AC');
    g.addColorStop(1, SEA.rock);
    ctx.fillStyle = g;
    rr(ctx, px - 1, py - 2, T + 2, 15, 6);
    ctx.fill();
    ctx.fillStyle = SEA.moss;
    rr(ctx, px, py - 4, T, 7, 4);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.fillRect(px + 4, py - 3, T - 8, 2);
  }
  ctx.fillStyle = 'rgba(20,32,40,0.35)';
  ctx.beginPath();
  ctx.arc(px + 8 + ((tx * 7) % 14), py + 18 + ((ty * 5) % 8), 2, 0, TAU);
  ctx.fill();
}

function drawSeaPlank(ctx, px, py, tx, t) {
  if ((tx === undefined ? 0 : tx) < 48) {
    // 竹筏：几根竹筒并排 + 捆绳（随波轻轻起伏）
    const bob = Math.sin(t * 2.2 + px * 0.02) * 1.6;
    ctx.save();
    ctx.translate(0, bob);
    for (let i = 0; i < 3; i++) {
      const g = ctx.createLinearGradient(0, py, 0, py + 16);
      g.addColorStop(0, '#E0CC86');
      g.addColorStop(0.5, '#BD9E52');
      g.addColorStop(1, '#8A6F32');
      ctx.fillStyle = g;
      rr(ctx, px + 1, py + 1 + i * 5, T - 2, 6, 3);
      ctx.fill();
      ctx.strokeStyle = 'rgba(70,48,16,0.45)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.strokeStyle = '#7A5A2B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px + 4, py + 2);
    ctx.lineTo(px + 4, py + 16);
    ctx.moveTo(px + T - 4, py + 2);
    ctx.lineTo(px + T - 4, py + 16);
    ctx.stroke();
    ctx.fillStyle = 'rgba(226,250,255,0.5)';
    ctx.beginPath();
    ctx.ellipse(px + T / 2, py + 20, T * 0.5, 4, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
    return;
  }
  // 云台（山上）
  const g = ctx.createLinearGradient(0, py - 4, 0, py + 16);
  g.addColorStop(0, '#FFFFFF');
  g.addColorStop(1, '#BFDCEB');
  ctx.fillStyle = g;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(px + 6 + i * 10, py + 6, 8, 0, TAU);
    ctx.fill();
  }
  rr(ctx, px, py + 4, T, 8, 4);
  ctx.fill();
}

function drawSeaSpike(ctx, px, py) {
  // 尖石
  ctx.fillStyle = '#4E5A64';
  ctx.beginPath();
  ctx.moveTo(px + 3, py + T);
  ctx.lineTo(px + T * 0.32, py + 8);
  ctx.lineTo(px + T * 0.5, py + 13);
  ctx.lineTo(px + T * 0.72, py + 3);
  ctx.lineTo(px + T - 2, py + T);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.moveTo(px + T * 0.32, py + 8);
  ctx.lineTo(px + T * 0.5, py + 13);
  ctx.lineTo(px + T * 0.4, py + T);
  ctx.lineTo(px + T * 0.24, py + T);
  ctx.closePath();
  ctx.fill();
}

function drawSeaWater(ctx, px, py, tx, ty, world, t) {
  const top = world.tile(tx, ty - 1) !== '~';
  const g = ctx.createLinearGradient(0, py, 0, py + T);
  g.addColorStop(0, 'rgba(63,168,200,0.92)');
  g.addColorStop(1, 'rgba(10,54,84,0.96)');
  ctx.fillStyle = g;
  ctx.fillRect(px, py, T, T);
  if (top) {
    ctx.fillStyle = 'rgba(226,250,255,0.85)';
    ctx.beginPath();
    ctx.moveTo(px, py + 6);
    ctx.quadraticCurveTo(px + T * 0.5, py - 4 + Math.sin(t * 3 + tx * 0.7) * 3, px + T, py + 6);
    ctx.lineTo(px + T, py + 11);
    ctx.quadraticCurveTo(px + T * 0.5, py + 2, px, py + 11);
    ctx.closePath();
    ctx.fill();
  }
  const ph = (t * 0.6 + tx * 0.13) % 1;
  ctx.fillStyle = 'rgba(210,246,255,0.3)';
  ctx.beginPath();
  ctx.arc(px + 10 + ((tx * 7) % 12), py + T - ph * T, 1.8, 0, TAU);
  ctx.fill();
}

function drawSeaTiles(ctx, world, t, mode) {
  // mode: 'static' 整关静态瓦片（进离屏缓存）/ 'live' 只画会动的（水）/ null 全画
  // 竹筏(=) 有轻微起伏，画在 live 里
  const cam = world.cam.x;
  const span = mode === 'static' ? world.w * T : W;
  const x0 = Math.max(0, Math.floor(cam / T) - 1);
  const x1 = Math.min(world.w - 1, Math.floor((cam + span) / T) + 1);
  for (let ty = 0; ty < world.h; ty++) {
    for (let tx = x0; tx <= x1; tx++) {
      const c = world.grid[ty][tx];
      if (c === ' ') continue;
      const px = tx * T - cam, py = ty * T;
      if (c === '~') { if (mode !== 'static') drawSeaWater(ctx, px, py, tx, ty, world, t); continue; }
      if (c === '=') { if (mode !== 'static') drawSeaPlank(ctx, px, py, tx, t); continue; }
      if (mode === 'live') continue;
      if (c === 'G' || c === '#') drawSeaRockTile(ctx, px, py, tx, ty, world);
      else if (c === '^') drawSeaSpike(ctx, px, py);
    }
  }
}

/* ---------- 装饰：松树 / 竹 / 礁石 / 白鹤 ---------- */
function drawPine(ctx, x, y, t, seed) {
  const sway = Math.sin(t * 1.1 + seed) * 1.6;
  ctx.fillStyle = '#6B4A2C';
  ctx.fillRect(x - 4, y - 52, 8, 52);
  ctx.fillStyle = '#2F6B4A';
  for (const [oy, r] of [[-56, 26], [-74, 20], [-90, 14]]) {
    ctx.beginPath();
    ctx.moveTo(x - r + sway, y + oy);
    ctx.lineTo(x + sway * 1.3, y + oy - r * 1.1);
    ctx.lineTo(x + r + sway, y + oy);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.moveTo(x - 10 + sway, y - 66);
  ctx.lineTo(x + sway, y - 84);
  ctx.lineTo(x + 6 + sway, y - 64);
  ctx.closePath();
  ctx.fill();
}

function drawCrane(ctx, x, y, t, seed) {
  const bob = Math.sin(t * 1.8 + seed) * 3;
  ctx.strokeStyle = '#F6F8FA';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 10, y - 30 + bob);
  ctx.quadraticCurveTo(x - 2, y - 46 + bob, x + 8, y - 32 + bob);
  ctx.stroke();
  ctx.fillStyle = '#F6F8FA';
  ctx.beginPath();
  ctx.ellipse(x, y - 26 + bob, 11, 6, -0.2, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#D94F4F';
  ctx.beginPath();
  ctx.arc(x + 12, y - 34 + bob, 2.4, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = '#5A6470';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x - 2, y - 20 + bob);
  ctx.lineTo(x - 3, y + bob);
  ctx.moveTo(x + 3, y - 20 + bob);
  ctx.lineTo(x + 4, y + bob);
  ctx.stroke();
}

function drawSeaDecos(ctx, world, t) {
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'deco') continue;
    const x = e.x - cam;
    if (x < -140 || x > W + 140) continue;
    if (e.variant === 'tree') drawPine(ctx, x, e.y, t, e.seed * 6);
    else if (e.variant === 'bamboo') {
      for (let i = -1; i <= 1; i++) {
        ctx.fillStyle = i === 0 ? '#5FA83C' : '#4A8A30';
        ctx.fillRect(x + i * 7 - 2, e.y - 54 - Math.abs(i) * 8, 4, 54 + Math.abs(i) * 8);
      }
      ctx.fillStyle = '#3F7A2A';
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        ctx.ellipse(x + 6 + k * 5, e.y - 40 - k * 10, 9, 3, -0.5, 0, TAU);
        ctx.fill();
      }
    } else {
      ctx.fillStyle = '#5C6A74';
      ctx.beginPath();
      ctx.moveTo(x - 20, e.y + 1);
      ctx.quadraticCurveTo(x - 12, e.y - 22, x + 2, e.y - 20);
      ctx.quadraticCurveTo(x + 16, e.y - 16, x + 20, e.y + 1);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.beginPath();
      ctx.ellipse(x - 4, e.y - 11, 7, 4, -0.4, 0, TAU);
      ctx.fill();
    }
  }
  // 白鹤（固定几只，随镜头移动轻轻飘）
  for (let i = 0; i < 3; i++) {
    const cx = 720 + i * 150 - cam * 0.18;
    if (cx > -80 && cx < W + 80) drawCrane(ctx, ((cx % (W + 200)) + W + 200) % (W + 200) - 100, 150 + i * 40, t, i * 2.3);
  }
}

/* ---------- 竹筏（替掉 mover 的画） ---------- */
function drawRaft(ctx, m, t, cam) {
  const x = m.x - cam, y = m.y, w = m.w, h = m.h;
  const bob = Math.sin(t * 2.6) * 1.4;
  // 水花托底
  ctx.save();
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = '#DFF7FF';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h + 6 + bob, w * 0.55, 7, 0, 0, TAU);
  ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(0, bob);
  // 竹筒
  const n = Math.max(4, Math.round(w / 11));
  for (let i = 0; i < n; i++) {
    const bx = x + (i * w) / n;
    const bw = w / n - 1.5;
    const g = ctx.createLinearGradient(0, y + 2, 0, y + h);
    g.addColorStop(0, '#D7C27A');
    g.addColorStop(0.5, '#B99A4E');
    g.addColorStop(1, '#8A6F32');
    ctx.fillStyle = g;
    rr(ctx, bx, y + 2, bw, h - 2, 4);
    ctx.fill();
    ctx.strokeStyle = 'rgba(60,40,14,0.55)';
    ctx.lineWidth = 1;
    ctx.stroke();
    // 竹节
    ctx.strokeStyle = 'rgba(80,56,20,0.5)';
    ctx.beginPath();
    ctx.moveTo(bx, y + h * 0.5);
    ctx.lineTo(bx + bw, y + h * 0.5);
    ctx.stroke();
  }
  // 捆绳
  ctx.strokeStyle = '#7A5A2B';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x + 3, y + 5);
  ctx.lineTo(x + w - 3, y + 5);
  ctx.moveTo(x + 3, y + h - 3);
  ctx.lineTo(x + w - 3, y + h - 3);
  ctx.stroke();
  // 竹篙
  ctx.strokeStyle = '#9C7C3A';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + w - 14, y - 26 + Math.sin(t * 2.2) * 3);
  ctx.lineTo(x + w + 6, y + h + 8);
  ctx.stroke();
  ctx.restore();
}

/* ---------- 斜月三星洞（终点） ---------- */
function drawSageGate(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w, h = e.h;
  if (x > W + 240 || x + w < -240) return;
  const cx = x + w / 2;
  // 崖壁
  const cg = ctx.createLinearGradient(x, y, x + w, y + h);
  cg.addColorStop(0, '#5C6B78');
  cg.addColorStop(1, '#2E3A46');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.moveTo(x - 40, y + h);
  ctx.quadraticCurveTo(x - 26, y + h * 0.4, x + 10, y + 6);
  ctx.quadraticCurveTo(cx, y - 26, x + w - 10, y + 6);
  ctx.quadraticCurveTo(x + w + 26, y + h * 0.4, x + w + 40, y + h);
  ctx.closePath();
  ctx.fill();
  // 洞口
  const dw = w * 0.44, dh = h * 0.62;
  const dx0 = cx - dw / 2, dy0 = y + h - dh;
  const ig = ctx.createLinearGradient(0, dy0, 0, y + h);
  ig.addColorStop(0, 'rgba(255,240,190,0.96)');
  ig.addColorStop(0.6, 'rgba(255,196,96,0.66)');
  ig.addColorStop(1, 'rgba(60,38,22,0.92)');
  ctx.fillStyle = ig;
  ctx.beginPath();
  ctx.moveTo(dx0, y + h);
  ctx.lineTo(dx0, dy0 + 22);
  ctx.quadraticCurveTo(cx, dy0 - 6, dx0 + dw, dy0 + 22);
  ctx.lineTo(dx0 + dw, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(16,22,28,0.9)';
  ctx.lineWidth = 3;
  ctx.stroke();
  // 匾额
  ctx.fillStyle = '#1A1410';
  rr(ctx, cx - 62, dy0 - 30, 124, 24, 5);
  ctx.fill();
  ctx.strokeStyle = '#D8B25A';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `800 13px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '斜月三星洞' : 'SLANTING MOON CAVE', cx, dy0 - 17, 116);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  // 洞顶斜月三星
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const mg = ctx.createRadialGradient(cx, y - 4, 2, cx, y - 4, 70);
  mg.addColorStop(0, 'rgba(214,232,255,0.5)');
  mg.addColorStop(1, 'rgba(214,232,255,0)');
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.arc(cx, y - 4, 70, 0, TAU);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#EAF2FF';
  ctx.beginPath();
  ctx.arc(cx - 4, y - 6, 13, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#3E4C5A';
  ctx.beginPath();
  ctx.arc(cx + 2, y - 11, 12, 0, TAU);
  ctx.fill();
  for (const [dx, dy, r] of [[-30, -26, 3], [24, -30, 2.6], [34, 2, 2.2]]) {
    sparkle(ctx, cx + dx, y + dy, r * (1.6 + 0.4 * Math.sin(t * 2 + dx)), '#DDEBFF');
  }
  // 门内光晕
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const dg = ctx.createRadialGradient(cx, y + h * 0.7, 6, cx, y + h * 0.7, w * 0.8);
  dg.addColorStop(0, `rgba(255,226,150,${0.34 + Math.sin(t * 1.6) * 0.06})`);
  dg.addColorStop(1, 'rgba(255,226,150,0)');
  ctx.fillStyle = dg;
  ctx.beginPath();
  ctx.arc(cx, y + h * 0.7, w * 0.8, 0, TAU);
  ctx.fill();
  ctx.restore();
  // 炉烟
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.25 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(226,238,246,${0.24 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - dw * 0.62, y + h - 4);
    ctx.bezierCurveTo(cx - dw * 0.8, y + h - 40 - ph * 60, cx - dw * 0.5, y + h - 70 - ph * 70, cx - dw * 0.7 + Math.sin(t + i) * 10, y + h - 110 - ph * 80);
    ctx.stroke();
  }
}

/* 子主题（派生自本主题的关卡）自带终点美术时不会走到这里；此处给一个通用兜底，避免终点不可见 */
function drawGoalFallback(ctx, e, t, cam) { E.drawGoal(ctx, e, t, cam); }

/* ---------- 实体分发 ---------- */
function drawEntities(ctx, world, t) {
  const cam = world.cam.x;
  for (const m of world.movers) drawRaft(ctx, m, t, cam);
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
      case 'goal':
        if ((world.level && world.level.goalKind) === 'saint') drawSageGate(ctx, e, t, cam);
        else if ((world.level && world.level.goalKind) !== 'pier') drawGoalFallback(ctx, e, t, cam);
        else drawPier(ctx, e, t, cam);
        break;
      case 'sign': E.drawSign(ctx, e, t, cam); break;
      case 'npc': E.drawNpc(ctx, e, t, cam, world); break;
      case 'player': break;   // 玩家最后统一画
    }
  }
  if (world.player) E.drawPlayer(ctx, world.player, t, cam);
}

/* ---------- 序幕 4 幕 + 结局幕 2 幕的场景 ---------- */
function drawFearScene(ctx, t, prog) {
  const GY = 372;      // 整体抬高：避开底部字幕暗带（暗带从 y≈424 开始）
  const HZ = 296;

  /* ---- 黄昏天幕（统一气氛） ---- */
  drawBackdrop(ctx, 'dusk', t);

  // 中景山脊（两层暖色剪影）
  ctx.save();
  ctx.globalAlpha = 0.9;
  ridge(ctx, 0, HZ + 12, 96, '#6E4450', 2.4, 0.0052, 0.92);
  ctx.globalAlpha = 0.96;
  ridge(ctx, 0, HZ + 40, 66, '#4A2E3E', 4.9, 0.0074, 0.96);
  ctx.restore();

  /* ---- 海（右后方，夕照） ---- */
  const sea = ctx.createLinearGradient(0, HZ + 20, 0, H + 10);
  sea.addColorStop(0, '#D98A5C');
  sea.addColorStop(0.30, '#8E4A5C');
  sea.addColorStop(1, '#2E2040');
  ctx.fillStyle = sea;
  ctx.beginPath();
  ctx.moveTo(300, HZ + 26);
  ctx.quadraticCurveTo(700, HZ + 12, W + 20, HZ + 30);
  ctx.lineTo(W + 20, H + 10); ctx.lineTo(300, H + 10);
  ctx.closePath(); ctx.fill();
  // 夕阳在水面的光路
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 12; i++) {
    const y = HZ + 34 + i * 12;
    const px = 700 + Math.sin(t * 1.3 + i * 1.6) * (16 + i * 3);
    ctx.fillStyle = `rgba(255,214,150,${(0.26 - i * 0.016).toFixed(3)})`;
    ctx.beginPath(); ctx.ellipse(px, y, 42 - i * 2.4, 3, 0, 0, TAU); ctx.fill();
  }
  ctx.restore();
  // 横向波纹
  for (let k = 0; k < 5; k++) {
    const y0 = HZ + 36 + k * 22;
    ctx.strokeStyle = `rgba(255,224,190,${(0.18 - k * 0.026).toFixed(3)})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let x = 300; x <= W; x += 24) {
      const y = y0 + Math.sin((x + t * 34) * 0.02 + k) * 3;
      if (x === 300) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  /* ---- 沙滩 / 草地坡（前景） ---- */
  const sand = ctx.createLinearGradient(0, GY - 20, 0, H);
  sand.addColorStop(0, '#C79A6A');
  sand.addColorStop(0.4, '#9A7350');
  sand.addColorStop(1, '#4A352C');
  ctx.fillStyle = sand;
  ctx.beginPath();
  ctx.moveTo(-20, GY - 6);
  ctx.quadraticCurveTo(220, GY - 22, 470, GY - 8);
  ctx.quadraticCurveTo(700, GY + 6, W + 20, GY + 22);
  ctx.lineTo(W + 20, H + 10); ctx.lineTo(-20, H + 10);
  ctx.closePath(); ctx.fill();
  // 草坡「上层」边缘（左边高，右边过渡到沙）
  ctx.beginPath();
  ctx.moveTo(-20, GY - 6);
  ctx.quadraticCurveTo(220, GY - 22, 470, GY - 8);
  ctx.quadraticCurveTo(700, GY + 6, W + 20, GY + 22);
  ctx.quadraticCurveTo(700, GY + 22, 470, GY + 10);
  ctx.quadraticCurveTo(220, GY - 4, -20, GY + 12);
  ctx.closePath();
  const grass = ctx.createLinearGradient(0, GY - 20, 0, GY + 22);
  grass.addColorStop(0, '#96BC64'); grass.addColorStop(1, '#5E8246');
  ctx.fillStyle = grass; ctx.fill();
  ctx.strokeStyle = 'rgba(40,52,28,0.5)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 草叶
  ctx.strokeStyle = 'rgba(206,232,150,0.75)'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  for (let i = 0; i < 40; i++) {
    const gx = (i * 47.3) % 560;
    const gyy = GY - 10 + Math.sin(gx * 0.02) * 8;
    const bend = Math.sin(t * 1.8 + i) * 3;
    ctx.beginPath();
    ctx.moveTo(gx, gyy + 8);
    ctx.quadraticCurveTo(gx + bend, gyy - 4, gx + bend * 1.5, gyy - 14);
    ctx.stroke();
  }
  // 湿沙与浪边
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.strokeStyle = 'rgba(255,236,214,0.85)';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(420, GY + 96);
  ctx.quadraticCurveTo(640 + Math.sin(t * 0.9) * 10, GY + 76, W + 20, GY + 96);
  ctx.stroke();
  ctx.restore();

  /* ---- 猴王（坐着，愁苦 + 泪） ---- */
  // 石台
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(360, GY + 18);
  ctx.quadraticCurveTo(372, GY - 2, 404, GY - 6);
  ctx.quadraticCurveTo(452, GY - 12, 486, GY - 2);
  ctx.quadraticCurveTo(506, GY + 6, 508, GY + 18);
  ctx.closePath();
  const rg = ctx.createLinearGradient(360, GY - 8, 510, GY + 20);
  rg.addColorStop(0, '#8E7A66'); rg.addColorStop(1, '#4D4038');
  ctx.fillStyle = rg; ctx.fill();
  ctx.strokeStyle = 'rgba(30,22,18,0.8)'; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.restore();
  // 猴王
  ctx.save();
  ctx.translate(432, GY + 2);
  ctx.scale(2.7, 2.7);
  const sad = { armor: false, staff: false, cloud: false };
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -0.95, form: sad, blink: 0 }), t);
  ctx.restore();
  // 泪
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.55 + i * 0.33) % 1;
    ctx.fillStyle = `rgba(190,236,255,${(0.9 * (1 - ph)).toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(432 + 26 + i * 6, GY - 78 + ph * 46, 2.6, 4.4, 0, 0, TAU);
    ctx.fill();
  }

  /* ---- 忧虑气泡：沙漏 ---- */
  ctx.save();
  ctx.translate(432, GY - 196 + Math.sin(t * 2) * 4);
  ctx.fillStyle = 'rgba(255,255,255,0.94)';
  ctx.beginPath(); ctx.ellipse(0, 0, 76, 56, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(70,50,34,0.55)'; ctx.lineWidth = 2.6; ctx.stroke();
  // 引线三个小泡
  for (const [bx, by, br] of [[26, 62, 9], [14, 76, 6], [4, 86, 4]]) {
    ctx.beginPath(); ctx.arc(bx, by, br, 0, TAU);
    ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fill();
    ctx.strokeStyle = 'rgba(70,50,34,0.4)'; ctx.lineWidth = 1.8; ctx.stroke();
  }
  // 沙漏
  ctx.strokeStyle = '#8A5A2B'; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-15, -28); ctx.lineTo(15, -28); ctx.moveTo(-15, 28); ctx.lineTo(15, 28); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-13, -26); ctx.lineTo(-13, 26); ctx.moveTo(13, -26); ctx.lineTo(13, 26); ctx.stroke();
  ctx.fillStyle = 'rgba(196,232,255,0.72)';
  ctx.beginPath(); ctx.moveTo(-12, -24); ctx.lineTo(12, -24); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-12, 24); ctx.lineTo(12, 24); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
  const sandLevel = 14 - ((t * 7) % 14);
  ctx.fillStyle = '#E8B23C';
  ctx.beginPath(); ctx.moveTo(-11, 23); ctx.lineTo(11, 23); ctx.lineTo(0, 23 - sandLevel); ctx.closePath(); ctx.fill();
  // 落沙
  ctx.fillStyle = 'rgba(232,178,60,0.85)';
  for (let i = 0; i < 4; i++) {
    const ph = (t * 1.6 + i * 0.25) % 1;
    ctx.beginPath(); ctx.arc(0, ph * 20, 1.2, 0, TAU); ctx.fill();
  }
  ctx.restore();

  /* ---- 通背猿猴（老猴，左下，出主意） ---- */
  ctx.save();
  ctx.globalAlpha = 0.22; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(196, GY + 14, 34, 9, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(196, GY + 10);
  ctx.scale(1.55, 1.55);
  drawElderArt(ctx, 0, 0, t, 0.3);
  ctx.restore();
  // 「佛 · 仙 · 神圣」气泡
  ctx.save();
  ctx.translate(168, GY - 150 + Math.sin(t * 1.7) * 3);
  ctx.fillStyle = 'rgba(255,252,238,0.95)';
  ctx.beginPath(); ctx.ellipse(0, 0, 92, 48, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(70,50,34,0.55)'; ctx.lineWidth = 2.4; ctx.stroke();
  for (const [bx, by, br] of [[-4, 58, 9], [8, 76, 6], [16, 90, 4]]) {
    ctx.beginPath(); ctx.arc(bx, by, br, 0, TAU);
    ctx.fillStyle = 'rgba(255,252,238,0.9)'; ctx.fill();
    ctx.strokeStyle = 'rgba(70,50,34,0.4)'; ctx.lineWidth = 1.6; ctx.stroke();
  }
  ctx.fillStyle = '#5A3A1A';
  ctx.font = `800 23px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '佛 · 仙 · 神圣' : 'Buddha · Sage', 0, 1);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.restore();

  /* ---- 远处的竹筏（伏笔：竹节 + 绑绳 + 实心筏面） ---- */
  const rx = 838 + Math.sin(t * 0.8) * 14;
  const ry = HZ + 74 + Math.sin(t * 1.2) * 3;
  ctx.save();
  ctx.translate(rx, ry);
  ctx.rotate(Math.sin(t * 1.5) * 0.04);
  // 筏面（竹排：多根平行竹 + 侧面厚度）
  ctx.save();
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = '#8A6A3C';
  ctx.beginPath();
  ctx.moveTo(-52, -6); ctx.lineTo(52, -10); ctx.lineTo(58, 4); ctx.lineTo(-56, 8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(40,26,12,0.85)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 竹节（纵向分节）
  ctx.strokeStyle = 'rgba(60,40,18,0.65)'; ctx.lineWidth = 1.2;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(-50 + i * 4, -5 + i * 2.2);
    ctx.lineTo(56 - i * 2, -8 + i * 2.6);
    ctx.stroke();
  }
  // 竹节横档
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 15 - 2, -8 - i * 0.4);
    ctx.lineTo(i * 15 + 2, 6 - i * 0.2);
    ctx.stroke();
  }
  // 绑绳（两道）
  ctx.strokeStyle = '#E4CE9A'; ctx.lineWidth = 2.6;
  for (const bx of [-26, 24]) {
    ctx.beginPath(); ctx.moveTo(bx, -10); ctx.lineTo(bx + 3, 8); ctx.stroke();
  }
  // 撑篙 + 小帆（简）
  ctx.strokeStyle = 'rgba(40,24,16,0.95)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-6, -8); ctx.lineTo(-2, -62); ctx.stroke();
  ctx.restore();
  // 划水的人影
  ctx.fillStyle = 'rgba(36,22,18,0.92)';
  ctx.beginPath(); ctx.ellipse(18, -22, 6.5, 9, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(19, -33, 5.2, 0, TAU); ctx.fill();
  ctx.restore();
  // 筏下水波
  ctx.strokeStyle = 'rgba(255,224,190,0.45)'; ctx.lineWidth = 1.8;
  for (let i = 0; i < 2; i++) {
    const ph = (t * 0.5 + i * 0.5) % 1;
    ctx.globalAlpha = (1 - ph) * 0.65;
    ctx.beginPath(); ctx.ellipse(rx, ry + 12, 46 + ph * 30, 4, 0, 0, TAU); ctx.stroke();
  }
  ctx.globalAlpha = 1;

  /* ---- 小猴在沙滩上编竹筏 ---- */
  ctx.save();
  ctx.translate(700, GY + 26);
  ctx.scale(1.5, 1.5);
  drawKidArt(ctx, 0, 0, 1.05, t, 1.2, false);
  ctx.restore();
  // 竹竿堆 + 麻绳
  ctx.save();
  ctx.translate(806, GY + 30);
  ctx.scale(1.22, 1.22);
  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = i % 2 ? '#C9A45C' : '#A8813E';
    ctx.lineWidth = 6.4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-34, -i * 7 + 6);
    ctx.lineTo(38, -i * 7 + 2 + Math.sin(t * 1.4 + i) * 1.2);
    ctx.stroke();
    // 竹节
    ctx.strokeStyle = 'rgba(90,62,24,0.6)'; ctx.lineWidth = 1.6;
    for (let k = -2; k <= 2; k++) {
      ctx.beginPath();
      ctx.moveTo(k * 16, -i * 7 + 6 + 3);
      ctx.lineTo(k * 16, -i * 7 + 6 - 3);
      ctx.stroke();
    }
  }
  // 绑绳
  ctx.strokeStyle = '#D8C08A'; ctx.lineWidth = 2.4;
  for (const ox of [-24, 26]) {
    ctx.beginPath(); ctx.moveTo(ox, -30); ctx.lineTo(ox + 2, 8); ctx.stroke();
  }
  ctx.restore();

  /* ---- 飞鸟（归林） ---- */
  ctx.strokeStyle = 'rgba(255,226,180,0.55)'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const bx = ((i * 122 + t * 26) % (W + 160)) - 80;
    const by = 92 + (i % 4) * 30 + Math.sin(t * 1.1 + i) * 7;
    const flap = Math.sin(t * 6.2 + i * 1.4) * 4;
    ctx.beginPath();
    ctx.moveTo(bx - 8, by + flap);
    ctx.quadraticCurveTo(bx - 2.6, by - 4, bx, by);
    ctx.quadraticCurveTo(bx + 2.6, by - 4, bx + 8, by + flap);
    ctx.stroke();
  }

  /* ---- 前景草丛 + 飘落花瓣 ---- */
  for (const [bx2, sc2] of [[44, 1.2], [W - 54, 1.05]]) {
    ctx.save();
    ctx.translate(bx2, H);
    ctx.scale(sc2, sc2);
    ctx.fillStyle = '#2A2A22';
    for (let i = 0; i < 7; i++) {
      const dx = -34 + i * 11;
      const bend = Math.sin(t * 1.5 + i * 0.6) * 5;
      ctx.beginPath();
      ctx.moveTo(dx - 4, 0);
      ctx.quadraticCurveTo(dx + bend, -44, dx + bend * 1.6 + 3, -84 - (i % 3) * 10);
      ctx.quadraticCurveTo(dx + 6 + bend, -42, dx + 5, 0);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  for (let i = 0; i < 18; i++) {
    const ph = (t * (0.1 + (i % 5) * 0.03) + i * 0.137) % 1;
    const px = ((i * 137.5 + Math.sin(t * 0.7 + i) * 40) % (W + 80)) - 40;
    const py = -16 + ph * (H - 150);
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(t * 1.4 + i * 1.3);
    ctx.globalAlpha = 0.5 + 0.32 * Math.sin(t * 3 + i);
    ctx.fillStyle = '#FFD8B0';
    ctx.beginPath(); ctx.ellipse(0, 0, 4.2, 2.2, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

/* 五 · 编筏渡海 */
function sceneRaft(ctx, t, prog) {
  const HZ = 300;         // 海平线
  const SW = Math.sin(t * 0.9);

  /* ---- 天 —— 天连水，水连天 ---- */
  drawBackdrop(ctx, 'day', t);

  // 远处极小的岛影（刚离开的花果山）
  ctx.save();
  ctx.globalAlpha = 0.22;
  ctx.fillStyle = '#8FB4C0';
  ctx.beginPath(); ctx.ellipse(118, HZ + 2, 46, 9, 0, 0, TAU); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(96, HZ + 2); ctx.quadraticCurveTo(120, HZ - 22, 146, HZ + 2);
  ctx.closePath(); ctx.fill();
  ctx.restore();

  /* ---- 海 ---- */
  const sea = ctx.createLinearGradient(0, HZ, 0, H + 10);
  sea.addColorStop(0, '#BFE6F0');
  sea.addColorStop(0.16, '#57B4CE');
  sea.addColorStop(0.52, '#1F7BA0');
  sea.addColorStop(1, '#082E4A');
  ctx.fillStyle = sea;
  ctx.fillRect(0, HZ, W, H - HZ + 10);

  // 太阳光路（碎金）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 14; i++) {
    const y = HZ + 8 + i * 9.4;
    const px = 700 + Math.sin(t * 1.2 + i * 1.7) * (12 + i * 3.4);
    ctx.fillStyle = `rgba(255,252,224,${(0.26 - i * 0.015).toFixed(3)})`;
    ctx.beginPath(); ctx.ellipse(px, y, 46 - i * 2.4, 2.8, 0, 0, TAU); ctx.fill();
  }
  ctx.restore();

  // 波浪（越近越粗，带着浪峰白沫）
  for (let k = 0; k < 7; k++) {
    const y0 = HZ + 10 + k * k * 2.6 + k * 9;
    ctx.strokeStyle = `rgba(226,248,255,${(0.26 - k * 0.028).toFixed(3)})`;
    ctx.lineWidth = 1.6 + k * 0.4;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 16) {
      const y = y0 + Math.sin((x + t * (24 + k * 12)) * 0.017 + k) * (2.4 + k * 1.1);
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    // 浪峰白沫
    if (k >= 3) {
      ctx.fillStyle = `rgba(255,255,255,${(0.10 + k * 0.02).toFixed(3)})`;
      for (let x = 20; x <= W; x += 74) {
        const y = y0 + Math.sin((x + t * (24 + k * 12)) * 0.017 + k) * (2.4 + k * 1.1);
        ctx.beginPath(); ctx.ellipse(x + Math.sin(t * 0.8 + k + x) * 12, y - 1, 16, 2.4, 0, 0, TAU); ctx.fill();
      }
    }
  }

  /* ---- 海天交界雾带（天连水，水连天） ---- */
  {
    const hz = ctx.createLinearGradient(0, HZ - 26, 0, HZ + 46);
    hz.addColorStop(0, 'rgba(214,240,248,0)');
    hz.addColorStop(0.44, 'rgba(224,244,250,0.55)');
    hz.addColorStop(0.62, 'rgba(196,232,244,0.42)');
    hz.addColorStop(1, 'rgba(170,220,238,0)');
    ctx.fillStyle = hz;
    ctx.fillRect(0, HZ - 26, W, 72);
    // 远处几缕横云，把海平线打散
    for (let i = 0; i < 5; i++) {
      const cx = ((i * 240 + t * 6) % (W + 420)) - 200;
      const cy = HZ - 14 + (i % 3) * 20;
      ctx.save();
      ctx.globalAlpha = 0.5;
      drawCloud(ctx, cx, cy, 0.7 + (i % 2) * 0.3, 0.5);
      ctx.restore();
    }
  }

  /* ---- 一叶竹筏（起伏） ---- */
  const rx = 404 + Math.sin(t * 0.42) * 30;    // 随波轻微前后
  const ry = 360 + Math.sin(t * 1.7) * 10;     // 起伏
  const tilt = Math.sin(t * 1.7 + 0.9) * 0.075;
  const RS = 1.32;                             // 竹筏与猴王的整体比例

  // 尾迹：筏后拖出的 V 形白浪 + 泡沫条
  for (let i = 0; i < 12; i++) {
    const ph = (t * 0.36 + i * 0.083) % 1;
    const wk = ph;
    const bx = rx - 60 * RS - wk * 300;
    const by = ry + 12 + wk * 34;
    ctx.strokeStyle = `rgba(240,253,255,${(0.5 * (1 - wk)).toFixed(3)})`;
    ctx.lineWidth = 3.0 - wk * 1.8;
    for (const sgn of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(bx, by + sgn * (14 + wk * 16));
      ctx.quadraticCurveTo(bx - 26, by + sgn * (20 + wk * 22), bx - 52, by + sgn * (12 + wk * 26));
      ctx.stroke();
    }
    // 泡沫点
    ctx.fillStyle = `rgba(255,255,255,${(0.34 * (1 - wk)).toFixed(3)})`;
    ctx.beginPath(); ctx.ellipse(bx - 10, by + Math.sin(i * 1.7) * 8, 6 + (1 - wk) * 8, 2.4, 0, 0, TAU); ctx.fill();
  }

  ctx.save();
  ctx.translate(rx, ry);
  ctx.rotate(tilt + SW * 0.012);
  ctx.scale(RS, RS);
  // 竹排（八根，翘头）
  for (let i = 0; i < 8; i++) {
    const yy = -6 + i * 5.2;
    const g2 = ctx.createLinearGradient(0, yy, 0, yy + 5.6);
    g2.addColorStop(0, '#EBD79C');
    g2.addColorStop(1, '#9C7E40');
    ctx.fillStyle = g2;
    ctx.beginPath();
    ctx.moveTo(-76, yy + 1.8);
    ctx.quadraticCurveTo(-92, yy - 6, -78, yy - 0.4);
    ctx.lineTo(72, yy);
    ctx.quadraticCurveTo(84, yy - 1.4, 74, yy + 4.6);
    ctx.lineTo(-70, yy + 5.4);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(60,40,14,0.5)'; ctx.lineWidth = 1.1; ctx.stroke();
    // 竹节
    ctx.strokeStyle = 'rgba(86,62,24,0.45)';
    ctx.beginPath();
    ctx.moveTo(-38, yy); ctx.lineTo(-36, yy + 5);
    ctx.moveTo(16, yy); ctx.lineTo(18, yy + 5);
    ctx.moveTo(56, yy); ctx.lineTo(58, yy + 5);
    ctx.stroke();
  }
  // 绑绳
  ctx.strokeStyle = '#6E5230'; ctx.lineWidth = 3;
  for (const bx of [-56, 44]) {
    ctx.beginPath(); ctx.moveTo(bx, -8); ctx.lineTo(bx + 2, 38); ctx.stroke();
  }
  // 筏上小包袱（行李）
  ctx.beginPath(); ctx.ellipse(-40, -8, 13, 9, 0, 0, TAU);
  ctx.fillStyle = '#C9A86A'; ctx.fill();
  ctx.strokeStyle = 'rgba(70,48,20,0.8)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();

  /* ---- 筏上的美猴王（撑篙） ---- */
  ctx.save();
  ctx.globalAlpha = 0.22; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(rx + 6, ry + 24, 26, 6, 0, 0, TAU); ctx.fill();
  ctx.restore();
  // 篙：斜插进水，入水点起涟漪
  const poleA = 0.42 + Math.sin(t * 1.5) * 0.05;
  const poleTopX = rx + 14 - Math.cos(poleA) * 96;
  const poleTopY = ry - 8 - Math.sin(poleA) * 96;
  const poleBotX = rx + 14 + Math.cos(poleA) * 42;
  const poleBotY = ry - 8 + Math.sin(poleA) * 42;
  ctx.save();
  ctx.lineCap = 'round';
  const pg = ctx.createLinearGradient(poleTopX, poleTopY, poleBotX, poleBotY);
  pg.addColorStop(0, '#D8BC7C'); pg.addColorStop(1, '#8A6A34');
  ctx.strokeStyle = pg; ctx.lineWidth = 5.4;
  ctx.beginPath(); ctx.moveTo(poleTopX, poleTopY); ctx.lineTo(poleBotX, poleBotY); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,244,206,0.5)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(poleTopX + 2, poleTopY + 2); ctx.lineTo(poleBotX + 2, poleBotY - 2); ctx.stroke();
  ctx.restore();
  // 入水点水花
  for (let i = 0; i < 5; i++) {
    const ph = (t * 1.1 + i * 0.2) % 1;
    ctx.fillStyle = `rgba(255,255,255,${(0.55 * (1 - ph)).toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(poleBotX + Math.sin(i * 2.3) * 12, poleBotY + 6 - ph * 18, 4 + ph * 5, 2.4 + ph * 3, 0, 0, TAU);
    ctx.fill();
  }
  // 篙入水的涟漪
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.8 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(244,254,255,${(0.5 * (1 - ph)).toFixed(3)})`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(poleBotX, poleBotY + 12, 12 + ph * 44, 4 + ph * 12, 0, 0, TAU);
    ctx.stroke();
  }
  // 猴王
  ctx.save();
  ctx.translate(rx + 8, ry - 8 * RS);
  ctx.rotate(tilt);
  ctx.scale(2.0 * RS, 2.0 * RS);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, forceAng: -1.02, form: { armor: false, staff: false, cloud: false } }), t);
  ctx.restore();

  /* ---- 水花：筏侧破浪 ---- */
  for (let i = 0; i < 7; i++) {
    const ph = (t * 0.8 + i * 0.14) % 1;
    ctx.strokeStyle = `rgba(240,253,255,${(0.5 * (1 - ph)).toFixed(3)})`;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(rx - 40 + i * 22, ry + 26, 15 + ph * 22, 4 + ph * 8, 0, Math.PI, TAU);
    ctx.stroke();
  }
  // 跃出水面的飞鱼
  for (const [fx, ph0] of [[640, 0.2], [790, 0.65]]) {
    const ph = (t * 0.55 + ph0) % 1;
    if (ph < 0.45) {
      const k = ph / 0.45;
      const bx = fx + k * 44;
      const by = 336 - Math.sin(k * Math.PI) * 40;
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(-0.5 + k * 1.0);
      ctx.fillStyle = 'rgba(228,246,255,0.9)';
      ctx.beginPath();
      ctx.moveTo(-11, 0); ctx.quadraticCurveTo(0, -6, 11, 0); ctx.quadraticCurveTo(0, 6, -11, 0);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }

  /* ---- 海鸥 ---- */
  ctx.strokeStyle = 'rgba(250,252,255,0.8)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const bx = ((i * 152 + t * 30) % (W + 180)) - 90;
    const by = 74 + (i % 4) * 34 + Math.sin(t * 1.1 + i) * 7;
    const flap = Math.sin(t * 6 + i * 1.3) * 5;
    ctx.beginPath();
    ctx.moveTo(bx - 10, by + flap);
    ctx.quadraticCurveTo(bx - 3.2, by - 5, bx, by);
    ctx.quadraticCurveTo(bx + 3.2, by - 5, bx + 10, by + flap);
    ctx.stroke();
  }

  /* ---- 前景浪峰（压住画面下缘） ---- */
  for (let k = 0; k < 2; k++) {
    const baseY = H - 118 + k * 62;
    ctx.beginPath();
    ctx.moveTo(-10, H + 10);
    for (let x = -10; x <= W + 10; x += 24) {
      const y = baseY + Math.sin((x + t * (34 + k * 18)) * 0.014 + k * 2) * (12 + k * 6);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W + 10, H + 10);
    ctx.closePath();
    const wg = ctx.createLinearGradient(0, baseY - 16, 0, H);
    wg.addColorStop(0, k ? 'rgba(16,66,96,0.85)' : 'rgba(28,92,124,0.78)');
    wg.addColorStop(1, k ? 'rgba(6,26,42,0.95)' : 'rgba(10,44,68,0.92)');
    ctx.fillStyle = wg; ctx.fill();
    // 浪尖白线
    ctx.strokeStyle = 'rgba(226,250,255,0.42)'; ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let x = -10; x <= W + 10; x += 24) {
      const y = baseY + Math.sin((x + t * (34 + k * 18)) * 0.014 + k * 2) * (12 + k * 6);
      if (x === -10) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // 细小水雾光点
  for (let i = 0; i < 12; i++) {
    const ph = (t * 0.4 + i * 0.083) % 1;
    ctx.globalAlpha = (1 - ph) * 0.6;
    sparkle(ctx, 260 + i * 66, 330 - ph * 60, 3.4 - ph * 1.6, '#FFFFFF');
  }
  ctx.globalAlpha = 1;
}

/* 六 · 学人礼（南赡部洲） */

/* 给猴王套一件人衣（长衫）：在 drawMonkeyBody 之后、同一变换下绘制 */
function drawHumanRobe(ctx) {
  ctx.save();
  // 衫身
  ctx.beginPath();
  ctx.moveTo(-10, -31);
  ctx.quadraticCurveTo(0, -34, 10, -31);
  ctx.lineTo(13, -6);
  ctx.quadraticCurveTo(0, -2, -13, -6);
  ctx.closePath();
  const rg = ctx.createLinearGradient(-12, -32, 12, -4);
  rg.addColorStop(0, '#5C7FB0');
  rg.addColorStop(1, '#3B5A86');
  ctx.fillStyle = rg; ctx.fill();
  ctx.strokeStyle = 'rgba(20,26,40,0.85)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 交领（右衽）
  ctx.beginPath();
  ctx.moveTo(-4, -32); ctx.lineTo(2, -20); ctx.lineTo(8, -31);
  ctx.strokeStyle = '#E8E0CC'; ctx.lineWidth = 2.0; ctx.stroke();
  // 腰带
  ctx.beginPath();
  ctx.moveTo(-12, -14); ctx.lineTo(12, -14);
  ctx.strokeStyle = '#B23A2E'; ctx.lineWidth = 2.6; ctx.stroke();
  // 袖（宽袖）
  ctx.beginPath();
  ctx.ellipse(-11, -24, 5.4, 8.4, 0.3, 0, TAU);
  ctx.fillStyle = '#4E709E'; ctx.fill();
  ctx.strokeStyle = 'rgba(20,26,40,0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.restore();
}

function sceneHumanRealm(ctx, t, prog) {
  const GY = 366;          // 街面
  const HZ = 300;          // 远山基线

  /* ---- 黄昏天幕 ---- */
  drawBackdrop(ctx, 'dusk', t);

  /* ---- 远山 + 万里长城（沿山脊蜿蜒 + 敌楼） ---- */
  ctx.save();
  ctx.globalAlpha = 0.9;
  ridge(ctx, 0, HZ + 6, 84, '#5C5A78', 2.2, 0.0044, 0.92);
  ctx.restore();
  {
    // 墙：沿山脊走的三段，带垛口
    const wallCol = '#6E6A80', wallD = '#4C4860';
    const seg = [
      [[-20, 292], [110, 262], [230, 292]],
      [[230, 292], [330, 250], [430, 292]],
      [[430, 292], [500, 268], [560, 292]],
    ];
    for (const [p0, pc, p1] of seg) {
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]);
      ctx.quadraticCurveTo(pc[0], pc[1], p1[0], p1[1]);
      for (let i = 0; i <= 10; i++) {
        const k = i / 10;
        const x = (1 - k) * (1 - k) * p0[0] + 2 * (1 - k) * k * pc[0] + k * k * p1[0];
        const y = (1 - k) * (1 - k) * p0[1] + 2 * (1 - k) * k * pc[1] + k * k * p1[1];
        ctx.lineTo(x, y - (i % 2 ? 7 : 3));
      }
      for (let i = 10; i >= 0; i--) {
        const k = i / 10;
        const x = (1 - k) * (1 - k) * p0[0] + 2 * (1 - k) * k * pc[0] + k * k * p1[0];
        const y = (1 - k) * (1 - k) * p0[1] + 2 * (1 - k) * k * pc[1] + k * k * p1[1];
        ctx.lineTo(x, y + 14);
      }
      ctx.closePath();
      ctx.fillStyle = wallCol; ctx.fill();
      ctx.strokeStyle = wallD; ctx.lineWidth = 1.6; ctx.stroke();
      // 受光上缘
      ctx.strokeStyle = 'rgba(255,214,168,0.45)'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]); ctx.quadraticCurveTo(pc[0], pc[1], p1[0], p1[1]); ctx.stroke();
    }
    // 敌楼（三座）
    for (const [tx, ty, ts] of [[116, 262, 1.0], [330, 250, 1.15], [500, 268, 0.85]]) {
      ctx.save();
      ctx.translate(tx, ty);
      ctx.scale(ts, ts);
      ctx.fillStyle = '#7A7488';
      ctx.fillRect(-13, -30, 26, 30);
      ctx.strokeStyle = wallD; ctx.lineWidth = 1.6; ctx.strokeRect(-13, -30, 26, 30);
      // 垛口
      ctx.fillStyle = '#7A7488';
      for (let i = 0; i < 4; i++) ctx.fillRect(-13 + i * 7.4, -36, 5, 6);
      // 拱窗
      ctx.fillStyle = 'rgba(255,206,140,0.75)';
      ctx.beginPath();
      ctx.moveTo(-4, -8); ctx.lineTo(-4, -18); ctx.quadraticCurveTo(0, -23, 4, -18); ctx.lineTo(4, -8);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }

  /* ---- 近一点的长城（右上远山，带暖色受光边） ---- */
  ctx.save();
  {
    const p0 = [560, 236], pc = [720, 176], p1 = [880, 236];
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.quadraticCurveTo(pc[0], pc[1], p1[0], p1[1]);
    for (let i = 10; i >= 0; i--) {
      const k = i / 10;
      const x = (1 - k) * (1 - k) * p0[0] + 2 * (1 - k) * k * pc[0] + k * k * p1[0];
      const y = (1 - k) * (1 - k) * p0[1] + 2 * (1 - k) * k * pc[1] + k * k * p1[1];
      ctx.lineTo(x, y + 13);
    }
    ctx.closePath();
    ctx.fillStyle = '#7C748E'; ctx.fill();
    ctx.strokeStyle = '#4A4460'; ctx.lineWidth = 1.8; ctx.stroke();
    // 垛口
    for (let i = 0; i <= 14; i++) {
      const k = i / 14;
      const x = (1 - k) * (1 - k) * p0[0] + 2 * (1 - k) * k * pc[0] + k * k * p1[0];
      const y = (1 - k) * (1 - k) * p0[1] + 2 * (1 - k) * k * pc[1] + k * k * p1[1];
      ctx.fillStyle = i % 2 ? '#8C84A0' : '#7C748E';
      ctx.fillRect(x - 3, y - 8, 6, 8);
    }
    // 受光边
    ctx.strokeStyle = 'rgba(255,206,150,0.55)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.quadraticCurveTo(pc[0], pc[1], p1[0], p1[1]); ctx.stroke();
    // 两座敌楼
    for (const [tx, ty, ts] of [[648, 208, 1.25], [792, 208, 1.05]]) {
      ctx.save();
      ctx.translate(tx, ty); ctx.scale(ts, ts);
      ctx.fillStyle = '#867E9A'; ctx.fillRect(-14, -32, 28, 32);
      ctx.strokeStyle = '#484260'; ctx.lineWidth = 1.6; ctx.strokeRect(-14, -32, 28, 32);
      for (let i = 0; i < 4; i++) ctx.fillRect(-14 + i * 7.6, -39, 5.4, 7);
      ctx.fillStyle = 'rgba(255,196,120,0.85)';
      ctx.beginPath();
      ctx.moveTo(-4, -8); ctx.lineTo(-4, -19); ctx.quadraticCurveTo(0, -25, 4, -19); ctx.lineTo(4, -8);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();

  /* ---- 小县：城门 + 瓦房 + 灯笼 + 幌子 ---- */
  // 远树
  for (let i = 0; i < 7; i++) {
    const tx = 40 + i * 74 + Math.sin(i * 2.1) * 12;
    const ty = HZ + 6 + (i % 3) * 6;
    ctx.fillStyle = '#4E6A4A';
    ctx.beginPath(); ctx.arc(tx, ty - 16, 13, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,206,150,0.2)';
    ctx.beginPath(); ctx.arc(tx - 4, ty - 22, 6, 0, TAU); ctx.fill();
  }
  // 县城：层叠瓦房（中景，右侧）
  const roof = (x, y, w, h, colTop, colWall) => {
    ctx.fillStyle = colWall;
    ctx.fillRect(x - w / 2, y - h, w, h);
    // 瓦顶（两端起翘）
    ctx.beginPath();
    ctx.moveTo(x - w / 2 - 12, y - h);
    ctx.quadraticCurveTo(x - w / 2 - 4, y - h - 12, x - w / 2 + 6, y - h - 14);
    ctx.lineTo(x + w / 2 - 6, y - h - 14);
    ctx.quadraticCurveTo(x + w / 2 + 4, y - h - 12, x + w / 2 + 12, y - h);
    ctx.closePath();
    ctx.fillStyle = colTop; ctx.fill();
    ctx.strokeStyle = 'rgba(40,28,26,0.75)'; ctx.lineWidth = 1.6; ctx.stroke();
    // 瓦楞
    ctx.strokeStyle = 'rgba(255,220,190,0.16)'; ctx.lineWidth = 1.2;
    for (let i = 0; i < 6; i++) {
      const xx = x - w / 2 + 8 + i * (w - 16) / 5;
      ctx.beginPath(); ctx.moveTo(xx, y - h - 13); ctx.lineTo(xx, y - h); ctx.stroke();
    }
  };
  // 远排房子
  roof(650, GY - 34, 96, 46, '#5A4A56', '#8A7460');
  roof(770, GY - 40, 110, 54, '#544452', '#93795F');
  roof(900, GY - 34, 100, 48, '#5A4A56', '#8A7460');
  // 近排房子
  roof(600, GY + 4, 128, 76, '#4A3A48', '#A98B68');
  roof(880, GY + 8, 140, 84, '#463644', '#B0906C');
  // 屋灯（暖窗）
  for (const [wx, wy] of [[566, GY - 46], [612, GY - 44], [858, GY - 58], [906, GY - 56], [640, GY - 70], [772, GY - 78]]) {
    const fl = 0.75 + Math.sin(t * 2.4 + wx) * 0.18;
    ctx.fillStyle = `rgba(255,214,130,${fl.toFixed(3)})`;
    ctx.fillRect(wx, wy, 16, 14);
    ctx.strokeStyle = 'rgba(70,44,22,0.7)'; ctx.lineWidth = 1.4;
    ctx.strokeRect(wx, wy, 16, 14);
    ctx.beginPath(); ctx.moveTo(wx + 8, wy); ctx.lineTo(wx + 8, wy + 14); ctx.stroke();
  }
  // 城门楼（左侧中景，挂匾）
  ctx.save();
  ctx.translate(150, GY - 6);
  // 墙体
  ctx.fillStyle = '#8A7A72';
  ctx.fillRect(-64, -76, 128, 76);
  ctx.strokeStyle = 'rgba(36,26,26,0.8)'; ctx.lineWidth = 2; ctx.strokeRect(-64, -76, 128, 76);
  // 砖缝
  ctx.strokeStyle = 'rgba(40,28,28,0.28)'; ctx.lineWidth = 1.2;
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      ctx.strokeRect(-64 + c * 22 + (r % 2 ? 11 : 0), -76 + r * 12, 22, 12);
    }
  }
  // 拱门洞（透出暖光）
  const gl2 = ctx.createLinearGradient(0, -56, 0, 0);
  gl2.addColorStop(0, 'rgba(255,214,140,0.95)');
  gl2.addColorStop(1, 'rgba(255,176,90,0.55)');
  ctx.fillStyle = gl2;
  ctx.beginPath();
  ctx.moveTo(-20, 0); ctx.lineTo(-20, -46);
  ctx.quadraticCurveTo(0, -68, 20, -46);
  ctx.lineTo(20, 0);
  ctx.closePath(); ctx.fill();
  // 门楼顶（重檐）
  ctx.beginPath();
  ctx.moveTo(-84, -78); ctx.quadraticCurveTo(-72, -96, -54, -100);
  ctx.lineTo(54, -100); ctx.quadraticCurveTo(72, -96, 84, -78);
  ctx.closePath();
  ctx.fillStyle = '#4E3C4A'; ctx.fill();
  ctx.strokeStyle = 'rgba(30,20,22,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  // 檐角起翘
  for (const sgn of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sgn * 84, -78);
    ctx.quadraticCurveTo(sgn * 96, -88, sgn * 104, -76);
    ctx.quadraticCurveTo(sgn * 92, -74, sgn * 84, -70);
    ctx.closePath();
    ctx.fillStyle = '#4E3C4A'; ctx.fill();
  }
  // 匾额
  ctx.fillStyle = '#2C1E20';
  ctx.fillRect(-24, -96, 48, 18);
  ctx.strokeStyle = 'rgba(255,214,140,0.7)'; ctx.lineWidth = 1.4;
  ctx.strokeRect(-24, -96, 48, 18);
  ctx.fillStyle = '#FFD98A';
  ctx.font = `700 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '小 县' : 'TOWN', 0, -87);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  // 两只灯笼
  for (const lx of [-46, 46]) {
    const sw = Math.sin(t * 1.6 + lx) * 3;
    ctx.save();
    ctx.translate(lx, -74);
    ctx.rotate(sw * 0.02);
    ctx.strokeStyle = '#3A2A22'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 10); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 20, 9, 11, 0, 0, TAU);
    ctx.fillStyle = '#E24C3A'; ctx.fill();
    ctx.strokeStyle = 'rgba(120,26,18,0.9)'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = 'rgba(255,232,170,0.85)';
    ctx.beginPath(); ctx.ellipse(0, 20, 3.4, 8, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  // 灯笼光晕
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const [hx, hy] of [[104, GY - 48], [196, GY - 48]]) {
    const hg = ctx.createRadialGradient(hx, hy, 4, hx, hy, 74);
    hg.addColorStop(0, `rgba(255,150,90,${(0.30 + Math.sin(t * 2 + hx) * 0.06).toFixed(3)})`);
    hg.addColorStop(1, 'rgba(255,140,80,0)');
    ctx.fillStyle = hg;
    ctx.beginPath(); ctx.arc(hx, hy, 74, 0, TAU); ctx.fill();
  }
  ctx.restore();

  /* ---- 街面（石板路） ---- */
  const st = ctx.createLinearGradient(0, GY, 0, H);
  st.addColorStop(0, '#8E8086');
  st.addColorStop(0.5, '#6A5F68');
  st.addColorStop(1, '#3E363E');
  ctx.fillStyle = st;
  ctx.fillRect(0, GY, W, H - GY);
  // 石板缝（透视收敛）
  ctx.strokeStyle = 'rgba(30,24,28,0.4)'; ctx.lineWidth = 1.4;
  for (let i = -8; i <= 8; i++) {
    ctx.beginPath();
    ctx.moveTo(W / 2 + i * 80, GY);
    ctx.lineTo(W / 2 + i * 150, H);
    ctx.stroke();
  }
  for (let r = 0; r < 4; r++) {
    const yy = GY + 18 + r * r * 12 + r * 10;
    ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke();
  }
  // 街面暖光（门洞/灯笼反光）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const rg2 = ctx.createRadialGradient(150, GY + 14, 10, 150, GY + 14, 200);
  rg2.addColorStop(0, 'rgba(255,196,120,0.30)');
  rg2.addColorStop(1, 'rgba(255,180,100,0)');
  ctx.fillStyle = rg2;
  ctx.beginPath(); ctx.ellipse(150, GY + 16, 200, 60, 0, 0, TAU); ctx.fill();
  ctx.restore();

  /* ---- 街市：菜摊 + 幌子 ---- */
  // 摊棚
  ctx.save();
  ctx.translate(520, GY + 12);
  ctx.fillStyle = '#7A5232';
  ctx.fillRect(-42, -46, 6, 46);
  ctx.fillRect(36, -46, 6, 46);
  ctx.beginPath();
  ctx.moveTo(-56, -58); ctx.lineTo(56, -58); ctx.lineTo(48, -40); ctx.lineTo(-48, -40);
  ctx.closePath();
  ctx.fillStyle = '#C8463A'; ctx.fill();
  ctx.strokeStyle = 'rgba(60,20,16,0.8)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 棚上条纹
  ctx.fillStyle = 'rgba(255,236,206,0.75)';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-46 + i * 26, -58); ctx.lineTo(-34 + i * 26, -58);
    ctx.lineTo(-30 + i * 26, -40); ctx.lineTo(-42 + i * 26, -40);
    ctx.closePath(); ctx.fill();
  }
  // 摊上的筐与果子
  for (const [bx2, by2] of [[-24, -8], [4, -6], [28, -8]]) {
    ctx.beginPath(); ctx.ellipse(bx2, by2, 14, 8, 0, 0, TAU);
    ctx.fillStyle = '#B7975E'; ctx.fill();
    ctx.strokeStyle = 'rgba(60,40,18,0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = '#E8863A';
    for (let k = 0; k < 3; k++) {
      ctx.beginPath(); ctx.arc(bx2 - 6 + k * 6, by2 - 7, 4.4, 0, TAU); ctx.fill();
    }
  }
  ctx.restore();
  // 幌子（酒旗）
  ctx.save();
  ctx.translate(690, GY + 4);
  ctx.strokeStyle = '#6A4A28'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, 12); ctx.lineTo(0, -84); ctx.stroke();
  const fl = Math.sin(t * 2.2) * 5;
  ctx.beginPath();
  ctx.moveTo(2, -80);
  ctx.quadraticCurveTo(26 + fl, -74, 24 + fl, -44);
  ctx.lineTo(5, -40);
  ctx.closePath();
  ctx.fillStyle = '#F0E2BE'; ctx.fill();
  ctx.strokeStyle = 'rgba(70,48,26,0.8)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#9A2E22';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '酒' : 'W', 13 + fl * 0.5, -60);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.restore();

  /* ---- 换人衣的摊（左前景，挂着人衣） ---- */
  ctx.save();
  ctx.translate(300, GY + 16);
  ctx.strokeStyle = '#6A4A28'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-40, 6); ctx.lineTo(-40, -52); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(40, 6); ctx.lineTo(40, -52); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-44, -50); ctx.lineTo(44, -50); ctx.stroke();
  // 挂在杆上的长衫（三色）
  for (const [hx, col] of [[-24, '#4C6E9A'], [4, '#7A6A9A'], [30, '#5E8A6A']]) {
    ctx.beginPath();
    ctx.moveTo(hx - 9, -48);
    ctx.lineTo(hx + 9, -48);
    ctx.lineTo(hx + 12, -18);
    ctx.lineTo(hx + 4, -14);
    ctx.lineTo(hx, -22);
    ctx.lineTo(hx - 4, -14);
    ctx.lineTo(hx - 12, -18);
    ctx.closePath();
    ctx.fillStyle = col; ctx.fill();
    ctx.strokeStyle = 'rgba(24,18,24,0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
  }
  ctx.restore();

  /* ---- 猴王（穿人衣，作揖学礼） ---- */
  const bow = 0.5 + Math.sin(t * 1.6) * 0.5;      // 0..1 作揖幅度
  const bx0 = 396, by0 = GY + 16;
  ctx.save();
  ctx.globalAlpha = 0.24; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(bx0, by0 + 4, 26, 7, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(bx0, by0);
  ctx.rotate(0.06 + bow * 0.10);
  ctx.scale(1.95, 1.95);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, forceAng: -1.0, form: { armor: false, staff: false, cloud: false } }), t);
  drawHumanRobe(ctx);
  ctx.restore();

  // 嘴边声波（学人话：正在开口）
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.4 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(255,246,214,${(0.75 * (1 - ph)).toFixed(3)})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(bx0 + 16, by0 - 60, 12 + ph * 26, -0.7, 0.7);
    ctx.stroke();
  }
  ctx.restore();

  /* ---- 书生/老者（受礼的人，回礼扶须） ---- */
  ctx.save();
  ctx.translate(474, GY + 16);
  ctx.scale(1.15, 1.15);
  drawElderArt(ctx, 0, 0, t, 0.4);
  ctx.restore();
  // 手上的书卷
  ctx.save();
  ctx.translate(492, GY - 22);
  ctx.rotate(-0.2);
  ctx.fillStyle = '#F0E4C4';
  ctx.fillRect(-4, -14, 12, 26);
  ctx.strokeStyle = 'rgba(80,56,30,0.8)'; ctx.lineWidth = 1.4;
  ctx.strokeRect(-4, -14, 12, 26);
  ctx.beginPath(); ctx.moveTo(-4, -6); ctx.lineTo(8, -6); ctx.stroke();
  ctx.restore();

  /* ---- 对话气泡：学人话的"礼"/"请" ---- */
  const bubbles = [[432, GY - 150, getLang() === 'zh' ? '礼' : 'Li'], [486, GY - 118, getLang() === 'zh' ? '请' : 'Hi']];
  for (let i = 0; i < bubbles.length; i++) {
    const [bx2, by2, txt] = bubbles[i];
    const ph = (t * 0.5 + i * 0.5) % 1;
    ctx.save();
    ctx.globalAlpha = 0.85 - ph * 0.5;
    ctx.translate(bx2, by2 - ph * 18);
    ctx.beginPath(); ctx.ellipse(0, 0, 27, 20, 0, 0, TAU);
    ctx.fillStyle = 'rgba(255,252,240,0.96)'; ctx.fill();
    ctx.strokeStyle = 'rgba(70,48,30,0.6)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-8, 16); ctx.lineTo(-2, 30); ctx.lineTo(6, 15); ctx.closePath();
    ctx.fillStyle = 'rgba(255,252,240,0.94)'; ctx.fill();
    ctx.fillStyle = '#5A3A1A';
    ctx.font = `800 18px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(txt, 0, 1);
    ctx.restore();
  }
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 行人（挑担的与孩童） ---- */
  // 挑担的（左）
  ctx.save();
  ctx.translate(238, GY + 22);
  ctx.scale(1.32, 1.32);
  const sway = Math.sin(t * 1.5) * 2;
  ctx.fillStyle = '#4A5F72';
  ctx.beginPath(); ctx.ellipse(0, -22 + sway * 0.2, 9, 20, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -46 + sway * 0.2, 8, 0, TAU); ctx.fillStyle = '#E6C09A'; ctx.fill();
  // 扁担
  ctx.strokeStyle = '#8A6A3C'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-34, -44 + sway); ctx.lineTo(34, -44 + sway); ctx.stroke();
  // 两端筐
  for (const sgn of [-1, 1]) {
    const by3 = -12 + sway + Math.sin(t * 2.4 + sgn) * 2;
    ctx.strokeStyle = '#6A4A28'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(sgn * 32, -44 + sway); ctx.lineTo(sgn * 32, by3 + 8); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(sgn * 32, by3 + 14, 12, 8, 0, 0, TAU);
    ctx.fillStyle = '#B7975E'; ctx.fill();
    ctx.strokeStyle = 'rgba(60,40,18,0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
  }
  ctx.restore();
  // 孩童（右，追跑）
  drawKidArt(ctx, 620, GY + 22, 1.05, t, 1.1, true);
  // 远处路人（小剪影）
  ctx.fillStyle = 'rgba(56,44,52,0.72)';
  for (const [fx, fs, ph] of [[706, 0.85, 0.4], [780, 0.95, 1.7], [842, 0.8, 2.6]]) {
    const sw = Math.sin(t * 1.6 + ph) * 1.6;
    const fyy = GY - 16 + (i2 => 0)();
    ctx.save();
    ctx.translate(fx, GY - 12 + (fs < 0.9 ? 4 : 0));
    ctx.scale(fs, fs);
    ctx.beginPath(); ctx.ellipse(sw, -16, 5.6, 15, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(sw, -34, 5.4, 0, TAU); ctx.fill();
    ctx.restore();
  }

  /* ---- 八九年时光：飘叶（绿→黄→红）+ 远处日晷刻痕 ---- */
  const leafCols = ['#8FC06A', '#E8C24A', '#D9723C', '#C24A38'];
  for (let i = 0; i < 26; i++) {
    const ph = (t * (0.09 + (i % 5) * 0.02) + i * 0.113) % 1;
    const qx = ((i * 137.5 + Math.sin(t * 0.8 + i) * 56) % (W + 90)) - 45;
    const qy = -14 + ph * (H - 150);
    ctx.save();
    ctx.translate(qx, qy);
    ctx.rotate(t * 1.6 + i * 1.3);
    ctx.globalAlpha = 0.62 + 0.3 * Math.sin(t * 3 + i);
    ctx.fillStyle = leafCols[i % leafCols.length];
    ctx.beginPath(); ctx.ellipse(0, 0, 5.4, 2.6, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;

  /* ---- 天光光束（灯笼/门洞散出的暖光 + 天幕余晖） ---- */
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) {
    const lx = 150 + (i - 1) * 90;
    const lg = ctx.createLinearGradient(lx, GY - 40, lx + (i - 1) * 40, H);
    lg.addColorStop(0, 'rgba(255,196,120,0.16)');
    lg.addColorStop(1, 'rgba(255,180,100,0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(lx - 18, GY - 40); ctx.lineTo(lx + 18, GY - 40);
    ctx.lineTo(lx + 90, H); ctx.lineTo(lx - 90, H);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/* 七 · 樵夫指路 */
function sceneWoodcutter(ctx, t, prog) {
  const GY = 362;          // 山路
  const HZ = 286;          // 山脊基线

  /* ---- 清晨天幕 ---- */
  drawBackdrop(ctx, 'day', t);

  /* ---- 远山（西牛贺洲） ---- */
  ctx.save();
  ctx.globalAlpha = 0.85;
  ridge(ctx, 0, HZ + 20, 88, '#7FA6B8', 1.6, 0.0044, 0.9);
  ctx.globalAlpha = 0.92;
  ridge(ctx, 0, HZ + 46, 62, '#5E8A86', 3.4, 0.0062, 0.92);
  ctx.restore();

  /* ---- 灵台方寸山（右侧主峰）+ 斜月三星洞山门 ---- */
  ctx.save();
  {
    const px = 838, baseY = HZ + 62, ph = 196;
    ctx.beginPath();
    ctx.moveTo(px - 190, baseY);
    ctx.quadraticCurveTo(px - 110, baseY - ph * 0.42, px - 52, baseY - ph * 0.72);
    ctx.quadraticCurveTo(px - 16, baseY - ph, px, baseY - ph - 10);
    ctx.quadraticCurveTo(px + 22, baseY - ph * 0.94, px + 58, baseY - ph * 0.66);
    ctx.quadraticCurveTo(px + 120, baseY - ph * 0.38, px + 210, baseY);
    ctx.closePath();
    const mg = ctx.createLinearGradient(px - 140, baseY - ph, px + 160, baseY);
    mg.addColorStop(0, '#8FB4A8');
    mg.addColorStop(0.42, '#5C8A88');
    mg.addColorStop(1, '#39566A');
    ctx.fillStyle = mg; ctx.fill();
    ctx.strokeStyle = 'rgba(28,50,58,0.65)'; ctx.lineWidth = 2; ctx.stroke();
    // 受光面
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(px, baseY - ph - 10);
    ctx.quadraticCurveTo(px - 90, baseY - ph * 0.5, px - 180, baseY);
    ctx.lineTo(px - 10, baseY);
    ctx.quadraticCurveTo(px - 30, baseY - ph * 0.62, px, baseY - ph - 10);
    ctx.closePath();
    ctx.fillStyle = 'rgba(198,236,206,0.26)'; ctx.fill();
    ctx.restore();
    // 山腰云带
    ctx.save();
    ctx.globalAlpha = 0.72;
    for (let i = 0; i < 3; i++) {
      drawCloud(ctx, px - 150 + i * 110 + Math.sin(t * 0.4 + i) * 14, baseY - 18 + (i % 2) * 14, 1.0, 0.5);
    }
    ctx.restore();
    // 山腰石阶（一条通向山门的小路）
    ctx.strokeStyle = 'rgba(246,240,220,0.8)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(px - 118, baseY - 4);
    ctx.quadraticCurveTo(px - 52, baseY - 52, px - 6, baseY - 84);
    ctx.stroke();
    // 石阶横板
    ctx.strokeStyle = 'rgba(120,110,92,0.6)'; ctx.lineWidth = 2;
    for (let i = 0; i < 7; i++) {
      const k = i / 6;
      const sx3 = px - 118 + k * 112, sy3 = baseY - 4 - k * 80;
      ctx.beginPath(); ctx.moveTo(sx3 - 10, sy3); ctx.lineTo(sx3 + 10, sy3); ctx.stroke();
    }
    // 山门（洞门 + 弯月 + 三星 + 牌匾）—— 放大 1.9×，清楚可见
    ctx.save();
    ctx.translate(px - 4, baseY - 108);
    ctx.scale(1.9, 1.9);
    // 洞门石框
    ctx.beginPath();
    ctx.moveTo(-30, 10); ctx.lineTo(-30, -28);
    ctx.quadraticCurveTo(0, -50, 30, -28);
    ctx.lineTo(30, 10); ctx.closePath();
    ctx.fillStyle = '#3A3150'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,226,170,0.85)'; ctx.lineWidth = 1.6; ctx.stroke();
    // 门洞（黑，里面透光）
    ctx.beginPath();
    ctx.moveTo(-14, 10); ctx.lineTo(-14, -18);
    ctx.quadraticCurveTo(0, -32, 14, -18);
    ctx.lineTo(14, 10); ctx.closePath();
    ctx.fillStyle = '#181428'; ctx.fill();
    // 匾额
    ctx.fillStyle = '#241E36';
    ctx.fillRect(-26, -30, 52, 15);
    ctx.strokeStyle = 'rgba(255,222,150,0.85)'; ctx.lineWidth = 1.1;
    ctx.strokeRect(-26, -30, 52, 15);
    ctx.fillStyle = '#FFE0A0';
    ctx.font = `700 9px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(getLang() === 'zh' ? '斜月三星' : 'CAVE', 0, -22);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    // 洞内暖光
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const dg = ctx.createRadialGradient(0, -8, 2, 0, -8, 26);
    dg.addColorStop(0, `rgba(255,238,180,${(0.55 + Math.sin(t * 1.5) * 0.1).toFixed(3)})`);
    dg.addColorStop(1, 'rgba(255,236,170,0)');
    ctx.fillStyle = dg;
    ctx.beginPath(); ctx.arc(0, -8, 26, 0, TAU); ctx.fill();
    ctx.restore();
    // 门侧两株小松
    for (const sgn of [-1, 1]) {
      ctx.fillStyle = '#2E6A4C';
      ctx.beginPath();
      ctx.moveTo(sgn * 40, 12); ctx.lineTo(sgn * 40, -6); ctx.lineTo(sgn * 52, 12);
      ctx.closePath(); ctx.fill();
    }
    // 弯月 + 三星
    ctx.strokeStyle = 'rgba(255,244,206,0.98)'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, -62, 8.4, -0.35, Math.PI + 0.35); ctx.stroke();
    for (const [ox, oy] of [[-14, -50], [0, -78], [14, -50]]) {
      const tw = 0.55 + 0.45 * Math.abs(Math.sin(t * 2.2 + ox));
      ctx.fillStyle = `rgba(255,247,214,${tw.toFixed(3)})`;
      ctx.beginPath(); ctx.arc(ox, oy, 2.8, 0, TAU); ctx.fill();
    }
    ctx.restore();
    // 白鹤绕山
    drawCrane(ctx, px - 150, baseY - 128, t, 0.4);
    drawCrane(ctx, px + 96, baseY - 150, t, 1.9);
  }
  ctx.restore();

  /* ---- 松林（中景） ---- */
  for (const [px2, py2, ps] of [[70, HZ + 74, 1.0], [150, HZ + 62, 0.8], [236, HZ + 76, 0.72], [612, HZ + 86, 0.86], [684, HZ + 78, 0.7], [980, HZ + 78, 0.94], [1040, HZ + 70, 0.66]]) {
    ctx.save();
    ctx.translate(px2, py2);
    ctx.scale(ps, ps);
    ctx.fillStyle = '#6A4A2E';
    ctx.beginPath();
    ctx.moveTo(-5, 0); ctx.quadraticCurveTo(-2, -22, -3, -40);
    ctx.lineTo(3, -40); ctx.quadraticCurveTo(2, -22, 5, 0);
    ctx.closePath(); ctx.fill();
    for (let i = 0; i < 3; i++) {
      const w = 30 - i * 7, y = -36 - i * 20;
      ctx.beginPath();
      ctx.moveTo(-w, y);
      ctx.quadraticCurveTo(0, y - 26, w, y);
      ctx.closePath();
      ctx.fillStyle = i % 2 ? '#3E7A58' : '#33684C';
      ctx.fill();
      ctx.strokeStyle = 'rgba(18,44,34,0.5)'; ctx.lineWidth = 1.4; ctx.stroke();
    }
    ctx.restore();
  }

  /* ---- 山路（前景草地 + 石板小径） ---- */
  const gs = ctx.createLinearGradient(0, GY - 10, 0, H);
  gs.addColorStop(0, '#9FC86A');
  gs.addColorStop(0.36, '#6E9A4E');
  gs.addColorStop(1, '#2E4A2C');
  ctx.fillStyle = gs;
  ctx.beginPath();
  ctx.moveTo(-20, GY + 4);
  ctx.quadraticCurveTo(240, GY - 20, 520, GY + 2);
  ctx.quadraticCurveTo(800, GY + 22, W + 20, GY - 6);
  ctx.lineTo(W + 20, H + 10); ctx.lineTo(-20, H + 10);
  ctx.closePath(); ctx.fill();
  // 山路（连续的土黄色小径，从猴王脚下蜿蜒向山脚）
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(150, GY + 46);
  ctx.quadraticCurveTo(420, GY + 30, 640, GY + 16);
  ctx.quadraticCurveTo(760, GY + 6, 858, GY - 2);
  ctx.lineTo(872, GY + 12);
  ctx.quadraticCurveTo(766, GY + 24, 644, GY + 32);
  ctx.quadraticCurveTo(424, GY + 46, 154, GY + 62);
  ctx.closePath();
  const pg2 = ctx.createLinearGradient(0, GY, 0, GY + 64);
  pg2.addColorStop(0, 'rgba(226,208,164,0.95)');
  pg2.addColorStop(1, 'rgba(178,152,112,0.9)');
  ctx.fillStyle = pg2; ctx.fill();
  ctx.strokeStyle = 'rgba(90,74,50,0.42)'; ctx.lineWidth = 1.8; ctx.stroke();
  // 中间的石板点
  ctx.fillStyle = 'rgba(150,132,100,0.42)';
  for (let i = 0; i < 9; i++) {
    const k = i / 8;
    const sx2 = 210 + k * 590, sy2 = GY + 46 - k * 34;
    ctx.beginPath(); ctx.ellipse(sx2, sy2, 26 - k * 12, 6 - k * 2.6, 0.06, 0, TAU); ctx.fill();
  }
  ctx.restore();
  // 草叶
  ctx.strokeStyle = 'rgba(214,238,150,0.7)'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const gx = (i * 41.7) % W;
    const gyy = GY + 4 + Math.sin(gx * 0.02) * 8 + (i % 3) * 6;
    const bend = Math.sin(t * 1.7 + i) * 3;
    ctx.beginPath();
    ctx.moveTo(gx, gyy + 8);
    ctx.quadraticCurveTo(gx + bend, gyy - 4, gx + bend * 1.5, gyy - 15);
    ctx.stroke();
  }

  /* ---- 樵夫（右，斗笠柴斧 + 柴担，唱歌指路） ---- */
  // 柴担 + 柴捆
  ctx.save();
  ctx.translate(596, GY + 10);
  // 扁担（搭在肩上）
  ctx.strokeStyle = '#8A6A3C'; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-40, -44); ctx.lineTo(52, -50 + Math.sin(t * 1.6) * 2); ctx.stroke();
  // 右端柴捆
  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = i % 2 ? '#A88454' : '#8C6A40';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(26 + i * 2, -30 + i * 4);
    ctx.lineTo(58 + i * 2, -34 + i * 4);
    ctx.stroke();
  }
  // 捆绳
  ctx.strokeStyle = '#D8C08A'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(42, -34); ctx.lineTo(44, -12); ctx.stroke();
  ctx.restore();
  // 樵夫本体（画在最上层）
  ctx.save();
  ctx.translate(556, GY + 8);
  ctx.scale(1.5, 1.5);
  // 腿
  ctx.fillStyle = '#5A4632';
  ctx.fillRect(-8, -22, 6, 22); ctx.fillRect(2, -22, 6, 22);
  // 身（短褂）
  ctx.fillStyle = '#8E6A44';
  ctx.beginPath();
  ctx.moveTo(-10, -26); ctx.quadraticCurveTo(0, -30, 10, -26);
  ctx.lineTo(12, -44); ctx.lineTo(-12, -44);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(40,26,14,0.8)'; ctx.lineWidth = 1.4; ctx.stroke();
  // 左臂举斧（挥砍样）
  const swing = Math.sin(t * 1.4) * 0.16;
  ctx.save();
  ctx.translate(-10, -42);
  ctx.rotate(-0.16 + swing * 0.6);
  ctx.strokeStyle = '#8E6A44'; ctx.lineWidth = 5.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -18); ctx.stroke();
  // 斧柄 + 斧头
  ctx.strokeStyle = '#7A5230'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(0, -34); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-9, -34); ctx.lineTo(4, -38); ctx.lineTo(6, -26); ctx.lineTo(-8, -28);
  ctx.closePath();
  ctx.fillStyle = '#CFD8E2'; ctx.fill();
  ctx.strokeStyle = 'rgba(50,60,70,0.8)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
  // 右臂指出（指向右侧仙山）
  const point = -0.42 + Math.sin(t * 1.2) * 0.05;
  ctx.save();
  ctx.translate(10, -42);
  ctx.rotate(point);
  ctx.strokeStyle = '#8E6A44'; ctx.lineWidth = 5.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -20); ctx.stroke();
  ctx.fillStyle = '#E8C09A';
  ctx.beginPath(); ctx.arc(0, -22, 3.4, 0, TAU); ctx.fill();
  ctx.restore();
  // 头 + 斗笠 + 胡须
  ctx.fillStyle = '#E8C09A';
  ctx.beginPath(); ctx.arc(0, -50, 8.4, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(60,40,20,0.8)'; ctx.lineWidth = 1.4; ctx.stroke();
  // 胡须（唱）
  ctx.beginPath();
  ctx.moveTo(-4, -46); ctx.quadraticCurveTo(0, -38, 4, -46);
  ctx.fillStyle = 'rgba(240,238,228,0.95)'; ctx.fill();
  // 嘴（开合唱歌）
  const sing = 1.6 + (Math.sin(t * 6) + 1) * 1.6;
  ctx.fillStyle = '#8A3A30';
  ctx.beginPath(); ctx.ellipse(0, -44.6, 2.4, sing, 0, 0, TAU); ctx.fill();
  // 斗笠
  ctx.beginPath();
  ctx.moveTo(-16, -54); ctx.quadraticCurveTo(0, -74, 16, -54);
  ctx.closePath();
  ctx.fillStyle = '#D9B872'; ctx.fill();
  ctx.strokeStyle = 'rgba(90,66,26,0.8)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-16, -54); ctx.lineTo(16, -54); ctx.stroke();
  ctx.restore();

  // 歌声（音符飘出 + 指向仙山的虚线）
  ctx.save();
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.42 + i * 0.25) % 1;
    const nx = 520 - ph * 90 + Math.sin(ph * 6 + i) * 14;
    const ny = GY - 120 - ph * 54;
    ctx.globalAlpha = (1 - ph) * 0.95;
    ctx.font = `800 ${20 + (i % 2) * 6}px ${FONT}`;
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(70,52,30,0.75)';
    ctx.strokeText(i % 2 ? '♪' : '♫', nx, ny);
    ctx.fillStyle = '#FFF0B8';
    ctx.fillText(i % 2 ? '♪' : '♫', nx, ny);
  }
  ctx.restore();
  // 指向仙山的虚线箭头
  ctx.save();
  ctx.strokeStyle = 'rgba(255,246,214,0.85)';
  ctx.lineWidth = 2.4;
  ctx.setLineDash([8, 10]);
  ctx.beginPath();
  ctx.moveTo(600, GY - 60);
  ctx.quadraticCurveTo(700, GY - 132, 786, HZ + 62 - 122);
  ctx.stroke();
  ctx.setLineDash([]);
  // 箭头
  ctx.beginPath();
  ctx.moveTo(790, HZ - 62);
  ctx.lineTo(770, HZ - 66);
  ctx.lineTo(778, HZ - 46);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,246,214,0.9)'; ctx.fill();
  ctx.restore();

  /* ---- 猴王（左，人衣，侧身听） ---- */
  ctx.save();
  ctx.globalAlpha = 0.22; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(300, GY + 30, 26, 7, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(300, GY + 24);
  ctx.scale(1.95, 1.95);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, forceAng: -1.0, form: { armor: false, staff: false, cloud: false } }), t);
  drawHumanRobe(ctx);
  ctx.restore();
  // 猴王头顶的疑问/领悟气泡
  ctx.save();
  ctx.translate(330, GY - 128 + Math.sin(t * 1.8) * 4);
  ctx.beginPath(); ctx.ellipse(0, 0, 40, 30, 0, 0, TAU);
  ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.strokeStyle = 'rgba(70,50,30,0.55)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#5A3A1A';
  ctx.font = `800 30px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('?', 0, 1);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.restore();

  /* ---- 飞鸟 / 光点 / 飘叶 ---- */
  ctx.strokeStyle = 'rgba(255,252,236,0.7)'; ctx.lineWidth = 1.9; ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const bx = ((i * 146 + t * 28) % (W + 170)) - 85;
    const by = 76 + (i % 4) * 30 + Math.sin(t * 1.1 + i) * 6;
    const flap = Math.sin(t * 6 + i * 1.3) * 4.4;
    ctx.beginPath();
    ctx.moveTo(bx - 9, by + flap);
    ctx.quadraticCurveTo(bx - 3, by - 4.6, bx, by);
    ctx.quadraticCurveTo(bx + 3, by - 4.6, bx + 9, by + flap);
    ctx.stroke();
  }
  for (let i = 0; i < 18; i++) {
    const ph = (t * (0.1 + (i % 5) * 0.03) + i * 0.137) % 1;
    const qx = ((i * 137.5 + Math.sin(t * 0.7 + i) * 44) % (W + 80)) - 40;
    const qy = -16 + ph * (H - 170);
    ctx.save();
    ctx.translate(qx, qy);
    ctx.rotate(t * 1.5 + i * 1.3);
    ctx.globalAlpha = 0.55 + 0.3 * Math.sin(t * 3 + i);
    ctx.fillStyle = i % 3 ? '#C8E296' : '#F0D488';
    ctx.beginPath(); ctx.ellipse(0, 0, 4.8, 2.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;
  // 光斑
  for (let i = 0; i < 8; i++) {
    const ph = (t * 0.35 + i * 0.12) % 1;
    ctx.globalAlpha = (1 - ph) * 0.45;
    sparkle(ctx, 120 + i * 96, GY - 160 + ph * 110, 3.6 - ph * 1.8, '#FFFBE0');
  }
  ctx.globalAlpha = 1;
}

/* 结局幕 1 · 得名悟空（洞内） */
function sceneNaming(ctx, t, prog) {
  const GY = 372;          // 洞内地面

  /* ---- 洞内石壁 ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#140F0C');
  g.addColorStop(0.45, '#33261A');
  g.addColorStop(1, '#171009');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 岩壁层理
  ctx.save();
  ctx.strokeStyle = 'rgba(90,70,46,0.22)'; ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(-20, 60 + i * 46);
    ctx.quadraticCurveTo(240, 30 + i * 46, 500, 66 + i * 46);
    ctx.quadraticCurveTo(760, 96 + i * 44, W + 20, 52 + i * 46);
    ctx.stroke();
  }
  ctx.restore();
  // 洞顶钟乳石
  for (let i = 0; i < 16; i++) {
    const sx = i * 68 + (i % 3) * 20;
    const len = 34 + ((i * 37) % 62);
    const grd = ctx.createLinearGradient(sx - 16, 0, sx + 16, len);
    grd.addColorStop(0, '#3A2C20');
    grd.addColorStop(0.55, '#241B13');
    grd.addColorStop(1, '#161009');
    ctx.beginPath();
    ctx.moveTo(sx - 16, -4); ctx.quadraticCurveTo(sx - 6, len * 0.6, sx, len);
    ctx.quadraticCurveTo(sx + 6, len * 0.6, sx + 16, -4);
    ctx.closePath();
    ctx.fillStyle = grd; ctx.fill();
    ctx.strokeStyle = 'rgba(126,102,70,0.45)'; ctx.lineWidth = 1.4; ctx.stroke();
  }
  // 岩柱（左右两侧，撑起洞顶）
  for (const [rx2, rw] of [[112, 58], [918, 66]]) {
    const rgcol = ctx.createLinearGradient(rx2 - rw, 0, rx2 + rw, 0);
    rgcol.addColorStop(0, '#1A130D');
    rgcol.addColorStop(0.5, '#33271B');
    rgcol.addColorStop(1, '#181109');
    ctx.fillStyle = rgcol;
    ctx.beginPath();
    ctx.moveTo(rx2 - rw, 0); ctx.quadraticCurveTo(rx2 - rw * 0.6, 200, rx2 - rw * 1.15, H);
    ctx.lineTo(rx2 + rw * 1.15, H); ctx.quadraticCurveTo(rx2 + rw * 0.6, 200, rx2 + rw, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(120,96,64,0.32)'; ctx.lineWidth = 2; ctx.stroke();
  }
  // 左侧洞口（月光进的拱门）
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(4, H); ctx.lineTo(4, 130);
  ctx.quadraticCurveTo(48, 54, 96, 130);
  ctx.lineTo(96, H); ctx.closePath();
  ctx.fillStyle = 'rgba(190,220,255,0.16)'; ctx.fill();
  ctx.strokeStyle = 'rgba(206,230,255,0.35)'; ctx.lineWidth = 3; ctx.stroke();
  // 洞口外的斜月
  ctx.strokeStyle = 'rgba(226,240,255,0.85)'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(52, 108, 12, -0.4, Math.PI + 0.4); ctx.stroke();
  ctx.restore();
  // 左侧洞口 + 月光（斜月三星洞的门缝）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const mb = ctx.createLinearGradient(0, 0, 240, 300);
  mb.addColorStop(0, 'rgba(190,224,255,0.20)');
  mb.addColorStop(1, 'rgba(190,224,255,0)');
  ctx.fillStyle = mb;
  ctx.beginPath();
  ctx.moveTo(20, 40); ctx.lineTo(122, 40); ctx.lineTo(286, 380); ctx.lineTo(10, 380);
  ctx.closePath(); ctx.fill();
  ctx.restore();

  /* ---- 洞内地面（石台） ---- */
  const fl = ctx.createLinearGradient(0, GY, 0, H);
  fl.addColorStop(0, '#4C3A2A');
  fl.addColorStop(0.4, '#33261A');
  fl.addColorStop(1, '#150F0A');
  ctx.fillStyle = fl;
  ctx.beginPath();
  ctx.moveTo(-20, GY + 8);
  ctx.quadraticCurveTo(300, GY - 12, 620, GY + 6);
  ctx.quadraticCurveTo(820, GY + 18, W + 20, GY - 4);
  ctx.lineTo(W + 20, H + 10); ctx.lineTo(-20, H + 10);
  ctx.closePath(); ctx.fill();
  // 地砖缝
  ctx.strokeStyle = 'rgba(20,14,10,0.5)'; ctx.lineWidth = 1.6;
  for (let i = -4; i <= 4; i++) {
    ctx.beginPath();
    ctx.moveTo(512 + i * 120, GY + 4);
    ctx.lineTo(512 + i * 190, H);
    ctx.stroke();
  }
  for (let r = 0; r < 3; r++) {
    ctx.beginPath();
    ctx.moveTo(-20, GY + 26 + r * r * 16 + r * 14);
    ctx.stroke();
  }

  /* ---- 香炉 + 烛台 ---- */
  ctx.save();
  ctx.translate(512, GY + 6);
  // 炉身（三足）
  ctx.fillStyle = '#6E5A3A';
  ctx.beginPath();
  ctx.moveTo(-30, -34); ctx.quadraticCurveTo(-34, 0, -20, 6);
  ctx.lineTo(20, 6); ctx.quadraticCurveTo(34, 0, 30, -34);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(24,16,10,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  for (const dx of [-18, 0, 18]) ctx.fillRect(dx - 4, 6, 8, 12);
  // 炉口
  ctx.beginPath(); ctx.ellipse(0, -34, 30, 7, 0, 0, TAU);
  ctx.fillStyle = '#8A7048'; ctx.fill();
  ctx.strokeStyle = 'rgba(24,16,10,0.8)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 三炷香 + 火头
  for (const dx of [-10, 0, 10]) {
    ctx.strokeStyle = '#C8A070'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(dx, -34); ctx.lineTo(dx, -62); ctx.stroke();
    ctx.beginPath(); ctx.arc(dx, -64, 2.6 + Math.sin(t * 5 + dx) * 0.6, 0, TAU);
    ctx.fillStyle = '#FFD070'; ctx.fill();
  }
  // 烟
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.22 + i * 0.2) % 1;
    ctx.strokeStyle = `rgba(226,232,238,${(0.20 * (1 - ph)).toFixed(3)})`;
    ctx.lineWidth = 4.4;
    ctx.beginPath();
    ctx.moveTo(0, -70);
    ctx.bezierCurveTo(-18, -110 - ph * 50, 20, -150 - ph * 60, Math.sin(t + i) * 14, -200 - ph * 50);
    ctx.stroke();
  }
  ctx.restore();
  // 烛台（两侧，火苗摇动 + 光晕）
  for (const cx of [396, 628]) {
    ctx.save();
    ctx.translate(cx, GY + 10);
    ctx.fillStyle = '#7A6440';
    ctx.fillRect(-4, -34, 8, 34);
    ctx.beginPath(); ctx.ellipse(0, 0, 14, 5, 0, 0, TAU); ctx.fill();
    // 蜡烛
    ctx.fillStyle = '#F2E4C0';
    ctx.fillRect(-5, -52, 10, 18);
    // 火苗
    const fl2 = Math.sin(t * 7 + cx) * 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -70); ctx.quadraticCurveTo(7 + fl2, -58, 0, -52);
    ctx.quadraticCurveTo(-7 - fl2, -58, 0, -70);
    ctx.fillStyle = '#FFDC7A'; ctx.fill();
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const cgl = ctx.createRadialGradient(0, -60, 2, 0, -60, 80);
    cgl.addColorStop(0, `rgba(255,206,120,${(0.30 + Math.sin(t * 6 + cx) * 0.05).toFixed(3)})`);
    cgl.addColorStop(1, 'rgba(255,190,90,0)');
    ctx.fillStyle = cgl;
    ctx.beginPath(); ctx.arc(0, -60, 80, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  /* ---- 蒲团 ---- */
  for (const [px, py] of [[292, GY + 32], [744, GY + 26]]) {
    ctx.beginPath(); ctx.ellipse(px, py, 64, 18, 0, 0, TAU);
    ctx.fillStyle = '#7A5232'; ctx.fill();
    ctx.strokeStyle = 'rgba(30,20,12,0.8)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(px, py - 4, 56, 14, 0, 0, TAU);
    ctx.fillStyle = 'rgba(196,152,96,0.35)'; ctx.fill();
  }

  /* ---- 祖师（右侧高坐，光环 + 拂尘） ---- */
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const halo = ctx.createRadialGradient(730, GY - 110, 10, 730, GY - 110, 160);
  halo.addColorStop(0, `rgba(255,238,190,${(0.30 + Math.sin(t * 1.3) * 0.06).toFixed(3)})`);
  halo.addColorStop(1, 'rgba(255,230,170,0)');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(730, GY - 110, 160, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.globalAlpha = 0.24; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(748, GY + 28, 56, 13, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(748, GY + 22);
  ctx.scale(2.7, 2.7);
  drawSageArt(ctx, 0, 0, t, 0.2);
  ctx.restore();

  /* ---- 石猴叩首（左，俯身 + 叩首动势） ---- */
  const bow = 0.5 + Math.sin(t * 2.2) * 0.5;      // 叩首节律
  ctx.save();
  ctx.globalAlpha = 0.24; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(300, GY + 38, 44, 11, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(300, GY + 34);
  ctx.rotate(0.16 + bow * 0.16);
  ctx.scale(2.9, 2.9 * (1 - bow * 0.08));
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, forceAng: -1.15, form: { armor: false, staff: false, cloud: false } }), t);
  drawHumanRobe(ctx);
  ctx.restore();
  // 叩首的弧线（额前点点）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.4 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(255,240,200,${(0.6 * (1 - ph)).toFixed(3)})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(250, GY + 8, 14 + ph * 26, -0.9, 0.5);
    ctx.stroke();
  }
  // 「好！好！好！」三个气泡
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.42 + i * 0.3) % 1;
    ctx.save();
    ctx.globalAlpha = 0.9 * (1 - ph * 0.55);
    const bx2 = 238 + i * 20 - ph * 12;
    const by2 = GY - 116 - i * 24 - ph * 16;
    ctx.translate(bx2, by2);
    ctx.beginPath(); ctx.ellipse(0, 0, 26, 19, 0, 0, TAU);
    ctx.fillStyle = 'rgba(255,250,234,0.96)'; ctx.fill();
    ctx.strokeStyle = 'rgba(80,54,28,0.6)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#7A3A18';
    ctx.font = `800 20px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(getLang() === 'zh' ? '好' : 'YES', 0, 1);
    ctx.restore();
  }
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 石壁上浮现的金字「孫悟空」 ---- */
  ctx.save();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const k = Math.min(1, prog * 1.5 + 0.3);
  ctx.globalAlpha = k;
  ctx.font = `800 46px ${FONT}`;
  const chars = getLang() === 'zh' ? ['孫', '悟', '空'] : ['SUN', 'WU', 'KONG'];
  chars.forEach((ch, i) => {
    const cy = 76 + i * 52 - k * 10;
    ctx.save();
    ctx.shadowColor = 'rgba(255,206,110,0.95)';
    ctx.shadowBlur = 18;
    ctx.strokeStyle = 'rgba(120,70,20,0.85)'; ctx.lineWidth = 5;
    ctx.strokeText(ch, 512, cy);
    ctx.fillStyle = 'rgba(255,222,132,0.96)';
    ctx.fillText(ch, 512, cy);
    ctx.restore();
  });
  ctx.restore();
  // 金字周围的光 + 升腾的光点
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const rg = ctx.createRadialGradient(512, 140, 8, 512, 140, 210);
  rg.addColorStop(0, `rgba(255,214,120,${(0.16 * k).toFixed(3)})`);
  rg.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = rg;
  ctx.beginPath(); ctx.arc(512, 140, 210, 0, TAU); ctx.fill();
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.3 + i * 0.055) % 1;
    ctx.globalAlpha = (1 - ph) * 0.7;
    sparkle(ctx, 400 + (i * 61) % 230, 300 - ph * 250, 3.4 - ph * 1.8, '#FFE9B0');
  }
  ctx.restore();
  ctx.globalAlpha = 1;

  /* ---- 后排弟子剪影（衬托洞中众人） ---- */
  ctx.fillStyle = 'rgba(18,12,8,0.82)';
  for (const [dx2, ds, ph] of [[470, 0.95, 0.2], [560, 0.88, 1.4]]) {
    const nod = Math.sin(t * 1.1 + ph) * 2.4;
    ctx.save();
    ctx.translate(dx2, GY + 10 + (ds < 0.9 ? 6 : 0));
    ctx.scale(ds, ds);
    ctx.beginPath();
    ctx.ellipse(0, -26, 13, 26, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(nod * 0.4, -56 + nod, 10, 0, TAU); ctx.fill();
    ctx.restore();
  }

  /* ---- 飘尘（洞内微光） ---- */
  for (let i = 0; i < 40; i++) {
    const ph = (t * 0.05 + (i % 7) * 0.14) % 1;
    const dx3 = hash(i, 13) * W;
    const dy3 = 60 + ph * (H - 140);
    ctx.fillStyle = `rgba(255,226,170,${(0.06 + (i % 5) * 0.03).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(dx3, dy3, 1.4 + (i % 3) * 0.5, 0, TAU); ctx.fill();
  }
}

/* 结局幕 2 · 学艺七年（云海 + 白鹤 + 七十二变星芒） */
function sceneLearn(ctx, t, prog) {
  const GY = 372;

  /* ---- 天：从深夜到黎明 ---- */
  const sky = ctx.createLinearGradient(0, 0, 0, 340);
  sky.addColorStop(0, '#101A38');
  sky.addColorStop(0.42, '#22365E');
  sky.addColorStop(0.78, '#5E6E92');
  sky.addColorStop(1, '#C8B49A');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 360);
  // 星
  for (let i = 0; i < 70; i++) {
    const sx = hash(i, 3) * W;
    const sy = hash(i, 7) * 240;
    const tw = 0.3 + 0.7 * Math.abs(Math.sin(t * 1.4 + i));
    ctx.fillStyle = `rgba(236,244,255,${(0.25 + tw * 0.5).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(sx, sy, 1 + (i % 3) * 0.6, 0, TAU); ctx.fill();
  }
  // 残月
  ctx.save();
  ctx.strokeStyle = 'rgba(240,246,255,0.9)'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(950, 74, 20, -0.5, Math.PI + 0.5); ctx.stroke();
  ctx.restore();

  /* ---- 云海（多层） ---- */
  for (const [by, col, amp, sp] of [[330, '#8FA6C4', 22, 10], [352, '#BCC8DC', 30, 16], [386, '#E4E8F0', 36, 24]]) {
    ctx.beginPath();
    ctx.moveTo(-10, H + 10);
    for (let x = -10; x <= W + 10; x += 20) {
      const y = by + Math.sin((x + t * sp) * 0.011) * amp + Math.sin((x - t * sp * 0.6) * 0.03) * amp * 0.3;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W + 10, H + 10);
    ctx.closePath();
    ctx.fillStyle = col; ctx.fill();
  }
  // 云团（散在云海上）
  for (let i = 0; i < 7; i++) {
    const cx = (i * 168 + t * (6 + i)) % (W + 300) - 150;
    ctx.save();
    ctx.globalAlpha = 0.55;
    drawCloud(ctx, cx, 322 + (i % 3) * 26, 1.1 + (i % 2) * 0.4, 0.75);
    ctx.restore();
  }
  // 白鹤两只
  drawCrane(ctx, 612, 186, t, 0.3);
  drawCrane(ctx, 916, 232, t, 1.7);

  /* ---- 左：洞中习字焚香（洞口画成一扇岩拱窗） ---- */
  ctx.save();
  // 岩拱
  ctx.beginPath();
  ctx.moveTo(48, H); ctx.lineTo(48, 150);
  ctx.quadraticCurveTo(260, 44, 472, 150);
  ctx.lineTo(472, H); ctx.closePath();
  const rg = ctx.createLinearGradient(0, 60, 0, H);
  rg.addColorStop(0, '#3A2C1E');
  rg.addColorStop(0.6, '#2A1E14');
  rg.addColorStop(1, '#180F0A');
  ctx.fillStyle = rg; ctx.fill();
  ctx.strokeStyle = 'rgba(150,116,72,0.55)'; ctx.lineWidth = 6; ctx.stroke();
  // 洞内暖光
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const wg = ctx.createRadialGradient(252, 300, 20, 252, 300, 260);
  wg.addColorStop(0, 'rgba(255,196,110,0.34)');
  wg.addColorStop(1, 'rgba(255,186,96,0)');
  ctx.fillStyle = wg;
  ctx.beginPath(); ctx.arc(252, 300, 260, 0, TAU); ctx.fill();
  ctx.restore();
  // 洞内地面
  ctx.fillStyle = '#2A1E14';
  ctx.fillRect(48, 356, 424, H - 356);
  ctx.fillStyle = 'rgba(150,116,72,0.25)';
  ctx.fillRect(48, 356, 424, 4);
  // 书案
  ctx.fillStyle = '#6A4A2E';
  ctx.fillRect(92, 330, 152, 12);
  ctx.fillRect(100, 342, 10, 32);
  ctx.fillRect(226, 342, 10, 32);
  // 案上：竹简 + 砚 + 蜡烛
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i % 2 ? '#E8D8A8' : '#D6C28E';
    ctx.fillRect(104 + i * 10, 322, 8, 8);
  }
  ctx.fillStyle = '#3A3230';
  ctx.fillRect(168, 324, 20, 6);
  // 烛
  ctx.fillStyle = '#F2E4C0';
  ctx.fillRect(196, 306, 8, 24);
  const cfl = Math.sin(t * 7) * 2;
  ctx.beginPath();
  ctx.moveTo(200, 288); ctx.quadraticCurveTo(206 + cfl, 300, 200, 306);
  ctx.quadraticCurveTo(194 - cfl, 300, 200, 288);
  ctx.fillStyle = '#FFDC7A'; ctx.fill();
  // 香炉
  // 香炉（移前，避免被祖师遮挡）
  ctx.save();
  ctx.translate(292, 0);
  for (const dx of [-14, 24]) ctx.fillRect(dx, 356, 8, 10);
  ctx.fillStyle = '#6E5A3A';
  ctx.beginPath();
  ctx.moveTo(-22, 318); ctx.quadraticCurveTo(-28, 352, -14, 358);
  ctx.lineTo(14, 358); ctx.quadraticCurveTo(28, 352, 22, 318);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(24,16,10,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 318, 22, 5.4, 0, 0, TAU);
  ctx.fillStyle = '#8A7048'; ctx.fill();
  ctx.fillStyle = '#C8A070';
  for (const dx of [-9, 0, 9]) ctx.fillRect(dx - 1, 292, 2.4, 26);
  for (const dx of [-9, 0, 9]) {
    ctx.beginPath(); ctx.arc(dx, 288, 2.8 + Math.sin(t * 5 + dx) * 0.6, 0, TAU);
    ctx.fillStyle = '#FFD070'; ctx.fill();
  }
  ctx.restore();
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.24 + i * 0.25) % 1;
    ctx.strokeStyle = `rgba(230,236,242,${(0.22 * (1 - ph)).toFixed(3)})`;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(292, 282);
    ctx.bezierCurveTo(278, 246 - ph * 44, 308, 216 - ph * 50, 290 + Math.sin(t + i) * 10, 182 - ph * 40);
    ctx.stroke();
  }
  // 陈设竹简架
  ctx.fillStyle = '#5A3F26';
  ctx.fillRect(316, 268, 96, 6);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? '#DCC894' : '#C9B27C';
    ctx.fillRect(322 + i * 14, 250, 8, 18);
  }
  // 祖师（洞内左后，坐蒲团）
  ctx.save();
  ctx.translate(390, 356);
  ctx.scale(1.7, 1.7);
  drawSageArt(ctx, 0, 0, t, 0.2);
  ctx.restore();
  // 悟空跪坐习字（案前，握笔）
  ctx.save();
  ctx.translate(150, 356);
  ctx.rotate(0.2);
  ctx.scale(1.75, 1.75);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, forceAng: -1.1, form: { armor: false, staff: false, cloud: false } }), t);
  drawHumanRobe(ctx);
  ctx.restore();
  // 笔（在案上方轻动）
  // 案上展开的竹简（两片铺开 + 简文）
  ctx.save();
  ctx.translate(196, 322);
  ctx.fillStyle = '#E8D8A8';
  ctx.fillRect(-42, -9, 40, 9);
  ctx.fillStyle = '#D8C492';
  ctx.fillRect(-2, -9, 40, 9);
  ctx.strokeStyle = 'rgba(120,92,50,0.7)'; ctx.lineWidth = 1.2;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath(); ctx.moveTo(-38 + i * 7, -9); ctx.lineTo(-38 + i * 7, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(2 + i * 7, -9); ctx.lineTo(2 + i * 7, 0); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(60,40,20,0.75)'; ctx.lineWidth = 1.4; ctx.strokeRect(-42, -9, 80, 9);
  ctx.restore();
  // 毛笔（在悟空手上，随书写轻动）
  ctx.strokeStyle = '#6A4A2E'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  const wx = 152 + Math.sin(t * 3.4) * 7;
  const wy = 318 + Math.cos(t * 3.4) * 3;
  ctx.beginPath(); ctx.moveTo(wx, wy - 20); ctx.lineTo(wx + 2, wy - 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(wx + 2, wy + 2, 3, 5, 0.1, 0, TAU);
  ctx.fillStyle = '#2A2420'; ctx.fill();
  ctx.restore();

  /* ---- 右：筋斗云 + 七十二变 ---- */
  // 速度线
  ctx.save();
  ctx.strokeStyle = 'rgba(255,238,190,0.35)';
  ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const y = 226 + i * 13 + Math.sin(t * 2 + i) * 4;
    const ph = (t * 0.5 + i * 0.11) % 1;
    ctx.globalAlpha = 0.5 * (1 - ph);
    ctx.beginPath();
    ctx.moveTo(540 + ph * 150, y);
    ctx.lineTo(640 + ph * 150, y - 6);
    ctx.stroke();
  }
  ctx.restore();
  // 筋斗云：向上翻卷的云尾 + 旋转弧线
  ctx.save();
  ctx.globalAlpha = 0.75;
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.9 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(255,236,186,${(0.6 * (1 - ph)).toFixed(3)})`;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.ellipse(760, 296, 62 + ph * 70, 20 + ph * 30, -0.3, 0.4, Math.PI * 1.5);
    ctx.stroke();
  }
  ctx.restore();
  // 筋斗云（卷云）
  ctx.save();
  ctx.translate(760, 300 + Math.sin(t * 1.8) * 8);
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.8 + i * 0.25) % 1;
    ctx.globalAlpha = 0.65 * (1 - ph * 0.6);
    ctx.fillStyle = '#FFF6E2';
    ctx.beginPath();
    ctx.ellipse(-80 - ph * 120, 18 + Math.sin(i * 1.7) * 8, 46 - ph * 16, 15 - ph * 4, 0, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // 云身（三团）
  for (const [dx, dy, rr2] of [[-42, 8, 30], [-8, -8, 38], [36, 4, 32], [70, 14, 20]]) {
    const cg2 = ctx.createRadialGradient(dx - rr2 * 0.3, dy - rr2 * 0.4, 3, dx, dy, rr2);
    cg2.addColorStop(0, '#FFFFFF');
    cg2.addColorStop(0.6, '#F6EEDA');
    cg2.addColorStop(1, 'rgba(226,214,190,0.2)');
    ctx.fillStyle = cg2;
    ctx.beginPath(); ctx.arc(dx, dy, rr2, 0, TAU); ctx.fill();
  }
  // 金色卷云纹
  ctx.strokeStyle = 'rgba(255,206,120,0.85)'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 2; i++) {
    ctx.beginPath();
    ctx.arc(-24 + i * 46, 2 + i * 4, 13, 0.6, Math.PI * 1.7);
    ctx.stroke();
  }
  ctx.restore();
  // 悟空乘云（放大）
  ctx.save();
  ctx.translate(752, 244 + Math.sin(t * 1.8) * 8);
  ctx.scale(2.5, 2.5);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, forceAng: -1.0, form: { armor: false, staff: false, cloud: false } }), t);
  ctx.restore();
  // 七十二变：金环 + 环绕的变身剪影（深色，压亮云海）
  ctx.save();
  ctx.translate(760, 214);
  // 金环（虚线弧，缓慢旋转）
  ctx.strokeStyle = 'rgba(255,222,146,0.9)'; ctx.lineWidth = 4;
  ctx.setLineDash([12, 10]);
  ctx.lineDashOffset = -t * 26;
  ctx.beginPath(); ctx.ellipse(0, 0, 186, 104, 0, 0, TAU); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = 'rgba(255,236,180,0.4)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(0, 0, 170, 92, 0, 0, TAU); ctx.stroke();
  // 十二个变化剪影（深紫底 + 金描边）
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * TAU + t * 0.3;
    const rx2 = Math.cos(ang) * 186;
    const ry2 = Math.sin(ang) * 104;
    const ph = (t * 0.45 + i * 0.17) % 1;
    ctx.save();
    ctx.translate(rx2, ry2);
    ctx.scale(2.05, 2.05);
    ctx.rotate(Math.cos(ang) * 0.3);
    ctx.globalAlpha = 0.78 + 0.22 * Math.sin(ph * Math.PI);
    const col = ['#5B3E8E', '#7A3E6E', '#2E5C86', '#3E7A5C', '#8A5A2E', '#6E4A96'][i % 6];
    ctx.fillStyle = col;
    ctx.strokeStyle = 'rgba(255,238,180,1)'; ctx.lineWidth = 1.8;
    if (i % 4 === 0) {          // 鸟（展翅）
      ctx.beginPath();
      ctx.moveTo(0, -9); ctx.quadraticCurveTo(15, -6, 3, 7);
      ctx.lineTo(-3, 7); ctx.quadraticCurveTo(-15, -6, 0, -9);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (i % 4 === 1) {   // 鱼
      ctx.beginPath();
      ctx.ellipse(-2, 0, 10, 6, 0, 0, TAU);
      ctx.moveTo(8, 0); ctx.lineTo(18, -6); ctx.lineTo(18, 6); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if (i % 4 === 2) {   // 走兽（虎/鹿）
      ctx.beginPath();
      ctx.ellipse(0, 2, 11, 7, 0, 0, TAU);
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(-10, -6, 5, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(-17, -14); ctx.lineTo(-10, -10); ctx.closePath(); ctx.fill();
    } else {                    // 树/石
      ctx.beginPath();
      ctx.moveTo(0, -11); ctx.lineTo(9, 4); ctx.lineTo(4, 4); ctx.lineTo(4, 10);
      ctx.lineTo(-4, 10); ctx.lineTo(-4, 4); ctx.lineTo(-9, 4);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
  // 标注「七十二变」
  ctx.save();
  ctx.globalAlpha = 0.92;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `800 16px ${FONT}`;
  ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(24,18,40,0.75)';
  const lbl = getLang() === 'zh' ? '七十二变' : '72 TRANSFORMATIONS';
  ctx.strokeText(lbl, 760, 112);
  ctx.fillStyle = '#FFE4A6';
  ctx.fillText(lbl, 760, 112);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  // 星芒
  for (let i = 0; i < 10; i++) {
    const ph = (t * 0.4 + i * 0.1) % 1;
    ctx.globalAlpha = (1 - ph) * 0.8;
    sparkle(ctx, 600 + (i * 53) % 360, 130 + (i * 37) % 160, 3.6 - ph * 2, '#FFF2C8');
  }
  ctx.globalAlpha = 1;

  /* ---- 贯通左右的金光带（洞中 → 云上） ---- */
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const band = ctx.createLinearGradient(430, 300, 640, 250);
  band.addColorStop(0, 'rgba(255,206,120,0)');
  band.addColorStop(0.5, 'rgba(255,214,140,0.26)');
  band.addColorStop(1, 'rgba(255,232,180,0)');
  ctx.fillStyle = band;
  ctx.beginPath();
  ctx.moveTo(430, 316);
  ctx.quadraticCurveTo(540, 250, 648, 262);
  ctx.lineTo(640, 296);
  ctx.quadraticCurveTo(540, 292, 446, 342);
  ctx.closePath(); ctx.fill();
  ctx.restore();

  /* ---- 七年（七粒金珠 + 七道年轮） ---- */
  ctx.save();
  ctx.translate(512, 66);
  ctx.strokeStyle = 'rgba(255,226,160,0.35)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-84, 0); ctx.lineTo(84, 0); ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const cx2 = -72 + i * 24;
    const pl = 0.55 + 0.35 * Math.abs(Math.sin(t * 1.6 + i * 0.6));
    // 年轮
    for (let r = 2; r >= 1; r--) {
      ctx.beginPath(); ctx.arc(cx2, 0, 8.4 + r * 2.6, 0, TAU);
      ctx.strokeStyle = `rgba(255,214,130,${(0.4 * pl).toFixed(3)})`; ctx.lineWidth = 1.6; ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(cx2, 0, 8.4, 0, TAU);
    ctx.fillStyle = `rgba(255,212,116,${(0.62 + pl * 0.3).toFixed(3)})`; ctx.fill();
    ctx.strokeStyle = 'rgba(255,240,190,0.85)'; ctx.lineWidth = 1.6; ctx.stroke();
    sparkle(ctx, cx2, 0, 4.4 * pl, '#FFEDB8');
  }
  ctx.restore();
  ctx.save();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha = 0.9;
  ctx.font = `700 13px ${FONT}`;
  ctx.fillStyle = 'rgba(255,236,186,0.85)';
  ctx.fillText(getLang() === 'zh' ? '学艺七年' : 'SEVEN YEARS', 512, 92);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  // 上升光点
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.06) % 1;
    ctx.globalAlpha = (1 - ph) * 0.55;
    sparkle(ctx, 90 + (i * 71) % 840, 340 - ph * 200, 3 - ph * 1.6, '#FFEFC0');
  }
  ctx.globalAlpha = 1;
}

/* 结局幕（3-1）：渡海南赡部洲 · 上岸 */
function sceneLandfall(ctx, t, prog) {
  const GY = 356;          // 岸线
  const HZ = 296;          // 海平线

  drawBackdrop(ctx, 'day', t);

  // 远岸与人间的城郭剪影（远处地平线）
  ctx.save();
  ctx.globalAlpha = 0.75;
  ridge(ctx, 0, HZ + 6, 52, '#7FA8A0', 5.4, 0.0048, 0.9);
  ctx.restore();
  // 远处城郭（城墙 + 塔 + 帆影）
  ctx.save();
  ctx.globalAlpha = 0.78;
  ctx.fillStyle = '#5E7E88';
  ctx.fillRect(830, HZ - 30, 150, 34);
  for (let i = 0; i < 5; i++) ctx.fillRect(838 + i * 30, HZ - 42, 16, 14);
  // 城楼
  ctx.beginPath();
  ctx.moveTo(884, HZ - 42); ctx.lineTo(914, HZ - 42);
  ctx.lineTo(908, HZ - 56); ctx.lineTo(890, HZ - 56);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(874, HZ - 56); ctx.lineTo(924, HZ - 56); ctx.lineTo(912, HZ - 66); ctx.lineTo(886, HZ - 66);
  ctx.closePath(); ctx.fill();
  // 炊烟（"有了人烟"）
  for (let i = 0; i < 4; i++) {
    const sx0 = 846 + i * 30;
    for (let k = 0; k < 5; k++) {
      const ph = (t * 0.22 + i * 0.21 + k * 0.2) % 1;
      ctx.globalAlpha = (1 - ph) * 0.5;
      ctx.beginPath();
      ctx.arc(sx0 + ph * 26 + Math.sin(t * 1.4 + k + i) * 6, HZ - 40 - ph * 84, 5 + ph * 12, 0, TAU);
      ctx.fillStyle = '#F6F0E4';
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  // 帆影
  for (const [fx, fs] of [[770, 0.8], [806, 0.62], [700, 0.5]]) {
    ctx.beginPath();
    ctx.moveTo(fx, HZ - 2);
    ctx.lineTo(fx, HZ - 26 * fs - 14);
    ctx.lineTo(fx + 16 * fs, HZ - 2);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  // 海
  const sea = ctx.createLinearGradient(0, HZ, 0, H + 10);
  sea.addColorStop(0, '#A8DAE8');
  sea.addColorStop(0.24, '#4CA6C4');
  sea.addColorStop(0.62, '#207194');
  sea.addColorStop(1, '#0A3450');
  ctx.fillStyle = sea;
  ctx.fillRect(0, HZ, W, H - HZ + 10);
  for (let k = 0; k < 6; k++) {
    const y0 = HZ + 12 + k * 17;
    ctx.strokeStyle = `rgba(226,248,255,${(0.22 - k * 0.028).toFixed(3)})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 22) {
      const y = y0 + Math.sin((x + t * 30) * 0.018 + k) * 3;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // 沙滩（前景，左高右低）
  const shore = ctx.createLinearGradient(0, GY - 16, 0, H);
  shore.addColorStop(0, '#E8D2A0');
  shore.addColorStop(0.42, '#BC9660');
  shore.addColorStop(1, '#5C4430');
  ctx.fillStyle = shore;
  ctx.beginPath();
  ctx.moveTo(-20, GY + 24);
  ctx.quadraticCurveTo(260, GY - 12, 540, GY + 14);
  ctx.quadraticCurveTo(780, GY + 36, W + 20, GY + 8);
  ctx.lineTo(W + 20, H + 10); ctx.lineTo(-20, H + 10);
  ctx.closePath(); ctx.fill();
  // 湿沙带 + 浪沫
  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.strokeStyle = 'rgba(255,250,238,0.92)'; ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(240, GY + 64 + Math.sin(t * 0.9) * 5);
  ctx.quadraticCurveTo(600, GY + 44, W + 20, GY + 66);
  ctx.stroke();
  ctx.restore();
  // 沙粒 + 贝壳
  ctx.fillStyle = 'rgba(120,86,50,0.32)';
  for (let i = 0; i < 50; i++) {
    const px = (i * 71.3) % W;
    const py = GY + 26 + ((i * 37) % 90);
    ctx.beginPath(); ctx.arc(px, py, 1.4, 0, TAU); ctx.fill();
  }
  for (const [sx2, sy2] of [[150, GY + 48], [640, GY + 62], [860, GY + 40]]) {
    ctx.beginPath(); ctx.ellipse(sx2, sy2, 9, 5.4, 0.2, Math.PI, TAU);
    ctx.fillStyle = '#FBEBD8'; ctx.fill();
    ctx.strokeStyle = 'rgba(160,120,90,0.6)'; ctx.lineWidth = 1.4; ctx.stroke();
  }

  // 搁浅的竹筏（左）
  const bob = Math.sin(t * 1.6) * 2.4;
  ctx.save();
  ctx.translate(196, GY + 1 + bob);
  ctx.rotate(-0.09 + Math.sin(t * 1.2) * 0.014);
  for (let i = 0; i < 8; i++) {
    const yy = -6 + i * 5.2;
    const g2 = ctx.createLinearGradient(0, yy, 0, yy + 5.6);
    g2.addColorStop(0, '#E6D096');
    g2.addColorStop(1, '#9C7E40');
    ctx.fillStyle = g2;
    ctx.beginPath();
    ctx.moveTo(-68, yy);
    ctx.lineTo(66, yy + 1);
    ctx.quadraticCurveTo(78, yy + 1.4, 70, yy + 5.6);
    ctx.lineTo(-62, yy + 5.2);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(60,40,14,0.5)'; ctx.lineWidth = 1.1; ctx.stroke();
  }
  ctx.strokeStyle = '#6E5230'; ctx.lineWidth = 3;
  for (const bx of [-46, 38]) {
    ctx.beginPath(); ctx.moveTo(bx, -8); ctx.lineTo(bx + 2, 38); ctx.stroke();
  }
  ctx.restore();
  // 筏下水痕
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.7 + i * 0.2) % 1;
    ctx.strokeStyle = `rgba(240,252,255,${(0.42 * (1 - ph)).toFixed(3)})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(196 + i * 12 - 20, GY + 54, 18 + ph * 24, 4.4 + ph * 7, 0, Math.PI, TAU);
    ctx.stroke();
  }

  // 猴王：跳到岸上（落地扬沙），回头望海
  const land = Math.min(1, Math.max(0.15, prog * 1.2 + 0.1));
  const hx = 420 + land * 54;
  // 虚线的跳跃弧（从竹筏到落点，交代"跳上岸"的动势）
  ctx.save();
  ctx.strokeStyle = 'rgba(255,252,236,0.75)';
  ctx.lineWidth = 2.4;
  ctx.setLineDash([7, 9]);
  ctx.beginPath();
  ctx.moveTo(300, GY + 26);
  ctx.quadraticCurveTo((300 + hx) / 2, GY - 96, hx, GY + 26);
  ctx.stroke();
  ctx.restore();
  // 落地冲击环
  for (let i = 0; i < 2; i++) {
    const ph = (t * 0.55 + i * 0.5) % 1;
    ctx.strokeStyle = `rgba(255,250,235,${(0.5 * (1 - ph)).toFixed(3)})`;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(hx, GY + 34, 26 + ph * 40, 7 + ph * 12, 0, 0, TAU);
    ctx.stroke();
  }
  const hopT = Math.abs(Math.sin(t * 1.6)) * 4 * (1 - land * 0.5);
  ctx.save();
  ctx.globalAlpha = 0.24; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(hx, GY + 34, 26, 7, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(hx, GY + 26 - hopT);
  ctx.scale(2.15, 2.15);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, forceAng: -1.05, form: { armor: false, staff: false, cloud: false } }), t);
  ctx.restore();
  // 落地扬起的沙尘
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.8 + i * 0.2) % 1;
    ctx.globalAlpha = (1 - ph) * 0.45;
    ctx.fillStyle = '#F2DDB6';
    ctx.beginPath();
    ctx.ellipse(hx - 26 + i * 14, GY + 44 - ph * 16, 9 + ph * 12, 5 + ph * 6, 0, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // 岸上的渔人（人间气息）：一个渔夫 + 晾网 + 鱼篓
  ctx.save();
  ctx.translate(706, GY + 28);
  ctx.scale(1.25, 1.25);
  // 晾网杆
  ctx.strokeStyle = '#7A5A34'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-52, 6); ctx.lineTo(-52, -74); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-52, -70); ctx.lineTo(26, -70); ctx.stroke();
  // 网（菱形网格）
  ctx.strokeStyle = 'rgba(238,232,214,0.85)'; ctx.lineWidth = 1.4;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(-48 + i * 12, -66);
    ctx.lineTo(-42 + i * 12, -18);
    ctx.stroke();
  }
  for (let j = 0; j < 4; j++) {
    ctx.beginPath();
    ctx.moveTo(-50, -62 + j * 12);
    ctx.lineTo(20, -58 + j * 12);
    ctx.stroke();
  }
  // 鱼篓
  ctx.fillStyle = '#B79A62';
  ctx.beginPath(); ctx.ellipse(-16, 2, 12, 10, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(70,50,22,0.7)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-22, -8); ctx.lineTo(-10, -8); ctx.stroke();
  // 渔夫（斗笠 + 蓑衣剪影）
  ctx.save();
  ctx.translate(6, 0);
  ctx.fillStyle = '#4A5A6A';
  ctx.beginPath();
  ctx.moveTo(-9, 0); ctx.quadraticCurveTo(-11, -26, 0, -30);
  ctx.quadraticCurveTo(11, -26, 9, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#E0C08A';
  ctx.beginPath(); ctx.arc(0, -34, 7.4, 0, TAU); ctx.fill();
  // 斗笠
  ctx.beginPath();
  ctx.moveTo(-15, -36); ctx.quadraticCurveTo(0, -56, 15, -36); ctx.closePath();
  ctx.fillStyle = '#D9B872'; ctx.fill();
  ctx.strokeStyle = 'rgba(90,66,26,0.75)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();
  ctx.restore();

  // 远处人物剪影（走动的人 / 挑担）
  ctx.fillStyle = 'rgba(60,74,86,0.72)';
  for (const [fx, fs, ph] of [[600, 1.0, 0.3], [646, 0.9, 1.7], [782, 0.84, 2.6]]) {
    const sway = Math.sin(t * 1.4 + ph) * 2;
    ctx.save();
    ctx.translate(fx, GY + 30 + (fs < 0.95 ? 4 : 0));
    ctx.scale(fs, fs);
    ctx.beginPath(); ctx.ellipse(0 + sway, -14, 5.4, 13, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(0 + sway, -30, 5.2, 0, TAU); ctx.fill();
    ctx.restore();
  }

  // 飞鸟 / 飘叶
  ctx.strokeStyle = 'rgba(246,250,255,0.6)'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const bx = ((i * 152 + t * 24) % (W + 160)) - 80;
    const by = 72 + (i % 3) * 28 + Math.sin(t * 1.1 + i) * 6;
    const flap = Math.sin(t * 6 + i * 1.3) * 4;
    ctx.beginPath();
    ctx.moveTo(bx - 8, by + flap);
    ctx.quadraticCurveTo(bx - 2.6, by - 4, bx, by);
    ctx.quadraticCurveTo(bx + 2.6, by - 4, bx + 8, by + flap);
    ctx.stroke();
  }
  for (let i = 0; i < 12; i++) {
    const ph = (t * (0.1 + (i % 5) * 0.03) + i * 0.137) % 1;
    const qx = ((i * 137.5 + Math.sin(t * 0.7 + i) * 40) % (W + 80)) - 40;
    const qy = -16 + ph * (H - 190);
    ctx.save();
    ctx.translate(qx, qy);
    ctx.rotate(t * 1.4 + i * 1.3);
    ctx.globalAlpha = 0.45 + 0.3 * Math.sin(t * 3 + i);
    ctx.fillStyle = '#FFF0C8';
    ctx.beginPath(); ctx.ellipse(0, 0, 4.2, 2.2, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

export const art = {
  name: 'sea',
  music: 'sea',
  staticTiles: true,
  drawBackground: drawSeaBg,
  drawTiles: drawSeaTiles,
  drawDecos: drawSeaDecos,
  drawEntities,
  scenes: {
    fear: drawFearScene,
    raft: sceneRaft,
    landfall: sceneLandfall,
    humanrealm: sceneHumanRealm,
    woodcutter: sceneWoodcutter,
    naming: sceneNaming,
    learn: sceneLearn,
    launch: sceneLaunch,
    voyage: sceneVoyage,
  },
};

/* ---------- 渡口 / 码头（2-1、2-2 的终点） ---------- */
function drawPier(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w, h = e.h;
  if (x > W + 260 || x + w < -260) return;
  const cx = x + w / 2;
  // 水面木桩
  for (const dx of [-46, -14, 18, 46]) {
    ctx.fillStyle = '#6B4A2C';
    ctx.fillRect(cx + dx, y + h - 96, 12, 96);
    ctx.fillStyle = 'rgba(20,14,8,0.35)';
    ctx.fillRect(cx + dx, y + h - 96, 4, 96);
  }
  // 栈桥
  const g = ctx.createLinearGradient(0, y + h - 106, 0, y + h - 88);
  g.addColorStop(0, '#C7A469');
  g.addColorStop(1, '#8A6A3E');
  ctx.fillStyle = g;
  rr(ctx, cx - 70, y + h - 106, 140, 18, 4);
  ctx.fill();
  ctx.strokeStyle = 'rgba(60,40,18,0.4)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.moveTo(cx - 70 + i * 18, y + h - 106);
    ctx.lineTo(cx - 70 + i * 18, y + h - 88);
    ctx.stroke();
  }
  // 木牌「渡口」
  ctx.fillStyle = '#5C4024';
  ctx.fillRect(cx - 84, y + h - 178, 10, 74);
  ctx.fillStyle = '#2A1B0E';
  rr(ctx, cx - 118, y + h - 202, 84, 32, 5);
  ctx.fill();
  ctx.strokeStyle = '#D8B25A';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `800 15px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '渡口' : 'PIER', cx - 76, y + h - 186, 76);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  // 灯笼
  const ly = y + h - 200 + Math.sin(t * 2) * 2;
  ctx.fillStyle = '#D9483E';
  ctx.beginPath();
  ctx.ellipse(cx - 34, ly, 9, 12, 0, 0, TAU);
  ctx.fill();
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const lg = ctx.createRadialGradient(cx - 34, ly, 2, cx - 34, ly, 70);
  lg.addColorStop(0, `rgba(255,196,120,${0.4 + Math.sin(t * 3) * 0.06})`);
  lg.addColorStop(1, 'rgba(255,196,120,0)');
  ctx.fillStyle = lg;
  ctx.beginPath();
  ctx.arc(cx - 34, ly, 70, 0, TAU);
  ctx.fill();
  ctx.restore();
  // 水里的小竹筏
  const bob = Math.sin(t * 2.2) * 3;
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 ? '#B99A4E' : '#D7C27A';
    rr(ctx, cx + 84 + i * 11, y + h - 34 + bob, 10, 20, 4);
    ctx.fill();
  }
}

/* 结局幕（2-1）：黄昏海边，众猴送行，竹筏下水 */
function sceneLaunch(ctx, t, prog) {
  const GY = 330;      // 沙滩线（整体上移，避开底部字幕暗带）
  const HZ = 278;      // 海平线

  /* ---- 黄昏天幕 + 落日 ---- */
  drawBackdrop(ctx, 'dusk', t);

  // 落日（压低在海平线上）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sx = 760, sy = HZ - 4;
  const sgl = ctx.createRadialGradient(sx, sy, 6, sx, sy, 220);
  sgl.addColorStop(0, 'rgba(255,236,180,0.95)');
  sgl.addColorStop(0.26, 'rgba(255,176,96,0.5)');
  sgl.addColorStop(1, 'rgba(255,150,70,0)');
  ctx.fillStyle = sgl;
  ctx.beginPath(); ctx.arc(sx, sy, 220, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.arc(sx, sy, 34, 0, TAU);
  ctx.fillStyle = '#FFF0C4'; ctx.fill();

  // 远山剪影
  ctx.save();
  ctx.globalAlpha = 0.9;
  ridge(ctx, 0, HZ + 2, 72, '#5E3A54', 2.7, 0.0050, 0.9);
  ctx.restore();

  /* ---- 海 ---- */
  const sea = ctx.createLinearGradient(0, HZ, 0, H + 10);
  sea.addColorStop(0, '#E8A070');
  sea.addColorStop(0.16, '#B45E62');
  sea.addColorStop(0.5, '#5A3A62');
  sea.addColorStop(1, '#1E1838');
  ctx.fillStyle = sea;
  ctx.fillRect(0, HZ, W, H - HZ + 10);
  // 夕照光路
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 12; i++) {
    const y = HZ + 10 + i * 11;
    const px = sx + Math.sin(t * 1.2 + i * 1.7) * (14 + i * 4);
    ctx.fillStyle = `rgba(255,214,150,${(0.30 - i * 0.018).toFixed(3)})`;
    ctx.beginPath(); ctx.ellipse(px, y, 56 - i * 2.6, 3.2, 0, 0, TAU); ctx.fill();
  }
  ctx.restore();
  // 波纹
  for (let k = 0; k < 6; k++) {
    const y0 = HZ + 14 + k * 17;
    ctx.strokeStyle = `rgba(255,226,196,${(0.20 - k * 0.026).toFixed(3)})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 20) {
      const y = y0 + Math.sin((x + t * 30) * 0.018 + k) * 3.2;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  /* ---- 沙滩 ---- */
  const sand = ctx.createLinearGradient(0, GY - 14, 0, H);
  sand.addColorStop(0, '#F0D8A2');
  sand.addColorStop(0.36, '#C79E68');
  sand.addColorStop(1, '#6E4E38');
  ctx.fillStyle = sand;
  ctx.beginPath();
  ctx.moveTo(-20, GY - 2);
  ctx.quadraticCurveTo(240, GY - 20, 520, GY + 6);
  ctx.quadraticCurveTo(770, GY + 22, W + 20, GY - 4);
  ctx.lineTo(W + 20, H + 10); ctx.lineTo(-20, H + 10);
  ctx.closePath(); ctx.fill();
  // 干沙/湿沙分界 + 浪沫
  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.strokeStyle = 'rgba(255,244,224,0.9)'; ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(300, GY + 46 + Math.sin(t * 0.9) * 5);
  ctx.quadraticCurveTo(640, GY + 28, W + 20, GY + 44);
  ctx.stroke();
  ctx.restore();
  // 沙粒点点
  ctx.fillStyle = 'rgba(120,86,50,0.35)';
  for (let i = 0; i < 60; i++) {
    const px = (i * 71.3) % W;
    const py = GY + 14 + ((i * 37) % 120);
    ctx.beginPath(); ctx.arc(px, py, 1.4, 0, TAU); ctx.fill();
  }
  // 沙上脚印（送你出海）
  ctx.fillStyle = 'rgba(110,76,44,0.4)';
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.ellipse(470 + i * 26, GY + 34 - i * 2 + Math.sin(i) * 3, 7, 3.2, 0.3, 0, TAU);
    ctx.fill();
  }

  /* ---- 送行的猴子与老猴 ---- */
  const senders = [[104, GY + 4, 1.0, 0.3, true], [166, GY + 8, 0.9, 1.4, true], [216, GY + 6, 1.12, 2.5, false]];
  for (const [kx, ky, ksc, kph, cheer] of senders) {
    const hop = cheer ? Math.abs(Math.sin(t * 3.0 + kph)) * 7 : 0;
    ctx.save();
    ctx.globalAlpha = 0.2; ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.ellipse(kx, ky + 4, 16 * ksc, 5, 0, 0, TAU); ctx.fill();
    ctx.restore();
    drawKidArt(ctx, kx, ky - hop, ksc, t, kph, cheer);
  }
  ctx.save();
  ctx.translate(272, GY + 10);
  ctx.scale(1.25, 1.25);
  drawElderArt(ctx, 0, 0, t, 0.6);
  ctx.restore();

  /* ---- 水边竹筏（待发） ---- */
  const bob = Math.sin(t * 2.0) * 3.4;
  const rx = 610, ry = GY + 44 + bob;
  // 竹筏：八根竹 + 两道绑绳 + 翘头
  ctx.save();
  ctx.translate(rx, ry);
  ctx.rotate(Math.sin(t * 1.3) * 0.022);
  for (let i = 0; i < 8; i++) {
    const yy = -6 + i * 5.2;
    const g2 = ctx.createLinearGradient(0, yy, 0, yy + 5.4);
    g2.addColorStop(0, '#E4CE92');
    g2.addColorStop(1, '#9A7C3E');
    ctx.fillStyle = g2;
    // 翘头
    ctx.beginPath();
    ctx.moveTo(-78, yy + 1.4);
    ctx.quadraticCurveTo(-92, yy - 6, -80, yy - 1);
    ctx.lineTo(76, yy);
    ctx.quadraticCurveTo(86, yy - 1, 78, yy + 4.6);
    ctx.lineTo(-74, yy + 5.2);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(60,40,14,0.5)'; ctx.lineWidth = 1.1; ctx.stroke();
    // 竹节
    ctx.strokeStyle = 'rgba(86,62,24,0.5)';
    ctx.beginPath();
    ctx.moveTo(-38, yy); ctx.lineTo(-36, yy + 5);
    ctx.moveTo(14, yy); ctx.lineTo(16, yy + 5);
    ctx.moveTo(52, yy); ctx.lineTo(54, yy + 5);
    ctx.stroke();
  }
  // 绑绳
  ctx.strokeStyle = '#6E5230'; ctx.lineWidth = 3;
  for (const bx of [-58, 46]) {
    ctx.beginPath(); ctx.moveTo(bx, -8); ctx.lineTo(bx + 2, 38); ctx.stroke();
  }
  ctx.restore();

  /* ---- 筏上的美猴王（撑篙） ---- */
  const px = rx - 14, py = ry - 2 + bob * 0.3;
  ctx.save();
  ctx.globalAlpha = 0.24; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(px, ry + 14, 22, 5, 0, 0, TAU); ctx.fill();
  ctx.restore();
  // 竹篙
  const poleSwing = Math.sin(t * 1.6) * 0.06;
  ctx.save();
  ctx.translate(px + 26, py - 34);
  ctx.rotate(poleSwing);
  const pg = ctx.createLinearGradient(0, -40, 0, 96);
  pg.addColorStop(0, '#C7A95E');
  pg.addColorStop(1, '#8A6A34');
  ctx.strokeStyle = pg; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(4, 96); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,236,180,0.5)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(2, -42); ctx.lineTo(6, 92); ctx.stroke();
  ctx.restore();
  // 猴王本体
  ctx.save();
  ctx.translate(px, py + 2);
  ctx.scale(2.1, 2.1);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, forceAng: -1.05, form: { armor: false, staff: false, cloud: false } }), t);
  ctx.restore();

  /* ---- 筏子推开的水花 / 尾迹 ---- */
  for (let i = 0; i < 7; i++) {
    const ph = (t * 0.7 + i * 0.14) % 1;
    ctx.strokeStyle = `rgba(240,252,255,${(0.5 * (1 - ph)).toFixed(3)})`;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(rx - 30 + i * 26, ry + 26, 16 + ph * 24, 4 + ph * 8, 0, Math.PI, TAU);
    ctx.stroke();
  }
  // 倒影
  ctx.save();
  ctx.globalAlpha = 0.22; ctx.fillStyle = '#FFD9A8';
  ctx.beginPath(); ctx.ellipse(rx, ry + 34, 78, 8, 0, 0, TAU); ctx.fill();
  ctx.restore();

  /* ---- 飞鸟 / 花瓣 / 前景 ---- */
  ctx.strokeStyle = 'rgba(255,228,190,0.6)'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const bx = ((i * 148 + t * 26) % (W + 160)) - 80;
    const by = 84 + (i % 3) * 32 + Math.sin(t * 1.1 + i) * 6;
    const flap = Math.sin(t * 6 + i * 1.3) * 4;
    ctx.beginPath();
    ctx.moveTo(bx - 8, by + flap);
    ctx.quadraticCurveTo(bx - 2.6, by - 4, bx, by);
    ctx.quadraticCurveTo(bx + 2.6, by - 4, bx + 8, by + flap);
    ctx.stroke();
  }
  for (let i = 0; i < 16; i++) {
    const ph = (t * (0.10 + (i % 5) * 0.03) + i * 0.137) % 1;
    const qx = ((i * 137.5 + Math.sin(t * 0.7 + i) * 40) % (W + 80)) - 40;
    const qy = -16 + ph * (H - 170);
    ctx.save();
    ctx.translate(qx, qy);
    ctx.rotate(t * 1.4 + i * 1.3);
    ctx.globalAlpha = 0.5 + 0.3 * Math.sin(t * 3 + i);
    ctx.fillStyle = '#FFD8B0';
    ctx.beginPath(); ctx.ellipse(0, 0, 4.2, 2.2, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;
  // 前景椰叶剪影（左右框架）
  for (const [fx, dir] of [[0, 1], [W, -1]]) {
    ctx.save();
    ctx.translate(fx, 0);
    ctx.scale(dir, 1);
    ctx.fillStyle = 'rgba(24,18,26,0.85)';
    for (let i = 0; i < 5; i++) {
      const a = 0.28 + i * 0.24 + Math.sin(t * 1.3 + i) * 0.02;
      const len = 116 + (i % 2) * 26;
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(len * 0.5, -13, len, 2);
      ctx.quadraticCurveTo(len * 0.5, 15, 0, 24);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }
}

/* 结局幕（2-3）：海上再渡，远望方寸山 */
function sceneVoyage(ctx, t, prog) {
  const HZ = 296;         // 海平线
  const SW = Math.sin(t * 0.9);

  /* ---- 西天晚霞（落日压在西边 = 左侧） ---- */
  const sky = ctx.createLinearGradient(0, 0, 0, HZ + 20);
  sky.addColorStop(0, '#2C2352');
  sky.addColorStop(0.34, '#7A3F6A');
  sky.addColorStop(0.66, '#DE6A4E');
  sky.addColorStop(1, '#FFC98A');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, HZ + 20);

  // 落日（左侧，正往西）
  const sx = 188, sy = HZ - 10;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sgl = ctx.createRadialGradient(sx, sy, 8, sx, sy, 260);
  sgl.addColorStop(0, 'rgba(255,246,206,0.95)');
  sgl.addColorStop(0.24, 'rgba(255,186,104,0.52)');
  sgl.addColorStop(1, 'rgba(255,150,70,0)');
  ctx.fillStyle = sgl;
  ctx.beginPath(); ctx.arc(sx, sy, 260, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.arc(sx, sy, 40, 0, TAU);
  ctx.fillStyle = '#FFF3CE'; ctx.fill();
  // 云（霞光染红）
  for (let i = 0; i < 9; i++) {
    const cx = ((i * 190 + t * 7) % (W + 360)) - 180;
    const cy = 60 + (i % 4) * 44;
    ctx.save();
    ctx.globalAlpha = 0.72;
    drawCloud(ctx, cx, cy, i % 2 ? 0.8 : 1.1, 0.62);
    ctx.restore();
  }
  // 云底霞光
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 5; i++) {
    const cx = 140 + i * 210;
    const g2 = ctx.createLinearGradient(0, 150, 0, 230);
    g2.addColorStop(0, 'rgba(255,150,90,0)');
    g2.addColorStop(0.6, 'rgba(255,150,90,0.16)');
    g2.addColorStop(1, 'rgba(255,150,90,0)');
    ctx.fillStyle = g2;
    ctx.beginPath(); ctx.ellipse(cx, 192, 150, 40, 0, 0, TAU); ctx.fill();
  }
  ctx.restore();

  /* ---- 远处的方寸山（目的地） ---- */
  ctx.save();
  ctx.globalAlpha = 0.86;
  ridge(ctx, 620, HZ + 4, 150, '#7A5A80', 3.4, 0.0046, 0.95);
  ctx.globalAlpha = 0.94;
  ridge(ctx, 760, HZ + 8, 96, '#4E3A66', 5.1, 0.0072, 0.96);
  ctx.restore();
  // 山门（斜月三星洞）：洞门 + 弯月 + 三星
  ctx.save();
  ctx.translate(824, HZ - 58);
  ctx.fillStyle = '#2E2244';
  ctx.beginPath();
  ctx.moveTo(-11, 0); ctx.lineTo(-11, -14);
  ctx.quadraticCurveTo(0, -22, 11, -14); ctx.lineTo(11, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,226,170,0.55)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 弯月
  ctx.strokeStyle = 'rgba(255,240,200,0.95)'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(0, -30, 7.4, -0.4, Math.PI + 0.4); ctx.stroke();
  // 三星
  for (const [ox, oy] of [[-12, -24], [0, -42], [12, -24]]) {
    const tw = 0.6 + 0.4 * Math.abs(Math.sin(t * 2.2 + ox));
    ctx.fillStyle = `rgba(255,246,208,${tw.toFixed(3)})`;
    ctx.beginPath(); ctx.arc(ox, oy, 2.4, 0, TAU); ctx.fill();
  }
  // 小光晕
  ctx.globalCompositeOperation = 'lighter';
  const gg = ctx.createRadialGradient(0, -26, 2, 0, -26, 34);
  gg.addColorStop(0, `rgba(255,240,190,${(0.26 + Math.sin(t * 1.4) * 0.06).toFixed(3)})`);
  gg.addColorStop(1, 'rgba(255,236,170,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(0, -26, 34, 0, TAU); ctx.fill();
  ctx.restore();
  // 白鹤（往山门飞）
  drawCrane(ctx, 706, 176, t, 0.3);
  drawCrane(ctx, 758, 132, t, 1.7);

  /* ---- 海 ---- */
  const sea = ctx.createLinearGradient(0, HZ, 0, H + 10);
  sea.addColorStop(0, '#F0B080');
  sea.addColorStop(0.16, '#B26A6E');
  sea.addColorStop(0.5, '#5A3A64');
  sea.addColorStop(1, '#1A1430');
  ctx.fillStyle = sea;
  ctx.fillRect(0, HZ, W, H - HZ + 10);
  // 落日光路（左侧）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 14; i++) {
    const y = HZ + 8 + i * 10;
    const px = sx + Math.sin(t * 1.2 + i * 1.7) * (10 + i * 4);
    ctx.fillStyle = `rgba(255,220,156,${(0.30 - i * 0.017).toFixed(3)})`;
    ctx.beginPath(); ctx.ellipse(px, y, 60 - i * 2.8, 3.0, 0, 0, TAU); ctx.fill();
  }
  ctx.restore();
  // 波纹（远端密、近端粗）
  for (let k = 0; k < 7; k++) {
    const y0 = HZ + 10 + k * k * 2.4 + k * 8;
    ctx.strokeStyle = `rgba(255,226,196,${(0.22 - k * 0.024).toFixed(3)})`;
    ctx.lineWidth = 1.6 + k * 0.34;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 16) {
      const y = y0 + Math.sin((x + t * (22 + k * 12)) * 0.017 + k) * (2.4 + k * 1.0);
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // 海天雾带
  const hz = ctx.createLinearGradient(0, HZ - 22, 0, HZ + 40);
  hz.addColorStop(0, 'rgba(255,206,168,0)');
  hz.addColorStop(0.45, 'rgba(255,214,180,0.46)');
  hz.addColorStop(1, 'rgba(255,200,160,0)');
  ctx.fillStyle = hz;
  ctx.fillRect(0, HZ - 22, W, 62);

  /* ---- 竹筏（西行，筏头朝左） ---- */
  const rx = 470 + Math.sin(t * 0.45) * 26;
  const ry = 358 + Math.sin(t * 1.7) * 9;
  const tilt = Math.sin(t * 1.7 + 0.9) * 0.07;
  const RS = 1.34;

  // 尾迹（向右拖）
  for (let i = 0; i < 12; i++) {
    const wk = (t * 0.36 + i * 0.083) % 1;
    const bx = rx + 66 * RS + wk * 300;
    const by = ry + 12 + wk * 34;
    ctx.strokeStyle = `rgba(255,240,220,${(0.44 * (1 - wk)).toFixed(3)})`;
    ctx.lineWidth = 3.0 - wk * 1.8;
    for (const sgn of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(bx, by + sgn * (14 + wk * 16));
      ctx.quadraticCurveTo(bx + 26, by + sgn * (20 + wk * 22), bx + 52, by + sgn * (12 + wk * 26));
      ctx.stroke();
    }
    ctx.fillStyle = `rgba(255,255,255,${(0.3 * (1 - wk)).toFixed(3)})`;
    ctx.beginPath(); ctx.ellipse(bx + 10, by + Math.sin(i * 1.7) * 8, 6 + (1 - wk) * 8, 2.4, 0, 0, TAU); ctx.fill();
  }

  ctx.save();
  ctx.translate(rx, ry);
  ctx.rotate(tilt + SW * 0.012);
  ctx.scale(-RS, RS);            // 镜像：筏头朝左（往西）
  for (let i = 0; i < 8; i++) {
    const yy = -6 + i * 5.2;
    const g2 = ctx.createLinearGradient(0, yy, 0, yy + 5.6);
    g2.addColorStop(0, '#F2DCA4');
    g2.addColorStop(1, '#9C7E40');
    ctx.fillStyle = g2;
    ctx.beginPath();
    ctx.moveTo(-76, yy + 1.8);
    ctx.quadraticCurveTo(-92, yy - 6, -78, yy - 0.4);
    ctx.lineTo(72, yy);
    ctx.quadraticCurveTo(84, yy - 1.4, 74, yy + 4.6);
    ctx.lineTo(-70, yy + 5.4);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(60,40,14,0.5)'; ctx.lineWidth = 1.1; ctx.stroke();
  }
  ctx.strokeStyle = '#6E5230'; ctx.lineWidth = 3;
  for (const bx of [-56, 44]) {
    ctx.beginPath(); ctx.moveTo(bx, -8); ctx.lineTo(bx + 2, 38); ctx.stroke();
  }
  // 筏上包袱 + 书卷（学了人礼，带着书）
  ctx.beginPath(); ctx.ellipse(-42, -8, 13, 10, 0, 0, TAU);
  ctx.fillStyle = '#C9A86A'; ctx.fill();
  ctx.strokeStyle = 'rgba(70,48,20,0.8)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#F0E4C0';
  ctx.fillRect(-16, -12, 20, 12);
  ctx.strokeStyle = 'rgba(80,56,30,0.8)'; ctx.lineWidth = 1.4; ctx.strokeRect(-16, -12, 20, 12);
  ctx.restore();

  /* ---- 筏上的猴王（穿人衣，撑篙西行） ---- */
  ctx.save();
  ctx.globalAlpha = 0.22; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(rx, ry + 26, 28, 6, 0, 0, TAU); ctx.fill();
  ctx.restore();
  // 篙（往左撑）
  ctx.save();
  ctx.lineCap = 'round';
  const pTopX = rx - 16 + Math.cos(0.44 + Math.sin(t * 1.5) * 0.05) * 96;
  const pTopY = ry - 10 - Math.sin(0.44) * 96;
  const pBotX = rx - 16 - Math.cos(0.44) * 44;
  const pBotY = ry - 10 + Math.sin(0.44) * 44;
  const pg = ctx.createLinearGradient(pTopX, pTopY, pBotX, pBotY);
  pg.addColorStop(0, '#E0C486'); pg.addColorStop(1, '#8A6A34');
  ctx.strokeStyle = pg; ctx.lineWidth = 5.6;
  ctx.beginPath(); ctx.moveTo(pTopX, pTopY); ctx.lineTo(pBotX, pBotY); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,240,200,0.5)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(pTopX + 2, pTopY + 2); ctx.lineTo(pBotX + 2, pBotY - 2); ctx.stroke();
  ctx.restore();
  // 入水涟漪
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.8 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(255,246,226,${(0.5 * (1 - ph)).toFixed(3)})`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(pBotX, pBotY + 12, 12 + ph * 44, 4 + ph * 12, 0, 0, TAU);
    ctx.stroke();
  }
  // 猴王（人衣）
  ctx.save();
  ctx.translate(rx - 4, ry - 10);
  ctx.rotate(tilt);
  ctx.scale(-2.0 * RS, 2.0 * RS);   // 面向西（左）
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, forceAng: -1.0, form: { armor: false, staff: false, cloud: false } }), t);
  drawHumanRobe(ctx);
  ctx.restore();

  // 筏侧破浪
  for (let i = 0; i < 7; i++) {
    const ph = (t * 0.8 + i * 0.14) % 1;
    ctx.strokeStyle = `rgba(255,246,232,${(0.46 * (1 - ph)).toFixed(3)})`;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(rx - 40 + i * 22, ry + 26, 15 + ph * 22, 4 + ph * 8, 0, Math.PI, TAU);
    ctx.stroke();
  }

  /* ---- 远处帆影（同路人） ---- */
  for (const [fx, fs] of [[860, 0.7], [930, 0.52]]) {
    const bob = Math.sin(t * 1.3 + fx) * 2;
    ctx.save();
    ctx.translate(fx, HZ + 8 + bob);
    ctx.fillStyle = 'rgba(40,26,44,0.8)';
    ctx.beginPath();
    ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.lineTo(10, 6); ctx.lineTo(-10, 6);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,222,186,0.85)';
    ctx.beginPath();
    ctx.moveTo(0, -2); ctx.lineTo(0, -30 * fs - 10);
    ctx.quadraticCurveTo(16 * fs, -18, 0, -6);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  /* ---- 海鸥 ---- */
  ctx.strokeStyle = 'rgba(255,246,230,0.75)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const bx = ((i * 158 + t * 28) % (W + 180)) - 90;
    const by = 78 + (i % 4) * 32 + Math.sin(t * 1.1 + i) * 7;
    const flap = Math.sin(t * 6 + i * 1.3) * 5;
    ctx.beginPath();
    ctx.moveTo(bx - 10, by + flap);
    ctx.quadraticCurveTo(bx - 3.2, by - 5, bx, by);
    ctx.quadraticCurveTo(bx + 3.2, by - 5, bx + 10, by + flap);
    ctx.stroke();
  }

  /* ---- 前景浪峰 ---- */
  for (let k = 0; k < 2; k++) {
    const baseY = H - 116 + k * 60;
    ctx.beginPath();
    ctx.moveTo(-10, H + 10);
    for (let x = -10; x <= W + 10; x += 24) {
      const y = baseY + Math.sin((x + t * (32 + k * 18)) * 0.014 + k * 2) * (12 + k * 6);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W + 10, H + 10);
    ctx.closePath();
    const wg = ctx.createLinearGradient(0, baseY - 16, 0, H);
    wg.addColorStop(0, k ? 'rgba(30,20,52,0.9)' : 'rgba(52,32,68,0.82)');
    wg.addColorStop(1, k ? 'rgba(10,8,22,0.96)' : 'rgba(22,14,36,0.94)');
    ctx.fillStyle = wg; ctx.fill();
    ctx.strokeStyle = 'rgba(255,226,196,0.34)'; ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let x = -10; x <= W + 10; x += 24) {
      const y = baseY + Math.sin((x + t * (32 + k * 18)) * 0.014 + k * 2) * (12 + k * 6);
      if (x === -10) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

