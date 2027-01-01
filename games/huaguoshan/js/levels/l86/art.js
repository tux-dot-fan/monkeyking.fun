// ============================================================
//  levels/l86/art.js —— 82-1 · 无底洞（theme: wudi，基于 l82 shituodong 派生）
//  第80-83回：陷空山无底洞金鼻白毛老鼠精摄走唐僧，供牌「尊父李天王」「尊兄哪吒」；
//            悟空上天告状，托塔李天王与哪吒下界收妖
//  终点「无底洞」（goalKind: rat）
//  两幕：无底洞 / 李天王收鼠
// ============================================================
import { art as SD } from '../l82/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 金鼻白毛老鼠精 ---------------- */
export function drawRatDemon(ctx, x, y, t, s = 2.3) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 1.2);
  // 白裙
  const rg = ctx.createLinearGradient(0, -50, 0, 0);
  rg.addColorStop(0, '#F6F4FA'); rg.addColorStop(0.6, '#D8D2E6'); rg.addColorStop(1, '#8A8098');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-18, -34, -8, -46);
  ctx.lineTo(8, -46); ctx.quadraticCurveTo(18, -34, 15, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 鼠尾（长，身后）
  ctx.strokeStyle = '#D8C8C8'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(12, -10);
  ctx.quadraticCurveTo(44, 6 + Math.sin(t * 2) * 8, 58, -22);
  ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 头（鼠面：圆耳 + 尖鼻）
  sph(ctx, 0, -55, 8.8, 9.2, '#FFF4EE', '#F6E2D8', '#D8BCAC', INK, 1.4);
  // 圆鼠耳（一对）
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#F6E4DC';
    ctx.beginPath(); ctx.arc(sd * 8, -65, 5.4, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = '#F0C0C0';
    ctx.beginPath(); ctx.arc(sd * 8, -65, 2.6, 0, TAU); ctx.fill();
  }
  // **金鼻**（金色小鼻头）
  ctx.fillStyle = '#E8C24A';
  ctx.beginPath(); ctx.ellipse(0, -50, 3.2, 2.4, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#8A6A1E'; ctx.lineWidth = 1.2; ctx.stroke();
  // 眼（红，媚）
  ctx.fillStyle = '#C8384A';
  ctx.beginPath(); ctx.arc(-3.4, -57, 1.8, 0, TAU); ctx.arc(3.4, -57, 1.8, 0, TAU); ctx.fill();
  // 唇
  ctx.strokeStyle = '#C8405A'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, -45, 2.4, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  ctx.restore();
}

/* ---------------- 托塔李天王（金甲，托塔） ---------------- */
export function drawLitianwang(ctx, x, y, t, s = 2.3) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.1) * 1.0);
  // 金甲
  const rg = ctx.createLinearGradient(0, -54, 0, 0);
  rg.addColorStop(0, '#F2D06A'); rg.addColorStop(0.5, '#C89A32'); rg.addColorStop(1, '#7A5A12');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-17, 0); ctx.quadraticCurveTo(-21, -38, -10, -50);
  ctx.lineTo(10, -50); ctx.quadraticCurveTo(21, -38, 17, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 甲片纹
  ctx.strokeStyle = 'rgba(90,60,10,0.5)'; ctx.lineWidth = 1.4;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(-14, -14 - i * 12); ctx.lineTo(14, -14 - i * 12); ctx.stroke();
  }
  // 头盔（尖顶 + 红缨）
  ctx.fillStyle = '#C89A32';
  ctx.beginPath(); ctx.arc(0, -58, 8.6, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.strokeStyle = '#C83A2A'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -66); ctx.lineTo(2, -80); ctx.stroke();
  // 头
  sph(ctx, 0, -58, 7.6, 8, '#F0DCC0', '#E0C4A4', '#C0A284', INK, 1.4);
  // 须（黑）
  ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 2;
  for (const sd of [-2, 1, 3]) {
    ctx.beginPath(); ctx.moveTo(sd, -52); ctx.quadraticCurveTo(sd * 1.6, -40, sd * 0.6, -30); ctx.stroke();
  }
  // 眉 / 眼（威）
  ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-7, -60); ctx.lineTo(-2, -58);
  ctx.moveTo(7, -60); ctx.lineTo(2, -58);
  ctx.stroke();
  ctx.fillStyle = '#2A2018';
  ctx.beginPath(); ctx.arc(-3, -55, 1.6, 0, TAU); ctx.arc(3, -55, 1.6, 0, TAU); ctx.fill();
  // **宝塔**（右手托，金光）
  ctx.save();
  ctx.translate(24, -52);
  const tg = ctx.createRadialGradient(0, 0, 3, 0, 0, 44);
  tg.addColorStop(0, `rgba(255,246,180,${0.55 + Math.sin(t * 3) * 0.14})`);
  tg.addColorStop(1, 'rgba(255,226,130,0)');
  ctx.fillStyle = tg;
  ctx.beginPath(); ctx.arc(0, 0, 44, 0, TAU); ctx.fill();
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = '#E8C45A';
    const w = 22 - i * 5, yy = -i * 14;
    ctx.fillRect(-w / 2, yy - 12, w, 12);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.strokeRect(-w / 2, yy - 12, w, 12);
    ctx.beginPath();
    ctx.moveTo(-w / 2 - 4, yy - 12); ctx.lineTo(0, yy - 20); ctx.lineTo(w / 2 + 4, yy - 12);
    ctx.closePath(); ctx.fillStyle = '#C83A2A'; ctx.fill();
  }
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(0, -42); ctx.lineTo(0, -52); ctx.stroke();
  ctx.restore();
  ctx.restore();
}

