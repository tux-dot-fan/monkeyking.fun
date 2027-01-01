// ============================================================
//  levels/l76/art.js —— 68-1 · 朱紫国（theme: zhuzi，基于 l29 baoxiang 派生）
//  第68回：朱紫国王病三年，悟空悬丝诊脉；赛太岁抢金圣宫娘娘
//  终点「朱紫国金殿」（goalKind: palace）
//  两幕：悬丝诊脉 / 赛太岁
// ============================================================
import { art as BX } from '../l29/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 朱紫国王（病容） ---------------- */
export function drawKing(ctx, x, y, t, s = 2.4) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.2) * 0.8);
  // 龙袍（赭黄）
  const rg = ctx.createLinearGradient(0, -50, 0, 0);
  rg.addColorStop(0, '#D8A83A'); rg.addColorStop(0.6, '#A87A1E'); rg.addColorStop(1, '#5A3E10');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-19, -34, -8, -46);
  ctx.lineTo(8, -46); ctx.quadraticCurveTo(19, -34, 16, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 龙纹
  ctx.strokeStyle = 'rgba(240,214,120,0.7)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -26, 9, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  // 头（面黄肌瘦）
  sph(ctx, 0, -54, 8.8, 9.4, '#E4CFA8', '#D0B88C', '#A89066', INK, 1.4);
  // 王冠（冕旒）
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(-13, -68, 26, 6);
  ctx.fillStyle = '#E8C45A';
  for (let i = -2; i <= 2; i++) {
    ctx.fillRect(i * 5 - 1, -68, 2.4, 12);
  }
  // 眉（皱）
  ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-7, -58); ctx.lineTo(-2, -56);
  ctx.moveTo(7, -58); ctx.lineTo(2, -56);
  ctx.stroke();
  // 眼（无神，半闭）
  ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-6, -52); ctx.lineTo(-2, -52);
  ctx.moveTo(2, -52); ctx.lineTo(6, -52);
  ctx.stroke();
  // 嘴（苦）
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(0, -44, 4, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke();
  // 病气（头上的黑雾）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.5 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(80,70,90,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-8 + i * 8, -74);
    ctx.quadraticCurveTo(-8 + i * 8 + Math.sin(t * 2 + i) * 8, -86 - ph * 12, -8 + i * 8, -98 - ph * 20);
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 药锅（悬丝诊脉后熬药） ---------------- */
export function drawMedicinePot(ctx, x, y, t, s = 1.5) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 锅
  ctx.fillStyle = '#3A3A40';
  ctx.beginPath();
  ctx.moveTo(-46, -18); ctx.quadraticCurveTo(-40, 6, 0, 8);
  ctx.quadraticCurveTo(40, 6, 46, -18);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 药汤
  ctx.fillStyle = '#8A6A2A';
  ctx.beginPath(); ctx.ellipse(0, -18, 42, 12, 0, 0, TAU); ctx.fill();
  // 热气
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.6 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(232,228,214,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-20 + i * 20, -24);
    ctx.quadraticCurveTo(-20 + i * 20 + Math.sin(t * 2 + i) * 14, -60 - ph * 40, -20 + i * 20, -90 - ph * 60);
    ctx.stroke();
  }
  // 灶火
  for (let i = 0; i < 3; i++) {
    const hh = 20 + Math.sin(t * 6 + i) * 8;
    ctx.fillStyle = i % 2 ? 'rgba(255,150,50,0.9)' : 'rgba(255,214,110,0.9)';
    ctx.beginPath();
    ctx.moveTo(-20 + i * 18, 20);
    ctx.quadraticCurveTo(-14 + i * 18, 20 - hh * 0.6, -11 + i * 18, 20 - hh);
    ctx.quadraticCurveTo(-6 + i * 18, 20 - hh * 0.4, -2 + i * 18, 20);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 背景：朱紫国都城 ---------------- */
function drawZhuziBg(ctx, t, camX) {
  BX.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(40,26,52,0.6)');
  g.addColorStop(0.5, 'rgba(90,60,80,0.42)');
  g.addColorStop(1, 'rgba(24,16,26,0.68)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 宫墙（紫，视差 0.5）
  const ox = ((-camX * 0.5) % 900 + 900) % 900 - 180;
  ctx.save();
  ctx.translate(ox, 0);
  ctx.fillStyle = 'rgba(120,72,104,0.9)';
  ctx.fillRect(0, 210, 900, 260);
  ctx.fillStyle = 'rgba(72,40,64,0.9)';
  ctx.fillRect(0, 192, 900, 24);
  for (let i = 0; i < 28; i++) {
    ctx.fillStyle = 'rgba(48,28,44,0.9)';
    ctx.beginPath(); ctx.arc(i * 33 + 10, 194, 12, Math.PI, 0); ctx.fill();
  }
  for (let i = 0; i < 3; i++) {
    const wx = 110 + i * 280;
    ctx.fillStyle = `rgba(255,206,120,${0.42 + Math.sin(t * 1.5 + i) * 0.08})`;
    ctx.fillRect(wx, 260, 90, 110);
    ctx.strokeStyle = 'rgba(60,34,46,0.9)'; ctx.lineWidth = 5;
    ctx.strokeRect(wx, 260, 90, 110);
  }
  ctx.restore();
}

/* ---------------- 终点：朱紫国金殿（goalKind: palace） ---------------- */
function drawPalaceGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  // 殿内暖紫金光
  const gl = ctx.createRadialGradient(cx, by - 230, 30, cx, by - 230, 430);
  gl.addColorStop(0, `rgba(255,224,190,${0.28 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(240,180,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 640, 920, 680);

  // 金殿（紫柱 + 檐 + 匾）
  for (const dx of [-240, 240]) {
    ctx.fillStyle = '#6A2A4A';
    ctx.fillRect(cx + dx - 20, by - 330, 40, 330);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(cx + dx - 20, by - 330, 40, 330);
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(cx + dx - 26, by - 342, 52, 16);
  }
  ctx.fillStyle = '#3A1A30';
  ctx.beginPath();
  ctx.moveTo(cx - 280, by - 330);
  ctx.quadraticCurveTo(cx, by - 410, cx + 280, by - 330);
  ctx.lineTo(cx + 240, by - 306); ctx.lineTo(cx - 240, by - 306);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 4; ctx.stroke();
  oRR(ctx, cx - 116, by - 400, 232, 52, 6, '#160C14', '#E8C45A', 3);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 25px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('朱 紫 国', cx, by - 373);
  // 台阶
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = i % 2 ? '#C8A0A8' : '#E0B8B8';
    ctx.fillRect(cx - 190 + i * 24, by - 32 - i * 22, 380 - i * 48, 22);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(cx - 190 + i * 24, by - 32 - i * 22, 380 - i * 48, 22);
  }

  // 国王（中，龙椅上病容）
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(cx - 66, by - 150, 132, 80);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(cx - 66, by - 150, 132, 80);
  drawKing(ctx, cx, by - 88, t, 2.2);
  // 药锅（右）
  drawMedicinePot(ctx, cx + 180, by - 16, t, 1.4);
  // 悬丝（细线从屏后到国王腕上）
  ctx.strokeStyle = 'rgba(255,240,200,0.7)'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 150, by - 160);
  ctx.quadraticCurveTo(cx - 40, by - 120 + Math.sin(t * 2) * 4, cx + 26, by - 118);
  ctx.stroke();
  // 屏风（左，悟空藏身诊脉）
  ctx.fillStyle = '#3A2030';
  ctx.fillRect(cx - 230, by - 220, 90, 210);
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 3;
  ctx.strokeRect(cx - 230, by - 220, 90, 210);
  ctx.fillStyle = '#C8A050';
  ctx.font = `700 30px ${FONT}`;
  ctx.fillText('诊', cx - 185, by - 115);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 250 + (i * 61) % 500, by - 30 - ph * 460, 2.8 + (i % 3), i % 2 ? '#FFE0D0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'palace') {
    BX.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  BX.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawPalaceGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：悬丝诊脉 ---------------- */
function sceneKing(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1A32');
  g.addColorStop(0.36, '#4A2E48');
  g.addColorStop(0.72, '#C09A78');
  g.addColorStop(1, '#180E18');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 殿柱
  for (const px of [70, 200, 920, 1030]) {
    ctx.fillStyle = '#6A2A4A';
    ctx.fillRect(px - 18, 40, 36, 430);
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px - 24, 30, 48, 16);
  }
  ctx.fillStyle = '#241820';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#C8A050';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 国王（中，坐椅捂胸）
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(500, 360, 180, 90);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(500, 360, 180, 90);
  drawKing(ctx, 590, 452, t, 2.3);

  // 屏风 + 悟空藏屏后（左）
  ctx.fillStyle = '#3A2030';
  ctx.fillRect(150, 240, 120, 230);
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 3;
  ctx.strokeRect(150, 240, 120, 230);
  ctx.save();
  ctx.translate(215, 470); ctx.scale(2.2, 2.2);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 悬丝（三线，从屏后到国王手腕）
  ctx.strokeStyle = 'rgba(255,240,200,0.8)'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(268, 380 + i * 8);
    ctx.quadraticCurveTo(400, 420 + i * 8 + Math.sin(t * 2 + i) * 6, 520, 424 + i * 4);
    ctx.stroke();
  }

  // 悟空话泡
  ctx.save();
  ctx.translate(230, 160);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我隔屏用丝线诊脉', 0, -12);
  ctx.fillText('国王是「双鸟失群」之症！', 0, 12);
  ctx.restore();
  // 国王话泡
  ctx.save();
  ctx.translate(620, 176);
  oRR(ctx, -120, -30, 240, 60, 13, 'rgba(255,250,236,0.95)', '#8A621E', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,236,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3210';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('朕这病已有三年了……', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#FFE0D0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：赛太岁 ---------------- */
function sceneSai(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E1628');
  g.addColorStop(0.36, '#3A2244');
  g.addColorStop(0.72, '#7A5A48');
  g.addColorStop(1, '#120C14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 山（远处）
  ctx.fillStyle = 'rgba(34,26,34,0.92)';
  ctx.beginPath();
  ctx.moveTo(0, 470); ctx.lineTo(0, 260); ctx.lineTo(240, 190);
  ctx.lineTo(520, 300); ctx.lineTo(820, 210); ctx.lineTo(W, 290);
  ctx.lineTo(W, 470); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1A1418';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A2E2A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 赛太岁（金毛犼，中右）
  ctx.save();
  ctx.translate(660, 470); ctx.scale(2.5, 2.5);
  // 金毛兽身
  ctx.fillStyle = '#D8A82A';
  ctx.beginPath(); ctx.ellipse(0, -30, 40, 30, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 鬃毛
  ctx.strokeStyle = '#F0C850'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(-26 + i * 8, -52);
    ctx.lineTo(-30 + i * 9 + Math.sin(t * 3 + i) * 3, -70);
    ctx.stroke();
  }
  // 兽首（犼：狮面有角）
  sph(ctx, 0, -60, 17, 16, '#E8B83A', '#C89A2A', '#9A7218', INK, 2);
  // 犼角
  ctx.fillStyle = '#F6E0A0';
  ctx.beginPath();
  ctx.moveTo(-6, -74); ctx.lineTo(-14, -96); ctx.lineTo(0, -80); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 眼（红）/ 口
  ctx.fillStyle = '#FF5A3A';
  ctx.beginPath(); ctx.arc(-6, -62, 3.6, 0, TAU); ctx.arc(6, -62, 3.6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2A1410';
  ctx.beginPath(); ctx.ellipse(0, -50, 9, 5, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFF6E0';
  ctx.fillRect(-7, -53, 3, 6); ctx.fillRect(4, -53, 3, 6);
  // 紫金铃（三个铃）
  for (let i = 0; i < 3; i++) {
    const bx = 44 + i * 16;
    const by = -72 + i * 14;
    const bg = ctx.createRadialGradient(bx - 3, by - 3, 2, bx, by, 12);
    bg.addColorStop(0, '#FFF0A0'); bg.addColorStop(1, '#B8741E');
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.arc(bx + Math.sin(t * 4 + i) * 2, by, 10, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#6A4210'; ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.restore();

  // 娘娘（左，被囚）
  ctx.save();
  ctx.translate(280, 470); ctx.scale(2.2, 2.2);
  ctx.fillStyle = '#C84A78';
  ctx.beginPath();
  ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-17, -32, -7, -44);
  ctx.lineTo(7, -44); ctx.quadraticCurveTo(17, -32, 14, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 凤冠
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-12, -60); ctx.quadraticCurveTo(0, -76, 12, -60);
  ctx.lineTo(8, -56); ctx.lineTo(-8, -56); ctx.closePath(); ctx.fill();
  sph(ctx, 0, -52, 8.6, 9, '#FFE8DA', '#F8D2C0', '#DCAE9A', INK, 1.4);
  // 泪痕
  ctx.strokeStyle = 'rgba(120,180,230,0.9)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-3, -50); ctx.lineTo(-4, -40); ctx.stroke();
  ctx.restore();
  // 娘娘手里一封密信
  ctx.fillStyle = '#F2E8C8';
  ctx.fillRect(320, 388, 26, 18);
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 1.6; ctx.strokeRect(320, 388, 26, 18);

  // 赛太岁话泡
  ctx.save();
  ctx.translate(700, 150);
  oRR(ctx, -136, -34, 272, 66, 14, 'rgba(255,240,224,0.95)', '#8A5A1E', 2.4);
  ctx.beginPath();
  ctx.moveTo(-50, 30); ctx.lineTo(-74, 52); ctx.lineTo(-26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,240,224,0.95)'; ctx.fill();
  ctx.fillStyle = '#5A3A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我那紫金铃一摇，', 0, -12);
  ctx.fillText('任你十万天兵也化成灰！', 0, 12);
  ctx.restore();
  // 娘娘话泡
  ctx.save();
  ctx.translate(260, 186);
  oRR(ctx, -130, -32, 260, 62, 13, 'rgba(255,240,244,0.95)', '#A84A68', 2.2);
  ctx.beginPath();
  ctx.moveTo(40, 28); ctx.lineTo(64, 50); ctx.lineTo(20, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,240,244,0.95)'; ctx.fill();
  ctx.fillStyle = '#6A2438';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('大圣若来，我以此信相告', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

export const art = {
  ...BX,
  name: 'zhuzi',
  staticTiles: true,
  drawBackground: drawZhuziBg,
  drawEntities,
  scenes: {
    ...BX.scenes,
    king: sceneKing,
    sai: sceneSai,
  },
};
