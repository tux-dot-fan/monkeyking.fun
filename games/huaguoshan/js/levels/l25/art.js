// ============================================================
//  levels/l23/art.js —— 27-1 · 白虎岭（theme: baigujing，基于 mountain 派生）
//  白骨岭：荒山枯骨、白骨洞（goalKind: cave）
//  两幕：白骨精三变（村姑/老妇/老翁）/ 唐僧写贬书逐悟空
// ============================================================
import { art as MT } from '../l1/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 背景：荒岭阴云 + 白骨幡 + 飘骨 ---------------- */
function drawBaiguBg(ctx, t, camX) {
  MT.drawBackground(ctx, t, camX);
  // 阴冷套色（去暖色）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(60,74,92,0.5)');
  g.addColorStop(0.45, 'rgba(90,104,112,0.34)');
  g.addColorStop(1, 'rgba(28,34,32,0.5)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 阴云（两条横向缓慢移动）
  for (let i = 0; i < 2; i++) {
    const cx = ((i * 760 - camX * 0.25 + t * 10) % (W + 900) + W + 900) % (W + 900) - 450;
    ctx.fillStyle = `rgba(120,132,146,${0.3 + i * 0.06})`;
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      ctx.ellipse(cx + k * 110, 96 + i * 46 + Math.sin(t * 0.6 + k + i) * 6, 96, 30, 0, 0, TAU);
      ctx.fill();
    }
  }
  // 远山枯树剪影
  for (let i = 0; i < 5; i++) {
    const tx2 = ((i * 268 - camX * 0.45) % (W + 300) + W + 300) % (W + 300) - 150;
    ctx.strokeStyle = 'rgba(34,40,38,0.7)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(tx2, 420); ctx.quadraticCurveTo(tx2 - 10, 350, tx2 + 4, 306); ctx.stroke();
    for (const [dx, dy] of [[-34, 320], [30, 300], [-16, 278]]) {
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(tx2 + 2, 330); ctx.lineTo(tx2 + dx, dy); ctx.stroke();
    }
  }
  // 白骨幡（远近各有，极缓摆动）
  for (let i = 0; i < 5; i++) {
    const px = ((i * 233 - camX * 0.7) % (W + 200) + W + 200) % (W + 200) - 100;
    const sway = Math.sin(t * 0.9 + i) * 8;
    ctx.strokeStyle = '#5A5A52'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(px, 430); ctx.lineTo(px, 250); ctx.stroke();
    ctx.fillStyle = 'rgba(226,226,214,0.8)';
    ctx.beginPath();
    ctx.moveTo(px, 256);
    ctx.quadraticCurveTo(px + 26 + sway, 288, px + 10 + sway, 320);
    ctx.quadraticCurveTo(px + 2 + sway, 300, px, 296);
    ctx.closePath(); ctx.fill();
    // 幡顶小骷髅
    ctx.fillStyle = '#F2EEE0';
    ctx.beginPath(); ctx.arc(px, 244, 8, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(70,64,50,0.7)'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = '#3A3028';
    ctx.beginPath(); ctx.arc(px - 2.6, 243, 1.8, 0, TAU); ctx.arc(px + 2.6, 243, 1.8, 0, TAU); ctx.fill();
  }
  // 飘浮的骨粉
  for (let i = 0; i < 16; i++) {
    const px = ((i * 137 - camX * 0.5 + Math.sin(t * 0.8 + i) * 26) % (W + 90) + W + 90) % (W + 90) - 45;
    const py = ((i * 91 + t * (18 + (i % 4) * 8)) % (H + 20)) - 10;
    ctx.fillStyle = `rgba(236,236,224,${0.2 + (i % 3) * 0.06})`;
    ctx.beginPath(); ctx.arc(px, py, 1.8 + (i % 3), 0, TAU); ctx.fill();
  }
}

/* ---------------- 终点：白骨洞（goalKind: cave） ---------------- */
export function drawSkull(ctx, x, y, r, rot = 0) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = '#F2EEE0';
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(66,60,48,0.75)'; ctx.lineWidth = Math.max(1, r * 0.1); ctx.stroke();
  // 颌
  ctx.fillStyle = '#EDE8D8';
  ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-r * 0.55, r * 0.6, r * 1.1, r * 0.5, r * 0.2) : ctx.rect(-r * 0.55, r * 0.6, r * 1.1, r * 0.5);
  ctx.fill(); ctx.stroke();
  // 眼窝
  ctx.fillStyle = '#2A241E';
  ctx.beginPath();
  ctx.ellipse(-r * 0.36, -r * 0.12, r * 0.24, r * 0.28, 0.1, 0, TAU);
  ctx.ellipse(r * 0.36, -r * 0.12, r * 0.24, r * 0.28, -0.1, 0, TAU);
  ctx.fill();
  // 鼻
  ctx.beginPath();
  ctx.moveTo(0, r * 0.1); ctx.lineTo(-r * 0.12, r * 0.34); ctx.lineTo(r * 0.12, r * 0.34);
  ctx.closePath(); ctx.fill();
  // 齿缝
  ctx.strokeStyle = 'rgba(60,54,42,0.65)'; ctx.lineWidth = Math.max(0.8, r * 0.07);
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * r * 0.2, r * 0.66); ctx.lineTo(i * r * 0.2, r * 1.04);
    ctx.stroke();
  }
  ctx.restore();
}

function drawCaveGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 400 || x + w < -400) return;
  const cx = x + w / 2, by = y + h;

  // 岩山（白骨洞所在）
  const rg = ctx.createLinearGradient(0, by - 420, 0, by);
  rg.addColorStop(0, '#6A6E6A'); rg.addColorStop(0.55, '#454A46'); rg.addColorStop(1, '#232724');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(cx - 260, by);
  ctx.quadraticCurveTo(cx - 180, by - 260, cx - 40, by - 400);
  ctx.quadraticCurveTo(cx + 110, by - 280, cx + 250, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();

  // 洞（黑），洞内幽绿光
  ctx.fillStyle = '#08090C';
  ctx.beginPath();
  ctx.ellipse(cx + 6, by - 120, 76, 96, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = '#3A3E3A'; ctx.lineWidth = 6; ctx.stroke();
  const ig = ctx.createRadialGradient(cx + 6, by - 100, 6, cx + 6, by - 100, 100);
  ig.addColorStop(0, `rgba(120,220,150,${0.4 + Math.sin(t * 2) * 0.12})`);
  ig.addColorStop(1, 'rgba(90,200,130,0)');
  ctx.fillStyle = ig;
  ctx.beginPath(); ctx.ellipse(cx + 6, by - 100, 70, 90, 0, 0, TAU); ctx.fill();
  // 幽绿眼（洞里）
  ctx.save();
  ctx.globalAlpha = 0.5 + Math.sin(t * 2.4) * 0.3;
  ctx.fillStyle = '#9BF08A';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(cx + 6 + sd * 14, by - 128, 5, 3.2, 0, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  // 洞口骨拱（两串骷髅 + 门楣骷髅）
  for (let i = 0; i < 5; i++) {
    const a = Math.PI * (0.12 + i * 0.19);
    drawSkull(ctx, cx + 6 + Math.cos(a) * 86, by - 120 - Math.sin(a) * 104, 15, (i - 2) * 0.1);
  }
  drawSkull(ctx, cx + 6, by - 236, 22, 0);
  // 两侧立骨柱
  for (const sd of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      drawSkull(ctx, cx + 6 + sd * (104 + i * 3), by - 26 - i * 30, 13, sd * 0.12);
    }
  }
  // 匾「白骨洞」
  oRR(ctx, cx - 72, by - 286, 144, 42, 5, '#14120F', '#C6C2A6', 2.6);
  ctx.fillStyle = '#EDE8D0';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('白 骨 洞', cx, by - 265);
  // 洞口骨堆
  ctx.fillStyle = '#DAD6C6';
  for (const [dx, dy, r] of [[-96, -6, 12], [-70, -2, 9], [104, -4, 10], [76, 0, 8], [-30, 2, 7], [36, 2, 7]]) {
    ctx.beginPath(); ctx.arc(cx + dx, by + dy, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(66,60,48,0.6)'; ctx.lineWidth = 1.2; ctx.stroke();
  }
  // 阴绿雾 + 幽光
  const gl = ctx.createRadialGradient(cx, by - 200, 20, cx, by - 200, 340);
  gl.addColorStop(0, `rgba(150,235,180,${0.18 + Math.sin(t * 2) * 0.05})`);
  gl.addColorStop(1, 'rgba(120,220,160,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 380, by - 560, 760, 600);
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.4 + i * 0.0625) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8;
    sparkle(ctx, cx - 160 + (i * 53) % 320, by - 40 - ph * 300, 2.4 + (i % 3), i % 2 ? '#DAFFE0' : '#FFF6D0');
    ctx.restore();
  }
}

function drawEntities(ctx, world, t) {
  const cave = world.level && world.level.goalKind === 'cave';
  if (!cave) { MT.drawEntities(ctx, world, t); return; }
  if (!world.player) { MT.drawEntities(ctx, world, t); return; }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  MT.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 400 || e.x > cam + W + 400) continue;
    drawCaveGoal(ctx, e, t, cam);
  }
}

