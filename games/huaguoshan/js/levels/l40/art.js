// ============================================================
//  levels/l40/art.js —— 38-1 · 借尸还魂（theme: jindan，基于 l15 furnace 派生）
//  第39回：悟空上兜率宫求老君九转还魂丹，度入国王口中——三年故主复活
//  终点「九转还魂丹」（goalKind: pill）
//  两幕：兜率宫求丹 / 金丹还魂
// ============================================================
import { art as FUR } from '../l15/art.js';
import { drawLaojun } from '../l37/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 终点：九转还魂丹（goalKind: pill） ---------------- */
function drawPillGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 340 || x + w < -340) return;
  const cx = x + w / 2, by = y + h;

  // 金光（丹光冲天）
  const gl = ctx.createLinearGradient(0, by - 460, 0, by);
  gl.addColorStop(0, 'rgba(255,236,150,0)');
  gl.addColorStop(0.55, `rgba(255,224,120,${0.26 + Math.sin(t * 2.4) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,238,170,0.5)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 130, by - 460, 260, 460);

  // 丹炉（三足鼎，铜色，炉口冒火与烟）
  ctx.save();
  ctx.translate(cx, by - 20);
  const fg = ctx.createLinearGradient(-90, -160, 90, 0);
  fg.addColorStop(0, '#C89A50'); fg.addColorStop(0.5, '#8A6428'); fg.addColorStop(1, '#4E3614');
  ctx.fillStyle = fg;
  // 炉身
  ctx.beginPath();
  ctx.moveTo(-76, -130);
  ctx.quadraticCurveTo(-92, -60, -66, -18);
  ctx.lineTo(66, -18);
  ctx.quadraticCurveTo(92, -60, 76, -130);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 炉口沿
  ctx.fillStyle = '#E8C074';
  ctx.beginPath();
  ctx.moveTo(-88, -132); ctx.lineTo(88, -132); ctx.lineTo(78, -152); ctx.lineTo(-78, -152);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 三足
  for (const [dx, r] of [[-52, 1], [0, 1.2], [52, 1]]) {
    ctx.fillStyle = '#6A4A1E';
    ctx.beginPath();
    ctx.moveTo(dx - 12 * r, -18); ctx.lineTo(dx + 12 * r, -18); ctx.lineTo(dx + 8 * r, 22); ctx.lineTo(dx - 8 * r, 22);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  }
  // 炉身八卦纹
  ctx.strokeStyle = 'rgba(255,230,160,0.7)'; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-40 + i * 26, -96);
    ctx.lineTo(-28 + i * 26, -96);
    ctx.moveTo(-40 + i * 26, -84);
    ctx.lineTo(-28 + i * 26, -84);
    ctx.stroke();
  }
  // 炉火
  for (let k = 0; k < 5; k++) {
    const hh = 50 + Math.sin(t * 6 + k * 1.4) * 16;
    ctx.fillStyle = k % 2 ? 'rgba(255,150,60,0.9)' : 'rgba(255,214,110,0.9)';
    ctx.beginPath();
    ctx.moveTo(-52 + k * 26, -152);
    ctx.quadraticCurveTo(-40 + k * 26, -152 - hh * 0.6, -30 + k * 26, -152 - hh);
    ctx.quadraticCurveTo(-18 + k * 26, -152 - hh * 0.5, -8 + k * 26, -152);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  // 悬在炉上的金丹（九转还魂丹，缓缓转动发光）
  const bob = Math.sin(t * 1.5) * 10;
  ctx.save();
  ctx.translate(cx, by - 300 + bob);
  const hg = ctx.createRadialGradient(0, 0, 6, 0, 0, 90);
  hg.addColorStop(0, `rgba(255,250,210,${0.9 + Math.sin(t * 3) * 0.1})`);
  hg.addColorStop(0.4, 'rgba(255,216,110,0.42)');
  hg.addColorStop(1, 'rgba(255,200,80,0)');
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.arc(0, 0, 90, 0, TAU); ctx.fill();
  // 丹丸
  const pg = ctx.createRadialGradient(-10, -12, 4, 0, 0, 34);
  pg.addColorStop(0, '#FFFBE0'); pg.addColorStop(0.5, '#FFD85A'); pg.addColorStop(1, '#C88A18');
  ctx.fillStyle = pg;
  ctx.beginPath(); ctx.arc(0, 0, 32, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 2.6; ctx.stroke();
  // 丹纹（九转螺纹）
  ctx.strokeStyle = 'rgba(180,120,20,0.6)'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(0, 0, 26 - i * 7, 10 - i * 3, t * 0.6 + i, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();

  // 绕丹的灵气环
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.6 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(255,236,170,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(cx, by - 300, 50 + ph * 90, 18 + ph * 34, 0, 0, TAU);
    ctx.stroke();
  }
  // 星屑
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.4 + i * 0.056) % 1;
    sparkle(ctx, cx - 130 + (i * 47) % 260, by - 60 - ph * 380, 2.6 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'pill') {
    FUR.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  FUR.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 340 || e.x > cam + W + 340) continue;
    drawPillGoal(ctx, e, t, cam);
  }
}

/* ---------------- 国王（复活前后） ---------------- */
function drawKingAlive(ctx, x, y, t, s = 2.5, revive = 0) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.6) * 0.8);
  // 王袍
  const rg = ctx.createLinearGradient(0, -46, 0, 0);
  rg.addColorStop(0, '#F6E08A'); rg.addColorStop(0.55, '#D0A236'); rg.addColorStop(1, '#8E6418');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-17, -34, -8, -46);
  ctx.lineTo(8, -46); ctx.quadraticCurveTo(17, -34, 14, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 腰带 + 玉带
  ctx.fillStyle = '#C8362E';
  ctx.fillRect(-15, -22, 30, 6);
  // 头
  sph(ctx, 0, -56, 9.6, 10, '#FFEBD8', '#F8D6BA', '#DEB696', INK, 1.4);
  // 冕旒
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-20, -74, 40, 7);
  ctx.strokeStyle = 'rgba(240,214,130,0.95)'; ctx.lineWidth = 1.5;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(-16 + i * 5.4, -67);
    ctx.lineTo(-16 + i * 5.4, -57 + Math.sin(t * 2 + i) * 1.2);
    ctx.stroke();
  }
  // 眼（由闭到睁）
  ctx.strokeStyle = '#3A2A22'; ctx.lineWidth = 1.6;
  if (revive < 0.5) {
    ctx.beginPath();
    ctx.moveTo(-6.4, -56); ctx.lineTo(-2.4, -56);
    ctx.moveTo(2.4, -56); ctx.lineTo(6.4, -56);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#2E2220';
    ctx.beginPath(); ctx.arc(-4.4, -56, 1.7, 0, TAU); ctx.arc(4.4, -56, 1.7, 0, TAU); ctx.fill();
    // 笑
    ctx.strokeStyle = '#8A4A3A'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, -48, 3.4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  }
  // 金丹光（口边）
  if (revive > 0.2 && revive < 0.8) {
    const bg = ctx.createRadialGradient(0, -46, 2, 0, -46, 26);
    bg.addColorStop(0, `rgba(255,246,190,${0.7 * (1 - Math.abs(revive - 0.5) * 2)})`);
    bg.addColorStop(1, 'rgba(255,220,120,0)');
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.arc(0, -46, 26, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 序幕：兜率宫求丹 ---------------- */
function sceneAsk(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#241A2E');
  g.addColorStop(0.36, '#4A3654');
  g.addColorStop(0.68, '#C89A66');
  g.addColorStop(1, '#1A1410');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 兜率宫（金柱 + 云纹地砖）
  for (const px of [70, 210, 880, 1010]) {
    ctx.fillStyle = '#8A5A24';
    ctx.fillRect(px - 16, 60, 32, 410);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.strokeRect(px - 16, 60, 32, 410);
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px - 20, 50, 40, 14);
  }
  // 远炉（背景小炉，冒烟）
  ctx.fillStyle = '#6A4A1E';
  ctx.beginPath();
  ctx.moveTo(300, 470); ctx.lineTo(320, 380); ctx.lineTo(400, 380); ctx.lineTo(420, 470);
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.5 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(240,232,214,${0.26 * (1 - ph)})`;
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(360, 380);
    ctx.quadraticCurveTo(360 + Math.sin(t + i) * 30, 330 - ph * 40, 350 - Math.sin(t + i) * 20, 280 - ph * 40);
    ctx.stroke();
  }
  // 地面
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3E3024';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 太上老君（中右）
  drawLaojun(ctx, 720, 470, t, 2.9);
  // 老君手中的丹葫芦
  ctx.save();
  ctx.translate(632, 388);
  ctx.rotate(0.12);
  const gg = ctx.createLinearGradient(-14, -22, 14, 24);
  gg.addColorStop(0, '#E8C45A'); gg.addColorStop(0.6, '#C88A20'); gg.addColorStop(1, '#7A5210');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.ellipse(0, -12, 12, 14, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 12, 17, 18, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#8A5A24';
  ctx.fillRect(-5, -30, 10, 7);
  // 葫芦口透出的丹光
  const dg = ctx.createRadialGradient(0, -30, 2, 0, -30, 40);
  dg.addColorStop(0, `rgba(255,246,200,${0.7 + Math.sin(t * 4) * 0.16})`);
  dg.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = dg;
  ctx.beginPath(); ctx.arc(0, -30, 40, 0, TAU); ctx.fill();
  ctx.restore();

  // 悟空（左，拱手讨丹）
  ctx.save();
  ctx.translate(300, 470); ctx.scale(2.6, 2.6);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(280, 168);
  oRR(ctx, -128, -34, 256, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(60, 30); ctx.lineTo(84, 52); ctx.lineTo(34, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('老官儿，借我一粒九转还魂丹', 0, -12);
  ctx.fillText('救那乌鸡国王一命！', 0, 12);
  ctx.restore();
  // 老君话泡
  ctx.save();
  ctx.translate(710, 176);
  oRR(ctx, -110, -28, 220, 56, 13, 'rgba(255,250,232,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 24); ctx.lineTo(-64, 46); ctx.lineTo(-18, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,232,0.95)'; ctx.fill();
  ctx.fillStyle = '#3A2A10';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这猴头又来缠我！', 0, -2);
  ctx.restore();
  // 老君周身的金光
  const lg = ctx.createRadialGradient(720, 400, 10, 720, 400, 190);
  lg.addColorStop(0, `rgba(255,244,200,${0.3 + Math.sin(t * 1.8) * 0.07})`);
  lg.addColorStop(1, 'rgba(255,230,160,0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.arc(720, 400, 190, 0, TAU); ctx.fill();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 137) % (W - 80), 30 + ph * 340, 2.4 + (i % 3), i % 2 ? '#FFF2C0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：金丹还魂 ---------------- */
function sceneRevive(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#16243E');
  g.addColorStop(0.34, '#3C5276');
  g.addColorStop(0.66, '#D8B686');
  g.addColorStop(1, '#141A14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 寺中庭院 + 朝阳
  const sg = ctx.createRadialGradient(860, 380, 10, 860, 380, 220);
  sg.addColorStop(0, `rgba(255,226,150,${0.76 + Math.sin(t * 1.5) * 0.08})`);
  sg.addColorStop(1, 'rgba(255,200,120,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.arc(860, 380, 220, 0, TAU); ctx.fill();
  // 殿柱
  for (const px of [60, 200, 900]) {
    ctx.fillStyle = '#8A2E28';
    ctx.fillRect(px - 15, 60, 30, 410);
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px - 19, 50, 38, 13);
  }
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3E3024';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 复活进度（循环）
  const rev = (t * 0.35) % 1;

  // 唐僧（左，合掌念咒度丹）
  ctx.save();
  ctx.translate(300, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 国王（中，由躺到坐起）
  const rise = Math.max(0, (rev - 0.3) / 0.5);
  ctx.save();
  ctx.translate(560, 470 - Math.min(1, rise) * 24);
  ctx.rotate((1 - Math.min(1, rise)) * -0.8);
  drawKingAlive(ctx, 0, 0, t, 2.5, rev);
  ctx.restore();

  // 度丹的金光（从唐生手到国王口）
  for (let i = 0; i < 5; i++) {
    const ph = (t * 1.1 + i * 0.2) % 1;
    ctx.fillStyle = `rgba(255,240,170,${0.7 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(360 + ph * 170, 404 - Math.sin(ph * Math.PI) * 30, 6 - ph * 3, 0, TAU);
    ctx.fill();
  }
  // 国王周身金光（复活时大亮）
  if (rev > 0.3) {
    const kg = ctx.createRadialGradient(560, 380, 10, 560, 380, 220);
    kg.addColorStop(0, `rgba(255,244,190,${0.44 * Math.min(1, rise)})`);
    kg.addColorStop(1, 'rgba(255,224,140,0)');
    ctx.fillStyle = kg;
    ctx.beginPath(); ctx.arc(560, 380, 220, 0, TAU); ctx.fill();
  }

  // 悟空（右，笑）与八戒（最右）
  ctx.save();
  ctx.translate(790, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  ctx.save();
  ctx.translate(910, 470); ctx.scale(2.2, 2.2);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pb, t);
  ctx.restore();

  // 唐僧话泡
  ctx.save();
  ctx.translate(360, 180);
  oRR(ctx, -128, -32, 256, 62, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 28); ctx.lineTo(74, 50); ctx.lineTo(26, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('金丹入腹，陛下请醒！', 0, -2);
  ctx.restore();
  // 国王话泡（复活后）
  if (rev > 0.62) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, (rev - 0.62) * 6);
    ctx.translate(660, 150);
    oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
    ctx.beginPath();
    ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
    ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
    ctx.fillStyle = '#2A2018';
    ctx.font = `700 16px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('朕……朕活了！', 0, -2);
    ctx.restore();
  }

  ctx.restore();

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 151) % (W - 80), 30 + ph * 340, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

export const art = {
  ...FUR,
  name: 'jindan',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...FUR.scenes,
    ask: sceneAsk,
    revive: sceneRevive,
  },
};
