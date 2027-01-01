// ============================================================
//  levels/l77/art.js —— 71-1 · 紫金铃（theme: jinmaohou，基于 l76 zhuzi 派生）
//  第71回：悟空盗紫金铃，观音收金毛犼（赛太岁）
//  终点「紫金铃」（goalKind: bell）
//  两幕：赛太岁摇铃 / 观音收犼
// ============================================================
import { art as ZZ } from '../l76/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 紫金铃（三铃，放大版） ---------------- */
export function drawPurpleBell(ctx, x, y, t, s = 1.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 铃光
  const g = ctx.createRadialGradient(0, 0, 6, 0, 0, 120);
  g.addColorStop(0, `rgba(255,240,170,${0.5 + Math.sin(t * 2.6) * 0.14})`);
  g.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, 120, 0, TAU); ctx.fill();
  // 铃身（紫金：紫红 + 金）
  const bg = ctx.createLinearGradient(-40, -40, 40, 40);
  bg.addColorStop(0, '#E8B24A'); bg.addColorStop(0.45, '#A8506A'); bg.addColorStop(1, '#5A2A48');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-26, -30); ctx.quadraticCurveTo(-30, 6, -20, 22);
  ctx.lineTo(20, 22); ctx.quadraticCurveTo(30, 6, 26, -30);
  ctx.quadraticCurveTo(0, -46, -26, -30);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 铃口
  ctx.fillStyle = '#C8A050';
  ctx.beginPath(); ctx.ellipse(0, 22, 22, 8, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 铃舌
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.arc(0, 30 + Math.sin(t * 5) * 2, 6, 0, TAU); ctx.fill();
  // 铃钮（环）
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, -40, 9, Math.PI, 0); ctx.stroke();
  // 摇动波纹
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.1 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(255,236,170,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 46 + ph * 60, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 金毛犼（原形） ---------------- */
export function drawHou(ctx, x, y, t, s = 1.6) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.3) * 2); ctx.scale(s, s);
  // 身（金毛）
  const g = ctx.createLinearGradient(0, -90, 0, 0);
  g.addColorStop(0, '#F2CC5A'); g.addColorStop(1, '#B8862A');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(0, -44, 74, 40, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.8; ctx.stroke();
  // 四足（爪）
  for (const lx of [-46, -18, 22, 50]) {
    ctx.fillStyle = '#D8A83A';
    ctx.fillRect(lx - 8, -8, 16, 34);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(lx - 8, -8, 16, 34);
  }
  // 头（狮面 + 独角）
  ctx.fillStyle = '#E8B83A';
  ctx.beginPath(); ctx.arc(-70, -66, 32, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.8; ctx.stroke();
  // 独角
  ctx.fillStyle = '#F8ECC0';
  ctx.beginPath();
  ctx.moveTo(-66, -94); ctx.lineTo(-52, -126); ctx.lineTo(-48, -94);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 鬃毛（一圈）
  ctx.strokeStyle = '#FFE07A'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const a = -Math.PI * 0.9 + i * (Math.PI * 1.8 / 11);
    ctx.beginPath();
    ctx.moveTo(-70 + Math.cos(a) * 30, -66 + Math.sin(a) * 30);
    ctx.lineTo(-70 + Math.cos(a) * 48, -66 + Math.sin(a) * 48);
    ctx.stroke();
  }
  // 眼 / 口
  ctx.fillStyle = '#FF5A3A';
  ctx.beginPath(); ctx.arc(-80, -70, 5.4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2A1410';
  ctx.beginPath(); ctx.arc(-81, -70, 2.2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2A1410';
  ctx.beginPath(); ctx.ellipse(-90, -54, 14, 8, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFF6E0';
  ctx.fillRect(-100, -60, 4, 8); ctx.fillRect(-88, -60, 4, 8);
  // 尾（卷）
  ctx.strokeStyle = '#D8A83A'; ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(70, -48); ctx.quadraticCurveTo(104, -60 + Math.sin(t * 3) * 8, 96, -92);
  ctx.stroke();
  ctx.restore();
}

/* ---------------- 终点：紫金铃（goalKind: bell） ---------------- */
function drawBellGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  // 铃光冲天
  const gl = ctx.createRadialGradient(cx, by - 250, 40, cx, by - 250, 440);
  gl.addColorStop(0, `rgba(255,240,180,${0.3 + Math.sin(t * 1.9) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 660, 920, 700);

  // 三个紫金铃（悬空三角排列）
  drawPurpleBell(ctx, cx, by - 300, t, 1.5);
  drawPurpleBell(ctx, cx - 130, by - 180, t + 0.4, 1.3);
  drawPurpleBell(ctx, cx + 130, by - 180, t + 0.8, 1.3);
  // 金毛犼（中，山前）
  drawHou(ctx, cx + 40, by - 14, t, 1.5);

  // 名牌
  oRR(ctx, cx - 84, by - 400, 168, 40, 6, 'rgba(20,14,10,0.72)', '#E8C45A', 2.2);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 20px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('紫金铃', cx, by - 379);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 250 + (i * 61) % 500, by - 30 - ph * 500, 2.8 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'bell') {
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
    drawBellGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：赛太岁摇铃 ---------------- */
function sceneBell(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E1628');
  g.addColorStop(0.36, '#3A2244');
  g.addColorStop(0.72, '#8A5A3E');
  g.addColorStop(1, '#120C14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#1E161A';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3E2C2A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 赛太岁（右，摇铃）
  drawHou(ctx, 700, 470, t, 1.35);
  // 三个铃（悬在手边，放大）
  drawPurpleBell(ctx, 840, 400, t, 1.1);
  drawPurpleBell(ctx, 890, 330, t + 0.4, 0.9);

  // 悟空（左，捂头躲火）
  ctx.save();
  ctx.translate(230, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 铃放出的火
  for (let i = 0; i < 5; i++) {
    const ph = (t * 1.4 + i * 0.2) % 1;
    ctx.fillStyle = `rgba(255,${130 + (i % 2) * 60},50,${0.6 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(520 + ph * 200, 380 + Math.sin(ph * 3 + i) * 60, 12 + ph * 22, 0, TAU);
    ctx.fill();
  }

  // 赛太岁话泡
  ctx.save();
  ctx.translate(700, 150);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,240,224,0.95)', '#8A5A1E', 2.4);
  ctx.beginPath();
  ctx.moveTo(-50, 30); ctx.lineTo(-74, 52); ctx.lineTo(-26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,240,224,0.95)'; ctx.fill();
  ctx.fillStyle = '#5A3A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('三个紫金铃：一个出火', 0, -12);
  ctx.fillText('一个出烟，一个出黄沙！', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(230, 176);
  oRR(ctx, -120, -30, 240, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('这宝贝，老孙先借来玩玩！', 0, -1);
  ctx.restore();

  ctx.restore();

  // 火烟
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.7 + i * 0.05) % 1;
    ctx.fillStyle = `rgba(255,${170 + (i % 3) * 30},80,${0.55 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(40 + (i * 97) % (W - 80), H - ph * 460, 3 + (i % 3), 0, TAU);
    ctx.fill();
  }
}

/* ---------------- 结局幕：观音收犼 ---------------- */
function sceneGuanyin(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E3A58');
  g.addColorStop(0.36, '#3E6A8E');
  g.addColorStop(0.72, '#C8B888');
  g.addColorStop(1, '#101820');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 云
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = `rgba(244,250,255,${0.16 + (i % 2) * 0.06})`;
    ctx.beginPath();
    ctx.ellipse(100 + i * 250, 240 + (i % 3) * 40 + Math.sin(t * 0.9 + i) * 8, 130, 30, 0, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#1A1818';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A342C';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 祥光圈（观音至）
  const gl = ctx.createRadialGradient(340, 300, 30, 340, 300, 320);
  gl.addColorStop(0, `rgba(255,250,220,${0.3 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,240,180,0)');
  ctx.fillStyle = gl;
  ctx.beginPath(); ctx.arc(340, 300, 320, 0, TAU); ctx.fill();

  // 观音（左，乘莲台祥云）
  ctx.fillStyle = 'rgba(244,250,255,0.94)';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.ellipse(240 + i * 60, 452 + Math.sin(t * 0.9 + i) * 5, 46, 20, 0, 0, TAU);
    ctx.fill();
  }
  // 简笔观音（白衣 + 莲台 + 净瓶）
  ctx.save();
  ctx.translate(340, 424);
  ctx.fillStyle = '#F6F2E8';
  ctx.beginPath();
  ctx.moveTo(-34, 0); ctx.quadraticCurveTo(-42, -80, -18, -118);
  ctx.lineTo(18, -118); ctx.quadraticCurveTo(42, -80, 34, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 头 + 发髻
  sph(ctx, 0, -140, 20, 21, '#FFE8D6', '#F6D0BA', '#D8AC96', INK, 2);
  ctx.fillStyle = '#3A2A30';
  ctx.beginPath(); ctx.arc(0, -158, 16, Math.PI, 0); ctx.fill();
  // 头巾/宝冠
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-16, -160); ctx.quadraticCurveTo(0, -182, 16, -160);
  ctx.lineTo(10, -156); ctx.lineTo(-10, -156); ctx.closePath(); ctx.fill();
  // 眼 / 唇
  ctx.strokeStyle = '#2A2028'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-9, -142); ctx.lineTo(-3, -142);
  ctx.moveTo(3, -142); ctx.lineTo(9, -142);
  ctx.stroke();
  ctx.strokeStyle = '#C8504A'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -130, 5, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  // 光背
  for (let i = 0; i < 2; i++) {
    ctx.strokeStyle = `rgba(255,246,190,${0.42 - i * 0.12 + Math.sin(t * 1.6 + i) * 0.08})`;
    ctx.lineWidth = 7 - i * 2;
    ctx.beginPath(); ctx.arc(0, -140, 38 + i * 18, 0, TAU); ctx.stroke();
  }
  // 净瓶 + 杨柳枝
  ctx.fillStyle = '#E8E0C8';
  ctx.beginPath(); ctx.ellipse(36, -58, 12, 16, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.strokeStyle = '#4E8A5E'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(36, -74); ctx.lineTo(46 + Math.sin(t * 2) * 5, -100); ctx.stroke();
  ctx.restore();

  // 金毛犼（右，伏地服软）
  ctx.save();
  ctx.translate(700, 470); ctx.rotate(0.14);
  drawHou(ctx, 0, -8, t, 1.35);
  ctx.restore();
  // 悟空（右下，合掌称谢）
  ctx.save();
  ctx.translate(920, 470); ctx.scale(2.2, 2.2);
  const pmx = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pmx.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pmx, t);
  ctx.restore();
  // 紫金铃（回到观音手边，悬空）
  drawPurpleBell(ctx, 560, 300, t, 0.95);

  // 观音话泡
  ctx.save();
  ctx.translate(340, 110);
  oRR(ctx, -150, -34, 300, 68, 14, 'rgba(255,252,244,0.95)', '#C8A0A8', 2.4);
  ctx.beginPath();
  ctx.moveTo(60, 30); ctx.lineTo(84, 52); ctx.lineTo(36, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,244,0.95)'; ctx.fill();
  ctx.fillStyle = '#3A2242';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这孽畜是我家的金毛犼', 0, -13);
  ctx.fillText('趁牧童打盹走脱，如今随我回去', 0, 13);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(920, 176);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('多谢菩萨收妖！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

export const art = {
  ...ZZ,
  name: 'jinmaohou',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...ZZ.scenes,
    bell: sceneBell,
    guanyin: sceneGuanyin,
  },
};
