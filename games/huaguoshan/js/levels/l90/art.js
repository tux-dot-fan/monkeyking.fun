// ============================================================
//  levels/l90/art.js —— 88-1 · 玉华州（theme: yuhua，基于 l76 zhuzi 派生）
//  第88回：玉华州三王子拜师学艺；黄狮精盗走三人兵器，开「钉钯会」
//  第89回：烧了虎口洞，黄狮精逃往竹节山
//  终点「兵器架」（goalKind: weapons）
//  两幕：三王子拜师 / 钉钯会
// ============================================================
import { art as ZZ } from '../l76/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 玉华州三王子 ---------------- */
export function drawPrince(ctx, x, y, t, s = 2.2, i = 0) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3 + i) * 1.0);
  const cols = [['#E8C45A', '#A87A1E'], ['#C84A4A', '#7A1E1E'], ['#4A8AC8', '#1E4A7A']];
  const c = cols[i % 3];
  // 小王袍
  const rg = ctx.createLinearGradient(0, -48, 0, 0);
  rg.addColorStop(0, c[0]); rg.addColorStop(1, c[1]);
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-18, -34, -8, -46);
  ctx.lineTo(8, -46); ctx.quadraticCurveTo(18, -34, 15, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 腰玉带
  ctx.fillStyle = '#F2E8C8';
  ctx.fillRect(-15, -18, 30, 5);
  // 头
  sph(ctx, 0, -54, 8.8, 9.2, '#FFE8D2', '#F6D4B8', '#D4A98A', INK, 1.4);
  // 小王冠（三叉小冠）
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-11, -64); ctx.lineTo(-6, -74); ctx.lineTo(-2, -64);
  ctx.lineTo(0, -78); ctx.lineTo(2, -64); ctx.lineTo(6, -74);
  ctx.lineTo(11, -64); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 眼 / 唇
  ctx.fillStyle = '#2A2018';
  ctx.beginPath(); ctx.arc(-3.2, -55, 1.7, 0, TAU); ctx.arc(3.2, -55, 1.7, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#C84A4A'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, -48, 2.6, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  // 手中小兵器（三王子：棒/耙/杖）
  ctx.save();
  ctx.translate(16, -28); ctx.rotate(0.32);
  if (i === 0) {
    ctx.strokeStyle = '#C84A4A'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, -26); ctx.stroke();
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-4, -26); ctx.lineTo(4, -26); ctx.stroke();
  } else if (i === 1) {
    ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, -22); ctx.stroke();
    ctx.strokeStyle = '#C8C8D0'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-7, -22); ctx.lineTo(7, -22); ctx.stroke();
  } else {
    ctx.strokeStyle = '#8A7A5A'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, -24); ctx.stroke();
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, -28, 4, 0, TAU); ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

