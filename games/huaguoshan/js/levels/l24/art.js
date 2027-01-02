// ============================================================
//  levels/l24/art.js —— 27-2 · 白虎岭 · 老妇寻女（theme: baigujing，派生自 l25）
//  终点：拄杖哭寻女儿的老妇（goalKind: oldwoman）
//  两幕：老妇寻女 / 二棒打杀 · 唐僧欲念咒
// ============================================================
import { art as BJ, drawSkeletonWoman, drawSkull, drawBoneSpirit } from '../l25/art.js';
import { W, H, TAU, FONT, INK, sparkle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 终点：老妇拄杖（goalKind: oldwoman） ---------------- */
function drawOldWomanGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 300 || x + w < -300) return;
  const cx = x + w / 2, by = y + h;
  const gl = ctx.createRadialGradient(cx, by - 96, 10, cx, by - 96, 200);
  gl.addColorStop(0, `rgba(150,235,180,${0.26 + Math.sin(t * 2) * 0.07})`);
  gl.addColorStop(1, 'rgba(120,220,160,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 230, by - 320, 460, 360);
  drawSkeletonWoman(ctx, cx, by, t, 3.1, 'oldwoman');
  // 她拄的拐杖（加在画外，落地点 + 影）
  ctx.strokeStyle = '#6A5A3A'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx + 52, by); ctx.lineTo(cx + 60, by - 152); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath(); ctx.ellipse(cx + 4, by + 2, 54, 10, 0, 0, TAU); ctx.fill();
  // 妖气青烟
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.5 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(160,240,190,${0.32 * (1 - ph)})`;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(cx - 30 - i * 8, by - 120 - ph * 40);
    ctx.quadraticCurveTo(cx - 70 + ph * 20, by - 190 - ph * 60, cx - 40 + ph * 40, by - 240 - ph * 70);
    ctx.stroke();
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'oldwoman') {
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
    if (e.x + e.w < cam - 300 || e.x > cam + W + 300) continue;
    drawOldWomanGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：老妇寻女 ---------------- */
/* 名牌 / 气泡 */
function namePlate24(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(20,24,22,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble24(ctx, x, y, lines2, tailX, fs) {
  ctx.save();
  ctx.font = `700 ${fs || 13}px ${FONT}`;
  let w = 0;
  for (const l of lines2) w = Math.max(w, ctx.measureText(l).width);
  w += 26;
  const h = lines2.length * 18 + 18;
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(-w / 2 + 10, -h / 2);
  ctx.lineTo(w / 2 - 10, -h / 2);
  ctx.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + 10);
  ctx.lineTo(w / 2, h / 2 - 10);
  ctx.quadraticCurveTo(w / 2, h / 2, w / 2 - 10, h / 2);
  ctx.lineTo(-w / 2 + 10, h / 2);
  ctx.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - 10);
  ctx.lineTo(-w / 2, -h / 2 + 10);
  ctx.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + 10, -h / 2);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,251,240,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(130,90,40,0.78)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,251,240,0.94)'; ctx.fill();
  ctx.fillStyle = '#4A2A10';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 八旬老妇（白骨精二变）：佝偻 + 头巾 + 满脸皱纹 + 泪 + 竹杖 */
function drawOldWoman(ctx, x, y, t, s = 2.0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const bob = Math.sin(t * 1.8) * 0.9;
  // 影
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(0, 2, 28, 6, 0, 0, TAU); ctx.fill();
  ctx.translate(0, bob);
  // 长裙（深灰褐，补丁）
  const rg = ctx.createLinearGradient(0, -46, 0, 0);
  rg.addColorStop(0, '#7A7160'); rg.addColorStop(1, '#443F34');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-16, -44); ctx.quadraticCurveTo(-25, -20, -27, 0);
  ctx.lineTo(27, 0); ctx.quadraticCurveTo(25, -20, 16, -44);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(18,16,12,0.9)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 补丁
  ctx.fillStyle = '#A08B62';
  ctx.fillRect(-13, -26, 12, 11);
  ctx.strokeStyle = 'rgba(40,34,20,0.7)'; ctx.lineWidth = 1;
  ctx.strokeRect(-13, -26, 12, 11);
  // 围裙
  ctx.fillStyle = '#B0A48A';
  ctx.beginPath();
  ctx.moveTo(-9, -42); ctx.lineTo(9, -42); ctx.lineTo(12, -4); ctx.lineTo(-12, -4);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(40,36,24,0.6)'; ctx.lineWidth = 1; ctx.stroke();

  /* ---- 佝偻的上身 + 头（整体前倾，以腰为轴旋转 0.42） ---- */
  ctx.save();
  ctx.translate(0, -44);
  ctx.rotate(0.42);
  ctx.translate(0, 44);
  // 背（弧形隆起 —— 驼背）
  ctx.fillStyle = '#8A8069';
  ctx.beginPath();
  ctx.moveTo(-14, -44);
  ctx.quadraticCurveTo(-30, -62, -16, -80);   // 驼起的背
  ctx.quadraticCurveTo(-2, -90, 10, -78);
  ctx.quadraticCurveTo(18, -64, 14, -44);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(18,16,12,0.9)'; ctx.lineWidth = 1.5; ctx.stroke();
  // 左臂（抬起抹泪）
  ctx.strokeStyle = '#7E7562'; ctx.lineWidth = 7.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-14, -70); ctx.quadraticCurveTo(-26, -58, -22, -46); ctx.stroke();
  ctx.fillStyle = '#EBCFB2';
  ctx.beginPath(); ctx.arc(-22, -44, 4, 0, TAU); ctx.fill();
  // 头（前探、低垂）
  ctx.save();
  ctx.translate(6, -80);
  ctx.rotate(-0.2);
  // 头巾（灰蓝布）
  ctx.fillStyle = '#4E5A66';
  ctx.beginPath();
  ctx.arc(0, -1, 16, Math.PI * 0.98, Math.PI * 2.02);
  ctx.quadraticCurveTo(12, -12, 0, -10);
  ctx.quadraticCurveTo(-12, -12, -15.6, -3);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(16,22,28,0.9)'; ctx.lineWidth = 1.4; ctx.stroke();
  // 头巾结
  ctx.strokeStyle = '#3E4A56'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-13, -6); ctx.lineTo(-19, -10); ctx.stroke();
  // 脸
  ctx.fillStyle = '#E8CDAF';
  ctx.beginPath(); ctx.ellipse(0, 2, 13.5, 14, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(60,42,26,0.95)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 白鬓发
  ctx.strokeStyle = '#F2F2F2'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-13, -3); ctx.quadraticCurveTo(-16.4, 4, -13, 10);
  ctx.moveTo(13, -3); ctx.quadraticCurveTo(16.4, 4, 13, 10);
  ctx.stroke();
  // 额纹（三道）
  ctx.strokeStyle = 'rgba(126,92,58,0.85)'; ctx.lineWidth = 1.3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-7.4, -7.4 + i * 3.2); ctx.quadraticCurveTo(0, -9.4 + i * 3.2, 7.4, -7.4 + i * 3.2);
    ctx.stroke();
  }
  // 眉（下垂愁眉）
  ctx.strokeStyle = '#6A6A6A'; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-9.4, -3.6); ctx.quadraticCurveTo(-6.4, -1.2, -2.6, -2.4);
  ctx.moveTo(9.4, -3.6); ctx.quadraticCurveTo(6.4, -1.2, 2.6, -2.4);
  ctx.stroke();
  // 眼（眯）
  ctx.strokeStyle = '#3A2A1E'; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-8.4, 0.6); ctx.quadraticCurveTo(-5.4, -2.6, -2.4, 0.2);
  ctx.moveTo(8.4, 0.6); ctx.quadraticCurveTo(5.4, -2.6, 2.4, 0.2);
  ctx.stroke();
  // 泪（两行，明显蓝白珠）
  for (let i = 0; i < 2; i++) {
    const ph = (t * 0.8 + i * 0.5) % 1;
    ctx.fillStyle = `rgba(176,224,255,${0.95 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(-5.4 + i * 10.8, 3.4 + ph * 13, 2.8, 4.6, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(90,150,200,0.6)'; ctx.lineWidth = 0.9; ctx.stroke();
  }
  // 眼袋 + 鱼尾纹 + 法令纹
  ctx.strokeStyle = 'rgba(126,92,58,0.85)'; ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-8.8, 4.6); ctx.quadraticCurveTo(-5.4, 6.8, -2.4, 4.6);
  ctx.moveTo(8.8, 4.6); ctx.quadraticCurveTo(5.4, 6.8, 2.4, 4.6);
  ctx.moveTo(-5.6, 6.8); ctx.quadraticCurveTo(-8, 9.6, -6.2, 12);
  ctx.moveTo(5.6, 6.8); ctx.quadraticCurveTo(8, 9.6, 6.2, 12);
  ctx.moveTo(-11.6, 0.6); ctx.lineTo(-14, 1.6);
  ctx.moveTo(-11.6, 2.6); ctx.lineTo(-14, 4);
  ctx.moveTo(11.6, 0.6); ctx.lineTo(14, 1.6);
  ctx.moveTo(11.6, 2.6); ctx.lineTo(14, 4);
  ctx.stroke();
  // 嘴（哭：张口下弯）
  ctx.fillStyle = '#7A2A22';
  ctx.beginPath(); ctx.ellipse(0, 10.4, 4.8, 3.4, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(40,20,16,0.9)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
  ctx.restore();

  /* ---- 前景：竹杖（画在身前，手覆其上）+ 右前臂 ---- */
  ctx.save();
  // 竹杖：自握点斜撑到地面
  ctx.save();
  ctx.translate(34, 0);
  ctx.rotate(0.1);
  ctx.strokeStyle = '#C4AC58'; ctx.lineWidth = 5.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-2, -88); ctx.stroke();
  ctx.strokeStyle = 'rgba(60,52,20,0.85)'; ctx.lineWidth = 1.4;
  for (let i = 1; i < 7; i++) {
    ctx.beginPath(); ctx.moveTo(-3.6, -i * 13); ctx.lineTo(3.2, -i * 13 - 2); ctx.stroke();
  }
  ctx.strokeStyle = '#C4AC58'; ctx.lineWidth = 5.2;
  ctx.beginPath(); ctx.moveTo(-2, -88); ctx.quadraticCurveTo(4, -98, 12, -94); ctx.stroke();
  ctx.restore();
  // 右前臂（从肩到握点）
  ctx.strokeStyle = '#7E7562'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(12, -62); ctx.quadraticCurveTo(26, -56, 32, -48); ctx.stroke();
  ctx.strokeStyle = 'rgba(18,16,12,0.6)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(12, -66); ctx.quadraticCurveTo(27, -60, 33, -52); ctx.stroke();
  // 手掌 + 手指（包住杖身）
  ctx.fillStyle = '#EBCFB2';
  ctx.beginPath(); ctx.ellipse(33, -47, 7, 5.4, 0.3, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(70,50,28,0.9)'; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.strokeStyle = 'rgba(70,50,28,0.75)'; ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(28, -49); ctx.quadraticCurveTo(33, -45, 38, -48);
  ctx.moveTo(28.5, -45.4); ctx.quadraticCurveTo(33.6, -41.6, 38.4, -44.4);
  ctx.stroke();
  ctx.restore();
  ctx.restore();
}

function sceneOldWoman(ctx, t, prog) {
  /* ---- 白虎岭 · 山道（黄昏阴冷） ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1B232C');
  g.addColorStop(0.32, '#4A5660');
  g.addColorStop(0.66, '#8E9A94');
  g.addColorStop(1, '#1C2220');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远峰
  ctx.fillStyle = 'rgba(46,56,64,0.8)';
  ctx.beginPath();
  ctx.moveTo(-30, 420);
  ctx.lineTo(130, 250); ctx.lineTo(240, 352);
  ctx.lineTo(390, 228); ctx.lineTo(510, 356);
  ctx.lineTo(660, 240); ctx.lineTo(790, 352);
  ctx.lineTo(900, 236); ctx.lineTo(1054, 400);
  ctx.lineTo(1054, 440); ctx.lineTo(-30, 440);
  ctx.closePath(); ctx.fill();
  // 冷雾
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.05 + i * 0.33) % 1;
    ctx.fillStyle = `rgba(200,214,218,${0.12 - i * 0.02})`;
    ctx.beginPath();
    ctx.ellipse(170 + ph * 820, 330 + (i % 2) * 22, 150, 20, 0, 0, TAU);
    ctx.fill();
  }
  // 枯树（左上，山路旁）
  ctx.save();
  ctx.strokeStyle = '#4A443A'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(96, 424); ctx.quadraticCurveTo(84, 320, 104, 260); ctx.stroke();
  ctx.strokeStyle = 'rgba(150,140,120,0.35)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(90, 420); ctx.quadraticCurveTo(80, 320, 100, 262); ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(100, 300); ctx.quadraticCurveTo(60, 272, 44, 236);
  ctx.moveTo(102, 284); ctx.quadraticCurveTo(146, 258, 164, 226);
  ctx.moveTo(104, 262); ctx.quadraticCurveTo(88, 232, 96, 208);
  ctx.stroke();
  ctx.restore();

  /* ---- 地面 ---- */
  ctx.fillStyle = '#222A26';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#333F38';
  ctx.fillRect(0, 424, W, 5);
  // 山路（浅灰石径，自左下通向老妇）
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-20, 424);
  ctx.quadraticCurveTo(180, 410, 360, 400);
  ctx.quadraticCurveTo(520, 392, 700, 398);
  ctx.lineTo(700, 424); ctx.quadraticCurveTo(340, 424, -20, 424);
  ctx.closePath();
  ctx.fillStyle = 'rgba(168,178,170,0.55)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(210,220,212,0.4)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  // 石阶横纹
  ctx.strokeStyle = 'rgba(210,220,212,0.5)'; ctx.lineWidth = 2;
  for (let i = 0; i < 12; i++) {
    const px = 20 + i * 56;
    const py = 406 + Math.sin(i * 0.7) * 8;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 34, py - 4); ctx.stroke();
  }
  // 脚印
  ctx.fillStyle = 'rgba(20,24,20,0.4)';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.ellipse(300 + i * 30, 410 - i * 2 + (i % 2) * 3, 6, 3, 0.2, 0, TAU);
    ctx.fill();
  }
  // 枯草
  ctx.strokeStyle = 'rgba(110,122,102,0.65)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 18; i++) {
    const gx = 20 + i * 58 + (i % 3) * 10;
    ctx.beginPath();
    ctx.moveTo(gx, 426);
    ctx.quadraticCurveTo(gx + 3, 416, gx + (i % 2 ? 8 : -6), 408 + (i % 3) * 3);
    ctx.stroke();
  }
  // 上一回打翻的竹篮残片（路旁小细节）
  ctx.save();
  ctx.translate(150, 410);
  // 破竹篮（半埋，编织纹 + 断提梁）
  ctx.save();
  ctx.rotate(-0.5);
  ctx.scale(1.35, 1.35);
  const bkg = ctx.createLinearGradient(0, -18, 0, 6);
  bkg.addColorStop(0, '#C8A468'); bkg.addColorStop(1, '#8A6E40');
  ctx.fillStyle = bkg;
  ctx.beginPath();
  ctx.moveTo(-20, -16); ctx.lineTo(20, -16); ctx.lineTo(15, 6); ctx.lineTo(-15, 6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(44,30,12,0.9)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.strokeStyle = 'rgba(70,50,24,0.7)'; ctx.lineWidth = 1.1;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(-18 + i, -11 + i * 6); ctx.lineTo(18 - i, -11 + i * 6); ctx.stroke();
  }
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(-13 + i * 9, -16); ctx.lineTo(-11 + i * 9, 6); ctx.stroke();
  }
  // 断提梁
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, -16, 18, Math.PI * 1.02, Math.PI * 1.42); ctx.stroke();
  ctx.restore();
  // 撒出的米粒
  ctx.fillStyle = '#F6EBC4';
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.ellipse(20 + (i % 4) * 8, -2 + (i % 3) * 4, 2.6, 1.5, i, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
  namePlate24(ctx, 152, 356, '打翻的竹篮', 'SPILLED BASKET', 12);

  /* ---- 妖气（老妇脚下青绿，淡） ---- */
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.42 + i * 0.22) % 1;
    ctx.strokeStyle = `rgba(140,235,170,${0.26 * (1 - ph)})`;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(398 + i * 9, 420 - ph * 66);
    ctx.quadraticCurveTo(370 - ph * 26, 386 - ph * 84, 366 - ph * 46, 340 - ph * 92);
    ctx.stroke();
  }
  // 身后白骨虚影（伏笔）
  ctx.save();
  ctx.globalAlpha = 0.2 + Math.sin(t * 1.6) * 0.05;
  drawBoneSpirit(ctx, 432, 424, t, 1.3, 1);
  ctx.restore();

  /* ---- 老妇（中，拄竹杖哭上山） ---- */
  drawOldWoman(ctx, 430, 424, t, 2.0);
  namePlate24(ctx, 430, 206, '老妇 · 白骨精二变', 'OLD WOMAN (2ND GUISE)', 12);
  bubble24(ctx, 566, 234, getLang() === 'zh'
    ? ['我的女儿啊——', '你说去送斋，', '怎么不见回来？']
    : ['O my daughter —', 'you went to offer rice,', 'why have you not come home?'], 448);

  /* ---- 悟空（左，火眼金睛看破） ---- */
  ctx.save();
  ctx.translate(232, 424);
  ctx.scale(1.95, 1.95);
  const pm = pose({ animT: t, onGround: true, attackT: 0.4, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  for (const [ex, ey] of [[250, 348], [268, 348]]) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const eg = ctx.createRadialGradient(ex, ey, 1, ex, ey, 12);
    eg.addColorStop(0, 'rgba(255,252,214,0.95)');
    eg.addColorStop(0.45, 'rgba(255,220,110,0.75)');
    eg.addColorStop(1, 'rgba(255,190,60,0)');
    ctx.fillStyle = eg;
    ctx.beginPath(); ctx.arc(ex, ey, 12, 0, TAU); ctx.fill();
    ctx.restore();
  }
  namePlate24(ctx, 232, 302, '孙悟空', 'SUN WUKONG', 13);
  bubble24(ctx, 176, 218, getLang() === 'zh'
    ? ['师父，这也是那妖精', '变的！莫要信她！']
    : ['Master, this too is the', 'demon in disguise!'], 224);

  /* ---- 唐僧（右，满心愧悔） ---- */
  ctx.save();
  ctx.translate(660, 424);
  ctx.scale(1.85, 1.85);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate24(ctx, 660, 302, '唐僧', 'TANG MONK', 13);

  /* ---- 沙僧 ---- */
  ctx.save();
  ctx.translate(748, 424);
  ctx.scale(1.72, 1.72);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' }; ps.blink = 0;
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  namePlate24(ctx, 748, 308, '沙僧', 'SHA MONK', 13);

  /* ---- 八戒（最右，埋怨） ---- */
  ctx.save();
  ctx.translate(858, 424);
  ctx.scale(1.75, 1.75);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' }; pb.noSword = true; pb.blink = 0;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate24(ctx, 858, 308, '猪八戒', 'BAJIE', 13);
  bubble24(ctx, 916, 232, getLang() === 'zh'
    ? ['师父你看，', '师兄又打杀了', '人家的娘！']
    : ['Master! Our brother has', 'killed the poor woman\'s', 'mother too!'], 862);

  /* ---- 浮尘 ---- */
  for (let i = 0; i < 14; i++) {
    const px = ((i * 163 + t * (32 + (i % 4) * 12)) % (W + 60)) - 30;
    const py = 190 + ((i * 83 + t * 16) % 200);
    ctx.fillStyle = `rgba(236,240,228,${0.12 + (i % 3) * 0.05})`;
    ctx.beginPath(); ctx.arc(px, py, 1.8 + (i % 3), 0, TAU); ctx.fill();
  }
}

