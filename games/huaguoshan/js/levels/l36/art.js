// ============================================================
//  levels/l36/art.js —— 34-1 · 压龙洞（theme: yalong，基于 l34 lianhua 派生）
//  第34回：银角请老母吃唐僧，悟空半途打死九尾狐老妖婆，夺了幌金绳
//  终点「九尾狐老母」（goalKind: fox）
//  两幕：老妖婆出洞 / 悟空夺绳
// ============================================================
import { art as LH, drawSilverHorn, drawGoldHorn } from '../l34/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';

/* ---------------- 九尾狐老妖婆（压龙洞老母） ---------------- */
export function drawOldFox(ctx, x, y, t, s = 2.8) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 0.9);
  // 九条尾巴（在身后，扇形摇动）
  for (let i = 0; i < 9; i++) {
    const a = -1.5 + i * 0.2 + Math.sin(t * 1.6 + i * 0.6) * 0.1;
    const len = 46 + (i % 3) * 8;
    ctx.strokeStyle = i % 2 ? '#E8E2D2' : '#DCD4C0';
    ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-16, -26);
    ctx.quadraticCurveTo(-16 + Math.cos(a) * len * 0.6, -26 + Math.sin(a) * len * 0.6,
      -16 + Math.cos(a) * len, -26 + Math.sin(a) * len);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(150,140,120,0.5)'; ctx.lineWidth = 1.6; ctx.stroke();
  }
  // 灰褐长袍（老妪）
  const rg = ctx.createLinearGradient(0, -40, 0, 0);
  rg.addColorStop(0, '#8A7A66'); rg.addColorStop(0.6, '#625444'); rg.addColorStop(1, '#3A3028');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-11, 0); ctx.quadraticCurveTo(-15, -30, -6, -40);
  ctx.lineTo(6, -40); ctx.quadraticCurveTo(15, -30, 11, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 头（灰白面 + 皱纹）
  sph(ctx, 0, -50, 8.8, 9.4, '#E4DACC', '#CFC2B0', '#AE9E8C', INK, 1.4);
  // 白发髻
  ctx.fillStyle = '#E8E8E8';
  ctx.beginPath(); ctx.arc(0, -60, 7.4, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(-9, -56, 5.4, 0, TAU); ctx.arc(9, -56, 5.4, 0, TAU); ctx.fill();
  // 狐耳（一对尖耳，暗示是狐妖）
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#CFC2B0';
    ctx.beginPath();
    ctx.moveTo(sd * 7, -58); ctx.lineTo(sd * 15, -74); ctx.lineTo(sd * 11, -54);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  }
  // 皱纹 + 眼（昏老 + 一点妖光）
  ctx.strokeStyle = '#9A8C7A'; ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-5, -45); ctx.quadraticCurveTo(0, -43, 5, -45);
  ctx.moveTo(-4, -43); ctx.quadraticCurveTo(0, -41.5, 4, -43);
  ctx.stroke();
  ctx.fillStyle = '#FFD86A';
  ctx.beginPath(); ctx.arc(-3.4, -51, 1.5, 0, TAU); ctx.arc(3.4, -51, 1.5, 0, TAU); ctx.fill();
  // 拐杖（龙头杖）
  ctx.strokeStyle = '#5A4630'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(18, -46); ctx.stroke();
  ctx.fillStyle = '#C8A96A';
  ctx.beginPath(); ctx.arc(18, -50, 6, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  // 手中幌金绳（一卷金光）
  ctx.save();
  ctx.translate(-16, -28);
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 4.6;
    ctx.beginPath();
    ctx.ellipse(0, i * 5, 13 - i * 2, 5, 0.1, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

/* ---------------- 终点：九尾狐老母（goalKind: fox） ---------------- */
function drawFoxGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 320 || x + w < -320) return;
  const cx = x + w / 2, by = y + h;
  // 妖气（灰黄）
  const gl = ctx.createRadialGradient(cx, by - 130, 10, cx, by - 130, 220);
  gl.addColorStop(0, `rgba(226,206,150,${0.3 + Math.sin(t * 2.2) * 0.08})`);
  gl.addColorStop(1, 'rgba(210,186,120,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 240, by - 360, 480, 400);
  // 洞口（压龙洞）
  ctx.fillStyle = '#0A1012';
  ctx.beginPath(); ctx.ellipse(cx, by - 96, 84, 108, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#3A4A4A'; ctx.lineWidth = 8; ctx.stroke();
  // 匾「压龙洞」
  oRR(ctx, cx - 68, by - 226, 136, 40, 5, '#141A16', '#C6C2A6', 2.6);
  ctx.fillStyle = '#EDE8D0';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('压 龙 洞', cx, by - 205);
  // 两只抬轿小妖（剪影）
  for (const sd of [-1, 1]) {
    const dx = cx + sd * 168;
    ctx.fillStyle = '#2A343A';
    ctx.beginPath(); ctx.ellipse(dx, by - 40, 15, 20, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(dx, by - 62, 12, 0, TAU); ctx.fill();
    ctx.fillStyle = '#8AE0F0';
    ctx.beginPath(); ctx.arc(dx - 4, by - 64, 2.2, 0, TAU); ctx.arc(dx + 4, by - 64, 2.2, 0, TAU); ctx.fill();
  }
  // 老妖婆立洞前
  drawOldFox(ctx, cx, by - 4, t, 3.0);
  // 金绳的光
  ctx.save();
  ctx.globalAlpha = 0.5 + Math.sin(t * 3) * 0.2;
  const rg = ctx.createRadialGradient(cx - 46, by - 90, 2, cx - 46, by - 90, 60);
  rg.addColorStop(0, 'rgba(255,236,160,0.9)');
  rg.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = rg;
  ctx.beginPath(); ctx.arc(cx - 46, by - 90, 60, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath(); ctx.ellipse(cx, by + 2, 62, 11, 0, 0, TAU); ctx.fill();
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'fox') {
    LH.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  LH.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 320 || e.x > cam + W + 320) continue;
    drawFoxGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：老妖婆出洞 ---------------- */
function sceneHag(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#141E20');
  g.addColorStop(0.36, '#2E4042');
  g.addColorStop(0.68, '#5A6660');
  g.addColorStop(1, '#0E1412');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(20,30,32,0.9)';
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.quadraticCurveTo(240, 244, 480, 332);
  ctx.quadraticCurveTo(720, 248, W, 336);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#161E1C';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2A3834';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 老妖婆（左，拄杖出洞）
  drawOldFox(ctx, 340, 470, t, 3.0);

  // 银角（右，躬身来请）
  drawSilverHorn(ctx, 700, 470, t, 2.7);

  // 银角的话泡
  ctx.save();
  ctx.translate(660, 196);
  oRR(ctx, -132, -34, 264, 66, 14, 'rgba(248,254,255,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 30); ctx.lineTo(-64, 52); ctx.lineTo(-18, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(248,254,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#1A4A5A';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('母亲，孩儿拿住唐僧了！', 0, -12);
  ctx.fillText('请您老人家同吃唐僧肉', 0, 12);
  ctx.restore();

  // 老妖婆的话泡
  ctx.save();
  ctx.translate(300, 176);
  oRR(ctx, -104, -26, 208, 52, 13, 'rgba(255,250,232,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(44, 22); ctx.lineTo(68, 44); ctx.lineTo(20, 22);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,232,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3A20';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('为娘这就去！', 0, -1);
  ctx.restore();

  // 拐杖顶的灯笼光
  const lg = ctx.createRadialGradient(390, 330, 4, 390, 330, 120);
  lg.addColorStop(0, `rgba(255,226,150,${0.46 + Math.sin(t * 3) * 0.12})`);
  lg.addColorStop(1, 'rgba(255,200,90,0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.arc(390, 330, 120, 0, TAU); ctx.fill();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 340, 2.4 + (i % 3), i % 2 ? '#FFF2C0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：悟空夺绳 · 变作老母 ---------------- */
function sceneSeize(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#121C1E');
  g.addColorStop(0.36, '#2C3C3E');
  g.addColorStop(0.68, '#586660');
  g.addColorStop(1, '#0C1210');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#141C1A';
  ctx.fillRect(0, 330, W, H - 330);
  ctx.fillStyle = '#28342E';
  ctx.fillRect(0, 330, W, 6);

  ctx.save();
  ctx.translate(0, -74);

  // 被打倒的老妖婆（右，倒地）
  ctx.save();
  ctx.translate(760, 330);
  ctx.rotate(-1.32);
  ctx.scale(2.2, 2.2);
  ctx.globalAlpha = 0.9;
  // 直接复用 drawOldFox 的局部（只画身体：用 translate/scale 再画）
  ctx.restore();
  ctx.save();
  ctx.translate(770, 340);
  ctx.rotate(-1.3);
  drawOldFox(ctx, 0, 0, t, 2.0);
  ctx.restore();
  // 掉地的拐杖
  ctx.strokeStyle = '#5A4630'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(820, 322); ctx.lineTo(920, 316); ctx.stroke();
  ctx.fillStyle = '#C8A96A';
  ctx.beginPath(); ctx.arc(924, 316, 9, 0, TAU); ctx.fill();

  // 悟空（中，举着夺来的幌金绳）
  ctx.save();
  ctx.translate(440, 470);
  ctx.scale(2.7, 2.7);
  const pm = pose({ animT: t, onGround: true, attackT: 0.4, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 手里的幌金绳（金光圈）
  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = '#F2CE6E';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.ellipse(540, 366 + i * 16 + Math.sin(t * 2 + i * 0.5) * 3, 44 - i * 5, 15, 0.06, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(120,90,30,0.5)'; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(540, 370 + i * 16 + Math.sin(t * 2 + i * 0.5) * 3, 44 - i * 5, 15, 0.06, 0, TAU);
    ctx.stroke();
  }
  // 金光
  const kg = ctx.createRadialGradient(540, 390, 8, 540, 390, 170);
  kg.addColorStop(0, `rgba(255,236,160,${0.42 + Math.sin(t * 3.4) * 0.12})`);
  kg.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = kg;
  ctx.beginPath(); ctx.arc(540, 390, 170, 0, TAU); ctx.fill();

  // 悟空的话泡
  ctx.save();
  ctx.translate(420, 186);
  oRR(ctx, -128, -32, 256, 62, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-30, 28); ctx.lineTo(-54, 50); ctx.lineTo(-8, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('宝贝到手！我变作老母去会他！', 0, -2);
  ctx.restore();

  // 空轿（倒在右边，说明抬轿小妖跑了）
  ctx.fillStyle = '#5A4A32';
  ctx.beginPath();
  ctx.moveTo(120, 330); ctx.lineTo(126, 268); ctx.lineTo(250, 262); ctx.lineTo(256, 330);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.4 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF2C0' : '#FFFFFF');
  }
}

export const art = {
  ...LH,
  name: 'yalong',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...LH.scenes,
    hag: sceneHag,
    seize: sceneSeize,
  },
};
