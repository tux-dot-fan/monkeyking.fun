// ============================================================
//  levels/l50/art.js —— 46-1 · 云梯显圣（theme: yunti，基于 l49 qiuyu 派生）
//  第46回：唐僧与虎力大仙比坐禅，五十丈云梯高台
//  终点「云梯高台」（goalKind: yunti）
//  两幕：高台坐禅 / 悟空变虫
// ============================================================
import { art as QY } from '../l49/art.js';
import { drawTaoist } from '../l48/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 云梯高台（五十丈高台） ---------------- */
export function drawZenTower(ctx, cx, by, t, s = 1, hh = 300) {
  ctx.save();
  ctx.translate(cx, by); ctx.scale(s, s);
  // 台基
  ctx.fillStyle = '#5A4A36';
  ctx.fillRect(-130, -40, 260, 40);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
  ctx.strokeRect(-130, -40, 260, 40);
  ctx.fillStyle = 'rgba(220,200,150,0.35)';
  ctx.fillRect(-122, -34, 244, 6);
  // 台身（木质高柱 + 交叉撑）
  ctx.fillStyle = '#6A5338';
  ctx.fillRect(-100, -hh, 200, hh - 40);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
  ctx.strokeRect(-100, -hh, 200, hh - 40);
  // 木纹竖条
  ctx.strokeStyle = 'rgba(40,28,16,0.4)'; ctx.lineWidth = 3;
  for (let i = 1; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(-100 + i * 40, -hh); ctx.lineTo(-100 + i * 40, -40); ctx.stroke();
  }
  // 交叉撑
  ctx.strokeStyle = 'rgba(50,36,20,0.55)'; ctx.lineWidth = 5;
  for (let i = 0; i < 5; i++) {
    const y0 = -40 - i * 52, y1 = y0 - 52;
    ctx.beginPath();
    ctx.moveTo(-96, y0); ctx.lineTo(96, y1);
    ctx.moveTo(96, y0); ctx.lineTo(-96, y1);
    ctx.stroke();
  }
  // 台顶平台 + 栏杆
  ctx.fillStyle = '#8A6E46';
  ctx.fillRect(-120, -hh - 18, 240, 18);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
  ctx.strokeRect(-120, -hh - 18, 240, 18);
  ctx.strokeStyle = '#B08A50'; ctx.lineWidth = 5;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 34, -hh - 18); ctx.lineTo(i * 34, -hh - 56); ctx.stroke();
  }
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-120, -hh - 56); ctx.lineTo(120, -hh - 56); ctx.stroke();
  // 顶上飞檐（小亭盖）
  ctx.fillStyle = '#8E2A28';
  ctx.beginPath();
  ctx.moveTo(-130, -hh - 96);
  ctx.quadraticCurveTo(0, -hh - 132, 130, -hh - 96);
  ctx.lineTo(96, -hh - 76); ctx.lineTo(-96, -hh - 76);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 梯（左侧软梯）
  ctx.strokeStyle = '#8A7A4A'; ctx.lineWidth = 3;
  for (const dx of [-128, -108]) {
    ctx.beginPath(); ctx.moveTo(dx, -40); ctx.lineTo(dx, -hh - 18); ctx.stroke();
  }
  for (let i = 0; i < 12; i++) {
    const yy = -50 - i * 24;
    ctx.beginPath(); ctx.moveTo(-128, yy); ctx.lineTo(-108, yy); ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 终点：云梯高台（goalKind: yunti） ---------------- */
function drawYuntiGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  // 天光（高台上的光）
  const gl = ctx.createRadialGradient(cx, by - 320, 40, cx, by - 320, 420);
  gl.addColorStop(0, `rgba(255,246,210,${0.3 + Math.sin(t * 1.6) * 0.07})`);
  gl.addColorStop(1, 'rgba(255,236,170,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 720, 920, 780);

  // 云带（高台在半空）
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = `rgba(240,248,255,${0.18 + (i % 2) * 0.06})`;
    ctx.beginPath();
    ctx.ellipse(cx - 200 + i * 140, by - 180 - (i % 2) * 40 + Math.sin(t * 0.9 + i) * 8, 140, 26, 0, 0, TAU);
    ctx.fill();
  }

  drawZenTower(ctx, cx, by, t, 1.0, 320);
  // 唐僧（台上，端坐合掌）
  ctx.save();
  ctx.translate(cx + 44, by - 320 - 18);
  ctx.scale(1.5, 1.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 唐僧周身禅光
  const zg = ctx.createRadialGradient(cx + 44, by - 380, 8, cx + 44, by - 380, 110);
  zg.addColorStop(0, `rgba(255,246,200,${0.4 + Math.sin(t * 2.2) * 0.1})`);
  zg.addColorStop(1, 'rgba(255,236,170,0)');
  ctx.fillStyle = zg;
  ctx.beginPath(); ctx.arc(cx + 44, by - 380, 110, 0, TAU); ctx.fill();
  // 虎力大仙（台另一侧，坐禅）
  ctx.save();
  ctx.translate(cx - 56, by - 320 - 18);
  ctx.scale(1.4, 1.4);
  drawTaoist(ctx, 0, 0, t, 2.0, 'tiger');
  ctx.restore();
  // 台上双方对坐的「禅」字（可视化比试）
  ctx.save();
  ctx.globalAlpha = 0.55 + Math.sin(t * 2) * 0.2;
  ctx.fillStyle = '#FFE066';
  ctx.font = `800 30px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('禅', cx, by - 320 - 140);
  ctx.restore();

  // 星屑
  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.4 + i * 0.042) % 1;
    sparkle(ctx, cx - 240 + (i * 61) % 480, by - 40 - ph * 520, 2.8 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'yunti') {
    QY.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  QY.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawYuntiGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：高台坐禅 ---------------- */
function sceneChan(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E3A5A');
  g.addColorStop(0.42, '#4E7CA4');
  g.addColorStop(0.75, '#C8DCC4');
  g.addColorStop(1, '#1A2418');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 云
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = `rgba(244,250,255,${0.2 + (i % 2) * 0.08})`;
    ctx.beginPath();
    ctx.ellipse(90 + i * 220, 180 + (i % 3) * 44 + Math.sin(t * 0.9 + i) * 8, 130, 30, 0, 0, TAU);
    ctx.fill();
  }
  // 地面
  ctx.fillStyle = '#26301E';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A4A2C';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 高台（中）
  drawZenTower(ctx, 520, 470, t, 1.0, 300);
  // 台上：唐僧（右）与虎力（左）对坐
  ctx.save();
  ctx.translate(560, 470 - 300 - 22);
  ctx.scale(1.4, 1.4);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  ctx.save();
  ctx.translate(474, 470 - 300 - 22);
  ctx.scale(1.35, 1.35);
  drawTaoist(ctx, 0, 0, t, 2.0, 'tiger');
  ctx.restore();
  // 台上禅光
  const zg = ctx.createRadialGradient(540, 200, 10, 540, 200, 170);
  zg.addColorStop(0, `rgba(255,246,200,${0.3 + Math.sin(t * 2) * 0.08})`);
  zg.addColorStop(1, 'rgba(255,236,170,0)');
  ctx.fillStyle = zg;
  ctx.beginPath(); ctx.arc(540, 200, 170, 0, TAU); ctx.fill();

  // 悟空（左下，抬头望）
  ctx.save();
  ctx.translate(230, 470); ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 八戒（右下，仰头看热闹）
  ctx.save();
  ctx.translate(830, 470); ctx.scale(2.5, 2.5);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pb, t);
  ctx.restore();

  // 虎力话泡
  ctx.save();
  ctx.translate(380, 120);
  oRR(ctx, -110, -28, 220, 56, 13, 'rgba(255,250,232,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 24); ctx.lineTo(64, 46); ctx.lineTo(20, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,232,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3A20';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('比坐禅？我坐三天也不动！', 0, -1);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(230, 230);
  oRR(ctx, -104, -28, 208, 54, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 24); ctx.lineTo(64, 46); ctx.lineTo(20, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('师父放心，我去帮一把', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：悟空变虫 ---------------- */
function sceneBug(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A3250');
  g.addColorStop(0.4, '#46708E');
  g.addColorStop(0.74, '#C0D0B0');
  g.addColorStop(1, '#141C14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(0, -74);

  // 高台（近景，只露上半段）
  drawZenTower(ctx, 520, 620, t, 1.0, 300);
  // 唐僧（仍在台上端坐）
  ctx.save();
  ctx.translate(560, 620 - 300 - 22);
  ctx.scale(1.4, 1.4);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 虎力大仙（左，坐不住、往后倒）
  ctx.save();
  ctx.translate(452, 620 - 300 - 22 + Math.sin(t * 3) * 4);
  ctx.rotate(-0.22 + Math.sin(t * 3) * 0.06);
  ctx.scale(1.35, 1.35);
  drawTaoist(ctx, 0, 0, t, 2.0, 'tiger');
  ctx.restore();

  // 悟空（右下，变作一只小虫，虚线连到虎力身上）
  ctx.save();
  ctx.translate(760, 300);
  ctx.fillStyle = '#3A5A8A';
  ctx.beginPath(); ctx.ellipse(0, 0, 14, 9, 0.3, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(220,240,255,0.75)';
  ctx.beginPath(); ctx.ellipse(-5, -12, 12, 6, -0.6, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.setLineDash([8, 8]);
  ctx.strokeStyle = 'rgba(200,230,255,0.5)'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(744, 296);
  ctx.quadraticCurveTo(620, 250, 520, 300);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  // 虫（落在虎力鼻尖）
  ctx.save();
  ctx.translate(470, 300);
  ctx.fillStyle = '#2A4A7A';
  ctx.beginPath(); ctx.ellipse(0, 0, 12, 8, 0.4, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(230,244,255,0.8)';
  ctx.beginPath(); ctx.ellipse(-4, -10, 10, 5, -0.6, 0, TAU); ctx.fill();
  // 叮咬的光
  const bg2 = ctx.createRadialGradient(0, 0, 2, 0, 0, 40);
  bg2.addColorStop(0, `rgba(255,236,150,${0.6 + Math.sin(t * 6) * 0.2})`);
  bg2.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = bg2;
  ctx.beginPath(); ctx.arc(0, 0, 40, 0, TAU); ctx.fill();
  ctx.restore();

  // 悟空原形（右，合掌笑）
  ctx.save();
  ctx.translate(860, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(840, 170);
  oRR(ctx, -110, -28, 220, 56, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 24); ctx.lineTo(-64, 46); ctx.lineTo(-18, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('变个小虫，叮他一下！', 0, -1);
  ctx.restore();
  // 虎力话泡
  ctx.save();
  ctx.translate(360, 150);
  oRR(ctx, -100, -28, 200, 56, 13, 'rgba(255,250,232,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 24); ctx.lineTo(64, 46); ctx.lineTo(20, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,232,0.95)'; ctx.fill();
  ctx.fillStyle = '#8A2A20';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('痒！痒死我也！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

export const art = {
  ...QY,
  name: 'yunti',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...QY.scenes,
    chan: sceneChan,
    bug: sceneBug,
  },
};
