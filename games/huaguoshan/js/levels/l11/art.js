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
import { drawBackdrop } from '../../art/atmosphere.js';
import { getLang } from '../../i18n.js';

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
/* 天兵（云上阵列用）：盔缨 + 甲片 + 长枪 + 圆盾 */
function drawTroopSoldier(ctx, x, y, sc, t, ph, dark) {
  const bob = Math.sin(t * 1.8 + ph) * 1.6;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(sc, sc);
  const body = dark ? 'rgba(38,40,62,0.92)' : '#9FB0C8';
  const line = dark ? 'rgba(18,18,32,0.9)' : 'rgba(40,52,74,0.9)';
  // 甲身
  ctx.beginPath();
  ctx.moveTo(-11, 0);
  ctx.quadraticCurveTo(-15, -28, -9, -40);
  ctx.lineTo(9, -40);
  ctx.quadraticCurveTo(15, -28, 11, 0);
  ctx.closePath();
  ctx.fillStyle = body; ctx.fill();
  ctx.strokeStyle = line; ctx.lineWidth = 1.4; ctx.stroke();
  // 甲片横纹
  ctx.strokeStyle = dark ? 'rgba(90,96,126,0.7)' : 'rgba(70,88,112,0.65)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(-11, -12 - i * 9); ctx.lineTo(11, -12 - i * 9); ctx.stroke();
  }
  // 肩吞
  for (const sgn of [-1, 1]) {
    ctx.beginPath(); ctx.arc(sgn * 11, -38, 5.4, 0, TAU);
    ctx.fillStyle = dark ? '#5A6486' : '#D8C280'; ctx.fill();
    ctx.strokeStyle = line; ctx.lineWidth = 1.2; ctx.stroke();
  }
  // 头盔 + 红缨
  ctx.beginPath(); ctx.arc(0, -48, 9.4, 0, TAU);
  ctx.fillStyle = dark ? '#4A5478' : '#E8C86A'; ctx.fill();
  ctx.strokeStyle = line; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.strokeStyle = '#C8402A'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -56); ctx.quadraticCurveTo(4 + Math.sin(t * 3 + ph) * 3, -64, 10, -66);
  ctx.stroke();
  // 长枪（斜握）
  ctx.strokeStyle = dark ? '#3A3A52' : '#8A5E32'; ctx.lineWidth = 3.2;
  ctx.beginPath(); ctx.moveTo(14, 12); ctx.lineTo(18, -70); ctx.stroke();
  ctx.strokeStyle = dark ? '#9AA6C0' : '#E2ECF8'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(18, -68); ctx.lineTo(19, -88); ctx.stroke();
  // 枪缨
  ctx.fillStyle = '#C8402A';
  ctx.beginPath();
  ctx.moveTo(19, -66); ctx.lineTo(13, -62); ctx.lineTo(25, -61); ctx.closePath(); ctx.fill();
  ctx.restore();
}

