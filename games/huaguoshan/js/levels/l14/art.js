// ============================================================
//  levels/l14/art.js —— 5-3 · 二郎捉圣（theme: erlang，基于 battle/huaguo）
//  哮天犬（walker）/ 飞将（flyer）/ 天罗地网（goal）/ 两幕场景
// ============================================================
import { art as BT } from '../l11/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawErlangArt, drawLaoziArt } from '../../art/people.js';
import { getLang } from '../../i18n.js';

/* ---------------- 哮天犬（walker） ---------------- */
function drawHound(ctx, e, t, cam) {
  const x = e.x + e.w / 2 - cam, y = e.y + e.h;
  if (x < -80 || x > W + 80) return;
  const dir = e.dir || 1;
  const sd = Number.isFinite(e.seed) ? e.seed : 0.3;
  const gallop = Math.sin(t * 10 + sd * 5);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir < 0 ? -1 : 1, 1);
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath(); ctx.ellipse(0, 1, 22, 5, 0, 0, TAU); ctx.fill();
  const bob = Math.abs(gallop) * 2.4;
  ctx.translate(0, -bob);
  // 四腿
  ctx.strokeStyle = '#2E2A32'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const [lx, ph] of [[-13, 0], [-8, 1.2], [11, 0.6], [16, 1.8]]) {
    const sw = Math.sin(t * 10 + ph) * 6;
    ctx.beginPath(); ctx.moveTo(lx, -16); ctx.lineTo(lx + sw, -1); ctx.stroke();
  }
  // 身（墨黑带蓝光毛尖）
  const bg = ctx.createLinearGradient(0, -32, 0, -8);
  bg.addColorStop(0, '#4A4658'); bg.addColorStop(1, '#23202A');
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.ellipse(0, -22, 21, 11.4, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 尾（上卷）
  ctx.strokeStyle = '#2E2A32'; ctx.lineWidth = 4.4;
  ctx.beginPath();
  ctx.moveTo(-19, -26);
  ctx.quadraticCurveTo(-32, -34 + gallop * 3, -26, -48 + gallop * 4);
  ctx.stroke();
  // 颈 + 头（尖耳长吻）
  ctx.fillStyle = '#4A4458';
  ctx.beginPath();
  ctx.moveTo(12, -30); ctx.quadraticCurveTo(22, -38, 24, -46);
  ctx.lineTo(32, -48); ctx.lineTo(38, -42); ctx.lineTo(32, -36);
  ctx.quadraticCurveTo(24, -34, 18, -22);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 耳（竖）
  ctx.beginPath(); ctx.moveTo(24, -48); ctx.lineTo(22, -62); ctx.lineTo(30, -50); ctx.closePath();
  ctx.fillStyle = '#3A3646'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(28, -48); ctx.lineTo(31, -60); ctx.lineTo(34, -48); ctx.closePath();
  ctx.fill(); ctx.stroke();
  // 眼（赤金，凶）
  ctx.fillStyle = '#FFD24A';
  ctx.beginPath(); ctx.arc(30, -45, 2.2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1A1418';
  ctx.beginPath(); ctx.arc(30.6, -45, 1, 0, TAU); ctx.fill();
  // 牙
  ctx.fillStyle = '#FFFDF2';
  ctx.beginPath(); ctx.moveTo(35, -40); ctx.lineTo(36, -36); ctx.lineTo(37.6, -40); ctx.closePath(); ctx.fill();
  // 项圈（银）
  ctx.strokeStyle = '#C8CEDC'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(14, -32); ctx.quadraticCurveTo(20, -22, 16, -16); ctx.stroke();
  ctx.restore();
}

/* ---------------- 梅山飞将（flyer） ---------------- */
function drawMeishanFlyer(ctx, e, t, cam) {
  const sd = Number.isFinite(e.seed) ? e.seed : 0.41;
  const x = e.x + e.w / 2 - cam, y = e.y + e.h / 2 + Math.sin(t * 3 + sd * 6) * 4;
  if (x < -70 || x > W + 70) return;
  const dir = e.dir || 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir < 0 ? -1 : 1, 1);
  // 云
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.beginPath();
  ctx.arc(-12, 14, 9, 0, TAU); ctx.arc(0, 10, 11, 0, TAU); ctx.arc(13, 14, 9, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(120,130,160,0.55)'; ctx.lineWidth = 1.2; ctx.stroke();
  // 甲身（墨绿）
  ctx.fillStyle = '#4A6A58';
  ctx.beginPath(); ctx.ellipse(0, -2, 10, 13, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#C8A050';
  ctx.beginPath(); ctx.moveTo(-4, -12); ctx.lineTo(4, -12); ctx.lineTo(0, 2); ctx.closePath(); ctx.fill();
  // 头 + 盔
  ctx.fillStyle = '#E0B44A';
  ctx.beginPath(); ctx.arc(0, -16, 6.4, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = '#FFE8D2';
  ctx.beginPath(); ctx.arc(0, -14, 4.6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1A1A22';
  ctx.beginPath(); ctx.arc(-1.6, -14, 1, 0, TAU); ctx.arc(2, -14, 1, 0, TAU); ctx.fill();
  // 长柄刀
  ctx.strokeStyle = '#7A6A4A'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(12, 8); ctx.lineTo(20, -36); ctx.stroke();
  ctx.fillStyle = '#E4ECF6';
  ctx.beginPath(); ctx.moveTo(20, -36); ctx.lineTo(16, -48); ctx.lineTo(24, -44); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - dir * 26, y + 4);
  ctx.quadraticCurveTo(x - dir * 40, y + Math.sin(t * 5 + sd * 4) * 6, x - dir * 56, y + 10);
  ctx.stroke();
}

/* ---------------- 终点：天罗地网（goalKind: net） ---------------- */
function drawNetGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 280 || x + w < -280) return;
  const cx = x + w / 2, by = y + h;

  // 两道云柱 + 上张的金光罗网
  ctx.save();
  // 云柱
  for (const sd of [-1, 1]) {
    const px = cx + sd * 108;
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.9 - i * 0.08})`;
      ctx.beginPath();
      ctx.ellipse(px + Math.sin(t * 1.4 + i + sd) * 6, by - i * 34, 34 - i * 2, 16, 0, 0, TAU);
      ctx.fill();
    }
  }
  // 罗网（斜向交叉的金线，罩在半空）
  ctx.strokeStyle = 'rgba(255,224,130,0.95)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  const nw = 150, nh = 170, ncx = cx, ncy = by - 110;
  const wob = Math.sin(t * 2.4) * 4;
  ctx.save();
  ctx.beginPath();
  // 网口椭圆
  ctx.ellipse(ncx, ncy - nh / 2, nw, 26, 0, 0, TAU);
  ctx.stroke();
  // 垂下的网线（经纬）
  for (let i = 0; i <= 6; i++) {
    const u = i / 6;
    const sx = ncx - nw + u * nw * 2;
    ctx.beginPath();
    ctx.moveTo(sx, ncy - nh / 2 + Math.sin(u * Math.PI) * 22);
    ctx.quadraticCurveTo(sx - nw + u * nw * 2 + wob * (u - 0.5), ncy,
      ncx + (u - 0.5) * 46 + wob * 0.4, ncy + nh / 2);
    ctx.stroke();
  }
  for (let r = 1; r <= 3; r++) {
    const yy = ncy - nh / 2 + r * (nh / 4);
    const ww = nw * (1 - r * 0.18);
    ctx.beginPath();
    ctx.moveTo(ncx - ww, yy + wob * 0.3);
    ctx.quadraticCurveTo(ncx, yy + 16 + wob * 0.5, ncx + ww, yy + wob * 0.3);
    ctx.stroke();
  }
  // 收口金绳（底部束紧）
  ctx.strokeStyle = '#E8C45A';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(ncx, ncy + nh / 2 + 4, 26, 10, 0, 0, TAU);
  ctx.stroke();
  ctx.restore();

  // 金刚琢（老君暗器，悬在网上方旋转发光）
  const zx = ncx, zy = ncy - nh / 2 - 46 + Math.sin(t * 3) * 4;
  const zg = ctx.createRadialGradient(zx, zy, 4, zx, zy, 52);
  zg.addColorStop(0, `rgba(255,240,190,${0.75 + Math.sin(t * 5) * 0.2})`);
  zg.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = zg;
  ctx.fillRect(zx - 64, zy - 64, 128, 128);
  ctx.strokeStyle = '#FFF2C0'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(zx, zy, 18, 0, TAU); ctx.stroke();
  ctx.strokeStyle = '#C8A050'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(zx, zy, 18, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.arc(zx, zy, 11, 0, TAU); ctx.stroke();

  // 金色星屑
  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.5 + i * 0.07) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, cx - 130 + (i * 41) % 260, by - 20 - ph * 240, 2.4 + (i % 3), '#FFF2C0');
    ctx.restore();
  }
  ctx.restore();
}

function drawEntities(ctx, world, t) {
  const cam = world.cam.x;
  for (const m of world.movers) E.drawMover(ctx, m, t, cam);
  const net = world.level && world.level.goalKind === 'net';
  for (const e of world.entities) {
    if (e.kind === 'deco') continue;
    const margin = e.kind === 'goal' ? 300 : 100;
    if (e.x + e.w < cam - margin || e.x > cam + W + margin) continue;
    switch (e.kind) {
      case 'walker': drawHound(ctx, e, t, cam); break;
      case 'flyer': drawMeishanFlyer(ctx, e, t, cam); break;
      case 'peach': E.drawPeach(ctx, e, t, cam); break;
      case 'jade': E.drawJade(ctx, e, t, cam); break;
      case 'heart': E.drawHeartPickup(ctx, e, t, cam); break;
      case 'crate': E.drawCrate(ctx, e, t, cam); break;
      case 'checkpoint': E.drawCheckpoint(ctx, e, t, cam); break;
      case 'goal': if (net) drawNetGoal(ctx, e, t, cam); else E.drawGoal(ctx, e, t, cam); break;
      case 'sign': E.drawSign(ctx, e, t, cam); break;
      case 'npc': E.drawNpc(ctx, e, t, cam, world); break;
      case 'player': E.drawPlayer(ctx, e, t, cam); break;
    }
  }
  if (world.player) E.drawPlayer(ctx, world.player, t, cam);
}

/* ---------------- 序幕：二郎神下界 ---------------- */
/* ---------------- 「二郎下界」/「天罗地网」共用：哮天犬 / 梅山兄弟 / 鹰 ---------------- */

/* 哮天犬（立姿细犬：细腰长腿、长吻尖耳、尾巴上卷；face<0 朝左，biting 时张口咬） */
function drawXiaoTianArt(ctx, x, y, sc, t, face, biting) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sc * (face < 0 ? -1 : 1), sc);
  const br = Math.sin(t * 2.2) * 1.4;
  // 四腿（细长，后腿微屈）
  ctx.strokeStyle = '#332E3E'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-14, -18); ctx.lineTo(-18, -6); ctx.lineTo(-16, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-7, -18); ctx.lineTo(-8, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(9, -18); ctx.lineTo(10, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(16, -18); ctx.lineTo(22, -6); ctx.lineTo(20, 0); ctx.stroke();
  // 尾（上卷）
  ctx.strokeStyle = '#332E3E'; ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-20, -28); ctx.quadraticCurveTo(-34, -34 + br, -26, -50 + br * 1.5);
  ctx.stroke();
  // 身（细腰）
  ctx.fillStyle = '#3E394C';
  ctx.beginPath();
  ctx.moveTo(-22, -30); ctx.quadraticCurveTo(-16, -20, -2, -21);
  ctx.quadraticCurveTo(12, -22, 20, -30);
  ctx.quadraticCurveTo(24, -38, 16, -40);
  ctx.quadraticCurveTo(0, -44 + br * 0.4, -16, -40);
  ctx.quadraticCurveTo(-26, -38, -22, -30);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 腹部浅色
  ctx.fillStyle = 'rgba(226,220,208,0.4)';
  ctx.beginPath(); ctx.ellipse(-2, -27, 14, 4.4, 0, 0, TAU); ctx.fill();
  // 颈（斜上）+ 红项圈（细带）
  ctx.strokeStyle = '#3E394C'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(14, -35); ctx.lineTo(26, -48); ctx.stroke();
  ctx.strokeStyle = '#C8402A'; ctx.lineWidth = 3.2;
  ctx.beginPath(); ctx.moveTo(17, -38); ctx.lineTo(24, -44); ctx.stroke();
  // 头（长吻 + 尖耳）
  ctx.save();
  ctx.translate(30, -52);
  ctx.rotate(biting ? 0.42 : 0.1);
  ctx.fillStyle = '#3E394C';
  ctx.beginPath();
  ctx.ellipse(0, 0, 7, 6, 0, 0, TAU); ctx.fill();
  // 吻
  ctx.beginPath();
  ctx.moveTo(5, -3); ctx.lineTo(19, 1); ctx.lineTo(19, 4); ctx.lineTo(5, 5); ctx.closePath();
  ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 鼻头
  ctx.fillStyle = '#1E1A24';
  ctx.beginPath(); ctx.arc(19, 2.4, 1.8, 0, TAU); ctx.fill();
  // 双耳（尖立）
  ctx.fillStyle = '#332E3E';
  ctx.beginPath(); ctx.moveTo(-3, -6); ctx.lineTo(-1, -16); ctx.lineTo(4, -6); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(3, -6); ctx.lineTo(6, -14); ctx.lineTo(8, -5); ctx.closePath(); ctx.fill();
  // 眼（黄）
  ctx.fillStyle = '#FFD24A';
  ctx.beginPath(); ctx.arc(6, -1.2, 2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1A1418';
  ctx.beginPath(); ctx.arc(6.6, -1.2, 0.9, 0, TAU); ctx.fill();
  if (biting) {
    // 张口（红口 + 上排牙 + 撕裂线）
    ctx.beginPath(); ctx.moveTo(8, 4); ctx.lineTo(19, 5); ctx.lineTo(9, 9); ctx.closePath();
    ctx.fillStyle = '#B3261E'; ctx.fill();
    ctx.fillStyle = '#FBF6E6';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(10 + i * 3, 4.6); ctx.lineTo(11.6 + i * 3, 7.4); ctx.lineTo(13 + i * 3, 4.6); ctx.closePath(); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(255,232,170,0.9)'; ctx.lineWidth = 1.5;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(20, 6 + i * 2.4); ctx.lineTo(27, 5 + i * 3.2); ctx.stroke();
    }
  }
  ctx.restore();
  ctx.restore();
}

/* 梅山六兄弟：每人兵器/盔色/胡子各不同，姿势各异（i=0..5） */
const MEISHAN = [
  { name: '大刀', wp: 'dao', col: '#4A5E8E', beard: 0, hat: 'knot', bow: 0 },
  { name: '长枪', wp: 'qiang', col: '#6A4A7E', beard: 1, hat: 'helm', bow: 0 },
  { name: '大斧', wp: 'fu', col: '#8E5A34', beard: 1, hat: 'knot', bow: 0 },
  { name: '弓箭', wp: 'gong', col: '#3E7A6A', beard: 0, hat: 'feather', bow: 1 },
  { name: '钢叉', wp: 'cha', col: '#7A3E52', beard: 0, hat: 'helm', bow: 0 },
  { name: '宝剑', wp: 'jian', col: '#56637A', beard: 1, hat: 'feather', bow: 0 },
];
function drawMeishanBrother(ctx, x, y, sc, i, t, lunging) {
  const m = MEISHAN[i % 6];
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sc, sc);
  const bob = Math.sin(t * 1.8 + i * 0.9) * 1.2;
  const lean = lunging ? 0.16 : 0;
  ctx.translate(0, -bob);
  ctx.rotate(lean);
  // 腿（跨步）
  const st = lunging ? Math.sin(t * 6 + i) * 5 : Math.sin(t * 1.2 + i) * 1.2;
  ctx.strokeStyle = '#2A2A3C'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-4, -20); ctx.lineTo(-7 - st, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(4, -20); ctx.lineTo(7 + st, 0); ctx.stroke();
  // 甲身（颜色各异）
  const g = ctx.createLinearGradient(-11, -46, 11, -16);
  g.addColorStop(0, m.col); g.addColorStop(1, 'rgba(20,20,34,0.9)');
  ctx.beginPath();
  ctx.moveTo(-11, -18); ctx.quadraticCurveTo(-13, -38, -7, -46);
  ctx.lineTo(7, -46); ctx.quadraticCurveTo(13, -38, 11, -18);
  ctx.closePath(); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(16,16,26,0.9)'; ctx.lineWidth = 1.5; ctx.stroke();
  // 战裙 + 腰带（金色）
  ctx.fillStyle = 'rgba(190,160,80,0.9)'; ctx.fillRect(-11, -27, 22, 4.6);
  ctx.fillStyle = m.col;
  ctx.beginPath(); ctx.moveTo(-11, -18); ctx.lineTo(11, -18); ctx.lineTo(8, -8); ctx.lineTo(-8, -8); ctx.closePath();
  ctx.fill(); ctx.stroke();
  // 头
  ctx.beginPath(); ctx.arc(0, -52, 8.2, 0, TAU);
  ctx.fillStyle = '#E6C39A'; ctx.fill();
  ctx.strokeStyle = 'rgba(40,26,16,0.9)'; ctx.lineWidth = 1.4; ctx.stroke();
  // 眼（怒）
  ctx.fillStyle = '#20160E';
  ctx.beginPath(); ctx.arc(-3, -53.4, 1.3, 0, TAU); ctx.arc(3, -53.4, 1.3, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#20160E'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-6, -56.4); ctx.lineTo(-1, -55); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6, -56.4); ctx.lineTo(1, -55); ctx.stroke();
  // 胡子
  if (m.beard) {
    ctx.fillStyle = '#2A2220';
    ctx.beginPath(); ctx.moveTo(-5, -49); ctx.quadraticCurveTo(0, -38, 5, -49); ctx.closePath(); ctx.fill();
  }
  // 头盔 / 发髻 / 翎羽
  if (m.hat === 'helm') {
    ctx.beginPath(); ctx.arc(0, -56, 8.4, Math.PI, TAU); ctx.closePath();
    ctx.fillStyle = '#B8C2D0'; ctx.fill(); ctx.strokeStyle = 'rgba(40,40,56,0.9)'; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -64); ctx.lineTo(0, -71); ctx.strokeStyle = '#C8402A'; ctx.lineWidth = 2.4; ctx.stroke();
  } else if (m.hat === 'feather') {
    ctx.beginPath(); ctx.arc(0, -60, 5, 0, TAU); ctx.fillStyle = m.col; ctx.fill();
    ctx.strokeStyle = m.col; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(0, -64); ctx.quadraticCurveTo(-9, -76, -3, -82); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -64); ctx.quadraticCurveTo(9, -76, 3, -82); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(0, -60, 4.4, 0, TAU); ctx.fillStyle = '#2A2220'; ctx.fill();
  }
  // 兵器（右手伸出）
  ctx.save();
  ctx.translate(12, -34);
  const ang = lunging ? -0.9 + Math.sin(t * 3 + i) * 0.08 : -0.25;
  ctx.rotate(ang);
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  if (m.wp === 'gong') {
    ctx.beginPath(); ctx.arc(6, -2, 15, -1.35, 1.35); ctx.strokeStyle = '#8A5A2A'; ctx.lineWidth = 3.4; ctx.stroke();
    ctx.strokeStyle = 'rgba(240,232,210,0.9)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(6 + Math.cos(-1.35) * 15, -2 + Math.sin(-1.35) * 15);
    ctx.lineTo(6 + Math.cos(1.35) * 15, -2 + Math.sin(1.35) * 15); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(12, -8); ctx.lineTo(34, -4); ctx.strokeStyle = '#D8C48A'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#C8402A';
    ctx.beginPath(); ctx.moveTo(34, -4); ctx.lineTo(42, -9); ctx.lineTo(42, 1); ctx.closePath(); ctx.fill();
  } else {
    const len = m.wp === 'fu' ? 56 : 70;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -len); ctx.stroke();
    // 刃
    if (m.wp === 'dao') {
      ctx.beginPath(); ctx.moveTo(0, -len); ctx.quadraticCurveTo(16, -len - 4, 20, -len + 12);
      ctx.lineTo(0, -len + 14); ctx.closePath(); ctx.fillStyle = '#D6DEE8'; ctx.fill();
      ctx.strokeStyle = 'rgba(60,66,80,0.9)'; ctx.lineWidth = 1.3; ctx.stroke();
    } else if (m.wp === 'qiang') {
      ctx.beginPath(); ctx.moveTo(0, -len); ctx.lineTo(-5, -len + 9); ctx.lineTo(5, -len + 9); ctx.closePath();
      ctx.fillStyle = '#D6DEE8'; ctx.fill(); ctx.strokeStyle = 'rgba(60,66,80,0.9)'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = '#C8402A';
      ctx.beginPath(); ctx.moveTo(0, -len + 8); ctx.lineTo(0, -len + 20); ctx.lineTo(8, -len + 14); ctx.closePath(); ctx.fill();
    } else if (m.wp === 'fu') {
      ctx.beginPath(); ctx.moveTo(0, -len + 22); ctx.lineTo(18, -len + 8); ctx.quadraticCurveTo(22, -len + 2, 16, -len - 2);
      ctx.lineTo(0, -len + 8); ctx.closePath(); ctx.fillStyle = '#C2CCDA'; ctx.fill();
      ctx.strokeStyle = 'rgba(60,66,80,0.9)'; ctx.lineWidth = 1.3; ctx.stroke();
    } else if (m.wp === 'cha') {
      ctx.strokeStyle = '#C2CCDA'; ctx.lineWidth = 2.6;
      for (const dx of [-6, 0, 6]) { ctx.beginPath(); ctx.moveTo(0, -len + 10); ctx.lineTo(dx, -len - 2); ctx.stroke(); }
    } else {          // jian
      ctx.beginPath(); ctx.moveTo(0, -len); ctx.lineTo(-3.6, -len + 7); ctx.lineTo(3.6, -len + 7); ctx.closePath();
      ctx.fillStyle = '#E4EAF2'; ctx.fill(); ctx.strokeStyle = 'rgba(60,66,80,0.9)'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.strokeStyle = '#C8402A'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-5, -len + 8); ctx.lineTo(5, -len + 8); ctx.stroke();
    }
  }
  ctx.restore();
  ctx.restore();
}

/* 飞鹰（二郎神携鹰犬） */
function drawFalcon(ctx, x, y, sc, t, ph) {
  const flap = Math.sin(t * 6 + ph) * 0.5;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sc, sc);
  ctx.fillStyle = '#4A3A2A';
  ctx.beginPath();
  ctx.moveTo(-14, -4 + flap * 8); ctx.quadraticCurveTo(-6, -8 - flap * 6, 0, -2);
  ctx.quadraticCurveTo(6, -8 - flap * 6, 14, -4 + flap * 8);
  ctx.quadraticCurveTo(6, 2, 0, 0); ctx.quadraticCurveTo(-6, 2, -14, -4 + flap * 8);
  ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 0, 3.4, 5, 0, 0, TAU); ctx.fillStyle = '#5C4630'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, 5); ctx.lineTo(2.4, 8.4); ctx.lineTo(-1, 7); ctx.closePath(); ctx.fillStyle = '#E8A64A'; ctx.fill();
  ctx.restore();
}

function sceneErlang(ctx, t, prog) {
  const GY = 372;          // 云台地平（字幕带从 ~424 起，主体都在上方）

  /* ---- 暮色天幕 ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#3E4E82');
  g.addColorStop(0.34, '#8A72A0');
  g.addColorStop(0.62, '#E09A78');
  g.addColorStop(0.86, '#F2C384');
  g.addColorStop(1, '#5A4038');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 落日
  const sx = 176, sy = 300;
  const sg = ctx.createRadialGradient(sx, sy, 8, sx, sy, 210);
  sg.addColorStop(0, 'rgba(255,246,214,0.9)');
  sg.addColorStop(0.36, 'rgba(255,206,140,0.4)');
  sg.addColorStop(1, 'rgba(255,180,120,0)');
  ctx.fillStyle = sg; ctx.fillRect(sx - 240, sy - 240, 480, 480);
  ctx.fillStyle = '#FFF0C2';
  ctx.beginPath(); ctx.arc(sx, sy, 42, 0, TAU); ctx.fill();
  // 云霞条
  for (const [cy, cw, ca] of [[112, 300, 0.3], [168, 240, 0.24], [232, 200, 0.2]]) {
    const cg = ctx.createLinearGradient(80, 0, 80 + cw, 0);
    cg.addColorStop(0, `rgba(255,214,180,0)`); cg.addColorStop(0.5, `rgba(255,224,196,${ca})`); cg.addColorStop(1, `rgba(255,214,180,0)`);
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.ellipse(120 + cw * 0.4, cy, cw * 0.6, 12, 0, 0, TAU); ctx.fill();
  }
  // 飞鹰 2 只
  drawFalcon(ctx, 300 + Math.sin(t * 0.5) * 30, 120 + Math.sin(t * 1.1) * 8, 1.5, t, 0);
  drawFalcon(ctx, 420 + Math.sin(t * 0.42 + 1) * 26, 84 + Math.sin(t * 0.9 + 1) * 7, 1.1, t, 1.6);

  /* ---- 远景：花果山（左，整体放大 1.2 提分量） ---- */
  ctx.save();
  ctx.translate(196, 424);
  ctx.scale(1.32, 1.32);
  ctx.translate(-196, -432);
  ctx.fillStyle = '#4C3A40';
  ctx.beginPath();
  ctx.moveTo(-10, 424);
  ctx.quadraticCurveTo(60, 356, 150, 336);
  ctx.quadraticCurveTo(220, 320, 268, 348);
  ctx.quadraticCurveTo(330, 376, 396, 424);
  ctx.closePath(); ctx.fill();
  // 受光侧
  ctx.fillStyle = 'rgba(255,196,140,0.22)';
  ctx.beginPath();
  ctx.moveTo(150, 336); ctx.quadraticCurveTo(220, 320, 268, 348);
  ctx.quadraticCurveTo(240, 372, 176, 384); ctx.closePath(); ctx.fill();
  // 水帘洞瀑布
  ctx.fillStyle = 'rgba(226,244,255,0.8)';
  ctx.beginPath();
  ctx.moveTo(198, 344); ctx.lineTo(238, 344); ctx.lineTo(246, 424); ctx.lineTo(190, 424); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(160,200,228,0.7)'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 5; i++) {
    const px = 198 + i * 9;
    ctx.beginPath(); ctx.moveTo(px, 348); ctx.lineTo(px - 2, 420); ctx.stroke();
  }
  // 洞口
  ctx.fillStyle = '#2A1E24';
  ctx.beginPath();
  ctx.moveTo(204, 424); ctx.quadraticCurveTo(218, 362, 232, 424); ctx.closePath(); ctx.fill();
  // 桃树 2
  for (const [tx2, ts] of [[104, 1.0], [300, 0.86]]) {
    ctx.save();
    ctx.translate(tx2, 388);
    ctx.scale(ts, ts);
    ctx.fillStyle = '#3A2A22';
    ctx.fillRect(-4, -34, 8, 36);
    ctx.fillStyle = '#7A4A3A';
    for (const [dx, dy, r] of [[-16, -44, 14], [14, -48, 13], [0, -56, 15]]) {
      ctx.beginPath(); ctx.arc(dx, dy, r, 0, TAU); ctx.fill();
    }
    ctx.fillStyle = '#F7A0AE';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath(); ctx.arc(-18 + i * 9, -42 - (i % 2) * 8, 4.6, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
  // 山顶：齐天大圣旗 + 悟空 + 群猴
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(178, 336); ctx.lineTo(178, 268); ctx.stroke();
  ctx.fillStyle = '#C8402A';
  ctx.beginPath(); ctx.moveTo(178, 270); ctx.lineTo(230, 280 + Math.sin(t * 2.4) * 3); ctx.lineTo(178, 296); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,232,170,0.85)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('齐天', 200, 283);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  // 悟空（山顶，举棒望向来敌）
  ctx.save();
  ctx.translate(150, 338);
  ctx.scale(1.55, 1.55);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1.55, form: { armor: true, staff: true, cloud: false } }), t);
  ctx.restore();
  // 群猴 3
  for (const [mx, my, ms] of [[116, 372, 0.9], [92, 380, 0.8], [276, 372, 0.82]]) {
    ctx.save();
    ctx.translate(mx, my); ctx.scale(ms, ms);
    ctx.fillStyle = '#7A5A3A';
    ctx.beginPath(); ctx.ellipse(0, -10, 7, 9, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -22, 6.4, 0, TAU); ctx.fill();
    ctx.fillStyle = '#E8C39A';
    ctx.beginPath(); ctx.ellipse(0, -20, 4.4, 4, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#2A1E16';
    ctx.beginPath(); ctx.arc(-2, -23, 1.1, 0, TAU); ctx.arc(2, -23, 1.1, 0, TAU); ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  /* ---- 云海（中段） ---- */
  for (let i = 0; i < 8; i++) {
    const cx2 = 40 + i * 132, cy2 = 388 + (i % 3) * 8;
    ctx.save();
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = '#FDF7EC';
    ctx.beginPath();
    ctx.arc(cx2 - 40, cy2 + 8, 26, 0, TAU); ctx.arc(cx2, cy2, 34, 0, TAU); ctx.arc(cx2 + 42, cy2 + 8, 26, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  // 云海阴影（让云有体积）
  ctx.fillStyle = 'rgba(150,130,160,0.22)';
  ctx.beginPath();
  ctx.ellipse(520, 420, 560, 26, 0, 0, TAU); ctx.fill();

  /* ---- 天兵（远景剪影 + 旌旗） ---- */
  ctx.save();
  ctx.globalAlpha = 0.55;
  for (let i = 0; i < 6; i++) {
    const bx = 452 + i * 42, by = 344 + (i % 2) * 6;
    ctx.fillStyle = '#2A2440';
    ctx.beginPath(); ctx.ellipse(bx, by, 8, 12, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(bx, by - 17, 6, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#2A2440'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(bx + 8, by - 6); ctx.lineTo(bx + 12, by - 42); ctx.stroke();
  }
  ctx.restore();
  // 旌旗「二郎真君」
  for (const [fx2, fw, fh] of [[438, 44, 78], [966, 44, 78]]) {
    ctx.save();
    ctx.translate(fx2, 360);
    ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, -fh - 6); ctx.stroke();
    ctx.fillStyle = '#24507E';
    ctx.beginPath();
    ctx.moveTo(0, -fh - 4);
    ctx.lineTo(fw, -fh + 4 + Math.sin(t * 2 + fx2) * 4);
    ctx.lineTo(fw - 4, -fh + 26); ctx.lineTo(fw, -fh + 46 + Math.sin(t * 2 + fx2) * 3);
    ctx.lineTo(0, -fh + 44);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#FFE9A8';
    ctx.font = `700 13px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `700 12px ${FONT}`;
    ctx.fillText(fx2 < 512 ? (getLang() === 'zh' ? '天兵' : 'TROOPS') : (getLang() === 'zh' ? '除妖' : 'SUBQD'), 22, -fh + 22);
    ctx.restore();
  }
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 云台（右侧，二郎神一行站的地方；多层云团 + 底影，不再是一片白） ---- */
  ctx.save();
  // 底影
  ctx.fillStyle = 'rgba(120,104,140,0.34)';
  ctx.beginPath(); ctx.ellipse(772, GY + 30, 230, 18, 0, 0, TAU); ctx.fill();
  // 主云团
  ctx.fillStyle = '#FBF6EA';
  ctx.beginPath();
  ctx.ellipse(772, GY + 14, 250, 30, 0, 0, TAU); ctx.fill();
  // 上沿云头（5 朵）
  for (const [cx3, cy3, cr] of [[604, GY + 2, 30], [672, GY - 6, 34], [748, GY - 8, 38], [826, GY - 4, 34], [902, GY + 4, 30]]) {
    ctx.beginPath(); ctx.arc(cx3, cy3, cr, 0, TAU); ctx.fill();
  }
  // 亮面（顶部受光）
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (const [cx3, cy3, cr] of [[672, GY - 12, 21], [748, GY - 15, 24], [826, GY - 11, 21]]) {
    ctx.beginPath(); ctx.arc(cx3, cy3, cr, 0, TAU); ctx.fill();
  }
  // 底部阴影
  const cs = ctx.createLinearGradient(0, GY + 8, 0, GY + 46);
  cs.addColorStop(0, 'rgba(150,132,168,0)');
  cs.addColorStop(1, 'rgba(120,104,140,0.45)');
  ctx.fillStyle = cs;
  ctx.beginPath(); ctx.ellipse(772, GY + 26, 236, 22, 0, 0, TAU); ctx.fill();
  ctx.restore();

  /* ---- 梅山六兄弟（后排，各有兵器） ---- */
  const ROW = [636, 676, 716, 756, 796, 836];
  for (let i = 0; i < 6; i++) {
    drawMeishanBrother(ctx, ROW[i], GY - 6 + (i % 2) * 4, 1.42, i, t, false);
  }
  // 名牌「梅山六兄弟」+ 小旗
  ctx.save();
  ctx.translate(736, GY - 150);
  oRR(ctx, -68, -18, 136, 34, 6, 'rgba(24,22,44,0.82)', '#E8C45A', 1.8);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 18px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '梅山六兄弟' : 'SIX BROTHERS', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 二郎神（本幕主角，白色银甲 + 三尖两刃刀） ---- */
  ctx.save();
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const eg = ctx.createRadialGradient(880, GY - 96, 6, 880, GY - 96, 120);
  eg.addColorStop(0, 'rgba(255,240,200,0.34)');
  eg.addColorStop(1, 'rgba(255,228,170,0)');
  ctx.fillStyle = eg; ctx.fillRect(760, GY - 220, 240, 240);
  ctx.restore();
  ctx.translate(880, GY + 4 + Math.sin(t * 1.4) * 2);
  ctx.scale(2.6, 2.6);
  drawErlangArt(ctx, 0, 0, t, 0.5);
  ctx.restore();
  // 名牌「二郎显圣真君」
  ctx.save();
  ctx.translate(880, GY + 34);
  oRR(ctx, -74, -19, 148, 36, 6, 'rgba(24,22,44,0.86)', '#E8C45A', 2);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 18px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '二郎真君' : 'ERLANG', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 哮天犬（云台左端，二郎神牵着；牵绳从二郎神手到犬颈圈） ---- */
  ctx.save();
  ctx.strokeStyle = '#8A5A2A'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(826, GY - 52);
  ctx.quadraticCurveTo(760, GY - 4 + Math.sin(t * 2) * 4, 640, GY + 4);
  ctx.stroke();
  ctx.restore();
  drawXiaoTianArt(ctx, 604, GY + 20, 2.6, t, 1, false);
  // 「哮天犬」小牌
  ctx.save();
  ctx.translate(596, GY + 62);
  oRR(ctx, -40, -14, 80, 26, 5, 'rgba(24,22,44,0.78)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '哮天犬' : 'HEAVEN HOUND', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 前景云气 / 金屑 ---- */
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.1 + i * 0.33) % 1;
    const px = ph * (W + 320) - 160;
    const fg = ctx.createRadialGradient(px, 408, 10, px, 408, 180);
    fg.addColorStop(0, 'rgba(255,244,228,0.34)');
    fg.addColorStop(1, 'rgba(255,240,220,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(px - 190, 300, 380, 250);
  }
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.3 + i * 0.11) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8;
    sparkle(ctx, 50 + ((i * 149) % (W - 100)) + Math.sin(t + i) * 12, 24 + ph * 300, 2 + (i % 3), '#FFEFC0');
    ctx.restore();
  }
}