/* ---------------- 哪吒（三头六臂简化：双髻 + 风火轮 + 火尖枪） ---------------- */
export function drawNezhaSmall(ctx, x, y, t, s = 2.1) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.6) * 1.4);
  // 红肚兜短衣
  ctx.fillStyle = '#E04A4A';
  ctx.beginPath();
  ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-15, -28, -7, -40);
  ctx.lineTo(7, -40); ctx.quadraticCurveTo(15, -28, 12, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 头 + 双髻
  sph(ctx, 0, -48, 8, 8.4, '#FFE8D6', '#F6D4BA', '#D8AC92', INK, 1.4);
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#2A1E1A';
    ctx.beginPath(); ctx.arc(sd * 8, -56, 4.4, 0, TAU); ctx.fill();
  }
  // 眼
  ctx.fillStyle = '#2A2018';
  ctx.beginPath(); ctx.arc(-3, -49, 1.6, 0, TAU); ctx.arc(3, -49, 1.6, 0, TAU); ctx.fill();
  // 混天绫（红飘带）
  ctx.strokeStyle = '#E04A4A'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-12, -28);
  ctx.quadraticCurveTo(-38, -12 + Math.sin(t * 2.4) * 10, -26, 16);
  ctx.stroke();
  // 风火轮（脚下两轮，火）
  for (const sd of [-1, 1]) {
    const wx = sd * 12, wy = 6;
    ctx.fillStyle = '#E8A020';
    ctx.beginPath(); ctx.ellipse(wx, wy, 9, 5, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
    // 火
    for (let k = 0; k < 3; k++) {
      const hh = 8 + Math.sin(t * 7 + k + sd) * 4;
      ctx.fillStyle = k % 2 ? 'rgba(255,180,60,0.9)' : 'rgba(255,224,120,0.9)';
      ctx.beginPath();
      ctx.moveTo(wx - 6 + k * 5, wy - 2);
      ctx.quadraticCurveTo(wx - 3 + k * 5, wy - hh, wx + k * 5, wy - 2);
      ctx.closePath(); ctx.fill();
    }
  }
  // 火尖枪
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(12, -6); ctx.lineTo(26, -44); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(26, -44); ctx.lineTo(30, -58); ctx.lineTo(32, -42);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.restore();
}

/* ---------------- 背景：无底洞（深渊竖井） ---------------- */
function drawWudiBg(ctx, t, camX) {
  SD.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(12,10,22,0.84)');
  g.addColorStop(0.5, 'rgba(30,24,48,0.66)');
  g.addColorStop(1, 'rgba(8,6,14,0.86)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 洞壁石柱（视差 0.5）
  const ox = ((-camX * 0.5) % 560 + 560) % 560 - 100;
  for (let i = 0; i < 4; i++) {
    const sx = ox + i * 560;
    ctx.fillStyle = 'rgba(34,28,52,0.9)';
    ctx.beginPath();
    ctx.moveTo(sx, 0); ctx.lineTo(sx + 90, 0); ctx.lineTo(sx + 60, 470); ctx.lineTo(sx - 20, 470);
    ctx.closePath(); ctx.fill();
    // 钟乳
    ctx.fillStyle = 'rgba(46,38,68,0.9)';
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.moveTo(sx + 180 + k * 70, 0); ctx.lineTo(sx + 200 + k * 70, 120 + k * 30); ctx.lineTo(sx + 220 + k * 70, 0);
      ctx.closePath(); ctx.fill();
    }
  }
}

