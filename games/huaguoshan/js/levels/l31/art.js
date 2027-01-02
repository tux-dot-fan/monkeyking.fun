// ============================================================
//  levels/l31/art.js —— 30-2 · 宝象国变虎（theme: bianhu，基于 l29 baoxiang 派生）
//  金殿前的铁笼：被变成老虎的唐僧（goalKind: tiger）
//  两幕：驸马认亲·唐僧变虎 / 白龙马化宫女行刺
// ============================================================
import { art as BX, drawKing, drawOfficial } from '../l29/art.js';
import { drawHuangpao } from '../l27/art.js';
import { getLang } from '../../i18n.js';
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
/* 名牌 / 气泡 */
function namePlate31(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(30,20,20,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble31(ctx, x, y, lines2, tailX, fs) {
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
  ctx.strokeStyle = 'rgba(130,90,40,0.75)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,251,240,0.94)'; ctx.fill();
  ctx.fillStyle = '#2A1A10';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 金殿底景 */
function hallBg31(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A2038');
  g.addColorStop(0.36, '#4A3C56');
  g.addColorStop(0.68, '#D8A874');
  g.addColorStop(1, '#1E1812');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  for (const px of [96, 250, 1030, 1184]) {
    const cg = ctx.createLinearGradient(px - 20, 0, px + 20, 0);
    cg.addColorStop(0, '#7A1E18'); cg.addColorStop(0.4, '#C8362E'); cg.addColorStop(1, '#6A1812');
    ctx.fillStyle = cg;
    ctx.fillRect(px - 20, 150, 40, 300);
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px - 24, 150, 48, 12);
    ctx.fillRect(px - 24, 430, 48, 12);
  }
  ctx.fillStyle = '#3A2A1E';
  ctx.fillRect(0, 424, W, H - 424);
  // 匾
  ctx.save();
  ctx.translate(640, 214);
  oRR(ctx, -108, -26, 216, 52, 6, '#1E3A2E', '#E8C45A', 3);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `800 26px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '宝 象 国' : 'BAOXIANG', 0, 2);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 假驸马（俊俏驸马装扮：束发金冠 + 白面朱唇 + 锦袍 + 折扇 + 袖中妖光） */
function drawSonInLaw(ctx, x, y, t, s = 2.5) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.6) * 0.6);
  // 影
  ctx.fillStyle = 'rgba(0,0,0,0.26)';
  ctx.beginPath(); ctx.ellipse(0, 1, 15, 4, 0, 0, TAU); ctx.fill();
  // 锦袍（白底 + 绿缘 + 金纹）
  const rg = ctx.createLinearGradient(0, -46, 0, 0);
  rg.addColorStop(0, '#FFFFFF'); rg.addColorStop(0.55, '#DCE4D2'); rg.addColorStop(1, '#A2B098');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-13, 0); ctx.quadraticCurveTo(-17, -32, -8, -46);
  ctx.lineTo(8, -46); ctx.quadraticCurveTo(17, -32, 13, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 交领 + 绿缘
  ctx.strokeStyle = '#2E7A5A'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(-9, -44); ctx.quadraticCurveTo(0, -30, 9, -44); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -32); ctx.lineTo(0, 0); ctx.stroke();
  // 金纹（团花）
  ctx.fillStyle = 'rgba(214,166,52,0.85)';
  for (const [gx2, gy2] of [[-6, -20], [6, -20], [0, -10]]) {
    ctx.beginPath(); ctx.arc(gx2, gy2, 2.4, 0, TAU); ctx.fill();
  }
  // 玉带
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-13, -28, 26, 4.6);
  ctx.strokeStyle = 'rgba(120,90,20,0.85)'; ctx.lineWidth = 1; ctx.strokeRect(-13, -28, 26, 4.6);
  // 袖（双袖）
  ctx.fillStyle = '#F4F8EE';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 8, -44);
    ctx.quadraticCurveTo(sd * 21, -38, sd * 20, -20);
    ctx.quadraticCurveTo(sd * 12, -24, sd * 9, -34);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(60,80,60,0.75)'; ctx.lineWidth = 1.1; ctx.stroke();
  }
  // 头（白面）
  sph(ctx, 0, -55, 9, 9.6, '#FFF4E8', '#FAE0C8', '#E2B99E', INK, 1.4);
  // 发（乌黑，束发 + 金冠）
  ctx.fillStyle = '#20222A';
  ctx.beginPath();
  ctx.arc(0, -60, 9.2, Math.PI, 0);
  ctx.quadraticCurveTo(4, -58, 0, -57.4);
  ctx.quadraticCurveTo(-4, -58, -9.2, -60);
  ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -70, 4.4, 0, TAU); ctx.fill();
  // 金冠 + 红缨
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-8, -66); ctx.quadraticCurveTo(0, -76, 8, -66);
  ctx.lineTo(6, -64); ctx.lineTo(-6, -64); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(110,80,10,0.85)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.arc(0, -74, 2, 0, TAU); ctx.fill();
  // 剑眉（斜挑）
  ctx.strokeStyle = '#241E1E'; ctx.lineWidth = 1.5; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-7, -59.4); ctx.lineTo(-2.4, -60.6);
  ctx.moveTo(7, -59.4); ctx.lineTo(2.4, -60.6);
  ctx.stroke();
  // 眼（白 + 瞳 + 高光）
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.ellipse(-4, -55.4, 2.3, 1.9, 0, 0, TAU); ctx.ellipse(4, -55.4, 2.3, 1.9, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#241E1E';
  ctx.beginPath(); ctx.arc(-4, -55.2, 1.4, 0, TAU); ctx.arc(4, -55.2, 1.4, 0, TAU); ctx.fill();
  // 鼻 + 朱唇 + 腮
  ctx.strokeStyle = 'rgba(160,110,80,0.6)'; ctx.lineWidth = 0.9;
  ctx.beginPath(); ctx.moveTo(-0.8, -52); ctx.quadraticCurveTo(0, -51, 0.8, -52); ctx.stroke();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.ellipse(0, -49.4, 2.4, 1.2, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,150,150,0.35)';
  ctx.beginPath(); ctx.arc(-6.4, -52, 2, 0, TAU); ctx.arc(6.4, -52, 2, 0, TAU); ctx.fill();
  // 折扇（右手，轻摇）
  ctx.save();
  ctx.translate(16, -30);
  ctx.rotate(-0.24 + Math.sin(t * 1.8) * 0.12);
  ctx.fillStyle = '#FBF6E8';
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(-8, -15); ctx.lineTo(2, -18); ctx.lineTo(9, -13);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,70,40,0.85)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.restore();
  // 袖中妖光（一丝黄光，暗示是假驸马）
  ctx.save();
  ctx.globalAlpha = 0.75 + Math.sin(t * 2.6) * 0.2;
  const gl = ctx.createRadialGradient(-14, -30, 2, -14, -30, 26);
  gl.addColorStop(0, 'rgba(255,214,120,0.95)');
  gl.addColorStop(1, 'rgba(255,190,80,0)');
  ctx.fillStyle = gl;
  ctx.beginPath(); ctx.arc(-14, -30, 26, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.restore();
}

/* 白马（白龙马原形，可带腿伤） */
function drawWhiteHorse(ctx, x, y, t, s = 2.0, wounded = true) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.5) * 0.8);
  // 影
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(0, 1, 34, 7, 0, 0, TAU); ctx.fill();
  // 身
  const bg = ctx.createLinearGradient(0, -46, 0, -6);
  bg.addColorStop(0, '#FFFFFF'); bg.addColorStop(1, '#C4D4E8');
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.ellipse(-4, -28, 30, 18, -0.06, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 四腿
  ctx.fillStyle = '#EAF2FF';
  for (const [lx, lw, lh] of [[-26, 8, 26], [-14, 8, 26], [8, 8, 26], [20, 8, 26]]) {
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(lx - lw / 2, -12, lw, lh, 3) : ctx.rect(lx - lw / 2, -12, lw, lh);
    ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  }
  // 蹄
  ctx.fillStyle = '#3A3A46';
  for (const lx of [-26, -14, 8, 20]) {
    ctx.fillRect(lx - 4.4, 9, 8.8, 4.6);
  }
  // 颈 + 头
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(16, -38); ctx.quadraticCurveTo(30, -52, 38, -62);
  ctx.lineTo(30, -66); ctx.quadraticCurveTo(20, -52, 8, -42);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(38, -64, 10, 12, 0.5, 0, TAU); ctx.fill();
  ctx.stroke();
  // 耳 + 眼
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.moveTo(36, -74); ctx.lineTo(40, -84); ctx.lineTo(44, -72); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#1E1E24';
  ctx.beginPath(); ctx.arc(40, -66, 2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(40.6, -66.6, 0.7, 0, TAU); ctx.fill();
  // 鼻息
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  for (let i = 0; i < 2; i++) {
    const ph = (t * 0.8 + i * 0.5) % 1;
    ctx.beginPath();
    ctx.arc(48 + ph * 8, -58 + ph * 4, 2 + ph * 2, 0, TAU);
    ctx.fill();
  }
  // 鬃毛 + 尾（飘）
  ctx.strokeStyle = '#DCE8FA'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(20, -44); ctx.quadraticCurveTo(26, -52, 30, -58); ctx.stroke();
  ctx.strokeStyle = '#F4F8FF'; ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-32, -32);
  ctx.quadraticCurveTo(-50 - Math.sin(t * 2) * 4, -40, -46 - Math.sin(t * 2) * 5, -62);
  ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-32, -32);
  ctx.quadraticCurveTo(-50 - Math.sin(t * 2) * 4, -40, -46 - Math.sin(t * 2) * 5, -62);
  ctx.stroke();
  // 腿伤（前腿刀伤 + 血）
  if (wounded) {
    ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(4, -6); ctx.lineTo(12, 2); ctx.stroke();
    ctx.fillStyle = 'rgba(200,54,46,0.9)';
    for (const [dx, dy, r] of [[10, 10, 3], [14, 16, 2.2], [8, 24, 2]]) {
      ctx.beginPath(); ctx.arc(dx, dy + Math.sin(t * 3 + dx) * 1.2, r, 0, TAU); ctx.fill();
    }
  }
  ctx.restore();
}

/* ---------------- 序幕：驸马认亲 · 唐僧变虎 ---------------- */
function sceneSonInLaw(ctx, t, prog) {
  hallBg31(ctx, t);

  /* ---- 百官（两侧，惊惶） ---- */
  drawOfficial(ctx, 330, 424, t, 1.6, '#4A5E8A', 1);
  drawOfficial(ctx, 404, 424, t + 0.3, 1.6, '#6A3A5A', 1);
  drawOfficial(ctx, 1000, 424, t + 0.6, 1.6, '#3A6A4A', 1);

  /* ---- 唐僧 → 猛虎（已变完：铁链 + 掉落的僧帽与锡杖） ---- */
  // 变形余辉
  const pg = ctx.createRadialGradient(742, 330, 10, 742, 330, 130);
  pg.addColorStop(0, `rgba(255,236,160,${0.4 + Math.sin(t * 5) * 0.16})`);
  pg.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = pg;
  ctx.beginPath(); ctx.arc(742, 330, 130, 0, TAU); ctx.fill();
  drawTiger(ctx, 742, 424, t, 1.72, true);
  namePlate31(ctx, 742, 300, '唐僧所变 · 斑斓猛虎', 'THE MONK, NOW A TIGER', 12);
  // 掉落的僧帽（证明是唐僧）
  ctx.save();
  ctx.translate(852, 408);
  ctx.rotate(0.3);
  ctx.fillStyle = '#B8322A';
  ctx.beginPath();
  ctx.ellipse(0, 0, 15, 8, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(60,20,14,0.9)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-15, -2, 30, 3.4);
  ctx.restore();
  // 倒地的锡杖
  ctx.save();
  ctx.translate(886, 418);
  ctx.rotate(-0.18);
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(30, -2); ctx.stroke();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-28, 0); ctx.lineTo(28, -2); ctx.stroke();
  ctx.restore();

  /* ---- 假驸马（中左，指认） ---- */
  drawSonInLaw(ctx, 322, 424, t, 1.9);
  namePlate31(ctx, 322, 244, '俊俏驸马 · 实为黄袍怪', 'THE HANDSOME SON-IN-LAW', 12);
  bubble31(ctx, 300, 318, getLang() === 'zh'
    ? ['陛下！这和尚', '是个老虎精！']
    : ['Your Majesty! That monk', 'is a tiger spirit!'], 322, 12);

  /* ---- 袖中妖光：自驸马袖口射向猛虎 ---- */
  ctx.save();
  ctx.globalAlpha = 0.45 + Math.sin(t * 4) * 0.18;
  const cg = ctx.createLinearGradient(300, 370, 700, 350);
  cg.addColorStop(0, 'rgba(255,220,120,0.85)');
  cg.addColorStop(1, 'rgba(255,200,90,0)');
  ctx.strokeStyle = cg; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(296, 372);
  ctx.quadraticCurveTo(500, 340, 690, 356);
  ctx.stroke();
  ctx.restore();

  /* ---- 国王（右，惊起后退） ---- */
  drawKing(ctx, 962, 424, t, 1.44, { reading: false, wet: false });
  namePlate31(ctx, 962, 250, '宝象国国王 · 大惊', 'THE KING, STARTLED', 12);
  bubble31(ctx, 1010, 316, getLang() === 'zh'
    ? ['快！把这和尚拿下！']
    : ['Seize that monk at once!'], 962, 12);
  // 惊汗
  for (let i = 0; i < 2; i++) {
    const ph = (t * 1.1 + i * 0.5) % 1;
    ctx.fillStyle = `rgba(190,232,255,${0.9 * (1 - ph * 0.5)})`;
    ctx.beginPath();
    ctx.ellipse(988 + i * 12, 288 + ph * 18, 3.2, 5.2, 0.3, 0, TAU);
    ctx.fill();
  }

  /* ---- 题板 ---- */
  ctx.save();
  ctx.translate(512, 210);
  oRR(ctx, -160, -16, 320, 32, 6, 'rgba(24,14,18,0.86)', '#E8C45A', 1.8);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '驸马认亲 · 指僧为虎 · 铁链锁笼' : 'THE SON-IN-LAW ACCUSES — MONK TO TIGER', 0, 1);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 金屑 ---- */
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.36 + i * 0.055) % 1;
    sparkle(ctx, 40 + (i * 137) % (W - 80), 190 + ph * 220, 2.2 + (i % 3), i % 2 ? '#FFF2C0' : '#FFE0A0');
  }
}

/* ---------------- 结局幕：白龙马救师（行刺未成，逃回御水河） ---------------- */
function sceneHorse(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#161E2C');
  g.addColorStop(0.34, '#33415A');
  g.addColorStop(0.68, '#7E8CA0');
  g.addColorStop(1, '#131A20');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 夜殿红柱 + 月
  ctx.fillStyle = '#F0F4FF';
  ctx.beginPath(); ctx.arc(118, 226, 26, 0, TAU); ctx.fill();
  for (const px of [60, 640]) {
    ctx.fillStyle = '#7A2A34';
    ctx.fillRect(px - 18, 200, 36, 224);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(px - 18, 200, 36, 224);
  }
  // 地面
  ctx.fillStyle = '#1C2534';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#2A3648';
  ctx.fillRect(0, 424, W, 5);
  // 御水河（水池，右侧 + 涟漪）
  ctx.save();
  ctx.fillStyle = 'rgba(70,120,160,0.92)';
  ctx.beginPath(); ctx.ellipse(1010, 434, 250, 34, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(190,230,250,0.6)'; ctx.lineWidth = 3; ctx.stroke();
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.6 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(210,240,255,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(1010, 430, 40 + ph * 150, 8 + ph * 24, 0, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();
  namePlate31(ctx, 1050, 372, '御水河', 'THE JADE RIVER', 12);

  /* ---- 宫女衣与酒壶（行刺未成的痕迹，扔在地上） ---- */
  ctx.save();
  ctx.translate(478, 418);
  ctx.rotate(-0.16);
  ctx.fillStyle = '#E4CDE8';
  ctx.beginPath();
  ctx.moveTo(-26, 0); ctx.quadraticCurveTo(-20, -20, 0, -22);
  ctx.quadraticCurveTo(22, -20, 28, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(70,50,90,0.85)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-24, -3); ctx.quadraticCurveTo(0, 3, 26, -3); ctx.stroke();
  ctx.restore();
  // 酒壶（倒下，酒洒）
  ctx.save();
  ctx.translate(548, 412);
  ctx.rotate(1.35);
  ctx.fillStyle = '#C8A254';
  ctx.beginPath();
  ctx.moveTo(-10, 0); ctx.quadraticCurveTo(-14, -18, -6, -24);
  ctx.lineTo(6, -24); ctx.quadraticCurveTo(14, -18, 10, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(60,40,12,0.9)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#A8322A'; ctx.fillRect(-7, -30, 14, 6);
  ctx.restore();
  ctx.fillStyle = 'rgba(230,205,140,0.55)';
  ctx.beginPath(); ctx.ellipse(586, 416, 22, 5, 0, 0, TAU); ctx.fill();
  namePlate31(ctx, 512, 384, '宫女衣 · 酒壶', 'MAID\'S DRESS & WINE POT', 11);

  /* ---- 白龙马（左，腿伤，化回原形逃回） ---- */
  drawWhiteHorse(ctx, 300, 424, t, 1.85, true);
  namePlate31(ctx, 300, 300, '白龙马 · 腿上着了一刀', 'THE WHITE HORSE, WOUNDED', 12);
  bubble31(ctx, 268, 226, getLang() === 'zh'
    ? ['师兄快去花果山，', '请大师兄来！']
    : ['Brother! Go to Flower-Fruit', 'Mountain — fetch our brother!'], 300, 12);

  /* ---- 黄袍怪（中右，提钢刀追来） ---- */
  drawHuangpao(ctx, 726, 424, t, 2.0);
  namePlate31(ctx, 726, 250, '黄袍怪 · 钢刀带血', 'THE FIEND, BLADE BLOODIED', 12);
  bubble31(ctx, 762, 318, getLang() === 'zh'
    ? ['哪里走！']
    : ['Where do you think you\'re going?'], 726, 12);

  /* ---- 八戒（右后，赶来） ---- */
  ctx.save();
  ctx.translate(936, 424);
  ctx.scale(1.62, 1.62);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' }; pb.noSword = true; pb.blink = 0;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate31(ctx, 936, 318, '猪八戒', 'BAJIE', 13);

  /* ---- 题板 ---- */
  ctx.save();
  ctx.translate(500, 320);
  oRR(ctx, -168, -15, 336, 30, 5, 'rgba(10,14,20,0.82)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh'
    ? '白龙马化宫女行刺 · 反被砍伤 · 逃回御水河'
    : 'The dragon-horse tried a maid\'s disguise — and was cut down', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 冷星屑 ---- */
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 190 + ph * 220, 2.2 + (i % 3), i % 2 ? '#DCF0FF' : '#FFFFFF');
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
