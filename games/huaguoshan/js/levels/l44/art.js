// ============================================================
//  levels/l44/art.js —— 42-1 · 观音收圣婴（theme: shancai，基于 l43 huoyan 派生）
//  第42回：观音以天罡刀莲台化现，红孩儿受金箍，皈依为善财童子
//  终点「莲台与善财童子」（goalKind: shancai）
//  两幕：莲台受缚 / 皈依善财
// ============================================================
import { art as HY, drawFlame } from '../l43/art.js';
import { drawRedBoy } from '../l42/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { getLang } from '../../i18n.js';

/* ---------------- 观音菩萨 ---------------- */
export function drawGuanyin(ctx, x, y, t, s = 2.8) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.2) * 1.0);
  // 圆光（背光）
  const hg = ctx.createRadialGradient(0, -60, 10, 0, -60, 92);
  hg.addColorStop(0, `rgba(255,250,220,${0.55 + Math.sin(t * 1.8) * 0.1})`);
  hg.addColorStop(0.6, 'rgba(255,240,190,0.24)');
  hg.addColorStop(1, 'rgba(255,236,170,0)');
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.arc(0, -60, 92, 0, TAU); ctx.fill();
  ctx.strokeStyle = `rgba(255,238,170,${0.7 + Math.sin(t * 1.8) * 0.14})`;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, -60, 68, 0, TAU); ctx.stroke();
  // 白衣（天衣）
  const rg = ctx.createLinearGradient(-20, -52, 20, 0);
  rg.addColorStop(0, '#FFFFFF'); rg.addColorStop(0.5, '#F2F6FA'); rg.addColorStop(1, '#CBD8E4');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-20, 0); ctx.quadraticCurveTo(-23, -38, -11, -52);
  ctx.lineTo(11, -52); ctx.quadraticCurveTo(23, -38, 20, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 披帛（飘带）
  ctx.strokeStyle = 'rgba(160,210,240,0.9)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 14, -44);
    ctx.quadraticCurveTo(sd * (40 + Math.sin(t * 1.4 + sd) * 8), -20, sd * (34 + Math.sin(t * 1.6 + sd) * 10), 16);
    ctx.stroke();
  }
  // 头（慈悲面）
  sph(ctx, 0, -60, 9.6, 10, '#FFF4E8', '#F6DEC8', '#DCC0A6', INK, 1.5);
  // 发/宝冠
  ctx.fillStyle = '#22406A';
  ctx.beginPath(); ctx.arc(0, -66, 10, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-10, -70); ctx.quadraticCurveTo(0, -86, 10, -70);
  ctx.lineTo(7, -66); ctx.lineTo(-7, -66); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.2; ctx.stroke();
  // 白纱垂帘（只垂在脸两侧，不遮面）
  ctx.strokeStyle = 'rgba(244,250,255,0.95)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 12, -68);
    ctx.quadraticCurveTo(sd * 15, -50, sd * 12, -34);
    ctx.stroke();
  }
  // 眼（低垂慈悲）+ 眉间白毫
  ctx.strokeStyle = '#3A3A46'; ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-5.4, -60); ctx.quadraticCurveTo(-3.4, -58.4, -1.4, -60);
  ctx.moveTo(5.4, -60); ctx.quadraticCurveTo(3.4, -58.4, 1.4, -60);
  ctx.stroke();
  ctx.fillStyle = '#FFF8E0';
  ctx.beginPath(); ctx.arc(0, -63, 1.6, 0, TAU); ctx.fill();
  // 朱唇
  ctx.fillStyle = '#C8464A';
  ctx.beginPath(); ctx.ellipse(0, -52, 2.4, 1.4, 0, 0, TAU); ctx.fill();
  // 净瓶 + 柳枝（右手）
  ctx.save();
  ctx.translate(20, -26);
  const vg = ctx.createLinearGradient(-8, -16, 8, 16);
  vg.addColorStop(0, '#FFFFFF'); vg.addColorStop(1, '#B8CCD8');
  ctx.fillStyle = vg;
  ctx.beginPath();
  ctx.moveTo(-6, -12); ctx.quadraticCurveTo(-11, 4, -7, 14);
  ctx.quadraticCurveTo(0, 18, 7, 14);
  ctx.quadraticCurveTo(11, 4, 6, -12);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  // 柳枝
  ctx.strokeStyle = '#4A8A52'; ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(0, -12); ctx.quadraticCurveTo(6, -34, 20, -40); ctx.stroke();
  ctx.fillStyle = '#6AB86A';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(8 + i * 5, -28 - i * 5, 5, 2.4, -0.6, 0, TAU); ctx.fill();
  }
  ctx.restore();
  ctx.restore();
}

