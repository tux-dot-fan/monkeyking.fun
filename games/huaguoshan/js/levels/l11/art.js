// ============================================================
//  levels/l11/art.js —— 4-2 · 天兵捉猴王（theme: battle，基于 huaguo/mountain）
//  天兵（walker）/ 飞将（flyer）/ 天兵帅营（goal） / 两幕场景
// ============================================================
import { art as GUO } from '../l8/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawTaibaiArt, drawJulingArt, drawNezhaArt, drawLiTianwangArt } from '../../art/people.js';
import { drawMountainBg } from '../../art/scenery.js';

/* ---------------- 天兵（walker） ---------------- */
function drawHeavenSoldier(ctx, e, t, cam) {
  const x = e.x + e.w / 2 - cam, y = e.y + e.h;
  if (x < -60 || x > W + 60) return;
  const dir = e.dir || 1;
  const seed = Number.isFinite(e.seed) ? e.seed : 0.3;
  const bob = Math.abs(Math.sin(t * 7 + seed * 6)) * 2.0;
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(dir < 0 ? -1 : 1, 1);
  ctx.fillStyle = 'rgba(0,0,0,0.26)';
  ctx.beginPath(); ctx.ellipse(0, bob + 1, 13, 4, 0, 0, TAU); ctx.fill();
  // 腿
  for (const sd of [-1, 1]) oRR(ctx, sd * 4.4 - 3, -12, 6, 12, 2, '#3A4256', INK, 1);
  // 甲身（金戈）
  const rg = ctx.createLinearGradient(0, -44, 0, -8);
  rg.addColorStop(0, '#D8B45A'); rg.addColorStop(1, '#8A6A2A');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-11, -8); ctx.quadraticCurveTo(-13, -34, -6, -44);
  ctx.lineTo(6, -44); ctx.quadraticCurveTo(13, -34, 11, -8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  // 腰带 + 护肩
  oRR(ctx, -11, -26, 22, 5, 2, '#B3322C', INK, 1);
  for (const sd of [-1, 1]) oCircle(ctx, sd * 11, -40, 5, '#C8A050', INK, 1.1);
  // 头（盔 + 红缨）
  ctx.save();
  ctx.translate(0, -50);
  sph(ctx, 0, 0, 8, 7.8, '#F2E2C8', '#DCC4A4', '#B49A78', INK, 1.3);
  ctx.fillStyle = '#C8A050';
  ctx.beginPath();
  ctx.moveTo(-9, -2); ctx.quadraticCurveTo(0, -16, 9, -2);
  ctx.lineTo(8, 3); ctx.lineTo(-8, 3); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.moveTo(0, -12); ctx.quadraticCurveTo(7, -22, 1, -28); ctx.quadraticCurveTo(-4, -20, 0, -12); ctx.fill();
  ctx.fillStyle = '#1A1A22';
  ctx.beginPath(); ctx.arc(-3, 0, 1.4, 0, TAU); ctx.arc(3, 0, 1.4, 0, TAU); ctx.fill();
  ctx.restore();
  // 长枪
  ctx.strokeStyle = '#8A7A5A'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(13, -4); ctx.lineTo(15, -62); ctx.stroke();
  ctx.fillStyle = '#E4ECF6';
  ctx.beginPath(); ctx.moveTo(15, -62); ctx.lineTo(12, -74); ctx.lineTo(18, -70); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.moveTo(15, -62); ctx.lineTo(20, -56); ctx.lineTo(11, -58); ctx.closePath(); ctx.fill();
  ctx.restore();
}