/* 云上军旗（竖幡带字） */
function drawWarBanner(ctx, x, y, h, col, ch, t, ph) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = '#6E441C'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -h); ctx.stroke();
  const sw = Math.sin(t * 1.6 + ph) * 4;
  ctx.beginPath();
  ctx.moveTo(0, -h + 4);
  ctx.quadraticCurveTo(30 + sw, -h + 16, 24 + sw, -h + 62);
  ctx.lineTo(0, -h + 74);
  ctx.closePath();
  ctx.fillStyle = col; ctx.fill();
  ctx.strokeStyle = 'rgba(247,208,116,0.9)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#FFF3CE';
  ctx.font = `700 18px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  [0, 1].forEach((j) => {
    if (!ch[j]) return;
    ctx.lineWidth = 3.4; ctx.strokeStyle = 'rgba(34,20,10,0.85)';
    ctx.strokeText(ch[j], 12 + sw * 0.5, -h + 24 + j * 26);
    ctx.fillText(ch[j], 12 + sw * 0.5, -h + 24 + j * 26);
  });
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

function sceneMarch(ctx, t, prog) {
  const CY = 300;                                     // 云海线

  /* ---- 天空：乌云压顶，右上被天光冲开 ---- */
  const g = ctx.createLinearGradient(0, 0, 0, 340);
  g.addColorStop(0, '#232A44');
  g.addColorStop(0.45, '#3E3A58');
  g.addColorStop(0.8, '#7A5A62');
  g.addColorStop(1, '#B87A5E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 340);

  // 天庭破口：右上金光 + 放射光柱
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const ox = 902, oy = 58;
  const og = ctx.createRadialGradient(ox, oy, 8, ox, oy, 240);
  og.addColorStop(0, 'rgba(255,246,206,0.9)');
  og.addColorStop(0.35, 'rgba(255,222,150,0.4)');
  og.addColorStop(1, 'rgba(255,200,110,0)');
  ctx.fillStyle = og;
  ctx.fillRect(ox - 260, 0, 520, 340);
  const pulse = 0.5 + 0.5 * Math.sin(t * 1.6);
  for (let i = 0; i < 7; i++) {
    const ang = -0.2 + i * 0.42;
    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(ang);
    const len = 240 + (i % 3) * 60 + pulse * 24;
    const lg = ctx.createLinearGradient(0, 0, 0, len);
    lg.addColorStop(0, 'rgba(255,238,180,0.34)');
    lg.addColorStop(1, 'rgba(255,220,140,0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(-26, len); ctx.lineTo(26, len);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // 压顶乌云（多层）
  for (let layer = 0; layer < 3; layer++) {
    ctx.save();
    ctx.globalAlpha = 0.5 - layer * 0.12;
    ctx.fillStyle = layer === 0 ? '#1E2238' : '#2A2C46';
    const seed = layer * 1.7;
    for (let i = 0; i < 9; i++) {
      const bx = ((i * 128 + seed * 60 + t * (4 + layer * 3)) % (W + 260)) - 130;
      const by = 40 + layer * 26 + Math.sin(i * 1.7 + seed) * 22;
      ctx.beginPath();
      ctx.ellipse(bx, by, 92 - layer * 10, 30 - layer * 4, 0, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  /* ---- 云海（下方） ---- */
  const cg = ctx.createLinearGradient(0, CY - 20, 0, H);
  cg.addColorStop(0, '#DCD2DC');
  cg.addColorStop(0.35, '#BFB6C8');
  cg.addColorStop(1, '#6E6480');
  ctx.fillStyle = cg;
  ctx.fillRect(0, CY, W, H - CY);
  // 云海起伏三层
  for (let layer = 0; layer < 3; layer++) {
    ctx.fillStyle = ['rgba(255,252,248,0.55)', 'rgba(232,224,236,0.6)', 'rgba(190,180,206,0.65)'][layer];
    ctx.beginPath();
    ctx.moveTo(0, CY + 18 + layer * 34);
    for (let x = 0; x <= W; x += 32) {
      ctx.lineTo(x, CY + 18 + layer * 34 + Math.sin((x + t * (10 + layer * 6)) * 0.012) * 12);
    }
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  }

  /* ---- 花果山（左下，含洞府 + 「齐天大圣」大旗 + 悟空） ---- */
  const MOUNT_Y = 286;
  ctx.fillStyle = '#2E2A3A';
  ctx.beginPath();
  ctx.moveTo(-20, H);
  ctx.lineTo(-20, MOUNT_Y + 40);
  ctx.quadraticCurveTo(90, MOUNT_Y - 34, 170, MOUNT_Y + 20);
  ctx.quadraticCurveTo(250, MOUNT_Y - 54, 340, MOUNT_Y + 12);
  ctx.quadraticCurveTo(420, MOUNT_Y + 46, 470, MOUNT_Y + 96);
  ctx.lineTo(520, H);
  ctx.closePath(); ctx.fill();
  // 山体受光面（右上受天光）
  ctx.fillStyle = 'rgba(120,96,128,0.45)';
  ctx.beginPath();
  ctx.moveTo(250, MOUNT_Y - 54);
  ctx.quadraticCurveTo(300, MOUNT_Y - 16, 296, MOUNT_Y + 46);
  ctx.quadraticCurveTo(250, MOUNT_Y + 10, 200, MOUNT_Y + 18);
  ctx.closePath(); ctx.fill();
  // 水帘洞洞口（暖光）+ 小瀑布
  ctx.beginPath();
  ctx.moveTo(196, MOUNT_Y + 98);
  ctx.quadraticCurveTo(210, MOUNT_Y + 44, 238, MOUNT_Y + 44);
  ctx.quadraticCurveTo(266, MOUNT_Y + 44, 280, MOUNT_Y + 98);
  ctx.closePath();
  ctx.fillStyle = '#17131F'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,214,150,0.55)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.save();
  const dg = ctx.createRadialGradient(238, MOUNT_Y + 76, 4, 238, MOUNT_Y + 76, 56);
  dg.addColorStop(0, 'rgba(255,212,140,0.5)');
  dg.addColorStop(1, 'rgba(255,200,120,0)');
  ctx.fillStyle = dg;
  ctx.beginPath(); ctx.arc(238, MOUNT_Y + 76, 56, 0, TAU); ctx.fill();
  ctx.restore();
  // 瀑布白练
  ctx.save();
  ctx.globalAlpha = 0.75;
  ctx.fillStyle = 'rgba(230,246,255,0.9)';
  ctx.beginPath();
  ctx.moveTo(180, MOUNT_Y + 22); ctx.lineTo(196, MOUNT_Y + 22);
  ctx.lineTo(204, MOUNT_Y + 92); ctx.lineTo(172, MOUNT_Y + 92);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  // 山顶「齐天大圣」大旗（迎风，被天兵看见的那面旗）
  drawWarBanner(ctx, 318, MOUNT_Y + 10, 146, '#C73B32', getLang() === 'zh' ? ['齐天', '大圣'] : ['GREAT', 'SAGE'], t, 0.4);
  // 悟空（山顶，举棒迎战）
  ctx.save();
  ctx.globalAlpha = 0.28; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(262, MOUNT_Y + 26, 26, 7, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(262, MOUNT_Y + 24);
  ctx.scale(2.0, 2.0);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1.2, form: { armor: true, staff: true, cloud: false } }), t);
  ctx.restore();
  // 群猴（洞前小剪影）
  for (let i = 0; i < 4; i++) {
    const mx = 150 + i * 34, hop = Math.abs(Math.sin(t * 3.4 + i * 0.9)) * 5;
    ctx.fillStyle = 'rgba(52,40,54,0.9)';
    ctx.beginPath(); ctx.ellipse(mx, MOUNT_Y + 104 - hop, 7, 9, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(mx, MOUNT_Y + 92 - hop, 5.2, 0, TAU); ctx.fill();
  }

  /* ---- 天兵云阵（右侧，三层纵深） ---- */
  const rows = [
    { y: 236, sc: 1.02, dark: true, xs: [596, 668, 740, 812, 884, 952] },
    { y: 296, sc: 1.2, dark: true, xs: [566, 650, 734, 818, 902, 978] },
    { y: 356, sc: 1.42, dark: false, xs: [624, 722, 820, 918] },
  ];
  rows.forEach((r, ri) => {
    // 每排脚下一条柔和云带（不描边，避免「圆片」感）
    r.xs.forEach((x, i) => {
      const w = 44 * r.sc;
      ctx.save();
      ctx.globalAlpha = ri === 2 ? 0.9 : 0.7;
      const cg2 = ctx.createLinearGradient(0, r.y - w * 0.5, 0, r.y + w * 0.3);
      cg2.addColorStop(0, 'rgba(255,254,250,0.95)');
      cg2.addColorStop(1, 'rgba(206,200,224,0.85)');
      ctx.fillStyle = cg2;
      ctx.beginPath();
      ctx.arc(x - w * 0.5, r.y + 4, w * 0.3, 0, TAU);
      ctx.arc(x, r.y - 2, w * 0.38, 0, TAU);
      ctx.arc(x + w * 0.5, r.y + 4, w * 0.3, 0, TAU);
      ctx.fill();
      ctx.restore();
      drawTroopSoldier(ctx, x, r.y, r.sc, t, ri * 1.3 + i * 0.7, r.dark);
    });
  });

  // 军旗两面（「降魔」「天兵」）
  drawWarBanner(ctx, 548, 300, 150, '#3E5C8E', getLang() === 'zh' ? ['降魔'] : ['QUELL'], t, 1.2);
  drawWarBanner(ctx, 964, 360, 156, '#8E3A32', getLang() === 'zh' ? ['天兵'] : ['HOST'], t, 2.6);

  /* ---- 三将踏云（巨灵神 先锋在最前，哪吒、李天王 在后） ---- */
  const cloudPad = (cx, cy, w) => {
    ctx.save();
    // 底层阴影云
    ctx.fillStyle = 'rgba(196,190,214,0.85)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 10, w * 0.54, w * 0.13, 0, 0, TAU);
    ctx.fill();
    // 主体云（三个叠团，无描边）
    const g2 = ctx.createLinearGradient(0, cy - w * 0.3, 0, cy + 10);
    g2.addColorStop(0, 'rgba(255,254,250,0.98)');
    g2.addColorStop(1, 'rgba(226,222,238,0.95)');
    ctx.fillStyle = g2;
    ctx.beginPath();
    ctx.arc(cx - w * 0.42, cy + 2, w * 0.22, 0, TAU);
    ctx.arc(cx - w * 0.16, cy - w * 0.08, w * 0.26, 0, TAU);
    ctx.arc(cx + w * 0.18, cy - w * 0.04, w * 0.24, 0, TAU);
    ctx.arc(cx + w * 0.44, cy + 4, w * 0.2, 0, TAU);
    ctx.fill();
    ctx.restore();
  };
  const HEROES = [
    { fn: drawLiTianwangArt, x: 916, gy: 296, sc: 1.46, ph: 0.3, w: 132, dark: true },
    { fn: drawNezhaArt, x: 762, gy: 322, sc: 1.52, ph: 1.1, w: 124, dark: true },
    { fn: drawJulingArt, x: 566, gy: 344, sc: 1.76, ph: 2.0, w: 150, dark: false },
  ];
  for (const h of HEROES) {
    const float = Math.sin(t * 1.6 + h.ph) * 3;
    cloudPad(h.x, h.gy + 4 + float, h.w);
    ctx.save();
    ctx.translate(h.x, h.gy + float);
    ctx.scale(h.sc, h.sc);
    h.fn(ctx, 0, 0, t, h.ph);
    ctx.restore();
  }

  // 巨灵神叫阵气泡
  ctx.save();
  ctx.translate(508, 208 + Math.sin(t * 1.5) * 5);
  ctx.beginPath(); ctx.ellipse(0, 0, 96, 30, 0, 0, TAU);
  ctx.fillStyle = 'rgba(255,250,236,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(90,60,40,0.7)'; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(52, 22); ctx.lineTo(78, 40); ctx.lineTo(40, 28); ctx.closePath();
  ctx.fillStyle = 'rgba(255,250,236,0.94)'; ctx.fill();
  ctx.fillStyle = '#6A2A1C';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 17px ${FONT}`;
  ctx.fillText(getLang() === 'zh' ? '猴头！快出来受死！' : 'Come out, ape!', 0, -5);
  ctx.font = `600 12px ${FONT}`;
  ctx.fillStyle = '#8A5A3A';
  ctx.fillText(getLang() === 'zh' ? '—— 先锋 巨灵神' : '— Juling, vanguard', 0, 13);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 风尘 / 落叶 ---- */
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.12 + i * 0.33) % 1;
    const x = W - ph * (W + 300) + 60;
    const fg = ctx.createRadialGradient(x, 360, 20, x, 360, 200);
    fg.addColorStop(0, 'rgba(240,220,200,0.10)');
    fg.addColorStop(1, 'rgba(240,220,200,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(x - 200, 200, 400, 360);
  }
  for (let i = 0; i < 12; i++) {
    const ph = (t * 0.22 + i * 0.083) % 1;
    const lx = ((i * 137 + t * 90) % (W + 60)) - 30;
    const ly = 120 + ph * 220;
    ctx.save();
    ctx.globalAlpha = 0.5 * (1 - ph);
    ctx.translate(lx, ly);
    ctx.rotate(t * 2 + i);
    ctx.fillStyle = i % 2 ? '#C88A56' : '#A8703E';
    ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

/* ---------------- 结局幕：二次招安 · 齐天大圣府 ---------------- */
/* 桃树（开花） */
function drawPeachBlossom(ctx, x, y, sc, t, ph) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sc, sc);
  // 干（分叉）
  ctx.strokeStyle = '#6A4630'; ctx.lineCap = 'round';
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-4, -26, -2, -44); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-2, -34); ctx.quadraticCurveTo(-16, -44, -22, -58); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-2, -38); ctx.quadraticCurveTo(12, -46, 20, -58); ctx.stroke();
  // 花团（多团，随风轻摆）
  const sway = Math.sin(t * 1.2 + ph) * 3;
  for (const [dx, dy, r, col] of [[-26, -66, 20, '#F2A6BC'], [0, -78, 24, '#F9C3D2'], [24, -64, 20, '#E88EA6'], [-12, -92, 16, '#FBD5DF'], [16, -90, 15, '#F4B2C4']]) {
    ctx.beginPath(); ctx.arc(dx + sway * 0.4, dy, r, 0, TAU);
    ctx.fillStyle = col; ctx.fill();
    ctx.strokeStyle = 'rgba(150,78,100,0.35)'; ctx.lineWidth = 1.2; ctx.stroke();
  }
  // 小桃
  for (const [dx, dy] of [[-16, -58], [18, -52]]) {
    ctx.beginPath(); ctx.arc(dx + sway * 0.4, dy, 4.6, 0, TAU);
    ctx.fillStyle = '#E8627A'; ctx.fill();
    ctx.strokeStyle = 'rgba(120,40,52,0.6)'; ctx.lineWidth = 1; ctx.stroke();
  }
  ctx.restore();
}

