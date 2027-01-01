// ============================================================
//  levels/l81/art.js —— 74-1 · 狮驼岭（theme: shituo，基于 l57 jindou 派生）
//  第74回：太白金星化老者报信，狮驼岭三魔（青狮/白象/大鹏）吃人无数
//  终点「狮驼岭」（goalKind: shituo）
//  两幕：长庚报信 / 三魔现形
// ============================================================
import { art as JD } from '../l57/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 青狮精（青毛狮子头，大板牙） ---------------- */
export function drawBlueLion(ctx, x, y, t, s = 2.4) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 1.2);
  // 兽身（青蓝）
  const g = ctx.createLinearGradient(0, -120, 0, -30);
  g.addColorStop(0, '#4A8AB8'); g.addColorStop(1, '#234E72');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-40, -34); ctx.quadraticCurveTo(-46, -80, -36, -108);
  ctx.lineTo(36, -108); ctx.quadraticCurveTo(46, -80, 40, -34);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 爪
  for (const cx of [-30, 30]) {
    ctx.fillStyle = '#2E5C82';
    ctx.beginPath(); ctx.ellipse(cx, -34, 12, 8, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  }
  // 头（狮面）
  ctx.fillStyle = '#3E7AA8';
  ctx.beginPath(); ctx.arc(0, -138, 32, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 鬃毛（一圈青焰）
  ctx.strokeStyle = '#7ABAE0'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const a = Math.PI * 0.92 + i * (Math.PI * 1.16 / 11);
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 28, -138 + Math.sin(a) * 28);
    ctx.lineTo(Math.cos(a) * 48, -138 + Math.sin(a) * 44 + Math.sin(t * 3 + i) * 3);
    ctx.stroke();
  }
  // 耳
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#2E5C82';
    ctx.beginPath(); ctx.arc(sd * 26, -166, 10, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  }
  // 眼（黄，血口）
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.arc(-12, -146, 7, 0, TAU); ctx.arc(12, -146, 7, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1A1010';
  ctx.beginPath(); ctx.arc(-12, -146, 3, 0, TAU); ctx.arc(12, -146, 3, 0, TAU); ctx.fill();
  // 口（张开，大板牙）
  ctx.fillStyle = '#5A1A1A';
  ctx.beginPath(); ctx.ellipse(0, -120, 22, 12, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#FFF6E0';
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 10 - 4, -130); ctx.lineTo(i * 10, -112); ctx.lineTo(i * 10 + 4, -130);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 白象精（白象头，长鼻） ---------------- */
export function drawWhiteElephant(ctx, x, y, t, s = 2.4) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.2 + 1) * 1.2);
  // 兽身（白灰）
  const g = ctx.createLinearGradient(0, -120, 0, -30);
  g.addColorStop(0, '#F2F4F8'); g.addColorStop(1, '#BFC8D4');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-42, -32); ctx.quadraticCurveTo(-50, -82, -38, -110);
  ctx.lineTo(38, -110); ctx.quadraticCurveTo(50, -82, 42, -32);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 腿
  for (const cx of [-30, -10, 14, 34]) {
    ctx.fillStyle = '#D4DCE6';
    ctx.fillRect(cx - 7, -40, 15, 42);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.strokeRect(cx - 7, -40, 15, 42);
  }
  // 头
  ctx.fillStyle = '#EEF2F8';
  ctx.beginPath(); ctx.arc(0, -138, 30, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 大耳（两扇）
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#DCE4F0';
    ctx.beginPath();
    ctx.ellipse(sd * 34, -140, 20, 26, sd * 0.2, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  }
  // 长鼻（卷曲摆）
  ctx.strokeStyle = '#E4EAF2'; ctx.lineWidth = 18; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -122);
  ctx.quadraticCurveTo(6 + Math.sin(t * 1.8) * 8, -84, -6 + Math.sin(t * 1.8) * 14, -52);
  ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-9, -122); ctx.quadraticCurveTo(-3 + Math.sin(t * 1.8) * 8, -84, -15 + Math.sin(t * 1.8) * 14, -52);
  ctx.stroke();
  // 象牙（一对）
  ctx.fillStyle = '#FFFDF2';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 12, -122);
    ctx.quadraticCurveTo(sd * 26, -96, sd * 20, -78);
    ctx.quadraticCurveTo(sd * 16, -100, sd * 8, -118);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  }
  // 眼（红）
  ctx.fillStyle = '#FF5A4A';
  ctx.beginPath(); ctx.arc(-11, -146, 4.4, 0, TAU); ctx.arc(11, -146, 4.4, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 大鹏金翅雕 ---------------- */
export function drawDapeng(ctx, x, y, t, s = 2.2) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.5) * 4); ctx.scale(s, s);
  // 双翼（张开，金羽）
  for (const sd of [-1, 1]) {
    ctx.save();
    ctx.scale(sd, 1);
    ctx.rotate(Math.sin(t * 1.6) * 0.14);
    ctx.beginPath();
    ctx.moveTo(10, -46);
    ctx.quadraticCurveTo(86, -108, 150, -72);
    ctx.quadraticCurveTo(112, -66, 96, -50);
    ctx.quadraticCurveTo(122, -44, 116, -28);
    ctx.quadraticCurveTo(84, -40, 60, -26);
    ctx.quadraticCurveTo(64, -14, 40, -20);
    ctx.closePath();
    const wg = ctx.createLinearGradient(0, -80, 140, -30);
    wg.addColorStop(0, '#F0C24A'); wg.addColorStop(0.5, '#D89A2A'); wg.addColorStop(1, '#8A5A16');
    ctx.fillStyle = wg; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
    // 羽纹
    ctx.strokeStyle = 'rgba(90,60,16,0.5)'; ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(40 + i * 24, -54 - i * 4);
      ctx.lineTo(58 + i * 24, -34 - i * 8);
      ctx.stroke();
    }
    ctx.restore();
  }
  // 身（金褐）
  ctx.fillStyle = '#C8902E';
  ctx.beginPath(); ctx.ellipse(0, -40, 30, 40, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 头（鸟首 + 弯喙 + 肉冠）
  ctx.fillStyle = '#F0C24A';
  ctx.beginPath(); ctx.arc(0, -92, 22, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 肉冠
  ctx.fillStyle = '#C83A2A';
  ctx.beginPath();
  ctx.moveTo(-10, -108); ctx.quadraticCurveTo(0, -128, 10, -108);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  // 喙（弯钩）
  ctx.fillStyle = '#E8B03A';
  ctx.beginPath();
  ctx.moveTo(14, -96); ctx.quadraticCurveTo(46, -98, 40, -72);
  ctx.quadraticCurveTo(34, -84, 12, -84);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 眼
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.arc(6, -98, 5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2A1010';
  ctx.beginPath(); ctx.arc(7, -98, 2.2, 0, TAU); ctx.fill();
  // 利爪（前伸）
  ctx.strokeStyle = '#E8D68A'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 14, -8); ctx.lineTo(sd * 20, 14);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sd * 20, 14); ctx.lineTo(sd * 30, 22);
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 小钻风（巡山小妖） ---------------- */
export function drawXiaozuanfeng(ctx, x, y, t, s = 2.2) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.6) * 1.4);
  // 妖兵衣（红黑）
  ctx.fillStyle = '#8A3A2A';
  ctx.beginPath();
  ctx.moveTo(-13, 0); ctx.quadraticCurveTo(-16, -30, -7, -42);
  ctx.lineTo(7, -42); ctx.quadraticCurveTo(16, -30, 13, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 头（青面妖）
  sph(ctx, 0, -52, 8.6, 9, '#8AB88A', '#6E9A6E', '#4E7A52', INK, 1.4);
  // 妖帽
  ctx.fillStyle = '#2A2A34';
  ctx.beginPath();
  ctx.moveTo(-11, -60); ctx.quadraticCurveTo(0, -74, 11, -60);
  ctx.lineTo(8, -58); ctx.lineTo(-8, -58); ctx.closePath(); ctx.fill();
  // 小旗（巡山旗）
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(14, -30); ctx.lineTo(14, -74); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(14, -74); ctx.lineTo(42, -68); ctx.lineTo(14, -56);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 眼 / 口
  ctx.fillStyle = '#2A2018';
  ctx.beginPath(); ctx.arc(-3, -53, 1.7, 0, TAU); ctx.arc(3, -53, 1.7, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, -47, 3, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  // 锣
  ctx.fillStyle = '#D8B44A';
  ctx.beginPath(); ctx.arc(-20, -28, 9, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();
}

/* ---------------- 终点：狮驼岭（goalKind: shituo） ---------------- */
function drawShituoGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 500 || x + w < -500) return;
  const cx = x + w / 2, by = y + h;

  // 岭上黑气（骷髅云）
  const gl = ctx.createLinearGradient(0, by - 560, 0, by);
  gl.addColorStop(0, 'rgba(70,50,110,0)');
  gl.addColorStop(0.55, `rgba(70,44,110,${0.2 + Math.sin(t * 1.6) * 0.06})`);
  gl.addColorStop(1, 'rgba(40,26,64,0.4)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 420, by - 560, 840, 560);

  // 狮驼岭（三重黑峰）
  ctx.fillStyle = '#2A2438';
  ctx.beginPath();
  ctx.moveTo(cx - 380, by); ctx.lineTo(cx - 280, by - 250);
  ctx.lineTo(cx - 120, by - 330); ctx.lineTo(cx + 20, by - 220);
  ctx.lineTo(cx + 150, by - 350); ctx.lineTo(cx + 280, by - 230);
  ctx.lineTo(cx + 380, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 山石骷髅堆（恐怖）
  for (let i = 0; i < 7; i++) {
    const sx = cx - 200 + i * 66;
    const sy = by - 60 - (i % 3) * 24;
    ctx.fillStyle = '#DCD6C4';
    ctx.beginPath(); ctx.arc(sx, sy, 13, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = '#2A2438';
    ctx.beginPath(); ctx.arc(sx - 4, sy - 2, 3, 0, TAU); ctx.arc(sx + 4, sy - 2, 3, 0, TAU); ctx.fill();
    ctx.fillRect(sx - 2, sy + 4, 4, 5);
  }
  // 山碑「狮驼岭」
  oRR(ctx, cx - 104, by - 250, 208, 50, 6, '#161022', '#B8A0E8', 2.8);
  ctx.fillStyle = '#E8DCFF';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('狮 驼 岭', cx, by - 224);

  // 三魔（青狮 / 白象 / 大鹏）
  drawBlueLion(ctx, cx - 220, by - 240, t, 1.2);
  drawWhiteElephant(ctx, cx + 200, by - 240, t, 1.15);
  drawDapeng(ctx, cx, by - 400 + Math.sin(t * 1.4) * 8, t, 1.15);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 300 + (i * 61) % 600, by - 30 - ph * 500, 2.8 + (i % 3), i % 2 ? '#D8C8FF' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'shituo') {
    JD.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  JD.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 500 || e.x > cam + W + 500) continue;
    drawShituoGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：长庚报信 ---------------- */
function sceneLaoxing(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#161226');
  g.addColorStop(0.36, '#2A2446');
  g.addColorStop(0.72, '#5A5270');
  g.addColorStop(1, '#0E0C16');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远山
  ctx.fillStyle = 'rgba(28,24,44,0.92)';
  ctx.beginPath();
  ctx.moveTo(0, 470); ctx.lineTo(0, 250); ctx.lineTo(260, 180);
  ctx.lineTo(520, 300); ctx.lineTo(820, 210); ctx.lineTo(W, 280);
  ctx.lineTo(W, 470); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#12101C';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2C2840';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 太白金星（老者，白须 + 星辉，中）
  ctx.save();
  ctx.translate(560, 470); ctx.scale(2.4, 2.4);
  // 道袍（白）
  const rg = ctx.createLinearGradient(0, -50, 0, 0);
  rg.addColorStop(0, '#F4F8FF'); rg.addColorStop(1, '#B8C4DC');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-18, -34, -8, -46);
  ctx.lineTo(8, -46); ctx.quadraticCurveTo(18, -34, 15, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  sph(ctx, 0, -54, 8.6, 9, '#F6E4C8', '#E8CEAA', '#C8A886', INK, 1.4);
  // 白须白发
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (const sd of [-2, 0, 2]) {
    ctx.beginPath();
    ctx.moveTo(sd * 2.4, -46); ctx.quadraticCurveTo(sd * 5, -32, sd * 1.6, -20);
    ctx.stroke();
  }
  ctx.fillStyle = '#F4F8FF';
  ctx.beginPath(); ctx.arc(0, -62, 8.6, Math.PI, 0); ctx.fill();
  // 星辉（头顶亮星）
  ctx.fillStyle = `rgba(255,250,200,${0.8 + Math.sin(t * 3) * 0.16})`;
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 14, -76 + Math.sin(a) * 14);
    ctx.lineTo(Math.cos(a + 0.4) * 6, -76 + Math.sin(a + 0.4) * 6);
    ctx.lineTo(Math.cos(a - 0.4) * 6, -76 + Math.sin(a - 0.4) * 6);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  // 星辉光晕
  const gl = ctx.createRadialGradient(560, 470 - 54 * 2.4, 20, 560, 470 - 54 * 2.4, 260);
  gl.addColorStop(0, `rgba(255,250,200,${0.18 + Math.sin(t * 1.8) * 0.06})`);
  gl.addColorStop(1, 'rgba(255,250,200,0)');
  ctx.fillStyle = gl;
  ctx.beginPath(); ctx.arc(560, 470 - 54 * 2.4, 260, 0, TAU); ctx.fill();

  // 小钻风（右，巡山）
  drawXiaozuanfeng(ctx, 850, 470, t, 2.3);
  // 唐僧（左，牵马）
  ctx.save();
  ctx.translate(240, 470); ctx.scale(2.3, 2.3);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 太白话泡
  ctx.save();
  ctx.translate(560, 130);
  oRR(ctx, -156, -36, 312, 72, 14, 'rgba(250,252,255,0.95)', '#8A9AC0', 2.4);
  ctx.beginPath();
  ctx.moveTo(60, 32); ctx.lineTo(84, 54); ctx.lineTo(36, 32);
  ctx.closePath(); ctx.fillStyle = 'rgba(250,252,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#1E2A44';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这狮驼岭上有三个魔头', 0, -13);
  ctx.fillText('青狮、白象、大鹏，吃人无数', 0, 13);
  ctx.restore();
  // 小钻风话泡
  ctx.save();
  ctx.translate(850, 200);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,244,240,0.95)', '#8A3A2A', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,244,240,0.95)'; ctx.fill();
  ctx.fillStyle = '#5A1A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('巡山喽——大王有令！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#D8C8FF' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：三魔现形 ---------------- */
function sceneThree(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A1428');
  g.addColorStop(0.36, '#302648');
  g.addColorStop(0.72, '#6A5A78');
  g.addColorStop(1, '#100E16');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#14121E';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2C2840';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -70);

  // 三魔：青狮（左）/ 大鹏（中上）/ 白象（右）
  drawBlueLion(ctx, 300, 470 + 40, t, 1.9);
  drawWhiteElephant(ctx, 830, 470 + 40, t, 1.85);
  drawDapeng(ctx, 560, 330 + Math.sin(t * 1.4) * 10, t, 1.7);

  // 三魔的话泡（青狮/白象各一）
  ctx.save();
  ctx.translate(300, 150);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(240,248,255,0.95)', '#2E5C82', 2.2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(240,248,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#123048';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('我是青狮大王！', 0, -1);
  ctx.restore();
  ctx.save();
  ctx.translate(830, 150);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(250,252,255,0.95)', '#6A7A8A', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(250,252,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A3A48';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('我一口吞了那十万天兵！', 0, -1);
  ctx.restore();
  // 大鹏话泡（中上）
  ctx.save();
  ctx.translate(560, 130);
  oRR(ctx, -130, -32, 260, 62, 14, 'rgba(255,248,224,0.95)', '#8A621E', 2.4);
  ctx.beginPath();
  ctx.moveTo(50, 28); ctx.lineTo(74, 50); ctx.lineTo(26, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,248,224,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3210';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我大鹏一扇翅，九万里！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#D8C8FF' : '#FFFFFF');
  }
}

export const art = {
  ...JD,
  name: 'shituo',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...JD.scenes,
    laoxing: sceneLaoxing,
    three: sceneThree,
  },
};
