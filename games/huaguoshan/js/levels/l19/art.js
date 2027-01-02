// ============================================================
//  levels/l19/art.js —— 7-2 · 鹰愁涧（theme: yingchou，基于 mountain 派生）
//  深涧/瀑布压暗调 + 终点「鹰愁涧深潭·白龙出水」（goalKind: pool）
//  两幕：白龙吞马 · 化马驮师
// ============================================================
import { art as MT } from '../l1/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { drawRulaiArt } from '../../art/people.js';
import { getLang } from '../../i18n.js';

/* ---------------- 背景：幽涧暗色 + 两道瀑布 + 水雾 ---------------- */
function drawRavineBg(ctx, t, camX) {
  MT.drawBackground(ctx, t, camX);
  // 幽涧压暗（青蓝调）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(24,52,74,0.5)');
  g.addColorStop(0.45, 'rgba(20,54,72,0.34)');
  g.addColorStop(1, 'rgba(8,24,34,0.55)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 两道瀑布（远景，视差 0.5）
  for (const [bx, bw, hh] of [[180, 76, 340], [760, 96, 400]]) {
    const px = ((bx - camX * 0.5) % (W + 300) + W + 300) % (W + 300) - 150;
    const wg = ctx.createLinearGradient(0, 120, 0, 120 + hh);
    wg.addColorStop(0, 'rgba(226,246,255,0)');
    wg.addColorStop(0.18, 'rgba(226,246,255,0.55)');
    wg.addColorStop(1, 'rgba(190,232,255,0.5)');
    ctx.fillStyle = wg;
    ctx.fillRect(px - bw / 2, 120, bw, hh);
    // 瀑布纹（流动）
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 5; i++) {
      const oy = ((t * 220 + i * 70) % hh);
      const lx = px - bw / 2 + 8 + i * (bw - 16) / 4;
      ctx.beginPath();
      ctx.moveTo(lx, 120 + oy);
      ctx.lineTo(lx, 120 + oy + 42);
      ctx.stroke();
    }
    // 底部水雾
    for (let i = 0; i < 4; i++) {
      const ph = (t * 0.5 + i * 0.25) % 1;
      ctx.fillStyle = `rgba(226,246,255,${0.22 * (1 - ph)})`;
      ctx.beginPath();
      ctx.ellipse(px + Math.sin(t + i) * 18, 120 + hh - 10 - ph * 40, bw * 0.7 + ph * 40, 16 + ph * 12, 0, 0, TAU);
      ctx.fill();
    }
  }
  // 涧底水汽
  const mg = ctx.createLinearGradient(0, 380, 0, H);
  mg.addColorStop(0, 'rgba(190,230,250,0)');
  mg.addColorStop(0.55, 'rgba(190,230,250,0.22)');
  mg.addColorStop(1, 'rgba(150,200,230,0)');
  ctx.fillStyle = mg;
  ctx.fillRect(0, 380, W, H - 380);
}

