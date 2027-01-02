// ============================================================
//  levels/l59/art.js —— 52-1 · 老君收青牛（theme: qingniu，基于 l58 jingang 派生）
//  第52回：如来暗示主人公，太上老君下界收了青牛，悟空复得金箍棒
//  终点「青牛归栏」（goalKind: ox）
//  两幕：如来暗示 / 老君收牛
// ============================================================
import { art as JG, drawBracelet } from '../l58/art.js';
import { drawLaojun } from '../l37/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { getLang } from '../../i18n.js';

/* ---------------- 青牛（原形） ---------------- */
export function drawQingniu(ctx, x, y, t, s = 1.9) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.4) * 2); ctx.scale(s, s);
  // 身（青黑）
  const g = ctx.createLinearGradient(0, -70, 0, 0);
  g.addColorStop(0, '#5A7A86'); g.addColorStop(1, '#24404C');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(0, -34, 76, 40, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.8; ctx.stroke();
  // 四腿
  for (const lx of [-48, -20, 22, 50]) {
    ctx.fillStyle = '#2E4A56';
    ctx.fillRect(lx - 8, -6, 16, 42);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(lx - 8, -6, 16, 42);
  }
  // 头
  ctx.fillStyle = '#4E6E7A';
  ctx.beginPath(); ctx.ellipse(-78, -52, 34, 26, 0.1, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.8; ctx.stroke();
  // 鼻口
  ctx.fillStyle = '#C8D8D0';
  ctx.beginPath(); ctx.ellipse(-104, -44, 16, 11, 0.2, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#3A4A48'; ctx.lineWidth = 2; ctx.stroke();
  // 眼
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.arc(-88, -60, 5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#17242A';
  ctx.beginPath(); ctx.arc(-89, -60, 2.2, 0, TAU); ctx.fill();
  // 双角（弯）
  ctx.strokeStyle = '#E8DCC0'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(-66, -72);
    ctx.quadraticCurveTo(-56 + sd * 12, -98, -40 + sd * 18, -92);
    ctx.stroke();
  }
  // 鼻上穿着的金刚琢
  drawBracelet(ctx, -104, -50, t, 0.42);
  // 尾
  ctx.strokeStyle = '#2E4A56'; ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(76, -40); ctx.quadraticCurveTo(104, -30, 98, -6);
  ctx.stroke();
  ctx.restore();
}

/* ---------------- 终点：青牛归栏（goalKind: ox） ---------------- */
function drawOxGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 440 || x + w < -440) return;
  const cx = x + w / 2, by = y + h;

  // 仙光（老君祥云）
  const gl = ctx.createRadialGradient(cx, by - 240, 40, cx, by - 240, 430);
  gl.addColorStop(0, `rgba(255,250,220,${0.3 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,240,180,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 680, 920, 720);

  // 祥云（老君脚下）
  ctx.fillStyle = 'rgba(244,250,255,0.94)';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.ellipse(cx - 220 + i * 110, by - 44 + Math.sin(t * 0.9 + i) * 6, 62, 26, 0, 0, TAU);
    ctx.fill();
  }
  // 老君（中，手牵牛鼻绳）
  ctx.save();
  ctx.translate(cx - 20, by - 62);
  drawLaojun(ctx, 0, 0, t, 2.4);
  ctx.restore();
  // 青牛（右）
  drawQingniu(ctx, cx + 210, by - 10, t, 1.7);
  // 牛鼻绳（连到老君手里，穿在琢上）
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx + 20, by - 130);
  ctx.quadraticCurveTo(cx + 100, by - 90 + Math.sin(t * 1.6) * 8, cx + 140, by - 96);
  ctx.stroke();
  // 被夺回的金箍棒（斜立于悟空旁）
  ctx.save();
  ctx.translate(cx - 210, by - 40);
  ctx.rotate(-0.24);
  ctx.strokeStyle = '#B83A2A'; ctx.lineWidth = 15; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -210); ctx.stroke();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 17;
  ctx.beginPath(); ctx.moveTo(0, -210); ctx.lineTo(0, -170); ctx.stroke();
  ctx.restore();

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.4 + i * 0.042) % 1;
    sparkle(ctx, cx - 250 + (i * 61) % 500, by - 30 - ph * 500, 2.8 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'ox') {
    JG.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  JG.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 440 || e.x > cam + W + 440) continue;
    drawOxGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：如来暗示 ---------------- */
/* 名牌 / 气泡 / 题板 */
function namePlate59(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(12,12,16,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble59(ctx, x, y, lines2, tailX, fs, col, stroke) {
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
  ctx.fillStyle = col || 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.strokeStyle = stroke || 'rgba(150,120,60,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = col || 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2418';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function caption59(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(12,10,14,0.86)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 如来佛祖（螺髻 + 肉髻 + 白毫 + 金身袈裟 + 莲座 + 背光） */
function drawRulai59(ctx, x, y, t, s = 1.4) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.1) * 3);
  ctx.scale(s, s);
  // 千叶背光（两重圆光 + 放射）
  const bg = ctx.createRadialGradient(0, -96, 10, 0, -96, 108);
  bg.addColorStop(0, `rgba(255,246,190,${0.5 + Math.sin(t * 2) * 0.1})`);
  bg.addColorStop(1, 'rgba(255,224,140,0)');
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.arc(0, -96, 108, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,232,150,0.7)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, -96, 82, 0, TAU); ctx.stroke();
  ctx.lineWidth = 2;
  for (let i = 0; i < 16; i++) {
    const a = t * 0.25 + i * (TAU / 16);
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 86, -96 + Math.sin(a) * 86);
    ctx.lineTo(Math.cos(a) * 100, -96 + Math.sin(a) * 100);
    ctx.stroke();
  }
  // 莲座
  for (let i = -3; i <= 3; i++) {
    ctx.fillStyle = i % 2 ? '#F6EEDC' : '#FCF7EA';
    ctx.beginPath();
    ctx.ellipse(i * 22, -4, 22, 11, i * 0.14, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#C8A46A'; ctx.lineWidth = 1.8; ctx.stroke();
  }
  // 身（金红袈裟）
  const rg = ctx.createLinearGradient(0, -84, 0, -6);
  rg.addColorStop(0, '#F2C24A'); rg.addColorStop(0.6, '#D8862E'); rg.addColorStop(1, '#9E4E1E');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-30, -8); ctx.quadraticCurveTo(-38, -54, -18, -80);
  ctx.lineTo(18, -80); ctx.quadraticCurveTo(38, -54, 30, -8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 袈裟田相纹（方格 3×2）
  ctx.strokeStyle = 'rgba(255,246,210,0.65)'; ctx.lineWidth = 2;
  for (let r = 0; r < 2; r++) {
    ctx.beginPath();
    ctx.moveTo(-26 + r * 4, -58 + r * 24); ctx.quadraticCurveTo(0, -52 + r * 24, 26 - r * 4, -58 + r * 24);
    ctx.stroke();
  }
  for (const vx of [-14, 0, 14]) {
    ctx.beginPath(); ctx.moveTo(vx, -76); ctx.lineTo(vx * 1.1, -12); ctx.stroke();
  }
  // 手（结印，右手举起）
  ctx.fillStyle = '#F2C79A';
  ctx.beginPath(); ctx.arc(-34, -46, 8, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.strokeStyle = '#D8862E'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-22, -60); ctx.quadraticCurveTo(-34, -54, -34, -46); ctx.stroke();
  // 头（金色佛面）
  sph(ctx, 0, -104, 22, 23, '#F6D8A8', '#EFC98E', '#D8A868', INK, 2.2);
  // 螺髻（头顶 12 粒）+ 肉髻
  ctx.fillStyle = '#3A3242';
  for (let i = 0; i < 12; i++) {
    const a = -Math.PI + i * (Math.PI / 11);
    ctx.beginPath();
    ctx.arc(Math.cos(a) * 21, -104 + Math.sin(a) * 21, 4.4, 0, TAU);
    ctx.fill();
  }
  ctx.beginPath(); ctx.arc(0, -128, 8, 0, TAU); ctx.fill();
  ctx.fillStyle = '#3A3242';
  ctx.fillRect(-22, -104, 44, 4);
  // 白毫（眉间光点）
  ctx.fillStyle = '#FFFDF0';
  ctx.beginPath(); ctx.arc(0, -110, 3.4, 0, TAU); ctx.fill();
  const hg = ctx.createRadialGradient(0, -110, 2, 0, -110, 22);
  hg.addColorStop(0, 'rgba(255,255,220,0.85)');
  hg.addColorStop(1, 'rgba(255,250,200,0)');
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.arc(0, -110, 22, 0, TAU); ctx.fill();
  // 眼（垂目）+ 微笑
  ctx.strokeStyle = '#5A4030'; ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-12, -104); ctx.quadraticCurveTo(-7, -100, -2, -104);
  ctx.moveTo(12, -104); ctx.quadraticCurveTo(7, -100, 2, -104);
  ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-7, -94); ctx.quadraticCurveTo(0, -89, 7, -94); ctx.stroke();
  // 长耳垂
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#F2C79A';
    ctx.beginPath(); ctx.ellipse(sd * 23, -96, 5, 12, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  }
  ctx.restore();
}

/* 罗汉（光头 + 僧袍 + 捧金丹砂盘） */
function drawLuohan59(ctx, x, y, t, s = 1, kind = 0) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.4 + kind) * 2);
  ctx.scale(s, s);
  const robe = kind ? '#8A5E3A' : '#C8742E';
  const rg = ctx.createLinearGradient(0, -46, 0, 0);
  rg.addColorStop(0, robe); rg.addColorStop(1, '#5E3A1E');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-19, -32, -9, -46);
  ctx.lineTo(9, -46); ctx.quadraticCurveTo(19, -32, 15, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  // 袈裟斜披
  ctx.fillStyle = 'rgba(232,196,90,0.75)';
  ctx.beginPath();
  ctx.moveTo(-15, -34); ctx.quadraticCurveTo(0, -18, 15, -28);
  ctx.lineTo(15, -22); ctx.quadraticCurveTo(0, -12, -15, -28);
  ctx.closePath(); ctx.fill();
  // 光头
  sph(ctx, 0, -58, 12, 12.6, '#E8C79A', '#D8B488', '#B89068', INK, 1.6);
  // 眉 + 眼 + 嘴
  ctx.strokeStyle = '#4A3826'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-8, -61); ctx.lineTo(-2, -60);
  ctx.moveTo(8, -61); ctx.lineTo(2, -60);
  ctx.stroke();
  ctx.fillStyle = '#2A2018';
  ctx.beginPath(); ctx.arc(-5, -57, 2, 0, TAU); ctx.arc(5, -57, 2, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#7A5A3E'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(-5, -52); ctx.quadraticCurveTo(0, -49, 5, -52); ctx.stroke();
  // 捧着的金丹砂盘
  ctx.fillStyle = '#C8A03A';
  ctx.beginPath();
  ctx.moveTo(-26, -30); ctx.quadraticCurveTo(-24, -18, 0, -16);
  ctx.quadraticCurveTo(24, -18, 26, -30); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#6A4E14'; ctx.lineWidth = 2; ctx.stroke();
  // 砂（金色堆）
  ctx.fillStyle = '#F2D45C';
  ctx.beginPath(); ctx.ellipse(0, -30, 22, 7, 0, 0, TAU); ctx.fill();
  for (let i = 0; i < 10; i++) {
    const a = t * 1.6 + i * 0.63;
    ctx.fillStyle = `rgba(255,236,140,${0.85 - (i % 3) * 0.2})`;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * 20, -32 + Math.sin(a) * 6 - (i % 4) * 5, 2.4, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 序幕：如来暗示 ---------------- */
function sceneHint(ctx, t, prog) {
  const FLOOR = 424;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A2038');
  g.addColorStop(0.36, '#5A3E5E');
  g.addColorStop(0.72, '#C89A6A');
  g.addColorStop(1, '#160F10');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 雷音寺大殿（远处剪影 + 金光）
  ctx.fillStyle = 'rgba(60,40,44,0.85)';
  ctx.beginPath();
  ctx.moveTo(60, 300); ctx.lineTo(120, 262); ctx.lineTo(900, 262); ctx.lineTo(966, 300);
  ctx.lineTo(966, FLOOR); ctx.lineTo(60, FLOOR); ctx.closePath(); ctx.fill();
  // 大殿重檐
  ctx.fillStyle = 'rgba(46,30,34,0.9)';
  ctx.beginPath();
  ctx.moveTo(96, 268); ctx.quadraticCurveTo(512, 216, 928, 268);
  ctx.lineTo(900, 268); ctx.quadraticCurveTo(512, 226, 124, 268); ctx.closePath(); ctx.fill();
  // 殿柱 4
  ctx.fillStyle = 'rgba(140,70,50,0.7)';
  for (let i = 0; i < 4; i++) ctx.fillRect(160 + i * 226, 300, 18, FLOOR - 300);
  // 曼陀罗花雨
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.24 + i * 0.056) % 1;
    const fx = 40 + (i * 137) % (W - 80);
    const fy = 180 + ph * 240;
    ctx.fillStyle = i % 3 ? 'rgba(255,236,170,0.8)' : 'rgba(255,196,206,0.8)';
    ctx.beginPath();
    ctx.ellipse(fx, fy, 5, 2.6, i + t, 0, TAU);
    ctx.fill();
  }
  // 地面
  ctx.fillStyle = '#2E2224';
  ctx.fillRect(0, FLOOR, W, H - FLOOR);
  ctx.fillStyle = '#4A3A36';
  ctx.fillRect(0, FLOOR, W, 5);
  const bl = ctx.createLinearGradient(0, 344, 0, FLOOR);
  bl.addColorStop(0, 'rgba(255,228,170,0)');
  bl.addColorStop(1, 'rgba(255,220,160,0.24)');
  ctx.fillStyle = bl;
  ctx.fillRect(0, 344, W, FLOOR - 344);

  /* ---- 如来（中，莲座上） ---- */
  const hg2 = ctx.createRadialGradient(470, 330, 10, 470, 330, 190);
  hg2.addColorStop(0, 'rgba(255,242,180,0.34)');
  hg2.addColorStop(1, 'rgba(255,224,140,0)');
  ctx.fillStyle = hg2;
  ctx.beginPath(); ctx.arc(470, 330, 190, 0, TAU); ctx.fill();
  drawRulai59(ctx, 470, FLOOR - 6, t, 1.36);
  namePlate59(ctx, 470, FLOOR + 28, '如来佛祖 · 灵山雷音寺', 'THE BUDDHA AT LINGSHAN', 11);
  bubble59(ctx, 470, 196, getLang() === 'zh'
    ? ['那妖怪我自知得，只是不好说破 —', '你去离恨天，寻他主人公。']
    : ['I know that demon, yet may not tell —', 'seek his master in the Lihentian heaven.'], 470, 10, 'rgba(255,252,238,0.95)');

  /* ---- 悟空（左，哭上灵山） ---- */
  const mg = ctx.createRadialGradient(126, 360, 8, 126, 360, 118);
  mg.addColorStop(0, 'rgba(255,238,196,0.54)');
  mg.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(126, 360, 118, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(126, FLOOR);
  ctx.scale(1.22, 1.22);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 泪珠 3 滴
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.1 + i * 0.33) % 1;
    ctx.fillStyle = `rgba(196,236,255,${0.95 - ph * 0.4})`;
    ctx.beginPath();
    ctx.ellipse(140 + i * 8, 356 + ph * 32, 4.6, 7, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(70,130,170,0.85)'; ctx.lineWidth = 1.6; ctx.stroke();
  }
  namePlate59(ctx, 126, 306, '孙悟空 · 哭上灵山', 'WUKONG WEEPS AT LINGSHAN', 10);

  /* ---- 十八罗汉（右，捧金丹砂） ---- */
  drawLuohan59(ctx, 812, FLOOR, t, 1.06, 0);
  drawLuohan59(ctx, 912, FLOOR, t + 0.5, 1.0, 1);
  namePlate59(ctx, 862, 296, '十八罗汉 · 捧金丹砂助战', '18 ARHATS WITH GOLDEN SAND', 11);
  bubble59(ctx, 866, 236, getLang() === 'zh'
    ? ['金丹砂也被那圈子套了去！']
    : ['The circlet took our golden sand too!'], 862, 10, 'rgba(255,246,226,0.95)', 'rgba(150,110,50,0.85)');

  caption59(ctx, 500, '悟空哭上灵山 · 如来只说：去离恨天寻他主人公', 'Wukong weeps at Lingshan — "seek his master in Lihentian", says the Buddha');

  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.3 + i * 0.07) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 180 + ph * 220, 2.4 + (i % 3), i % 2 ? '#FFF0B8' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：老君收青牛 ---------------- */
function sceneOx(ctx, t, prog) {
  // 结局幕可见带 y∈[189,387]：地面 356
  const FLOOR = 356;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1C2030');
  g.addColorStop(0.4, '#3A3E52');
  g.addColorStop(0.74, '#7A6A54');
  g.addColorStop(1, '#121010');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远山
  ctx.fillStyle = 'rgba(48,52,44,0.8)';
  ctx.beginPath();
  ctx.moveTo(0, 250); ctx.quadraticCurveTo(240, 208, 470, 248);
  ctx.quadraticCurveTo(760, 200, W, 246);
  ctx.lineTo(W, FLOOR); ctx.lineTo(0, FLOOR); ctx.closePath(); ctx.fill();
  // 地面
  ctx.fillStyle = '#2A2620';
  ctx.fillRect(0, FLOOR, W, H - FLOOR);
  ctx.fillStyle = '#464032';
  ctx.fillRect(0, FLOOR, W, 5);
  const bl = ctx.createLinearGradient(0, 288, 0, FLOOR);
  bl.addColorStop(0, 'rgba(170,162,148,0)');
  bl.addColorStop(1, 'rgba(180,170,150,0.3)');
  ctx.fillStyle = bl;
  ctx.fillRect(0, 288, W, FLOOR - 288);

  /* ---- 老君（左，念咒牵牛） ---- */
  const lg = ctx.createRadialGradient(120, 300, 8, 120, 300, 118);
  lg.addColorStop(0, 'rgba(255,240,190,0.5)');
  lg.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.arc(120, 300, 118, 0, TAU); ctx.fill();
  drawLaojun(ctx, 118, FLOOR, t, 0.92);
  namePlate59(ctx, 118, 262, '太上老君 · 念咒收牛', 'LORD LAOZI SPEAKS THE CHARM', 11);

  /* ---- 青牛（中，现原形，鼻穿金刚琢） ---- */
  const og = ctx.createRadialGradient(430, 310, 8, 430, 310, 128);
  og.addColorStop(0, 'rgba(170,220,230,0.4)');
  og.addColorStop(1, 'rgba(140,200,210,0)');
  ctx.fillStyle = og;
  ctx.beginPath(); ctx.arc(430, 310, 128, 0, TAU); ctx.fill();
  drawQingniu(ctx, 456, FLOOR, t, 0.74);
  namePlate59(ctx, 430, 258, '独角兕大王 → 原是青牛', 'THE KING IS BUT AN OX', 11);
  // 牵鼻绳（自老君手到牛鼻）
  ctx.strokeStyle = '#D8C69A'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(176, 300);
  ctx.quadraticCurveTo(280, 330 + Math.sin(t * 2) * 8, 380, 328);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(90,70,40,0.6)'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(176, 300);
  ctx.quadraticCurveTo(280, 330 + Math.sin(t * 2) * 8, 380, 328);
  ctx.stroke();
  // 青牛气泡
  bubble59(ctx, 470, 214, getLang() === 'zh'
    ? ['……原是老君的坐骑，偷宝下界。']
    : ['…Laozi\'s own mount, who stole the treasure.'], 456, 10, 'rgba(226,244,250,0.95)', 'rgba(46,96,110,0.85)');

  /* ---- 看牛童子（右，打盹） ---- */
  ctx.save();
  ctx.translate(660, FLOOR);
  ctx.scale(0.8, 0.8);
  // 打盹坐着（缩成一团）
  ctx.fillStyle = '#5E7A9A';
  ctx.beginPath(); ctx.ellipse(0, -14, 26, 18, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  sph(ctx, 0, -40, 13, 13, '#FFE2C8', '#F6D2B8', '#DCB098', INK, 2);
  ctx.fillStyle = '#2A2226';
  ctx.beginPath(); ctx.arc(0, -46, 13, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(14, -52, 7, 0, TAU); ctx.fill();
  // 闭眼
  ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-8, -40); ctx.quadraticCurveTo(-5, -37, -2, -40);
  ctx.moveTo(8, -40); ctx.quadraticCurveTo(5, -37, 2, -40);
  ctx.stroke();
  ctx.restore();
  // 打盹 Z z
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.6 + i * 0.33) % 1;
    ctx.fillStyle = `rgba(226,238,255,${0.85 * (1 - ph)})`;
    ctx.font = `700 ${14 + ph * 8}px ${FONT}`;
    ctx.fillText('z', 690 + ph * 30, 300 - ph * 44);
  }
  namePlate59(ctx, 660, 268, '看牛童子 · 打了个盹', 'THE HERDBOY NODDED OFF', 10);

  /* ---- 悟空（右，复得金箍棒） ---- */
  const mg2 = ctx.createRadialGradient(886, 304, 8, 886, 304, 118);
  mg2.addColorStop(0, 'rgba(255,238,196,0.6)');
  mg2.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = mg2;
  ctx.beginPath(); ctx.arc(886, 304, 118, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(886, FLOOR);
  ctx.scale(0.94, 0.94);
  const pm2 = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm2.form = { armor: true, staff: true, cloud: false };   // 棒回来了
  drawMonkeyBody(ctx, pm2, t);
  ctx.restore();
  // 棒上的光
  for (let i = 0; i < 4; i++) {
    const a = t * 2 + i * 1.57;
    sparkle(ctx, 946 + Math.cos(a) * 16, 300 + Math.sin(a) * 22, 4, '#FFF2B0');
  }
  namePlate59(ctx, 886, 262, '孙悟空 · 复得金箍棒', 'WUKONG GETS HIS STAFF BACK', 10);
  bubble59(ctx, 900, 214, getLang() === 'zh'
    ? ['多谢老君！']
    : ['Thank you, my lord!'], 886, 10);

  caption59(ctx, 372, '老君牵青牛回天 · 悟空复得金箍棒，拜谢而别', 'Laozi leads the ox home — Wukong takes back his staff and gives thanks');

  for (let i = 0; i < 14; i++) {
    const ph2 = (t * 0.34 + i * 0.07) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 195 + ph2 * 155, 2.4 + (i % 3), i % 2 ? '#FFF0B8' : '#FFFFFF');
  }
}

export const art = {
  ...JG,
  name: 'qingniu',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...JG.scenes,
    hint: sceneHint,
    ox: sceneOx,
  },
};