/* ---------------- 终点：莲台与善财（goalKind: shancai） ---------------- */
function drawShancaiGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 大圆光
  const gl = ctx.createRadialGradient(cx, by - 220, 30, cx, by - 220, 380);
  gl.addColorStop(0, `rgba(255,248,210,${0.34 + Math.sin(t * 1.8) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,236,170,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 400, by - 600, 800, 640);

  // 祥云托
  ctx.fillStyle = 'rgba(255,252,244,0.94)';
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.arc(cx - 240 + i * 80, by - 30 + Math.sin(t * 0.9 + i) * 8, 56 - Math.abs(i - 3) * 5, 0, TAU);
    ctx.fill();
  }
  // 莲台（大莲花，两层）
  const LAYERS = [[9, 130, 0.32, '#FBD2DE'], [7, 96, 0.44, '#F2A8C0']];
  for (const [n, len, step, col] of LAYERS) {
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i - (n - 1) / 2) * step;
      ctx.save();
      ctx.translate(cx, by - 70);
      ctx.rotate(a + Math.PI / 2);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-30, -len * 0.6, 0, -len);
      ctx.quadraticCurveTo(30, -len * 0.6, 0, 0);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(190,110,140,0.5)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
    }
  }
  // 莲台金光
  const lg = ctx.createRadialGradient(cx, by - 150, 20, cx, by - 150, 260);
  lg.addColorStop(0, `rgba(255,240,170,${0.4 + Math.sin(t * 2.2) * 0.1})`);
  lg.addColorStop(1, 'rgba(255,224,140,0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.arc(cx, by - 150, 260, 0, TAU); ctx.fill();

  // 善财童子（红孩儿皈依：合十立于莲台，金箍儿）
  ctx.save();
  ctx.translate(cx, by - 150);
  drawRedBoy(ctx, 0, 0, t, 2.6, false);
  // 头顶金箍儿
  ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(0, -128, 30, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  ctx.fillStyle = '#F2CE6E';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(-22 + i * 22, -150 - Math.abs(i - 1) * 6, 6, 0, TAU); ctx.fill();
  }
  ctx.restore();

  // 天罡刀（莲台四周的刀尖，只余虚影）
  ctx.save();
  ctx.globalAlpha = 0.28 + Math.sin(t * 2) * 0.08;
  ctx.fillStyle = '#DCE8F2';
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI + i * (Math.PI * 2 / 8);
    const px = cx + Math.cos(a) * 200, py = by - 100 + Math.sin(a) * 60;
    ctx.save();
    ctx.translate(px, py); ctx.rotate(a);
    ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(0, -38); ctx.lineTo(8, 0); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // 星屑
  for (let i = 0; i < 28; i++) {
    const ph = (t * 0.4 + i * 0.036) % 1;
    sparkle(ctx, cx - 220 + (i * 67) % 440, by - 40 - ph * 440, 2.8 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'shancai') {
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
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawShancaiGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：莲台受缚 ---------------- */
/* 名牌 / 气泡 / 题板 */
function namePlate44(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(18,22,28,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble44(ctx, x, y, lines2, tailX, fs, col, stroke) {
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
  ctx.fillStyle = col || 'rgba(255,252,244,0.95)'; ctx.fill();
  ctx.strokeStyle = stroke || 'rgba(110,96,60,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = col || 'rgba(255,252,244,0.95)'; ctx.fill();
  ctx.fillStyle = '#22384A';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function caption44(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(10,16,20,0.84)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 莲台（金色莲座 + 花瓣两层） */
function lotusSeat44(ctx, x, y, s, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // 莲瓣（外层 10 片）
  for (const [n, len, step, col, dy] of [[10, 74, 0.28, '#F7B8CC', 0], [8, 58, 0.34, '#FCE0EA', -2]]) {
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i - (n - 1) / 2) * step;
      ctx.save();
      ctx.rotate(a + Math.PI / 2);
      ctx.translate(0, dy);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-22, -len * 0.6, 0, -len);
      ctx.quadraticCurveTo(22, -len * 0.6, 0, 0);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(190,110,140,0.55)'; ctx.lineWidth = 2; ctx.stroke();
      // 瓣脉
      ctx.strokeStyle = 'rgba(220,140,168,0.5)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(0, -len * 0.8); ctx.stroke();
      ctx.restore();
    }
  }
  // 莲心（金座）
  ctx.fillStyle = '#F6D98A';
  ctx.beginPath(); ctx.ellipse(0, -6, 46, 16, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#C89A3E'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}

/* ---------------- 序幕：莲台受缚 ---------------- */
function sceneLotus(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A2440');
  g.addColorStop(0.36, '#3E5A7E');
  g.addColorStop(0.68, '#E0C48C');
  g.addColorStop(1, '#141A18');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 祥云层
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = `rgba(255,252,244,${0.18 + (i % 3) * 0.06})`;
    ctx.beginPath();
    ctx.ellipse(140 + i * 190, 300 + (i % 3) * 30 + Math.sin(t * 0.8 + i) * 6, 136, 26, 0, 0, TAU);
    ctx.fill();
  }
  // 号山远峰（背景）
  ctx.fillStyle = 'rgba(40,52,64,0.8)';
  ctx.beginPath();
  ctx.moveTo(0, 380); ctx.quadraticCurveTo(220, 300, 460, 376);
  ctx.quadraticCurveTo(700, 296, 1024, 372);
  ctx.lineTo(1024, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#26301E';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#3A4A2C';
  ctx.fillRect(0, 424, W, 5);

  /* ---- 观音（左，立云端，倾净瓶） ---- */
  ctx.fillStyle = 'rgba(255,252,244,0.95)';
  for (const [dx, rr] of [[-74, 24], [-34, 34], [16, 38], [62, 28], [98, 20]]) {
    ctx.beginPath(); ctx.arc(268 + dx, 424, rr, 0, TAU); ctx.fill();
  }
  drawGuanyin(ctx, 268, 404, t, 1.5);
  namePlate44(ctx, 268, 272, '观音菩萨 · 净瓶甘露', 'GUANYIN WITH HER VASE', 12);
  // 净瓶（明显倾斜）+ 倒出的水：抛物线水柱 + 落点水花 + 水面
  ctx.save();
  ctx.translate(316, 352);
  ctx.rotate(1.02);
  ctx.fillStyle = '#F6FBFE';
  ctx.beginPath();
  ctx.moveTo(-8, -18); ctx.quadraticCurveTo(-15, 6, -9, 18);
  ctx.quadraticCurveTo(0, 24, 9, 18);
  ctx.quadraticCurveTo(15, 6, 8, -18);
  ctx.lineTo(5, -24); ctx.lineTo(-5, -24);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#5A7E92'; ctx.lineWidth = 2; ctx.stroke();
  // 瓶口
  ctx.fillStyle = '#E8F2F8';
  ctx.beginPath(); ctx.ellipse(0, -25, 7, 3, 0, 0, TAU); ctx.fill();
  // 金箍
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-11, -4); ctx.lineTo(11, -4); ctx.stroke();
  ctx.restore();
  // 水柱（抛物线）
  ctx.strokeStyle = `rgba(150,220,250,${0.8 + Math.sin(t * 3) * 0.14})`;
  ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(342, 348);
  ctx.quadraticCurveTo(420, 330 + Math.sin(t * 2) * 6, 452, 404);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(235,250,255,0.85)'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(344, 346);
  ctx.quadraticCurveTo(420, 328 + Math.sin(t * 2) * 6, 452, 400);
  ctx.stroke();
  // 水滴 10 颗
  for (let i = 0; i < 10; i++) {
    const ph = (t * 1.4 + i * 0.1) % 1;
    const qx = (1 - ph) * (1 - ph) * 342 + 2 * (1 - ph) * ph * 420 + ph * ph * 452;
    const qy = (1 - ph) * (1 - ph) * 348 + 2 * (1 - ph) * ph * 330 + ph * ph * 404;
    ctx.fillStyle = `rgba(210,244,255,${0.85 * (1 - ph * 0.4)})`;
    ctx.beginPath(); ctx.ellipse(qx, qy, 3.4, 5.6, 0.5, 0, TAU); ctx.fill();
  }
  // 落点的水面（半个海的水）+ 水花
  ctx.fillStyle = 'rgba(70,150,180,0.85)';
  ctx.beginPath(); ctx.ellipse(470, 424, 80, 16, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(220,248,255,0.85)'; ctx.lineWidth = 2.4; ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const ph = (t * 1.6 + i * 0.17) % 1;
    ctx.fillStyle = `rgba(230,250,255,${0.75 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(452 + i * 8, 420 - ph * 34, 4 - ph * 2, 7 - ph * 3, 0, 0, TAU);
    ctx.fill();
  }
  namePlate44(ctx, 470, 448, '倾出半海之水', 'HALF AN OCEAN POURED OUT', 10);
  // 观音倾瓶的姿势提示（手臂）
  ctx.strokeStyle = '#F6F3E8'; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(292, 378); ctx.lineTo(318, 360); ctx.stroke();
  bubble44(ctx, 268, 208, getLang() === 'zh'
    ? ['我今将这莲台借他一坐 —', '看他坐得坐不得。']
    : ['Let him try sitting on my lotus —', 'and see if he can bear it.'], 268, 11, 'rgba(255,252,244,0.95)', 'rgba(96,120,150,0.8)');

  /* ---- 莲台（右）+ 红孩儿 ---- */
  // 天罡刀（莲台下先隐后现：一圈刀尖）
  lotusSeat44(ctx, 760, 424, 1.0, t);
  // 红孩儿（跳上莲台 → 忽然被钉住，身子一歪）
  const jolt = Math.max(0, Math.sin(t * 1.6)) * 0.05;
  ctx.save();
  ctx.translate(760, 392);
  ctx.rotate(0.14 + jolt);
  drawRedBoy(ctx, 0, 0, t, 1.52, false);
  ctx.restore();
  // 莲台化刀的金光（莲瓣 → 刀）
  ctx.strokeStyle = `rgba(255,240,180,${0.6 + Math.sin(t * 4) * 0.22})`;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(762, 424, 96, 20, 0, 0, TAU); ctx.stroke();
  // 天罡刀（自莲台中穿出，刀尖朝上，钉住红孩儿）
  for (let i = 0; i < 5; i++) {
    const fx = 676 + i * 38;
    const fy = 416 + Math.abs(i - 4) * 3;
    const tilt = (i - 2) * 0.1;
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(tilt);
    // 刀柄（金）
    ctx.fillStyle = '#C89A3E';
    ctx.fillRect(-4, -8, 8, 10);
    // 刀身（银，带刃口高光）
    const bg2 = ctx.createLinearGradient(-8, 0, 8, 0);
    bg2.addColorStop(0, '#B8C8D8'); bg2.addColorStop(0.5, '#F2F8FF'); bg2.addColorStop(1, '#8AA0B4');
    ctx.fillStyle = bg2;
    ctx.beginPath();
    ctx.moveTo(-7, -8); ctx.lineTo(-5, -44); ctx.lineTo(0, -56); ctx.lineTo(5, -44); ctx.lineTo(7, -8);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#6A7E92'; ctx.lineWidth = 1.8; ctx.stroke();
    // 刃口高光
    ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, -64); ctx.lineTo(0, -12); ctx.stroke();
    ctx.restore();
  }
  // 穿出莲瓣、扎在红孩儿身前的刀（画在他身前 = 钉住）
  for (const [bx, by, ang, len] of [[738, 400, -0.2, 52], [754, 404, -0.06, 62], [770, 404, 0.1, 58], [786, 400, 0.24, 50]]) {
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(ang);
    const bg3 = ctx.createLinearGradient(-8, 0, 8, 0);
    bg3.addColorStop(0, '#AEBECE'); bg3.addColorStop(0.5, '#FFFFFF'); bg3.addColorStop(1, '#7E94A8');
    ctx.fillStyle = bg3;
    ctx.beginPath();
    ctx.moveTo(-7, 0); ctx.lineTo(-5, -len * 0.8); ctx.lineTo(0, -len); ctx.lineTo(5, -len * 0.8); ctx.lineTo(7, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5E7286'; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, -len + 4); ctx.lineTo(0, -4); ctx.stroke();
    // 扎入点的闪光
    sparkle(ctx, 0, -len * 0.92, 6 + Math.sin(t * 8) * 2, '#FFFFFF');
    ctx.restore();
  }
  // 被钉住的惊（汗 + 「!」+ 头部放射惊线）
  ctx.strokeStyle = `rgba(255,240,180,${0.75 + Math.sin(t * 9) * 0.24})`;
  ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  for (const [ax, ay, bx2, by2] of [[706, 300, 692, 284], [760, 286, 760, 266], [812, 300, 826, 284]]) {
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx2, by2); ctx.stroke();
  }
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.3 + i * 0.33) % 1;
    ctx.fillStyle = `rgba(214,244,255,${0.85 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(786 + i * 11, 318 + ph * 22, 3, 5, 0.3, 0, TAU);
    ctx.fill();
  }
  ctx.save();
  ctx.globalAlpha = 0.75 + Math.sin(t * 9) * 0.25;
  ctx.fillStyle = '#FFD86A'; ctx.font = `800 24px ${FONT}`;
  ctx.fillText('!', 830, 300);
  ctx.restore();
  // 脸上叠「痛呼」表情：张大的嘴 + 怒眉 + 汗珠
  ctx.save();
  ctx.translate(770, 323);
  ctx.rotate(0.14);
  // 嘴（张大呼痛）
  ctx.fillStyle = '#7A1A16';
  ctx.beginPath(); ctx.ellipse(0, 7, 5.4, 7.4, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#4A0E0C'; ctx.lineWidth = 1.4; ctx.stroke();
  // 牙
  ctx.fillStyle = '#FFFCF0';
  ctx.fillRect(-3.4, -0.6, 6.8, 2.2);
  // 眉（倒竖）
  ctx.strokeStyle = '#2A1C16'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-11, -8); ctx.lineTo(-4, -5); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(11, -8); ctx.lineTo(4, -5); ctx.stroke();
  // 眼角泪花
  ctx.fillStyle = '#BFE9FF';
  ctx.beginPath(); ctx.ellipse(-9, -2, 2.6, 4, 0.3, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(9, -2, 2.6, 4, -0.3, 0, TAU); ctx.fill();
  ctx.restore();
  namePlate44(ctx, 760, 268, '红孩儿 · 被天罡刀钉住', 'PINNED BY THE HEAVENLY BLADES', 12);
  bubble44(ctx, 862, 214, getLang() === 'zh'
    ? ['啊 —— 疼！我动不得了！']
    : ['Ow — I cannot move!'], 760, 11, 'rgba(255,240,230,0.95)', 'rgba(150,80,70,0.8)');

  caption44(ctx, 500, '号山 · 观音设莲台，红孩儿贪玩跳上，天罡刀应声穿出', 'Guanyin sets out the lotus — the boy jumps up, and blades spring out');

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 180 + ph * 240, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：善财童子 ---------------- */
function sceneTame(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E3050');
  g.addColorStop(0.32, '#4E7EA6');
  g.addColorStop(0.66, '#F2DEB0');
  g.addColorStop(1, '#161E18');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 紫竹林（背景）
  for (let i = 0; i < 10; i++) {
    const px = 40 + i * 130;
    ctx.strokeStyle = i % 2 ? '#5E3A86' : '#7A4AA8';
    ctx.lineWidth = 16; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(px, 400);
    ctx.quadraticCurveTo(px + Math.sin(t * 0.7 + i) * 16, 280, px + 10, 170);
    ctx.stroke();
    // 竹节（横纹）
    ctx.strokeStyle = 'rgba(40,20,60,0.6)'; ctx.lineWidth = 2.4;
    for (let k = 0; k < 5; k++) {
      const jy = 380 - k * 46;
      ctx.beginPath(); ctx.moveTo(px - 8, jy); ctx.lineTo(px + 9, jy - 3); ctx.stroke();
    }
    for (let k = 0; k < 4; k++) {
      ctx.fillStyle = 'rgba(150,96,196,0.92)';
      ctx.beginPath();
      ctx.ellipse(px + 10 + (k % 2 ? 26 : -2), 196 + k * 36, 26, 8, k % 2 ? 0.4 : -0.4, 0, TAU);
      ctx.fill();
    }
  }
  namePlate44(ctx, 92, 210, '南海紫竹林', 'THE PURPLE BAMBOO GROVE', 11);
  ctx.fillStyle = '#26301E';
  ctx.fillRect(0, 400, W, H - 400);
  ctx.fillStyle = '#3A4A2C';
  ctx.fillRect(0, 400, W, 5);

  /* ---- 观音（中，立云端） ---- */
  ctx.fillStyle = 'rgba(255,252,244,0.95)';
  for (const [dx, rr] of [[-70, 22], [-32, 30], [14, 34], [58, 26], [92, 18]]) {
    ctx.beginPath(); ctx.arc(540 + dx, 396, rr, 0, TAU); ctx.fill();
  }
  drawGuanyin(ctx, 540, 378, t, 1.42);
  namePlate44(ctx, 540, 254, '观音菩萨', 'GUANYIN', 12);
  bubble44(ctx, 520, 208, getLang() === 'zh'
    ? ['你今皈依我佛，做个善财童子，', '随我回南海去罢。']
    : ['Take refuge in the Buddha — be my Child of Wealth,', 'and come with me to the Southern Sea.'], 540, 11, 'rgba(255,252,244,0.95)', 'rgba(96,120,150,0.8)');

  /* ---- 善财童子（右，伏地合十叩拜，头戴五个金箍） ---- */
  ctx.save();
  ctx.translate(812, 414);
  ctx.rotate(-0.62 + Math.sin(t * 1.4) * 0.03);
  ctx.scale(1.34, 1.34);
  drawRedBoy(ctx, 0, 0, t, 1.0, false);
  ctx.restore();
  // 合十的双手（胸前）
  ctx.save();
  ctx.translate(846, 356);
  ctx.rotate(-0.2);
  ctx.fillStyle = '#FBE4CC';
  ctx.beginPath(); ctx.ellipse(0, 0, 7, 15, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -13); ctx.lineTo(0, 13); ctx.stroke();
  ctx.restore();
  // 金箍（五个金环套在头上，逐环可见）
  ctx.save();
  ctx.translate(778, 372);
  ctx.rotate(-0.62);
  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 4.4;
    ctx.beginPath();
    ctx.arc(0, 0, 19 - i * 1.6, Math.PI * (1.02 + i * 0.02), Math.PI * (1.98 - i * 0.02));
    ctx.stroke();
  }
  ctx.fillStyle = '#FFF2B0';
  ctx.beginPath(); ctx.arc(0, -20, 4, 0, TAU); ctx.fill();
  ctx.restore();
  // 金光
  const kg2 = ctx.createRadialGradient(806, 336, 6, 806, 336, 96);
  kg2.addColorStop(0, `rgba(255,240,170,${0.44 + Math.sin(t * 2.6) * 0.12})`);
  kg2.addColorStop(1, 'rgba(255,224,140,0)');
  ctx.fillStyle = kg2;
  ctx.beginPath(); ctx.arc(806, 336, 96, 0, TAU); ctx.fill();
  // 金箍金光
  const kg = ctx.createRadialGradient(806, 322, 6, 806, 322, 96);
  kg.addColorStop(0, `rgba(255,240,170,${0.44 + Math.sin(t * 2.6) * 0.12})`);
  kg.addColorStop(1, 'rgba(255,224,140,0)');
  ctx.fillStyle = kg;
  ctx.beginPath(); ctx.arc(806, 322, 96, 0, TAU); ctx.fill();
  namePlate44(ctx, 806, 288, '红孩儿 · 皈依善财童子', 'THE BOY BECOMES CHILD OF WEALTH', 11);
  bubble44(ctx, 860, 214, getLang() === 'zh'
    ? ['师父，弟子知错了！']
    : ['I was wrong, Master!'], 806, 11, 'rgba(255,246,238,0.95)', 'rgba(150,80,70,0.8)');

  /* ---- 悟空（左，收棒拱手） ---- */
  ctx.save();
  ctx.translate(196, 400);
  ctx.scale(1.4, 1.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate44(ctx, 196, 300, '孙悟空 · 拱手', 'WUKONG STANDS DOWN', 11);

  caption44(ctx, 388, '红孩儿受金箍，伏地皈依 — 号山自此再无火患', 'The boy takes the golden band and bows — no more fire on Haoshan');

  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.34 + i * 0.045) % 1;
    sparkle(ctx, 40 + (i * 151) % (W - 80), 190 + ph * 190, 2.6 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

export const art = {
  ...HY,
  name: 'shancai',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...HY.scenes,
    lotus: sceneLotus,
    tame: sceneTame,
  },
};
