// ============================================================
//  levels/l42/art.js —— 40-1 · 号山枯松涧（theme: haoshan，基于 pingding 派生）
//  第40回：红孩儿变作孩童吊在树上呼救，摄走唐僧
//  终点「枯松涧 · 树上的孩童」（goalKind: hanging）
//  两幕：孩童呼救 / 旋风摄僧
// ============================================================
import { art as PD } from '../l33/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 红孩儿（圣婴大王） ---------------- */
export function drawRedBoy(ctx, x, y, t, s = 2.4, hanging = false) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  if (!hanging) ctx.translate(0, Math.sin(t * 1.6) * 1.2);
  // 红肚兜
  const rg = ctx.createLinearGradient(0, -36, 0, 0);
  rg.addColorStop(0, '#F0503C'); rg.addColorStop(0.6, '#C8302A'); rg.addColorStop(1, '#8A1C1A');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-11, 0); ctx.quadraticCurveTo(-14, -26, -7, -36);
  ctx.lineTo(7, -36); ctx.quadraticCurveTo(14, -26, 11, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 金锁片
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.arc(0, -20, 4.6, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.1; ctx.stroke();
  // 小手小腿（赤脚）
  ctx.strokeStyle = '#F6D3B4'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  if (hanging) {
    // 双手上举被抓着/吊着
    ctx.moveTo(-8, -32); ctx.lineTo(-12, -54);
    ctx.moveTo(8, -32); ctx.lineTo(12, -54);
  } else {
    ctx.moveTo(-9, -28); ctx.lineTo(-17, -14);
    ctx.moveTo(9, -28); ctx.lineTo(17, -14);
  }
  ctx.moveTo(-5, -2); ctx.lineTo(-6, 10);
  ctx.moveTo(5, -2); ctx.lineTo(6, 10);
  ctx.stroke();
  // 头（童子面 + 红点眉心）
  sph(ctx, 0, -46, 10, 10.4, '#FFE6D2', '#F8CCB0', '#DEA98A', INK, 1.5);
  // 发（两个小髻 + 红绳）
  ctx.fillStyle = '#221A16';
  ctx.beginPath();
  ctx.arc(-9, -56, 5.4, 0, TAU); ctx.arc(9, -56, 5.4, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -54, 9.6, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = '#E03A2A'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-13, -58); ctx.lineTo(-5, -58);
  ctx.moveTo(5, -58); ctx.lineTo(13, -58);
  ctx.stroke();
  // 眉心红点
  ctx.fillStyle = '#D8302A';
  ctx.beginPath(); ctx.arc(0, -50, 2.2, 0, TAU); ctx.fill();
  // 眼（凶中带稚气）
  ctx.fillStyle = '#2A1C16';
  ctx.beginPath(); ctx.arc(-4, -45, 1.8, 0, TAU); ctx.arc(4, -45, 1.8, 0, TAU); ctx.fill();
  // 嘴
  ctx.strokeStyle = '#B03A30'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(0, -38, 3.2, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  // 手中火尖枪（不吊着时）
  if (!hanging) {
    ctx.strokeStyle = '#8A5A24'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(20, 6); ctx.lineTo(26, -46); ctx.stroke();
    const fg = ctx.createRadialGradient(26, -52, 2, 26, -52, 20);
    fg.addColorStop(0, 'rgba(255,240,170,0.95)');
    fg.addColorStop(1, 'rgba(255,140,50,0)');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.arc(26, -52, 20, 0, TAU); ctx.fill();
  }
  // 三昧真火气（脚下火苗）
  for (let i = 0; i < 3; i++) {
    const hh = 16 + Math.sin(t * 5 + i * 1.4) * 6;
    ctx.fillStyle = i % 2 ? 'rgba(255,140,60,0.8)' : 'rgba(255,206,110,0.8)';
    ctx.beginPath();
    ctx.moveTo(-16 + i * 13, 8);
    ctx.quadraticCurveTo(-10 + i * 13, 8 - hh * 0.6, -4 + i * 13, 8 - hh);
    ctx.quadraticCurveTo(2 + i * 13, 8 - hh * 0.5, 8 + i * 13, 8);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 背景：号山枯松涧 ---------------- */
function drawHaoshanBg(ctx, t, camX) {
  PD.drawBackground(ctx, t, camX);
  // 枯松（灰色枯枝）+ 涧雾
  for (let pass = 0; pass < 2; pass++) {
    const par = pass ? 0.85 : 0.5;
    const sc = pass ? 0.95 : 0.64;
    for (let i = 0; i < 9; i++) {
      const px = ((i * 233 - camX * par) % (W + 420) + W + 420) % (W + 420) - 210;
      ctx.save();
      ctx.translate(px, 470);
      ctx.scale(sc, sc);
      // 枯干
      ctx.strokeStyle = pass ? '#3A3228' : 'rgba(64,56,46,0.8)';
      ctx.lineWidth = 16; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-16, -120, 6, -210);
      ctx.stroke();
      // 枯枝（无叶）
      ctx.lineWidth = 8;
      for (let k = 0; k < 4; k++) {
        const yy = -80 - k * 34;
        const sway = Math.sin(t * 0.8 + i + k) * 5;
        ctx.beginPath();
        ctx.moveTo(0, yy);
        ctx.quadraticCurveTo(-40 - k * 10, yy - 24, -70 - k * 14, yy - 12 + sway);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, yy - 8);
        ctx.quadraticCurveTo(36 + k * 8, yy - 30, 66 + k * 12, yy - 18 - sway);
        ctx.stroke();
      }
      ctx.restore();
    }
  }
  // 涧中红雾（红孩儿妖气）
  for (let i = 0; i < 3; i++) {
    const fy = 380 + i * 36;
    ctx.fillStyle = `rgba(214,110,90,${0.1 + Math.sin(t * 1.1 + i) * 0.04})`;
    ctx.fillRect(0, fy, W, 26);
  }
  // 火星
  for (let i = 0; i < 16; i++) {
    const px = ((i * 137 - camX * 0.8 + Math.sin(t + i) * 22) % (W + 60) + W + 60) % (W + 60) - 30;
    const py = ((i * 71 + t * (30 + (i % 4) * 12)) % (H + 20)) - 10;
    ctx.fillStyle = `rgba(255,150,70,${0.3 + (i % 3) * 0.14})`;
    ctx.beginPath(); ctx.arc(px, py, 2 + (i % 3), 0, TAU); ctx.fill();
  }
}

/* ---------------- 终点：枯松涧 · 树上的孩童（goalKind: hanging） ---------------- */
function drawHangingGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 380 || x + w < -380) return;
  const cx = x + w / 2, by = y + h;

  // 红云（妖气）
  const gl = ctx.createRadialGradient(cx, by - 200, 20, cx, by - 200, 300);
  gl.addColorStop(0, `rgba(230,110,90,${0.28 + Math.sin(t * 2) * 0.08})`);
  gl.addColorStop(1, 'rgba(210,80,70,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 320, by - 520, 640, 560);
  // 红云团
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = `rgba(216,72,60,${0.42 + Math.sin(t * 1.4 + i) * 0.08})`;
    ctx.beginPath();
    ctx.ellipse(cx - 150 + i * 76, by - 330 + Math.sin(t * 1.1 + i) * 10, 62, 24, 0, 0, TAU);
    ctx.fill();
  }

  // 老枯松（树身倾斜）
  ctx.strokeStyle = '#3E3428'; ctx.lineWidth = 30; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 130, by + 6);
  ctx.quadraticCurveTo(cx - 110, by - 170, cx - 60, by - 300);
  ctx.stroke();
  // 伸向右侧的横枝（孩童吊在这根枝上）
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.moveTo(cx - 70, by - 250);
  ctx.quadraticCurveTo(cx + 20, by - 300, cx + 96, by - 262);
  ctx.stroke();
  // 枯枝分叉
  ctx.lineWidth = 8;
  for (const [dx, dy] of [[-120, -330], [-30, -360], [70, -350]]) {
    ctx.beginPath();
    ctx.moveTo(cx - 60, by - 300);
    ctx.quadraticCurveTo(cx - 80, by + dy * 0.5, cx + dx, by + dy);
    ctx.stroke();
  }
  // 吊着孩童的藤/绳
  ctx.strokeStyle = '#6A8A4A'; ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx + 70, by - 272);
  ctx.quadraticCurveTo(cx + 62 + Math.sin(t * 1.4) * 6, by - 220, cx + 66, by - 176);
  ctx.stroke();
  // 孩童（吊着，摆动）
  ctx.save();
  ctx.translate(cx + 66, by - 168);
  ctx.rotate(Math.sin(t * 1.4) * 0.12);
  drawRedBoy(ctx, 0, 40, t, 2.3, true);
  ctx.restore();
  // 涧水（下方）
  ctx.fillStyle = 'rgba(70,140,160,0.8)';
  ctx.beginPath(); ctx.ellipse(cx, by + 6, 130, 18, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(210,240,250,0.5)'; ctx.lineWidth = 3; ctx.stroke();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.4 + i * 0.056) % 1;
    sparkle(ctx, cx - 160 + (i * 53) % 320, by - 40 - ph * 380, 2.6 + (i % 3), i % 2 ? '#FFD8B0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'hanging') {
    PD.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  PD.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 380 || e.x > cam + W + 380) continue;
    drawHangingGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：孩童呼救 ---------------- */
function sceneChild(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#121C24');
  g.addColorStop(0.36, '#2C3E4A');
  g.addColorStop(0.68, '#6A6A54');
  g.addColorStop(1, '#0E1410');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(22,30,34,0.9)';
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.quadraticCurveTo(240, 236, 480, 322);
  ctx.quadraticCurveTo(720, 240, W, 326);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#18201C';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2A342E';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 枯松 + 吊着的孩童（中右）
  ctx.strokeStyle = '#3A3228'; ctx.lineWidth = 26; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(720, 476); ctx.quadraticCurveTo(740, 320, 690, 200); ctx.stroke();
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(700, 236); ctx.quadraticCurveTo(600, 190, 520, 226); ctx.stroke();
  // 藤 + 孩童
  ctx.strokeStyle = '#6A8A4A'; ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(548, 214);
  ctx.quadraticCurveTo(556 + Math.sin(t * 1.4) * 6, 250, 550, 288);
  ctx.stroke();
  ctx.save();
  ctx.translate(550, 296);
  ctx.rotate(Math.sin(t * 1.4) * 0.1);
  drawRedBoy(ctx, 0, 44, t, 2.5, true);
  ctx.restore();

  // 唐僧（左，合掌要救）
  ctx.save();
  ctx.translate(220, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 悟空（中，拦着、摇头）
  ctx.save();
  ctx.translate(390, 470); ctx.scale(2.6, 2.6);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 孩童的话泡
  ctx.save();
  ctx.translate(600, 150);
  oRR(ctx, -108, -30, 216, 60, 13, 'rgba(255,246,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,246,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#8A1C1A';
  ctx.font = `700 17px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('师父救命！', 0, -1);
  ctx.restore();
  // 唐僧话泡
  ctx.save();
  ctx.translate(210, 210);
  oRR(ctx, -110, -28, 220, 56, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 24); ctx.lineTo(64, 46); ctx.lineTo(20, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('出家人慈悲为本，快救他！', 0, -1);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(400, 168);
  oRR(ctx, -104, -28, 208, 54, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 24); ctx.lineTo(-64, 46); ctx.lineTo(-18, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('师父，这是妖怪变的！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const px = ((i * 141 + t * 90) % (W + 60)) - 30;
    const py = 120 + ((i * 67 + t * 26) % 320);
    ctx.fillStyle = `rgba(255,150,70,${0.2 + (i % 3) * 0.08})`;
    ctx.beginPath(); ctx.arc(px, py, 2 + (i % 3), 0, TAU); ctx.fill();
  }
}

/* ---------------- 结局幕：旋风摄僧 ---------------- */
function sceneWind(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A1512');
  g.addColorStop(0.36, '#3E2A22');
  g.addColorStop(0.68, '#7A4A32');
  g.addColorStop(1, '#120C08');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 旋风（螺旋柱）
  const cx = 500;
  for (let i = 0; i < 26; i++) {
    const ph = (i / 26 + t * 0.35) % 1;
    const yy = 470 - ph * 430;
    const r = 30 + ph * 130;
    ctx.strokeStyle = `rgba(255,180,120,${0.5 * (1 - ph * 0.5)})`;
    ctx.lineWidth = 9 - ph * 4;
    ctx.beginPath();
    ctx.ellipse(cx + Math.sin(t * 3 + ph * 8) * 18, yy, r, r * 0.28, 0, 0, Math.PI * 1.5);
    ctx.stroke();
  }
  // 地面
  ctx.fillStyle = '#1A1410';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#32241A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 唐僧被风卷起（在空中旋）
  ctx.save();
  ctx.translate(cx + Math.sin(t * 2) * 30, 330 + Math.cos(t * 2) * 20);
  ctx.rotate(t * 2.4);
  ctx.scale(2.2, 2.2);
  const pt = pose({ animT: t, onGround: false, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 红孩儿（右上，空中大笑）
  ctx.save();
  ctx.translate(770, 250 + Math.sin(t * 1.6) * 10);
  drawRedBoy(ctx, 0, 0, t, 2.6, false);
  ctx.restore();
  // 红孩儿的话泡
  ctx.save();
  ctx.translate(700, 100);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,240,230,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(20, 26); ctx.lineTo(44, 48); ctx.lineTo(-4, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,240,230,0.95)'; ctx.fill();
  ctx.fillStyle = '#8A1C1A';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('唐僧到手，请父亲吃肉去！', 0, -1);
  ctx.restore();

  // 悟空（左，被风吹得站不住）
  ctx.save();
  ctx.translate(230, 470);
  ctx.rotate(-0.16 + Math.sin(t * 4) * 0.05);
  ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(230, 200);
  oRR(ctx, -104, -28, 208, 54, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 24); ctx.lineTo(64, 46); ctx.lineTo(20, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('好妖精！把师父摄去了！', 0, -1);
  ctx.restore();

  ctx.restore();

  // 飞沙走石
  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.8 + i * 0.04) % 1;
    ctx.fillStyle = `rgba(230,190,150,${0.3 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(120 + ph * 1000, 460 - ph * 340, 3 + (i % 3), 0, TAU);
    ctx.fill();
  }
}

export const art = {
  ...PD,
  name: 'haoshan',
  staticTiles: true,
  drawBackground: drawHaoshanBg,
  drawEntities,
  scenes: {
    ...PD.scenes,
    child: sceneChild,
    wind: sceneWind,
  },
};
