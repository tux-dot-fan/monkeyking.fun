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
function sceneHint(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A2440');
  g.addColorStop(0.38, '#2E3E62');
  g.addColorStop(0.72, '#9A8A6A');
  g.addColorStop(1, '#0E1220');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 云海
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = `rgba(244,250,255,${0.14 + i * 0.06})`;
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      ctx.ellipse(120 + k * 220 + i * 40, 410 + i * 32 + Math.sin(t * 0.9 + k) * 6, 120, 28, 0, 0, TAU);
      ctx.fill();
    }
  }
  ctx.fillStyle = '#161C28';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2E364A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 金光中的如来（左，坐莲台）
  ctx.save();
  ctx.translate(240, 460);
  // 莲台
  ctx.fillStyle = '#F2E8D8';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.ellipse(i * 34, -6, 26, 13, i * 0.12, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#C8A0A8'; ctx.lineWidth = 1.6; ctx.stroke();
  }
  // 佛身（金）
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-34, -14); ctx.quadraticCurveTo(-42, -100, -20, -134);
  ctx.lineTo(20, -134); ctx.quadraticCurveTo(42, -100, 34, -14);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 头 + 螺髻
  sph(ctx, 0, -156, 26, 28, '#FFE8C8', '#F6D8B0', '#D8B490', INK, 2.2);
  ctx.fillStyle = '#3A2A20';
  ctx.beginPath(); ctx.arc(0, -178, 18, Math.PI, 0); ctx.fill();
  // 眼 / 眉间白毫
  ctx.strokeStyle = '#3A2A20'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-12, -158); ctx.lineTo(-4, -158); ctx.moveTo(4, -158); ctx.lineTo(12, -158); ctx.stroke();
  ctx.fillStyle = '#FFF6D0';
  ctx.beginPath(); ctx.arc(0, -168, 4, 0, TAU); ctx.fill();
  // 光背
  ctx.strokeStyle = `rgba(255,240,170,${0.5 + Math.sin(t * 1.6) * 0.14})`;
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(0, -150, 70, 0, TAU); ctx.stroke();
  ctx.restore();

  // 十八罗汉中的两位（中，捧金丹砂）
  for (const [rx, col] of [[520, '#C8A050'], [660, '#C8A050']]) {
    ctx.save();
    ctx.translate(rx, 460); ctx.scale(2.1, 2.1);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-17, -34, -8, -44);
    ctx.lineTo(8, -44); ctx.quadraticCurveTo(17, -34, 14, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
    sph(ctx, 0, -54, 9, 9.4, '#FFEEDC', '#F6D8C0', '#DCB89E', INK, 1.4);
    // 手托砂盘（金光）
    ctx.fillStyle = '#FFE08A';
    ctx.beginPath(); ctx.ellipse(20, -30, 16, 8, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#B08A2A'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.restore();
  }

  // 悟空（右，抬头听示）
  ctx.save();
  ctx.translate(850, 470); ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 如来的暗示（不点破，只见一朵祥云西指）
  ctx.save();
  ctx.translate(400, 150);
  oRR(ctx, -150, -34, 300, 68, 14, 'rgba(255,250,226,0.95)', '#B08A2A', 2.4);
  ctx.beginPath();
  ctx.moveTo(60, 30); ctx.lineTo(84, 52); ctx.lineTo(36, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,226,0.95)'; ctx.fill();
  ctx.fillStyle = '#3A2A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('那妖怪我已知得，只是不好说破', 0, -12);
  ctx.fillText('你且去离恨天寻他主人公', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(830, 176);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('离恨天……太上老君！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：老君收青牛 ---------------- */
function sceneOx(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A2440');
  g.addColorStop(0.38, '#33436A');
  g.addColorStop(0.72, '#A08E68');
  g.addColorStop(1, '#10141C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#20261C';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A4232';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 仙光圈（老君下界）
  const gl = ctx.createRadialGradient(520, 260, 30, 520, 260, 380);
  gl.addColorStop(0, `rgba(255,250,220,${0.3 + Math.sin(t * 1.8) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,240,180,0)');
  ctx.fillStyle = gl;
  ctx.beginPath(); ctx.arc(520, 260, 380, 0, TAU); ctx.fill();

  // 祥云
  ctx.fillStyle = 'rgba(244,250,255,0.94)';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.ellipse(300 + i * 110, 452 + Math.sin(t * 0.9 + i) * 6, 62, 26, 0, 0, TAU);
    ctx.fill();
  }
  // 老君（左中）
  ctx.save();
  ctx.translate(430, 424);
  drawLaojun(ctx, 0, 0, t, 2.5);
  ctx.restore();
  // 青牛（右，低头被牵）
  drawQingniu(ctx, 700, 462, t, 1.9);
  // 牛鼻绳
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(486, 392);
  ctx.quadraticCurveTo(560, 420 + Math.sin(t * 1.6) * 8, 600, 456);
  ctx.stroke();

  // 悟空（最右，行礼，手里已夺回棒）
  ctx.save();
  ctx.translate(950, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 老君话泡
  ctx.save();
  ctx.translate(430, 150);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,252,236,0.95)', '#8A6A2A', 2.4);
  ctx.beginPath();
  ctx.moveTo(-40, 30); ctx.lineTo(-64, 52); ctx.lineTo(-18, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,236,0.95)'; ctx.fill();
  ctx.fillStyle = '#3A2A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这孽畜是我看牛童子走了神', 0, -12);
  ctx.fillText('偷了金刚琢下界，我且收回', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(900, 186);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('棒也回来了，多谢老君！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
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