/* ---------------- 飞将（flyer） ---------------- */
function drawSkyGeneral(ctx, e, t, cam) {
  const sd = Number.isFinite(e.seed) ? e.seed : 0.41;
  const x = e.x + e.w / 2 - cam, y = e.y + e.h / 2 + Math.sin(t * 3 + sd * 6) * 4;
  if (x < -70 || x > W + 70) return;
  const dir = e.dir || 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir < 0 ? -1 : 1, 1);
  // 云托
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.beginPath();
  ctx.arc(-12, 14, 9, 0, TAU); ctx.arc(0, 10, 11, 0, TAU); ctx.arc(13, 14, 9, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(120,140,170,0.6)'; ctx.lineWidth = 1.2; ctx.stroke();
  // 小甲身
  ctx.fillStyle = '#B8C4D8';
  ctx.beginPath();
  ctx.ellipse(0, -2, 10, 13, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.moveTo(-4, -12); ctx.lineTo(4, -12); ctx.lineTo(0, 2); ctx.closePath(); ctx.fill();
  // 头盔
  ctx.fillStyle = '#E0B44A';
  ctx.beginPath(); ctx.arc(0, -16, 6.4, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = '#FFE8D2';
  ctx.beginPath(); ctx.arc(0, -14, 4.6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1A1A22';
  ctx.beginPath(); ctx.arc(-1.6, -14, 1, 0, TAU); ctx.arc(2, -14, 1, 0, TAU); ctx.fill();
  // 戟
  ctx.strokeStyle = '#8A7A5A'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(12, 8); ctx.lineTo(20, -34); ctx.stroke();
  ctx.fillStyle = '#E4ECF6';
  ctx.beginPath(); ctx.moveTo(20, -34); ctx.lineTo(17, -46); ctx.lineTo(23, -42); ctx.closePath(); ctx.fill();
  ctx.restore();
  // 飞行轨迹
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - dir * 26, y + 4);
  ctx.quadraticCurveTo(x - dir * 40, y + Math.sin(t * 5 + sd * 4) * 6, x - dir * 56, y + 10);
  ctx.stroke();
}

/* ---------------- 终点：天兵帅营（goalKind: camp） ---------------- */
function drawCampGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 280 || x + w < -280) return;
  const cx = x + w / 2, by = y + h;

  // 帅帐（大帐 + 尖顶）
  ctx.save();
  ctx.fillStyle = '#E8DFC8';
  ctx.beginPath();
  ctx.moveTo(cx - 104, by); ctx.lineTo(cx - 92, by - 92);
  ctx.lineTo(cx + 92, by - 92); ctx.lineTo(cx + 104, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 帐纹（红蓝条）
  ctx.fillStyle = '#B3322C';
  ctx.beginPath();
  ctx.moveTo(cx - 96, by - 92); ctx.lineTo(cx - 60, by - 92);
  ctx.lineTo(cx - 66, by); ctx.lineTo(cx - 104, by); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2E4A7A';
  ctx.beginPath();
  ctx.moveTo(cx + 60, by - 92); ctx.lineTo(cx + 96, by - 92);
  ctx.lineTo(cx + 104, by); ctx.lineTo(cx + 66, by); ctx.closePath(); ctx.fill();
  // 帐顶
  ctx.fillStyle = '#C8A050';
  ctx.beginPath();
  ctx.moveTo(cx - 110, by - 92); ctx.lineTo(cx, by - 150); ctx.lineTo(cx + 110, by - 92);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 帐帘（掀开）
  ctx.fillStyle = '#7A2A26';
  ctx.beginPath();
  ctx.moveTo(cx - 26, by - 92); ctx.lineTo(cx - 12, by - 6); ctx.lineTo(cx - 44, by - 6); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx + 26, by - 92); ctx.lineTo(cx + 12, by - 6); ctx.lineTo(cx + 44, by - 6); ctx.closePath(); ctx.fill();
  // 帅旗（李）
  ctx.strokeStyle = '#5A4020'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx + 64, by); ctx.lineTo(cx + 64, by - 190); ctx.stroke();
  ctx.save();
  ctx.translate(cx + 64, by - 186);
  ctx.beginPath();
  ctx.moveTo(2, 0);
  for (let i = 0; i <= 8; i++) { const u = i / 8; ctx.lineTo(2 + u * 96, 10 * u + Math.sin(u * 5 - t * 4) * 5); }
  for (let i = 8; i >= 0; i--) { const u = i / 8; ctx.lineTo(2 + u * 96, 10 * u + Math.sin(u * 5 - t * 4) * 5 + 66); }
  ctx.closePath();
  ctx.fillStyle = '#C8362E';
  ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 34px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('李', 52, 34);
  ctx.restore();
  ctx.restore();

  // 战鼓（帐前）
  ctx.save();
  ctx.translate(cx - 70, by - 16);
  ctx.fillStyle = '#8A3A2A';
  ctx.beginPath(); ctx.ellipse(0, 0, 20, 16, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#EFE3C4';
  ctx.beginPath(); ctx.ellipse(0, -4, 17, 12, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#C8A050'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();

  // 营门旗杆（两杆，红蓝旗猎猎）
  for (const [fx, col] of [[cx - 132, '#C8362E'], [cx + 132, '#2E4A7A']]) {
    ctx.strokeStyle = '#5A4020'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(fx, by); ctx.lineTo(fx, by - 150); ctx.stroke();
    const sw = Math.sin(t * 3 + fx * 0.1) * 6;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(fx, by - 148);
    ctx.quadraticCurveTo(fx + 22, by - 140 + sw, fx + 16, by - 110);
    ctx.lineTo(fx + 34, by - 98);
    ctx.quadraticCurveTo(fx + 20, by - 118, fx, by - 112);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  }
  // 金光
  const gl = ctx.createRadialGradient(cx, by - 90, 10, cx, by - 90, 190);
  gl.addColorStop(0, 'rgba(255,240,200,0.35)');
  gl.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 200, by - 270, 400, 280);
}

