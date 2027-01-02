// ============================================================
//  levels/l58/art.js —— 51-1 · 金刚琢（theme: jingang，基于 l57 jindou 派生）
//  第51回：独角兕大王以金刚琢套走金箍棒，天兵天将、火德水德皆无功
//  终点「金刚琢」（goalKind: bracelet）
//  两幕：套走金箍棒 / 天兵无功
// ============================================================
import { art as JD, drawDujiao } from '../l57/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 金刚琢（白森森一个圈子） ---------------- */
export function drawBracelet(ctx, x, y, t, s = 1.8) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 光晕
  const g = ctx.createRadialGradient(0, 0, 6, 0, 0, 90);
  g.addColorStop(0, `rgba(255,252,220,${0.6 + Math.sin(t * 3) * 0.14})`);
  g.addColorStop(1, 'rgba(255,240,170,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, 90, 0, TAU); ctx.fill();
  // 圈子（白金，带宝石）
  ctx.strokeStyle = '#F2F6FA'; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.arc(0, 0, 44, 0, TAU); ctx.stroke();
  ctx.strokeStyle = '#A8B8C8'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, 0, 44, 0, TAU); ctx.stroke();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, 0, 40, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  // 旋转的星芒
  for (let i = 0; i < 6; i++) {
    const a = t * 1.6 + i * (TAU / 6);
    ctx.strokeStyle = `rgba(255,250,200,${0.5 + Math.sin(t * 4 + i) * 0.3})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 52, Math.sin(a) * 52);
    ctx.lineTo(Math.cos(a) * 70, Math.sin(a) * 70);
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 终点：金刚琢（goalKind: bracelet） ---------------- */
function drawBraceletGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 金白强光
  const gl = ctx.createRadialGradient(cx, by - 240, 40, cx, by - 240, 420);
  gl.addColorStop(0, `rgba(255,250,215,${0.32 + Math.sin(t * 1.8) * 0.09})`);
  gl.addColorStop(1, 'rgba(255,238,170,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 440, by - 660, 880, 700);

  // 悬在半空的金刚琢（大）
  drawBracelet(ctx, cx, by - 260, t, 2.6);
  // 被套住的金箍棒（在圈中打转）
  ctx.save();
  ctx.translate(cx, by - 260);
  ctx.rotate(Math.sin(t * 1.2) * 0.5);
  ctx.strokeStyle = '#B83A2A'; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-12, -160); ctx.lineTo(12, 160); ctx.stroke();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 16;
  ctx.beginPath(); ctx.moveTo(-12, -160); ctx.lineTo(-12, -120); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(12, 160); ctx.lineTo(12, 120); ctx.stroke();
  ctx.restore();
  // 被吸上来的流光
  for (let i = 0; i < 12; i++) {
    const ph = (t * 0.8 + i * 0.083) % 1;
    ctx.strokeStyle = `rgba(255,246,190,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(i * 0.9 + t) * 200 * (1 - ph), by - 40);
    ctx.lineTo(cx + Math.cos(i * 0.9 + t) * 60 * (1 - ph), by - 220);
    ctx.stroke();
  }

  // 独角兕大王（举着圈子）
  drawDujiao(ctx, cx - 170, by - 6, t, 2.4);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.45 + i * 0.042) % 1;
    sparkle(ctx, cx - 240 + (i * 61) % 480, by - 30 - ph * 500, 2.8 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'bracelet') {
    JD.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  JD.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawBraceletGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：套走金箍棒 ---------------- */
/* 名牌 / 气泡 / 题板 */
function namePlate58(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(10,14,20,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble58(ctx, x, y, lines2, tailX, fs, col, stroke) {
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
  ctx.strokeStyle = stroke || 'rgba(96,84,60,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = col || 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#22283A';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function caption58(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(10,12,18,0.86)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 金箍棒（金身 + 两头红箍） */
function staff58(ctx, x, y, t, s = 1, ang = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  ctx.scale(s, s);
  const g = ctx.createLinearGradient(0, -6, 0, 6);
  g.addColorStop(0, '#FFE98A'); g.addColorStop(0.5, '#E8C04A'); g.addColorStop(1, '#A8801E');
  ctx.fillStyle = g;
  ctx.fillRect(-52, -5, 104, 10);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(-52, -5, 104, 10);
  ctx.fillStyle = '#C83A2E';
  ctx.fillRect(-52, -6, 14, 12); ctx.fillRect(38, -6, 14, 12);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
  ctx.strokeRect(-52, -6, 14, 12); ctx.strokeRect(38, -6, 14, 12);
  ctx.restore();
}

/* 哪吒（双髻 + 红肚兜 + 混天绫 + 火尖枪 + 风火轮） */
function drawNezha58(ctx, x, y, t, s = 1) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.6) * 3);
  ctx.scale(s, s);
  // 混天绫（红绫飘带，身后 2 条）
  ctx.strokeStyle = '#E2404A'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 2; i++) {
    ctx.beginPath();
    ctx.moveTo(-6, -34);
    ctx.quadraticCurveTo(-34 - i * 12, -46 + i * 12 + Math.sin(t * 2.4 + i) * 8, -52 - i * 10, -20 + i * 22);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,180,180,0.6)'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 2; i++) {
    ctx.beginPath();
    ctx.moveTo(-6, -34);
    ctx.quadraticCurveTo(-34 - i * 12, -46 + i * 12 + Math.sin(t * 2.4 + i) * 8, -52 - i * 10, -20 + i * 22);
    ctx.stroke();
  }
  // 风火轮（脚下 2 只，带火圈）
  for (const wx of [-14, 14]) {
    ctx.fillStyle = '#F2A03A';
    ctx.beginPath(); ctx.ellipse(wx, 2, 15, 6, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#C8501E'; ctx.lineWidth = 2.4; ctx.stroke();
    for (let i = 0; i < 3; i++) {
      const a = t * 4 + i * 2.1;
      ctx.fillStyle = `rgba(255,${150 + i * 30},60,0.85)`;
      ctx.beginPath();
      ctx.ellipse(wx + Math.cos(a) * 12, 2 + Math.sin(a) * 4, 4, 2.4, a, 0, TAU);
      ctx.fill();
    }
  }
  // 身（红肚兜）
  ctx.fillStyle = '#E8505A';
  ctx.beginPath();
  ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-15, -26, -8, -34);
  ctx.lineTo(8, -34); ctx.quadraticCurveTo(15, -26, 12, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  // 肚兜金边 + 肚脐
  ctx.strokeStyle = '#FFD86A'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-11, -6); ctx.lineTo(11, -6); ctx.stroke();
  ctx.fillStyle = '#F7D9B0';
  ctx.beginPath(); ctx.arc(0, -18, 6, 0, TAU); ctx.fill();
  // 头（童子面 + 双髻 + 额印）
  sph(ctx, 0, -46, 11.6, 12, '#FFE2C8', '#F6D2B8', '#DCB098', INK, 1.6);
  ctx.fillStyle = '#2A2226';
  ctx.beginPath(); ctx.arc(0, -56, 12, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(-12, -62, 6.4, 0, TAU); ctx.arc(12, -62, 6.4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#E8506A';
  ctx.beginPath(); ctx.arc(-12, -62, 2.6, 0, TAU); ctx.arc(12, -62, 2.6, 0, TAU); ctx.fill();
  // 红点额印
  ctx.fillStyle = '#E2404A';
  ctx.beginPath(); ctx.arc(0, -52, 2.4, 0, TAU); ctx.fill();
  // 剑眉 + 眼
  ctx.strokeStyle = '#2A2028'; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-8, -49); ctx.lineTo(-2, -47);
  ctx.moveTo(8, -49); ctx.lineTo(2, -47);
  ctx.stroke();
  ctx.fillStyle = '#2A2028';
  ctx.beginPath(); ctx.arc(-5, -44, 2.2, 0, TAU); ctx.arc(5, -44, 2.2, 0, TAU); ctx.fill();
  // 火尖枪（右手持，枪尖带火）
  ctx.strokeStyle = '#8A6A2A'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(16, -8); ctx.lineTo(24, -70); ctx.stroke();
  ctx.fillStyle = '#D8E0E8';
  ctx.beginPath(); ctx.moveTo(20, -70); ctx.lineTo(25, -86); ctx.lineTo(29, -70); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A9AA8'; ctx.lineWidth = 1.4; ctx.stroke();
  // 枪尖火焰
  for (let i = 0; i < 2; i++) {
    const ph = (t * 3 + i * 0.5) % 1;
    ctx.fillStyle = `rgba(255,${150 + i * 60},60,${0.9 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(25 + Math.sin(t * 6 + i) * 3, -88 - ph * 14, 5 - ph * 2, 8 - ph * 4, 0, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

/* 火德星君（红面 + 火旗 + 火焰环） */
function drawFireGod58(ctx, x, y, t, s = 1) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.5 + 0.6) * 3);
  ctx.scale(s, s);
  // 火光背
  const fg2 = ctx.createRadialGradient(0, -46, 6, 0, -46, 54);
  fg2.addColorStop(0, `rgba(255,170,60,${0.4 + Math.sin(t * 5) * 0.1})`);
  fg2.addColorStop(1, 'rgba(255,120,40,0)');
  ctx.fillStyle = fg2;
  ctx.beginPath(); ctx.arc(0, -46, 54, 0, TAU); ctx.fill();
  // 火焰 3 簇（头顶）
  for (let i = -1; i <= 1; i++) {
    const ph = (t * 4 + i) % 1;
    ctx.fillStyle = i ? '#FF7A2E' : '#FFC23A';
    ctx.beginPath();
    ctx.moveTo(i * 9 - 6, -60); ctx.quadraticCurveTo(i * 9, -86 - ph * 10, i * 9 + 6, -60);
    ctx.closePath(); ctx.fill();
  }
  // 红袍
  const rg = ctx.createLinearGradient(0, -46, 0, 0);
  rg.addColorStop(0, '#E2564A'); rg.addColorStop(1, '#8A2A20');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-19, -30, -9, -44);
  ctx.lineTo(9, -44); ctx.quadraticCurveTo(19, -30, 15, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.7; ctx.stroke();
  // 金甲带
  ctx.fillStyle = '#E8C45A'; ctx.fillRect(-15, -18, 30, 6);
  // 红脸 + 赤须
  sph(ctx, 0, -56, 11.4, 12, '#E8745A', '#D05A44', '#A83A2A', INK, 1.6);
  ctx.fillStyle = '#C83A2E';
  ctx.beginPath();
  ctx.moveTo(-10, -50); ctx.quadraticCurveTo(0, -32, 10, -50); ctx.quadraticCurveTo(0, -44, -10, -50);
  ctx.closePath(); ctx.fill();
  // 怒眉 + 火眼
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.arc(-4.6, -58, 3, 0, TAU); ctx.arc(4.6, -58, 3, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2A1410';
  ctx.beginPath(); ctx.arc(-4.6, -58, 1.4, 0, TAU); ctx.arc(4.6, -58, 1.4, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#2A1410'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-9, -64); ctx.lineTo(-2, -61); ctx.moveTo(9, -64); ctx.lineTo(2, -61); ctx.stroke();
  // 红葫芦（放火）
  ctx.fillStyle = '#D84A38';
  ctx.beginPath(); ctx.arc(20, -22, 10, 0, TAU); ctx.arc(20, -36, 7, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(16, -48, 8, 6);
  ctx.restore();
}

/* 水德星君（蓝面 + 水盂） */
function drawWaterGod58(ctx, x, y, t, s = 1) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.4 + 1.4) * 3);
  ctx.scale(s, s);
  const wg3 = ctx.createRadialGradient(0, -46, 6, 0, -46, 54);
  wg3.addColorStop(0, 'rgba(120,200,240,0.36)');
  wg3.addColorStop(1, 'rgba(90,170,230,0)');
  ctx.fillStyle = wg3;
  ctx.beginPath(); ctx.arc(0, -46, 54, 0, TAU); ctx.fill();
  // 蓝袍
  const rg = ctx.createLinearGradient(0, -46, 0, 0);
  rg.addColorStop(0, '#3E8AC8'); rg.addColorStop(1, '#1E4A7A');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-19, -30, -9, -44);
  ctx.lineTo(9, -44); ctx.quadraticCurveTo(19, -30, 15, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.7; ctx.stroke();
  ctx.fillStyle = '#BFE4F2'; ctx.fillRect(-15, -18, 30, 6);
  // 脸（青蓝）
  sph(ctx, 0, -56, 11.4, 12, '#8EC8E0', '#6EAECB', '#4A8AA8', INK, 1.6);
  // 白须（短三绺）
  ctx.strokeStyle = '#EFEFEA'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  for (const dx of [-6, 0, 6]) {
    ctx.beginPath(); ctx.moveTo(dx, -48); ctx.lineTo(dx * 1.4, -34); ctx.stroke();
  }
  // 眼
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(-4.6, -58, 3.2, 0, TAU); ctx.arc(4.6, -58, 3.2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#123048';
  ctx.beginPath(); ctx.arc(-4.6, -58, 1.6, 0, TAU); ctx.arc(4.6, -58, 1.6, 0, TAU); ctx.fill();
  // 水盂（捧在手上）
  ctx.fillStyle = '#D8E8EE';
  ctx.beginPath();
  ctx.moveTo(12, -26); ctx.quadraticCurveTo(16, -12, 32, -12);
  ctx.quadraticCurveTo(46, -12, 48, -26); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4A7A90'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#6EC4E8';
  ctx.beginPath(); ctx.ellipse(30, -26, 18, 5, 0, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 序幕：金刚琢 ---------------- */
function sceneRing(ctx, t, prog) {
  const FLOOR = 424;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A2436');
  g.addColorStop(0.4, '#39404E');
  g.addColorStop(0.74, '#6A6252');
  g.addColorStop(1, '#141210');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远山
  ctx.fillStyle = 'rgba(52,52,54,0.8)';
  ctx.beginPath();
  ctx.moveTo(0, 310); ctx.quadraticCurveTo(220, 224, 460, 306);
  ctx.quadraticCurveTo(720, 214, W, 300);
  ctx.lineTo(W, FLOOR); ctx.lineTo(0, FLOOR); ctx.closePath(); ctx.fill();
  // 地面
  ctx.fillStyle = '#2A2620';
  ctx.fillRect(0, FLOOR, W, H - FLOOR);
  ctx.fillStyle = '#403A30';
  ctx.fillRect(0, FLOOR, W, 5);
  const bl = ctx.createLinearGradient(0, 336, 0, FLOOR);
  bl.addColorStop(0, 'rgba(170,164,150,0)');
  bl.addColorStop(1, 'rgba(180,172,156,0.26)');
  ctx.fillStyle = bl;
  ctx.fillRect(0, 336, W, FLOOR - 336);

  /* ---- 金刚琢（中上，光华大放） ---- */
  drawBracelet(ctx, 512, 258, t, 1.16);
  namePlate58(ctx, 512, 196, '金刚琢 · 白森森的圈子', 'THE WHITE CIRCLET', 11);
  // 吸力线（旋转吸入的光丝）
  for (let i = 0; i < 10; i++) {
    const a0 = t * 2.2 + i * (TAU / 10);
    ctx.strokeStyle = `rgba(255,246,200,${0.55 + Math.sin(t * 5 + i) * 0.2})`;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(512 + Math.cos(a0) * 104, 258 + Math.sin(a0) * 72);
    ctx.quadraticCurveTo(512 + Math.cos(a0 + 1.5) * 62, 258 + Math.sin(a0 + 1.5) * 42,
      512 + Math.cos(a0 + 2.6) * 34, 258 + Math.sin(a0 + 2.6) * 22);
    ctx.stroke();
    // 向心箭头
    const ax = 512 + Math.cos(a0 + 2.8) * 26, ay = 258 + Math.sin(a0 + 2.8) * 17;
    const ang = Math.atan2(258 - ay, 512 - ax);
    ctx.fillStyle = 'rgba(255,244,180,0.9)';
    ctx.beginPath();
    ctx.moveTo(ax + Math.cos(ang) * 11, ay + Math.sin(ang) * 11);
    ctx.lineTo(ax + Math.cos(ang + 2.4) * 9, ay + Math.sin(ang + 2.4) * 9);
    ctx.lineTo(ax + Math.cos(ang - 2.4) * 9, ay + Math.sin(ang - 2.4) * 9);
    ctx.closePath(); ctx.fill();
  }

  /* ---- 金箍棒（脱手飞向圈中） ---- */
  const ph = (t * 0.5) % 1;
  const sx = 300 + ph * 196;
  const sy = 352 - ph * 118;
  ctx.save();
  ctx.globalAlpha = ph > 0.8 ? Math.max(0.35, 1 - (ph - 0.8) * 3.2) : 1;
  staff58(ctx, sx, sy, t, 0.86 - ph * 0.34, -0.7 + ph * 0.9);
  ctx.restore();
  // 飞行轨迹（虚线箭头指向金刚琢）
  ctx.save();
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = 'rgba(255,232,140,0.85)'; ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(276, 358); ctx.quadraticCurveTo(360, 300, 452, 274);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  // 轨迹箭头
  ctx.fillStyle = 'rgba(255,232,140,0.9)';
  ctx.beginPath();
  ctx.moveTo(462, 270); ctx.lineTo(440, 268); ctx.lineTo(446, 288); ctx.closePath(); ctx.fill();
  namePlate58(ctx, 386, 348, '金箍棒脱手飞入', 'THE STAFF IS PULLED IN', 10);

  /* ---- 悟空（左，空着手） ---- */
  const mg = ctx.createRadialGradient(190, 350, 8, 190, 350, 122);
  mg.addColorStop(0, 'rgba(255,238,196,0.54)');
  mg.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(190, 350, 122, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(190, FLOOR);
  ctx.scale(1.3, 1.3);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };   // 棒已脱手
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate58(ctx, 190, 300, '孙悟空 · 赤手空拳', 'WUKONG, EMPTY-HANDED', 11);
  bubble58(ctx, 196, 236, getLang() === 'zh'
    ? ['我的棒儿！被那圈子套去了！']
    : ['My staff — the circlet took it!'], 190, 10);

  /* ---- 独角兕大王（右，抛琢出手） ---- */
  const dg = ctx.createRadialGradient(842, 350, 8, 842, 350, 122);
  dg.addColorStop(0, 'rgba(180,230,220,0.36)');
  dg.addColorStop(1, 'rgba(140,210,200,0)');
  ctx.fillStyle = dg;
  ctx.beginPath(); ctx.arc(842, 350, 122, 0, TAU); ctx.fill();
  drawDujiao(ctx, 842, FLOOR, t, 1.34);
  // 抛出的手臂（朝金刚琢方向）
  ctx.strokeStyle = '#4E706C'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(806, 340); ctx.quadraticCurveTo(730, 300, 640, 286);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(232,196,90,0.85)'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(806, 340); ctx.quadraticCurveTo(730, 300, 640, 286);
  ctx.stroke();
  // 手（五指张开 = 抛掷手势）
  ctx.fillStyle = '#7EA09A';
  ctx.beginPath(); ctx.arc(634, 285, 10, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = '#7EA09A'; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
  for (let i = -2; i <= 2; i++) {
    const a = Math.PI + i * 0.36;
    ctx.beginPath();
    ctx.moveTo(630, 283);
    ctx.lineTo(630 + Math.cos(a) * 15, 283 + Math.sin(a) * 15);
    ctx.stroke();
  }
  // 抛出轨迹：3 个渐小的白圈残影自手飞向金刚琢
  for (let i = 0; i < 3; i++) {
    const tp = ((t * 0.8 + i * 0.26) % 1);
    const rx2 = 628 + (552 - 628) * tp;
    const ry2 = 282 + (262 - 282) * tp - Math.sin(tp * Math.PI) * 16;
    ctx.strokeStyle = `rgba(244,250,255,${0.8 * (1 - tp * 0.6)})`;
    ctx.lineWidth = 5 - tp * 2;
    ctx.beginPath(); ctx.arc(rx2, ry2, 15 - tp * 5, 0, TAU); ctx.stroke();
  }
  namePlate58(ctx, 842, 300, '独角兕大王 · 抛出金刚琢', 'THE KING FLINGS THE CIRCLET', 11);
  bubble58(ctx, 866, 236, getLang() === 'zh'
    ? ['看你往哪里走！']
    : ['Now where will you run!'], 842, 11, 'rgba(226,246,240,0.95)', 'rgba(46,96,88,0.85)');

  caption58(ctx, 500, '斗了三十回合 · 妖王忽抛白圈子，金光一闪，金箍棒脱手飞入圈中', 'Thirty rounds on — the king casts the white circlet and the staff flies from his hand');

  for (let i = 0; i < 14; i++) {
    const ph2 = (t * 0.3 + i * 0.07) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 180 + ph2 * 220, 2.4 + (i % 3), i % 2 ? '#FFF0B8' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：天兵无功 ---------------- */
function sceneTianbing(ctx, t, prog) {
  // 结局幕可见带 y∈[189,387]：地面 356
  const FLOOR = 356;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A2438');
  g.addColorStop(0.4, '#3C4658');
  g.addColorStop(0.74, '#70685A');
  g.addColorStop(1, '#121010');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 云
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = `rgba(228,238,250,${0.1 + i * 0.05})`;
    for (let k = 0; k < 4; k++) {
      ctx.beginPath();
      ctx.ellipse(120 + k * 280 + i * 40, 232 + i * 22, 110, 20, 0, 0, TAU);
      ctx.fill();
    }
  }
  // 地面
  ctx.fillStyle = '#2A2620';
  ctx.fillRect(0, FLOOR, W, H - FLOOR);
  ctx.fillStyle = '#443E32';
  ctx.fillRect(0, FLOOR, W, 5);
  const bl = ctx.createLinearGradient(0, 286, 0, FLOOR);
  bl.addColorStop(0, 'rgba(170,162,148,0)');
  bl.addColorStop(1, 'rgba(180,170,150,0.3)');
  ctx.fillStyle = bl;
  ctx.fillRect(0, 286, W, FLOOR - 286);

  /* ---- 烈焰与大水（中景，被琢吸走） ---- */
  // 火（左半，自火德星君方向流向琢）
  for (let i = 0; i < 16; i++) {
    const ph = (t * 1.1 + i * 0.0625) % 1;
    const fx = 258 + ph * 250;
    const fy = 342 - ph * 78 - Math.sin(ph * 10 + i) * 14;
    const rr = 17 * (1 - ph * 0.72);
    ctx.fillStyle = ph < 0.5 ? `rgba(255,190,70,${0.9 - ph * 0.3})` : `rgba(255,110,50,${0.85 - ph * 0.35})`;
    ctx.beginPath();
    ctx.moveTo(fx - rr, fy);
    ctx.quadraticCurveTo(fx, fy - rr * 1.9, fx + rr, fy);
    ctx.closePath(); ctx.fill();
  }
  // 水（右半，自水德星君方向流向琢）
  for (let i = 0; i < 14; i++) {
    const ph = (t * 1.0 + i * 0.0714) % 1;
    const wx = 774 - ph * 250;
    const wy = 338 - ph * 74 + Math.sin(ph * 9 + i) * 12;
    ctx.fillStyle = `rgba(130,206,244,${0.9 - ph * 0.35})`;
    ctx.beginPath();
    ctx.ellipse(wx, wy, 15 * (1 - ph * 0.7), 9 * (1 - ph * 0.62), 0.4, 0, TAU);
    ctx.fill();
  }
  // 吸入弧线（左右各 2 道收束光带，明确「被旋入琢中」）
  ctx.strokeStyle = `rgba(255,236,150,${0.55 + Math.sin(t * 4) * 0.2})`;
  ctx.lineWidth = 4;
  for (const sd of [-1, 1]) {
    for (let k = 0; k < 2; k++) {
      ctx.beginPath();
      ctx.moveTo(512 + sd * (200 - k * 40), 344 - k * 26);
      ctx.quadraticCurveTo(512 + sd * (110 - k * 22), 250 - k * 10, 512 + sd * 26, 268);
      ctx.stroke();
    }
    // 光带箭头（指向琢）
    ctx.fillStyle = 'rgba(255,240,170,0.95)';
    ctx.beginPath();
    ctx.moveTo(512 + sd * 22, 268); ctx.lineTo(512 + sd * 46, 254); ctx.lineTo(512 + sd * 44, 282);
    ctx.closePath(); ctx.fill();
  }

  /* ---- 金刚琢（中，收火收水） ---- */
  drawBracelet(ctx, 512, 268, t, 0.86);
  namePlate58(ctx, 512, 224, '金刚琢 · 连火连水都套去', 'IT SWALLOWS FIRE AND WATER TOO', 10);

  /* ---- 哪吒（左，持火尖枪而立） ---- */
  const ng = ctx.createRadialGradient(112, 306, 6, 112, 306, 108);
  ng.addColorStop(0, 'rgba(255,238,196,0.5)');
  ng.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = ng;
  ctx.beginPath(); ctx.arc(112, 306, 108, 0, TAU); ctx.fill();
  drawNezha58(ctx, 112, FLOOR, t, 0.94);
  namePlate58(ctx, 112, 268, '哪吒三太子 · 助战', 'NEZHA JOINS THE FIGHT', 10);

  /* ---- 火德星君（中左） ---- */
  drawFireGod58(ctx, 224, FLOOR, t, 0.86);
  namePlate58(ctx, 224, 274, '火德星君 · 放火', 'LORD OF FIRE', 10);

  /* ---- 水德星君（中右） ---- */
  drawWaterGod58(ctx, 800, FLOOR, t, 0.86);
  namePlate58(ctx, 800, 274, '水德星君 · 下水', 'LORD OF WATER', 10);

  /* ---- 独角兕大王（右，得意） ---- */
  const dg2 = ctx.createRadialGradient(920, 310, 6, 920, 310, 100);
  dg2.addColorStop(0, 'rgba(180,230,220,0.4)');
  dg2.addColorStop(1, 'rgba(140,210,200,0)');
  ctx.fillStyle = dg2;
  ctx.beginPath(); ctx.arc(920, 310, 100, 0, TAU); ctx.fill();
  drawDujiao(ctx, 920, FLOOR, t, 0.94);
  namePlate58(ctx, 920, 268, '独角兕大王 · 收尽水火', 'THE KING TAKES ALL', 10);

  /* ---- 大王举手托琢：金色控制线连到金刚琢 ---- */
  ctx.strokeStyle = 'rgba(240,206,96,0.95)'; ctx.lineWidth = 5.4;
  ctx.beginPath();
  ctx.moveTo(898, 286);
  ctx.quadraticCurveTo(720, 232, 556, 258);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,248,200,0.8)'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(898, 286);
  ctx.quadraticCurveTo(720, 232, 556, 258);
  ctx.stroke();
  // 端点圈（大王手）+ 指向琢的箭头
  ctx.fillStyle = '#FFE98A';
  ctx.beginPath(); ctx.arc(898, 286, 7, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#7A5E14'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = 'rgba(255,240,170,0.98)';
  ctx.beginPath();
  ctx.moveTo(552, 258); ctx.lineTo(578, 244); ctx.lineTo(576, 272);
  ctx.closePath(); ctx.fill();
  // 大王抬起的手（托琢）
  ctx.strokeStyle = '#4E706C'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(902, 320); ctx.quadraticCurveTo(886, 300, 894, 286);
  ctx.stroke();
  ctx.fillStyle = '#4E706C';
  ctx.beginPath(); ctx.arc(894, 282, 8, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();

  bubble58(ctx, 856, 204, getLang() === 'zh'
    ? ['连火也套了去、连水也套了去！']
    : ['It swallows fire — and water too!'], 906, 10, 'rgba(226,246,240,0.95)', 'rgba(46,96,88,0.85)');

  caption58(ctx, 372, '天兵天将个个空手 · 哪吒、火德、水德皆无功而回', 'Every heavenly champion is left empty-handed — Nezha, Fire Lord and Water Lord alike');

  for (let i = 0; i < 14; i++) {
    const ph2 = (t * 0.34 + i * 0.07) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 195 + ph2 * 155, 2.4 + (i % 3), i % 2 ? '#FFF0B8' : '#FFFFFF');
  }
}

export const art = {
  ...JD,
  name: 'jingang',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...JD.scenes,
    ring: sceneRing,
    tianbing: sceneTianbing,
  },
};
