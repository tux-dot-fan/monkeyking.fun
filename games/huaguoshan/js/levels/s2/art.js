// ============================================================
//  levels/s2/art.js —— 支线 2 · 江流儿（theme: jiangliu，基于 sea 派生）
//  江州江面：暮色江流 / 江边芦苇 / 终点「金山寺·木匣漂来」（goalKind: river）
//  两幕：抛绣球招亲 / 江流儿出世
// ============================================================
import { art as SEA } from '../l2/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 背景：江天暮色 + 芦苇 + 远处宝塔 ---------------- */
function drawRiverBg(ctx, t, camX) {
  SEA.drawBackground(ctx, t, camX);
  // 暮色暖调
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(255,186,120,0.34)');
  g.addColorStop(0.45, 'rgba(255,160,90,0.2)');
  g.addColorStop(1, 'rgba(90,50,30,0.3)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 远处金山寺塔（视差 0.3）
  const tx0 = ((-camX * 0.3) % 1200 + 1200) % 1200 - 150;
  ctx.save();
  ctx.translate(tx0, 0);
  ctx.fillStyle = 'rgba(70,60,80,0.8)';
  for (let i = 0; i < 5; i++) {
    const w0 = 44 - i * 6, y0 = 330 - i * 34;
    ctx.fillRect(300 - w0 / 2, y0, w0, 26);
    ctx.beginPath();
    ctx.moveTo(300 - w0 / 2 - 12, y0);
    ctx.quadraticCurveTo(300, y0 - 16, 300 + w0 / 2 + 12, y0);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  // 近景芦苇（视差 0.9，随风）
  for (let i = 0; i < 26; i++) {
    const rx = ((i * 96 - camX * 0.9) % (W + 200) + W + 200) % (W + 200) - 100;
    const sway = Math.sin(t * 1.6 + i * 0.7) * 10;
    ctx.strokeStyle = 'rgba(110,120,70,0.85)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(rx, H - 60);
    ctx.quadraticCurveTo(rx + sway * 0.4, H - 120, rx + sway, H - 176);
    ctx.stroke();
    ctx.fillStyle = 'rgba(150,130,80,0.9)';
    ctx.beginPath();
    ctx.ellipse(rx + sway, H - 182, 4.2, 10, 0.2 + sway * 0.01, 0, TAU);
    ctx.fill();
  }
}

/* ---------------- 终点：江边木匣（goalKind: river） ---------------- */
function drawRiverGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 320 || x + w < -320) return;
  const cx = x + w / 2, by = y + h;

  // 江面水波（前景）
  ctx.save();
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.5 + i * 0.25) % 1;
    ctx.globalAlpha = (1 - ph) * 0.85;
    ctx.strokeStyle = '#E4F6FF';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(cx, by - 6, 40 + ph * 190, 9 + ph * 30, 0, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();

  // 木匣（漂在江上，随波起伏）
  const bob = Math.sin(t * 1.8) * 5;
  const tilt = Math.sin(t * 1.4) * 0.06;
  ctx.save();
  ctx.translate(cx, by - 16 + bob);
  ctx.rotate(tilt);
  // 匣身
  const bg = ctx.createLinearGradient(-52, -32, 52, 10);
  bg.addColorStop(0, '#C89858'); bg.addColorStop(0.5, '#A87A42'); bg.addColorStop(1, '#7A5628');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-54, 8); ctx.lineTo(-46, -26); ctx.lineTo(46, -26); ctx.lineTo(54, 8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 木板纹
  ctx.strokeStyle = 'rgba(90,60,30,0.55)'; ctx.lineWidth = 1.4;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(-52 + i * 1.2, -26 + i * 9); ctx.lineTo(52 - i * 1.2, -26 + i * 9); ctx.stroke();
  }
  // 匣盖
  ctx.save();
  ctx.translate(-46, -26);
  ctx.rotate(-0.28);
  ctx.fillStyle = '#B98B4E';
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(96, -2); ctx.lineTo(102, -14); ctx.lineTo(6, -14);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.restore();
  // 襁褓中的婴儿（露头，微微动）
  ctx.save();
  ctx.translate(-6, -30);
  ctx.scale(1.5, 1.5);
  sph(ctx, 0, 0, 9.4, 9.6, '#FFE9D8', '#F8D2B8', '#D8A688', INK, 1.4);
  // 襁褓（红布）
  ctx.fillStyle = '#D8402E';
  ctx.beginPath();
  ctx.moveTo(-13, 4); ctx.quadraticCurveTo(0, 12, 13, 4);
  ctx.lineTo(10, 16); ctx.lineTo(-10, 16); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  // 眼（闭）
  ctx.strokeStyle = '#3A2A24'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(-3.6, 1, 2.6, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(3.6, 1, 2.6, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  // 一点胎发
  ctx.fillStyle = '#2A2420';
  ctx.beginPath(); ctx.arc(0, -8.4, 2.6, Math.PI, 0); ctx.fill();
  ctx.restore();
  ctx.restore();

  // 佛光（法明长老寻到此匣）
  const gl = ctx.createRadialGradient(cx, by - 60, 10, cx, by - 60, 200);
  gl.addColorStop(0, `rgba(255,244,200,${0.36 + Math.sin(t * 2.2) * 0.1})`);
  gl.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 220, by - 280, 440, 320);
  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.45 + i * 0.0714) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.9;
    sparkle(ctx, cx - 90 + (i * 41) % 180, by - 80 - ph * 170, 2.4 + (i % 3), '#FFF2C8');
    ctx.restore();
  }
}

