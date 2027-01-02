// ============================================================
//  levels/l8/art.js —— 3-3 · 七圣结拜（花果山 · 复用 mountain 主题）
//  只在 mountain 主题上改三处：结拜香案终点 / 六王 NPC / 「七圣结拜」结局幕
// ============================================================
import { art as MOUNT } from '../l1/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, INK, FONT, rr, oCircle, oRR, sparkle } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawDemonKingArt } from '../../art/people.js';
import { drawMountainBg } from '../../art/scenery.js';
import { getLang } from '../../i18n.js';

/* ---------- 终点：结拜香案（供桌 + 香炉 + 酒坛 + 彩旗 + 香烟） ---------- */
function drawFeastGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y;
  const w = e.w || 60, h = e.h || 64;
  if (x > W + 220 || x + w < -220) return;
  const cx = x + w / 2;
  const by = y + h;              // 地面

  // 背后光晕
  const glow = ctx.createRadialGradient(cx, by - 34, 6, cx, by - 34, 92);
  glow.addColorStop(0, 'rgba(255,236,170,0.55)');
  glow.addColorStop(0.5, 'rgba(255,200,90,0.18)');
  glow.addColorStop(1, 'rgba(255,200,90,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(cx - 100, by - 130, 200, 150);

  // 两根彩旗杆 + 红幡
  for (const sd of [-1, 1]) {
    const px = cx + sd * 46;
    ctx.strokeStyle = '#7A4E24';
    ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(px, by); ctx.lineTo(px, by - 96); ctx.stroke();
    const sw = Math.sin(t * 2 + sd) * 4;
    ctx.fillStyle = sd < 0 ? '#C73B32' : '#E0A62E';
    ctx.beginPath();
    ctx.moveTo(px, by - 94);
    ctx.quadraticCurveTo(px + sd * 12, by - 86 + sw, px + sd * 6, by - 68);
    ctx.lineTo(px + sd * 16, by - 60);
    ctx.quadraticCurveTo(px + sd * 8, by - 78, px, by - 72);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
  }

  // 供桌
  oRR(ctx, cx - 40, by - 30, 80, 8, 3, '#8A5A2A', INK, 1.3);        // 桌面
  oRR(ctx, cx - 34, by - 23, 68, 5, 2, '#6E441C', INK, 1.1);
  for (const sd of [-1, 1]) oRR(ctx, cx + sd * 30 - 3, by - 22, 6, 22, 2, '#7A4E24', INK, 1.1);
  // 桌围红布
  ctx.fillStyle = '#B3322C';
  ctx.beginPath();
  ctx.moveTo(cx - 26, by - 24); ctx.lineTo(cx + 26, by - 24);
  ctx.lineTo(cx + 22, by - 8); ctx.lineTo(cx - 22, by - 8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#F2C14E'; ctx.lineWidth = 1.4; ctx.stroke();

  // 桌上：香炉（中）、酒坛（左右）
  const potY = by - 31;
  oCircle(ctx, cx, potY - 7, 8.6, '#9C7A3C', INK, 1.3);              // 香炉身
  oRR(ctx, cx - 10, potY - 16, 20, 5, 2, '#C8A050', INK, 1.1);       // 炉口
  for (const sd of [-1, 1]) oRR(ctx, cx + sd * 9 - 2, potY - 2, 4, 6, 1.5, '#8A6A32', INK, 1);  // 炉足
  // 三炷香
  ctx.strokeStyle = '#E8D8B0'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(cx + i * 3.4, potY - 16);
    ctx.lineTo(cx + i * 5, potY - 30);
    ctx.stroke();
  }
  // 香烟
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.32 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(235,240,248,${0.42 * (1 - ph)})`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx + (i - 1) * 5, potY - 32);
    ctx.bezierCurveTo(cx + (i - 1) * 5 - 16, potY - 46 - ph * 24,
      cx + (i - 1) * 5 + 16, potY - 58 - ph * 30,
      cx + (i - 1) * 5 + Math.sin(t + i) * 8, potY - 82 - ph * 34);
    ctx.stroke();
  }
  // 酒坛 ×2
  for (const sd of [-1, 1]) {
    const jx = cx + sd * 22;
    ctx.fillStyle = '#3E4A5A';
    ctx.beginPath(); ctx.ellipse(jx, potY - 9, 8, 10, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
    oRR(ctx, jx - 4.6, potY - 21, 9.2, 4.6, 2, '#C8A050', INK, 1);
    oRR(ctx, jx - 6, potY - 14, 12, 4, 2, '#C73B32', null, 0);       // 红封条
  }

  // 金色星点
  for (let i = 0; i < 8; i++) {
    const ph = (t * 0.5 + i * 0.125) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, cx - 44 + (i * 13) % 88, by - 10 - ph * 96, 2.4 + (i % 3), '#FFE9A8');
    ctx.restore();
  }
}

function drawEntities(ctx, world, t) {
  const cam = world.cam.x;
  for (const m of world.movers) E.drawMover(ctx, m, t, cam);
  const feast = world.level && world.level.goalKind === 'feast';
  for (const e of world.entities) {
    if (e.kind === 'deco') continue;
    const margin = e.kind === 'goal' ? 200 : 80;
    if (e.x + e.w < cam - margin || e.x > cam + W + margin) continue;
    switch (e.kind) {
      case 'walker': E.drawWalker(ctx, e, t, cam); break;
      case 'flyer': E.drawFlyer(ctx, e, t, cam); break;
      case 'peach': E.drawPeach(ctx, e, t, cam); break;
      case 'jade': E.drawJade(ctx, e, t, cam); break;
      case 'heart': E.drawHeartPickup(ctx, e, t, cam); break;
      case 'crate': E.drawCrate(ctx, e, t, cam); break;
      case 'checkpoint': E.drawCheckpoint(ctx, e, t, cam); break;
      case 'goal': if (feast) drawFeastGoal(ctx, e, t, cam); else E.drawGoal(ctx, e, t, cam); break;
      case 'sign': E.drawSign(ctx, e, t, cam); break;
      case 'npc': E.drawNpc(ctx, e, t, cam, world); break;
      case 'player': E.drawPlayer(ctx, e, t, cam); break;
    }
  }
  if (world.player) E.drawPlayer(ctx, world.player, t, cam);
}

/* ---------- 结局幕：七圣结拜（花果山，供桌香案 + 七人分列两侧） ---------- */
function sceneSixKings(ctx, t, prog) {
  const GY = 366;

  /* ---- 花果山天幕 ---- */
  drawMountainBg(ctx, t, 300);
  // 暖阳
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sun = ctx.createRadialGradient(880, 120, 10, 880, 120, 300);
  sun.addColorStop(0, 'rgba(255,224,150,0.16)');
  sun.addColorStop(0.4, 'rgba(255,196,110,0.07)');
  sun.addColorStop(1, 'rgba(255,170,80,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(480, 0, 600, 460);
  ctx.restore();

  /* ---- 远景：桃林 + 瀑布 ---- */
  for (const [tx, ty, ts] of [[214, GY - 8, 0.9], [300, GY - 4, 0.72], [716, GY - 6, 0.8], [800, GY - 2, 0.7], [886, GY - 8, 0.86]]) {
    ctx.save();
    ctx.translate(tx, ty); ctx.scale(ts, ts);
    ctx.fillStyle = '#6A4A2E';
    ctx.beginPath();
    ctx.moveTo(-6, 0); ctx.quadraticCurveTo(-2, -26, -4, -46);
    ctx.lineTo(4, -46); ctx.quadraticCurveTo(2, -26, 6, 0); ctx.closePath(); ctx.fill();
    for (const [dx, dy, rr2, col] of [[0, -58, 26, '#E58AA0'], [-20, -48, 18, '#F2A6B8'], [20, -46, 19, '#D8708A'], [0, -78, 18, '#F7BFCE']]) {
      ctx.beginPath(); ctx.arc(dx, dy, rr2, 0, TAU);
      ctx.fillStyle = col; ctx.fill();
      ctx.strokeStyle = 'rgba(120,58,80,0.5)'; ctx.lineWidth = 1.2; ctx.stroke();
    }
    ctx.restore();
  }
  ctx.save();
  const wfx = 946;
  ctx.beginPath();
  ctx.moveTo(wfx - 20, GY - 146); ctx.lineTo(wfx + 22, GY - 146);
  ctx.lineTo(wfx + 30, GY + 4); ctx.lineTo(wfx - 26, GY + 4);
  ctx.closePath();
  const wg2 = ctx.createLinearGradient(wfx, GY - 146, wfx, GY + 4);
  wg2.addColorStop(0, 'rgba(226,246,255,0.9)');
  wg2.addColorStop(0.6, 'rgba(176,224,246,0.7)');
  wg2.addColorStop(1, 'rgba(236,250,255,0.9)');
  ctx.fillStyle = wg2; ctx.fill();
  ctx.restore();

  /* ---- 演武场（草地石台） ---- */
  const gg = ctx.createLinearGradient(0, GY - 10, 0, H);
  gg.addColorStop(0, '#8FC46A');
  gg.addColorStop(0.4, '#5E8C4E');
  gg.addColorStop(1, '#2A4228');
  ctx.fillStyle = gg;
  ctx.beginPath();
  ctx.moveTo(0, GY + 2);
  ctx.quadraticCurveTo(W * 0.3, GY - 16, W * 0.62, GY);
  ctx.quadraticCurveTo(W * 0.86, GY + 12, W, GY - 4);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  // 草丛
  ctx.strokeStyle = 'rgba(214,238,150,0.6)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 40; i++) {
    const gx = (i * 47.3) % W;
    const gyy = GY + 8 + Math.sin(gx * 0.02) * 6 + (i % 3) * 6;
    const bend = Math.sin(t * 1.6 + i) * 3;
    ctx.beginPath();
    ctx.moveTo(gx, gyy + 8);
    ctx.quadraticCurveTo(gx + bend, gyy - 4, gx + bend * 1.5, gyy - 14);
    ctx.stroke();
  }

  /* ---- 大旗「花果山」（中后方） ---- */
  ctx.save();
  ctx.strokeStyle = '#6E441C'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(512, GY - 4); ctx.lineTo(512, GY - 236); ctx.stroke();
  const sw = Math.sin(t * 1.7) * 6;
  ctx.beginPath();
  ctx.moveTo(512, GY - 232);
  ctx.quadraticCurveTo(560 + sw, GY - 214, 548 + sw, GY - 168);
  ctx.lineTo(580 + sw, GY - 150);
  ctx.quadraticCurveTo(566 + sw, GY - 192, 530, GY - 188);
  ctx.quadraticCurveTo(540, GY - 210, 512, GY - 200);
  ctx.closePath();
  ctx.fillStyle = '#C73B32'; ctx.fill();
  ctx.strokeStyle = 'rgba(247,208,116,0.9)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.save();
  ctx.translate(542 + sw * 0.5, GY - 202);
  ctx.font = `700 16px ${FONT}`;
  ctx.fillStyle = '#FFF3CE';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '花果山' : 'HUAGUO', 0, 0);
  ctx.restore();
  ctx.restore();

  /* ---- 群猴演武（左侧两排，齐挥木棒） ---- */
  const drill = [
    [120, 0.92, 0.0], [176, 0.86, 0.7], [232, 0.9, 1.4],
    [96, 0.78, 2.1], [154, 0.74, 2.8], [208, 0.76, 3.5],
  ];
  for (const [dx, ds, ph] of drill) {
    const swing = Math.sin(t * 2.4 + ph);
    ctx.save();
    ctx.globalAlpha = 0.22; ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.ellipse(dx, GY + 12 + (ds < 0.8 ? 8 : 0), 16, 4, 0, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.translate(dx, GY + 10 + (ds < 0.8 ? 8 : 0));
    ctx.scale(ds, ds);
    drawMonkeyBody(ctx, pose({ animT: t, onGround: true, forceAng: -0.7 + swing * 0.5, form: { armor: false, staff: true, cloud: false } }), t);
    ctx.restore();
  }

  /* ---- 悟空（居中，金甲，抱拳迎接） ---- */
  ctx.save();
  ctx.globalAlpha = 0.26; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(430, GY + 18, 40, 10, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const gl = ctx.createRadialGradient(392, GY - 70, 8, 392, GY - 70, 120);
  gl.addColorStop(0, 'rgba(255,232,160,0.34)');
  gl.addColorStop(1, 'rgba(255,220,120,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(300, GY - 200, 260, 220);
  ctx.restore();
  ctx.save();
  ctx.translate(392, GY + 10);
  ctx.scale(2.2, 2.2);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, forceAng: -1.15, form: { armor: true, staff: false, cloud: false } }), t);
  ctx.restore();
  // 悟空气泡「诸位哥哥，请！」
  ctx.save();
  const ba = 0.92;
  ctx.globalAlpha = ba;
  ctx.translate(372, GY - 150 + Math.sin(t * 1.7) * 4);
  ctx.beginPath(); ctx.ellipse(0, 0, 86, 26, 0, 0, TAU);
  ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.strokeStyle = 'rgba(80,54,28,0.6)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(18, 22); ctx.lineTo(6, 40); ctx.lineTo(-6, 21); ctx.closePath();
  ctx.fillStyle = 'rgba(255,252,238,0.94)'; ctx.fill();
  ctx.fillStyle = '#5A3A1A';
  ctx.font = `700 17px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '诸位哥哥，请！' : 'Welcome, brothers!', 0, 1);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 六位大魔王（右侧前后两排而来，各带名号幡 + 兵器） ---- */
  const ROW = [
    { kind: 'yurong', x: 636, sc: 1.2, nm: '禺狨王', col: '#A6522A', wp: 'hammer', back: true },
    { kind: 'mihou',  x: 756, sc: 1.18, nm: '猕猴王', col: '#3E7A54', wp: 'rod', back: true },
    { kind: 'peng',   x: 876, sc: 1.2, nm: '鹏魔王', col: '#6A4A9E', wp: 'halberd', back: true },
    { kind: 'shituo', x: 692, sc: 1.42, nm: '狮驼王', col: '#8A6A26', wp: 'blade' },
    { kind: 'jiao',   x: 812, sc: 1.4, nm: '蛟魔王', col: '#1E6C8E', wp: 'trident' },
    { kind: 'niu',    x: 934, sc: 1.5, nm: '牛魔王', col: '#8E2E26', wp: 'staff' },
  ];
  ROW.forEach((k, i) => {
    const gy2 = k.back ? GY - 22 : GY + 8;
    const step = Math.sin(t * 1.6 + i * 0.5) * 2;
    // 竖向名号幡（挂在长杆上，名字竖排）
    ctx.save();
    ctx.strokeStyle = '#6E441C'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(k.x + 34, gy2 + 4); ctx.lineTo(k.x + 34, gy2 - 300); ctx.stroke();
    const sw3 = Math.sin(t * 1.5 + i) * 3;
    const bw = 34, bh = 96;
    ctx.beginPath();
    ctx.moveTo(k.x + 34, gy2 - 294);
    ctx.lineTo(k.x + 34 - bw + sw3, gy2 - 288);
    ctx.lineTo(k.x + 34 - bw + sw3 * 1.4, gy2 - 294 + bh);
    ctx.lineTo(k.x + 34, gy2 - 294 + bh - 8);
    ctx.closePath();
    ctx.fillStyle = k.col; ctx.fill();
    ctx.strokeStyle = 'rgba(247,208,116,0.9)'; ctx.lineWidth = 1.8; ctx.stroke();
    // 竖排三字
    ctx.font = `700 19px ${FONT}`;
    ctx.fillStyle = '#FFF6DC';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const chars = getLang() === 'zh' ? k.nm.split('') : [k.nm.slice(0, 2), k.nm.slice(2)];
    chars.forEach((ch, j) => {
      ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(36,22,10,0.85)';
      ctx.strokeText(ch, k.x + 34 - bw / 2 + sw3 * 0.6, gy2 - 294 + 24 + j * 30);
      ctx.fillText(ch, k.x + 34 - bw / 2 + sw3 * 0.6, gy2 - 294 + 24 + j * 30);
    });
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.22; ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.ellipse(k.x, gy2 + 4, 24, 6, 0, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.translate(k.x, gy2 + step);
    ctx.scale(k.sc, k.sc);
    drawDemonKingArt(ctx, 0, 0, t, i * 1.3, k.kind);
    ctx.save();
    ctx.translate(-14, -30);
    ctx.rotate(0.16);
    drawKingWeapon(ctx, k.wp, t);
    ctx.restore();
    ctx.restore();
    for (let j = 0; j < 2; j++) {
      const ph = (t * 0.5 + j * 0.5 + i * 0.17) % 1;
      ctx.globalAlpha = (1 - ph) * 0.7;
      sparkle(ctx, k.x - 18 + j * 36, gy2 - 60 - ph * 70, 3.2 - ph * 1.6, k.col);
    }
    ctx.globalAlpha = 1;
  });

  /* ---- 桌上酒坛（迎接） ---- */
  for (const [fx, fy] of [[470, GY + 22], [356, GY + 26]]) {
    ctx.save();
    ctx.translate(fx, fy); ctx.scale(0.9, 0.9);
    ctx.fillStyle = '#3E4A5A';
    ctx.beginPath(); ctx.ellipse(0, -16, 14, 17, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
    oRR(ctx, -8, -36, 16, 8, 3, '#C8A050', INK, 1.1);
    oRR(ctx, -11, -26, 22, 7, 3, '#B3322C', null, 0);
    ctx.restore();
  }

  /* ---- 飞鸟 / 花瓣 / 光点 ---- */
  ctx.strokeStyle = 'rgba(255,252,236,0.7)'; ctx.lineWidth = 1.9; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const bx = ((i * 152 + t * 26) % (W + 170)) - 85;
    const by = 64 + (i % 4) * 26 + Math.sin(t * 1.1 + i) * 6;
    const flap = Math.sin(t * 6 + i * 1.3) * 4.4;
    ctx.beginPath();
    ctx.moveTo(bx - 9, by + flap);
    ctx.quadraticCurveTo(bx - 3, by - 4.6, bx, by);
    ctx.quadraticCurveTo(bx + 3, by - 4.6, bx + 9, by + flap);
    ctx.stroke();
  }
  for (let i = 0; i < 18; i++) {
    const ph = (t * (0.1 + (i % 5) * 0.03) + i * 0.137) % 1;
    const qx = ((i * 137.5 + Math.sin(t * 0.7 + i) * 40) % (W + 80)) - 40;
    const qy = -16 + ph * (H - 170);
    ctx.save();
    ctx.translate(qx, qy);
    ctx.rotate(t * 1.5 + i * 1.3);
    ctx.globalAlpha = 0.55 + 0.3 * Math.sin(t * 3 + i);
    ctx.fillStyle = i % 3 ? '#F7C4D4' : '#FFF0C8';
    ctx.beginPath(); ctx.ellipse(0, 0, 4.8, 2.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

function sceneOath(ctx, t, prog) {
  const GY = 372;                         // 人物脚底：留在文字条上方
  const AX = 512;                         // 香案中心

  drawMountainBg(ctx, t, 300);

  // 夕阳暖光（右上方）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sun = ctx.createRadialGradient(860, 170, 10, 860, 170, 330);
  sun.addColorStop(0, 'rgba(255,206,120,0.26)');
  sun.addColorStop(0.4, 'rgba(255,170,90,0.10)');
  sun.addColorStop(1, 'rgba(255,150,60,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(420, 0, 700, 576);
  ctx.restore();

  // 远山 + 草地
  ctx.fillStyle = '#4F7A4A';
  ctx.beginPath();
  ctx.moveTo(0, GY + 4);
  ctx.quadraticCurveTo(W * 0.3, GY - 14, W * 0.62, GY - 2);
  ctx.quadraticCurveTo(W * 0.85, GY + 8, W, GY - 8);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5F8C55';
  ctx.beginPath();
  ctx.moveTo(0, GY + 16);
  ctx.quadraticCurveTo(W * 0.4, GY + 2, W, GY + 16);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

  // 桃源 + 瀑布（花果山特征）
  for (const [tx, ty, ts] of [[300, GY - 6, 0.9], [398, GY - 2, 0.76], [606, GY - 4, 0.82], [690, GY - 2, 0.7]]) {
    ctx.save();
    ctx.translate(tx, ty); ctx.scale(ts, ts);
    ctx.fillStyle = '#6A4A2E';
    ctx.beginPath();
    ctx.moveTo(-6, 0); ctx.quadraticCurveTo(-2, -26, -4, -46);
    ctx.lineTo(4, -46); ctx.quadraticCurveTo(2, -26, 6, 0); ctx.closePath(); ctx.fill();
    for (const [dx, dy, rr2, col] of [[0, -58, 26, '#E58AA0'], [-20, -48, 18, '#F2A6B8'], [20, -46, 19, '#D8708A'], [0, -78, 18, '#F7BFCE']]) {
      ctx.beginPath(); ctx.arc(dx, dy, rr2, 0, TAU);
      ctx.fillStyle = col; ctx.fill();
      ctx.strokeStyle = 'rgba(120,58,80,0.5)'; ctx.lineWidth = 1.2; ctx.stroke();
    }
    ctx.restore();
  }
  // 瀑布（左后，白练）
  ctx.save();
  ctx.globalAlpha = 0.85;
  const wfx = 96;
  ctx.beginPath();
  ctx.moveTo(wfx - 22, GY - 150); ctx.lineTo(wfx + 24, GY - 150);
  ctx.lineTo(wfx + 34, GY + 6); ctx.lineTo(wfx - 30, GY + 6);
  ctx.closePath();
  const wg2 = ctx.createLinearGradient(wfx, GY - 150, wfx, GY + 6);
  wg2.addColorStop(0, 'rgba(226,246,255,0.9)');
  wg2.addColorStop(0.6, 'rgba(180,226,246,0.7)');
  wg2.addColorStop(1, 'rgba(236,250,255,0.9)');
  ctx.fillStyle = wg2; ctx.fill();
  // 水流纹（下落）
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 6; i++) {
    const ph = (t * 0.9 + i * 0.16) % 1;
    const xx = wfx - 18 + i * 9;
    ctx.beginPath();
    ctx.moveTo(xx, GY - 148 + ph * 60);
    ctx.lineTo(xx + 2, GY - 120 + ph * 60);
    ctx.stroke();
  }
  // 水花
  for (let i = 0; i < 6; i++) {
    const ph = (t * 1.1 + i * 0.17) % 1;
    ctx.beginPath();
    ctx.arc(wfx - 22 + i * 10, GY + 4 - ph * 20, 6 - ph * 3, 0, TAU);
    ctx.fillStyle = `rgba(255,255,255,${(0.6 * (1 - ph)).toFixed(3)})`; ctx.fill();
  }
  ctx.restore();
  // 远处水帘洞（右上，淡）
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = '#6E5A4C';
  ctx.beginPath();
  ctx.moveTo(690, GY - 4);
  ctx.quadraticCurveTo(720, GY - 108, 748, GY - 132);
  ctx.quadraticCurveTo(792, GY - 150, 828, GY - 126);
  ctx.quadraticCurveTo(852, GY - 92, 878, GY - 4);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(226,246,255,0.7)';
  ctx.fillRect(762, GY - 122, 48, 122);
  ctx.restore();

  // 两侧彩幡
  for (const [px, col] of [[60, '#C73B32'], [958, '#E0A62E']]) {
    ctx.strokeStyle = '#6E441C'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(px, GY + 10); ctx.lineTo(px, GY - 168); ctx.stroke();
    const sw = Math.sin(t * 1.8 + px) * 5;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(px, GY - 166);
    ctx.quadraticCurveTo(px + 26, GY - 150 + sw, px + 16, GY - 100);
    ctx.lineTo(px + 40, GY - 84);
    ctx.quadraticCurveTo(px + 30, GY - 118, px + 6, GY - 112);
    ctx.quadraticCurveTo(px + 14, GY - 136, px, GY - 124);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  }

  // 香案台基（石阶）+ 红毯
  oRR(ctx, AX - 96, GY - 10, 192, 14, 4, '#8E8778', INK, 1.4);
  oRR(ctx, AX - 78, GY - 22, 156, 14, 4, '#9C9686', INK, 1.3);
  ctx.fillStyle = '#B3322C';
  ctx.beginPath();
  ctx.moveTo(AX - 46, GY - 10); ctx.lineTo(AX + 46, GY - 10);
  ctx.lineTo(AX + 36, GY + 26); ctx.lineTo(AX - 36, GY + 26);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#F2C14E'; ctx.lineWidth = 1.6; ctx.stroke();

  // 供桌（大）
  const TY = GY - 22;
  oRR(ctx, AX - 66, TY - 40, 132, 12, 4, '#8A5A2A', INK, 1.5);
  oRR(ctx, AX - 58, TY - 29, 116, 8, 3, '#6E441C', INK, 1.2);
  for (const sd of [-1, 1]) oRR(ctx, AX + sd * 48 - 6, TY - 28, 12, 24, 3, '#7A4E24', INK, 1.2);
  // 桌围红布 + 金边 + 金纹
  ctx.fillStyle = '#B3322C';
  ctx.beginPath();
  ctx.moveTo(AX - 44, TY - 29); ctx.lineTo(AX + 44, TY - 29);
  ctx.lineTo(AX + 38, TY - 4); ctx.lineTo(AX - 38, TY - 4);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#F2C14E'; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.strokeStyle = 'rgba(242,193,78,0.85)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(AX, TY - 16, 9, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(AX - 9, TY - 16); ctx.lineTo(AX + 9, TY - 16); ctx.stroke();

  // 桌上：香炉（中大）+ 三炷香 + 双烛 + 酒坛
  const py0 = TY - 52;
  oCircle(ctx, AX, py0, 15, '#9C7A3C', INK, 1.5);
  oRR(ctx, AX - 17, py0 - 14, 34, 8, 3, '#C8A050', INK, 1.2);
  for (const sd of [-1, 1]) oRR(ctx, AX + sd * 12 - 3, py0 + 6, 6, 8, 2, '#8A6A32', INK, 1);
  ctx.strokeStyle = '#F2E6C4'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(AX + i * 6, py0 - 14); ctx.lineTo(AX + i * 9, py0 - 42); ctx.stroke(); }
  // 香烟（三道）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.3 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(238,244,250,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(AX + (i - 1) * 9, py0 - 46);
    ctx.bezierCurveTo(AX + (i - 1) * 9 - 30, py0 - 84 - ph * 26, AX + (i - 1) * 9 + 30, py0 - 112 - ph * 30,
      AX + (i - 1) * 9 + Math.sin(t + i) * 14, py0 - 156 - ph * 40);
    ctx.stroke();
  }
  // 红烛 ×2
  for (const sd of [-1, 1]) {
    const cx0 = AX + sd * 50;
    oRR(ctx, cx0 - 4, py0 - 4, 8, 24, 3, '#C73B32', INK, 1.1);
    const fh = 8 + Math.sin(t * 9 + sd) * 2.2;
    const fg = ctx.createRadialGradient(cx0, py0 - 10, 1, cx0, py0 - 10, fh * 1.5);
    fg.addColorStop(0, 'rgba(255,250,200,0.95)');
    fg.addColorStop(0.5, 'rgba(255,196,70,0.75)');
    fg.addColorStop(1, 'rgba(255,140,30,0)');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.ellipse(cx0, py0 - 10, fh * 0.6, fh, 0, 0, TAU); ctx.fill();
  }
  // 酒坛（台基两侧地上）
  for (const sd of [-1, 1]) {
    const jx = AX + sd * 82;
    ctx.fillStyle = '#3E4A5A';
    ctx.beginPath(); ctx.ellipse(jx, GY - 20, 15, 19, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
    oRR(ctx, jx - 8, GY - 42, 16, 8, 3, '#C8A050', INK, 1.1);
    oRR(ctx, jx - 10, GY - 30, 20, 7, 3, '#C73B32', null, 0);
  }

  // 六位兄长（名号大旗 + 各异兵器 + 体型差异），分列香案两侧各自举碗
  const ROW = [
    { kind: 'niu',    x: 108, sc: 2.02, nm: '牛魔王', col: '#8E2E26', wp: 'staff' },
    { kind: 'jiao',   x: 232, sc: 1.66, nm: '蛟魔王', col: '#1E6C8E', wp: 'trident' },
    { kind: 'peng',   x: 346, sc: 1.70, nm: '鹏魔王', col: '#6A4A9E', wp: 'halberd' },
    { kind: 'shituo', x: 660, sc: 1.74, nm: '狮驼王', col: '#8A6A26', wp: 'blade' },
    { kind: 'mihou',  x: 772, sc: 1.58, nm: '猕猴王', col: '#3E7A54', wp: 'rod' },
    { kind: 'yurong', x: 878, sc: 1.68, nm: '禺狨王', col: '#A6522A', wp: 'hammer' },
  ];
  ROW.forEach((k, i) => {
    // 名号大旗（竖幡，抬到人物头顶上方，三字竖排可读）
    const fx = k.x + (k.x < 512 ? -34 : 34);
    ctx.save();
    ctx.strokeStyle = '#6E441C'; ctx.lineWidth = 3.6;
    ctx.beginPath(); ctx.moveTo(fx, GY + 6); ctx.lineTo(fx, GY - 300); ctx.stroke();
    const sw2 = Math.sin(t * 1.5 + i) * 3;
    const bw2 = 36, bh2 = 100;
    ctx.beginPath();
    ctx.moveTo(fx, GY - 296);
    ctx.lineTo(fx + (k.x < 512 ? bw2 : -bw2) + sw2, GY - 290);
    ctx.lineTo(fx + (k.x < 512 ? bw2 : -bw2) + sw2 * 1.4, GY - 296 + bh2);
    ctx.lineTo(fx, GY - 296 + bh2 - 8);
    ctx.closePath();
    ctx.fillStyle = k.col; ctx.fill();
    ctx.strokeStyle = 'rgba(247,208,116,0.9)'; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.font = `700 20px ${FONT}`;
    ctx.fillStyle = '#FFF6DC';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    [0, 1, 2].forEach((j) => {
      const cxp = fx + (k.x < 512 ? bw2 / 2 : -bw2 / 2) + sw2 * 0.5;
      const cyp = GY - 296 + 26 + j * 30;
      ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(36,22,10,0.85)';
      ctx.strokeText(k.nm[j], cxp, cyp);
      ctx.fillText(k.nm[j], cxp, cyp);
    });
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.26; ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.ellipse(k.x, GY + 6, 30 * k.sc / 1.7, 7, 0, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.translate(k.x, GY);
    ctx.scale(k.sc, k.sc);
    drawDemonKingArt(ctx, 0, 0, t, i * 1.3, k.kind);
    // 兵器（每种不同剪影，插在身侧）
    ctx.save();
    ctx.translate(k.x < 512 ? -14 : 14, -30);
    ctx.rotate(k.x < 512 ? 0.16 : -0.16);
    drawKingWeapon(ctx, k.wp, t);
    ctx.restore();
    ctx.restore();
    // 举起的酒碗
    const lift = Math.sin(t * 2.2 + i * 0.8) * 5;
    drawCup(ctx, k.x + 20 * k.sc, GY - 66 * k.sc - lift);
  });

  // 宴席（地上酒坛、果盘、大碗）
  for (const [fx, fy, fs] of [[176, GY + 20, 1.0], [300, GY + 30, 0.86], [742, GY + 26, 0.94], [846, GY + 16, 1.0]]) {
    ctx.save();
    ctx.translate(fx, fy); ctx.scale(fs, fs);
    ctx.fillStyle = '#3E4A5A';
    ctx.beginPath(); ctx.ellipse(0, -16, 14, 17, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
    oRR(ctx, -8, -36, 16, 8, 3, '#C8A050', INK, 1.1);
    oRR(ctx, -11, -26, 22, 7, 3, '#B3322C', null, 0);
    ctx.restore();
  }
  for (const [fx, fy] of [[398, GY + 22], [628, GY + 20]]) {
    ctx.save();
    ctx.translate(fx, fy);
    ctx.fillStyle = '#B98B54';
    ctx.beginPath(); ctx.ellipse(0, 0, 22, 7, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
    for (let i = 0; i < 5; i++) {
      const ax = -14 + i * 7, ay = -6 - (i % 2) * 3;
      ctx.beginPath(); ctx.arc(ax, ay, 4.6, 0, TAU);
      ctx.fillStyle = i % 2 ? '#D8423A' : '#E8A23C'; ctx.fill();
      ctx.strokeStyle = 'rgba(60,30,20,0.6)'; ctx.lineWidth = 1; ctx.stroke();
    }
    ctx.restore();
  }

  // 悟空（金甲，站在香案左前）
  const wk = 420;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const gl = ctx.createRadialGradient(wk, GY - 74, 8, wk, GY - 74, 110);
  gl.addColorStop(0, 'rgba(255,232,160,0.45)');
  gl.addColorStop(1, 'rgba(255,220,120,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(wk - 120, GY - 190, 240, 200);
  ctx.restore();
  ctx.save();
  ctx.translate(wk, GY + 2);
  ctx.scale(1.98, 1.98);
  ctx.translate(0, Math.sin(t * 1.5) * 1.1);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, form: { armor: true, staff: true, cloud: true } }), t);
  ctx.restore();
  drawCup(ctx, wk + 30, GY - 88 - Math.sin(t * 2.2 + 3) * 5);

  // 飘落金屑
  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.28 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8;
    sparkle(ctx, 50 + ((i * 137) % (W - 100)) + Math.sin(t + i) * 14, 30 + ph * (GY + 30), 2.2 + (i % 3), '#FFEFB0');
    ctx.restore();
  }
}


/* 六魔王兵器（各有剪影）：staff 混铁棍 / trident 三叉戟 / halberd 方天戟 / blade 环首大刀 / rod 长棍 / hammer 金锤 */
function drawKingWeapon(ctx, kind, t) {
  const gold = '#E8C05A', wood = '#7A5230', steel = '#C8D4DE';
  ctx.lineCap = 'round';
  if (kind === 'staff') {                       // 混铁棍（粗）
    const g = ctx.createLinearGradient(-4, 0, 5, 0);
    g.addColorStop(0, '#2A2E36'); g.addColorStop(0.5, '#6E7A88'); g.addColorStop(1, '#22262E');
    ctx.strokeStyle = g; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(0, 26); ctx.lineTo(0, -66); ctx.stroke();
    ctx.strokeStyle = gold; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-2, 20); ctx.lineTo(2, 12); ctx.moveTo(-2, -58); ctx.lineTo(2, -50); ctx.stroke();
  } else if (kind === 'trident') {              // 三叉戟
    ctx.strokeStyle = wood; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 24); ctx.lineTo(0, -52); ctx.stroke();
    ctx.strokeStyle = steel; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, -50); ctx.lineTo(0, -76); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-11, -66); ctx.quadraticCurveTo(-11, -56, 0, -52); ctx.quadraticCurveTo(11, -56, 11, -66); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-11, -66); ctx.lineTo(-11, -74); ctx.moveTo(11, -66); ctx.lineTo(11, -74); ctx.stroke();
  } else if (kind === 'halberd') {              // 方天戟（弯月刃）
    ctx.strokeStyle = wood; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 24); ctx.lineTo(0, -56); ctx.stroke();
    ctx.strokeStyle = steel; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, -54); ctx.lineTo(0, -80); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(4, -70); ctx.quadraticCurveTo(22, -62, 16, -44);
    ctx.quadraticCurveTo(12, -54, 4, -56); ctx.closePath();
    ctx.fillStyle = steel; ctx.fill();
  } else if (kind === 'blade') {                // 环首大刀
    ctx.strokeStyle = wood; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 22); ctx.lineTo(0, -34); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -34); ctx.quadraticCurveTo(14, -46, 10, -76);
    ctx.lineTo(2, -78); ctx.quadraticCurveTo(2, -50, -2, -36); ctx.closePath();
    ctx.fillStyle = steel; ctx.fill();
    ctx.strokeStyle = 'rgba(60,70,80,0.8)'; ctx.lineWidth = 1.2; ctx.stroke();
  } else if (kind === 'rod') {                  // 长棍
    const g = ctx.createLinearGradient(-3, 0, 4, 0);
    g.addColorStop(0, '#8A5E2E'); g.addColorStop(0.5, '#D8B072'); g.addColorStop(1, '#7A5228');
    ctx.strokeStyle = g; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 26); ctx.lineTo(0, -74); ctx.stroke();
  } else {                                      // 金锤
    ctx.strokeStyle = wood; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 22); ctx.lineTo(0, -44); ctx.stroke();
    ctx.fillStyle = gold;
    ctx.beginPath(); ctx.arc(0, -54, 13, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(80,50,12,0.8)'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = 'rgba(255,246,200,0.75)';
    ctx.beginPath(); ctx.ellipse(-4, -58, 4.4, 3, -0.4, 0, TAU); ctx.fill();
  }
}

/* 一只小酒碗（举起来） */
function drawCup(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#E8E2D0';
  ctx.beginPath();
  ctx.ellipse(0, 0, 9, 5, 0, 0, Math.PI);
  ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.ellipse(0, 0, 9, 5, 0, 0, Math.PI); ctx.stroke();
  ctx.fillStyle = 'rgba(255,240,200,0.95)';
  ctx.beginPath(); ctx.ellipse(0, 0, 7.6, 2.4, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#E8E2D0'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-6, 4); ctx.lineTo(-6, 9); ctx.moveTo(6, 4); ctx.lineTo(6, 9); ctx.stroke();
  ctx.restore();
}

export const art = {
  ...MOUNT,
  name: 'huaguo',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...MOUNT.scenes,
    oath: sceneOath,
    sixkings: sceneSixKings,
  },
};
