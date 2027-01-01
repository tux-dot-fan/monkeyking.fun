// ============================================================
//  levels/l66/art.js —— 59-1 · 火焰山（theme: huoyanshan，基于 l43 huoyan 派生）
//  第59回：八百里火焰阻路，悟空要去借芭蕉扇；先得一把假扇，越扇火越大
//  终点「火焰山」（goalKind: flame）
//  两幕：烈焰阻路 / 假扇扇火
// ============================================================
import { art as HY } from '../l43/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';

/* ---------------- 火焰舌（多簇） ---------------- */
export function flameTongue(ctx, x, y, h, w, t, seed = 0) {
  const wob = Math.sin(t * 3.2 + seed) * 0.16;
  const g = ctx.createLinearGradient(x, y, x, y - h);
  g.addColorStop(0, 'rgba(255,90,30,0.92)');
  g.addColorStop(0.55, 'rgba(255,168,50,0.94)');
  g.addColorStop(1, 'rgba(255,236,150,0.9)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - w, y);
  ctx.quadraticCurveTo(x - w * 0.7 + wob * w, y - h * 0.5, x + wob * w * 2, y - h);
  ctx.quadraticCurveTo(x + w * 0.7 + wob * w, y - h * 0.5, x + w, y);
  ctx.closePath();
  ctx.fill();
  // 内焰
  ctx.fillStyle = 'rgba(255,246,190,0.55)';
  ctx.beginPath();
  ctx.moveTo(x - w * 0.64, y);
  ctx.quadraticCurveTo(x - w * 0.5 + wob * w, y - h * 0.4, x + wob * w * 2, y - h * 0.74);
  ctx.quadraticCurveTo(x + w * 0.5 + wob * w, y - h * 0.4, x + w * 0.64, y);
  ctx.closePath();
  ctx.fill();
}

/* ---------------- 芭蕉扇（小/假扇） ---------------- */
export function drawFan(ctx, x, y, t, s = 1.2, fake = false) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(-0.2 + Math.sin(t * 1.6) * 0.06); ctx.scale(s, s);
  // 扇面（芭蕉叶形）
  ctx.fillStyle = fake ? '#6A8A4A' : '#4EA85E';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-74, -40, -96, -120);
  ctx.quadraticCurveTo(0, -160, 96, -120);
  ctx.quadraticCurveTo(74, -40, 0, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 叶脉
  ctx.strokeStyle = 'rgba(30,60,30,0.55)'; ctx.lineWidth = 2.4;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.quadraticCurveTo(i * 30, -60, i * 44, -130);
    ctx.stroke();
  }
  // 扇柄
  ctx.strokeStyle = '#C8A050'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 34); ctx.stroke();
  ctx.restore();
}

