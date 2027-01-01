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
function sceneDragonEatsHorse(ctx, t, prog) {
  // 涧中（夜色青蓝）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0E2A3E');
  g.addColorStop(0.4, '#1C4A62');
  g.addColorStop(0.75, '#2E667E');
  g.addColorStop(1, '#0E2634');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 崖壁（左右）
  const cliff = (x0, dir) => {
    ctx.fillStyle = '#25323A';
    ctx.beginPath();
    ctx.moveTo(x0, 0);
    ctx.lineTo(x0 + dir * 210, 0);
    ctx.quadraticCurveTo(x0 + dir * 150, 200, x0 + dir * 190, 400);
    ctx.lineTo(x0 + dir * 250, H);
    ctx.lineTo(x0, H);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  };
  cliff(0, 1); cliff(W, -1);

  // 涧水（下半）
  const wg = ctx.createLinearGradient(0, 380, 0, H);
  wg.addColorStop(0, 'rgba(120,200,236,0.85)');
  wg.addColorStop(1, 'rgba(16,66,98,0.95)');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 392, W, H - 392);
  // 浪纹
  for (let i = 0; i < 7; i++) {
    const ph = (t * 0.5 + i * 0.14) % 1;
    ctx.strokeStyle = `rgba(230,250,255,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(512, 396, 60 + ph * 420, 8 + ph * 46, 0, Math.PI, 0);
    ctx.stroke();
  }

  // 白龙自水中跃出（吞马瞬间）
  const lk = clamp01((t - 0.2) / 1.2);
  ctx.save();
  ctx.translate(600, 400 - lk * 90);
  ctx.scale(1.5, 1.5);
  ctx.strokeStyle = INK; ctx.lineWidth = 30; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-20, 40);
  ctx.bezierCurveTo(-90, 0, 30, -50, -30, -110);
  ctx.stroke();
  ctx.strokeStyle = '#F2FAFF'; ctx.lineWidth = 24;
  ctx.beginPath();
  ctx.moveTo(-20, 40);
  ctx.bezierCurveTo(-90, 0, 30, -50, -30, -110);
  ctx.stroke();
  // 龙头
  ctx.save();
  ctx.translate(-30, -116);
  ctx.rotate(-0.2);
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-26, 10); ctx.quadraticCurveTo(-22, -18, 2, -22);
  ctx.quadraticCurveTo(28, -20, 40, -4);
  ctx.quadraticCurveTo(32, 12, 12, 14);
  ctx.quadraticCurveTo(-8, 16, -26, 10);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 张开的口
  ctx.fillStyle = '#2E2A3A';
  ctx.beginPath();
  ctx.moveTo(10, 4); ctx.quadraticCurveTo(30, 2, 40, -4);
  ctx.quadraticCurveTo(26, 16, 8, 12); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#FFFDF2';
  for (const tx of [16, 22, 28]) {
    ctx.beginPath(); ctx.moveTo(tx, 5); ctx.lineTo(tx + 3, 12); ctx.lineTo(tx + 6, 4); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#4E8ECF';
  ctx.beginPath(); ctx.arc(8, -10, 4.6, 0, TAU); ctx.fill();
  // 角 + 须
  for (const [bx, sc] of [[-8, 1], [8, 0.86]]) {
    ctx.save(); ctx.translate(bx, -20); ctx.scale(sc, sc);
    ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-8, -16, 6, -30); ctx.stroke();
    ctx.strokeStyle = '#9AD0F2'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-8, -16, 6, -30); ctx.stroke();
    ctx.restore();
  }
  for (const sd of [-1, 1]) {
    ctx.strokeStyle = '#E8F6FF'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(30, -2 + sd * 4);
    ctx.quadraticCurveTo(56, -10 + sd * 16 + Math.sin(t * 4 + sd) * 6, 78, 4 + sd * 22);
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();

  // 白马（右岸，被惊，半身入水）
  ctx.save();
  ctx.translate(250, 452);
  ctx.scale(2.0, 2.0);
  const pr = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, runPhase: t * 9, vx: 120 });
  pr.hero = { body: 'dragon' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pr, t);
  ctx.restore();

  // 唐僧（左崖，惊慌伸手）
  ctx.save();
  ctx.translate(150, 404);
  ctx.scale(2.3, 2.3);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 水花
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.9 + i * 0.05) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.85;
    ctx.fillStyle = '#DCF6FF';
    ctx.beginPath();
    ctx.arc(600 + Math.sin(i * 2.1) * 90, 400 - ph * 180, 3 + (i % 3), 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  // 雨丝
  for (let i = 0; i < 40; i++) {
    const x = (i * 79 + t * 300) % (W + 40) - 20;
    const y = (i * 137 + t * 520) % (H + 40) - 20;
    ctx.strokeStyle = 'rgba(200,236,255,0.32)';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 18); ctx.stroke();
  }
}

/* ---------------- 结局幕：观音点化 · 化马驮师 ---------------- */
function sceneDragonHorse(ctx, t, prog) {
  // 山涧晴光（点化瞬间）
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
    ctx.moveTo(x0, 0); ctx.lineTo(x0 + dir * 170, 0);
    ctx.quadraticCurveTo(x0 + dir * 120, 220, x0 + dir * 160, 420);
    ctx.lineTo(x0 + dir * 210, H); ctx.lineTo(x0, H); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  }
  // 地面 + 涧水
  ctx.fillStyle = '#33424A';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = 'rgba(120,200,236,0.6)';
  ctx.beginPath(); ctx.ellipse(512, 486, 420, 26, 0, 0, TAU); ctx.fill();

  ctx.save();
  ctx.translate(0, -96);

  // 佛光（观音）
  const hg = ctx.createRadialGradient(770, 210, 12, 770, 210, 240);
  hg.addColorStop(0, `rgba(255,248,206,${0.65 + Math.sin(t * 2) * 0.12})`);
  hg.addColorStop(0.5, 'rgba(255,232,150,0.3)');
  hg.addColorStop(1, 'rgba(255,220,130,0)');
  ctx.fillStyle = hg;
  ctx.fillRect(530, -30, 480, 480);

  // 观音（白衣 + 净瓶杨柳 + 莲台 + 圆光）—— 自绘简化观音
  ctx.save();
  ctx.translate(770, 400);
  ctx.scale(2.3, 2.3);
  const bob = Math.sin(t * 1.2) * 1.2;
  ctx.translate(0, bob);
  // 莲台
  ctx.fillStyle = '#F6C0CE';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 14, 2);
    ctx.quadraticCurveTo(i * 14 - 4, -14, i * 14 + 7 * Math.sign(i || 1), -16);
    ctx.quadraticCurveTo(i * 14 + 11, -7, i * 14, 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(150,80,110,0.55)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#E89AAE';
  ctx.beginPath(); ctx.ellipse(0, -14, 42, 10, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  // 白衣
  const rg = ctx.createLinearGradient(-30, -84, 30, -14);
  rg.addColorStop(0, '#FFFFFF'); rg.addColorStop(0.6, '#EAF2FA'); rg.addColorStop(1, '#C8D8EA');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-30, -14); ctx.quadraticCurveTo(-26, -58, -12, -78);
  ctx.lineTo(12, -78); ctx.quadraticCurveTo(26, -58, 30, -14);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 披巾（淡蓝）
  ctx.strokeStyle = '#9CC8E8'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-16, -70); ctx.quadraticCurveTo(0, -50, 16, -70); ctx.stroke();
  ctx.strokeStyle = '#CFE9FA'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-16, -70); ctx.quadraticCurveTo(0, -50, 16, -70); ctx.stroke();
  // 净瓶（左手）+ 杨柳枝
  ctx.save();
  ctx.translate(-22, -46);
  ctx.fillStyle = '#BFDCF2';
  ctx.beginPath();
  ctx.moveTo(-6, 6); ctx.quadraticCurveTo(-9, -6, -3, -12);
  ctx.lineTo(3, -12); ctx.quadraticCurveTo(9, -6, 6, 6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.ellipse(-2, -1, 2.2, 4, 0.3, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#6FBF7A'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(0, -12); ctx.quadraticCurveTo(8, -26, 2, -34); ctx.stroke();
  for (const [dy, sd] of [[-18, 1], [-26, -1], [-32, 1]]) {
    ctx.beginPath(); ctx.moveTo(3, dy); ctx.quadraticCurveTo(3 + sd * 8, dy - 2, 3 + sd * 9, dy - 8); ctx.stroke();
  }
  ctx.restore();
  // 头（白纱 + 发髻 + 慈目 + 眉心朱点）
  ctx.save();
  ctx.translate(0, -96);
  sph(ctx, 0, 0, 18, 19, '#FFEEE2', '#F8D9C8', '#DFB8A2', INK, 1.6);
  // 白纱盖头
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-19, -2); ctx.quadraticCurveTo(-18, -22, 0, -24);
  ctx.quadraticCurveTo(18, -22, 19, -2);
  ctx.quadraticCurveTo(8, -14, 0, -10);
  ctx.quadraticCurveTo(-8, -14, -19, -2);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(160,180,210,0.7)'; ctx.lineWidth = 1.1; ctx.stroke();
  // 发髻
  ctx.fillStyle = '#2A2A3A';
  ctx.beginPath(); ctx.arc(0, -26, 7, 0, TAU); ctx.fill();
  // 眼 + 眉 + 嘴 + 朱点
  ctx.strokeStyle = '#3A2A30'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(-7, 1, 4, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(7, 1, 4, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
  ctx.strokeStyle = '#2A2A44'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-11, -5); ctx.quadraticCurveTo(-7, -8, -3, -5.6);
  ctx.moveTo(11, -5); ctx.quadraticCurveTo(7, -8, 3, -5.6); ctx.stroke();
  ctx.strokeStyle = '#B3604A'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(0, 8, 4.4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.arc(0, -3, 2, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.restore();

  // 白龙 → 白马（半程：龙形淡出、马形显现）
  const morph = clamp01((t - 0.5) / 1.8);
  if (morph < 0.8) {
    ctx.save();
    ctx.translate(430, 456);
    ctx.globalAlpha = Math.max(0, 1 - morph * 1.3);
    ctx.scale(2.6, 2.6);
    const pd = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
    pd.hero = { body: 'dragon' };
    drawHeroBody(ctx, pd, t);
    ctx.restore();
  }
  if (morph > 0.15) {
    // 白马（鞍辔俱全），身上金色点化光
    ctx.save();
    ctx.translate(430, 456);
    ctx.globalAlpha = clamp01((morph - 0.15) * 1.6);
    ctx.scale(2.8, 2.8);
    const ph2 = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
    ph2.hero = { body: 'dragon' };
    drawHeroBody(ctx, ph2, t);
    // 鞍
    oRR(ctx, -8, -30, 18, 9, 3, '#C8362E', INK, 1.1);
    oRR(ctx, -8, -30, 18, 3.4, 1.6, '#F2CE6E', INK, 0.8);
    ctx.restore();
    // 唐僧骑上马背（化马成功后）
    if (morph > 0.85) {
      ctx.save();
      ctx.translate(432, 384);       // 坐在马背上（马背 y≈456-28*2.8）
      ctx.scale(1.8, 1.8);
      const pr2 = pose({ animT: t, onGround: true, attackT: 0.068, forceAng: null });   // 杖前指（不挡脸）
      pr2.attackDur = 0.34;
      pr2.hero = { body: 'tangseng' };
      drawHeroBody(ctx, pr2, t);
      ctx.restore();
    }
    // 点化光柱
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = (1 - morph) * 0.85;
    const pg = ctx.createLinearGradient(0, 460, 0, 180);
    pg.addColorStop(0, 'rgba(255,246,190,0.85)');
    pg.addColorStop(1, 'rgba(255,232,150,0)');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.moveTo(390, 460); ctx.lineTo(430, 180); ctx.lineTo(470, 180); ctx.lineTo(510, 460);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // 悟空（左，拄棒看）
  ctx.save();
  ctx.translate(180, 456);
  ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 唐僧（中左，未化马时立着；化马后已骑上去）
  if (morph < 0.85) {
    ctx.save();
    ctx.translate(300, 456);
    ctx.scale(2.4, 2.4);
    ctx.globalAlpha = 1 - morph;
    const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
    pt.hero = { body: 'tangseng' };
    drawHeroBody(ctx, pt, t);
    ctx.restore();
  }

  ctx.restore();   // 上移结束

  // 光屑
  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.36 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, 30 + ((i * 149) % (W - 60)) + Math.sin(t + i) * 12, 16 + ph * 330, 2.4 + (i % 3), i % 2 ? '#FFF2C8' : '#E8F6FF');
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