/* ---------------- 白骨精三变（村姑/老妇/老翁）+ 白骨本体 ---------------- */
export function drawSkeletonWoman(ctx, x, y, t, s = 2.2, kind = 'girl') {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.5 + x * 0.01) * 0.6);
  // 衣（村姑: 淡青 / 老妇: 灰褐 / 老翁: 土黄）
  const robe = kind === 'girl' ? ['#BFE0D8', '#8AB8AE'] : kind === 'oldwoman' ? ['#8A8078', '#5E5650'] : ['#A89870', '#7A6A48'];
  const rg = ctx.createLinearGradient(0, -40, 0, 0);
  rg.addColorStop(0, robe[0]); rg.addColorStop(1, robe[1]);
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-11, 0); ctx.quadraticCurveTo(-14, -30, -6, -40);
  ctx.lineTo(6, -40); ctx.quadraticCurveTo(14, -30, 11, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  // 头（苍白 + 空洞眼）
  sph(ctx, 0, -50, 8.8, 9, '#F2F0E8', '#DCD8CC', '#B6B2A4', INK, 1.3);
  // 发/头巾
  ctx.fillStyle = kind === 'girl' ? '#221C1E' : '#6A6258';
  if (kind === 'girl') {
    ctx.beginPath(); ctx.arc(0, -55, 8.8, Math.PI, 0); ctx.fill();
    ctx.beginPath(); ctx.arc(-7, -58, 4.2, 0, TAU); ctx.arc(7, -58, 4.2, 0, TAU); ctx.fill();
    ctx.fillStyle = '#D8342C';
    ctx.beginPath(); ctx.arc(6, -64, 2.4, 0, TAU); ctx.fill();
  } else if (kind === 'oldwoman') {
    ctx.beginPath(); ctx.arc(0, -54, 9.2, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#C8362E';
    ctx.beginPath(); ctx.ellipse(0, -66, 9, 4, 0, 0, TAU); ctx.fill();
  } else {
    // 老翁：白发髻 + 白须
    ctx.beginPath(); ctx.arc(0, -57, 6, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(-8, -44); ctx.quadraticCurveTo(-7, -24, 0, -18);
    ctx.quadraticCurveTo(7, -24, 8, -44);
    ctx.quadraticCurveTo(0, -38, -8, -44);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(150,144,132,0.6)'; ctx.lineWidth = 1; ctx.stroke();
  }
  // 空洞眼（骷髅感）
  ctx.fillStyle = '#2A241E';
  ctx.beginPath();
  ctx.ellipse(-3.6, -50, 2.4, 2.8, 0, 0, TAU);
  ctx.ellipse(3.6, -50, 2.4, 2.8, 0, 0, TAU);
  ctx.fill();
  // 手（提篮/拐杖）
  if (kind === 'girl') {
    // 斋饭篮
    ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(16, -22, 8, Math.PI, 0); ctx.stroke();
    oRR(ctx, 8, -22, 17, 14, 3, '#C89A52', '#6A4A24', 1.3);
    ctx.fillStyle = '#F2C46A';
    ctx.beginPath(); ctx.ellipse(16, -22, 8, 4, 0, 0, TAU); ctx.fill();
  } else {
    ctx.strokeStyle = '#6A5A3A'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(15, 2); ctx.lineTo(18, -46); ctx.stroke();
    // 握住拐杖的手
    ctx.fillStyle = '#F2F0E8';
    ctx.beginPath(); ctx.arc(17, -34, 4, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  }
  ctx.restore();
}

/* 白骨本体（骷髅真身，骨光） */
export function drawBoneSpirit(ctx, x, y, t, s = 2.6, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.8) * 2);
  // 骨身（脊柱 + 肋骨）
  ctx.strokeStyle = '#F4F0E2'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -36); ctx.lineTo(0, -4); ctx.stroke();
  ctx.lineWidth = 3.6;
  for (let i = 0; i < 4; i++) {
    const yy = -32 + i * 8;
    ctx.beginPath();
    ctx.moveTo(-11, yy); ctx.quadraticCurveTo(0, yy + 5, 11, yy);
    ctx.stroke();
  }
  // 手臂
  ctx.beginPath(); ctx.moveTo(-8, -34); ctx.lineTo(-22, -16); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, -34); ctx.lineTo(22, -18); ctx.stroke();
  // 头骨
  drawSkull(ctx, 0, -48, 12, 0);
  // 幽绿眼火
  for (const sd of [-1, 1]) {
    const fy = -50 + Math.sin(t * 4 + sd) * 1.2;
    const g2 = ctx.createRadialGradient(sd * 4.4, fy, 1, sd * 4.4, fy, 9);
    g2.addColorStop(0, 'rgba(180,255,190,0.95)');
    g2.addColorStop(1, 'rgba(120,255,160,0)');
    ctx.fillStyle = g2;
    ctx.beginPath(); ctx.arc(sd * 4.4, fy, 9, 0, TAU); ctx.fill();
  }
  // 骨光
  const gl = ctx.createRadialGradient(0, -40, 6, 0, -40, 70);
  gl.addColorStop(0, 'rgba(170,255,190,0.3)');
  gl.addColorStop(1, 'rgba(150,255,180,0)');
  ctx.fillStyle = gl;
  ctx.beginPath(); ctx.arc(0, -40, 70, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 序幕：白骨精三变 ---------------- */
function sceneBian(ctx, t, prog) {
  // 荒山阴天
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E2630');
  g.addColorStop(0.34, '#4A5560');
  g.addColorStop(0.68, '#8A9298');
  g.addColorStop(1, '#1E2422');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 远山
  ctx.fillStyle = 'rgba(48,56,62,0.85)';
  ctx.beginPath();
  ctx.moveTo(0, 380);
  ctx.quadraticCurveTo(200, 236, 420, 366);
  ctx.quadraticCurveTo(660, 250, 900, 372);
  ctx.quadraticCurveTo(980, 330, W, 380);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

  // 地面
  ctx.fillStyle = '#252A26';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A403A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 三个「变化」（左到右：村姑、老妇、老翁）——半透明鬼影（同一妖的三变）
  drawSkeletonWoman(ctx, 210, 470, t, 2.3, 'girl');
  drawSkeletonWoman(ctx, 330, 470, t + 0.3, 2.3, 'oldwoman');
  drawSkeletonWoman(ctx, 450, 470, t + 0.6, 2.3, 'oldman');
  // 三变之间的虚线箭头（变化链）
  for (const [ax, bx] of [[248, 300], [368, 420]]) {
    ctx.strokeStyle = 'rgba(210,255,214,0.95)'; ctx.lineWidth = 4; ctx.setLineDash([9, 7]);
    ctx.beginPath(); ctx.moveTo(ax, 396); ctx.lineTo(bx, 396); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(210,255,214,0.95)';
    ctx.beginPath();
    ctx.moveTo(bx + 14, 396); ctx.lineTo(bx - 2, 388); ctx.lineTo(bx - 2, 404);
    ctx.closePath(); ctx.fill();
  }

  // 白骨本体（中右，半透明浮在三人之上）
  drawBoneSpirit(ctx, 610, 440, t, 3.0, 0.95);

  // 唐僧（右，合掌念经，不知是妖）
  ctx.save();
  ctx.translate(790, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 悟空（最右，举棒欲打，火眼金睛）
  ctx.save();
  ctx.translate(910, 470); ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: 0.4, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 火眼金睛（悟空眼部金光）
  ctx.save();
  ctx.globalAlpha = 0.7 + Math.sin(t * 3.4) * 0.2;
  const eg = ctx.createRadialGradient(936, 386, 2, 936, 386, 40);
  eg.addColorStop(0, 'rgba(255,236,140,0.9)');
  eg.addColorStop(1, 'rgba(255,200,80,0)');
  ctx.fillStyle = eg;
  ctx.beginPath(); ctx.arc(936, 386, 40, 0, TAU); ctx.fill();
  ctx.restore();

  ctx.restore();

  // 阴风 + 骨粉
  for (let i = 0; i < 18; i++) {
    const px = ((i * 157 + t * (46 + (i % 4) * 20)) % (W + 60)) - 30;
    const py = 140 + ((i * 79 + t * 22) % 260);
    ctx.fillStyle = `rgba(232,236,224,${0.16 + (i % 3) * 0.05})`;
    ctx.beginPath(); ctx.arc(px, py, 1.8 + (i % 3), 0, TAU); ctx.fill();
  }
}

/* ---------------- 结局幕：唐僧写贬书逐悟空 ---------------- */
function sceneExpel(ctx, t, prog) {
  // 黄昏离别（冷+暖交界）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#232B44');
  g.addColorStop(0.34, '#6A4A62');
  g.addColorStop(0.64, '#D8A868');
  g.addColorStop(1, '#231C16');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 远山
  ctx.fillStyle = 'rgba(44,38,52,0.8)';
  ctx.beginPath();
  ctx.moveTo(0, 360);
  ctx.quadraticCurveTo(240, 250, 480, 350);
  ctx.quadraticCurveTo(720, 262, W, 358);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

  // 地面
  ctx.fillStyle = '#2A2320';
  ctx.fillRect(0, 330, W, H - 330);
  ctx.fillStyle = '#3C322A';
  ctx.fillRect(0, 330, W, 6);

  ctx.save();
  ctx.translate(0, -74);

  // 唐僧（中，躬身写贬书→拜别）
  ctx.save();
  ctx.translate(470, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.globalAlpha = 0.95;
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 贬书（悬在空中，墨字「贬书」+ 朱印）
  ctx.save();
  ctx.translate(396, 240);
  ctx.rotate(-0.06 + Math.sin(t * 1.2) * 0.03);
  oRR(ctx, -70, -44, 140, 88, 4, '#FBF3DA', '#B8742E', 2.4);
  oRR(ctx, -78, -48, 14, 96, 3, '#C8A050', INK, 1.2);
  oRR(ctx, 64, -48, 14, 96, 3, '#C8A050', INK, 1.2);
  ctx.fillStyle = '#2A1A14';
  ctx.font = `800 26px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('贬 书', 0, -16);
  ctx.fillStyle = 'rgba(40,26,20,0.7)';
  ctx.font = `600 10px ${FONT}`;
  ctx.fillText('悟空屡教不改', 0, 12);
  ctx.fillText('即日逐回花果山', 0, 28);
  // 朱印（右下角，不压字）
  ctx.fillStyle = 'rgba(200,44,36,0.9)';
  ctx.beginPath(); ctx.arc(50, 30, 11, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FBEFE0';
  ctx.font = `700 11px ${FONT}`;
  ctx.fillText('贬', 50, 30);
  ctx.restore();

  // 悟空（右，跪拜拜别，不持棒 —— 棒横放在地）
  ctx.save();
  ctx.translate(726, 486);
  ctx.rotate(-0.34);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath(); ctx.ellipse(0, 4, 56, 10, 0, 0, TAU); ctx.fill();
  ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 金箍棒横放地上（悟空的棒）
  ctx.save();
  ctx.translate(786, 470);
  ctx.rotate(0.02);
  ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-66, 0); ctx.lineTo(66, 0); ctx.stroke();
  ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 5.4;
  ctx.beginPath(); ctx.moveTo(-64, 0); ctx.lineTo(64, 0); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-72, -7, 12, 14);
  ctx.fillRect(60, -7, 12, 14);
  ctx.restore();

  // 八戒 + 沙僧（左，挽留伸手）
  ctx.save();
  ctx.translate(210, 470); ctx.scale(2.3, 2.3);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  ctx.save();
  ctx.translate(330, 470); ctx.scale(2.3, 2.3);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' };
  drawHeroBody(ctx, ps, t);
  ctx.restore();

  // 空中一朵筋斗云（悟空将去又回望）
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  for (const [dx, r] of [[-30, 14], [0, 20], [32, 14]]) {
    ctx.beginPath(); ctx.arc(872 + dx, 190 + Math.sin(t * 1.4) * 4, r, 0, TAU); ctx.fill();
  }

  ctx.restore();

  // 落叶 + 冷尘
  for (let i = 0; i < 22; i++) {
    const px = ((i * 137 + t * (30 + (i % 4) * 14)) % (W + 80)) - 40;
    const py = ((i * 83 + t * (26 + (i % 3) * 12)) % (H + 30)) - 15;
    ctx.save();
    ctx.translate(px, py); ctx.rotate(t * 1.6 + i);
    ctx.globalAlpha = 0.6;
    ctx.fillStyle = i % 2 ? '#D8A850' : '#A88A48';
    ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}


/* ---------------- 序幕：第三变 · 白发老翁 ---------------- */
/* 名牌 / 气泡 */
function namePlate25(ctx, x, y, zh, en, fs) {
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
function bubble25(ctx, x, y, lines2, tailX, fs) {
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
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 白发老公公（白骨精三变）：佝偻 + 白须 + 佛珠 + 拐杖 + 念经 */
function drawOldMan25(ctx, x, y, t, s = 2.0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const bob = Math.sin(t * 1.7) * 0.9;
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(0, 2, 28, 6, 0, 0, TAU); ctx.fill();
  ctx.translate(0, bob);
  // 长袍（土黄灰，补丁）
  const rg = ctx.createLinearGradient(0, -46, 0, 0);
  rg.addColorStop(0, '#8E8A6E'); rg.addColorStop(1, '#4E4C3C');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-17, -44); ctx.quadraticCurveTo(-26, -20, -28, 0);
  ctx.lineTo(28, 0); ctx.quadraticCurveTo(26, -20, 17, -44);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(18,18,12,0.9)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 袍襟 + 腰带
  ctx.strokeStyle = 'rgba(40,36,20,0.8)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(0, 0); ctx.stroke();
  ctx.fillStyle = '#7A5A36';
  ctx.fillRect(-18, -26, 36, 6);
  ctx.strokeStyle = 'rgba(30,20,10,0.8)'; ctx.lineWidth = 1.1; ctx.strokeRect(-18, -26, 36, 6);
  // 补丁
  ctx.fillStyle = '#A8996E';
  ctx.fillRect(8, -14, 12, 10);
  ctx.strokeStyle = 'rgba(40,34,20,0.7)'; ctx.lineWidth = 1;
  ctx.strokeRect(8, -14, 12, 10);

  /* ---- 佝偻上身（左臂拄拐） ---- */
  ctx.save();
  ctx.translate(0, -44);
  ctx.rotate(0.3);
  ctx.translate(0, 44);
  // 背（驼起）
  ctx.fillStyle = '#9A957B';
  ctx.beginPath();
  ctx.moveTo(-14, -44);
  ctx.quadraticCurveTo(-30, -62, -15, -80);
  ctx.quadraticCurveTo(-2, -90, 10, -78);
  ctx.quadraticCurveTo(18, -64, 14, -44);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(18,18,12,0.9)'; ctx.lineWidth = 1.5; ctx.stroke();
  // 背影补丁/衣纹
  ctx.strokeStyle = 'rgba(60,54,36,0.6)'; ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-10, -56); ctx.quadraticCurveTo(-4, -66, 4, -62);
  ctx.stroke();
  // 头（前探）
  ctx.save();
  ctx.translate(6, -80);
  ctx.rotate(-0.18);
  // 头巾/发髻（白）
  ctx.fillStyle = '#F2F2EE';
  ctx.beginPath();
  ctx.arc(0, -2, 15.6, Math.PI * 0.98, Math.PI * 2.02);
  ctx.quadraticCurveTo(10, -12, 0, -10);
  ctx.quadraticCurveTo(-10, -12, -15.2, -3);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(60,60,54,0.85)'; ctx.lineWidth = 1.3; ctx.stroke();
  // 道髻
  ctx.fillStyle = '#E8E8E2';
  ctx.beginPath(); ctx.arc(0, -15, 5, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(60,60,54,0.85)'; ctx.lineWidth = 1.2; ctx.stroke();
  // 脸
  ctx.fillStyle = '#EBD2B4';
  ctx.beginPath(); ctx.ellipse(0, 2, 13.5, 14, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(60,42,26,0.95)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 白眉（长，下垂）
  ctx.strokeStyle = '#F6F6F2'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-9.6, -3.4); ctx.quadraticCurveTo(-6, -5.6, -2.2, -1.6);
  ctx.moveTo(9.6, -3.4); ctx.quadraticCurveTo(6, -5.6, 2.2, -1.6);
  ctx.stroke();
  // 眯眼（念经）
  ctx.strokeStyle = '#3A2A1E'; ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(-8.2, 1.2); ctx.quadraticCurveTo(-5.4, 0, -2.6, 1.2);
  ctx.moveTo(8.2, 1.2); ctx.quadraticCurveTo(5.4, 0, 2.6, 1.2);
  ctx.stroke();
  // 额纹 + 鱼尾纹
  ctx.strokeStyle = 'rgba(126,92,58,0.8)'; ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-7, -8); ctx.quadraticCurveTo(0, -10, 7, -8);
  ctx.moveTo(-6.4, -5.4); ctx.quadraticCurveTo(0, -7.2, 6.4, -5.4);
  ctx.moveTo(-11.8, 0.6); ctx.lineTo(-14, 1.4);
  ctx.moveTo(11.8, 0.6); ctx.lineTo(14, 1.4);
  ctx.stroke();
  // 白长须（垂到胸前）
  ctx.fillStyle = '#F6F6F2';
  ctx.beginPath();
  ctx.moveTo(-9, 6); ctx.quadraticCurveTo(-10, 26, 0, 34);
  ctx.quadraticCurveTo(10, 26, 9, 6);
  ctx.quadraticCurveTo(0, 12, -9, 6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(150,150,140,0.8)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.strokeStyle = 'rgba(180,180,170,0.7)'; ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-4, 9); ctx.quadraticCurveTo(-3, 22, -1, 30);
  ctx.moveTo(4, 9); ctx.quadraticCurveTo(3, 22, 1, 30);
  ctx.stroke();
  // 念经的嘴（开合）
  const mo = 1.6 + (Math.sin(t * 6) * 0.5 + 0.5) * 2.2;
  ctx.fillStyle = '#5A2A22';
  ctx.beginPath(); ctx.ellipse(0, 8.6, 3.4, mo, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.restore();

  /* ---- 前景：左手拄拐（弯头木拐）+ 右手举佛珠 ---- */
  // 拐
  ctx.save();
  ctx.translate(-30, 0);
  ctx.rotate(-0.08);
  ctx.strokeStyle = '#8A6A3E'; ctx.lineWidth = 5.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-2, -78); ctx.stroke();
  ctx.strokeStyle = '#8A6A3E'; ctx.lineWidth = 5.6;
  ctx.beginPath(); ctx.moveTo(-2, -78); ctx.quadraticCurveTo(6, -86, 14, -78); ctx.stroke();
  ctx.restore();
  // 左臂握拐
  ctx.strokeStyle = '#8E8A6E'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-10, -60); ctx.quadraticCurveTo(-24, -52, -30, -44); ctx.stroke();
  ctx.fillStyle = '#EBD2B4';
  ctx.beginPath(); ctx.ellipse(-30, -42, 7, 5.4, 0.2, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(70,50,28,0.85)'; ctx.lineWidth = 1.3; ctx.stroke();
  // 右臂举佛珠
  ctx.strokeStyle = '#9A957B'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(14, -58); ctx.quadraticCurveTo(28, -50, 32, -40); ctx.stroke();
  ctx.fillStyle = '#EBD2B4';
  ctx.beginPath(); ctx.arc(32, -37, 5, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(70,50,28,0.85)'; ctx.lineWidth = 1.2; ctx.stroke();
  // 佛珠（念珠串：绕成环 + 甩动）
  ctx.save();
  ctx.translate(34, -30);
  ctx.rotate(Math.sin(t * 1.6) * 0.12);
  const beads = 14;
  ctx.strokeStyle = 'rgba(120,90,40,0.9)'; ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let i = 0; i <= beads; i++) {
    const ang = (i / beads) * Math.PI * 2;
    const bx = Math.sin(ang) * 11;
    const by = -8 + Math.cos(ang) * 15;
    i ? ctx.lineTo(bx, by) : ctx.moveTo(bx, by);
  }
  ctx.stroke();
  for (let i = 0; i < beads; i++) {
    const ang = (i / beads) * Math.PI * 2;
    const bx = Math.sin(ang) * 11;
    const by = -8 + Math.cos(ang) * 15;
    ctx.fillStyle = i % 2 ? '#7A4A22' : '#94582A';
    ctx.beginPath(); ctx.arc(bx, by, 3.2, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(40,22,8,0.8)'; ctx.lineWidth = 0.9; ctx.stroke();
  }
  // 母珠（大珠 + 穗）
  ctx.fillStyle = '#C8A040';
  ctx.beginPath(); ctx.arc(0, 12, 4.6, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(60,40,10,0.85)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.strokeStyle = '#A8362E'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(0, 17); ctx.lineTo(0, 28); ctx.stroke();
  ctx.restore();
  ctx.restore();
}

function sceneOldman(ctx, t, prog) {
  /* ---- 白虎岭 · 黄昏 ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A222C');
  g.addColorStop(0.34, '#404C56');
  g.addColorStop(0.66, '#7E888E');
  g.addColorStop(1, '#1C2220');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远峰
  ctx.fillStyle = 'rgba(44,52,58,0.85)';
  ctx.beginPath();
  ctx.moveTo(-30, 416);
  ctx.lineTo(140, 244); ctx.lineTo(250, 352);
  ctx.lineTo(400, 220); ctx.lineTo(520, 356);
  ctx.lineTo(660, 236); ctx.lineTo(790, 352);
  ctx.lineTo(910, 230); ctx.lineTo(1054, 398);
  ctx.lineTo(1054, 440); ctx.lineTo(-30, 440);
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.05 + i * 0.33) % 1;
    ctx.fillStyle = `rgba(206,218,222,${0.12 - i * 0.02})`;
    ctx.beginPath();
    ctx.ellipse(160 + ph * 820, 330 + (i % 2) * 22, 150, 20, 0, 0, TAU);
    ctx.fill();
  }
  // 地面
  ctx.fillStyle = '#222A26';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#333F38';
  ctx.fillRect(0, 424, W, 5);
  ctx.strokeStyle = 'rgba(110,122,102,0.6)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 18; i++) {
    const gx = 18 + i * 58 + (i % 3) * 10;
    ctx.beginPath();
    ctx.moveTo(gx, 426);
    ctx.quadraticCurveTo(gx + 3, 416, gx + (i % 2 ? 8 : -6), 408 + (i % 3) * 3);
    ctx.stroke();
  }
  // 路上前两回留下的痕迹（骨堆 + 破衣一角，示意「一家三口」）
  ctx.save();
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = '#C6BC98';
  ctx.beginPath();
  ctx.moveTo(34, 414); ctx.quadraticCurveTo(72, 402, 110, 414);
  ctx.quadraticCurveTo(74, 428, 34, 414); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(24,20,14,0.8)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();
  namePlate25(ctx, 74, 384, '前两回的白骨', 'BONES FROM BEFORE', 11);

  /* ---- 妖气（老翁脚下青绿） ---- */
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.48 + i * 0.2) % 1;
    ctx.strokeStyle = `rgba(150,235,180,${0.3 * (1 - ph)})`;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(392 + i * 10, 420 - ph * 70);
    ctx.quadraticCurveTo(360 - ph * 28, 384 - ph * 90, 356 - ph * 52, 336 - ph * 100);
    ctx.stroke();
  }
  // 身后白骨虚影
  ctx.save();
  ctx.globalAlpha = 0.2 + Math.sin(t * 1.5) * 0.05;
  drawBoneSpirit(ctx, 424, 424, t, 1.3, 1);
  ctx.restore();

  /* ---- 老翁（中，拄拐念佛而来） ---- */
  drawOldMan25(ctx, 420, 424, t, 1.95);
  namePlate25(ctx, 420, 204, '老翁 · 白骨精三变', 'OLD MAN (3RD GUISE)', 12);
  bubble25(ctx, 574, 226, getLang() === 'zh'
    ? ['老夫的女儿送斋不归，', '老伴出来找寻也不见——', '敢是遇上强人了？']
    : ['My daughter went to offer rice', 'and never came back; my wife went', 'looking too — robbers, surely?'], 444);
  // 念经的经文小字（口边飘出）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.6 + i * 0.33) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.8;
    ctx.fillStyle = '#FFE9A8';
    ctx.font = `600 ${11 + i}px ${FONT}`;
    ctx.fillText('南无', 446 + ph * 26, 282 - ph * 32);
    ctx.restore();
  }

  /* ---- 悟空（左，火眼金睛，掣棒） ---- */
  ctx.save();
  ctx.translate(236, 424);
  ctx.scale(1.92, 1.92);
  const pm = pose({ animT: t, onGround: true, attackT: 0.42, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  for (const [ex, ey] of [[252, 348], [270, 348]]) {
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
  namePlate25(ctx, 236, 300, '孙悟空', 'SUN WUKONG', 13);
  bubble25(ctx, 190, 214, getLang() === 'zh'
    ? ['这岭上人烟断绝，', '何来一家三口？', '休走，吃我一棒！']
    : ['No soul lives on this ridge —', 'how could a family of three', 'appear here? Take that!'], 232);

  /* ---- 唐僧（右，欲扶） ---- */
  ctx.save();
  ctx.translate(664, 424);
  ctx.scale(1.84, 1.84);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate25(ctx, 664, 302, '唐僧', 'TANG MONK', 13);
  bubble25(ctx, 686, 348, getLang() === 'zh'
    ? ['老人家，休要伤心，', '是我那徒弟……']
    : ['Do not grieve, old sir —', 'it was my disciple who…'], 650);

  /* ---- 沙僧 ---- */
  ctx.save();
  ctx.translate(754, 424);
  ctx.scale(1.70, 1.70);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' }; ps.blink = 0;
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  namePlate25(ctx, 754, 308, '沙僧', 'SHA MONK', 13);

  /* ---- 八戒 ---- */
  ctx.save();
  ctx.translate(866, 424);
  ctx.scale(1.74, 1.74);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' }; pb.noSword = true; pb.blink = 0;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate25(ctx, 866, 308, '猪八戒', 'BAJIE', 13);

  /* ---- 浮尘 ---- */
  for (let i = 0; i < 14; i++) {
    const px = ((i * 163 + t * (32 + (i % 4) * 12)) % (W + 60)) - 30;
    const py = 190 + ((i * 83 + t * 16) % 200);
    ctx.fillStyle = `rgba(236,240,228,${0.12 + (i % 3) * 0.05})`;
    ctx.beginPath(); ctx.arc(px, py, 1.8 + (i % 3), 0, TAU); ctx.fill();
  }
}

/* ---------------- 结局幕：白骨现原形 ---------------- */
function sceneReveal(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#141A20');
  g.addColorStop(0.34, '#2E3A3E');
  g.addColorStop(0.66, '#6A7A6E');
  g.addColorStop(1, '#161C18');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(40,48,48,0.85)';
  ctx.beginPath();
  ctx.moveTo(0, 350);
  ctx.quadraticCurveTo(240, 250, 480, 340);
  ctx.quadraticCurveTo(720, 262, W, 350);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1E2420';
  ctx.fillRect(0, 330, W, H - 330);
  ctx.fillStyle = '#2E3630';
  ctx.fillRect(0, 330, W, 6);

  ctx.save();
  ctx.translate(0, -74);

  // 白骨夫人真身（中，放大，青色鬼火）
  const bgx = 470, bgy = 462;
  const gl = ctx.createRadialGradient(bgx, bgy - 150, 12, bgx, bgy - 150, 260);
  gl.addColorStop(0, `rgba(150,255,180,${0.34 + Math.sin(t * 2) * 0.1})`);
  gl.addColorStop(1, 'rgba(120,230,160,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(bgx - 300, bgy - 460, 600, 500);
  drawBoneSpirit(ctx, bgx, bgy, t, 4.2, 1);

  // 脊梁上的四字「白骨夫人」（原著：脊梁上有白骨夫人四字）
  ctx.save();
  ctx.translate(bgx + 150, bgy - 190);
  ctx.rotate(-0.04);
  oRR(ctx, -84, -22, 168, 44, 5, 'rgba(16,14,12,0.86)', '#C6C2A6', 2.4);
  ctx.fillStyle = '#EDE8D0';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('白 骨 夫 人', 0, 0);
  ctx.restore();

  // 化作青烟逃遁
  for (let i = 0; i < 8; i++) {
    const ph = (t * 0.42 + i * 0.14) % 1;
    ctx.strokeStyle = `rgba(160,240,190,${0.36 * (1 - ph)})`;
    ctx.lineWidth = 12 - ph * 6;
    ctx.beginPath();
    ctx.moveTo(bgx + 30, bgy - 300 - ph * 160);
    ctx.quadraticCurveTo(bgx + 90 - ph * 60, bgy - 380 - ph * 180, bgx + 20 - ph * 110, bgy - 430 - ph * 200);
    ctx.stroke();
  }

  // 唐僧（左，惊退合掌）
  ctx.save();
  ctx.translate(160, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 悟空（右，收棒而立）
  ctx.save();
  ctx.translate(760, 470); ctx.scale(2.6, 2.6);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 八戒 + 沙僧（右后，惊）
  ctx.save();
  ctx.translate(856, 462); ctx.scale(1.8, 1.8);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true; pb.blink = 0;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  ctx.save();
  ctx.translate(944, 462); ctx.scale(1.72, 1.72);
  const psh = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  psh.hero = { body: 'sha' }; psh.blink = 0;
  drawHeroBody(ctx, psh, t);
  ctx.restore();
  // 白骨洞（远处，妖风正飘回去）
  ctx.save();
  ctx.globalAlpha = 0.85;
  const cg = ctx.createLinearGradient(0, 250, 0, 430);
  cg.addColorStop(0, '#4E5A66'); cg.addColorStop(1, '#26303A');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.moveTo(660, 430); ctx.quadraticCurveTo(672, 320, 740, 296);
  ctx.quadraticCurveTo(812, 320, 822, 430);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#12181E';
  ctx.beginPath();
  ctx.moveTo(716, 430); ctx.quadraticCurveTo(716, 356, 748, 348);
  ctx.quadraticCurveTo(780, 356, 780, 430);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  namePlate25(ctx, 742, 284, '白虎岭 · 白骨洞', 'WHITE BONE CAVE', 12);
  // 妖风飘回洞中
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.42 + i * 0.2) % 1;
    ctx.strokeStyle = `rgba(160,240,190,${0.3 * (1 - ph)})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(600 + ph * 130, 320 - ph * 40);
    ctx.quadraticCurveTo(660 + ph * 80, 296 - ph * 30, 730, 330);
    ctx.stroke();
  }
  // 名牌
  namePlate25(ctx, 160, 344, '唐僧', 'TANG MONK', 13);
  namePlate25(ctx, 760, 340, '孙悟空', 'SUN WUKONG', 13);
  namePlate25(ctx, 856, 352, '猪八戒', 'BAJIE', 13);
  namePlate25(ctx, 944, 356, '沙僧', 'SHA MONK', 13);
  namePlate25(ctx, 470, 296, '白骨夫人 · 三变皆破', 'THE BONE DEMONESS', 13);
  // 气泡
  bubble25(ctx, 320, 300, getLang() === 'zh'
    ? ['师父请看！这脊梁上', '分明刻着「白骨夫人」四字！']
    : ['Look, Master! Carved on the spine:', '“THE BONE DEMONESS”!'], 250, 12);
  bubble25(ctx, 120, 268, getLang() === 'zh'
    ? ['这……竟真是妖精？', '我却又错怪了悟空！']
    : ['So it truly was a demon…', 'I have wronged Wukong again!'], 158, 12);

  // 地上的白骨（三具假尸）
  for (const [dx, r] of [[300, 12], [340, 10], [372, 9]]) {
    ctx.fillStyle = '#E6E2D2';
    ctx.beginPath(); ctx.arc(dx, 462, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(60,54,44,0.65)'; ctx.lineWidth = 1.2; ctx.stroke();
  }
  ctx.restore();

  // 骨粉
  for (let i = 0; i < 20; i++) {
    const px = ((i * 149 + t * (36 + (i % 4) * 16)) % (W + 70)) - 35;
    const py = 120 + ((i * 83 + t * 26) % 300);
    ctx.fillStyle = `rgba(226,236,226,${0.18 + (i % 3) * 0.05})`;
    ctx.beginPath(); ctx.arc(px, py, 2 + (i % 3), 0, TAU); ctx.fill();
  }
}

export const art = {
  ...MT,
  name: 'baigujing',
  staticTiles: true,
  drawBackground: drawBaiguBg,
  drawEntities,
  scenesExtra: null,
  scenes: {
    ...MT.scenes,
    bian: sceneBian,
    expel: sceneExpel,
    oldman: sceneOldman,
    reveal: sceneReveal,
  },
};
