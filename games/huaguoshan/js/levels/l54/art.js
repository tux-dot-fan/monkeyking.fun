// ============================================================
//  levels/l54/art.js —— 48-1 · 冰封通天河（theme: binghe，基于 l53 tongtian 派生）
//  第48回：灵感大王弄寒风、飘大雪，冻住通天河；唐僧踏冰落水被擒
//  终点「冰河裂窟」（goalKind: ice）
//  两幕：寒风冻河 / 冰裂落水
// ============================================================
import { art as TT } from '../l53/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 背景：风雪通天河 ---------------- */
function drawIceBg(ctx, t, camX) {
  TT.drawBackground(ctx, t, camX);
  // 寒夜压暗（青白）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(18,30,48,0.86)');
  g.addColorStop(0.5, 'rgba(40,58,78,0.72)');
  g.addColorStop(1, 'rgba(14,20,28,0.9)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 冰面（覆盖下半幅）
  const ig = ctx.createLinearGradient(0, 360, 0, 620);
  ig.addColorStop(0, 'rgba(196,224,240,0.82)');
  ig.addColorStop(1, 'rgba(120,158,190,0.9)');
  ctx.fillStyle = ig;
  ctx.fillRect(0, 360, W, H - 360);
  // 冰纹（裂纹线）
  ctx.strokeStyle = 'rgba(250,254,255,0.5)'; ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    const bx = (((i * 220 - camX * 0.6) % (W + 300) + W + 300) % (W + 300)) - 150;
    ctx.beginPath();
    ctx.moveTo(bx, 400 + (i % 3) * 40);
    ctx.lineTo(bx + 60, 428 + (i % 3) * 40);
    ctx.lineTo(bx + 30, 462 + (i % 3) * 40);
    ctx.stroke();
  }
  // 大雪（斜飞）
  for (let i = 0; i < 90; i++) {
    const sx = (i * 137 + t * 90) % (W + 80) - 40;
    const sy = (i * 89 + t * 150) % (H + 60) - 30;
    ctx.fillStyle = `rgba(255,255,255,${0.35 + (i % 3) * 0.16})`;
    ctx.beginPath();
    ctx.arc(sx, sy, 1.6 + (i % 3) * 0.8, 0, TAU);
    ctx.fill();
  }
  // 风声线
  for (let i = 0; i < 5; i++) {
    const wy = 120 + i * 66;
    ctx.strokeStyle = `rgba(220,240,255,${0.1 + Math.sin(t * 2 + i) * 0.04})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(((i * 260 - camX * 0.8) % (W + 400) + W + 400) % (W + 400) - 200, wy);
    ctx.quadraticCurveTo(200 + i * 100, wy - 26, 620 + i * 60, wy);
    ctx.stroke();
  }
}

/* ---------------- 冰窟（冰面裂口） ---------------- */
export function drawIceHole(ctx, cx, by, t, s = 1) {
  ctx.save();
  ctx.translate(cx, by); ctx.scale(s, s);
  // 冰台
  ctx.fillStyle = '#CFE4F2';
  ctx.beginPath(); ctx.ellipse(0, -18, 210, 36, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(120,160,190,0.9)'; ctx.lineWidth = 3; ctx.stroke();
  // 裂口（深蓝黑洞）
  ctx.fillStyle = '#0E2038';
  ctx.beginPath(); ctx.ellipse(0, -22, 96, 22, 0, 0, TAU); ctx.fill();
  // 洞中水光
  ctx.fillStyle = `rgba(70,140,190,${0.4 + Math.sin(t * 2) * 0.1})`;
  ctx.beginPath(); ctx.ellipse(0, -18, 78, 14, 0, 0, TAU); ctx.fill();
  // 放射裂纹
  ctx.strokeStyle = 'rgba(250,254,255,0.8)'; ctx.lineWidth = 3.4;
  for (let i = 0; i < 7; i++) {
    const a = -0.2 + i * 0.34;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 96, -22 + Math.sin(a) * 22);
    ctx.lineTo(Math.cos(a) * 168, -20 + Math.sin(a) * 34);
    ctx.lineTo(Math.cos(a) * 206, -30 + Math.sin(a) * 40);
    ctx.stroke();
  }
  // 冒出的水花
  for (let i = 0; i < 6; i++) {
    const ph = (t * 1.1 + i * 0.17) % 1;
    ctx.fillStyle = `rgba(210,236,252,${0.5 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(-70 + i * 28, -30 - ph * 60, 8 - ph * 4, 12 - ph * 6, 0.3, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 终点：冰河裂窟（goalKind: ice） ---------------- */
function drawIceGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  // 窟口寒光
  const cx = x + w / 2, by = y + h;
  const gl = ctx.createRadialGradient(cx, by - 60, 20, cx, by - 60, 380);
  gl.addColorStop(0, `rgba(190,230,255,${0.28 + Math.sin(t * 1.8) * 0.08})`);
  gl.addColorStop(1, 'rgba(170,210,250,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 400, by - 440, 800, 480);

  drawIceHole(ctx, cx, by, t, 1.4);

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.4 + i * 0.05) % 1;
    sparkle(ctx, cx - 220 + (i * 61) % 440, by - 30 - ph * 400, 2.8 + (i % 3), i % 2 ? '#DCF0FF' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'ice') {
    TT.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  TT.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawIceGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：寒风冻河 ---------------- */
function sceneSnow(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#16263C');
  g.addColorStop(0.4, '#2E4A66');
  g.addColorStop(0.74, '#93B4CC');
  g.addColorStop(1, '#0E1A26');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 冻住的河面（从岸线向右铺开的冰带）
  ctx.fillStyle = 'rgba(206,232,246,0.92)';
  ctx.beginPath();
  ctx.moveTo(620, 414); ctx.lineTo(W + 10, 414); ctx.lineTo(W + 10, 470); ctx.lineTo(590, 470);
  ctx.closePath(); ctx.fill();
  // 冰面反光条 + 冰纹
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  for (let i = 0; i < 5; i++) ctx.fillRect(680 + i * 110, 432 + (i % 2) * 14, 64, 7);
  ctx.strokeStyle = 'rgba(120,164,196,0.8)'; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(700 + i * 120, 446); ctx.lineTo(740 + i * 120, 452); ctx.lineTo(700 + i * 120, 462);
    ctx.stroke();
  }
  // 岸线 + 土岸（左侧，人物所立）
  ctx.fillStyle = '#3E3830';
  ctx.fillRect(0, 470, 600, 6);
  ctx.fillStyle = '#2E2A24';
  ctx.fillRect(0, 476, 600, 40);
  // 雪
  for (let i = 0; i < 80; i++) {
    const sx = (i * 137 + t * 70) % (W + 80) - 40;
    const sy = (i * 71 + t * 180) % (H + 60) - 30;
    ctx.fillStyle = `rgba(255,255,255,${0.3 + (i % 3) * 0.16})`;
    ctx.beginPath(); ctx.arc(sx, sy, 1.8 + (i % 3) * 0.8, 0, TAU); ctx.fill();
  }

  ctx.save();
  ctx.translate(0, -92);

  // 灵感大王（左上方云端，吹寒风）
  ctx.save();
  ctx.translate(196, 376 + Math.sin(t * 1.4) * 8);
  ctx.scale(2.2, 2.2);
  // 云托
  ctx.fillStyle = 'rgba(232,244,252,0.9)';
  ctx.beginPath(); ctx.ellipse(0, 8, 42, 15, 0, 0, TAU); ctx.fill();
  // 妖身（青鳞、鱼首）
  const bg = ctx.createLinearGradient(0, -40, 0, 6);
  bg.addColorStop(0, '#4A8CB0'); bg.addColorStop(1, '#1E4260');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-18, 0); ctx.quadraticCurveTo(-22, -36, -10, -48);
  ctx.lineTo(10, -48); ctx.quadraticCurveTo(22, -36, 18, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 鱼首（大嘴 + 圆眼 + 长须）
  sph(ctx, 0, -58, 11.4, 12, '#6AB0D0', '#4A90B4', '#2E6E92', INK, 1.5);
  // 张开的嘴（吹风）
  ctx.fillStyle = '#14324A';
  ctx.beginPath();
  ctx.ellipse(-8, -54, 6.4, 4.4 + Math.sin(t * 5) * 1.6, 0.2, 0, TAU); ctx.fill();
  // 眼
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.arc(4, -62, 3.4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#14324A';
  ctx.beginPath(); ctx.arc(4.6, -62, 1.6, 0, TAU); ctx.fill();
  // 须
  ctx.strokeStyle = '#8ED0E8'; ctx.lineWidth = 2;
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 8, -52);
    ctx.quadraticCurveTo(sd * (22 + Math.sin(t * 2 + sd) * 6), -56, sd * 30, -44);
    ctx.stroke();
  }
  // 金冠
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-11, -70); ctx.lineTo(-11, -80); ctx.lineTo(-4, -74);
  ctx.lineTo(0, -84); ctx.lineTo(4, -74); ctx.lineTo(11, -80);
  ctx.lineTo(11, -70); ctx.closePath(); ctx.fill();
  ctx.restore();
  // 吹出的寒风（扇形气线）
  ctx.strokeStyle = `rgba(220,244,255,${0.5 + Math.sin(t * 3) * 0.14})`;
  ctx.lineWidth = 5;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(236, 322 + i * 12);
    ctx.quadraticCurveTo(392, 322 + i * 16 + Math.sin(t * 2 + i) * 12, 556, 344 + i * 24);
    ctx.stroke();
  }

  // 唐僧（右，合掌望河）
  ctx.save();
  ctx.translate(740, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 悟空（更右）
  ctx.save();
  ctx.translate(920, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 灵感大王话泡
  ctx.save();
  ctx.translate(216, 168);
  oRR(ctx, -136, -34, 272, 66, 14, 'rgba(220,244,255,0.95)', '#2E5E84', 2.2);
  ctx.beginPath();
  ctx.moveTo(56, 30); ctx.lineTo(80, 52); ctx.lineTo(30, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(220,244,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#0E2E46';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('冻了这河，叫他师徒过不去！', 0, -1);
  ctx.restore();
  // 唐僧话泡
  ctx.save();
  ctx.translate(820, 176);
  oRR(ctx, -104, -28, 208, 54, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 24); ctx.lineTo(-64, 46); ctx.lineTo(-18, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('河冻了，正好踏冰过去！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.3 + i * 0.07) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 320, 2.4 + (i % 3), i % 2 ? '#DCF0FF' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：冰裂落水 ---------------- */
function sceneBreak(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#14243A');
  g.addColorStop(0.4, '#2C4660');
  g.addColorStop(0.74, '#9CBCD4');
  g.addColorStop(1, '#0C1822');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(206,232,246,0.85)';
  ctx.fillRect(0, 470, W, H - 470);

  ctx.save();
  ctx.translate(0, -74);

  // 冰窟（中，唐僧落水）
  drawIceHole(ctx, 620, 470, t, 1.35);
  // 唐僧（半身在水里，举手呼救）
  ctx.save();
  ctx.translate(620, 392);
  ctx.scale(1.5, 1.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 水花
  for (let i = 0; i < 8; i++) {
    const ph = (t * 1.3 + i * 0.12) % 1;
    ctx.fillStyle = `rgba(220,244,255,${0.6 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(540 + i * 22, 400 - ph * 90, 10 - ph * 5, 16 - ph * 9, 0.3, 0, TAU);
    ctx.fill();
  }

  // 悟空（左，伸手大喊）
  ctx.save();
  ctx.translate(280, 470); ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 八戒（右，扶着冰沿）
  ctx.save();
  ctx.translate(830, 470); ctx.scale(2.4, 2.4);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pb, t);
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(300, 176);
  oRR(ctx, -126, -32, 252, 62, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 28); ctx.lineTo(74, 50); ctx.lineTo(28, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('师父小心！那冰是假的！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#DCF0FF' : '#FFFFFF');
  }
}

export const art = {
  ...TT,
  name: 'binghe',
  staticTiles: true,
  drawBackground: drawIceBg,
  drawEntities,
  scenes: {
    ...TT.scenes,
    snow: sceneSnow,
    break: sceneBreak,
  },
};
