// ============================================================
//  levels/l15/art.js —— 5-4 · 八卦炉（theme: furnace，基于 heaven 派生）
//  终点换八卦炉（goalKind: cauldron）/ 两幕：斩妖台 · 踢翻丹炉
// ============================================================
import { art as HV } from '../l10/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawLaoziArt, drawTaibaiArt } from '../../art/people.js';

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
  dg.addColorStop(1, `rgba(255,246,200,${0.5 + Math.sin(t * 4) * 0.14})`);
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

  // 台边围观：太白金星（左）+ 太上老君（右）
  ctx.save();
  ctx.translate(150, 424); ctx.scale(2.1, 2.1);
  drawTaibaiArt(ctx, 0, 0, t, 0.4);
  ctx.restore();
  ctx.save();
  ctx.translate(880, 424); ctx.scale(2.3, 2.3);
  drawLaoziArt(ctx, 0, 0, t, 1.2);
  ctx.restore();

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
    const ex = wx + sd * 16, ey = 352;
    const rg = ctx.createLinearGradient(ex, ey, ex + sd * 300, ey + 14);
    rg.addColorStop(0, `rgba(255,246,190,${0.95})`);
    rg.addColorStop(0.4, `rgba(255,210,90,${0.6 + Math.sin(t * 6) * 0.2})`);
    rg.addColorStop(1, 'rgba(255,170,60,0)');
    ctx.strokeStyle = rg;
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex + sd * 300, ey + 16); ctx.stroke();
  }
  // 眼周光晕
  const eg = ctx.createRadialGradient(wx, 352, 4, wx, 352, 70);
  eg.addColorStop(0, `rgba(255,240,170,${0.75 + Math.sin(t * 6) * 0.15})`);
  eg.addColorStop(1, 'rgba(255,200,90,0)');
  ctx.fillStyle = eg;
  ctx.fillRect(wx - 80, 272, 160, 160);
  ctx.restore();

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
