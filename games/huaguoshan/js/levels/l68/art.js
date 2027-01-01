// ============================================================
//  levels/l68/art.js —— 61-1 · 三调芭蕉扇（theme: niumo，基于 l67 bajiao 派生）
//  第61回：牛魔王现白牛原形，哪吒缚牛；罗刹女献真扇，一扇熄灭火焰山
//  终点「牛魔王」（goalKind: oxking）
//  两幕：白牛原形 / 扇灭火焰山
// ============================================================
import { art as BJ, drawLuocha } from '../l67/art.js';
import { drawFan } from '../l66/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';

/* ---------------- 牛魔王（白牛原形） ---------------- */
export function drawBull(ctx, x, y, t, s = 1.8, rope = false) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.3) * 2); ctx.scale(s, s);
  // 身（白）
  const g = ctx.createLinearGradient(0, -110, 0, 0);
  g.addColorStop(0, '#F6F2E8'); g.addColorStop(1, '#CEC6B4');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(0, -64, 120, 62, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 四腿
  for (const lx of [-76, -34, 36, 78]) {
    ctx.fillStyle = '#E8E2D2';
    ctx.fillRect(lx - 12, -12, 24, 56);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.strokeRect(lx - 12, -12, 24, 56);
    // 蹄
    ctx.fillStyle = '#4A4238';
    ctx.fillRect(lx - 13, 32, 26, 14);
    ctx.strokeRect(lx - 13, 32, 26, 14);
  }
  // 头（左）
  ctx.fillStyle = '#F2EDE0';
  ctx.beginPath(); ctx.ellipse(-124, -88, 52, 42, 0.12, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 鼻口（粉）
  ctx.fillStyle = '#E4B8B0';
  ctx.beginPath(); ctx.ellipse(-166, -72, 26, 18, 0.2, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#8A5A50'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.fillStyle = '#6A3A30';
  ctx.beginPath(); ctx.arc(-172, -76, 3, 0, TAU); ctx.arc(-160, -70, 3, 0, TAU); ctx.fill();
  // 眼（赤红，妖气）
  ctx.fillStyle = '#FF5A3A';
  ctx.beginPath(); ctx.arc(-138, -100, 7, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2A1610';
  ctx.beginPath(); ctx.arc(-139, -100, 3, 0, TAU); ctx.fill();
  // 双角（弯，粗）
  ctx.strokeStyle = '#E8DCC0'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(-126 + sd * 10, -122);
    ctx.quadraticCurveTo(-128 + sd * 34, -172, -96 + sd * 52, -168);
    ctx.stroke();
  }
  // 尾
  ctx.strokeStyle = '#D8D0BE'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(118, -74); ctx.quadraticCurveTo(160, -60, 150, -20); ctx.stroke();
  // 被哪吒缚住的绳（穿鼻 + 绕身）
  if (rope) {
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(-176, -66);
    ctx.quadraticCurveTo(-40, -30, 120, -96);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-120, -30); ctx.quadraticCurveTo(0, 10, 120, -50);
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 哪吒（风火轮） ---------------- */
export function drawNezha(ctx, x, y, t, s = 2.2) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.6) * 3); ctx.scale(s, s);
  // 风火轮
  for (const sd of [-1, 1]) {
    ctx.save();
    ctx.translate(sd * 18, 0);
    ctx.strokeStyle = `rgba(255,${140 + Math.sin(t * 6) * 40},50,0.95)`;
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(0, 0, 16, t * 8, t * 8 + Math.PI * 1.4); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,230,150,0.9)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, 9, t * 8 + 1, t * 8 + 2.4); ctx.stroke();
    ctx.restore();
  }
  // 混天绫
  ctx.strokeStyle = '#E8506A'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-6, -34);
  ctx.quadraticCurveTo(-54, -60 + Math.sin(t * 3) * 10, -84, -20 + Math.sin(t * 3) * 14);
  ctx.stroke();
  // 身（红衣）
  ctx.fillStyle = '#D8443A';
  ctx.beginPath();
  ctx.moveTo(-12, -8); ctx.quadraticCurveTo(-15, -38, -7, -48);
  ctx.lineTo(7, -48); ctx.quadraticCurveTo(15, -38, 12, -8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 头（童子，双髻）
  sph(ctx, 0, -60, 9.6, 10, '#FFE8D2', '#F8D2B8', '#DCAE92', INK, 1.4);
  ctx.fillStyle = '#2A1A14';
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.arc(sd * 10, -72, 6, 0, TAU); ctx.fill();
  }
  ctx.beginPath(); ctx.arc(0, -70, 9, Math.PI, 0); ctx.fill();
  // 眼 / 嘴
  ctx.fillStyle = '#2A1A14';
  ctx.beginPath(); ctx.arc(-3.4, -60, 1.8, 0, TAU); ctx.arc(3.4, -60, 1.8, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#B83A2E'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(0, -54, 3, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  // 火尖枪
  ctx.strokeStyle = '#C8A050'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(22, 8); ctx.lineTo(22, -70); ctx.stroke();
  ctx.fillStyle = '#FF8A3A';
  ctx.beginPath(); ctx.moveTo(18, -70); ctx.lineTo(22, -92); ctx.lineTo(26, -70); ctx.closePath(); ctx.fill();
  ctx.restore();
}