/* ---------------- 终点：鹰愁涧深潭 · 白龙出水（goalKind: pool） ---------------- */
function drawPoolGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 320 || x + w < -320) return;
  const cx = x + w / 2, by = y + h;

  // 潭水（椭圆，涟漪）
  const wg = ctx.createRadialGradient(cx, by - 6, 10, cx, by - 6, 190);
  wg.addColorStop(0, 'rgba(150,230,255,0.95)');
  wg.addColorStop(0.6, 'rgba(50,140,190,0.85)');
  wg.addColorStop(1, 'rgba(16,70,110,0.6)');
  ctx.fillStyle = wg;
  ctx.beginPath();
  ctx.ellipse(cx, by - 6, 176, 34, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(230,250,255,0.85)'; ctx.lineWidth = 3;
  ctx.stroke();
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.6 + i * 0.33) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.8;
    ctx.strokeStyle = '#DCF6FF'; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(cx, by - 6, 40 + ph * 150, 10 + ph * 26, 0, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }

  // 白龙破水（龙身自潭中探出，盘曲 + 龙头 + 龙须 + 角）
  const rise = 0.5 + Math.sin(t * 1.4) * 0.5;      // 0..1 起伏
  ctx.save();
  ctx.translate(cx, by - 10);
  // 龙身（S 形）
  const body = (off, wd, col) => {
    ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-20 + off, 6);
    ctx.bezierCurveTo(-70 + off, -40 - rise * 20, 46 + off, -78 - rise * 40, -6 + off, -122 - rise * 60);
    ctx.stroke();
  };
  body(0, 40, INK);
  body(0, 33, '#F2FAFF');
  body(6, 12, '#BFDCF2');
  // 龙背鳍
  ctx.fillStyle = '#8FC4E8';
  for (let i = 0; i < 5; i++) {
    const u = i / 5;
    const px = -44 + u * 74, py = -28 - u * 120 - rise * 30 * u;
    ctx.beginPath();
    ctx.moveTo(px, py); ctx.lineTo(px - 14, py - 8); ctx.lineTo(px + 4, py - 18);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
  }
  // 龙头（朝右上）
  ctx.save();
  ctx.translate(2, -128 - rise * 60);
  ctx.rotate(-0.35 + Math.sin(t * 2) * 0.06);
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-26, 8);
  ctx.quadraticCurveTo(-22, -16, 2, -20);
  ctx.quadraticCurveTo(26, -18, 36, -4);
  ctx.quadraticCurveTo(30, 8, 14, 12);
  ctx.quadraticCurveTo(-6, 16, -26, 8);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 口 + 齿 + 舌
  ctx.strokeStyle = '#7A2A2A'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(10, 6); ctx.quadraticCurveTo(24, 8, 34, -1); ctx.stroke();
  ctx.fillStyle = '#4E8ECF';
  ctx.beginPath(); ctx.arc(14, -8, 4.4, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  // 龙角（两支分叉）
  for (const [bx, sc] of [[-6, 1], [10, 0.86]]) {
    ctx.save();
    ctx.translate(bx, -18); ctx.scale(sc, sc);
    ctx.strokeStyle = INK; ctx.lineWidth = 5.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-8, -16, 6, -30); ctx.stroke();
    ctx.strokeStyle = '#9AD0F2'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-8, -16, 6, -30); ctx.stroke();
    ctx.strokeStyle = '#9AD0F2'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-3, -14); ctx.lineTo(-16, -22); ctx.stroke();
    ctx.restore();
  }
  // 龙须（两条飘动）
  for (const sd of [-1, 1]) {
    ctx.strokeStyle = '#E8F6FF'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(28, -2 + sd * 4);
    ctx.quadraticCurveTo(52, -10 + sd * 14 + Math.sin(t * 4 + sd) * 6, 72, 4 + sd * 20);
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();

  // 龙气光柱 + 水珠
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const lg = ctx.createLinearGradient(0, by - 300, 0, by);
  lg.addColorStop(0, 'rgba(200,240,255,0)');
  lg.addColorStop(0.5, `rgba(190,236,255,${0.28 + Math.sin(t * 2) * 0.08})`);
  lg.addColorStop(1, 'rgba(160,220,255,0.4)');
  ctx.fillStyle = lg;
  ctx.beginPath();
  ctx.moveTo(cx - 70, by);
  ctx.lineTo(cx - 30, by - 300);
  ctx.lineTo(cx + 30, by - 300);
  ctx.lineTo(cx + 70, by);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.7 + i * 0.0625) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.9;
    ctx.fillStyle = '#DCF6FF';
    ctx.beginPath();
    ctx.arc(cx - 90 + (i * 43) % 180, by - 20 - ph * 200, 2.4 + (i % 3), 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  // 唐僧的白马（潭边，被吞前的空鞍）——不画
}

function drawEntities(ctx, world, t) {
  const pool = world.level && world.level.goalKind === 'pool';
  if (!pool) { MT.drawEntities(ctx, world, t); return; }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  MT.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 320 || e.x > cam + W + 320) continue;
    drawPoolGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：白龙吞马 ---------------- */