/* ---------------- 终点：无底洞（goalKind: rat） ---------------- */
function drawRatGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  const gl = ctx.createRadialGradient(cx, by - 240, 40, cx, by - 240, 440);
  gl.addColorStop(0, `rgba(210,180,255,${0.26 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(180,140,240,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 640, 920, 680);

  // 无底洞（深井 + 石阶）
  ctx.fillStyle = '#241C36';
  ctx.beginPath();
  ctx.moveTo(cx - 240, by); ctx.quadraticCurveTo(cx - 220, by - 320, cx - 40, by - 380);
  ctx.lineTo(cx + 40, by - 380); ctx.quadraticCurveTo(cx + 220, by - 320, cx + 240, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#0E0A18';
  ctx.beginPath();
  ctx.moveTo(cx - 130, by); ctx.quadraticCurveTo(cx - 120, by - 240, cx, by - 300);
  ctx.quadraticCurveTo(cx + 120, by - 240, cx + 130, by);
  ctx.closePath(); ctx.fill();
  // 匾「无底洞」
  oRR(ctx, cx - 92, by - 372, 184, 46, 6, '#12101E', '#C8B0F8', 2.8);
  ctx.fillStyle = '#EEE6FF';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('无 底 洞', cx, by - 349);

  // 老鼠精（中）
  drawRatDemon(ctx, cx, by - 6, t, 1.85);
  // 李天王（左）+ 宝塔金光
  drawLitianwang(ctx, cx - 300, by - 6, t, 1.85);
  // 哪吒（右）
  drawNezhaSmall(ctx, cx + 300, by - 6, t, 1.75);
  // 供牌（「尊父李天王」「尊兄哪吒」）
  ctx.fillStyle = '#8A2A2A';
  ctx.fillRect(cx + 150, by - 130, 34, 58);
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2;
  ctx.strokeRect(cx + 150, by - 130, 34, 58);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 300 + (i * 61) % 600, by - 30 - ph * 500, 2.8 + (i % 3), i % 2 ? '#E8DCFF' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'rat') {
    SD.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  SD.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawRatGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：老鼠精摄唐僧 ---------------- */
function sceneRat(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#151024');
  g.addColorStop(0.36, '#2A2042');
  g.addColorStop(0.72, '#5A4A70');
  g.addColorStop(1, '#0F0C18');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#161224';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#33294A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 老鼠精（右，拉唐僧）
  drawRatDemon(ctx, 700, 470, t, 2.4);
  // 唐僧（中被扯着）
  ctx.save();
  ctx.translate(430, 470); ctx.scale(2.3, 2.3);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 红绸（摄人的红带）
  ctx.strokeStyle = 'rgba(220,70,80,0.7)'; ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(660, 300);
  ctx.quadraticCurveTo(540, 330 + Math.sin(t * 2) * 14, 460, 330);
  ctx.stroke();
  // 悟空（左，赶不上）
  ctx.save();
  ctx.translate(190, 470); ctx.scale(2.3, 2.3);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 老鼠精话泡
  ctx.save();
  ctx.translate(720, 140);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,244,250,0.95)', '#8A4A6A', 2.4);
  ctx.beginPath();
  ctx.moveTo(-50, 30); ctx.lineTo(-74, 52); ctx.lineTo(-26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,244,250,0.95)'; ctx.fill();
  ctx.fillStyle = '#5A1E3A';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我陷空山无底洞主的夫人', 0, -12);
  ctx.fillText('长老随我回去成亲罢！', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(190, 170);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#7A2010';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('师父被摄走了！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#E8DCFF' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：李天王收鼠 ---------------- */
function sceneLitian(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#161226');
  g.addColorStop(0.36, '#2E2448');
  g.addColorStop(0.72, '#7A6A8E');
  g.addColorStop(1, '#100D1A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#161222';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#33294A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 李天王（左，托塔）
  drawLitianwang(ctx, 330, 470, t, 2.4);
  // 塔光（照向鼠精）
  ctx.save();
  ctx.globalAlpha = 0.5 + Math.sin(t * 2.4) * 0.12;
  const bg = ctx.createLinearGradient(420, 380, 720, 400);
  bg.addColorStop(0, 'rgba(255,244,180,0.7)');
  bg.addColorStop(1, 'rgba(255,230,140,0)');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(400, 360); ctx.lineTo(780, 300); ctx.lineTo(780, 470); ctx.lineTo(400, 470);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  // 老鼠精（中，伏地现形）
  ctx.save();
  ctx.translate(660, 470);
  ctx.rotate(0.1);
  drawRatDemon(ctx, 0, 0, t, 1.9);
  ctx.restore();
  // 哪吒（右，踏轮）
  drawNezhaSmall(ctx, 940, 452, t, 2.0);

  // 李天王话泡
  ctx.save();
  ctx.translate(320, 140);
  oRR(ctx, -150, -34, 300, 68, 14, 'rgba(255,252,238,0.95)', '#C8A040', 2.4);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3410';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这孽畜原是我家偷吃香花宝烛的鼠精', 0, -12);
  ctx.fillText('我擒她回去，饶她性命', 0, 12);
  ctx.restore();
  // 哪吒话泡
  ctx.save();
  ctx.translate(940, 168);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,248,236,0.95)', '#8A4A2A', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,248,236,0.95)'; ctx.fill();
  ctx.fillStyle = '#5A2A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('父王，此妖我来拿！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

export const art = {
  ...SD,
  name: 'wudi',
  staticTiles: true,
  drawBackground: drawWudiBg,
  drawEntities,
  scenes: {
    ...SD.scenes,
    rat: sceneRat,
    litian: sceneLitian,
  },
};
