// ============================================================
//  levels/l71/art.js —— 63-1 · 二郎助战（theme: erlang63，基于 l70 bibo 派生）
//  第63回：二郎神与梅山六兄弟助战，哮天犬咬掉九头虫一头；取回舍利归塔
//  终点「舍利归塔」（goalKind: shari）
//  两幕：二郎神至 / 舍利归塔
// ============================================================
import { art as BB, drawJiutou } from '../l70/art.js';
import { drawPagoda } from '../l69/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 二郎神（三尖两刃刀 + 额上神目） ---------------- */
export function drawErlang(ctx, x, y, t, s = 2.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 1.2);
  // 战袍（银白 + 金甲）
  const rg = ctx.createLinearGradient(0, -54, 0, 0);
  rg.addColorStop(0, '#E8EEF4'); rg.addColorStop(0.55, '#A8B6C4'); rg.addColorStop(1, '#5A6878');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-17, 0); ctx.quadraticCurveTo(-20, -36, -9, -48);
  ctx.lineTo(9, -48); ctx.quadraticCurveTo(20, -36, 17, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 金甲片
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-13, -26); ctx.lineTo(13, -26); ctx.lineTo(10, -14); ctx.lineTo(-10, -14);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.1; ctx.stroke();
  // 头 + 金冠（带长翎）
  sph(ctx, 0, -58, 9.6, 10, '#FFE8D2', '#F6D2B8', '#D8AE92', INK, 1.4);
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-11, -68); ctx.quadraticCurveTo(0, -84, 11, -68);
  ctx.lineTo(8, -64); ctx.lineTo(-8, -64); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.1; ctx.stroke();
  // 长翎（两根，向后飘）
  ctx.strokeStyle = '#C88A3A'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 4, -74);
    ctx.quadraticCurveTo(sd * 26 + Math.sin(t * 2 + sd) * 6, -104, sd * 46 + Math.sin(t * 2 + sd) * 10, -86);
    ctx.stroke();
  }
  // 额上神目（第三只眼）
  ctx.fillStyle = '#FFF6C0';
  ctx.beginPath(); ctx.ellipse(0, -62, 4, 5, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2A6A8A';
  ctx.beginPath(); ctx.ellipse(0, -62, 1.8, 2.6, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#3A2A22'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(0, -62, 4.6, 0, TAU); ctx.stroke();
  // 双眼
  ctx.fillStyle = '#2A1810';
  ctx.beginPath(); ctx.arc(-4, -55, 1.8, 0, TAU); ctx.arc(4, -55, 1.8, 0, TAU); ctx.fill();
  // 三尖两刃刀
  ctx.save();
  ctx.translate(20, -6);
  ctx.rotate(0.08 + Math.sin(t * 1.6) * 0.04);
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 26); ctx.lineTo(0, -52); ctx.stroke();
  ctx.fillStyle = '#D8E4EC';
  ctx.beginPath();
  ctx.moveTo(0, -52); ctx.lineTo(-9, -70); ctx.lineTo(-3, -66);
  ctx.lineTo(0, -86); ctx.lineTo(3, -66); ctx.lineTo(9, -70);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.restore();
  ctx.restore();
}

