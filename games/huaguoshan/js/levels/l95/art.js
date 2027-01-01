// ============================================================
//  levels/l95/art.js —— 93-1 · 天竺国（theme: tianzhu，基于 l84 biqiu 派生）
//  第93回：天竺国假公主（玉兔精）抛绣球招唐僧为驸马；太阴星君收玉兔，真公主还朝
//  终点「绣球」（goalKind: jade）
//  两幕：绣球招亲 / 太阴收玉兔
// ============================================================
import { art as BQ } from '../l84/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 假公主（玉兔精，宫装 + 兔耳） ---------------- */
export function drawJadePrincess(ctx, x, y, t, s = 2.3) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.4) * 1.2);
  // 宫裙（月白+淡紫）
  const rg = ctx.createLinearGradient(0, -50, 0, 0);
  rg.addColorStop(0, '#F2ECFF'); rg.addColorStop(0.6, '#C8B0E8'); rg.addColorStop(1, '#6E5A94');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-19, -36, -9, -48);
  ctx.lineTo(9, -48); ctx.quadraticCurveTo(19, -36, 16, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 裙纹
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, -26, 9, 0.2 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  // **兔耳**（一对长耳，从发间竖起）
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#FFF6FA';
    ctx.beginPath();
    ctx.ellipse(sd * 7, -76, 4.6, 15, sd * 0.24, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = '#F6C0D0';
    ctx.beginPath();
    ctx.ellipse(sd * 7, -76, 2.2, 10, sd * 0.24, 0, TAU);
    ctx.fill();
  }
  // 头 + 发
  ctx.fillStyle = '#2A2030';
  ctx.beginPath(); ctx.ellipse(0, -56, 10, 11, 0, 0, TAU); ctx.fill();
  sph(ctx, 0, -56, 8.6, 9, '#FFF0E8', '#F8DACE', '#DCB0A2', INK, 1.3);
  // 凤钗
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-12, -66); ctx.quadraticCurveTo(0, -80, 12, -66);
  ctx.lineTo(8, -62); ctx.lineTo(-8, -62); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 眼（红瞳，兔眼）
  ctx.fillStyle = '#FFF6E8';
  ctx.beginPath(); ctx.arc(-3.2, -57, 2.4, 0, TAU); ctx.arc(3.2, -57, 2.4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#C8304A';
  ctx.beginPath(); ctx.arc(-3.2, -57, 1.5, 0, TAU); ctx.arc(3.2, -57, 1.5, 0, TAU); ctx.fill();
  // 唇
  ctx.strokeStyle = '#C8405A'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, -49, 2.6, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  ctx.restore();
}

