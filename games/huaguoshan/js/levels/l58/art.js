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
function sceneRing(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#101C24');
  g.addColorStop(0.34, '#1E3642');
  g.addColorStop(0.68, '#4A5E5A');
  g.addColorStop(1, '#0A1014');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#1A262A';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2E4048';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 悟空（左，举棒欲打）
  ctx.save();
  ctx.translate(260, 470); ctx.scale(2.6, 2.6);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 1.6) % 1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 被吸飞的金箍棒（正脱手飞向金刚琢）
  ctx.save();
  ctx.translate(392, 300);
  ctx.rotate(-0.62 + Math.sin(t * 4) * 0.1);
  ctx.strokeStyle = '#B83A2A'; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -90); ctx.lineTo(0, 90); ctx.stroke();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 16;
  ctx.beginPath(); ctx.moveTo(0, -90); ctx.lineTo(0, -58); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 90); ctx.lineTo(0, 58); ctx.stroke();
  ctx.restore();
  // 吸力弧线（从棒飞向琢）
  ctx.strokeStyle = `rgba(255,246,190,${0.5 + Math.sin(t * 5) * 0.18})`;
  ctx.lineWidth = 5;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(400, 250 + i * 22);
    ctx.quadraticCurveTo(450, 240 + i * 20, 486, 258 + (i - 1) * 14);
    ctx.stroke();
  }

  // 独角兕大王（右，抛琢）
  drawDujiao(ctx, 810, 470, t, 2.6);

  // 金刚琢（中上，飞向悟空）
  drawBracelet(ctx, 520, 260, t, 2.0);
  // 被吸的流光（从悟空棒上吸向琢）
  for (let i = 0; i < 10; i++) {
    const ph = (t * 0.9 + i * 0.1) % 1;
    ctx.strokeStyle = `rgba(255,246,190,${0.6 * (1 - ph)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(330 + ph * 120, 330 - ph * 40);
    ctx.lineTo(380 + ph * 110, 360 - ph * 40);
    ctx.stroke();
  }

  // 妖王话泡
  ctx.save();
  ctx.translate(790, 176);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(226,244,246,0.95)', '#2E4A50', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(226,244,246,0.95)'; ctx.fill();
  ctx.fillStyle = '#0E2A2E';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('看我的金刚琢！', 0, -1);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(240, 176);
  oRR(ctx, -104, -28, 208, 54, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 24); ctx.lineTo(64, 46); ctx.lineTo(20, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我的棒！还我棒来！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：天兵无功 ---------------- */
function sceneTianbing(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#141E30');
  g.addColorStop(0.36, '#2E3E56');
  g.addColorStop(0.7, '#6A5E4A');
  g.addColorStop(1, '#0C1018');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 云
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = `rgba(230,240,250,${0.14 + (i % 2) * 0.06})`;
    ctx.beginPath();
    ctx.ellipse(90 + i * 260, 200 + (i % 3) * 40 + Math.sin(t * 0.9 + i) * 8, 140, 30, 0, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#241C18';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A2E24';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 哪吒 / 火德 / 水德（三位天神，都空着手）
  const gods = [[250, '#E85A4A', '哪'], [450, '#E88A3A', '火'], [650, '#5A9AD8', '水']];
  for (const [gx, col, label] of gods) {
    ctx.save();
    ctx.translate(gx, 452 + Math.sin(t * 1.3 + gx) * 5);
    ctx.scale(1.9, 1.9);
    // 云托
    ctx.fillStyle = 'rgba(240,246,255,0.9)';
    ctx.beginPath(); ctx.ellipse(0, 6, 34, 14, 0, 0, TAU); ctx.fill();
    // 神袍
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-18, -32, -8, -44);
    ctx.lineTo(8, -44); ctx.quadraticCurveTo(18, -32, 14, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
    // 头
    sph(ctx, 0, -54, 9, 9.4, '#FFEEDC', '#F6D8C0', '#DCB89E', INK, 1.4);
    // 盔
    ctx.fillStyle = '#E8C45A';
    ctx.beginPath();
    ctx.moveTo(-10, -62); ctx.quadraticCurveTo(0, -76, 10, -62);
    ctx.lineTo(8, -59); ctx.lineTo(-8, -59); ctx.closePath(); ctx.fill();
    // 字
    ctx.fillStyle = '#2A2018';
    ctx.font = `700 12px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(label, 0, -22);
    ctx.restore();
  }

  // 独角兕大王（右，捧着收回的圈子）
  drawDujiao(ctx, 850, 470, t, 2.4);
  drawBracelet(ctx, 850, 250, t, 1.2);

  // 悟空（左，摊手）
  ctx.save();
  ctx.translate(120, 470); ctx.scale(2.2, 2.2);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: false, staff: false, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(250, 158);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('火也套了，水也套了，', 0, -12);
  ctx.fillText('天兵天将都拿他没法！', 0, 12);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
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
