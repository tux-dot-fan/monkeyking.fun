// ============================================================
//  levels/l84/art.js —— 78-1 · 比丘国（theme: biqiu，基于 l76 zhuzi 派生）
//  第78回：比丘国国王为美后所惑，要取一千一百一十一个鹅笼小儿的心肝做药引；
//         国丈（白鹿精）、美后（狐狸精）真形；悟空变作唐僧献「假心」
//  终点「鹅笼阵」（goalKind: cage）
//  两幕：鹅笼小儿 / 国丈美后
// ============================================================
import { art as ZZ, drawKing, drawMedicinePot } from '../l76/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 鹅笼（装小儿的笼子） ---------------- */
export function drawCage(ctx, x, y, t, s = 1.6, child = true) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 笼底
  ctx.fillStyle = '#8A6A3A';
  ctx.fillRect(-32, -78, 64, 78);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
  ctx.strokeRect(-32, -78, 64, 78);
  // 笼门（竖栅）
  ctx.strokeStyle = '#5A4222'; ctx.lineWidth = 3.4;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 12, -74); ctx.lineTo(i * 12, -4);
    ctx.stroke();
  }
  // 笼顶拱
  ctx.beginPath();
  ctx.moveTo(-32, -78); ctx.quadraticCurveTo(0, -110, 32, -78);
  ctx.strokeStyle = '#6A4E26'; ctx.lineWidth = 5; ctx.stroke();
  // 小儿（笼中探头）
  if (child) {
    sph(ctx, 0, -50 + Math.sin(t * 1.6 + x * 0.01) * 1.4, 11, 11,
        '#FFE4D4', '#F8D0BC', '#DCA894', INK, 1.6);
    // 小辫
    ctx.strokeStyle = '#2A1E1A'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-8, -58); ctx.quadraticCurveTo(-14, -66, -10, -70); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, -58); ctx.quadraticCurveTo(14, -66, 10, -70); ctx.stroke();
    // 眼（惊，含泪）
    ctx.fillStyle = '#2A1E1A';
    ctx.beginPath(); ctx.arc(-4, -52, 2, 0, TAU); ctx.arc(4, -52, 2, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(140,200,240,0.9)';
    ctx.beginPath(); ctx.arc(-4, -46, 1.8, 0, TAU); ctx.fill();
    // 小嘴（哭）
    ctx.strokeStyle = '#8A3A3A'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, -44, 3.4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    // 红肚兜
    ctx.fillStyle = '#D84A4A';
    ctx.fillRect(-9, -40, 18, 20);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.strokeRect(-9, -40, 18, 20);
  }
  ctx.restore();
}

/* ---------------- 国丈（白鹿精，白衣老者 + 鹿角） ---------------- */
export function drawGuozhang(ctx, x, y, t, s = 2.4) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.2) * 1.0);
  // 白袍老者
  const rg = ctx.createLinearGradient(0, -52, 0, 0);
  rg.addColorStop(0, '#F6F2E8'); rg.addColorStop(0.6, '#D8D2C2'); rg.addColorStop(1, '#9A9484');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-19, -36, -9, -48);
  ctx.lineTo(9, -48); ctx.quadraticCurveTo(19, -36, 16, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 袍上云纹
  ctx.strokeStyle = 'rgba(150,140,120,0.7)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, -26, 9, 0.2 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  // 头
  sph(ctx, 0, -56, 8.6, 9.2, '#F2E4CE', '#E2CEB0', '#C0A886', INK, 1.4);
  // **鹿角**（标志：从帽后生出两支分叉角）
  ctx.strokeStyle = '#C8A46A'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 5, -64);
    ctx.quadraticCurveTo(sd * 10, -76, sd * 8, -88);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sd * 8, -78); ctx.lineTo(sd * 16, -84);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sd * 7, -84); ctx.lineTo(sd * 2, -92);
    ctx.stroke();
  }
  // 白须
  ctx.strokeStyle = '#F6F6F2'; ctx.lineWidth = 2.2;
  for (const sd of [-3, 0, 3]) {
    ctx.beginPath();
    ctx.moveTo(sd, -48); ctx.quadraticCurveTo(sd * 2, -32, sd * 0.6, -20);
    ctx.stroke();
  }
  // 眼（阴，鹿瞳黄）
  ctx.fillStyle = '#E8C24A';
  ctx.beginPath(); ctx.arc(-3.4, -57, 1.9, 0, TAU); ctx.arc(3.4, -57, 1.9, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2A1E10';
  ctx.beginPath(); ctx.arc(-3.4, -57, 0.9, 0, TAU); ctx.arc(3.4, -57, 0.9, 0, TAU); ctx.fill();
  // 拐杖
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(18, -6); ctx.lineTo(20, -44); ctx.stroke();
  ctx.restore();
}