/* ---------------- 玉兔（原形） ---------------- */
export function drawJadeRabbit(ctx, x, y, t, s = 1.8) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 2) * 4); ctx.scale(s, s);
  // 光（月华）
  const gg = ctx.createRadialGradient(0, -20, 6, 0, -20, 90);
  gg.addColorStop(0, `rgba(240,246,255,${0.4 + Math.sin(t * 2.2) * 0.1})`);
  gg.addColorStop(1, 'rgba(220,230,255,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(0, -20, 90, 0, TAU); ctx.fill();
  // 身（雪白）
  ctx.fillStyle = '#FBFAFF';
  ctx.beginPath(); ctx.ellipse(0, -18, 30, 22, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 头
  ctx.beginPath(); ctx.arc(-26, -40, 18, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // **长耳**
  for (const sd of [0, 1]) {
    ctx.fillStyle = '#FFF6FA';
    ctx.beginPath();
    ctx.ellipse(-28 + sd * 10, -72, 7, 24, -0.2 + sd * 0.28, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#F6C0D0';
    ctx.beginPath();
    ctx.ellipse(-28 + sd * 10, -72, 3.4, 16, -0.2 + sd * 0.28, 0, TAU);
    ctx.fill();
  }
  // 眼（红）
  ctx.fillStyle = '#C8304A';
  ctx.beginPath(); ctx.arc(-32, -42, 4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(-33, -43.4, 1.4, 0, TAU); ctx.fill();
  // 鼻 / 须
  ctx.fillStyle = '#E8A0B0';
  ctx.beginPath(); ctx.ellipse(-40, -34, 3, 2.4, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(200,200,220,0.9)'; ctx.lineWidth = 1.6;
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(-38, -34); ctx.lineTo(-56, -38 + sd * 6); ctx.stroke();
  }
  // 短尾
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(30, -14, 8, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.restore();
}

/* ---------------- 绣球 ---------------- */
export function drawBrocadeBall(ctx, x, y, t, s = 1.5) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 2.4) * 5); ctx.scale(s, s);
  ctx.rotate(Math.sin(t * 1.6) * 0.2);
  // 光
  const gg = ctx.createRadialGradient(0, 0, 6, 0, 0, 70);
  gg.addColorStop(0, `rgba(255,224,236,${0.42 + Math.sin(t * 3) * 0.12})`);
  gg.addColorStop(1, 'rgba(255,200,220,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(0, 0, 70, 0, TAU); ctx.fill();
  // 球
  const g = ctx.createRadialGradient(-10, -10, 6, 0, 0, 34);
  g.addColorStop(0, '#FFD0E4'); g.addColorStop(0.5, '#E84A8A'); g.addColorStop(1, '#8A1E48');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, 30, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 绣纹（金线）
  ctx.strokeStyle = '#F6E0A0'; ctx.lineWidth = 2.2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.ellipse(0, 0, 30, 10, i * (Math.PI / 4), 0, TAU);
    ctx.stroke();
  }
  // 流苏（两条）
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 3;
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 10, 28);
    ctx.quadraticCurveTo(sd * 16, 46 + Math.sin(t * 3 + sd) * 4, sd * 12, 62);
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 太阴星君（月宫，白纱，抱玉兔） ---------------- */
export function drawTaiyin(ctx, x, y, t, s = 2.3) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 月轮
  const mg = ctx.createRadialGradient(0, -150, 20, 0, -150, 130);
  mg.addColorStop(0, `rgba(250,252,255,${0.5 + Math.sin(t * 1.5) * 0.1})`);
  mg.addColorStop(1, 'rgba(220,236,255,0)');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(0, -150, 130, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(252,253,255,0.9)';
  ctx.beginPath(); ctx.arc(0, -150, 60, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(200,216,240,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  // 白纱长裙
  const rg = ctx.createLinearGradient(0, -120, 0, -6);
  rg.addColorStop(0, '#FFFFFF'); rg.addColorStop(0.6, '#E4E8F6'); rg.addColorStop(1, '#A8B2CC');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-28, -6); ctx.quadraticCurveTo(-34, -80, -16, -112);
  ctx.lineTo(16, -112); ctx.quadraticCurveTo(34, -80, 28, -6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 飘带
  ctx.strokeStyle = 'rgba(240,246,255,0.85)'; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(20, -70);
  ctx.quadraticCurveTo(50, -40 + Math.sin(t * 2) * 10, 40, 0);
  ctx.stroke();
  // 头 + 发髻
  sph(ctx, 0, -132, 18, 19, '#FFF0E6', '#F8DCD0', '#D8B2A8', INK, 2);
  ctx.fillStyle = '#2A2630';
  ctx.beginPath(); ctx.arc(0, -148, 16, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -164, 9, 0, TAU); ctx.fill();
  // 月冠
  ctx.fillStyle = '#DCE4F6';
  ctx.beginPath();
  ctx.moveTo(-14, -150); ctx.lineTo(0, -172); ctx.lineTo(14, -150);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 眼 / 唇
  ctx.strokeStyle = '#2A2028'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-7, -134, 5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.arc(7, -134, 5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.strokeStyle = '#C8504A'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -122, 5, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  ctx.restore();
}

/* ---------------- 背景：天竺国（金顶宫殿 + 月） ---------------- */
function drawTianzhuBg(ctx, t, camX) {
  BQ.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(30,26,50,0.56)');
  g.addColorStop(0.5, 'rgba(70,60,100,0.4)');
  g.addColorStop(1, 'rgba(20,16,34,0.62)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 月（右上天，带月华）
  const mx = 850, my = 110;
  const mg = ctx.createRadialGradient(mx, my, 20, mx, my, 150);
  mg.addColorStop(0, `rgba(244,250,255,${0.42 + Math.sin(t * 1.3) * 0.08})`);
  mg.addColorStop(1, 'rgba(220,236,255,0)');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(mx, my, 150, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(250,252,255,0.92)';
  ctx.beginPath(); ctx.arc(mx, my, 40, 0, TAU); ctx.fill();
  // 宫墙金顶（视差 0.55）
  const ox = ((-camX * 0.55) % 800 + 800) % 800 - 140;
  ctx.save();
  ctx.translate(ox, 0);
  ctx.fillStyle = 'rgba(214,190,140,0.92)';
  ctx.fillRect(0, 250, 800, 220);
  ctx.fillStyle = 'rgba(120,80,50,0.94)';
  ctx.beginPath();
  ctx.moveTo(-50, 250); ctx.lineTo(400, 176); ctx.lineTo(850, 250);
  ctx.lineTo(800, 272); ctx.lineTo(0, 272); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = 'rgba(72,44,30,0.9)';
    ctx.fillRect(90 + i * 240, 300, 130, 170);
  }
  ctx.restore();
}

/* ---------------- 终点：绣球（goalKind: jade） ---------------- */
function drawJadeGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  const gl = ctx.createRadialGradient(cx, by - 280, 40, cx, by - 280, 440);
  gl.addColorStop(0, `rgba(248,240,255,${0.26 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(226,206,255,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 440, by - 660, 880, 700);

  // 宫门（金顶）
  ctx.fillStyle = '#C8A876';
  ctx.fillRect(cx - 190, by - 230, 380, 230);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.strokeRect(cx - 190, by - 230, 380, 230);
  ctx.fillStyle = '#7A4E2E';
  ctx.beginPath();
  ctx.moveTo(cx - 230, by - 230); ctx.quadraticCurveTo(cx, by - 320, cx + 230, by - 230);
  ctx.lineTo(cx + 200, by - 204); ctx.lineTo(cx - 200, by - 204);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  oRR(ctx, cx - 100, by - 288, 200, 46, 6, '#1A1220', '#E8C45A', 2.8);
  ctx.fillStyle = '#F6E8B0';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('天 竺 国', cx, by - 265);

  // 绣球（悬在空中，被抛下）
  drawBrocadeBall(ctx, cx, by - 250, t, 1.5);
  // 假公主（左）
  drawJadePrincess(ctx, cx - 200, by - 6, t, 1.7);
  // 太阴星君（右）
  drawTaiyin(ctx, cx + 190, by - 6, t, 1.6);
  // 玉兔（右下角）
  drawJadeRabbit(ctx, cx + 320, by - 40, t, 0.85);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 280 + (i * 61) % 560, by - 30 - ph * 500, 2.8 + (i % 3), i % 2 ? '#F0E4FF' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'jade') {
    BQ.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  BQ.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawJadeGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：绣球招亲 ---------------- */
function sceneBall(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E1A34');
  g.addColorStop(0.36, '#40345C');
  g.addColorStop(0.72, '#C8A878');
  g.addColorStop(1, '#130F22');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 月
  ctx.fillStyle = `rgba(250,252,255,${0.9})`;
  ctx.beginPath(); ctx.arc(880, 110, 46, 0, TAU); ctx.fill();
  const mg = ctx.createRadialGradient(880, 110, 20, 880, 110, 170);
  mg.addColorStop(0, `rgba(240,248,255,${0.35 + Math.sin(t * 1.3) * 0.08})`);
  mg.addColorStop(1, 'rgba(220,236,255,0)');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(880, 110, 170, 0, TAU); ctx.fill();
  // 彩楼（绣球楼）
  ctx.fillStyle = '#8A5A3A';
  ctx.fillRect(520, 260, 300, 210);
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(500, 260); ctx.quadraticCurveTo(670, 190, 840, 260);
  ctx.lineTo(810, 282); ctx.lineTo(530, 282); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1A1218';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#553424';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 假公主（彩楼中）
  drawJadePrincess(ctx, 670, 400, t, 1.9);
  // 绣球（正抛下）
  drawBrocadeBall(ctx, 300, 306 + Math.sin(t * 1.6) * 8, t, 1.35);
  // 抛出弧线
  ctx.strokeStyle = 'rgba(255,220,236,0.75)'; ctx.lineWidth = 4; ctx.setLineDash([10, 10]);
  ctx.beginPath();
  ctx.moveTo(600, 330); ctx.quadraticCurveTo(450, 250, 306, 296);
  ctx.stroke();
  ctx.setLineDash([]);
  // 唐僧（左，被砸中/惊）
  ctx.save();
  ctx.translate(280, 470); ctx.scale(2.3, 2.3);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 悟空（右，看破）
  ctx.save();
  ctx.translate(900, 470); ctx.scale(2.2, 2.2);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 假公主话泡
  ctx.save();
  ctx.translate(620, 132);
  oRR(ctx, -150, -34, 300, 68, 14, 'rgba(255,244,250,0.95)', '#8A4A6A', 2.4);
  ctx.beginPath();
  ctx.moveTo(-50, 30); ctx.lineTo(-74, 52); ctx.lineTo(-26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,244,250,0.95)'; ctx.fill();
  ctx.fillStyle = '#5A1E3A';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('绣球打着谁，就是谁的驸马', 0, -12);
  ctx.fillText('这和尚……正是我的！', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(900, 170);
  oRR(ctx, -126, -30, 252, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#7A2010';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('这公主是妖气，别上当！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#F0E4FF' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：太阴收玉兔 ---------------- */
function sceneTaiyin(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A1C3A');
  g.addColorStop(0.36, '#3A3E68');
  g.addColorStop(0.72, '#B8B8D8');
  g.addColorStop(1, '#101022');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 月轮（大，右中）
  const mx = 800, my = 220;
  const mg = ctx.createRadialGradient(mx, my, 40, mx, my, 260);
  mg.addColorStop(0, `rgba(250,252,255,${0.45 + Math.sin(t * 1.3) * 0.1})`);
  mg.addColorStop(1, 'rgba(220,236,255,0)');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(mx, my, 260, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(252,253,255,0.92)';
  ctx.beginPath(); ctx.arc(mx, my, 110, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1A1828';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#4A4C6A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 太阴星君（左，抱玉兔）
  drawTaiyin(ctx, 320, 470, t, 2.0);
  // 玉兔（右，月华中被收上）
  drawJadeRabbit(ctx, 700, 380 + Math.sin(t * 1.6) * 8, t, 1.2);
  // 假公主现形（半变，兔耳）
  drawJadePrincess(ctx, 550, 470, t, 1.5);

  // 太阴话泡
  ctx.save();
  ctx.translate(300, 130);
  oRR(ctx, -156, -34, 312, 68, 14, 'rgba(244,248,255,0.95)', '#6A6A9A', 2.4);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(244,248,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#1E1E3A';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这孽畜是我广寒宫的玉兔', 0, -12);
  ctx.fillText('因为素娥仙子打它，怀恨下凡', 0, 12);
  ctx.restore();
  // 玉兔话泡
  ctx.save();
  ctx.translate(720, 150);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,248,255,0.95)', '#8A4A7A', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,248,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#5A1A46';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('娘娘，我愿回去……', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 340, 2.4 + (i % 3), i % 2 ? '#E8E4FF' : '#FFFFFF');
  }
}

export const art = {
  ...BQ,
  name: 'tianzhu',
  staticTiles: true,
  drawBackground: drawTianzhuBg,
  drawEntities,
  scenes: {
    ...BQ.scenes,
    ball: sceneBall,
    taiyin: sceneTaiyin,
  },
};