function drawEntities(ctx, world, t) {
  const river = world.level && world.level.goalKind === 'river';
  if (!river) { SEA.drawEntities(ctx, world, t); return; }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  SEA.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 320 || e.x > cam + W + 320) continue;
    drawRiverGoal(ctx, e, t, cam);
  }
}

/* 仕女 / 书生 简笔（scene 用） */
function drawLady(ctx, x, y, t, s = 2.2, gown = '#E85A72') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.6) * 0.6);
  // 裙
  const rg = ctx.createLinearGradient(0, -34, 0, 0);
  rg.addColorStop(0, gown); rg.addColorStop(1, '#8A2E48');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-8, 0); ctx.quadraticCurveTo(-13, -22, -5, -34);
  ctx.lineTo(5, -34); ctx.quadraticCurveTo(13, -22, 8, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  // 披帛
  ctx.strokeStyle = '#F6E0B0'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-7, -30); ctx.quadraticCurveTo(0, -22, 7, -30); ctx.stroke();
  // 头
  sph(ctx, 0, -42, 8.4, 8.6, '#FFF0E4', '#F8D8C4', '#DFB8A2', INK, 1.3);
  // 发髻（双环髻）
  ctx.fillStyle = '#221C1E';
  ctx.beginPath(); ctx.arc(0, -50, 8.4, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(-7, -52, 4.4, 0, TAU); ctx.arc(7, -52, 4.4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#F2CE6E';
  ctx.beginPath(); ctx.arc(-7, -52, 1.6, 0, TAU); ctx.arc(7, -52, 1.6, 0, TAU); ctx.fill();
  // 眼 + 唇
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-3.4, -42, 1.4, 0, TAU); ctx.arc(3.4, -42, 1.4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.ellipse(0, -37.4, 2.2, 1.2, 0, 0, TAU); ctx.fill();
  ctx.restore();
}

function drawScholar(ctx, x, y, t, s = 2.4) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.4 + 1) * 0.6);
  // 官袍（状元红）
  const rg = ctx.createLinearGradient(-11, -40, 11, -6);
  rg.addColorStop(0, '#E0503A'); rg.addColorStop(1, '#9A2A22');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-11, -2); ctx.quadraticCurveTo(-12, -30, -6, -40);
  ctx.lineTo(6, -40); ctx.quadraticCurveTo(12, -30, 11, -2);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  oRR(ctx, -11, -22, 22, 5, 2, '#F2CE6E', INK, 1.0);
  // 袍脚
  ctx.fillStyle = '#FBF6EA';
  ctx.beginPath();
  ctx.moveTo(-11, -2); ctx.lineTo(11, -2); ctx.lineTo(10, 3); ctx.quadraticCurveTo(0, 5, -10, 3);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  // 头 + 状元帽（乌纱帽双翅）
  sph(ctx, 0, -50, 9, 9.4, '#FFE6CE', '#F2C6A6', '#C8946C', INK, 1.4);
  ctx.fillStyle = '#22242E';
  ctx.beginPath();
  ctx.moveTo(-10, -52); ctx.quadraticCurveTo(0, -66, 10, -52);
  ctx.lineTo(8, -48); ctx.lineTo(-8, -48); ctx.closePath(); ctx.fill();
  ctx.fillRect(-18, -56, 8, 3.4);
  ctx.fillRect(10, -56, 8, 3.4);
  // 眼 + 笑口 + 短须
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-3.6, -50, 1.5, 0, TAU); ctx.arc(3.6, -50, 1.5, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#8A4A38'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(0, -45, 2.8, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();
}