/* ---------------- 哮天犬 ---------------- */
export function drawHound(ctx, x, y, t, s = 1.5) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.abs(Math.sin(t * 3)) * -4);
  // 身（细腰黑犬）
  ctx.fillStyle = '#2E3238';
  ctx.beginPath(); ctx.ellipse(0, -26, 52, 24, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 四腿
  for (const lx of [-34, -14, 18, 38]) {
    ctx.fillStyle = '#2E3238';
    ctx.fillRect(lx - 5, -6, 10, 26);
    ctx.strokeRect(lx - 5, -6, 10, 26);
  }
  // 头（朝左）
  ctx.fillStyle = '#34383E';
  ctx.beginPath(); ctx.ellipse(-56, -40, 22, 18, 0.1, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 吻
  ctx.beginPath(); ctx.moveTo(-74, -36); ctx.lineTo(-92, -30); ctx.lineTo(-74, -26); ctx.closePath(); ctx.fill();
  ctx.stroke();
  // 耳
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(-56 + sd * 8, -54); ctx.lineTo(-50 + sd * 3, -70); ctx.lineTo(-44 + sd * 6, -52);
    ctx.closePath(); ctx.fill();
  }
  // 眼（金）
  ctx.fillStyle = '#FFD24A';
  ctx.beginPath(); ctx.arc(-64, -44, 3, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1A1410';
  ctx.beginPath(); ctx.arc(-65, -44, 1.4, 0, TAU); ctx.fill();
  // 尾（卷）
  ctx.strokeStyle = '#2E3238'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(50, -30); ctx.quadraticCurveTo(78, -46 + Math.sin(t * 4) * 6, 70, -66);
  ctx.stroke();
  ctx.restore();
}

/* ---------------- 舍利子（发光宝珠） ---------------- */
export function drawShari(ctx, x, y, t, s = 1.4) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 大光晕
  const g = ctx.createRadialGradient(0, 0, 8, 0, 0, 150);
  g.addColorStop(0, `rgba(255,250,210,${0.7 + Math.sin(t * 2.4) * 0.14})`);
  g.addColorStop(1, 'rgba(255,224,130,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, 150, 0, TAU); ctx.fill();
  // 宝珠
  const bg = ctx.createRadialGradient(-8, -8, 4, 0, 0, 34);
  bg.addColorStop(0, '#FFFFFF'); bg.addColorStop(0.5, '#FFE890'); bg.addColorStop(1, '#E8A62A');
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.arc(0, 0, 30, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#B8862A'; ctx.lineWidth = 2.4; ctx.stroke();
  // 旋转光芒
  for (let i = 0; i < 8; i++) {
    const a = t * 1.2 + i * (TAU / 8);
    ctx.strokeStyle = `rgba(255,246,190,${0.5 + Math.sin(t * 3 + i) * 0.24})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 40, Math.sin(a) * 40);
    ctx.lineTo(Math.cos(a) * 72, Math.sin(a) * 72);
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 终点：舍利归塔（goalKind: shari） ---------------- */
function drawShariGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  // 万道金光
  const gl = ctx.createRadialGradient(cx, by - 320, 40, cx, by - 320, 460);
  gl.addColorStop(0, `rgba(255,248,200,${0.34 + Math.sin(t * 1.8) * 0.09})`);
  gl.addColorStop(1, 'rgba(255,224,130,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 720, 920, 760);

  drawPagoda(ctx, cx, by, t, 1.0, 5);
  // 塔顶的舍利（宝光重归）
  drawShari(ctx, cx, by - 402, t, 1.05);

  // 二郎神（左）+ 哮天犬
  drawErlang(ctx, cx - 230, by - 8, t, 2.0);
  drawHound(ctx, cx - 150, by - 4, t, 1.3);

  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.42 + i * 0.038) % 1;
    sparkle(ctx, cx - 240 + (i * 61) % 480, by - 30 - ph * 500, 2.8 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'shari') {
    BB.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  BB.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawShariGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：二郎神至 ---------------- */
function sceneErlang(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#141E30');
  g.addColorStop(0.38, '#2A3A56');
  g.addColorStop(0.74, '#5E7A8A');
  g.addColorStop(1, '#0A1018');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 云
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = `rgba(230,240,250,${0.14 + (i % 2) * 0.06})`;
    ctx.beginPath();
    ctx.ellipse(100 + i * 250, 210 + (i % 3) * 40 + Math.sin(t * 0.9 + i) * 8, 130, 30, 0, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#1A242C';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#32404A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 明晰的云光（二郎神来历）
  const rg = ctx.createRadialGradient(300, 300, 20, 300, 300, 260);
  rg.addColorStop(0, `rgba(220,240,255,${0.3 + Math.sin(t * 1.6) * 0.08})`);
  rg.addColorStop(1, 'rgba(200,230,255,0)');
  ctx.fillStyle = rg;
  ctx.beginPath(); ctx.arc(300, 300, 260, 0, TAU); ctx.fill();

  // 二郎神（中）+ 哮天犬
  drawErlang(ctx, 340, 470, t, 2.7);
  drawHound(ctx, 480, 470, t, 1.5);

  // 九头虫（右，逃窜，已少一头：画时遮掉一个）
  ctx.save();
  ctx.globalAlpha = 0.92;
  drawJiutou(ctx, 820, 470, t, 1.8);
  ctx.restore();
  ctx.fillStyle = '#12303A';
  ctx.beginPath(); ctx.ellipse(820, 396, 26, 22, 0, 0, TAU); ctx.fill();

  // 二郎神话泡
  ctx.save();
  ctx.translate(300, 150);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(240,248,255,0.95)', '#3E5A7A', 2.4);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(240,248,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#16304A';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('大圣，我奉旨来助你', 0, -12);
  ctx.fillText('梅山兄弟随后就到', 0, 12);
  ctx.restore();
  // 九头虫话泡
  ctx.save();
  ctx.translate(860, 186);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(236,244,246,0.95)', '#2E4A66', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(236,244,246,0.95)'; ctx.fill();
  ctx.fillStyle = '#12303C';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('一头被狗咬了！算你狠！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#E4F4FF' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：舍利归塔 ---------------- */
function sceneShariBack(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#141A2E');
  g.addColorStop(0.36, '#28304A');
  g.addColorStop(0.72, '#7A6A4A');
  g.addColorStop(1, '#0E1018');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#1A1612';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A2E20';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 宝塔（中）+ 归位的舍利
  drawPagoda(ctx, 620, 470, t, 0.82, 5);
  drawShari(ctx, 620, 470 - 402 * 0.82, t, 1.0);
  // 金光柱（冲天）
  const bg = ctx.createLinearGradient(620, 60, 620, 470);
  bg.addColorStop(0, 'rgba(255,246,190,0)');
  bg.addColorStop(0.5, `rgba(255,246,190,${0.24 + Math.sin(t * 2) * 0.08})`);
  bg.addColorStop(1, 'rgba(255,230,140,0.1)');
  ctx.fillStyle = bg;
  ctx.fillRect(556, 100, 128, 370);

  // 唐僧（左，合掌称谢）
  ctx.save();
  ctx.translate(230, 470); ctx.scale(2.4, 2.4);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 悟空（左中）
  ctx.save();
  ctx.translate(390, 470); ctx.scale(2.3, 2.3);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 唐僧话泡
  ctx.save();
  ctx.translate(280, 168);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('舍利归塔，金光重现', 0, -12);
  ctx.fillText('众僧之冤，今日得雪！', 0, 12);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.4 + i * 0.045) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 400, 2.6 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

export const art = {
  ...BB,
  name: 'erlang63',   // 不能叫 erlang：会覆盖 l14 的 THEMES.erlang，导致 l14 序幕/结局幕被本关场景顶替
  staticTiles: true,
  drawEntities,
  scenes: {
    ...BB.scenes,
    erlang: sceneErlang,
    shariback: sceneShariBack,
  },
};
