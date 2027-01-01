// ============================================================
//  levels/l14/art.js —— 5-3 · 二郎捉圣（theme: erlang，基于 battle/huaguo）
//  哮天犬（walker）/ 飞将（flyer）/ 天罗地网（goal）/ 两幕场景
// ============================================================
import { art as BT } from '../l11/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawErlangArt, drawLaoziArt } from '../../art/people.js';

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
  ctx.fillStyle = '#3A3646';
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
  const zg = ctx.createRadialGradient(zx, zy, 4, zx, zy, 60);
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
function sceneErlang(ctx, t, prog) {
  // 花果山暮色
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#6A7AA8');
  g.addColorStop(0.4, '#B89AA8');
  g.addColorStop(0.72, '#E8B08A');
  g.addColorStop(1, '#5A4038');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 落日
  const sx = 190, sy = 330;
  const sg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 220);
  sg.addColorStop(0, 'rgba(255,240,200,0.85)');
  sg.addColorStop(0.4, 'rgba(255,206,140,0.35)');
  sg.addColorStop(1, 'rgba(255,180,120,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(sx - 240, 90, 480, 480);
  ctx.fillStyle = '#FFF2CC';
  ctx.beginPath(); ctx.arc(sx, sy, 46, 0, TAU); ctx.fill();

  // 花果山剪影
  ctx.fillStyle = '#40302E';
  ctx.beginPath();
  ctx.moveTo(0, 440); ctx.quadraticCurveTo(220, 330, 420, 430);
  ctx.quadraticCurveTo(600, 360, 780, 440); ctx.lineTo(1024, 420);
  ctx.lineTo(1024, 576); ctx.lineTo(0, 576); ctx.closePath(); ctx.fill();

  ctx.save();
  ctx.translate(0, -76);

  // 云端平台
  const cloud = (cx, cy, w) => {
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.beginPath();
    ctx.arc(cx - w * 0.5, cy + 6, w * 0.28, 0, TAU);
    ctx.arc(cx, cy, w * 0.34, 0, TAU);
    ctx.arc(cx + w * 0.5, cy + 6, w * 0.28, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(140,150,190,0.5)'; ctx.lineWidth = 1.6; ctx.stroke();
  };

  // 梅山六兄弟（后排剪影，持刀枪）
  for (let i = 0; i < 6; i++) {
    const bx = 350 + i * 86, by = 330 + (i % 2) * 10;
    cloud(bx, by + 4, 96);
    ctx.save();
    ctx.translate(bx, by);
    ctx.scale(1.25, 1.25);
    ctx.fillStyle = 'rgba(36,34,54,0.9)';
    ctx.beginPath(); ctx.ellipse(0, -20, 11, 15, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -42, 8.4, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(36,34,54,0.9)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(12, -16); ctx.lineTo(18, -70); ctx.stroke();
    ctx.fillStyle = 'rgba(190,60,50,0.9)';
    ctx.beginPath(); ctx.moveTo(18, -70); ctx.lineTo(12, -80); ctx.lineTo(24, -78); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // 哮天犬（中，站在云上）
  const hx = 700, hy = 404 + Math.sin(t * 1.6) * 3;
  cloud(hx, hy + 4, 140);
  ctx.save();
  ctx.translate(hx, hy);
  ctx.scale(1.8, 1.8);
  const gallop = Math.sin(t * 3) * 0.5;
  // 站姿（静立，尾巴摇）
  ctx.strokeStyle = '#2E2A32'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const lx of [-12, -6, 10, 16]) { ctx.beginPath(); ctx.moveTo(lx, -16); ctx.lineTo(lx, 0); ctx.stroke(); }
  ctx.fillStyle = '#3A3646';
  ctx.beginPath(); ctx.ellipse(0, -22, 21, 11.4, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(12, -30); ctx.quadraticCurveTo(22, -38, 24, -46);
  ctx.lineTo(32, -48); ctx.lineTo(38, -42); ctx.lineTo(32, -36);
  ctx.quadraticCurveTo(24, -34, 18, -22); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(24, -48); ctx.lineTo(22, -62); ctx.lineTo(30, -50); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFD24A'; ctx.beginPath(); ctx.arc(30, -45, 2.2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1A1418'; ctx.beginPath(); ctx.arc(30.6, -45, 1, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#2E2A32'; ctx.lineWidth = 4.4;
  ctx.beginPath(); ctx.moveTo(-19, -26);
  ctx.quadraticCurveTo(-30, -36 + gallop * 3, -22, -48 + gallop * 5); ctx.stroke();
  ctx.restore();

  // 二郎神（右，金冠银甲，手按三尖两刃刀）
  cloud(900, 386, 160);
  ctx.save();
  ctx.translate(900, 384 + Math.sin(t * 1.4) * 3);
  ctx.scale(2.1, 2.1);
  drawErlangArt(ctx, 0, 0, t, 0.5);
  ctx.restore();

  ctx.restore();   // 上移结束

  // 暮色云带
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.08 + i * 0.33) % 1;
    const px = ph * (W + 300) - 150;
    const fg = ctx.createRadialGradient(px, 420, 10, px, 420, 170);
    fg.addColorStop(0, 'rgba(255,240,230,0.22)');
    fg.addColorStop(1, 'rgba(255,240,230,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(px - 180, 260, 360, 320);
  }
}

/* ---------------- 结局幕：天罗地网擒大圣 ---------------- */
function sceneCapture(ctx, t, prog) {
  // 天庭霞光
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#4A5A8E');
  g.addColorStop(0.45, '#8A78A8');
  g.addColorStop(0.8, '#E0A888');
  g.addColorStop(1, '#402E30');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 祥云 + 光
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sg = ctx.createRadialGradient(512, 190, 10, 512, 190, 320);
  sg.addColorStop(0, 'rgba(255,244,200,0.55)');
  sg.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(192, 0, 640, 520);
  ctx.restore();

  ctx.save();
  ctx.translate(0, -84);

  // 云地
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  for (let i = 0; i < 10; i++) ctx.beginPath(), ctx.arc(30 + i * 112, 474, 46, 0, TAU), ctx.fill();

  // 天罗地网（罩住悟空的大网，金色网线）
  const nx = 512, ny = 300, nw = 150, nh = 190;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,220,120,0.95)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let i = 0; i <= 8; i++) {
    const u = i / 8;
    ctx.beginPath();
    ctx.moveTo(nx - nw + u * nw * 2, ny - nh / 2 + Math.sin(u * Math.PI) * 26);
    ctx.quadraticCurveTo(nx - nw + u * nw * 2 + (u - 0.5) * 30, ny + 20, nx + (u - 0.5) * 60, ny + nh / 2);
    ctx.stroke();
  }
  for (let r = 0; r <= 4; r++) {
    const u = r / 4;
    const yy = ny - nh / 2 + u * nh;
    const ww = nw - u * 44;
    ctx.beginPath();
    ctx.moveTo(nx - ww, yy + Math.sin(u * Math.PI) * 12);
    ctx.quadraticCurveTo(nx, yy + 20, nx + ww, yy + Math.sin(u * Math.PI) * 12);
    ctx.stroke();
  }
  // 网底束口
  ctx.strokeStyle = '#E0B44A'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.ellipse(nx, ny + nh / 2 + 6, 34, 12, 0, 0, TAU); ctx.stroke();
  ctx.restore();

  // 悟空（被网罩住，站在网中，拄棒不服）
  ctx.save();
  ctx.translate(nx, 448); ctx.scale(2.5, 2.5);
  ctx.translate(0, Math.sin(t * 1.8) * 1.0);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, form: { armor: true, staff: true, cloud: true } }), t);
  ctx.restore();

  // 老君（左上云上，手托金刚琢放光）
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.beginPath();
  ctx.arc(120, 404, 26, 0, TAU); ctx.arc(168, 398, 30, 0, TAU); ctx.arc(214, 404, 24, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(150,150,190,0.5)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.save();
  ctx.translate(166, 390); ctx.scale(1.85, 1.85);
  drawLaoziArt(ctx, 0, 0, t, 0.3);
  ctx.restore();
  // 金刚琢（悬在老君上方，金光）
  const zx = 262, zy = 236;
  const pulse = 0.7 + Math.sin(t * 5) * 0.25;
  const zg = ctx.createRadialGradient(zx, zy, 4, zx, zy, 70);
  zg.addColorStop(0, `rgba(255,244,200,${0.85 * pulse})`);
  zg.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = zg;
  ctx.fillRect(zx - 74, zy - 74, 148, 148);
  ctx.strokeStyle = '#FFF2C0'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.arc(zx, zy, 20, 0, TAU); ctx.stroke();
  ctx.strokeStyle = '#C8A050'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(zx, zy, 20, 0, TAU); ctx.stroke();
  // 金刚琢打中悟空的轨迹（虚线光弧）
  ctx.strokeStyle = `rgba(255,236,170,${0.4 + Math.sin(t * 4) * 0.2})`;
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 12]);
  ctx.beginPath();
  ctx.moveTo(zx + 18, zy + 14);
  ctx.quadraticCurveTo(360, 250, nx - 6, 322);
  ctx.stroke();
  ctx.setLineDash([]);

  // 二郎神（右，立于云上，三尖两刃刀）
  ctx.save();
  ctx.translate(852, 436 + Math.sin(t * 1.3) * 3); ctx.scale(2.35, 2.35);
  drawErlangArt(ctx, 0, 0, t, 0.7);
  ctx.restore();
  // 哮天犬（右前，咬着网绳）
  ctx.save();
  ctx.translate(742, 452); ctx.scale(1.9, 1.9);
  ctx.strokeStyle = '#2E2A32'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const lx of [-12, -6, 10, 16]) { ctx.beginPath(); ctx.moveTo(lx, -16); ctx.lineTo(lx, 0); ctx.stroke(); }
  ctx.fillStyle = '#3A3646';
  ctx.beginPath(); ctx.ellipse(0, -22, 21, 11.4, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(12, -30); ctx.quadraticCurveTo(22, -38, 24, -46);
  ctx.lineTo(32, -48); ctx.lineTo(38, -42); ctx.lineTo(32, -36);
  ctx.quadraticCurveTo(24, -34, 18, -22); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(24, -48); ctx.lineTo(22, -62); ctx.lineTo(30, -50); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFD24A'; ctx.beginPath(); ctx.arc(30, -45, 2.2, 0, TAU); ctx.fill();
  ctx.restore();

  // 天兵剪影（背景一圈）
  for (let i = 0; i < 6; i++) {
    const bx = 300 + i * 88, by = 300 + ((i % 2) ? 12 : 0);
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = '#1E1C32';
    ctx.beginPath(); ctx.ellipse(bx, by, 10, 15, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(bx, by - 20, 8, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#1E1C32'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(bx + 10, by - 6); ctx.lineTo(bx + 16, by - 52); ctx.stroke();
    ctx.globalAlpha = 1;
  }

  ctx.restore();   // 上移结束

  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.3 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8;
    sparkle(ctx, 50 + ((i * 137) % (W - 100)) + Math.sin(t + i) * 12, 20 + ph * 320, 2.2 + (i % 3), '#FFEFC0');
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
