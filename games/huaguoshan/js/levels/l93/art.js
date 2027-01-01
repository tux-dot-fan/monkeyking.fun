// ============================================================
//  levels/l93/art.js —— 91-1 · 金平府（theme: jinping，基于 l90 yuhua 派生）
//  第91回：金平府慈云寺元宵金灯会，酥合香油灯被三犀（辟寒/辟暑/辟尘）化作佛身摄去
//  终点「金灯」（goalKind: lamp）
//  两幕：金灯会 / 三犀现形
// ============================================================
import { art as YH } from '../l90/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 犀牛精（三只，角形各异） ---------------- */
export function drawRhino(ctx, x, y, t, s = 2.4, i = 0) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3 + i) * 1.4);
  const cols = [['#8A94A8', '#3E4658'], ['#9A8AA0', '#4A3E54'], ['#A89878', '#5A4A32']];
  const c = cols[i % 3];
  // 兽身（犀皮厚甲）
  const g = ctx.createLinearGradient(0, -110, 0, -20);
  g.addColorStop(0, c[0]); g.addColorStop(1, c[1]);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-48, -24); ctx.quadraticCurveTo(-56, -76, -40, -102);
  ctx.lineTo(40, -102); ctx.quadraticCurveTo(56, -76, 48, -24);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 皮甲皱褶
  ctx.strokeStyle = 'rgba(20,22,30,0.45)'; ctx.lineWidth = 2.4;
  for (let k = 0; k < 3; k++) {
    ctx.beginPath();
    ctx.moveTo(-36 + k * 5, -80 + k * 22);
    ctx.quadraticCurveTo(0, -70 + k * 22, 36 - k * 5, -80 + k * 22);
    ctx.stroke();
  }
  // 腿（粗短四足）
  for (const lx of [-34, -12, 16, 38]) {
    ctx.fillStyle = c[1];
    ctx.fillRect(lx - 10, -28, 20, 32);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(lx - 10, -28, 20, 32);
  }
  // 头（低垂，向前）
  ctx.fillStyle = c[0];
  ctx.beginPath(); ctx.ellipse(-64, -78, 28, 22, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // **犀角**（鼻端独角；i=1 双角）
  ctx.fillStyle = '#F0EAD6';
  const horns = i === 1 ? 2 : 1;
  for (let k = 0; k < horns; k++) {
    const hx = -86 - k * 14;
    ctx.beginPath();
    ctx.moveTo(hx - 6, -96 + k * 4); ctx.quadraticCurveTo(hx - 4, -128, hx + 2, -140 + k * 22);
    ctx.quadraticCurveTo(hx + 8, -118, hx + 6, -96 + k * 4);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  }
  // 耳 / 眼 / 口
  ctx.fillStyle = c[1];
  ctx.beginPath(); ctx.ellipse(-52, -98, 8, 6, -0.4, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.arc(-70, -84, 5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1A1410';
  ctx.beginPath(); ctx.arc(-71, -84, 2.2, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#2A1A14'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(-84, -68, 10, 1.9 * Math.PI, 2.4 * Math.PI); ctx.stroke();
  ctx.restore();
}

/* ---------------- 金灯（三盏，酥合香油） ---------------- */
export function drawGoldenLamp(ctx, x, y, t, s = 1.5, i = 0) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.6 + i) * 2); ctx.scale(s, s);
  // 灯光晕
  const g = ctx.createRadialGradient(0, -34, 6, 0, -34, 110);
  g.addColorStop(0, `rgba(255,236,150,${0.5 + Math.sin(t * 2.2 + i) * 0.12})`);
  g.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, -34, 110, 0, TAU); ctx.fill();
  // 灯座
  ctx.fillStyle = '#C8A040';
  ctx.beginPath();
  ctx.moveTo(-28, 0); ctx.lineTo(28, 0); ctx.lineTo(16, -12); ctx.lineTo(-16, -12);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 灯身（金碗）
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-24, -12); ctx.quadraticCurveTo(-30, -44, 0, -48);
  ctx.quadraticCurveTo(30, -44, 24, -12);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 火焰（三舌）
  for (let k = 0; k < 3; k++) {
    const hh = 22 + Math.sin(t * 5 + k + i) * 8;
    ctx.fillStyle = k === 1 ? 'rgba(255,246,180,0.95)' : 'rgba(255,196,80,0.92)';
    ctx.beginPath();
    ctx.moveTo(-9 + k * 9, -50);
    ctx.quadraticCurveTo(-4 + k * 9, -50 - hh, 0 + k * 9, -62 - hh);
    ctx.quadraticCurveTo(4 + k * 9, -56 - hh, 8 + k * 9, -50);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 假佛（三犀所化的假佛，金身但露牛蹄） ---------------- */
export function drawFakeBuddha(ctx, x, y, t, s = 2.2) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 佛光
  for (let i = 0; i < 2; i++) {
    ctx.strokeStyle = `rgba(255,240,180,${0.42 - i * 0.14 + Math.sin(t * 1.6 + i) * 0.08})`;
    ctx.lineWidth = 8 - i * 3;
    ctx.beginPath(); ctx.arc(0, -140, 60 + i * 22, 0, TAU); ctx.stroke();
  }
  // 金身
  const bg = ctx.createLinearGradient(0, -118, 0, -8);
  bg.addColorStop(0, '#FFE89A'); bg.addColorStop(0.5, '#E0B040'); bg.addColorStop(1, '#8A6218');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-42, -8); ctx.quadraticCurveTo(-50, -80, -22, -114);
  ctx.lineTo(22, -114); ctx.quadraticCurveTo(50, -80, 42, -8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 头
  sph(ctx, 0, -140, 22, 23, '#FFEFC8', '#F6DCA8', '#D0AC72', INK, 2.2);
  ctx.fillStyle = '#2A2018';
  ctx.beginPath(); ctx.arc(0, -160, 20, Math.PI, 0); ctx.fill();
  // 头光 + 眼
  ctx.fillStyle = `rgba(255,255,255,${0.8})`;
  ctx.beginPath(); ctx.arc(0, -144, 4, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#3A2A18'; ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(-8, -136, 5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.arc(8, -136, 5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  // 冷笑
  ctx.strokeStyle = '#B8443A'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(0, -124, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // **牛蹄**（露出一双，破绽）
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#6A5A48';
    ctx.beginPath(); ctx.ellipse(sd * 26, -6, 14, 9, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sd * 26, -12); ctx.lineTo(sd * 26, -2); ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 背景：金平府（灯会夜街，满城金灯） ---------------- */
function drawJinpingBg(ctx, t, camX) {
  YH.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(40,22,12,0.62)');
  g.addColorStop(0.5, 'rgba(110,60,26,0.42)');
  g.addColorStop(1, 'rgba(26,14,8,0.7)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 街上成串的灯笼（视差 0.6）
  const ox = ((-camX * 0.6) % 420 + 420) % 420 - 90;
  for (let i = 0; i < 5; i++) {
    const lx = ox + i * 420;
    // 绳
    ctx.strokeStyle = 'rgba(120,80,40,0.8)'; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(lx - 120, 180);
    ctx.quadraticCurveTo(lx, 240, lx + 120, 180);
    ctx.stroke();
    for (let k = 0; k < 4; k++) {
      const bx = lx - 90 + k * 60;
      const by = 190 + Math.sin((k / 3) * Math.PI) * 40;
      ctx.fillStyle = `rgba(255,${170 + (k % 2) * 40},90,${0.85})`;
      ctx.beginPath(); ctx.ellipse(bx, by, 15, 22, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(150,60,20,0.8)'; ctx.lineWidth = 2; ctx.stroke();
    }
  }
}

/* ---------------- 终点：金灯（goalKind: lamp） ---------------- */
function drawLampGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  // 灯火光辉
  const gl = ctx.createRadialGradient(cx, by - 260, 40, cx, by - 260, 440);
  gl.addColorStop(0, `rgba(255,238,160,${0.3 + Math.sin(t * 1.8) * 0.09})`);
  gl.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 440, by - 640, 880, 680);

  // 慈云寺山门
  ctx.fillStyle = '#4A2E1E';
  for (const px of [-210, 210]) {
    ctx.fillRect(cx + px - 20, by - 280, 40, 280);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(cx + px - 20, by - 280, 40, 280);
  }
  ctx.fillStyle = '#2E1810';
  ctx.beginPath();
  ctx.moveTo(cx - 260, by - 280); ctx.quadraticCurveTo(cx, by - 360, cx + 260, by - 280);
  ctx.lineTo(cx + 220, by - 254); ctx.lineTo(cx - 220, by - 254);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 4; ctx.stroke();
  oRR(ctx, cx - 110, by - 344, 220, 46, 6, '#1A1008', '#E8C45A', 2.6);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('慈 云 寺', cx, by - 321);

  // 三盏金灯（一排）
  for (let i = 0; i < 3; i++) drawGoldenLamp(ctx, cx - 130 + i * 130, by - 40, t, 1.3, i);
  // 假佛（中右，露出牛蹄）
  drawFakeBuddha(ctx, cx + 220, by - 8, t, 1.35);
  // 三犀（右下角暗处，现原形）
  for (let i = 0; i < 3; i++) drawRhino(ctx, cx - 250 + i * 90, by - 6, t, 0.72, i);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 280 + (i * 61) % 560, by - 30 - ph * 480, 2.8 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'lamp') {
    YH.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  YH.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawLampGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：金灯会 ---------------- */
function sceneLantern(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E1418');
  g.addColorStop(0.36, '#42241A');
  g.addColorStop(0.72, '#B87A3A');
  g.addColorStop(1, '#140D0A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 灯串
  ctx.strokeStyle = 'rgba(120,80,40,0.9)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, 120); ctx.quadraticCurveTo(320, 200, 660, 120); ctx.stroke();
  for (let k = 0; k < 6; k++) {
    const bx = 60 + k * 108, by = 148 + Math.sin((k / 5) * Math.PI) * 44;
    ctx.fillStyle = `rgba(255,${176 + (k % 2) * 40},96,0.88)`;
    ctx.beginPath(); ctx.ellipse(bx, by, 17, 24, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(150,60,20,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.fillStyle = '#1A110C';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#553420';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 三盏金灯（中）
  for (let i = 0; i < 3; i++) drawGoldenLamp(ctx, 340 + i * 130, 470, t, 1.4, i);
  // 假佛（右，现身摄灯油）
  drawFakeBuddha(ctx, 780, 470, t, 1.7);
  // 悟空（左，指）
  ctx.save();
  ctx.translate(180, 470); ctx.scale(2.3, 2.3);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(210, 140);
  oRR(ctx, -150, -34, 300, 68, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这金灯会三盏大灯供的酥合香油', 0, -12);
  ctx.fillText('年年都被那佛摄去了！', 0, 12);
  ctx.restore();
  // 假佛话泡
  ctx.save();
  ctx.translate(800, 168);
  oRR(ctx, -120, -30, 240, 60, 13, 'rgba(255,246,214,0.95)', '#8A6218', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,246,214,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3008';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('吾乃西方佛爷，来收灯油', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#FFF0C0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：三犀现形 ---------------- */
function sceneRhino(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#181420');
  g.addColorStop(0.36, '#33283A');
  g.addColorStop(0.72, '#7A6654');
  g.addColorStop(1, '#100C14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#151018';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3E3244';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 三犀（一字排开，各一独角/双角）
  drawRhino(ctx, 260, 470, t, 1.5, 0);
  drawRhino(ctx, 520, 470, t + 0.4, 1.5, 1);
  drawRhino(ctx, 780, 470, t + 0.8, 1.5, 2);
  // 被打落的金灯（地上）
  ctx.save();
  ctx.translate(646, 452); ctx.rotate(1.2);
  drawGoldenLamp(ctx, 0, 0, t, 1.05, 0);
  ctx.restore();
  // 悟空（左上天）
  ctx.save();
  ctx.translate(120, 250); ctx.scale(1.8, 1.8);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 1.3) % 1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 犀话泡
  ctx.save();
  ctx.translate(520, 130);
  oRR(ctx, -160, -34, 320, 68, 14, 'rgba(240,244,250,0.95)', '#4A5468', 2.4);
  ctx.beginPath();
  ctx.moveTo(60, 30); ctx.lineTo(84, 52); ctx.lineTo(36, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(240,244,250,0.95)'; ctx.fill();
  ctx.fillStyle = '#1E2634';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我三兄弟：辟寒大王、辟暑大王', 0, -12);
  ctx.fillText('辟尘大王！', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(170, 130);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#7A2010';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('原来是三头犀牛！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

export const art = {
  ...YH,
  name: 'jinping',
  staticTiles: true,
  drawBackground: drawJinpingBg,
  drawEntities,
  scenes: {
    ...YH.scenes,
    lantern: sceneLantern,
    rhino: sceneRhino,
  },
};