/* ---------------- 黄狮精 ---------------- */
export function drawYellowLion(ctx, x, y, t, s = 2.4) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 1.2);
  // 兽身（金黄）
  const g = ctx.createLinearGradient(0, -110, 0, -30);
  g.addColorStop(0, '#F6D86A'); g.addColorStop(0.6, '#D8A62E'); g.addColorStop(1, '#8A6414');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-40, -32); ctx.quadraticCurveTo(-46, -78, -36, -104);
  ctx.lineTo(36, -104); ctx.quadraticCurveTo(46, -78, 40, -32);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 爪
  for (const cx of [-30, 30]) {
    ctx.fillStyle = '#C89A24';
    ctx.beginPath(); ctx.ellipse(cx, -32, 13, 9, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  }
  // 头（狮面）
  ctx.fillStyle = '#F0C64A';
  ctx.beginPath(); ctx.arc(0, -134, 30, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 鬃毛（金黄卷圈）
  ctx.strokeStyle = '#FFE68A'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const a = Math.PI * 0.92 + i * (Math.PI * 1.16 / 11);
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 26, -134 + Math.sin(a) * 26);
    ctx.lineTo(Math.cos(a) * 46, -134 + Math.sin(a) * 42 + Math.sin(t * 3 + i) * 3);
    ctx.stroke();
  }
  // 耳
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#D8A62E';
    ctx.beginPath(); ctx.arc(sd * 24, -160, 9, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  }
  // 眼（红）/ 口 / 牙
  ctx.fillStyle = '#FF6A4A';
  ctx.beginPath(); ctx.arc(-11, -142, 6, 0, TAU); ctx.arc(11, -142, 6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1A1010';
  ctx.beginPath(); ctx.arc(-11, -142, 2.6, 0, TAU); ctx.arc(11, -142, 2.6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#5A1A1A';
  ctx.beginPath(); ctx.ellipse(0, -116, 20, 11, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#FFF6E0';
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 9 - 4, -125); ctx.lineTo(i * 9, -108); ctx.lineTo(i * 9 + 4, -125);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 三般兵器（金箍棒 / 钉钯 / 宝杖） ---------------- */
export function drawWeapons(ctx, x, y, t, s = 1.4) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 架
  ctx.fillStyle = '#6A4A24';
  ctx.fillRect(-80, 0, 160, 12);
  ctx.fillRect(-72, 0, 12, 60); ctx.fillRect(60, 0, 12, 60);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
  ctx.strokeRect(-80, 0, 160, 12);
  // 金箍棒（左，斜立）
  ctx.save();
  ctx.translate(-46, 0); ctx.rotate(0.14);
  ctx.fillStyle = '#B8302A';
  ctx.fillRect(-5, -150, 10, 150);
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-7, -150, 14, 18); ctx.fillRect(-7, -18, 14, 18);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(-5, -150, 10, 150);
  ctx.restore();
  // 钉钯（中）
  ctx.save();
  ctx.translate(0, 0); ctx.rotate(-0.06);
  ctx.strokeStyle = '#7A5A2A'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -130); ctx.stroke();
  ctx.strokeStyle = '#D8D8E0'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(-26, -134); ctx.lineTo(26, -134); ctx.stroke();
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath(); ctx.moveTo(i * 12, -134); ctx.lineTo(i * 12, -158); ctx.stroke();
  }
  ctx.restore();
  // 降妖宝杖（右）
  ctx.save();
  ctx.translate(46, 0); ctx.rotate(-0.12);
  ctx.strokeStyle = '#8A7A5A'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -140); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.ellipse(0, -150, 10, 14, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  // 宝光
  const gg = ctx.createRadialGradient(0, -90, 20, 0, -90, 170);
  gg.addColorStop(0, `rgba(255,246,180,${0.24 + Math.sin(t * 1.8) * 0.08})`);
  gg.addColorStop(1, 'rgba(255,230,140,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(0, -90, 170, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 背景：玉华州 ---------------- */
function drawYuhuaBg(ctx, t, camX) {
  ZZ.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(42,34,54,0.56)');
  g.addColorStop(0.5, 'rgba(92,76,104,0.38)');
  g.addColorStop(1, 'rgba(24,20,32,0.64)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 玉华州城楼（玉色，视差 0.55）
  const ox = ((-camX * 0.55) % 820 + 820) % 820 - 140;
  ctx.save();
  ctx.translate(ox, 0);
  ctx.fillStyle = 'rgba(196,210,196,0.92)';
  ctx.fillRect(0, 240, 820, 230);
  ctx.fillStyle = 'rgba(96,120,110,0.94)';
  ctx.beginPath();
  ctx.moveTo(-50, 240); ctx.lineTo(410, 170); ctx.lineTo(870, 240);
  ctx.lineTo(820, 262); ctx.lineTo(0, 262); ctx.closePath(); ctx.fill();
  // 城垛
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = 'rgba(150,170,158,0.94)';
    ctx.fillRect(20 + i * 68, 262, 34, 18);
  }
  ctx.restore();
}

/* ---------------- 终点：兵器架（goalKind: weapons） ---------------- */
function drawWeaponsGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  const gl = ctx.createRadialGradient(cx, by - 260, 40, cx, by - 260, 430);
  gl.addColorStop(0, `rgba(255,248,200,${0.26 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,236,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 440, by - 640, 880, 680);

  // 虎口洞（洞口）
  ctx.fillStyle = '#4A3A28';
  ctx.beginPath();
  ctx.moveTo(cx - 230, by);
  ctx.quadraticCurveTo(cx - 220, by - 300, cx, by - 330);
  ctx.quadraticCurveTo(cx + 220, by - 300, cx + 230, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#160F0C';
  ctx.beginPath();
  ctx.moveTo(cx - 130, by);
  ctx.quadraticCurveTo(cx - 120, by - 210, cx, by - 232);
  ctx.quadraticCurveTo(cx + 120, by - 210, cx + 130, by);
  ctx.closePath(); ctx.fill();
  // 匾「钉钯会」（黄狮精把她叫钉钯会）
  oRR(ctx, cx - 104, by - 300, 208, 48, 6, '#1C1208', '#E8C45A', 2.8);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 23px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('钉 钯 会', cx, by - 276);

  // 兵器架（中，三般兵器）
  drawWeapons(ctx, cx, by - 6, t, 1.25);
  // 黄狮精（右）
  drawYellowLion(ctx, cx + 280, by - 6, t, 1.35);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 280 + (i * 61) % 560, by - 30 - ph * 460, 2.8 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'weapons') {
    ZZ.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  ZZ.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawWeaponsGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：三王子拜师 ---------------- */
function scenePrinces(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#241C34');
  g.addColorStop(0.36, '#443654');
  g.addColorStop(0.72, '#B8A87A');
  g.addColorStop(1, '#15101C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 殿柱
  for (const px of [70, 195, 900]) {
    ctx.fillStyle = '#4A3A5A';
    ctx.fillRect(px - 16, 40, 32, 430);
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px - 22, 30, 44, 14);
  }
  ctx.fillStyle = '#1A1520';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#5A4C3A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 三王子（右，持兵器学艺）
  drawPrince(ctx, 660, 470, t, 2.1, 0);
  drawPrince(ctx, 780, 470, t + 0.3, 2.1, 1);
  drawPrince(ctx, 900, 470, t + 0.6, 2.1, 2);
  // 悟空（中左，教棒）
  ctx.save();
  ctx.translate(360, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 1.2) % 1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 八戒（左）
  ctx.save();
  ctx.translate(180, 470); ctx.scale(2.1, 2.1);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(360, 140);
  oRR(ctx, -156, -34, 312, 68, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(60, 30); ctx.lineTo(84, 52); ctx.lineTo(36, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('三位王子既要学艺', 0, -12);
  ctx.fillText('就照你们的兵器，各仿造一件罢', 0, 12);
  ctx.restore();
  // 王子话泡
  ctx.save();
  ctx.translate(800, 168);
  oRR(ctx, -136, -30, 272, 60, 13, 'rgba(255,250,236,0.95)', '#8A6A1E', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,236,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3410';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('多谢师父！我们这就去造', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：钉钯会 ---------------- */
function sceneLion(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E1810');
  g.addColorStop(0.36, '#3E3018');
  g.addColorStop(0.72, '#8A6A38');
  g.addColorStop(1, '#120E08');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#160F0A';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#4A3A1E';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 黄狮精（中左，洋洋得意）
  drawYellowLion(ctx, 330, 470, t, 1.9);
  // 三般兵器（中，架在洞口）
  drawWeapons(ctx, 620, 460, t, 1.3);
  // 唐僧（右，被捉/焦急）
  ctx.save();
  ctx.translate(880, 470); ctx.scale(2.2, 2.2);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 黄狮精话泡
  ctx.save();
  ctx.translate(330, 140);
  oRR(ctx, -150, -34, 300, 68, 14, 'rgba(255,250,232,0.95)', '#8A6A18', 2.4);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,232,0.95)'; ctx.fill();
  ctx.fillStyle = '#3A2C08';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这三件宝贝归我了！', 0, -12);
  ctx.fillText('明日开个「钉钯会」庆贺！', 0, 12);
  ctx.restore();
  // 唐僧话泡
  ctx.save();
  ctx.translate(860, 168);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('悟空！兵器都被偷了！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

export const art = {
  ...ZZ,
  name: 'yuhua',
  staticTiles: true,
  drawBackground: drawYuhuaBg,
  drawEntities,
  scenes: {
    ...ZZ.scenes,
    princes: scenePrinces,
    lion: sceneLion,
  },
};