/* 名牌 / 气泡 */
function namePlate19(ctx, x, y, zh, en, fs) {
  const size = fs || 14;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(54, ctx.measureText(txt).width + 24);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -13, w, 26, 5, 'rgba(10,24,36,0.88)', '#8ED8E8', 1.5);
  ctx.fillStyle = '#DFF6FF';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble19(ctx, x, y, lines2, tailX) {
  ctx.save();
  ctx.font = `700 14px ${FONT}`;
  let w = 0;
  for (const l of lines2) w = Math.max(w, ctx.measureText(l).width);
  w += 30;
  const h = lines2.length * 19 + 20;
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(-w / 2 + 11, -h / 2);
  ctx.lineTo(w / 2 - 11, -h / 2);
  ctx.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + 11);
  ctx.lineTo(w / 2, h / 2 - 11);
  ctx.quadraticCurveTo(w / 2, h / 2, w / 2 - 11, h / 2);
  ctx.lineTo(-w / 2 + 11, h / 2);
  ctx.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - 11);
  ctx.lineTo(-w / 2, -h / 2 + 11);
  ctx.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + 11, -h / 2);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,251,240,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(80,130,160,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 24); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,251,240,0.94)'; ctx.fill();
  ctx.fillStyle = '#1E3A4A';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 46 ? 0 : 0, -h / 2 + 16 + i * 19));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 白龙（水中探出的龙身 + 龙头，张嘴可咬马） */
