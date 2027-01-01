// ============================================================
//  levels/l31/art.js —— 30-2 · 宝象国变虎（theme: bianhu，基于 l29 baoxiang 派生）
//  金殿前的铁笼：被变成老虎的唐僧（goalKind: tiger）
//  两幕：驸马认亲·唐僧变虎 / 白龙马化宫女行刺
// ============================================================
import { art as BX } from '../l29/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 老虎（被变的唐僧） ---------------- */
function drawTiger(ctx, x, y, t, s = 2.6, chained = true) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  const bob = Math.sin(t * 1.4) * 1.4;
  ctx.translate(0, bob);
  // 身（黄）+ 斑纹
  ctx.fillStyle = '#E8B23A';
  ctx.beginPath(); ctx.ellipse(0, -18, 40, 24, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.fillStyle = '#2E2A26';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.ellipse(i * 14, -22, 3.6, 11, 0.2, 0, TAU);
    ctx.fill();
  }
  // 腿
  ctx.fillStyle = '#E8B23A';
  for (const lx of [-26, -10, 12, 28]) {
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(lx - 6, -6, 12, 22, 4) : ctx.rect(lx - 6, -6, 12, 22);
    ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  }
  // 头（圆 + 耳 + 王字）
  const hx = 34, hy = -34;
  ctx.fillStyle = '#E8B23A';
  ctx.beginPath(); ctx.arc(hx, hy, 20, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  // 耳
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.arc(hx + sd * 15, hy - 16, 7, 0, TAU); ctx.fill(); ctx.stroke();
  }
  // 王
  ctx.strokeStyle = '#2E2A26'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(hx - 8, hy - 12); ctx.lineTo(hx + 8, hy - 12);
  ctx.moveTo(hx - 6, hy - 7); ctx.lineTo(hx + 6, hy - 7);
  ctx.moveTo(hx, hy - 12); ctx.lineTo(hx, hy - 2);
  ctx.stroke();
  // 口鼻
  ctx.fillStyle = '#FBF6E8';
  ctx.beginPath(); ctx.ellipse(hx + 4, hy + 8, 11, 7, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.ellipse(hx + 8, hy + 5, 3.4, 2.6, 0, 0, TAU); ctx.fill();
  // 眼（含泪 —— 他原是唐僧）
  ctx.fillStyle = '#2E2A26';
  ctx.beginPath(); ctx.arc(hx - 6, hy - 2, 2.4, 0, TAU); ctx.arc(hx + 4, hy - 3, 2.4, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(190,232,255,0.9)';
  ctx.beginPath(); ctx.arc(hx - 8, hy + 3, 2.2, 0, TAU); ctx.fill();
  // 尾
  ctx.strokeStyle = '#E8B23A'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-38, -24);
  ctx.quadraticCurveTo(-60 - Math.sin(t * 2) * 8, -34, -56 - Math.sin(t * 2) * 10, -54);
  ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 铁链
  if (chained) {
    ctx.strokeStyle = '#9AA4AE'; ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-30, -4); ctx.quadraticCurveTo(0, 8, 34, 2);
    ctx.stroke();
    ctx.fillStyle = '#C8D2DC';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.arc(i * 16, -2 + Math.abs(i) * 2, 5.4, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#6A747E'; ctx.lineWidth = 1.4; ctx.stroke();
    }
  }
  ctx.restore();
}