/* ---------------- 序幕：抛绣球招亲 ---------------- */
function sceneBallad(ctx, t, prog) {
  // 长安春昼
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#4A6EA8');
  g.addColorStop(0.4, '#9AC2DC');
  g.addColorStop(0.75, '#F0D8A8');
  g.addColorStop(1, '#3A2C22');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 远处屋檐
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = 'rgba(60,50,70,0.45)';
    ctx.fillRect(60 + i * 260, 330, 200, 140);
    ctx.beginPath();
    ctx.moveTo(40 + i * 260, 332); ctx.quadraticCurveTo(160 + i * 260, 286, 280 + i * 260, 332);
    ctx.lineTo(262 + i * 260, 344); ctx.lineTo(58 + i * 260, 344); ctx.closePath(); ctx.fill();
  }
  // 地面
  ctx.fillStyle = '#4A3A2A';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#604C34';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -96);

  // 彩楼（左，绣楼：红柱+绣帘+匾）
  ctx.fillStyle = '#E8DFC8';
  ctx.fillRect(120, 306, 210, 164);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(120, 306, 210, 164);
  ctx.fillStyle = '#3A6A5A';
  ctx.beginPath();
  ctx.moveTo(96, 310); ctx.quadraticCurveTo(225, 236, 354, 310);
  ctx.lineTo(338, 326); ctx.lineTo(112, 326); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6A2A'; ctx.lineWidth = 2; ctx.stroke();
  for (const px of [130, 310]) {
    ctx.fillStyle = '#C8362E';
    ctx.fillRect(px, 320, 16, 150);
    ctx.strokeRect(px, 320, 16, 150);
  }
  oRR(ctx, 172, 330, 106, 30, 4, '#1E2A4A', '#E8C45A', 2);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `700 17px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('抛 绣 球', 225, 345);
  // 绣帘
  ctx.fillStyle = 'rgba(216,52,44,0.85)';
  ctx.beginPath();
  ctx.moveTo(120, 366); ctx.quadraticCurveTo(225, 356, 330, 366);
  ctx.lineTo(330, 396); ctx.quadraticCurveTo(225, 386, 120, 396);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#F2CE6E';
  ctx.beginPath(); ctx.arc(225, 386, 8, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();

  // 楼上小姐（殷温娇）
  drawLady(ctx, 225, 470, t, 2.0, '#E8506E');

  // 绣球（飞落向书生）
  const fall = (t * 0.45) % 1;
  const bx = 226 + fall * 190;
  const by = 366 + fall * fall * 96;
  ctx.save();
  ctx.translate(bx, by);
  ctx.rotate(fall * 5);
  ctx.fillStyle = '#E8404E';
  ctx.beginPath(); ctx.arc(0, 0, 13, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 2; ctx.stroke();
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-13, 0); ctx.quadraticCurveTo(0, -9 + i * 9, 13, 0);
    ctx.stroke();
  }
  // 流苏
  ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(0, 12); ctx.lineTo(0, 24); ctx.stroke();
  ctx.restore();

  // 书生（陈光蕊，状元）仰头接球
  drawScholar(ctx, 560, 470, t, 2.7);

  // 人群剪影
  for (const bx2 of [420, 660, 740, 830, 900]) {
    ctx.save();
    ctx.translate(bx2, 470);
    ctx.fillStyle = 'rgba(30,24,30,0.8)';
    ctx.beginPath(); ctx.ellipse(0, -26, 10, 14, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -46, 8, 0, TAU); ctx.fill();
    ctx.restore();
  }

  ctx.restore();

  // 花瓣
  for (let i = 0; i < 24; i++) {
    const x = (i * 61 + t * (26 + (i % 4) * 12)) % (W + 60) - 30;
    const y = (i * 97 + t * (36 + (i % 3) * 14)) % (H + 40) - 20;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(t * 2 + i);
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = i % 2 ? '#FFC2D2' : '#FFE0E8';
    ctx.beginPath(); ctx.ellipse(0, 0, 5.5, 2.8, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 结局幕：江流儿出世 ---------------- */
function sceneJiangliu(ctx, t, prog) {
  // 江夜（月色 + 江面）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#101E36');
  g.addColorStop(0.4, '#1E3A5A');
  g.addColorStop(0.72, '#3A607E');
  g.addColorStop(1, '#0E1E2C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 月
  const mx = 820, my = 150;
  const mg = ctx.createRadialGradient(mx, my, 8, mx, my, 150);
  mg.addColorStop(0, 'rgba(255,250,226,0.95)');
  mg.addColorStop(0.25, 'rgba(255,246,200,0.5)');
  mg.addColorStop(1, 'rgba(255,240,180,0)');
  ctx.fillStyle = mg;
  ctx.fillRect(mx - 170, my - 170, 340, 340);
  ctx.fillStyle = '#FFFBE8';
  ctx.beginPath(); ctx.arc(mx, my, 44, 0, TAU); ctx.fill();

  // 江面
  const wg = ctx.createLinearGradient(0, 380, 0, H);
  wg.addColorStop(0, 'rgba(120,180,220,0.75)');
  wg.addColorStop(1, 'rgba(10,40,64,0.95)');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 392, W, H - 392);
  // 月影（波浪）
  for (let i = 0; i < 8; i++) {
    const y = 404 + i * 18;
    const wv = 46 + i * 12 + Math.sin(t * 2 + i) * 16;
    ctx.fillStyle = `rgba(255,248,210,${0.42 - i * 0.04})`;
    ctx.beginPath();
    ctx.ellipse(mx - i * 8, y, wv, 5, 0, 0, TAU);
    ctx.fill();
  }

  // 岸边（左）+ 芦苇
  ctx.fillStyle = '#1A2836';
  ctx.beginPath();
  ctx.moveTo(0, 470); ctx.quadraticCurveTo(150, 430, 300, 452);
  ctx.quadraticCurveTo(360, 462, 400, 470);
  ctx.lineTo(400, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 9; i++) {
    const rx = 40 + i * 42;
    const sway = Math.sin(t * 1.6 + i) * 8;
    ctx.strokeStyle = 'rgba(110,120,70,0.9)'; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(rx, 468);
    ctx.quadraticCurveTo(rx + sway * 0.4, 420, rx + sway, 388);
    ctx.stroke();
  }

  ctx.save();
  ctx.translate(0, -96);

  // 殷温娇（岸上，跪/送木匣，含泪）
  ctx.save();
  ctx.translate(230, 430);
  ctx.scale(2.5, 2.5);
  // 披风/素裙（悲苦）
  const rg = ctx.createLinearGradient(0, -34, 0, 0);
  rg.addColorStop(0, '#C8D2DC'); rg.addColorStop(1, '#6A7A8A');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-9, 0); ctx.quadraticCurveTo(-14, -22, -5, -34);
  ctx.lineTo(5, -34); ctx.quadraticCurveTo(14, -22, 9, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  sph(ctx, 0, -42, 8.4, 8.6, '#FFF0E4', '#F8D8C4', '#DFB8A2', INK, 1.3);
  ctx.fillStyle = '#221C1E';
  ctx.beginPath(); ctx.arc(0, -50, 8.4, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(-7, -52, 4.2, 0, TAU); ctx.arc(7, -52, 4.2, 0, TAU); ctx.fill();
  // 含泪闭目
  ctx.strokeStyle = '#3A2A30'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(-3.4, -42, 2.4, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(3.4, -42, 2.4, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  // 泪
  ctx.fillStyle = '#BFE6FF';
  ctx.beginPath(); ctx.arc(-4.6, -38, 1.5, 0, TAU); ctx.fill();
  ctx.restore();

  // 木匣（顺江漂下，向法明长老）
  const drift = clamp01((t - 0.3) / 3.4);
  const bx2 = 400 + drift * 170;
  const by2 = 430 + Math.sin(t * 2) * 6;
  ctx.save();
  ctx.translate(bx2, by2);
  ctx.rotate(Math.sin(t * 1.6) * 0.06);
  ctx.scale(1.5, 1.5);
  const bg2 = ctx.createLinearGradient(-50, -26, 50, 10);
  bg2.addColorStop(0, '#C89858'); bg2.addColorStop(1, '#7A5628');
  ctx.fillStyle = bg2;
  ctx.beginPath();
  ctx.moveTo(-52, 8); ctx.lineTo(-44, -24); ctx.lineTo(44, -24); ctx.lineTo(52, 8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 婴儿头
  ctx.save();
  ctx.translate(0, -28);
  sph(ctx, 0, 0, 9.4, 9.6, '#FFE9D8', '#F8D2B8', '#D8A688', INK, 1.4);
  ctx.strokeStyle = '#3A2A24'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(-3.6, 1, 2.6, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(3.6, 1, 2.6, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  ctx.restore();
  ctx.restore();
  // 木匣微光
  const boxGl = ctx.createRadialGradient(bx2, by2 - 30, 6, bx2, by2 - 30, 110);
  boxGl.addColorStop(0, 'rgba(255,246,200,0.5)');
  boxGl.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = boxGl;
  ctx.fillRect(bx2 - 120, by2 - 140, 240, 220);

  // 法明长老（右，合掌，袈裟）
  ctx.save();
  ctx.translate(760, 452);
  ctx.scale(2.5, 2.5);
  ctx.fillStyle = '#8A6A3A';
  ctx.beginPath();
  ctx.moveTo(-11, 0); ctx.quadraticCurveTo(-13, -34, -6, -42);
  ctx.lineTo(6, -42); ctx.quadraticCurveTo(13, -34, 11, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath();
  ctx.moveTo(-6, -42); ctx.lineTo(11, 0); ctx.lineTo(4, 0); ctx.lineTo(-8, -34);
  ctx.closePath(); ctx.fill();
  sph(ctx, 0, -52, 9, 9.4, '#FFE4CC', '#F0C4A4', '#C8946C', INK, 1.4);
  // 白眉白须
  ctx.strokeStyle = '#F2F2F2'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-7, -56); ctx.quadraticCurveTo(-4, -58, -1.6, -56);
  ctx.moveTo(7, -56); ctx.quadraticCurveTo(4, -58, 1.6, -56); ctx.stroke();
  ctx.fillStyle = '#F2F2F2';
  ctx.beginPath();
  ctx.moveTo(-6, -46); ctx.quadraticCurveTo(0, -34, 6, -46);
  ctx.quadraticCurveTo(0, -44, -6, -46); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-3.6, -52, 1.5, 0, TAU); ctx.arc(3.6, -52, 1.5, 0, TAU); ctx.fill();
  ctx.restore();

  // 佛光（长老）
  const lg2 = ctx.createRadialGradient(760, 360, 10, 760, 360, 200);
  lg2.addColorStop(0, `rgba(255,244,200,${0.34 + Math.sin(t * 2) * 0.1})`);
  lg2.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = lg2;
  ctx.fillRect(560, 160, 400, 400);

  ctx.restore();

  // 星光 + 流萤
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.3 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8;
    sparkle(ctx, 30 + ((i * 149) % (W - 60)), 20 + ph * 300, 2.2 + (i % 3), i % 2 ? '#FFF2C8' : '#CFE9FF');
    ctx.restore();
  }
}
function clamp01(v) { return Math.max(0, Math.min(1, v)); }

export const art = {
  ...SEA,
  name: 'jiangliu',
  staticTiles: true,
  drawBackground: drawRiverBg,
  drawEntities,
  scenes: {
    ...SEA.scenes,
    ballad: sceneBallad,
    jiangliu: sceneJiangliu,
  },
};