/* ---------------- 美后（狐狸精，九尾虚影） ---------------- */
export function drawMeihou(ctx, x, y, t, s = 2.3) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.4) * 1.2);
  // 九尾虚影（身后扇形）
  ctx.save();
  ctx.translate(0, -20);
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI * 0.85 + i * (Math.PI * 0.7 / 8) + Math.sin(t * 1.6 + i) * 0.04;
    ctx.save();
    ctx.rotate(a + Math.PI * 0.5);
    const tg = ctx.createLinearGradient(0, 0, 0, -60);
    tg.addColorStop(0, 'rgba(240,220,236,0.16)');
    tg.addColorStop(1, 'rgba(255,250,240,0.75)');
    ctx.fillStyle = tg;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(14, -34, 4, -62);
    ctx.quadraticCurveTo(-10, -34, 0, 0);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  // 宫裙（绛红）
  const rg = ctx.createLinearGradient(0, -50, 0, 0);
  rg.addColorStop(0, '#D0486A'); rg.addColorStop(0.6, '#A02E4E'); rg.addColorStop(1, '#5A1730');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-19, -36, -9, -48);
  ctx.lineTo(9, -48); ctx.quadraticCurveTo(19, -36, 16, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 头 + 凤钗
  ctx.fillStyle = '#241820';
  ctx.beginPath(); ctx.ellipse(0, -56, 10, 11, 0, 0, TAU); ctx.fill();
  sph(ctx, 0, -56, 8.6, 9, '#FFE8DE', '#F8D2C4', '#DCAE9E', INK, 1.3);
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-12, -66); ctx.quadraticCurveTo(0, -80, 12, -66);
  ctx.lineTo(8, -62); ctx.lineTo(-8, -62); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 眼（媚，竖瞳）
  ctx.fillStyle = '#E8C24A';
  ctx.beginPath(); ctx.arc(-3.2, -57, 1.9, 0, TAU); ctx.arc(3.2, -57, 1.9, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2A1E10';
  ctx.fillRect(-3.6, -59.4, 0.9, 4.6); ctx.fillRect(2.8, -59.4, 0.9, 4.6);
  // 唇（红）
  ctx.strokeStyle = '#C8304A'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(0, -50, 3, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();
}

/* ---------------- 台阶式宫城背景 ---------------- */
function drawBiqiuBg(ctx, t, camX) {
  ZZ.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(46,30,22,0.62)');
  g.addColorStop(0.5, 'rgba(110,70,44,0.44)');
  g.addColorStop(1, 'rgba(28,18,12,0.7)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 城楼（视差 0.55）
  const ox = ((-camX * 0.55) % 900 + 900) % 900 - 180;
  ctx.save();
  ctx.translate(ox, 0);
  ctx.fillStyle = 'rgba(150,96,70,0.92)';
  ctx.fillRect(0, 230, 900, 240);
  ctx.fillStyle = 'rgba(60,36,26,0.94)';
  ctx.beginPath();
  ctx.moveTo(-60, 230); ctx.lineTo(450, 160); ctx.lineTo(960, 230);
  ctx.lineTo(900, 254); ctx.lineTo(0, 254); ctx.closePath(); ctx.fill();
  // 一排鹅笼剪影（城门前）
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = 'rgba(70,44,28,0.9)';
    ctx.fillRect(30 + i * 74, 380, 40, 90);
  }
  ctx.restore();
}

/* ---------------- 终点：鹅笼阵（goalKind: cage） ---------------- */
function drawCageGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 480 || x + w < -480) return;
  const cx = x + w / 2, by = y + h;

  // 城中愁云（灰黄）
  const gl = ctx.createLinearGradient(0, by - 520, 0, by);
  gl.addColorStop(0, 'rgba(120,90,60,0)');
  gl.addColorStop(0.6, `rgba(120,90,60,${0.16 + Math.sin(t * 1.6) * 0.06})`);
  gl.addColorStop(1, 'rgba(90,60,40,0.32)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 400, by - 520, 800, 520);

  // 宫门牌坊
  ctx.fillStyle = '#8A5638';
  for (const px of [-250, 250]) {
    ctx.fillRect(cx + px - 18, by - 320, 36, 320);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(cx + px - 18, by - 320, 36, 320);
  }
  ctx.fillStyle = '#4A2A1E';
  ctx.beginPath();
  ctx.moveTo(cx - 300, by - 320); ctx.quadraticCurveTo(cx, by - 400, cx + 300, by - 320);
  ctx.lineTo(cx + 260, by - 294); ctx.lineTo(cx - 260, by - 294);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 4; ctx.stroke();
  oRR(ctx, cx - 100, by - 392, 200, 50, 6, '#1A1008', '#E8C45A', 2.8);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('比 丘 国', cx, by - 366);

  // 一排鹅笼（五个，装小儿）
  for (let i = 0; i < 5; i++) {
    const cxx = cx - 260 + i * 130;
    drawCage(ctx, cxx, by - 6, t + i * 0.3, 1.25, true);
  }
  // 国丈与美后（站宫门前，左右）
  drawGuozhang(ctx, cx - 330, by - 6, t, 1.45);
  drawMeihou(ctx, cx + 330, by - 6, t, 1.4);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 300 + (i * 61) % 600, by - 30 - ph * 480, 2.8 + (i % 3), i % 2 ? '#FFE0C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'cage') {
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
    if (e.x + e.w < cam - 480 || e.x > cam + W + 480) continue;
    drawCageGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：鹅笼小儿 ---------------- */
function sceneCages(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1A14');
  g.addColorStop(0.36, '#4E3220');
  g.addColorStop(0.72, '#C08A5A');
  g.addColorStop(1, '#150E0A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 城墙
  ctx.fillStyle = '#6A4630';
  ctx.fillRect(0, 250, W, 220);
  ctx.fillStyle = '#8A5E40';
  for (let i = 0; i < 14; i++) ctx.fillRect(i * 76, 226, 46, 28);
  ctx.fillStyle = '#1B120C';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#553824';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 一排鹅笼（五个）
  for (let i = 0; i < 5; i++) drawCage(ctx, 300 + i * 130, 470, t + i * 0.4, 1.4, true);

  // 悟空（左，指笼，怒）
  ctx.save();
  ctx.translate(160, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 唐僧（右，掩面）
  ctx.save();
  ctx.translate(940, 470); ctx.scale(2.2, 2.2);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(210, 150);
  oRR(ctx, -150, -36, 300, 72, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 32); ctx.lineTo(74, 54); ctx.lineTo(26, 32);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#7A2010';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这昏君要取一千一百一十一个', 0, -13);
  ctx.fillText('小儿的心肝做药引！', 0, 13);
  ctx.restore();
  // 国王话泡
  ctx.save();
  ctx.translate(820, 160);
  oRR(ctx, -126, -32, 252, 64, 13, 'rgba(255,246,232,0.95)', '#8A5A1E', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 28); ctx.lineTo(-64, 50); ctx.lineTo(-18, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,246,232,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3010';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('国丈说：此药须用小儿心肝', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#FFE0C0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：国丈美后 ---------------- */
function sceneGuozhang(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1A14');
  g.addColorStop(0.36, '#523420');
  g.addColorStop(0.72, '#C08A5A');
  g.addColorStop(1, '#150E0A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#1B120C';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#553824';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 国丈（左，白鹿角）
  drawGuozhang(ctx, 300, 470, t, 2.2);
  // 美后（中，九尾）
  drawMeihou(ctx, 580, 470, t, 2.2);
  // 悟空变作的唐僧（右，掏心——「假心」）
  ctx.save();
  ctx.translate(860, 470); ctx.scale(2.3, 2.3);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 假心（手上一串心，红/黄/白）
  const heartCols = ['#D84A4A', '#E8C24A', '#F6F0E8', '#E04A6A', '#F0A040'];
  for (let i = 0; i < 5; i++) {
    const hx = 800 + i * 46, hy = 380 + Math.sin(t * 2 + i) * 6;
    ctx.save();
    ctx.translate(hx, hy); ctx.scale(1.5, 1.5);
    ctx.fillStyle = heartCols[i];
    ctx.beginPath();
    ctx.moveTo(0, 14);
    ctx.bezierCurveTo(-20, 0, -12, -14, 0, -6);
    ctx.bezierCurveTo(12, -14, 20, 0, 0, 14);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.restore();
  }

  // 国丈话泡
  ctx.save();
  ctx.translate(300, 150);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,252,244,0.95)', '#8A7A5A', 2.4);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,244,0.95)'; ctx.fill();
  ctx.fillStyle = '#3A2E18';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我乃白鹿仙人', 0, -12);
  ctx.fillText('这美后是我女儿——九尾狐', 0, 12);
  ctx.restore();
  // 假唐僧话泡
  ctx.save();
  ctx.translate(850, 168);
  oRR(ctx, -136, -32, 272, 64, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 28); ctx.lineTo(-64, 50); ctx.lineTo(-18, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#7A2010';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('要心？我这有七个心', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFE0C0' : '#FFFFFF');
  }
}

export const art = {
  ...ZZ,
  name: 'biqiu',
  staticTiles: true,
  drawBackground: drawBiqiuBg,
  drawEntities,
  scenes: {
    ...ZZ.scenes,
    cages: sceneCages,
    guozhang: sceneGuozhang,
  },
};