function drawEntities(ctx, world, t) {
  const cam = world.cam.x;
  for (const m of world.movers) E.drawMover(ctx, m, t, cam);
  const camp = world.level && world.level.goalKind === 'camp';
  for (const e of world.entities) {
    if (e.kind === 'deco') continue;
    const margin = e.kind === 'goal' ? 300 : 100;
    if (e.x + e.w < cam - margin || e.x > cam + W + margin) continue;
    switch (e.kind) {
      case 'walker': drawHeavenSoldier(ctx, e, t, cam); break;
      case 'flyer': drawSkyGeneral(ctx, e, t, cam); break;
      case 'peach': E.drawPeach(ctx, e, t, cam); break;
      case 'jade': E.drawJade(ctx, e, t, cam); break;
      case 'heart': E.drawHeartPickup(ctx, e, t, cam); break;
      case 'crate': E.drawCrate(ctx, e, t, cam); break;
      case 'checkpoint': E.drawCheckpoint(ctx, e, t, cam); break;
      case 'goal': if (camp) drawCampGoal(ctx, e, t, cam); else E.drawGoal(ctx, e, t, cam); break;
      case 'sign': E.drawSign(ctx, e, t, cam); break;
      case 'npc': E.drawNpc(ctx, e, t, cam, world); break;
      case 'player': E.drawPlayer(ctx, e, t, cam); break;
    }
  }
  if (world.player) E.drawPlayer(ctx, world.player, t, cam);
}

