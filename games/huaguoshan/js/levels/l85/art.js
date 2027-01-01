// ============================================================
//  levels/l85/art.js —— 79-1 · 清华洞（theme: qinghua，基于 l84 biqiu 派生）
//  第79回：白鹿逃回清华洞，南极寿星亲自来收白鹿；狐狸精被八戒打死现形
//  终点「白鹿」（goalKind: deer）
//  两幕：寿星指路 / 寿星收白鹿
// ============================================================
import { art as BQ, drawGuozhang, drawMeihou, drawCage } from '../l84/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 白鹿（原形，大鹿） ---------------- */
export function drawDeer(ctx, x, y, t, s = 2.0) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 1.4);
  // 身（白，带梅斑）
  const g = ctx.createLinearGradient(0, -80, 0, -10);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.6, '#EDE8DC'); g.addColorStop(1, '#C4BBA8');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(0, -46, 62, 34, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 梅斑
  ctx.fillStyle = 'rgba(200,150,110,0.55)';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(-30 + i * 12, -58 + (i % 2) * 16, 4.4, 0, TAU);
    ctx.fill();
  }
  // 四足（细长，蹄）
  for (const lx of [-42, -22, 20, 44]) {
    ctx.fillStyle = '#F2EEE4';
    ctx.fillRect(lx - 6, -20, 12, 44);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.strokeRect(lx - 6, -20, 12, 44);
    ctx.fillStyle = '#4A4038';
    ctx.fillRect(lx - 7, 16, 14, 10);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(lx - 7, 16, 14, 10);
  }
  // 颈 + 头（左向）
  ctx.strokeStyle = '#F6F2E8'; ctx.lineWidth = 22; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-46, -60); ctx.lineTo(-76, -108); ctx.stroke();
  ctx.fillStyle = '#FBFAF6';
  ctx.beginPath(); ctx.ellipse(-88, -120, 24, 17, -0.4, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 耳
  ctx.fillStyle = '#EDE8DC';
  ctx.beginPath(); ctx.ellipse(-76, -136, 12, 6, -0.9, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // **鹿角**（大型分叉）
  ctx.strokeStyle = '#C8A46A'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const sd of [0, 1]) {
    const bx = -84 + sd * 6;
    ctx.beginPath();
    ctx.moveTo(bx, -134);
    ctx.quadraticCurveTo(bx - 8 + sd * 12, -164, bx - 2 + sd * 26, -190);
    ctx.stroke();
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.moveTo(bx + sd * (4 + k * 7), -152 - k * 12);
      ctx.lineTo(bx + sd * (26 + k * 7), -162 - k * 14);
      ctx.stroke();
    }
  }
  // 眼（黑亮）
  ctx.fillStyle = '#2A2018';
  ctx.beginPath(); ctx.arc(-96, -124, 4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(-97.4, -125.4, 1.4, 0, TAU); ctx.fill();
  // 鼻
  ctx.fillStyle = '#4A3830';
  ctx.beginPath(); ctx.ellipse(-110, -112, 5, 4, 0, 0, TAU); ctx.fill();
  // 尾
  ctx.strokeStyle = '#EDE8DC'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(58, -56); ctx.lineTo(74, -70 + Math.sin(t * 2) * 6); ctx.stroke();
  ctx.restore();
}