/* ---------------- 终点：牛魔王（goalKind: oxking） ---------------- */
function drawOxKingGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 480 || x + w < -480) return;
  const cx = x + w / 2, by = y + h;

  // 妖气红光
  const gl = ctx.createRadialGradient(cx, by - 220, 30, cx, by - 220, 440);
  gl.addColorStop(0, `rgba(255,150,120,${0.26 + Math.sin(t * 1.8) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,120,90,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 640, 920, 680);

  // 白牛（大，被金绳缚）
  drawBull(ctx, cx + 40, by - 14, t, 1.55, true);
  // 哪吒（左，踏风火轮持枪）
  drawNezha(ctx, cx - 240, by - 90, t, 2.0);
  // 罗刹女（右，捧真扇献扇）
  drawLuocha(ctx, cx + 330, by - 12, t, 1.9);
  drawFan(ctx, cx + 380, by - 150, t, 1.4, false);

  // 名牌
  oRR(ctx, cx - 46, by - 300, 170, 40, 6, 'rgba(20,14,10,0.72)', '#E8C45A', 2.2);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 20px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('牛魔王', cx + 39, by - 279);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 250 + (i * 61) % 500, by - 30 - ph * 480, 2.8 + (i % 3), i % 2 ? '#FFE0D0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'oxking') {
    BJ.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  BJ.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 480 || e.x > cam + W + 480) continue;
    drawOxKingGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：白牛原形 ---------------- */
function sceneBull(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1020');
  g.addColorStop(0.36, '#5A1E28');
  g.addColorStop(0.72, '#C85A3A');
  g.addColorStop(1, '#1E0C10');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 火焰山余焰
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = `rgba(255,${130 + (i % 2) * 40},60,0.45)`;
    ctx.beginPath();
    ctx.ellipse(40 + i * 150, 464, 60, 22 + Math.sin(t * 2 + i) * 8, 0, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#2A1518';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#4A2420';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 白牛（右，原形）
  drawBull(ctx, 760, 470, t, 1.5, false);
  // 牛魔王话泡指引：一面牛王旗
  oRR(ctx, 640, 120, 200, 48, 6, '#2A1210', '#E8C45A', 2.4);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('平 天 大 圣', 740, 145);

  // 悟空（左中，举棒）
  ctx.save();
  ctx.translate(340, 470); ctx.scale(2.6, 2.6);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 1.4) % 1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 猪八戒（最左，助战）
  ctx.save();
  ctx.translate(140, 470); ctx.scale(2.4, 2.4);
  const pbw = pose({ animT: t, onGround: true, attackT: (t * 1.4 + 0.5) % 1, forceAng: -1 });
  pbw.hero = { body: 'bajie' };
  ctx.save(); ctx.restore();
  ctx.restore();

  // 牛魔王话泡
  ctx.save();
  ctx.translate(760, 200);
  oRR(ctx, -136, -34, 272, 66, 14, 'rgba(255,240,230,0.95)', '#8A2A1E', 2.4);
  ctx.beginPath();
  ctx.moveTo(-40, 30); ctx.lineTo(-64, 52); ctx.lineTo(-18, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,240,230,0.95)'; ctx.fill();
  ctx.fillStyle = '#6A1E14';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我乃平天大圣牛魔王', 0, -12);
  ctx.fillText('你敢骗我宝贝！', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(340, 176);
  oRR(ctx, -120, -30, 240, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('不借扇，便与你见个高低！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.32 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#FFE0D0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：扇灭火焰山 ---------------- */
function sceneFanOut(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E3A5A');
  g.addColorStop(0.38, '#3E6A8A');
  g.addColorStop(0.72, '#8AB4A0');
  g.addColorStop(1, '#10201E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 雨丝（火灭后的清凉雨）
  for (let i = 0; i < 90; i++) {
    const rx = (i * 137 + t * 60) % (W + 60) - 30;
    const ry = (i * 89 + t * 420) % (H + 60) - 30;
    ctx.strokeStyle = `rgba(200,236,250,${0.3 + (i % 3) * 0.12})`;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 6, ry + 18); ctx.stroke();
  }
  // 焦山（余烟）
  ctx.fillStyle = '#3A2E2A';
  ctx.beginPath();
  ctx.moveTo(0, 470); ctx.lineTo(0, 330); ctx.lineTo(160, 260);
  ctx.lineTo(340, 340); ctx.lineTo(520, 250); ctx.lineTo(700, 350);
  ctx.lineTo(880, 280); ctx.lineTo(W, 350); ctx.lineTo(W, 470);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2A2A22';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#4A5A4A';
  ctx.fillRect(0, 470, W, 5);
  // 余烟（上升）
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.4 + i * 0.2) % 1;
    ctx.strokeStyle = `rgba(180,180,176,${0.22 * (1 - ph)})`;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(180 + i * 190, 380);
    ctx.quadraticCurveTo(180 + i * 190 + Math.sin(t + i) * 22, 300 - ph * 120, 180 + i * 190, 240 - ph * 160);
    ctx.stroke();
  }

  ctx.save();
  ctx.translate(0, -74);

  // 罗刹女（中，举真扇一扇）
  drawLuocha(ctx, 520, 470, t, 2.6);
  drawFan(ctx, 600, 340, t, 1.9, false);
  // 扇出的清风（大弧线）
  for (let i = 0; i < 5; i++) {
    const ph = (t * 1.1 + i * 0.2) % 1;
    ctx.strokeStyle = `rgba(210,246,240,${0.55 * (1 - ph)})`;
    ctx.lineWidth = 10 - i;
    ctx.beginPath();
    ctx.arc(560, 330, 110 + ph * 300, Math.PI * 0.15, Math.PI * 0.6);
    ctx.stroke();
  }

  // 悟空（左，抹汗笑）
  ctx.save();
  ctx.translate(220, 470); ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 罗刹女话泡
  ctx.save();
  ctx.translate(540, 150);
  oRR(ctx, -150, -36, 300, 72, 14, 'rgba(240,252,240,0.95)', '#2E5A3E', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 32); ctx.lineTo(-64, 54); ctx.lineTo(-18, 32);
  ctx.closePath(); ctx.fillStyle = 'rgba(240,252,240,0.95)'; ctx.fill();
  ctx.fillStyle = '#1E3A24';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('真扇在此，一扇熄火', 0, -13);
  ctx.fillText('再扇生风，三扇下雨！', 0, 13);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(220, 186);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('火灭了！清凉世界！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.34 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 300, 2.4 + (i % 3), i % 2 ? '#DCF4F8' : '#FFFFFF');
  }
}

export const art = {
  ...BJ,
  name: 'niumo',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...BJ.scenes,
    bull: sceneBull,
    fanout: sceneFanOut,
  },
};