/* ---------------- 结局幕：二棒打杀 · 唐僧欲念咒 ---------------- */
function sceneStrike2(ctx, t, prog) {
  /* ---- 白虎岭（黄昏阴霾） ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#161E24');
  g.addColorStop(0.34, '#3A464E');
  g.addColorStop(0.68, '#8A9690');
  g.addColorStop(1, '#181E1A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(46,56,62,0.8)';
  ctx.beginPath();
  ctx.moveTo(-30, 420);
  ctx.lineTo(120, 240); ctx.lineTo(230, 350);
  ctx.lineTo(360, 216); ctx.lineTo(470, 358);
  ctx.lineTo(620, 232); ctx.lineTo(740, 356);
  ctx.lineTo(860, 226); ctx.lineTo(1054, 400);
  ctx.lineTo(1054, 440); ctx.lineTo(-30, 440);
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.05 + i * 0.33) % 1;
    ctx.fillStyle = `rgba(200,214,218,${0.12 - i * 0.02})`;
    ctx.beginPath();
    ctx.ellipse(160 + ph * 820, 336 + (i % 2) * 24, 150, 20, 0, 0, TAU);
    ctx.fill();
  }

  /* ---- 地面 ---- */
  ctx.fillStyle = '#1E2622';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#2E3832';
  ctx.fillRect(0, 424, W, 5);
  ctx.strokeStyle = 'rgba(110,122,102,0.6)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 16; i++) {
    const gx = 16 + i * 64 + (i % 3) * 10;
    ctx.beginPath();
    ctx.moveTo(gx, 426);
    ctx.quadraticCurveTo(gx + 3, 416, gx + (i % 2 ? 8 : -6), 408 + (i % 3) * 3);
    ctx.stroke();
  }

  /* ---- 左：老妇倒地 → 原是白骨一堆 + 破衣 + 青烟魂 ---- */
  // 破衣（老妇的灰褐袍子：摊开在骨堆左侧，带衣袖与补丁）
  ctx.save();
  ctx.translate(100, 398);
  ctx.rotate(-0.12);
  ctx.scale(1.25, 1.25);
  const robe = ctx.createLinearGradient(0, -18, 0, 10);
  robe.addColorStop(0, '#E4D8B4'); robe.addColorStop(1, '#A89A78');
  ctx.fillStyle = robe;
  ctx.beginPath();
  ctx.moveTo(-44, -8); ctx.quadraticCurveTo(0, -22, 46, -6);
  ctx.quadraticCurveTo(28, 12, -30, 10);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(24,20,14,0.95)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#D2C4A2';
  ctx.beginPath();
  ctx.moveTo(34, -12); ctx.lineTo(66, -20); ctx.lineTo(72, -4); ctx.lineTo(40, 4);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(24,20,14,0.95)'; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.fillStyle = '#7A6A48';
  ctx.fillRect(-22, -8, 18, 13);
  ctx.strokeStyle = 'rgba(30,24,12,0.9)'; ctx.lineWidth = 1.3;
  ctx.strokeRect(-22, -8, 18, 13);
  // 腰带
  ctx.fillStyle = '#C8623A';
  ctx.fillRect(-30, -6, 62, 5);
  ctx.strokeStyle = 'rgba(60,26,12,0.8)'; ctx.lineWidth = 1.1; ctx.strokeRect(-30, -6, 62, 5);
  ctx.strokeStyle = 'rgba(70,60,40,0.7)'; ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-34, -2); ctx.quadraticCurveTo(0, -10, 36, -2);
  ctx.moveTo(-28, 4); ctx.quadraticCurveTo(4, -2, 38, 4);
  ctx.stroke();
  ctx.restore();
  // 白骨（倒地）
  ctx.save();
  ctx.translate(158, 418);
  ctx.rotate(-1.3);
  drawBoneSpirit(ctx, 0, 0, t, 2.0, 1);
  ctx.restore();
  // 青烟魂（妖气被赶出）
  for (let i = 0; i < 6; i++) {
    const ph = (t * 0.45 + i * 0.167) % 1;
    ctx.strokeStyle = `rgba(160,240,190,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 12 - ph * 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(160, 404 - ph * 150);
    ctx.quadraticCurveTo(190 - ph * 20, 350 - ph * 170, 150 - ph * 40, 300 - ph * 180);
    ctx.stroke();
  }
  namePlate24(ctx, 158, 300, '老妇 · 原是白骨一堆（破衣犹在）', 'ONLY BONES IN TRUTH', 12);

  /* ---- 悟空：紧箍咒疼得翻身打滚 ---- */
  // 翻滚尘
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.8 + i * 0.25) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.5;
    ctx.fillStyle = '#C8D0C4';
    ctx.beginPath();
    ctx.arc(330 + i * 26, 420 - ph * 26, 10 + ph * 16, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  ctx.save();
  ctx.translate(400, 424 + Math.abs(Math.sin(t * 4)) * 4);
  ctx.scale(1.95, 1.72);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  // 紧箍（套在悟空头上）
  ctx.save();
  ctx.translate(0, -53);
  ctx.strokeStyle = `rgba(255,214,96,${0.85 + Math.sin(t * 6) * 0.15})`;
  ctx.lineWidth = 3.6;
  ctx.beginPath(); ctx.ellipse(0, 0, 15.5, 5.2, 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = '#A8741A'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(0, 1.8, 15.5, 5.2, 0, 0, Math.PI); ctx.stroke();
  ctx.fillStyle = '#F0D8A8';
  ctx.beginPath();
  ctx.arc(-13, 4, 4.6, 0, TAU); ctx.arc(13, 4, 4.6, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(60,40,20,0.85)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
  ctx.restore();
  // 打滚：地面尘 + 绕身旋转弧线
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.9 + i * 0.2) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.55;
    ctx.fillStyle = '#C8D0C4';
    ctx.beginPath();
    ctx.arc(336 + i * 30, 420 - ph * 22, 10 + ph * 14, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  for (let i = 0; i < 2; i++) {
    const ph = (t * 1.1 + i * 0.5) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.75;
    ctx.strokeStyle = '#FFE9A0'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(400, 372, 52 + ph * 22, 2.2 + ph * 2, 3.6 + ph * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(400, 372, 52 + ph * 22, 5.3 + ph * 2, 6.7 + ph * 2);
    ctx.stroke();
    ctx.restore();
  }
  // 疼痛星（在头上方闪烁）
  ctx.save();
  ctx.translate(400, 316 + Math.abs(Math.sin(t * 4)) * 4);
  for (let i = 0; i < 4; i++) {
    const ph = (t * 1.6 + i * 0.25) % 1;
    ctx.globalAlpha = 1 - ph;
    sparkle(ctx, Math.cos(i * 1.57) * (14 + ph * 16), Math.sin(i * 1.57) * (10 + ph * 12), 4, '#FFE9A0');
  }
  ctx.restore();
  namePlate24(ctx, 396, 274, '孙悟空 · 紧箍疼得打滚', 'WUKONG IN THE HEADBAND', 12);

  /* ---- 唐僧：合掌念紧箍咒（口出咒文波纹） ---- */
  ctx.save();
  ctx.translate(596, 424);
  ctx.scale(1.85, 1.85);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate24(ctx, 596, 302, '唐僧', 'TANG MONK', 13);
  // 咒文波纹（自唐僧口向悟空）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.7 + i * 0.33) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.75;
    ctx.strokeStyle = '#FFD87A'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(566, 340, 18 + ph * 80, Math.PI * 0.72, Math.PI * 1.28);
    ctx.stroke();
    ctx.restore();
  }
  // 「念紧箍咒」牌
  ctx.save();
  ctx.translate(596, 340);
  oRR(ctx, -54, -14, 108, 28, 5, 'rgba(120,28,24,0.92)', '#FFD87A', 1.8);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '念紧箍咒' : 'HEADBAND SPELL', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  bubble24(ctx, 620, 240, getLang() === 'zh'
    ? ['这泼猴连伤二命，', '我且念起紧箍咒来！']
    : ['Two lives lost by this ape —', 'I shall recite the headband spell!'], 586);

  /* ---- 沙僧 ---- */
  ctx.save();
  ctx.translate(714, 424);
  ctx.scale(1.70, 1.70);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' }; ps.blink = 0;
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  namePlate24(ctx, 714, 308, '沙僧', 'SHA MONK', 13);

  /* ---- 八戒：装哭 ---- */
  ctx.save();
  ctx.translate(842, 424);
  ctx.scale(1.74, 1.74);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' }; pb.noSword = true; pb.blink = 0;
  drawHeroBody(ctx, pb, t);
  // 假哭：抬臂用白手帕抹眼 + 粗泪柱（都画在八戒自己的局部坐标里，紧贴身上）
  ctx.save();
  ctx.translate(-8, -62);
  ctx.rotate(-0.5 + Math.sin(t * 2.4) * 0.08);
  ctx.strokeStyle = '#4E5A6E'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(4, 8); ctx.lineTo(-8, -4); ctx.stroke();
  ctx.fillStyle = '#EBCFB2';
  ctx.beginPath(); ctx.arc(-10, -6, 4.6, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.beginPath();
  ctx.moveTo(-16, -14); ctx.lineTo(0, -17); ctx.lineTo(2, -2); ctx.lineTo(-15, 1);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(110,124,146,0.9)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.strokeStyle = 'rgba(150,190,220,0.9)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-11, -10); ctx.lineTo(-2, -12); ctx.moveTo(-10, -5); ctx.lineTo(-1, -7); ctx.stroke();
  ctx.restore();
  for (let i = 0; i < 2; i++) {
    const ph = (t * 1.4 + i * 0.5) % 1;
    ctx.fillStyle = `rgba(176,228,255,${0.95 * (1 - ph * 0.45)})`;
    ctx.beginPath();
    ctx.ellipse(-4 + i * 8, -70 + ph * 30, 2.8, 8, 0.2, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(80,150,200,0.8)'; ctx.lineWidth = 0.9; ctx.stroke();
  }
  // 干嚎：大张的嘴 + 抖动
  ctx.save();
  ctx.translate(0, -66);
  ctx.rotate(Math.sin(t * 9) * 0.05);
  ctx.fillStyle = '#5A1E1A';
  ctx.beginPath(); ctx.ellipse(0, 16, 4.4, 6.4, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,240,220,0.9)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.restore();
  // 偷偷得意（嘴角 + 「嘿」）
  ctx.strokeStyle = '#FFE9A0'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(8, -52); ctx.quadraticCurveTo(13, -56, 17, -52); ctx.stroke();
  ctx.fillStyle = '#FFE9A0';
  ctx.font = `700 8px ${FONT}`;
  ctx.fillText('嘿', 17, -58);
  ctx.restore();
  namePlate24(ctx, 842, 300, '猪八戒', 'BAJIE', 13);
  namePlate24(ctx, 884, 372, '干嚎假哭', 'FAKE WEEPING', 11);
  bubble24(ctx, 906, 236, getLang() === 'zh'
    ? ['师兄连伤两命，', '可怎么了得！']
    : ['Two lives in a row —', 'what are we to do!'], 856);

  /* ---- 顶部：本幕标题牌 ---- */
  ctx.save();
  ctx.translate(520, 200);
  oRR(ctx, -110, -16, 220, 32, 6, 'rgba(16,14,12,0.86)', '#E8C45A', 2);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '二棒打杀 · 老妇化白骨' : 'SECOND STROKE — BONES AGAIN', 0, 1);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 浮尘 ---- */
  for (let i = 0; i < 14; i++) {
    const px = ((i * 163 + t * (30 + (i % 4) * 12)) % (W + 60)) - 30;
    const py = 190 + ((i * 83 + t * 16) % 200);
    ctx.fillStyle = `rgba(236,240,228,${0.12 + (i % 3) * 0.05})`;
    ctx.beginPath(); ctx.arc(px, py, 1.8 + (i % 3), 0, TAU); ctx.fill();
  }
}

export const art = {
  ...BJ,
  name: 'baigujing',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...BJ.scenes,
    oldwoman: sceneOldWoman,
    strike2: sceneStrike2,
  },
};