/* ---------------- 终点：铁笼里的老虎（goalKind: tiger） ---------------- */
function drawTigerGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 320 || x + w < -320) return;
  const cx = x + w / 2, by = y + h;
  // 阴冷光（妖法的青气）
  const gl = ctx.createRadialGradient(cx, by - 120, 12, cx, by - 120, 210);
  gl.addColorStop(0, `rgba(140,190,220,${0.24 + Math.sin(t * 2) * 0.07})`);
  gl.addColorStop(1, 'rgba(120,170,210,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 230, by - 330, 460, 370);
  // 铁笼
  ctx.strokeStyle = '#5A6470'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 96, by); ctx.lineTo(cx - 96, by - 150);
  ctx.moveTo(cx + 96, by); ctx.lineTo(cx + 96, by - 150);
  ctx.moveTo(cx - 96, by - 150); ctx.lineTo(cx + 96, by - 150);
  ctx.stroke();
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(cx + i * 28, by - 150);
    ctx.lineTo(cx + i * 28, by - 6);
    ctx.stroke();
  }
  ctx.fillStyle = '#3A4048';
  ctx.fillRect(cx - 104, by - 8, 208, 10);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(cx - 104, by - 8, 208, 10);
  // 老虎（关在笼中）
  drawTiger(ctx, cx - 20, by - 14, t, 2.4, true);
  // 笼上的符纸（妖法）
  ctx.save();
  ctx.translate(cx + 30, by - 160);
  ctx.rotate(-0.06 + Math.sin(t * 1.4) * 0.03);
  oRR(ctx, -26, -20, 52, 40, 3, '#F6E6B0', '#B8742E', 1.8);
  ctx.fillStyle = '#8A2A20';
  ctx.font = `700 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('虎', 0, -4);
  ctx.font = `600 9px ${FONT}`;
  ctx.fillText('敕令', 0, 10);
  ctx.restore();
  // 笼底影
  ctx.fillStyle = 'rgba(0,0,0,0.24)';
  ctx.beginPath(); ctx.ellipse(cx, by + 2, 108, 12, 0, 0, TAU); ctx.fill();
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'tiger') {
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
    if (e.x + e.w < cam - 320 || e.x > cam + W + 320) continue;
    drawTigerGoal(ctx, e, t, cam);
  }
}

/* ---------------- 配角：驸马相（黄袍怪所化俊俏男子） ---------------- */
function drawSonInLaw(ctx, x, y, t, s = 2.5) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 驸马锦袍（白底绿缘）
  const rg = ctx.createLinearGradient(0, -44, 0, 0);
  rg.addColorStop(0, '#F4F2E8'); rg.addColorStop(0.6, '#D8DCCC'); rg.addColorStop(1, '#A8B49E');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-15, -32, -7, -44);
  ctx.lineTo(7, -44); ctx.quadraticCurveTo(15, -32, 12, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.strokeStyle = '#2E7A5A'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(-8, -42); ctx.quadraticCurveTo(0, -30, 8, -42); ctx.stroke();
  // 头（俊俏 + 乌纱帽）
  sph(ctx, 0, -52, 8.6, 9, '#FFF0DE', '#F6D6BC', '#D8AE92', INK, 1.3);
  ctx.fillStyle = '#22262E';
  ctx.beginPath();
  ctx.moveTo(-9, -56); ctx.quadraticCurveTo(0, -66, 9, -56);
  ctx.lineTo(8, -52); ctx.lineTo(-8, -52); ctx.closePath(); ctx.fill();
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.ellipse(sd * 13, -57, 6, 2.4, sd * 0.2, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-3.4, -52, 1.5, 0, TAU); ctx.arc(3.4, -52, 1.5, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#8A4A3A'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(0, -46, 2.6, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  // 袖中妖气（一丝黄光，暗示是假驸马）
  ctx.save();
  ctx.globalAlpha = 0.55 + Math.sin(t * 2.6) * 0.2;
  const gl = ctx.createRadialGradient(16, -26, 2, 16, -26, 30);
  gl.addColorStop(0, 'rgba(255,214,120,0.85)');
  gl.addColorStop(1, 'rgba(255,190,80,0)');
  ctx.fillStyle = gl;
  ctx.beginPath(); ctx.arc(16, -26, 30, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.restore();
}

/* ---------------- 序幕：驸马认亲 · 唐僧变虎 ---------------- */
function sceneSonInLaw(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A2038');
  g.addColorStop(0.34, '#4E3A54');
  g.addColorStop(0.66, '#C88A5A');
  g.addColorStop(1, '#231A14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  for (const px of [80, 240, 820, 950]) {
    ctx.fillStyle = '#A82E26';
    ctx.fillRect(px - 16, 110, 32, 360);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.strokeRect(px - 16, 110, 32, 360);
    ctx.fillStyle = '#E8B93A';
    ctx.fillRect(px - 20, 100, 40, 14);
  }
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3E3024';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 驸马（中，行礼，暗中施法）
  drawSonInLaw(ctx, 400, 470, t, 2.7);
  // 妖法黄光（从他袖中射向唐僧）
  ctx.save();
  ctx.globalAlpha = 0.5 + Math.sin(t * 4) * 0.22;
  const cg = ctx.createLinearGradient(430, 400, 780, 380);
  cg.addColorStop(0, 'rgba(255,220,120,0.9)');
  cg.addColorStop(1, 'rgba(255,200,90,0)');
  ctx.strokeStyle = cg; ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(432, 404);
  ctx.quadraticCurveTo(600, 350, 782, 386);
  ctx.stroke();
  ctx.restore();

  // 唐僧 → 正在变成老虎（半人半虎，用 alpha 交叉淡化）
  const mor = 0.62 + Math.sin(t * 1.2) * 0.18;   // 半人半虎，稳定可读
  ctx.save();
  ctx.globalAlpha = 1 - mor * 0.7;
  ctx.save();
  ctx.translate(760, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  ctx.restore();
  ctx.save();
  ctx.globalAlpha = 0.3 + mor * 0.7;
  drawTiger(ctx, 726, 470, t, 2.0, false);
  ctx.restore();
  // 变形光柱
  const pg = ctx.createRadialGradient(752, 372, 10, 752, 372, 150);
  pg.addColorStop(0, `rgba(255,236,160,${0.5 + Math.sin(t * 5) * 0.2})`);
  pg.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = pg;
  ctx.beginPath(); ctx.arc(752, 372, 150, 0, TAU); ctx.fill();

  // 国王（左，惊起）
  ctx.save();
  ctx.translate(200, 470); ctx.scale(2.5, 2.5);
  const pk = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pk.hero = { body: 'taizong' };
  pk.noSword = true;
  drawHeroBody(ctx, pk, t);
  ctx.restore();
  // 国王惊呼
  ctx.save();
  ctx.translate(176, 236);
  oRR(ctx, -86, -26, 172, 50, 13, 'rgba(255,252,238,0.94)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(44, 22); ctx.lineTo(68, 44); ctx.lineTo(24, 22);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.94)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('快！把这和尚拿下！', 0, 0);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.36 + i * 0.055) % 1;
    sparkle(ctx, 40 + (i * 137) % (W - 80), 40 + ph * 380, 2.4 + (i % 3), i % 2 ? '#FFF2C0' : '#FFE0A0');
  }
}

/* ---------------- 结局幕：白龙马化宫女行刺 ---------------- */
function sceneHorse(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#161E2C');
  g.addColorStop(0.34, '#33415A');
  g.addColorStop(0.68, '#7E8CA0');
  g.addColorStop(1, '#131A20');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 夜殿（两根柱 + 御水）
  ctx.fillStyle = '#222C40';
  ctx.fillRect(0, 330, W, H - 330);
  ctx.fillStyle = '#2E3A52';
  ctx.fillRect(0, 330, W, 6);
  for (const px of [110, 830]) {
    ctx.fillStyle = '#7A2A34';
    ctx.fillRect(px - 18, 40, 36, 300);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.strokeRect(px - 18, 40, 36, 300);
  }
  // 水池（御水）
  ctx.fillStyle = 'rgba(70,120,160,0.9)';
  ctx.beginPath();
  ctx.ellipse(560, 340, 260, 30, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(190,230,250,0.5)'; ctx.lineWidth = 3; ctx.stroke();

  ctx.save();
  ctx.translate(0, -74);

  // 白龙马（左，受伤卧地，化了一半 —— 马身 + 宫装）
  ctx.save();
  ctx.translate(300, 330);
  ctx.rotate(-0.16);
  ctx.scale(2.5, 2.5);
  const pd = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pd.hero = { body: 'dragon' };
  drawHeroBody(ctx, pd, t);
  ctx.restore();
  // 白马虚影（受伤时的原形）
  ctx.save();
  ctx.globalAlpha = 0.3 + Math.sin(t * 2) * 0.1;
  ctx.fillStyle = '#F4F8FF';
  ctx.beginPath();
  ctx.ellipse(230, 290, 54, 30, 0, 0, TAU);
  ctx.fill();
  ctx.beginPath(); ctx.arc(272, 262, 20, 0, TAU); ctx.fill();
  ctx.restore();
  // 伤口的血（几点红）
  ctx.fillStyle = 'rgba(200,54,46,0.85)';
  for (const [dx, dy, r] of [[330, 306, 5], [346, 316, 3.6], [318, 322, 3]]) {
    ctx.beginPath(); ctx.arc(dx, dy + Math.sin(t * 3 + dx) * 1.4, r, 0, TAU); ctx.fill();
  }
  // 白龙马话泡
  ctx.save();
  ctx.translate(300, 176);
  oRR(ctx, -118, -30, 236, 58, 13, 'rgba(255,252,238,0.94)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.94)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('师兄快去花果山请大师兄！', 0, -2);
  ctx.restore();

  // 黄袍怪（右，追上，钢刀带血）
  ctx.save();
  ctx.translate(760, 330);
  ctx.scale(2.6, 2.6);
  // 直接画黄袍怪主体（局部）
  ctx.restore();
  // 用 l27 的黄袍怪（不引入额外依赖，直接在此画简化版）
  ctx.save();
  ctx.translate(760, 330);
  const rg = ctx.createLinearGradient(-40, -140, 40, 0);
  rg.addColorStop(0, '#E8C23A'); rg.addColorStop(1, '#8A6210');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-46, 0); ctx.quadraticCurveTo(-54, -104, -26, -144);
  ctx.lineTo(26, -144); ctx.quadraticCurveTo(54, -104, 46, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 头（青靛脸 + 红须）
  ctx.fillStyle = '#5C7BA8';
  ctx.beginPath(); ctx.arc(0, -170, 30, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath();
  ctx.moveTo(-26, -160); ctx.quadraticCurveTo(-30, -108, 0, -84);
  ctx.quadraticCurveTo(30, -108, 26, -160);
  ctx.quadraticCurveTo(0, -150, -26, -160);
  ctx.closePath(); ctx.fill();
  // 眼 + 金冠
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.arc(-11, -176, 6, 0, TAU); ctx.arc(11, -176, 6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-30, -196); ctx.quadraticCurveTo(0, -238, 30, -196);
  ctx.lineTo(22, -188); ctx.lineTo(-22, -188); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 钢刀（带血）
  ctx.save();
  ctx.translate(52, -72);
  ctx.rotate(0.2);
  ctx.strokeStyle = INK; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 16); ctx.lineTo(0, -130); ctx.stroke();
  ctx.strokeStyle = '#B8C4D2'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(0, 12); ctx.lineTo(0, -126); ctx.stroke();
  ctx.strokeStyle = 'rgba(200,54,46,0.9)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-2, -70); ctx.lineTo(2, -110); ctx.stroke();
  ctx.restore();
  ctx.restore();

  ctx.restore();

  // 冷雾 + 星屑
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#DCF0FF' : '#FFFFFF');
  }
}

export const art = {
  ...BX,
  name: 'bianhu',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...BX.scenes,
    soninlaw: sceneSonInLaw,
    horse: sceneHorse,
  },
};