/* 石狮（蹲姿，卷毛 + 绣球） */
function drawStoneLion(ctx, x, y, sc, flip, t, ph) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * sc, sc);
  const stone = '#CFC7B4', dk = 'rgba(80,74,58,0.75)';
  // 基座
  oRR(ctx, -17, -10, 34, 12, 3, '#B6AD98', dk, 1.4);
  // 身
  ctx.beginPath();
  ctx.moveTo(-13, -10);
  ctx.quadraticCurveTo(-18, -32, -6, -42);
  ctx.lineTo(10, -42);
  ctx.quadraticCurveTo(18, -30, 12, -10);
  ctx.closePath();
  ctx.fillStyle = stone; ctx.fill(); ctx.strokeStyle = dk; ctx.lineWidth = 1.4; ctx.stroke();
  // 卷毛（鬃）一圈
  for (let i = 0; i < 6; i++) {
    const ang = -2.4 + i * 0.5;
    ctx.beginPath();
    ctx.arc(Math.cos(ang) * 13, -46 + Math.sin(ang) * 10, 5, 0, TAU);
    ctx.fillStyle = '#DCD5C4'; ctx.fill();
    ctx.strokeStyle = dk; ctx.lineWidth = 1.1; ctx.stroke();
  }
  // 头
  ctx.beginPath(); ctx.arc(2, -52, 11, 0, TAU);
  ctx.fillStyle = stone; ctx.fill(); ctx.strokeStyle = dk; ctx.lineWidth = 1.4; ctx.stroke();
  // 眼 + 张嘴
  ctx.fillStyle = '#3A3428';
  ctx.beginPath(); ctx.arc(-2, -55, 1.8, 0, TAU); ctx.arc(6, -55, 1.8, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(2, -47, 4, 0.2, Math.PI - 0.2); ctx.fillStyle = '#6A5E48'; ctx.fill();
  // 前爪搭绣球
  const ballRoll = Math.sin(t * 0.8 + ph) * 2;
  ctx.beginPath(); ctx.arc(16 + ballRoll, -13, 8, 0, TAU);
  ctx.fillStyle = '#E6DECA'; ctx.fill(); ctx.strokeStyle = dk; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.strokeStyle = 'rgba(120,110,90,0.7)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(16 + ballRoll, -13, 4.4, 0, Math.PI * 1.4); ctx.stroke();
  ctx.restore();
}