/* ---------------- 序幕：天兵压境 ---------------- */
function sceneMarch(ctx, t, prog) {
  // 阴云压顶的黄昏
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#3A4468');
  g.addColorStop(0.45, '#6A5A78');
  g.addColorStop(0.75, '#C88A6A');
  g.addColorStop(1, '#5A3A34');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 远处天庭方向的霞光
  const lg = ctx.createRadialGradient(880, 90, 10, 880, 90, 260);
  lg.addColorStop(0, 'rgba(255,236,190,0.55)');
  lg.addColorStop(1, 'rgba(255,200,130,0)');
  ctx.fillStyle = lg;
  ctx.fillRect(600, 0, 500, 400);

  // 花果山远影
  ctx.fillStyle = '#3A2E30';
  ctx.beginPath();
  ctx.moveTo(0, 430); ctx.quadraticCurveTo(180, 300, 360, 420);
  ctx.quadraticCurveTo(520, 330, 700, 430); ctx.lineTo(1024, 430); ctx.lineTo(1024, 576); ctx.lineTo(0, 576);
  ctx.closePath(); ctx.fill();

  // 云梯（从右上压下来）
  for (let i = 0; i < 5; i++) {
    const cx = 620 + i * 84, cy = 150 + (i % 2) * 26 + Math.sin(t * 1.4 + i) * 6;
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.beginPath();
    ctx.arc(cx - 16, cy + 8, 14, 0, TAU); ctx.arc(cx, cy, 17, 0, TAU); ctx.arc(cx + 18, cy + 8, 14, 0, TAU);
    ctx.fill();
  }
  // 天兵剪影（云上，长枪如林）
  const drawTroop = (bx, k, i) => {
    ctx.save();
    ctx.translate(bx, 300 - i * 4 + Math.sin(t * 2 + i) * 3);
    ctx.scale(k, k);
    ctx.fillStyle = 'rgba(30,30,50,0.85)';
    ctx.beginPath(); ctx.ellipse(0, 0, 12, 16, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -20, 9, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(30,30,50,0.85)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(14, 4); ctx.lineTo(22, -52); ctx.stroke();
    ctx.fillStyle = 'rgba(200,50,40,0.9)';
    ctx.beginPath(); ctx.moveTo(22, -52); ctx.lineTo(15, -62); ctx.lineTo(29, -60); ctx.closePath(); ctx.fill();
    ctx.restore();
  };
  for (let i = 0; i < 5; i++) drawTroop(600 + i * 78, 1.5, i);

  // 云路（一条从右上压来的云桥，三将各踏一朵云）
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.bezierCurveTo(280, 430, 620, 386, 1024, 350);
  ctx.lineTo(1024, 386);
  ctx.bezierCurveTo(640, 424, 300, 468, 0, 512);
  ctx.closePath(); ctx.fill();

  // 三员大将（左→右：巨灵神、哪吒、李天王），各自踏云
  const GY = 400;
  const cloudPad = (cx, cy, w) => {
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.beginPath();
    ctx.arc(cx - w * 0.5, cy + 6, w * 0.28, 0, TAU);
    ctx.arc(cx, cy, w * 0.34, 0, TAU);
    ctx.arc(cx + w * 0.5, cy + 6, w * 0.28, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(140,160,190,0.5)'; ctx.lineWidth = 1.6; ctx.stroke();
  };
  const HEROES = [
    { fn: drawJulingArt, x: 380, gy: GY - 22, sc: 1.5, ph: 2.0, w: 190 },
    { fn: drawNezhaArt, x: 630, gy: GY - 40, sc: 1.65, ph: 1.1, w: 120 },
    { fn: drawLiTianwangArt, x: 850, gy: GY - 16, sc: 1.7, ph: 0.3, w: 150 },
  ];
  for (const h of HEROES) {
    cloudPad(h.x, h.gy + 4 + Math.sin(t * 1.6 + h.ph) * 3, h.w);
    ctx.save();
    ctx.translate(h.x, h.gy + Math.sin(t * 1.6 + h.ph) * 3);
    ctx.scale(h.sc, h.sc);
    h.fn(ctx, 0, 0, t, h.ph);
    ctx.restore();
  }

  // 风起云涌的尘雾
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.1 + i * 0.33) % 1;
    const x = W - ph * (W + 300) + 60;
    const fg = ctx.createRadialGradient(x, 400, 20, x, 400, 190);
    fg.addColorStop(0, 'rgba(240,220,200,0.10)');
    fg.addColorStop(1, 'rgba(240,220,200,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(x - 200, 220, 400, 360);
  }
}

/* ---------------- 结局幕：二次招安 · 齐天大圣府 ---------------- */
function sceneMansion(ctx, t, prog) {
  // 朝霞云海
  const g = ctx.createLinearGradient(0, 0, 0, 400);
  g.addColorStop(0, '#FFD8A0');
  g.addColorStop(0.5, '#FFC588');
  g.addColorStop(1, '#F0A878');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 云层
  ctx.fillStyle = '#FFF6EC';
  ctx.beginPath();
  ctx.moveTo(0, 330);
  for (let x = 0; x <= W + 40; x += 40) {
    ctx.lineTo(x, 330 + Math.sin((x + t * 26) * 0.008) * 12);
  }
  ctx.lineTo(W + 40, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

  ctx.save();
  ctx.translate(0, -72);

  // 齐天大圣府牌楼
  const px = 620;
  // 柱
  for (const sd of [-1, 1]) {
    const cg = ctx.createLinearGradient(px + sd * 150 - 16, 0, px + sd * 150 + 16, 0);
    cg.addColorStop(0, '#A8402E'); cg.addColorStop(0.5, '#D8563E'); cg.addColorStop(1, '#A8402E');
    ctx.fillStyle = cg;
    ctx.fillRect(px + sd * 150 - 16, 170, 32, 170);
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px + sd * 150 - 22, 160, 44, 14);
    ctx.fillRect(px + sd * 150 - 22, 320, 44, 12);
  }
  // 三间屋檐
  for (const [ox, w] of [[0, 400], [-170, 150], [170, 150]]) {
    const yy = ox === 0 ? 96 : 150;
    ctx.fillStyle = '#D8B45A';
    ctx.beginPath();
    ctx.moveTo(px + ox - w / 2, yy + 44);
    ctx.quadraticCurveTo(px + ox, yy - 18, px + ox + w / 2, yy + 44);
    ctx.lineTo(px + ox + w / 2 - 14, yy + 60);
    ctx.lineTo(px + ox - w / 2 + 14, yy + 60);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8A6A2A'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#3A6A5A';
    ctx.fillRect(px + ox - w / 2 + 10, yy + 60, w - 20, 12);
  }
  // 匾额：「齐天大圣府」
  oRR(ctx, px - 104, 160, 208, 46, 6, '#1E2A4A', '#E8C45A', 3);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 28px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('齐 天 大 圣 府', px, 184);
  // 朱门
  ctx.fillStyle = '#9A2E28';
  ctx.fillRect(px - 46, 220, 42, 120);
  ctx.fillRect(px + 4, 220, 42, 120);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
  ctx.strokeRect(px - 46, 220, 42, 120);
  ctx.strokeRect(px + 4, 220, 42, 120);
  ctx.fillStyle = '#E8C45A';
  for (const gx of [px - 38, px - 22, px - 6, px + 12, px + 28, px + 44]) {
    for (let r = 0; r < 3; r++) { ctx.beginPath(); ctx.arc(gx, 244 + r * 32, 2.6, 0, TAU); ctx.fill(); }
  }
  // 台阶
  ctx.fillStyle = '#F4EFE2';
  ctx.fillRect(px - 70, 340, 140, 12);
  ctx.fillStyle = '#E0D8C4';
  ctx.fillRect(px - 90, 352, 180, 12);

  // 太白金星（右，捧诏）+ 悟空（左，站在云上抬头看匾）
  ctx.save();
  ctx.translate(880, 364); ctx.scale(2.5, 2.5);
  drawTaibaiArt(ctx, 0, 0, t, 0.4);
  ctx.restore();
  ctx.save();
  ctx.translate(330, 366); ctx.scale(2.9, 2.9);
  ctx.translate(0, Math.sin(t * 1.6) * 1.2);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, form: { armor: true, staff: true, cloud: true } }), t);
  ctx.restore();

  // 金匾反光 + 星屑
  const gl = ctx.createRadialGradient(px, 184, 10, px, 184, 200);
  gl.addColorStop(0, `rgba(255,244,190,${0.28 + Math.sin(t * 2.4) * 0.1})`);
  gl.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(px - 210, 0, 420, 390);

  ctx.restore();   // 整体上移结束

  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.3 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8;
    sparkle(ctx, 50 + ((i * 137) % (W - 100)) + Math.sin(t + i) * 12, 20 + ph * 300, 2.2 + (i % 3), '#FFF0B8');
    ctx.restore();
  }
}

export const art = {
  ...GUO,
  name: 'battle',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...GUO.scenes,
    march: sceneMarch,
    mansion: sceneMansion,
  },
};