/* ---------------- 背景：火焰山（焦红天 + 远处火线） ---------------- */
function drawFlameMtBg(ctx, t, camX) {
  HY.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(60,18,10,0.7)');
  g.addColorStop(0.45, 'rgba(140,50,18,0.5)');
  g.addColorStop(1, 'rgba(50,14,8,0.78)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远处火线（地平线上八百里火）
  const fx = ((-camX * 0.35) % 300 + 300) % 300;
  for (let i = -1; i < 9; i++) {
    const x0 = i * 300 + fx;
    flameTongue(ctx, x0 + 40, 430, 90 + Math.sin(t * 2 + i) * 18, 46, t, i);
    flameTongue(ctx, x0 + 120, 436, 70 + Math.sin(t * 2.4 + i) * 16, 40, t, i + 3);
    flameTongue(ctx, x0 + 220, 430, 100 + Math.sin(t * 1.8 + i) * 20, 50, t, i + 5);
  }
  // 飞散火星
  for (let i = 0; i < 34; i++) {
    const ph = (t * 0.55 + i * 0.03) % 1;
    ctx.fillStyle = `rgba(255,${150 + (i % 3) * 30},60,${0.6 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(((i * 137 + camX * 0.4) % (W + 60)) - 30, 440 - ph * 300, 2 + (i % 3), 0, TAU);
    ctx.fill();
  }
}

/* ---------------- 终点：火焰山（goalKind: flame） ---------------- */
function drawFlameGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  // 火海红光
  const gl = ctx.createLinearGradient(0, by - 560, 0, by);
  gl.addColorStop(0, 'rgba(255,120,40,0)');
  gl.addColorStop(0.55, `rgba(255,120,40,${0.2 + Math.sin(t * 2.2) * 0.06})`);
  gl.addColorStop(1, 'rgba(255,170,70,0.34)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 340, by - 560, 680, 560);

  // 焦黑山岩（三峰）
  ctx.fillStyle = '#3A2018';
  ctx.beginPath();
  ctx.moveTo(cx - 320, by);
  ctx.lineTo(cx - 220, by - 260);
  ctx.lineTo(cx - 90, by - 300);
  ctx.lineTo(cx + 20, by - 180);
  ctx.lineTo(cx + 130, by - 320);
  ctx.lineTo(cx + 240, by - 200);
  ctx.lineTo(cx + 320, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#1A0C08'; ctx.lineWidth = 3; ctx.stroke();
  // 山岩裂纹（熔岩流）
  ctx.strokeStyle = `rgba(255,${120 + Math.sin(t * 3) * 40},40,0.9)`; ctx.lineWidth = 5;
  for (const [ax, ay, bx, by2] of [[-200, -230, -140, -60], [60, -170, 120, -70], [180, -200, 230, -90]]) {
    ctx.beginPath();
    ctx.moveTo(cx + ax, by + ay);
    ctx.quadraticCurveTo(cx + (ax + bx) / 2 + 16, by + (ay + by2) / 2, cx + bx, by + by2);
    ctx.stroke();
  }
  // 山上火舌群
  for (let i = 0; i < 7; i++) {
    const fx = cx - 250 + i * 84;
    flameTongue(ctx, fx, by - 120 - (i % 3) * 40, 120 + Math.sin(t * 2.6 + i) * 26, 46, t, i);
  }
  // 火焰山石碑
  oRR(ctx, cx - 96, by - 176, 192, 52, 6, '#2A1610', '#E8A050', 2.8);
  ctx.fillStyle = '#FFE0A0';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('火 焰 山', cx, by - 149);

  // 上升火星
  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.6 + i * 0.038) % 1;
    ctx.fillStyle = `rgba(255,${160 + (i % 3) * 30},70,${0.7 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(cx - 260 + (i * 61) % 520, by - 30 - ph * 460, 2.6 + (i % 3), 0, TAU);
    ctx.fill();
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'flame') {
    HY.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  HY.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawFlameGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：烈焰阻路 ---------------- */
function sceneFlameMtn(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#3A1208');
  g.addColorStop(0.34, '#7A2A10');
  g.addColorStop(0.68, '#D8681E');
  g.addColorStop(1, '#2A0E06');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 火焰墙（横贯）
  for (let i = 0; i < 11; i++) {
    flameTongue(ctx, 40 + i * 120, 470, 240 + Math.sin(t * 2 + i) * 46, 70, t, i);
  }
  // 地面（焦土）
  ctx.fillStyle = '#2A1410';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#4A2418';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 火焰山全景（后景）
  ctx.fillStyle = '#3A1E14';
  ctx.beginPath();
  ctx.moveTo(520, 470); ctx.lineTo(640, 260); ctx.lineTo(760, 330);
  ctx.lineTo(880, 220); ctx.lineTo(1020, 360); ctx.lineTo(1120, 470);
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < 5; i++) {
    flameTongue(ctx, 660 + i * 90, 470, 120 + Math.sin(t * 2.4 + i) * 26, 44, t, i + 2);
  }

  // 土地公（左，拄杖诉说）
  ctx.save();
  ctx.translate(200, 470); ctx.scale(2.2, 2.2);
  ctx.fillStyle = '#8A7A5E';
  ctx.beginPath();
  ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-15, -30, -7, -40);
  ctx.lineTo(7, -40); ctx.quadraticCurveTo(15, -30, 12, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  sph(ctx, 0, -48, 8.6, 9, '#E8D0B6', '#DCC0A4', '#BFA088', INK, 1.3);
  ctx.fillStyle = '#E4E4E0';
  ctx.beginPath();
  ctx.moveTo(-7, -44); ctx.quadraticCurveTo(-5, -22, 0, -14);
  ctx.quadraticCurveTo(5, -22, 7, -44); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2A2A2A';
  ctx.beginPath(); ctx.arc(0, -54, 8.6, Math.PI, 0); ctx.fill();
  ctx.restore();
  // 悟空（中，抹汗）
  ctx.save();
  ctx.translate(430, 470); ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 土地话泡
  ctx.save();
  ctx.translate(300, 168);
  oRR(ctx, -156, -38, 312, 76, 14, 'rgba(255,246,232,0.95)', INK, 2.2);
  ctx.beginPath();
  ctx.moveTo(60, 34); ctx.lineTo(84, 56); ctx.lineTo(36, 34);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,246,232,0.95)'; ctx.fill();
  ctx.fillStyle = '#3A2014';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('大圣，这火焰山八百里火焰', 0, -22);
  ctx.fillText('四周寸草不生，要过须借芭蕉扇', 0, 0);
  ctx.fillText('翠云山芭蕉洞，铁扇仙罗刹女', 0, 22);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(560, 176);
  oRR(ctx, -120, -30, 240, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('老孙去借扇子！', 0, -1);
  ctx.restore();

  ctx.restore();

  // 上升火星
  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.7 + i * 0.038) % 1;
    ctx.fillStyle = `rgba(255,${170 + (i % 3) * 30},80,${0.6 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(40 + (i * 97) % (W - 80), H - ph * 440, 2.4 + (i % 3), 0, TAU);
    ctx.fill();
  }
}

/* ---------------- 结局幕：假扇扇火 ---------------- */
function sceneFakeFan(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#3E1408');
  g.addColorStop(0.34, '#8A2E10');
  g.addColorStop(0.68, '#E0741E');
  g.addColorStop(1, '#2A0E06');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 火（越扇越旺，比序幕更猛）
  for (let i = 0; i < 12; i++) {
    flameTongue(ctx, 30 + i * 110, 470, 300 + Math.sin(t * 3 + i) * 60, 74, t, i);
  }
  ctx.fillStyle = '#2A1410';
  ctx.fillRect(0, 470, W, H - 470);

  ctx.save();
  ctx.translate(0, -74);

  // 悟空（中，持假扇狂扇）
  ctx.save();
  ctx.translate(520, 470); ctx.scale(2.7, 2.7);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 1.2) % 1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  drawFan(ctx, 640, 380, t, 1.5, true);
  // 扇出的风（助火）
  for (let i = 0; i < 4; i++) {
    const ph = (t * 1.4 + i * 0.25) % 1;
    ctx.strokeStyle = `rgba(255,236,170,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(620, 330, 90 + ph * 240, -0.5, 0.5);
    ctx.stroke();
  }
  // 被烧得后退的样子（火星）
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.9 + i * 0.05) % 1;
    ctx.fillStyle = `rgba(255,${180 + (i % 3) * 30},90,${0.7 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(360 + (i * 43) % 520, 460 - ph * 380, 2.6 + (i % 3), 0, TAU);
    ctx.fill();
  }

  // 悟空话泡
  ctx.save();
  ctx.translate(330, 170);
  oRR(ctx, -150, -36, 300, 72, 14, 'rgba(255,252,238,0.95)', INK, 2.2);
  ctx.beginPath();
  ctx.moveTo(60, 32); ctx.lineTo(84, 54); ctx.lineTo(36, 32);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#7A2010';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这扇子怎越扇火越大！', 0, -13);
  ctx.fillText('竟是那罗刹女给的假扇！', 0, 13);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.8 + i * 0.045) % 1;
    ctx.fillStyle = `rgba(255,${170 + (i % 3) * 30},80,${0.55 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(40 + (i * 91) % (W - 80), H - ph * 420, 2.6 + (i % 3), 0, TAU);
    ctx.fill();
  }
}

export const art = {
  ...HY,
  name: 'huoyanshan',
  staticTiles: true,
  drawBackground: drawFlameMtBg,
  drawEntities,
  scenes: {
    ...HY.scenes,
    flamemtn: sceneFlameMtn,
    fakefan: sceneFakeFan,
  },
};