function drawBaiLong(ctx, x, y, s, t, open) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // 龙身（S 形，从水里升起，向右弯）
  const bodyPath = () => {
    ctx.beginPath();
    ctx.moveTo(6, 96);
    ctx.bezierCurveTo(-56, 46, 40, 6, -6, -62);
    ctx.stroke();
  };
  ctx.lineCap = 'round';
  ctx.strokeStyle = INK; ctx.lineWidth = 40; bodyPath();
  ctx.strokeStyle = '#F2FAFF'; ctx.lineWidth = 32; bodyPath();
  // 腹鳞（浅蓝，沿身侧）
  ctx.strokeStyle = 'rgba(150,206,238,0.75)'; ctx.lineWidth = 10;
  ctx.setLineDash([7, 10]); ctx.lineDashOffset = -t * 26;
  ctx.beginPath();
  ctx.moveTo(2, 78);
  ctx.bezierCurveTo(-46, 40, 30, 6, -8, -52);
  ctx.stroke();
  ctx.setLineDash([]);
  // 背鳍
  ctx.fillStyle = '#9AD0F2';
  for (let i = 0; i < 4; i++) {
    const yy = 56 - i * 28;
    ctx.beginPath();
    ctx.moveTo(-18 + i * 3, yy); ctx.lineTo(-36 + i * 3, yy - 12); ctx.lineTo(-14 + i * 3, yy - 12);
    ctx.closePath(); ctx.fill();
  }
  // 头（朝右，张口咬马）
  ctx.save();
  ctx.translate(-6, -76);
  ctx.rotate(0.14 + Math.sin(t * 2) * 0.04);
  // 颈到头的过渡
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-22, 22);
  ctx.quadraticCurveTo(-26, -6, -4, -14);
  ctx.quadraticCurveTo(22, -20, 44, -12);
  ctx.quadraticCurveTo(72, -6, 84, 4);          // 上颌尖
  ctx.quadraticCurveTo(64, 16, 30, 18);
  ctx.quadraticCurveTo(2, 22, -22, 22);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 下颌（张开）
  ctx.save();
  ctx.translate(40, 14);
  ctx.rotate(open ? 0.42 + Math.sin(t * 6) * 0.06 : 0.1);
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-34, -4);
  ctx.quadraticCurveTo(6, 4, 44, 0);
  ctx.quadraticCurveTo(26, 16, -6, 16);
  ctx.quadraticCurveTo(-28, 14, -34, -4);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 下牙
  ctx.fillStyle = '#FFFDF2';
  for (let i = 0; i < 4; i++) {
    const tx2 = 2 + i * 9;
    ctx.beginPath(); ctx.moveTo(tx2, 0); ctx.lineTo(tx2 + 4, -8); ctx.lineTo(tx2 + 8, 0); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  // 口内（暗红）
  ctx.fillStyle = '#8E2A32';
  ctx.beginPath();
  ctx.moveTo(44, -8); ctx.quadraticCurveTo(66, 2, 82, 2); ctx.quadraticCurveTo(62, 14, 40, 12);
  ctx.closePath(); ctx.fill();
  // 上牙
  ctx.fillStyle = '#FFFDF2';
  for (let i = 0; i < 4; i++) {
    const tx2 = 46 + i * 9;
    ctx.beginPath(); ctx.moveTo(tx2, 2); ctx.lineTo(tx2 + 4, 12); ctx.lineTo(tx2 + 8, 2); ctx.closePath(); ctx.fill();
  }
  // 眼（金瞳）
  ctx.fillStyle = '#FFD24A';
  ctx.beginPath(); ctx.arc(14, -4, 7.4, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#1A2430';
  ctx.beginPath(); ctx.ellipse(16, -4, 2.4, 4.4, 0, 0, TAU); ctx.fill();
  // 眉/鳞片
  ctx.strokeStyle = '#7AB8DC'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(2, -14); ctx.quadraticCurveTo(16, -22, 32, -14); ctx.stroke();
  // 双角（鹿角）
  for (const [hx, flip] of [[-6, -1], [6, 1]]) {
    ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(hx, -18); ctx.quadraticCurveTo(hx + flip * 8, -40, hx - flip * 6, -58); ctx.stroke();
    ctx.strokeStyle = '#DDEEFA'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(hx, -18); ctx.quadraticCurveTo(hx + flip * 8, -40, hx - flip * 6, -58); ctx.stroke();
    // 分叉
    ctx.strokeStyle = '#DDEEFA'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(hx + flip * 2, -34); ctx.quadraticCurveTo(hx - flip * 6, -42, hx - flip * 8, -50); ctx.stroke();
  }
  // 龙须（两条）
  ctx.strokeStyle = '#BFE6FA'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(74, -2); ctx.quadraticCurveTo(106, -14 + Math.sin(t * 3) * 6, 126, 6 + Math.sin(t * 2) * 6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(72, 6); ctx.quadraticCurveTo(104, 10 + Math.sin(t * 3 + 1) * 6, 124, 26 + Math.sin(t * 2 + 1) * 6); ctx.stroke();
  // 蓝色鬃毛
  ctx.fillStyle = '#4E8ECF';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-16 - i * 9, 4 - i * 10);
    ctx.quadraticCurveTo(-34 - i * 8, -2 - i * 10, -20 - i * 8, -18 - i * 10);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  ctx.restore();
}

function sceneDragonEatsHorse(ctx, t, prog) {
  /* ---- 夜色幽涧 ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0C2236');
  g.addColorStop(0.42, '#1A4660');
  g.addColorStop(0.74, '#2C6480');
  g.addColorStop(1, '#0C2232');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 月 + 星
  ctx.fillStyle = 'rgba(230,244,255,0.85)';
  ctx.beginPath(); ctx.arc(120, 150, 26, 0, TAU); ctx.fill();
  for (let i = 0; i < 30; i++) {
    ctx.globalAlpha = 0.3 + 0.5 * Math.abs(Math.sin(t * 0.8 + i));
    ctx.fillStyle = '#E8F6FF';
    ctx.fillRect((i * 173) % W, 60 + (i * 67) % 200, 2, 2);
  }
  ctx.globalAlpha = 1;

  /* ---- 两侧崖壁 ---- */
  const cliff = (x0, dir) => {
    ctx.save();
    const cg = ctx.createLinearGradient(x0, 0, x0 + dir * 240, 0);
    cg.addColorStop(0, '#1A2A34');
    cg.addColorStop(1, '#2A3E48');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.moveTo(x0, 0);
    ctx.lineTo(x0 + dir * 170, 0);
    ctx.quadraticCurveTo(x0 + dir * 120, 180, x0 + dir * 160, 330);
    ctx.quadraticCurveTo(x0 + dir * 190, 420, x0 + dir * 210, 470);
    ctx.lineTo(x0, 470);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
    // 岩纹
    ctx.strokeStyle = 'rgba(160,200,220,0.18)'; ctx.lineWidth = 2;
    for (let i = 1; i <= 3; i++) {
      ctx.beginPath(); ctx.moveTo(x0 + dir * 30, 90 + i * 90); ctx.quadraticCurveTo(x0 + dir * 110, 80 + i * 90, x0 + dir * 156, 110 + i * 90); ctx.stroke();
    }
    ctx.restore();
  };
  cliff(0, 1); cliff(W, -1);

  /* ---- 右崖瀑布 ---- */
  ctx.save();
  const wfg = ctx.createLinearGradient(0, 148, 0, 420);
  wfg.addColorStop(0, 'rgba(210,240,255,0.85)');
  wfg.addColorStop(1, 'rgba(200,236,255,0.25)');
  ctx.fillStyle = wfg;
  ctx.fillRect(838, 150, 26, 268);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.fillRect(846 + Math.sin(t * 4) * 3, 150, 6, 268);
  ctx.restore();

  /* ---- 涧水（前后两层） ---- */
  const wg = ctx.createLinearGradient(0, 372, 0, 470);
  wg.addColorStop(0, 'rgba(120,200,236,0.85)');
  wg.addColorStop(1, 'rgba(14,60,92,0.96)');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 372, W, 98);
  // 涟漪
  for (let i = 0; i < 8; i++) {
    const ph = (t * 0.5 + i * 0.13) % 1;
    ctx.strokeStyle = `rgba(230,250,255,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(470, 388, 50 + ph * 460, 7 + ph * 46, 0, Math.PI, 0); ctx.stroke();
  }

  /* ---- 唐僧 + 悟空（左岸，惊看） ---- */
  ctx.save();
  ctx.translate(84, 462);
  ctx.scale(1.7, 1.7);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate19(ctx, 74, 296, '唐僧', 'TANG MONK', 13);
  namePlate19(ctx, 226, 256, '鹰愁涧', 'EAGLE-GRIEF RAVINE', 13);
  ctx.save();
  ctx.translate(196, 466);
  ctx.scale(2.05, 2.05);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 0.8) % 1, forceAng: -0.6 });
  pm.form = { armor: true, staff: true, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate19(ctx, 200, 330, '孙悟空', 'SUN WUKONG', 13);
  bubble19(ctx, 348, 224, getLang() === 'zh' ? ['孽龙！还我马来！'] : 'Give me back the horse!', 240);

  /* ---- 白马（被咬住后半身，前腿扑腾） ---- */
  ctx.save();
  ctx.translate(586, 428 + Math.sin(t * 6) * 3);
  ctx.rotate(-0.16 + Math.sin(t * 7) * 0.05);
  ctx.scale(1.65, 1.65);
  const ph = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, runPhase: t * 9, vx: 120 });
  ph.hero = { body: 'dragon' }; ph.blink = 0; ph.face = -1;
  drawHeroBody(ctx, ph, t);
  ctx.restore();
  namePlate19(ctx, 654, 368, '唐僧的白马', 'THE WHITE HORSE', 13);
  // 水花
  for (let i = 0; i < 10; i++) {
    const ph2 = (t * 0.9 + i * 0.1) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph2) * 0.85;
    ctx.fillStyle = '#E6F8FF';
    ctx.beginPath();
    ctx.arc(548 + i * 9 + Math.sin(ph2 * 6 + i) * 12, 408 - ph2 * 70, 3 + (i % 3), 0, TAU);
    ctx.fill();
    ctx.restore();
  }


  /* ---- 白龙（自涧中探身，咬住白马） ---- */
  drawBaiLong(ctx, 430, 360, 1.2, t, true);

  /* ---- 观音（右，云端，净瓶杨柳洒甘露） ---- */
  ctx.save();
  ctx.fillStyle = 'rgba(255,252,246,0.95)';
  ctx.beginPath();
  ctx.arc(788, 316, 22, 0, TAU); ctx.arc(830, 306, 30, 0, TAU); ctx.arc(876, 316, 22, 0, TAU); ctx.fill();
  ctx.restore();
  const gg = ctx.createRadialGradient(830, 296, 12, 830, 296, 130);
  gg.addColorStop(0, `rgba(206,244,255,${0.4 + Math.sin(t * 2) * 0.1})`);
  gg.addColorStop(1, 'rgba(180,224,255,0)');
  ctx.fillStyle = gg;
  ctx.fillRect(700, 170, 260, 260);
  ctx.save();
  ctx.translate(830, 316 + Math.sin(t * 1.4) * 3);
  ctx.scale(1.42, 1.42);
  const pg2 = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pg2.hero = { body: 'guanyin' }; pg2.blink = 0;
  drawHeroBody(ctx, pg2, t);
  ctx.restore();
  namePlate19(ctx, 830, 264 - 40, '观音菩萨', 'GUANYIN', 13);
  bubble19(ctx, 880, 224, getLang() === 'zh' ? ['小白龙，还不出么？'] : 'Little dragon — come out!', 850);
  // 净瓶 + 杨柳枝 + 甘露（滴向涧水）
  ctx.save();
  ctx.translate(732, 358);
  ctx.rotate(-0.22);
  ctx.scale(1.5, 1.5);
  ctx.fillStyle = '#EAF4F8'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-11, 0); ctx.quadraticCurveTo(-15, -22, -7, -30);
  ctx.lineTo(7, -30); ctx.quadraticCurveTo(15, -22, 11, 0);
  ctx.quadraticCurveTo(0, 7, -11, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#BFE2F0';
  ctx.beginPath(); ctx.ellipse(0, -24, 8, 3.4, 0, 0, TAU); ctx.fill();
  ctx.restore();
  // 柳枝 + 甘露水滴
  ctx.save();
  ctx.translate(736, 330);
  ctx.strokeStyle = '#6FBF6A'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(16, 26 + Math.sin(t * 3) * 4, 8, 56); ctx.stroke();
  for (let i = 1; i <= 4; i++) {
    const yy = i * 12;
    ctx.beginPath(); ctx.moveTo(8 - i, yy - 10); ctx.quadraticCurveTo(-6, yy - 4, -2, yy + 4); ctx.stroke();
  }
  ctx.restore();
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.75 + i * 0.2) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.9;
    ctx.fillStyle = '#CFF3FF';
    ctx.beginPath();
    ctx.arc(744 + i * 12 + Math.sin(ph * 5 + i) * 6, 388 + ph * 52, 4.6, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  namePlate19(ctx, 700, 396, '杨柳甘露', 'WILLOW DEW', 12);
}

function sceneDragonHorse(ctx, t, prog) {
  /* ---- 山涧晴光 ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2E5A7E');
  g.addColorStop(0.42, '#7AB2CC');
  g.addColorStop(0.72, '#E8D8A8');
  g.addColorStop(1, '#2A3A44');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 崖壁
  for (const [x0, dir] of [[0, 1], [W, -1]]) {
    ctx.fillStyle = '#2E3C44';
    ctx.beginPath();
    ctx.moveTo(x0, 0); ctx.lineTo(x0 + dir * 130, 0);
    ctx.quadraticCurveTo(x0 + dir * 96, 220, x0 + dir * 124, 420);
    ctx.lineTo(x0 + dir * 160, 470); ctx.lineTo(x0, 470); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  }
  // 涧水 + 岸地
  ctx.fillStyle = '#33424A';
  ctx.fillRect(0, 444, W, H - 444);
  ctx.fillStyle = 'rgba(120,200,236,0.55)';
  ctx.beginPath(); ctx.ellipse(300, 452, 240, 20, 0, 0, TAU); ctx.fill();

  /* ---- 观音（右，云端，净瓶杨柳） ---- */
  ctx.save();
  ctx.fillStyle = 'rgba(255,252,246,0.95)';
  ctx.beginPath();
  ctx.arc(756, 404, 24, 0, TAU); ctx.arc(800, 394, 32, 0, TAU); ctx.arc(848, 404, 24, 0, TAU); ctx.fill();
  ctx.restore();
  const gg = ctx.createRadialGradient(800, 380, 14, 800, 380, 150);
  gg.addColorStop(0, `rgba(255,248,206,${0.55 + Math.sin(t * 2) * 0.1})`);
  gg.addColorStop(1, 'rgba(255,232,150,0)');
  ctx.fillStyle = gg;
  ctx.fillRect(650, 230, 300, 300);
  ctx.save();
  ctx.translate(800, 404 + Math.sin(t * 1.3) * 3);
  ctx.scale(1.8, 1.8);
  const pg2 = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pg2.hero = { body: 'guanyin' }; pg2.blink = 0;
  drawHeroBody(ctx, pg2, t);
  ctx.restore();
  namePlate19(ctx, 800, 292, '观音菩萨', 'GUANYIN', 14);
  bubble19(ctx, 760, 236, getLang() === 'zh'
    ? ['既愿皈依，须变作白马，', '驮取经人往西天去。']
    : ['Be a white horse then —', 'carry the pilgrim west.'], 800);

  /* ---- 白龙（左中水边跪伏，幻影 → 变小） ---- */
  const morph = clamp01((t - 0.3) / 1.4);
  ctx.save();
  ctx.globalAlpha = Math.max(0, 1 - morph * 0.75);
  drawBaiLong(ctx, 320, 404, 0.86, t, false);
  ctx.restore();
  if (morph < 0.9) namePlate19(ctx, 320, 300, '小白龙', 'WHITE DRAGON', 13);

  /* ---- 观音杨柳一拂 → 「变！」 ---- */
  ctx.save();
  ctx.translate(742, 372);
  ctx.rotate(-0.6 + Math.sin(t * 3) * 0.05);
  ctx.strokeStyle = '#6FBF6A'; ctx.lineWidth = 3.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-16, 18, -10, 44); ctx.stroke();
  for (let i = 1; i <= 3; i++) {
    const yy = i * 12;
    ctx.beginPath(); ctx.moveTo(-4 - i, yy); ctx.quadraticCurveTo(6, yy + 4, 2, yy + 12); ctx.stroke();
  }
  ctx.restore();
  // 拂出的金粉弧（法术）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = `rgba(255,240,170,${0.55 + Math.sin(t * 4) * 0.2})`;
  ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(700, 404, 150, -0.5, 0.45); ctx.stroke();
  ctx.restore();
  // 「变！」字牌（闪光）
  ctx.save();
  ctx.translate(560, 316);
  ctx.rotate(-0.12);
  ctx.globalAlpha = 0.75 + Math.sin(t * 6) * 0.25;
  oRR(ctx, -34, -22, 68, 44, 6, 'rgba(255,248,220,0.95)', '#C8362E', 2.4);
  ctx.fillStyle = '#C8362E';
  ctx.font = `800 26px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '变！' : 'CHANGE!', 0, 2);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 白马（中，成形：鞍辔俱全）+ 落下的龙鳞幻光 ---- */
  for (let i = 0; i < 8; i++) {
    const ph = (t * 0.6 + i * 0.125) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.5;
    sparkle(ctx, 470 + i * 18 + Math.sin(t * 2 + i) * 10, 420 - ph * 140, 2.6 + (i % 2), '#FFF4C8');
    ctx.restore();
  }
  ctx.save();
  ctx.translate(524, 452);
  ctx.scale(1.85, 1.85);
  const ph2 = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, runPhase: t * 4, vx: 60 });
  ph2.hero = { body: 'dragon' }; ph2.blink = 0; ph2.face = 1;
  drawHeroBody(ctx, ph2, t);
  ctx.restore();
  namePlate19(ctx, 524, 340, '白马 · 鞍辔俱全', 'A SADDLED WHITE HORSE', 13);

  /* ---- 悟空（左，抱棒笑） ---- */
  ctx.save();
  ctx.translate(176, 448);
  ctx.scale(1.95, 1.95);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate19(ctx, 176, 330, '孙悟空', 'SUN WUKONG', 13);
  bubble19(ctx, 208, 268, getLang() === 'zh' ? ['往后有马骑了！'] : 'A horse at last!', 186);

  /* ---- 唐僧（左后，合掌称谢） ---- */
  ctx.save();
  ctx.translate(78, 448);
  ctx.scale(1.72, 1.72);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate19(ctx, 78, 322, '唐僧', 'TANG MONK', 13);

  /* ---- 落地金屑 ---- */
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.32 + i * 0.11) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.7;
    sparkle(ctx, 60 + ((i * 149) % (W - 120)) + Math.sin(t + i) * 12, 200 + ph * 220, 2.2 + (i % 3), '#FFF2C0');
    ctx.restore();
  }
}

function clamp01(v) { return Math.max(0, Math.min(1, v)); }

export const art = {
  ...MT,
  name: 'yingchou',
  staticTiles: true,
  drawBackground: drawRavineBg,
  drawEntities,
  scenes: {
    ...MT.scenes,
    dragonEats: sceneDragonEatsHorse,
    dragonHorse: sceneDragonHorse,
  },
};
