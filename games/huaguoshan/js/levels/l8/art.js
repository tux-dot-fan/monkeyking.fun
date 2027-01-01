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

  // 六位兄长 + 悟空（分列香案两侧，各自举碗）
  const ROW = [
    { kind: 'niu', x: 112, sc: 1.74 }, { kind: 'jiao', x: 222, sc: 1.68 }, { kind: 'peng', x: 330, sc: 1.64 },
    { kind: 'shituo', x: 668, sc: 1.72 }, { kind: 'mihou', x: 770, sc: 1.66 }, { kind: 'yurong', x: 868, sc: 1.7 },
  ];
  ROW.forEach((k, i) => {
    ctx.save();
    ctx.translate(k.x, GY);
    ctx.scale(k.sc, k.sc);
    drawDemonKingArt(ctx, 0, 0, t, i * 1.3, k.kind);
    ctx.restore();
    // 举起的酒碗
    const lift = Math.sin(t * 2.2 + i * 0.8) * 5;
    drawCup(ctx, k.x + 20 * k.sc, GY - 66 * k.sc - lift);
  });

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
  ctx.scale(2.15, 2.15);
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
  },
};