/* 仙吏（捧册，站于门前） */
function drawClerk(ctx, x, y, sc, t, ph, flip) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.6 + ph) * 1.4);
  ctx.scale(flip * sc, sc);
  // 袍（青）
  const g = ctx.createLinearGradient(-16, -52, 16, 0);
  g.addColorStop(0, '#5E86A8'); g.addColorStop(1, '#2E4A66');
  ctx.beginPath();
  ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-19, -30, -9, -44);
  ctx.lineTo(9, -44); ctx.quadraticCurveTo(19, -30, 15, 0);
  ctx.closePath(); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(20,28,40,0.8)'; ctx.lineWidth = 1.4; ctx.stroke();
  // 交领
  ctx.strokeStyle = '#EDE6CE'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(-7, -44); ctx.lineTo(2, -28); ctx.lineTo(8, -44); ctx.stroke();
  // 腰带
  ctx.fillStyle = '#B8402E'; ctx.fillRect(-15, -24, 30, 5);
  // 头 + 官帽（带翅）
  ctx.beginPath(); ctx.arc(0, -52, 8.6, 0, TAU);
  ctx.fillStyle = '#F0D2AE'; ctx.fill();
  ctx.strokeStyle = 'rgba(60,42,24,0.8)'; ctx.lineWidth = 1.3; ctx.stroke();
  oRR(ctx, -9, -64, 18, 8, 2, '#2E3242', 'rgba(20,20,30,0.9)', 1.2);
  for (const sgn of [-1, 1]) {
    ctx.beginPath(); ctx.ellipse(sgn * 14, -61, 6, 2.4, 0, 0, TAU);
    ctx.fillStyle = '#2E3242'; ctx.fill();
  }
  // 捧着的册（名册卷）
  ctx.save();
  ctx.translate(10, -34);
  ctx.rotate(-0.2);
  oRR(ctx, -9, -6, 18, 12, 2, '#FBF3DA', '#8A6A3A', 1.2);
  ctx.restore();
  ctx.restore();
}