/* ---------------- 结局幕：天罗地网擒大圣 ---------------- */
function sceneCapture(ctx, t, prog) {
  const GY = 366;          // 云台地面（字幕带 ~424 起）

  /* ---- 天庭霞光天幕 ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#4A5A8E');
  g.addColorStop(0.42, '#8E76A6');
  g.addColorStop(0.76, '#E8AC84');
  g.addColorStop(1, '#3E2C30');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sg = ctx.createRadialGradient(512, 150, 10, 512, 150, 330);
  sg.addColorStop(0, 'rgba(255,244,200,0.5)');
  sg.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(180, 0, 670, 480);
  ctx.restore();

  /* ---- 云地 ---- */
  for (let i = 0; i < 9; i++) {
    const cx2 = 30 + i * 122, cy2 = GY + 26 + (i % 2) * 6;
    ctx.fillStyle = 'rgba(255,252,246,0.95)';
    ctx.beginPath();
    ctx.arc(cx2 - 42, cy2 + 6, 28, 0, TAU); ctx.arc(cx2, cy2, 36, 0, TAU); ctx.arc(cx2 + 44, cy2 + 6, 28, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(150,130,170,0.24)';
  ctx.beginPath(); ctx.ellipse(512, GY + 48, 560, 24, 0, 0, TAU); ctx.fill();

  /* ---- 天空三小幅变化剪影：鹰 / 鱼 / 水蛇（斗法变化，线索化） ---- */
  ctx.save();
  ctx.globalAlpha = 0.5;
  drawFalcon(ctx, 372, 76, 1.5, t, 0);
  // 鱼
  ctx.save();
  ctx.translate(468, 62);
  ctx.fillStyle = '#9AD8E8';
  ctx.beginPath(); ctx.ellipse(0, 0, 22, 10, -0.2, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(20, -2); ctx.lineTo(36, -12); ctx.lineTo(32, 8); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1A2A34'; ctx.beginPath(); ctx.arc(-12, -3, 2, 0, TAU); ctx.fill();
  ctx.restore();
  // 水蛇
  ctx.save();
  ctx.translate(560, 70);
  ctx.strokeStyle = '#9AE8C8'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i <= 16; i++) {
    const px = -30 + i * 4, py = Math.sin(i * 0.6 + t * 3) * 9;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.stroke();
  ctx.restore();
  ctx.restore();

  /* ---- 天罗地网：罩在悟空身上的大网（金线，罩顶在上） ---- */
  const nx = 496, ny = GY - 12;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,222,130,0.95)';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  // 网顶（半圆伞状）+ 垂线
  for (let i = 0; i <= 8; i++) {
    const u = i / 8;
    const topx = nx - 168 + u * 336;
    const topy = ny - 232 + Math.abs(u - 0.5) * 128;
    ctx.beginPath();
    ctx.moveTo(topx, topy);
    ctx.quadraticCurveTo(nx + (u - 0.5) * 150, ny - 130, nx + (u - 0.5) * 62, ny + 4);
    ctx.stroke();
  }
  // 横网线
  for (let r = 1; r <= 4; r++) {
    const u = r / 5;
    const yy = ny - 224 + u * 224;
    const ww = 168 - u * 128;
    ctx.beginPath();
    ctx.moveTo(nx - ww, yy + (1 - u) * 44);
    ctx.quadraticCurveTo(nx, yy + (1 - u) * 44 + 26, nx + ww, yy + (1 - u) * 44);
    ctx.stroke();
  }
  // 网坠（金色坠子挂一圈）
  for (let i = 0; i <= 8; i++) {
    const u = i / 8;
    ctx.fillStyle = '#F2D264';
    ctx.beginPath(); ctx.arc(nx - 168 + u * 336, ny - 232 + Math.abs(u - 0.5) * 128, 5, 0, TAU); ctx.fill();
  }
  ctx.restore();

  /* ---- 悟空（中，被金刚琢打中跌倒，半跪；金箍棒脱手滚在旁边） ---- */
  ctx.save();
  ctx.globalAlpha = 0.22; ctx.fillStyle = '#1A1020';
  ctx.beginPath(); ctx.ellipse(nx, GY + 14, 78, 14, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(nx - 12, GY + 2);
  ctx.rotate(-0.16);
  ctx.scale(2.78, 2.78);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, form: { armor: true, staff: false, cloud: false } }), t);
  ctx.restore();
  // 「大圣跌倒」小牌
  ctx.save();
  ctx.translate(nx + 96, GY - 34);
  oRR(ctx, -50, -15, 100, 28, 5, 'rgba(24,22,44,0.86)', '#E8C45A', 1.6);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '大圣跌倒' : 'THE SAGE FALLS', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  // 金箍棒（脱手，滚在地上）
  ctx.save();
  ctx.translate(nx - 176, GY + 8);
  ctx.rotate(0.12);
  ctx.strokeStyle = '#C8402A'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-58, 0); ctx.lineTo(58, 0); ctx.stroke();
  ctx.strokeStyle = '#F2D264'; ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(-58, 0); ctx.lineTo(-42, 0); ctx.moveTo(42, 0); ctx.lineTo(58, 0); ctx.stroke();
  ctx.strokeStyle = 'rgba(60,20,12,0.55)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-58, -6); ctx.lineTo(58, -6); ctx.moveTo(-58, 6); ctx.lineTo(58, 6); ctx.stroke();
  ctx.restore();

  // 头顶金星（被打晕）：3 颗绕圈 + 受击爆芒
  for (let i = 0; i < 3; i++) {
    const a = t * 3.4 + i * 2.1;
    const px = nx - 22 + Math.cos(a) * 36, py = GY - 158 + Math.sin(a) * 11;
    sparkle(ctx, px, py, 7 + Math.sin(a) * 1.6, '#FFF0A0');
  }
  // 撞击点：小星芒（只在头顶一点，不再漫天射线）
  ctx.save();
  ctx.translate(nx - 22, GY - 132);
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3 + t * 1.6;
    const r = 13 + Math.sin(t * 12 + i) * 3;
    ctx.strokeStyle = `rgba(255,244,190,${0.8})`;
    ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(Math.cos(a) * 7, Math.sin(a) * 7); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.stroke();
  }
  ctx.restore();

  /* ---- 金刚琢（正在击中：金圈在悟空头上 + 上方老君抛出的轨迹） ---- */
  const zx = nx - 18, zy = GY - 196;
  const zg = ctx.createRadialGradient(zx, zy, 4, zx, zy, 60);
  zg.addColorStop(0, 'rgba(255,246,206,0.85)');
  zg.addColorStop(1, 'rgba(255,222,150,0)');
  ctx.fillStyle = zg; ctx.fillRect(zx - 56, zy - 56, 112, 112);
  ctx.strokeStyle = '#FFF2C0'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(zx, zy, 22, 0, TAU); ctx.stroke();
  ctx.strokeStyle = '#B8862A'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(zx, zy, 22, 0, TAU); ctx.stroke();
  // 金刚琢名牌
  ctx.save();
  ctx.translate(zx + 92, zy - 4);
  oRR(ctx, -46, -15, 92, 28, 5, 'rgba(24,22,44,0.86)', '#E8C45A', 1.6);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '金刚琢' : 'DIAMOND SNARE', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  // 抛掷轨迹（虚线，从左上老君到悟空头顶）
  ctx.strokeStyle = `rgba(255,236,170,${0.45 + Math.sin(t * 4) * 0.2})`;
  ctx.lineWidth = 4;
  ctx.setLineDash([11, 12]);
  ctx.beginPath();
  ctx.moveTo(150, 214);
  ctx.quadraticCurveTo(250, 120, zx - 14, zy - 14);
  ctx.stroke();
  ctx.setLineDash([]);
  // 中段→悟空的实线急进轨迹（点明“砸下去”）
  ctx.save();
  ctx.strokeStyle = `rgba(255,240,180,${0.7 + Math.sin(t * 6) * 0.2})`;
  ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(zx - 14, zy + 26);
  ctx.quadraticCurveTo(nx - 40, GY - 170, nx - 30, GY - 142);
  ctx.stroke();
  ctx.restore();

  /* ---- 太上老君（左上云上，抛出金刚琢的手势） ---- */
  ctx.save();
  ctx.fillStyle = 'rgba(255,252,246,0.95)';
  ctx.beginPath();
  ctx.arc(72, GY - 118, 28, 0, TAU); ctx.arc(122, GY - 126, 32, 0, TAU); ctx.arc(172, GY - 118, 26, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(150,140,180,0.5)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.translate(122, GY - 128);
  ctx.scale(2.05, 2.05);
  drawLaoziArt(ctx, 0, 0, t, 0.3);
  ctx.restore();
  // 抛出动作：手边小金色弧
  ctx.save();
  ctx.strokeStyle = 'rgba(255,238,180,0.9)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(150, 218, 20, -1.1, 0.5); ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.translate(122, GY - 176);
  oRR(ctx, -46, -17, 92, 32, 6, 'rgba(24,22,44,0.82)', '#E8C45A', 1.6);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '太上老君' : 'LAOZI', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 哮天犬咬住悟空腿肚子 ---- */
  drawXiaoTianArt(ctx, nx - 92, GY + 18, 2.2, t, 1, true);
  ctx.save();
  ctx.translate(nx - 106, GY + 52);
  oRR(ctx, -44, -15, 88, 28, 5, 'rgba(24,22,44,0.82)', '#E8C45A', 1.6);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '哮天犬咬住' : 'HOUND BITES', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 缚妖索（金绳绕悟空两圈，两个梅山兄弟拉着） + 梅山兄弟/天兵一拥而上 ---- */
  ctx.save();
  ctx.strokeStyle = '#E8C14A'; ctx.lineWidth = 5.5; ctx.lineCap = 'round';
  for (const [ry, rw] of [[GY - 52, 96], [GY - 12, 104]]) {
    ctx.beginPath();
    ctx.moveTo(nx - rw, ry + 10);
    ctx.quadraticCurveTo(nx - 10, ry - 26, nx + rw, ry - 6 + Math.sin(t * 2 + ry) * 3);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(120,88,20,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(nx - 104, GY - 60); ctx.quadraticCurveTo(nx - 10, GY - 96, nx + 96, GY - 76); ctx.stroke();
  // 绳头（被两人攥着，绷紧）
  ctx.strokeStyle = '#E8C14A'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(nx + 104, GY - 30); ctx.lineTo(nx + 182, GY - 42); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(nx - 104, GY - 30); ctx.lineTo(nx - 190, GY - 18); ctx.stroke();
  ctx.restore();

  // 梅山兄弟（左二 右二，扑上，无兵器空手拽绳 + 一人举刀）
  drawMeishanBrother(ctx, nx - 232, GY + 12, 1.6, 0, t, true);
  drawMeishanBrother(ctx, nx - 286, GY + 4, 1.44, 2, t, true);
  drawMeishanBrother(ctx, nx + 206, GY + 12, 1.6, 1, t, true);
  drawMeishanBrother(ctx, nx + 262, GY + 4, 1.42, 4, t, true);
  // 名牌「梅山兄弟 一拥而上」
  ctx.save();
  ctx.translate(nx + 236, GY - 132);
  oRR(ctx, -86, -18, 172, 34, 6, 'rgba(24,22,44,0.82)', '#E8C45A', 1.8);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 17px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '梅山兄弟 一拥而上' : 'SIX BROTHERS RUSH', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  // 天兵 2（持戟押解）
  for (const [gx, gs] of [[nx - 340, 1.2], [nx + 330, 1.16]]) {
    ctx.save();
    ctx.translate(gx, GY - 6);
    ctx.scale(gs, gs);
    ctx.fillStyle = '#B4362A';
    ctx.beginPath(); ctx.moveTo(-11, -20); ctx.quadraticCurveTo(-13, -40, -7, -46); ctx.lineTo(7, -46);
    ctx.quadraticCurveTo(13, -40, 11, -20); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(20,16,26,0.85)'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = '#E2C49C';
    ctx.beginPath(); ctx.arc(0, -53, 8, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#C8D2E0';
    ctx.beginPath(); ctx.arc(0, -57, 8.4, Math.PI, TAU); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(13, -76); ctx.stroke();
    ctx.fillStyle = '#D6DEE8';
    ctx.beginPath(); ctx.moveTo(13, -80); ctx.lineTo(8, -68); ctx.lineTo(18, -68); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  /* ---- 二郎神（右后，按刀观战） ---- */
  ctx.save();
  ctx.translate(898, GY + 2 + Math.sin(t * 1.4) * 2);
  ctx.scale(2.3, 2.3);
  drawErlangArt(ctx, 0, 0, t, 0.7);
  ctx.restore();
  ctx.save();
  ctx.translate(898, GY + 28);
  oRR(ctx, -60, -17, 120, 32, 6, 'rgba(24,22,44,0.84)', '#E8C45A', 1.8);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '二郎真君' : 'ERLANG', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 金屑 ---- */
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.3 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.7;
    sparkle(ctx, 50 + ((i * 137) % (W - 100)) + Math.sin(t + i) * 12, 20 + ph * 280, 2.2 + (i % 3), '#FFEFC0');
    ctx.restore();
  }
}

export const art = {
  ...BT,
  name: 'erlang',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...BT.scenes,
    erlang: sceneErlang,
    capture: sceneCapture,
  },
};