/* ---------------- 南极寿星（老头，持桃杖，寿星额） ---------------- */
export function drawShouxing(ctx, x, y, t, s = 2.3) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.2) * 1.0);
  // 仙袍（金黄）
  const rg = ctx.createLinearGradient(0, -52, 0, 0);
  rg.addColorStop(0, '#F6D67A'); rg.addColorStop(0.6, '#D8A83A'); rg.addColorStop(1, '#8A621E');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-17, 0); ctx.quadraticCurveTo(-20, -36, -10, -48);
  ctx.lineTo(10, -48); ctx.quadraticCurveTo(20, -36, 17, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 头（**高脑门寿星头**）
  ctx.fillStyle = '#FFE8D0';
  ctx.beginPath(); ctx.ellipse(0, -56, 9, 9, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -68, 11, 10, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 白眉白须
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (const sd of [-3, 0, 3]) {
    ctx.beginPath();
    ctx.moveTo(sd, -48); ctx.quadraticCurveTo(sd * 2, -32, sd * 0.6, -18);
    ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(-8, -58); ctx.lineTo(-14, -54); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, -58); ctx.lineTo(14, -54); ctx.stroke();
  // 眼（笑）
  ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(-3.4, -56, 2, 1.1 * Math.PI, 1.9 * Math.PI);
  ctx.arc(3.4, -56, 2, 1.1 * Math.PI, 1.9 * Math.PI);
  ctx.stroke();
  // 寿桃杖
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 3.2;
  ctx.beginPath(); ctx.moveTo(20, -4); ctx.lineTo(22, -46); ctx.stroke();
  ctx.fillStyle = '#F0A0A8';
  ctx.beginPath(); ctx.ellipse(22, -52, 8, 9, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#6AAA5A';
  ctx.beginPath(); ctx.ellipse(26, -60, 6, 3, 0.6, 0, TAU); ctx.fill();
  // 祥光
  ctx.strokeStyle = `rgba(255,246,190,${0.4 + Math.sin(t * 1.5) * 0.08})`;
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, -60, 30, 0, TAU); ctx.stroke();
  ctx.restore();
}

/* ---------------- 背景：清华洞（柳林 + 洞） ---------------- */
function drawQinghuaBg(ctx, t, camX) {
  BQ.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(20,32,24,0.6)');
  g.addColorStop(0.5, 'rgba(46,70,44,0.42)');
  g.addColorStop(1, 'rgba(14,22,16,0.66)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 垂柳（视差 0.65）
  const ox = ((-camX * 0.65) % 460 + 460) % 460 - 80;
  for (let i = 0; i < 4; i++) {
    const tx = ox + i * 460;
    ctx.strokeStyle = 'rgba(46,66,40,0.9)'; ctx.lineWidth = 16;
    ctx.beginPath(); ctx.moveTo(tx, 470); ctx.quadraticCurveTo(tx + 14, 260, tx + 4, 150); ctx.stroke();
    // 柳条
    for (let k = 0; k < 6; k++) {
      ctx.strokeStyle = `rgba(120,170,96,${0.5 + (k % 2) * 0.16})`; ctx.lineWidth = 4;
      const lx = tx - 40 + k * 18;
      ctx.beginPath();
      ctx.moveTo(lx, 170);
      ctx.quadraticCurveTo(lx + Math.sin(t * 1.2 + k) * 10, 250, lx + Math.sin(t * 1.2 + k) * 16, 320);
      ctx.stroke();
    }
  }
}

/* ---------------- 终点：白鹿（goalKind: deer） ---------------- */
function drawDeerGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 480 || x + w < -480) return;
  const cx = x + w / 2, by = y + h;

  // 仙光（青绿祥云）
  const gl = ctx.createRadialGradient(cx, by - 240, 40, cx, by - 240, 440);
  gl.addColorStop(0, `rgba(210,250,220,${0.26 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(180,235,200,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 640, 920, 680);

  // 清华洞（洞口）
  ctx.fillStyle = '#3E5A40';
  ctx.beginPath();
  ctx.moveTo(cx - 260, by);
  ctx.quadraticCurveTo(cx - 250, by - 320, cx, by - 350);
  ctx.quadraticCurveTo(cx + 250, by - 320, cx + 260, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#16221A';
  ctx.beginPath();
  ctx.moveTo(cx - 120, by);
  ctx.quadraticCurveTo(cx - 106, by - 180, cx, by - 196);
  ctx.quadraticCurveTo(cx + 106, by - 180, cx + 120, by);
  ctx.closePath(); ctx.fill();
  // 匾「清华洞」
  oRR(ctx, cx - 92, by - 296, 184, 46, 6, '#101A12', '#A8E0B8', 2.8);
  ctx.fillStyle = '#E4F6E8';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('清 华 洞', cx, by - 273);

  // 白鹿（中，放大）
  drawDeer(ctx, cx, by - 6, t, 1.55);
  // 南极寿星（左，抚鹿）
  drawShouxing(ctx, cx - 280, by - 6, t, 2.0);
  // 狐狸精（右，倒地现形）
  ctx.save();
  ctx.translate(cx + 280, by);
  ctx.rotate(1.2);
  drawMeihou(ctx, 0, 0, t, 1.35);
  ctx.restore();
  // 光点
  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 300 + (i * 61) % 600, by - 30 - ph * 460, 2.8 + (i % 3), i % 2 ? '#D8F6E0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'deer') {
    BQ.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  BQ.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 480 || e.x > cam + W + 480) continue;
    drawDeerGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：寿星指路 ---------------- */
function sceneShouxing(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#16261A');
  g.addColorStop(0.36, '#2A4230');
  g.addColorStop(0.72, '#8AAE6C');
  g.addColorStop(1, '#0F1A12');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 柳林
  for (let i = 0; i < 5; i++) {
    const tx = 80 + i * 240;
    ctx.strokeStyle = '#2A3E26'; ctx.lineWidth = 14;
    ctx.beginPath(); ctx.moveTo(tx, 470); ctx.quadraticCurveTo(tx + 12, 280, tx + 4, 170); ctx.stroke();
    for (let k = 0; k < 6; k++) {
      ctx.strokeStyle = 'rgba(120,170,96,0.7)'; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(tx - 36 + k * 16, 190);
      ctx.quadraticCurveTo(tx - 36 + k * 16 + Math.sin(t * 1.3 + k) * 12, 260, tx - 36 + k * 16 + Math.sin(t * 1.3 + k) * 18, 330);
      ctx.stroke();
    }
  }
  ctx.fillStyle = '#12190F';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2E3E26';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 寿星（中左）
  drawShouxing(ctx, 420, 470, t, 2.5);
  // 白鹿（中右，伏着）
  drawDeer(ctx, 700, 470, t, 1.3);
  // 悟空（右，拱手）
  ctx.save();
  ctx.translate(950, 470); ctx.scale(2.2, 2.2);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 寿星话泡
  ctx.save();
  ctx.translate(420, 130);
  oRR(ctx, -156, -36, 312, 72, 14, 'rgba(255,252,238,0.95)', '#C8A040', 2.4);
  ctx.beginPath();
  ctx.moveTo(60, 32); ctx.lineTo(84, 54); ctx.lineTo(36, 32);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3410';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('那国丈是我的坐骑白鹿', 0, -13);
  ctx.fillText('趁我睡着偷下凡去，我这就收他', 0, 13);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(930, 176);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('原来是老寿星的鹿！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#D8F6E0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：寿星收白鹿 ---------------- */
function sceneShouxingEnd(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#16261A');
  g.addColorStop(0.36, '#2C4632');
  g.addColorStop(0.72, '#90B476');
  g.addColorStop(1, '#0F1A12');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#12190F';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2E3E26';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 寿星（左，抚鹿角）
  drawShouxing(ctx, 320, 470, t, 2.4);
  // 白鹿（中，低头服帖）
  ctx.save();
  ctx.translate(600, 470);
  ctx.rotate(0.06);
  drawDeer(ctx, 0, 0, t, 1.7);
  ctx.restore();
  // 狐狸精（右，倒地现原形）
  ctx.save();
  ctx.translate(900, 462);
  ctx.rotate(1.25);
  drawMeihou(ctx, 0, 0, t, 1.6);
  ctx.restore();
  // 八戒（右下，举耙）
  ctx.save();
  ctx.translate(960, 470); ctx.scale(2.0, 2.0);
  const pb = pose({ animT: t, onGround: true, attackT: (t * 1.4) % 1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pb, t);
  ctx.restore();

  // 寿星话泡
  ctx.save();
  ctx.translate(300, 140);
  oRR(ctx, -150, -34, 300, 68, 14, 'rgba(255,252,238,0.95)', '#C8A040', 2.4);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3410';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('孽畜，还不随我回去！', 0, -12);
  ctx.fillText('那狐狸精，交给你们处置', 0, 12);
  ctx.restore();
  // 八戒话泡
  ctx.save();
  ctx.translate(940, 170);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#7A4A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('这一耙，打出原形！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#D8F6E0' : '#FFFFFF');
  }
}

export const art = {
  ...BQ,
  name: 'qinghua',
  staticTiles: true,
  drawBackground: drawQinghuaBg,
  drawEntities,
  scenes: {
    ...BQ.scenes,
    laoshou: sceneShouxing,
    shouxing: sceneShouxingEnd,
  },
};