function sceneMansion(ctx, t, prog) {
  const GY = 372;

  /* ---- 朝霞天幕 ---- */
  drawBackdrop(ctx, 'heaven', t);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sun = ctx.createRadialGradient(210, 130, 10, 210, 130, 300);
  sun.addColorStop(0, 'rgba(255,236,180,0.42)');
  sun.addColorStop(0.4, 'rgba(255,206,130,0.2)');
  sun.addColorStop(1, 'rgba(255,190,100,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, 620, 420);
  ctx.restore();
  // 朝霞云带
  for (let i = 0; i < 4; i++) {
    const y = 120 + i * 46;
    ctx.fillStyle = `rgba(255,${216 - i * 10},${176 - i * 14},${(0.34 - i * 0.05).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(((i * 320 + t * 8) % (W + 300)) - 150, y, 210, 22, 0, 0, TAU);
    ctx.fill();
  }

  /* ---- 蟠桃园（左侧远景，云中桃林） ---- */
  for (const [tx2, ty2, ts, ph] of [[110, GY - 14, 1.05, 0.2], [176, GY - 4, 0.9, 1.1], [238, GY - 20, 1.0, 2.0], [48, GY - 2, 0.82, 2.8]]) {
    drawPeachBlossom(ctx, tx2, ty2, ts, t, ph);
  }
  // 「蟠桃园」小牌（云中立）
  ctx.save();
  ctx.translate(120, GY - 138);
  ctx.strokeStyle = '#7A5228'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-26, 40); ctx.lineTo(-26, 14); ctx.moveTo(26, 40); ctx.lineTo(26, 14); ctx.stroke();
  oRR(ctx, -40, -12, 80, 28, 5, '#2A3A34', '#D8B45A', 1.8);
  ctx.fillStyle = '#FFE8A6';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '蟠桃园' : 'PEACH GARDEN', 0, 2);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 齐天大圣府（右中，三层重檐楼阁式府门） ---- */
  const px = 660;
  // 楼身墙面（三层之间的墙体，逐层收窄）
  for (const [wy, wh, ww] of [[196, 20, 178], [148, 18, 128]]) {
    ctx.fillStyle = '#E8D8B4';
    ctx.fillRect(px - ww / 2, wy, ww, wh);
    ctx.strokeStyle = 'rgba(140,110,60,0.55)'; ctx.lineWidth = 1.4;
    ctx.strokeRect(px - ww / 2, wy, ww, wh);
    // 槛窗（红格小窗）
    for (let i = 0; i < 3; i++) {
      const wx3 = px - ww / 2 + 22 + i * ((ww - 44) / 2);
      ctx.fillStyle = '#8E2E24';
      ctx.fillRect(wx3 - 9, wy + 4, 18, wh - 8);
      ctx.strokeStyle = 'rgba(240,206,114,0.9)'; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(wx3, wy + 4); ctx.lineTo(wx3, wy + wh - 4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(wx3 - 9, wy + wh / 2); ctx.lineTo(wx3 + 9, wy + wh / 2); ctx.stroke();
    }
  }
  // 三层重檐（自下而上收窄，层间留墙体 + 斗拱）
  for (const [by, ww, hh, nd] of [[250, 392, 34, 6], [196, 316, 30, 5], [148, 244, 26, 4]]) {
    ctx.save();
    const ecx = px;
    // 屋面（梯形 + 翘角）
    ctx.beginPath();
    ctx.moveTo(ecx - ww / 2, by);
    ctx.quadraticCurveTo(ecx - ww / 2 + 14, by - hh * 0.45, ecx - ww * 0.3, by - hh);
    ctx.lineTo(ecx + ww * 0.3, by - hh);
    ctx.quadraticCurveTo(ecx + ww / 2 - 14, by - hh * 0.45, ecx + ww / 2, by);
    ctx.closePath();
    const eg = ctx.createLinearGradient(0, by - hh, 0, by);
    eg.addColorStop(0, '#F8DA86');
    eg.addColorStop(0.55, '#D8A63C');
    eg.addColorStop(1, '#A26E1C');
    ctx.fillStyle = eg; ctx.fill();
    ctx.strokeStyle = 'rgba(88,58,12,0.9)'; ctx.lineWidth = 2.2; ctx.stroke();
    // 瓦垄
    ctx.strokeStyle = 'rgba(255,246,206,0.45)'; ctx.lineWidth = 1.3;
    for (let i = 0; i <= 8; i++) {
      const u = i / 8;
      ctx.beginPath();
      ctx.moveTo(ecx - ww * 0.3 + u * ww * 0.6, by - hh + 2);
      ctx.lineTo(ecx - ww / 2 + 12 + u * (ww - 24), by - 2);
      ctx.stroke();
    }
    // 翘角
    for (const sgn of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(ecx + sgn * ww / 2, by);
      ctx.quadraticCurveTo(ecx + sgn * (ww / 2 + 16), by - 5, ecx + sgn * (ww / 2 + 12), by - 18);
      ctx.quadraticCurveTo(ecx + sgn * (ww / 2 + 2), by - 9, ecx + sgn * (ww / 2 - 10), by - 4);
      ctx.closePath();
      ctx.fillStyle = '#B9862A'; ctx.fill();
      ctx.strokeStyle = 'rgba(88,58,12,0.9)'; ctx.lineWidth = 1.8; ctx.stroke();
    }
    // 檐口厚边
    ctx.fillStyle = '#7A5218';
    ctx.fillRect(ecx - ww / 2 + 4, by, ww - 8, 6);
    // 斗拱（檐下成排斗 + 拱，逐级外挑）
    for (let i = 0; i < nd; i++) {
      const bx = ecx - (nd - 1) * 30 / 2 + i * 30;
      ctx.fillStyle = '#E8D08A';
      ctx.fillRect(bx - 9, by + 5, 18, 5);           // 拱
      ctx.fillStyle = '#C9A254';
      ctx.fillRect(bx - 5, by + 10, 10, 5);          // 斗
      ctx.fillStyle = '#F2E0A8';
      ctx.fillRect(bx - 2, by + 5, 4, 10);
    }
    // 正脊 + 鸱吻
    ctx.fillStyle = '#B8302A';
    ctx.fillRect(ecx - ww * 0.3, by - hh - 6, ww * 0.6, 7);
    ctx.fillStyle = '#F0CE72';
    for (const sgn of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(ecx + sgn * ww * 0.3, by - hh - 5);
      ctx.quadraticCurveTo(ecx + sgn * (ww * 0.3 + 16), by - hh - 18, ecx + sgn * (ww * 0.3 + 4), by - hh - 2);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(88,58,12,0.85)'; ctx.lineWidth = 1.4; ctx.stroke();
    }
    // 上层宝顶
    if (hh === 26) {
      ctx.beginPath(); ctx.arc(ecx, by - hh - 14, 7.5, 0, TAU);
      ctx.fillStyle = '#F2D98A'; ctx.fill();
      ctx.strokeStyle = 'rgba(88,58,12,0.9)'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = `rgba(255,246,200,${0.5 + 0.3 * Math.sin(t * 2.4)})`;
      ctx.beginPath(); ctx.arc(ecx, by - hh - 14, 3.4, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
  // 门柱（朱红 ×4，承下层檐）
  for (const cx2 of [px - 158, px - 62, px + 62, px + 158]) {
    const cg = ctx.createLinearGradient(cx2 - 14, 0, cx2 + 14, 0);
    cg.addColorStop(0, '#8E2E24'); cg.addColorStop(0.45, '#D8563E'); cg.addColorStop(1, '#8E2E24');
    ctx.fillStyle = cg;
    ctx.fillRect(cx2 - 13, 272, 26, GY - 274);
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(cx2 - 17, 268, 34, 10);
    ctx.fillRect(cx2 - 17, GY - 18, 34, 10);
  }
  // 额枋（门上方彩画横梁）
  ctx.fillStyle = '#2F6E5A';
  ctx.fillRect(px - 178, 296, 356, 14);
  ctx.strokeStyle = 'rgba(20,60,50,0.85)'; ctx.lineWidth = 1.6;
  ctx.strokeRect(px - 178, 296, 356, 14);
  ctx.fillStyle = '#E8C45A';
  for (let i = 0; i < 11; i++) ctx.fillRect(px - 168 + i * 32, 301, 12, 4);

  // 匾额「齐天大圣府」（发光）
  ctx.save();
  const gg = ctx.createRadialGradient(px, 275, 6, px, 275, 140);
  gg.addColorStop(0, `rgba(255,240,170,${0.34 + Math.sin(t * 2.2) * 0.1})`);
  gg.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = gg;
  ctx.fillRect(px - 170, 190, 340, 130);
  ctx.restore();
  oRR(ctx, px - 100, 256, 200, 38, 6, '#1B2444', '#E8C45A', 3);
  ctx.fillStyle = '#F8E6A6';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '齐 天 大 圣 府' : 'GREAT SAGE MANSION', px, 276);
  // 朱门（双开，带门钉 + 门环 + 门缝暖光）
  for (const sgn of [-1, 1]) {
    oRR(ctx, px + sgn * 4 - (sgn < 0 ? 52 : 0), 310, 52, 62, 3, '#9A2E28', 'rgba(40,20,14,0.85)', 1.8);
    // 门钉
    ctx.fillStyle = '#E8C45A';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      ctx.beginPath();
      ctx.arc(px + sgn * 4 + (sgn < 0 ? -41 : 11) + c * 15, 322 + r * 16, 2.4, 0, TAU);
      ctx.fill();
    }
    // 门环
    ctx.beginPath();
    ctx.arc(px + sgn * 16, 348, 5.4, 0, TAU);
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2.4; ctx.stroke();
  }
  // 门缝溢光
  ctx.fillStyle = `rgba(255,222,150,${0.5 + 0.2 * Math.sin(t * 2)})`;
  ctx.fillRect(px - 2, 312, 4, 60);
  // 台阶三层
  for (let i = 0; i < 3; i++) {
    const w2 = 92 + i * 24;
    ctx.fillStyle = i % 2 ? '#F2ECDA' : '#E4DCC6';
    ctx.fillRect(px - w2, GY - 4 + i * 11, w2 * 2, 11);
    ctx.strokeStyle = 'rgba(150,132,96,0.5)'; ctx.lineWidth = 1.3;
    ctx.strokeRect(px - w2, GY - 4 + i * 11, w2 * 2, 11);
  }
  // 灯笼两盏（门柱前）
  for (const [sgn, ph] of [[-1, 0.3], [1, 1.4]]) {
    const lx = px + sgn * 146, ly = 306;
    ctx.strokeStyle = '#7A5228'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(lx, ly - 12); ctx.lineTo(lx, ly); ctx.stroke();
    const sw = Math.sin(t * 1.4 + ph) * 0.08;
    ctx.save();
    ctx.translate(lx, ly + 16);
    ctx.rotate(sw);
    const lg2 = ctx.createRadialGradient(0, 0, 3, 0, 0, 34);
    lg2.addColorStop(0, 'rgba(255,214,140,0.55)');
    lg2.addColorStop(1, 'rgba(255,190,110,0)');
    ctx.fillStyle = lg2;
    ctx.beginPath(); ctx.arc(0, 0, 34, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, 0, 12, 16, 0, 0, TAU);
    ctx.fillStyle = '#D8402E'; ctx.fill();
    ctx.strokeStyle = '#F2CE72'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(-8, -18, 16, 4); ctx.fillRect(-8, 14, 16, 4);
    ctx.strokeStyle = '#F2CE72'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, 30); ctx.stroke();
    ctx.restore();
  }
  // 石狮一对
  drawStoneLion(ctx, px - 104, GY + 14, 1.0, 1, t, 0.4);
  drawStoneLion(ctx, px + 104, GY + 14, 1.0, -1, t, 1.9);
  // 两名仙吏（门侧捧册）
  drawClerk(ctx, px - 168, GY + 12, 1.16, t, 0.2, 1);
  drawClerk(ctx, px + 168, GY + 12, 1.16, t, 1.2, -1);

  /* ---- 太白金星（左中，捧诏书宣读） ---- */
  ctx.save();
  ctx.globalAlpha = 0.22; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(392, GY + 14, 34, 8, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(376, GY + 10);
  ctx.scale(1.9, 1.9);
  drawTaibaiArt(ctx, 0, 0, t, 0.35);
  ctx.restore();
  // 手中诏书卷轴（展开）
  ctx.save();
  ctx.translate(404, GY - 78 + Math.sin(t * 2) * 3);
  ctx.rotate(-0.1 + Math.sin(t * 1.4) * 0.02);
  oRR(ctx, -38, -13, 76, 26, 3, '#FBF0C8', '#8A6A3A', 1.8);
  for (const sgn of [-1, 1]) oRR(ctx, sgn * 38 - 6, -17, 12, 34, 4, '#D8A93C', INK, 1.3);
  ctx.fillStyle = '#8A2418';
  ctx.font = `700 12px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '封 齐天大圣' : 'GREAT SAGE', 0, -2);
  ctx.strokeStyle = 'rgba(140,110,60,0.5)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-32, 7); ctx.lineTo(32, 7); ctx.stroke();
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 悟空（中，抬头看匾，叉腰得意） ---- */
  ctx.save();
  ctx.globalAlpha = 0.24; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(520, GY + 16, 44, 11, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(496, GY + 10);
  ctx.scale(2.05, 2.05);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -0.4, form: { armor: true, staff: true, cloud: false } }), t);
  ctx.restore();
  // 群猴欢呼（左前，小）
  for (let i = 0; i < 5; i++) {
    const mx2 = 236 + i * 40, hop = Math.abs(Math.sin(t * 3.6 + i * 0.9)) * 7;
    ctx.save();
    ctx.translate(mx2, GY + 30 - hop);
    ctx.scale(0.86, 0.86);
    drawMonkeyBody(ctx, pose({ animT: t + i, onGround: true, forceAng: -1.9, form: { armor: false, staff: true, cloud: false } }), t);
    ctx.restore();
  }

  /* ---- 云海（前景，遮住台基） ---- */
  for (let layer = 0; layer < 2; layer++) {
    ctx.fillStyle = layer === 0 ? 'rgba(255,250,244,0.72)' : 'rgba(236,226,238,0.8)';
    ctx.beginPath();
    ctx.moveTo(0, GY + 44 + layer * 22);
    for (let x = 0; x <= W; x += 36) {
      ctx.lineTo(x, GY + 44 + layer * 22 + Math.sin((x + t * (12 + layer * 8)) * 0.01) * 12);
    }
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  }

  /* ---- 金屑 / 花瓣 ---- */
  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.3 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8;
    sparkle(ctx, 40 + ((i * 137) % (W - 80)) + Math.sin(t + i) * 12, 20 + ph * 300, 2.2 + (i % 3), '#FFF0B8');
    ctx.restore();
  }
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.16 + i * 0.062) % 1;
    ctx.save();
    ctx.globalAlpha = 0.6 * Math.sin(ph * Math.PI);
    ctx.translate(60 + ((i * 151) % 420) + Math.sin(t * 0.9 + i) * 30, 60 + ph * 320);
    ctx.rotate(t * 1.6 + i);
    ctx.fillStyle = i % 2 ? '#F8C0CE' : '#F2A6BC';
    ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.6, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;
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
