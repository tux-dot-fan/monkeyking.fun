// ============================================================
//  levels/l15/art.js —— 5-4 · 八卦炉（theme: furnace，基于 heaven 派生）
//  终点换八卦炉（goalKind: cauldron）/ 两幕：斩妖台 · 踢翻丹炉
// ============================================================
import { art as HV } from '../l10/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawLaoziArt, drawTaibaiArt } from '../../art/people.js';
import { getLang } from '../../i18n.js';

/* 画一只八卦炉（可复用的局部绘制：cx=中心 x，by=炉底 y，s=缩放） */
function drawCauldron(ctx, cx, by, s, t, lidOpen) {
  ctx.save();
  ctx.translate(cx, by);
  ctx.scale(s, s);
  // 炉座（三条兽足）
  ctx.fillStyle = '#4A3A2A';
  for (const dx of [-46, 0, 46]) {
    ctx.beginPath();
    ctx.moveTo(dx - 12, 0); ctx.lineTo(dx - 7, -34); ctx.lineTo(dx + 7, -34); ctx.lineTo(dx + 12, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  }
  // 炉身
  const bg = ctx.createLinearGradient(-90, -160, 90, -30);
  bg.addColorStop(0, '#8A6A3A'); bg.addColorStop(0.5, '#D0A050'); bg.addColorStop(1, '#6A4A26');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-84, -32);
  ctx.quadraticCurveTo(-104, -112, -66, -152);
  ctx.lineTo(66, -152);
  ctx.quadraticCurveTo(104, -112, 84, -32);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 炉耳
  for (const sd of [-1, 1]) {
    ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(sd * 90, -112, 17, sd > 0 ? -1.2 : 1.9, sd > 0 ? 1.2 : 4.4); ctx.stroke();
  }
  // 八卦纹带
  ctx.fillStyle = 'rgba(30,20,14,0.55)';
  ctx.fillRect(-88, -100, 176, 44);
  ctx.strokeStyle = '#F2D480'; ctx.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    const bx = Math.cos(a) * 74, byy = -78 + Math.sin(a) * 12;
    ctx.save();
    ctx.translate(bx, byy);
    ctx.rotate(a);
    if (i % 2 === 0) { ctx.beginPath(); ctx.moveTo(-11, 0); ctx.lineTo(11, 0); ctx.stroke(); }
    else { ctx.beginPath(); ctx.moveTo(-11, 0); ctx.lineTo(-2, 0); ctx.moveTo(2, 0); ctx.lineTo(11, 0); ctx.stroke(); }
    ctx.restore();
  }
  // 三处炉窗（透火）
  for (let i = 0; i < 3; i++) {
    const wx = -44 + i * 44;
    const fl = 0.62 + Math.sin(t * 6 + i) * 0.28;
    const fg = ctx.createRadialGradient(wx, -60, 2, wx, -60, 26);
    fg.addColorStop(0, `rgba(255,240,160,${0.95 * fl})`);
    fg.addColorStop(0.5, `rgba(255,140,50,${0.7 * fl})`);
    fg.addColorStop(1, 'rgba(255,90,20,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(wx - 30, -90, 60, 60);
    ctx.strokeStyle = 'rgba(24,16,12,0.9)'; ctx.lineWidth = 2;
    ctx.strokeRect(wx - 11, -76, 22, 28);
  }
  // 炉盖（开/合）
  const lidY = lidOpen ? -210 : -152;
  const lidR = lidOpen ? 0.1 : 0;
  ctx.save();
  ctx.translate(lidOpen ? 70 : 0, lidY + 152);
  ctx.rotate(lidR);
  ctx.translate(0, lidY - (lidY + 152) + 152);
  ctx.fillStyle = '#C09840';
  ctx.beginPath();
  ctx.moveTo(-76, -152 + 152 - 4); // 占位（下面重画）
  ctx.closePath();
  // 简化：直接画盖在 y=0（局部 translate 已对齐）
  ctx.fillStyle = '#C09440';
  ctx.beginPath();
  ctx.moveTo(-78, 0); ctx.quadraticCurveTo(0, -40, 78, 0);
  ctx.lineTo(60, 14); ctx.lineTo(-60, 14); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#F2D480';
  ctx.beginPath(); ctx.arc(0, -22, 10, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.restore();
  // 炉顶火焰（开盖时更旺）
  for (let i = -1; i <= 1; i++) {
    const fl2 = 0.65 + Math.sin(t * 8 + i * 1.3) * 0.3;
    const fx0 = i * 20, fh = (lidOpen ? 46 : 30) + (i === 0 ? 14 : 0);
    const fg = ctx.createLinearGradient(fx0, -152 - fh, fx0, -152);
    fg.addColorStop(0, 'rgba(255,230,140,0)');
    fg.addColorStop(0.5, `rgba(255,190,70,${0.85 * fl2})`);
    fg.addColorStop(1, `rgba(255,140,50,${0.95 * fl2})`);
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(fx0 - 12, -152);
    ctx.quadraticCurveTo(fx0 - 5, -152 - fh * 0.6, fx0 + Math.sin(t * 7 + i) * 5, -152 - fh);
    ctx.quadraticCurveTo(fx0 + 8, -152 - fh * 0.5, fx0 + 12, -152);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 终点：八卦炉（goalKind: cauldron） ---------------- */
function drawCauldronGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 300 || x + w < -300) return;
  const cx = x + w / 2, by = y + h;

  // 兜率宫檐（背景）
  ctx.save();
  ctx.fillStyle = '#E8DFC8';
  ctx.fillRect(cx - 150, by - 320, 300, 120);
  ctx.fillStyle = '#C8A050';
  ctx.beginPath();
  ctx.moveTo(cx - 176, by - 316); ctx.quadraticCurveTo(cx, by - 384, cx + 176, by - 316);
  ctx.lineTo(cx + 156, by - 300); ctx.lineTo(cx - 156, by - 300); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6A2A'; ctx.lineWidth = 2; ctx.stroke();
  oRR(ctx, cx - 62, by - 296, 124, 34, 5, '#1E2A4A', '#E8C45A', 2.4);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `700 20px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('兜 率 宫', cx, by - 279);
  ctx.restore();

  // 八卦炉本体
  drawCauldron(ctx, cx, by, 1.15, t, false);

  // 火光映天
  const gl = ctx.createRadialGradient(cx, by - 110, 10, cx, by - 110, 240);
  gl.addColorStop(0, `rgba(255,190,90,${0.4 + Math.sin(t * 4) * 0.1})`);
  gl.addColorStop(1, 'rgba(255,140,50,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 260, by - 380, 520, 420);

  // 火星
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.6 + i * 0.0625) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.9;
    sparkle(ctx, cx - 90 + (i * 37) % 180, by - 60 - ph * 260, 2.4 + (i % 3), i % 2 ? '#FFE0A0' : '#FFF0C8');
    ctx.restore();
  }
}

function drawEntities(ctx, world, t) {
  if (!(world.level && world.level.goalKind === 'cauldron')) { HV.drawEntities(ctx, world, t); return; }
  // 借用 heaven 主题的实体绘制（天马/雷丸/玉树/金灯柱…），仅把 goal 换成八卦炉
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  HV.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 300 || e.x > cam + W + 300) continue;
    drawCauldronGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：斩妖台 · 刀劈雷打不伤 ---------------- */
function sceneExecution(ctx, t, prog) {
  // 天庭刑台：暗紫云 + 石台
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A2440');
  g.addColorStop(0.45, '#4A3A5A');
  g.addColorStop(0.8, '#8A5A52');
  g.addColorStop(1, '#2A1C22');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 斩妖台石台
  ctx.fillStyle = '#4A4458';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#5E5870';
  ctx.fillRect(0, 424, W, 8);
  // 台栏
  ctx.strokeStyle = '#8A84A0'; ctx.lineWidth = 5;
  for (let i = 0; i < 12; i++) {
    const px = 40 + i * 88;
    ctx.beginPath(); ctx.moveTo(px, 424); ctx.lineTo(px, 386); ctx.stroke();
    ctx.fillStyle = '#B8B0C8';
    ctx.beginPath(); ctx.arc(px, 380, 6, 0, TAU); ctx.fill();
  }

  // 斩妖桩（木桩 + 锁链）
  ctx.fillStyle = '#5A4636';
  ctx.fillRect(496, 236, 32, 190);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(496, 236, 32, 190);
  ctx.fillStyle = '#6A5442';
  ctx.fillRect(484, 236, 56, 14);
  ctx.strokeRect(484, 236, 56, 14);

  // 悟空（中，被捆在桩上，站直不服）
  ctx.save();
  ctx.translate(512, 420);
  ctx.scale(3.1, 3.1);
  ctx.translate(0, Math.sin(t * 1.6) * 1.0);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, form: { armor: true, staff: true, cloud: true } }), t);
  ctx.restore();
  // 缚妖索（朱红粗绳，从桩上绕身三圈，左右两端拴在柱子上）
  for (const yy of [322, 356, 392]) {
    ctx.strokeStyle = '#8E1F1C'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(496, yy + 6); ctx.quadraticCurveTo(512, yy + 22, 530, yy + 14); ctx.stroke();
    ctx.strokeStyle = '#D6342C'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(496, yy + 6); ctx.quadraticCurveTo(512, yy + 22, 530, yy + 14); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,220,150,0.75)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(498, yy + 2); ctx.quadraticCurveTo(512, yy + 16, 529, yy + 10); ctx.stroke();
  }
  // 绳子两头的绳结（拴在木桩上）
  for (const yy of [322, 356, 392]) {
    ctx.fillStyle = '#D6342C';
    ctx.beginPath(); ctx.arc(497, yy + 5, 8.4, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = '#FFE9A8';
    ctx.beginPath(); ctx.arc(497, yy + 5, 2.6, 0, TAU); ctx.fill();
  }
  // 金光护体（刀雷不入）
  const gl = ctx.createRadialGradient(512, 380, 10, 512, 380, 150);
  gl.addColorStop(0, `rgba(255,236,170,${0.38 + Math.sin(t * 4) * 0.1})`);
  gl.addColorStop(1, 'rgba(255,220,120,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(362, 230, 300, 300);

  // 飞来的刀枪（左侧，撞在金光上弹开）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.9 + i * 0.33) % 1;
    const ax = 250 + ph * 210, ay = 300 + i * 34 - Math.sin(ph * Math.PI) * 30;
    ctx.save();
    ctx.translate(ax, ay);
    ctx.rotate(0.6 - i * 0.5 + Math.sin(ph * Math.PI) * 0.5);
    oRR(ctx, -3, -34, 6, 68, 2.4, '#C8CEDC', INK, 1.4);
    ctx.fillStyle = '#E4ECF6';
    ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(-7, -48); ctx.lineTo(7, -48); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.restore();
  }
  // 天雷（右侧落下，炸在金光上）
  for (let i = 0; i < 2; i++) {
    const ph = (t * 1.4 + i * 0.5) % 1;
    const lx = 640 + i * 80, ly = 150 + ph * 190;
    ctx.strokeStyle = `rgba(190,236,255,${0.95 - ph * 0.5})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(lx + 20, ly - 90);
    ctx.lineTo(lx - 4, ly - 40); ctx.lineTo(lx + 14, ly - 30); ctx.lineTo(lx - 8, ly + 16);
    ctx.lineTo(lx + 10, ly + 26); ctx.lineTo(lx + 4, ly + 64);
    ctx.stroke();
    const fg = ctx.createRadialGradient(lx + 4, ly + 70, 2, lx + 4, ly + 70, 60);
    fg.addColorStop(0, `rgba(200,240,255,${0.6 * (1 - ph)})`);
    fg.addColorStop(1, 'rgba(140,200,255,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(lx - 60, ly + 10, 128, 128);
  }

  // 护体金光罩（明确的圆形光罩：刀枪、天雷都撞在罩面上弹开）
  const DOME = { x: 512, y: 378, r: 132 };
  const dg = ctx.createRadialGradient(DOME.x, DOME.y, DOME.r * 0.6, DOME.x, DOME.y, DOME.r);
  dg.addColorStop(0, 'rgba(255,240,180,0)');
  dg.addColorStop(0.8, `rgba(255,236,160,${0.18 + Math.sin(t * 4) * 0.06})`);
  dg.addColorStop(1, `rgba(255,246,200,${0.3 + Math.sin(t * 4) * 0.1})`);
  ctx.fillStyle = dg;
  ctx.beginPath(); ctx.arc(DOME.x, DOME.y, DOME.r, 0, TAU); ctx.fill();
  ctx.strokeStyle = `rgba(255,248,214,${0.8 + Math.sin(t * 5) * 0.18})`;
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(DOME.x, DOME.y, DOME.r, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,220,140,0.5)';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(DOME.x, DOME.y, DOME.r - 9, 0, TAU); ctx.stroke();

  // 护体金光上的撞击火花（刀枪 / 天雷都撞在这儿弹开）
  const IMPACTS = [[396, 340, 0.0], [404, 398, 0.4], [628, 336, 0.7], [622, 396, 0.2]];
  for (const [ix, iy, ph0] of IMPACTS) {
    const ph = (t * 2.2 + ph0) % 1;
    const k = Math.sin(ph * Math.PI);
    ctx.save();
    ctx.globalAlpha = k;
    ctx.strokeStyle = '#FFF3C0';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU + ph * 2;
      const r0 = 6 + ph * 8, r1 = 20 + ph * 22;
      ctx.beginPath();
      ctx.moveTo(ix + Math.cos(a) * r0, iy + Math.sin(a) * r0);
      ctx.lineTo(ix + Math.cos(a) * r1, iy + Math.sin(a) * r1);
      ctx.stroke();
    }
    const sg2 = ctx.createRadialGradient(ix, iy, 2, ix, iy, 30);
    sg2.addColorStop(0, 'rgba(255,246,200,0.9)');
    sg2.addColorStop(1, 'rgba(255,220,120,0)');
    ctx.fillStyle = sg2;
    ctx.fillRect(ix - 30, iy - 30, 60, 60);
    ctx.restore();
  }

  /* ---- 台下四刑天兵：刀砍 / 斧剁 / 枪刺 / 剑剖（兵器都被崩断，碎片飞散） ---- */
  const GUARDS = [{ wp: 'dao', x: 322, f: 1 }, { wp: 'fu', x: 388, f: 1 }, { wp: 'qiang', x: 640, f: -1 }, { wp: 'jian', x: 706, f: -1 }];
  for (let i = 0; i < 4; i++) {
    const gd = GUARDS[i];
    ctx.save();
    ctx.translate(gd.x, 420);
    ctx.scale(1.62, 1.62);
    // 腿
    ctx.strokeStyle = '#3A3040'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    const st = Math.sin(t * 2.4 + i * 0.7) * 1.6;
    ctx.beginPath(); ctx.moveTo(-4, -20); ctx.lineTo(-6 - st, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(4, -20); ctx.lineTo(6 + st, 0); ctx.stroke();
    // 甲（红）
    ctx.fillStyle = '#A8342C';
    ctx.beginPath();
    ctx.moveTo(-11, -18); ctx.quadraticCurveTo(-13, -38, -7, -46); ctx.lineTo(7, -46);
    ctx.quadraticCurveTo(13, -38, 11, -18); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(20,14,20,0.9)'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = '#E0C070'; ctx.fillRect(-11, -28, 22, 4);
    // 头 + 盔
    ctx.fillStyle = '#E4C49A';
    ctx.beginPath(); ctx.arc(0, -52, 8, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(40,26,16,0.9)'; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.fillStyle = '#C6D0DE';
    ctx.beginPath(); ctx.arc(0, -56, 8.4, Math.PI, TAU); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#C8402A';
    ctx.beginPath(); ctx.moveTo(0, -64); ctx.lineTo(-3, -74); ctx.lineTo(3, -74); ctx.closePath(); ctx.fill();
    // 兵器（朝悟空方向砍；刃已断，只剩半截 + 断口）
    ctx.save();
    const swing = 0.5 + Math.sin(t * 7 + i) * 0.16;
    ctx.translate(gd.f * 12, -36);
    ctx.rotate(-gd.f * swing);
    ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    const L = gd.wp === 'qiang' ? 44 : 34;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -L); ctx.stroke();
    // 断刃
    ctx.fillStyle = '#DCE4EE';
    if (gd.wp === 'dao' || gd.wp === 'fu') {
      ctx.beginPath(); ctx.moveTo(0, -L); ctx.lineTo(9, -L - 2); ctx.lineTo(9, -L + 6); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(60,66,80,0.9)'; ctx.lineWidth = 1.2; ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(0, -L); ctx.lineTo(-2.6, -L + 5); ctx.lineTo(2.6, -L + 5); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    ctx.restore();
    // 崩断的碎片（飞散）
    for (let k = 0; k < 3; k++) {
      const ph = (t * 0.9 + k * 0.33 + i * 0.2) % 1;
      const bx2 = gd.x + gd.f * (-40 - ph * 60), by2 = 330 - ph * 42 + Math.sin(ph * 6) * 12;
      ctx.save();
      ctx.translate(bx2, by2);
      ctx.rotate(ph * 5 + i);
      ctx.globalAlpha = 1 - ph;
      oRR(ctx, -4, -1.6, 8, 3.2, 1.2, '#DCE4EE', 'rgba(60,66,80,0.8)', 1);
      ctx.restore();
    }
  }

  /* ---- 火刑：台前火舌（烧不着） ---- */
  for (let i = 0; i < 7; i++) {
    const fx2 = 336 + i * 56;
    const hgt = 26 + Math.sin(t * 5 + i * 1.3) * 8;
    const fg2 = ctx.createLinearGradient(0, 424, 0, 424 - hgt);
    fg2.addColorStop(0, 'rgba(255,120,40,0.85)');
    fg2.addColorStop(0.6, 'rgba(255,196,80,0.75)');
    fg2.addColorStop(1, 'rgba(255,236,150,0)');
    ctx.fillStyle = fg2;
    ctx.beginPath();
    ctx.moveTo(fx2 - 14, 424);
    ctx.quadraticCurveTo(fx2 - 6 + Math.sin(t * 6 + i) * 5, 424 - hgt * 0.6, fx2 + Math.sin(t * 4 + i * 2) * 6, 424 - hgt);
    ctx.quadraticCurveTo(fx2 + 8 + Math.sin(t * 5 + i) * 5, 424 - hgt * 0.6, fx2 + 14, 424);
    ctx.closePath(); ctx.fill();
  }

  /* ---- 雷公（右上云端，锤凿放电） ---- */
  ctx.save();
  ctx.translate(770, 118);
  // 云
  ctx.fillStyle = 'rgba(255,252,246,0.94)';
  ctx.beginPath();
  ctx.arc(-34, 26, 18, 0, TAU); ctx.arc(0, 18, 24, 0, TAU); ctx.arc(36, 26, 18, 0, TAU); ctx.fill();
  ctx.scale(1.3, 1.3);
  // 身（青蓝短甲 + 双翼）
  ctx.fillStyle = '#3A5E8E';
  ctx.beginPath();
  ctx.moveTo(-9, -8); ctx.quadraticCurveTo(-11, -26, -6, -32); ctx.lineTo(6, -32);
  ctx.quadraticCurveTo(11, -26, 9, -8); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(16,20,30,0.9)'; ctx.lineWidth = 1.3; ctx.stroke();
  // 翅膀
  ctx.fillStyle = 'rgba(120,180,220,0.7)';
  ctx.beginPath(); ctx.ellipse(-14, -22, 10, 6, -0.5, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(14, -22, 10, 6, 0.5, 0, TAU); ctx.fill();
  // 头（鹰喙）
  ctx.fillStyle = '#E8C49A';
  ctx.beginPath(); ctx.arc(0, -38, 7.4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#E8A64A';
  ctx.beginPath(); ctx.moveTo(5, -39); ctx.lineTo(13, -36); ctx.lineTo(5, -34); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#20160E';
  ctx.beginPath(); ctx.arc(1, -39, 1.3, 0, TAU); ctx.fill();
  // 锤 + 凿
  const beat = Math.sin(t * 9) * 0.3;
  ctx.save();
  ctx.translate(8, -26); ctx.rotate(-0.5 + beat);
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -18); ctx.stroke();
  ctx.fillStyle = '#C8D2E0';
  ctx.beginPath(); ctx.ellipse(0, -20, 7, 5, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(40,44,56,0.9)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
  ctx.restore();
  // 「雷公」小牌
  ctx.save();
  ctx.translate(770, 170);
  oRR(ctx, -30, -12, 60, 24, 5, 'rgba(24,22,44,0.82)', '#E8C45A', 1.4);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '雷公' : 'THUNDER', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 「毫发无伤」牌 ---- */
  ctx.save();
  ctx.translate(512, 214);
  oRR(ctx, -62, -16, 124, 32, 6, 'rgba(24,22,44,0.84)', '#E8C45A', 1.8);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 17px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '毫发无伤' : 'NO SCRATCH', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  // 台边围观：太白金星（左）+ 太上老君（右）
  ctx.save();
  ctx.translate(150, 424); ctx.scale(2.1, 2.1);
  drawTaibaiArt(ctx, 0, 0, t, 0.4);
  ctx.restore();
  ctx.save();
  ctx.translate(880, 424); ctx.scale(2.3, 2.3);
  drawLaoziArt(ctx, 0, 0, t, 1.2);
  ctx.restore();
  // 老君名牌 + 气泡「不若交与老道，放入八卦炉中煅炼」
  ctx.save();
  ctx.translate(880, 396);
  oRR(ctx, -46, -14, 92, 26, 5, 'rgba(24,22,44,0.84)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '太上老君' : 'LAOZI', 0, 0);
  ctx.restore();
  ctx.save();
  ctx.translate(806, 250);
  ctx.beginPath(); ctx.ellipse(0, 0, 132, 40, 0, 0, TAU);
  ctx.fillStyle = 'rgba(255,250,236,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(120,70,30,0.7)'; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(96, 26); ctx.lineTo(132, 62); ctx.lineTo(76, 34); ctx.closePath();
  ctx.fillStyle = 'rgba(255,250,236,0.94)'; ctx.fill();
  ctx.fillStyle = '#7A3A12';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 15.5px ${FONT}`;
  if (getLang() === 'zh') {
    ctx.fillText('不若交与老道，', 0, -12);
    ctx.fillText('放入八卦炉中煅炼！', 0, 12);
  } else {
    ctx.fillText('Leave him to me —', 0, -12);
    ctx.fillText('into my Eight-Trigram Furnace!', 0, 12);
  }
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  // 太白名牌
  ctx.save();
  ctx.translate(150, 396);
  oRR(ctx, -46, -14, 92, 26, 5, 'rgba(24,22,44,0.84)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '太白金星' : 'TAIBAI', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  // 阴云
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.08 + i * 0.33) % 1;
    const px = ph * (W + 300) - 150;
    const fg = ctx.createRadialGradient(px, 180, 10, px, 180, 190);
    fg.addColorStop(0, 'rgba(120,110,160,0.3)');
    fg.addColorStop(1, 'rgba(120,110,160,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(px - 200, 0, 400, 400);
  }
}

/* ---------------- 结局幕：踢翻丹炉 · 火眼金睛 ---------------- */
function sceneBreakout(ctx, t, prog) {
  // 兜率宫丹房（爆燃火光）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1616');
  g.addColorStop(0.45, '#5A2A1A');
  g.addColorStop(0.8, '#C86A2A');
  g.addColorStop(1, '#2A1410');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 爆燃放射光
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const bx = 512, by = 350;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU + t * 0.2;
    const rg = ctx.createLinearGradient(bx, by, bx + Math.cos(a) * 420, by + Math.sin(a) * 420);
    rg.addColorStop(0, `rgba(255,220,140,${0.3 + Math.sin(t * 5 + i) * 0.1})`);
    rg.addColorStop(1, 'rgba(255,140,60,0)');
    ctx.strokeStyle = rg;
    ctx.lineWidth = 26;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(a) * 420, by + Math.sin(a) * 420); ctx.stroke();
  }
  ctx.restore();

  ctx.save();
  ctx.translate(0, -80);

  // 殿柱
  for (const cx0 of [70, 954]) {
    ctx.fillStyle = '#3A2228';
    ctx.fillRect(cx0 - 22, 0, 44, 470);
    ctx.fillStyle = '#6A4A2A';
    ctx.fillRect(cx0 - 28, 30, 56, 12);
  }
  // 匾
  oRR(ctx, W / 2 - 110, 22, 220, 46, 6, '#1E1626', '#E8C45A', 2.6);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 26px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('兜 率 宫', W / 2, 46);

  // 地面
  ctx.fillStyle = '#241418';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#3A2428';
  ctx.fillRect(0, 424, W, 6);

  // 被踢翻的八卦炉（右，倾倒，炉盖飞开，火焰四射）
  ctx.save();
  ctx.translate(760, 424);
  ctx.rotate(0.92);
  drawCauldron(ctx, 0, 0, 1.25, t, true);
  ctx.restore();
  // 飞出的炉盖（左上）
  ctx.save();
  ctx.translate(360, 300);
  ctx.rotate(-0.6 + Math.sin(t * 2) * 0.05);
  ctx.fillStyle = '#C09440';
  ctx.beginPath();
  ctx.moveTo(-70, 0); ctx.quadraticCurveTo(0, -34, 70, 0);
  ctx.lineTo(54, 12); ctx.lineTo(-54, 12); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#F2D480';
  ctx.beginPath(); ctx.arc(0, -18, 9, 0, TAU); ctx.fill();
  ctx.restore();
  // 散落金丹（地上）
  for (const [dx, dy] of [[540, 418], [574, 412], [606, 422], [430, 420], [396, 414], [660, 420]]) {
    ctx.fillStyle = '#FFD85A';
    ctx.beginPath(); ctx.arc(dx, dy, 5.4, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#B8872A'; ctx.lineWidth = 1.2; ctx.stroke();
  }

  // 悟空（中，跳出，两眼金光爆射 = 火眼金睛）
  const wx = 480;
  ctx.save();
  ctx.translate(wx, 420);
  ctx.scale(3.1, 3.1);
  ctx.translate(0, Math.sin(t * 3) * 1.6);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, form: { armor: true, staff: true, cloud: true } }), t);
  ctx.restore();
  // 火眼金睛：两眼两条金色光柱向两侧爆射
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const sd of [-1, 1]) {
    const ex = wx + sd * 30, ey = 350;
    const rg = ctx.createLinearGradient(ex, ey, ex + sd * 300, ey + 14);
    rg.addColorStop(0, `rgba(255,246,190,${0.8})`);
    rg.addColorStop(0.4, `rgba(255,210,90,${0.6 + Math.sin(t * 6) * 0.2})`);
    rg.addColorStop(1, 'rgba(255,170,60,0)');
    ctx.strokeStyle = rg;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex + sd * 300, ey + 16); ctx.stroke();
  }
  // 眼周光晕
  const eg = ctx.createRadialGradient(wx, 352, 4, wx, 352, 56);
  eg.addColorStop(0, `rgba(255,240,170,${0.45 + Math.sin(t * 6) * 0.12})`);
  eg.addColorStop(1, 'rgba(255,200,90,0)');
  ctx.fillStyle = eg;
  ctx.fillRect(wx - 70, 282, 140, 140);
  ctx.restore();

  // 「火眼金睛」牌（悟空头顶）
  ctx.save();
  ctx.translate(wx - 196, 304);
  ctx.rotate(-0.05);
  oRR(ctx, -62, -16, 124, 32, 6, 'rgba(24,10,10,0.86)', '#FFCE5A', 2);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `800 17px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '火眼金睛' : 'GOLDEN EYES', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 炉里冒出的烟（四十九日烟熏出来的）---- */
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.35 + i * 0.2) % 1;
    const sx2 = 700 + i * 26 + Math.sin(t * 2 + i) * 16;
    const sy2 = 340 - ph * 190;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.5;
    ctx.fillStyle = '#8A8088';
    ctx.beginPath();
    ctx.arc(sx2, sy2, 14 + ph * 26, 0, TAU);
    ctx.arc(sx2 - 16 - ph * 10, sy2 + 8, 10 + ph * 18, 0, TAU);
    ctx.arc(sx2 + 18 + ph * 12, sy2 + 6, 12 + ph * 20, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  // 「巽宫位 · 有风无火」小牌（炉身上方）
  ctx.save();
  ctx.translate(760, 300);
  ctx.rotate(-0.1);
  oRR(ctx, -74, -15, 148, 30, 5, 'rgba(20,26,40,0.84)', '#8ED8E8', 1.6);
  ctx.fillStyle = '#CFF3FA';
  ctx.font = `700 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '巽宫位 · 有风无火' : 'XUN: WIND, NO FIRE', 0, 0);
  ctx.restore();
  // 风纹（巽为风）
  ctx.save();
  ctx.strokeStyle = 'rgba(180,236,248,0.75)'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const wy = 330 + i * 16;
    ctx.beginPath();
    for (let k = 0; k <= 8; k++) {
      const px2 = 636 + k * 14, py2 = wy + Math.sin(k * 0.9 + t * 4 + i) * 5;
      k ? ctx.lineTo(px2, py2) : ctx.moveTo(px2, py2);
    }
    ctx.stroke();
  }
  ctx.restore();

  /* ---- 南天门（右侧远景，悟空一路打出去的方向） ---- */
  ctx.save();
  ctx.translate(920, 424);
  // 远山云
  ctx.fillStyle = 'rgba(255,250,240,0.2)';
  ctx.beginPath(); ctx.ellipse(0, -6, 96, 16, 0, 0, TAU); ctx.fill();
  // 两根华表柱 + 横梁 + 屋顶
  for (const dx of [-40, 40]) {
    ctx.fillStyle = '#7A2A2A';
    ctx.fillRect(dx - 8, -150, 16, 150);
    ctx.fillStyle = '#C8A24A';
    ctx.fillRect(dx - 11, -150, 22, 8);
  }
  ctx.fillStyle = '#8A2E2E';
  ctx.fillRect(-58, -132, 116, 16);
  ctx.beginPath();
  ctx.moveTo(-76, -132); ctx.quadraticCurveTo(-60, -158, -30, -162);
  ctx.lineTo(30, -162); ctx.quadraticCurveTo(60, -158, 76, -132); ctx.closePath();
  ctx.fillStyle = '#C8A24A'; ctx.fill();
  ctx.strokeStyle = 'rgba(70,44,14,0.85)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 匾「南天门」
  oRR(ctx, -46, -126, 92, 26, 4, '#1E1626', '#E8C45A', 1.6);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '南天门' : 'SOUTH GATE', 0, -113);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 被打退的天兵（南天门前东倒西歪） ---- */
  for (const [gx2, gy2, rot] of [[858, 424, -0.5], [898, 430, 0.42]]) {
    ctx.save();
    ctx.translate(gx2, gy2);
    ctx.rotate(rot);
    ctx.scale(1.3, 1.3);
    ctx.fillStyle = '#A8342C';
    ctx.beginPath(); ctx.moveTo(-10, -16); ctx.quadraticCurveTo(-12, -34, -6, -40); ctx.lineTo(6, -40);
    ctx.quadraticCurveTo(12, -34, 10, -16); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(20,14,20,0.9)'; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.fillStyle = '#E4C49A';
    ctx.beginPath(); ctx.arc(0, -46, 7, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#C6D0DE';
    ctx.beginPath(); ctx.arc(0, -50, 7.4, Math.PI, TAU); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  /* ---- 太上老君（左，刚开炉取丹被吓退，丹盘脱手） ---- */
  ctx.save();
  ctx.fillStyle = 'rgba(255,250,240,0.9)';
  ctx.beginPath();
  ctx.arc(96, 404, 22, 0, TAU); ctx.arc(136, 398, 26, 0, TAU); ctx.arc(176, 404, 20, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(134, 392);
  ctx.rotate(-0.12 + Math.sin(t * 9) * 0.03);
  ctx.scale(2.0, 2.0);
  drawLaoziArt(ctx, 0, 0, t, 0.6);
  ctx.restore();
  // 名牌 + 「取丹…」气泡
  ctx.save();
  ctx.translate(134, 348);
  oRR(ctx, -44, -14, 88, 26, 5, 'rgba(24,22,44,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '太上老君' : 'LAOZI', 0, 0);
  ctx.restore();
  ctx.save();
  ctx.translate(150, 268);
  ctx.beginPath(); ctx.ellipse(0, 0, 78, 30, 0, 0, TAU);
  ctx.fillStyle = 'rgba(255,250,236,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(120,70,30,0.7)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(40, 22); ctx.lineTo(66, 46); ctx.lineTo(26, 28); ctx.closePath();
  ctx.fillStyle = 'rgba(255,250,236,0.94)'; ctx.fill();
  ctx.fillStyle = '#8A2A12';
  ctx.font = `800 18px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '取丹…啊！' : 'My pills…?!', 0, 1);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  // 脱手的丹盘 + 撒出的金丹
  ctx.save();
  ctx.translate(226, 372);
  ctx.rotate(0.5);
  ctx.beginPath(); ctx.ellipse(0, 0, 26, 8, 0, 0, TAU);
  ctx.fillStyle = '#F2D480'; ctx.fill();
  ctx.strokeStyle = '#B8872A'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();
  for (const [dx, dy] of [[248, 352], [266, 372], [238, 386], [262, 396]]) {
    ctx.fillStyle = '#FFD85A';
    ctx.beginPath(); ctx.arc(dx, dy, 4.6, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#B8872A'; ctx.lineWidth = 1; ctx.stroke();
  }

  ctx.restore();   // 上移结束

  // 火星乱舞
  for (let i = 0; i < 30; i++) {
    const ph = (t * 0.7 + i * 0.1) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.9;
    sparkle(ctx, 40 + ((i * 167) % (W - 80)) + Math.sin(t * 2 + i) * 16, 20 + ph * 380, 2.6 + (i % 3), i % 2 ? '#FFD890' : '#FFF3C8');
    ctx.restore();
  }
}

export const art = {
  ...HV,
  name: 'furnace',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...HV.scenes,
    execution: sceneExecution,
    breakout: sceneBreakout,
  },
};
