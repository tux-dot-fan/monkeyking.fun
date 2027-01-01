// ============================================================
//  levels/l24/art.js —— 27-2 · 白虎岭 · 老妇寻女（theme: baigujing，派生自 l25）
//  终点：拄杖哭寻女儿的老妇（goalKind: oldwoman）
//  两幕：老妇寻女 / 二棒打杀 · 唐僧欲念咒
// ============================================================
import { art as BJ, drawSkeletonWoman, drawSkull, drawBoneSpirit } from '../l25/art.js';
import { W, H, TAU, FONT, INK, sparkle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 终点：老妇拄杖（goalKind: oldwoman） ---------------- */
function drawOldWomanGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 300 || x + w < -300) return;
  const cx = x + w / 2, by = y + h;
  const gl = ctx.createRadialGradient(cx, by - 96, 10, cx, by - 96, 200);
  gl.addColorStop(0, `rgba(150,235,180,${0.26 + Math.sin(t * 2) * 0.07})`);
  gl.addColorStop(1, 'rgba(120,220,160,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 230, by - 320, 460, 360);
  drawSkeletonWoman(ctx, cx, by, t, 3.1, 'oldwoman');
  // 她拄的拐杖（加在画外，落地点 + 影）
  ctx.strokeStyle = '#6A5A3A'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx + 52, by); ctx.lineTo(cx + 60, by - 152); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath(); ctx.ellipse(cx + 4, by + 2, 54, 10, 0, 0, TAU); ctx.fill();
  // 妖气青烟
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.5 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(160,240,190,${0.32 * (1 - ph)})`;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(cx - 30 - i * 8, by - 120 - ph * 40);
    ctx.quadraticCurveTo(cx - 70 + ph * 20, by - 190 - ph * 60, cx - 40 + ph * 40, by - 240 - ph * 70);
    ctx.stroke();
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'oldwoman') {
    BJ.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  BJ.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 300 || e.x > cam + W + 300) continue;
    drawOldWomanGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：老妇寻女 ---------------- */
function sceneOldWoman(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1B232C');
  g.addColorStop(0.32, '#4A5660');
  g.addColorStop(0.66, '#8E9A94');
  g.addColorStop(1, '#1C2220');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(44,52,58,0.85)';
  ctx.beginPath();
  ctx.moveTo(0, 360);
  ctx.quadraticCurveTo(220, 248, 460, 352);
  ctx.quadraticCurveTo(700, 258, W, 360);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#232824';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A403A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 老妇（中，拄杖哭问）
  drawSkeletonWoman(ctx, 470, 470, t, 2.9, 'oldwoman');
  ctx.strokeStyle = '#6A5A3A'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(518, 470); ctx.lineTo(526, 330); ctx.stroke();
  // 泪（白点）
  for (let i = 0; i < 2; i++) {
    const ph = (t * 1.2 + i * 0.4) % 1;
    ctx.fillStyle = `rgba(200,236,255,${0.8 * (1 - ph)})`;
    ctx.beginPath(); ctx.arc(462 + i * 14, 384 + ph * 40, 3, 0, TAU); ctx.fill();
  }
  // 「还我女儿」气话泡
  ctx.save();
  ctx.translate(360, 250);
  ctx.globalAlpha = 0.85;
  oRR(ctx, -96, -30, 192, 54, 14, 'rgba(255,255,255,0.92)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 24); ctx.lineTo(58, 46); ctx.lineTo(20, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 18px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('还我女儿来！', 0, -4);
  ctx.restore();

  // 唐僧（右，愧疚合掌）
  ctx.save();
  ctx.translate(690, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 唐僧身上的愧色光（冷）
  ctx.save();
  ctx.globalAlpha = 0.4;
  ctx.fillStyle = '#8AB4E8';
  ctx.beginPath(); ctx.ellipse(690, 470, 40, 8, 0, 0, TAU); ctx.fill();
  ctx.restore();

  // 悟空（左，举棒戒备，眼金光）
  ctx.save();
  ctx.translate(240, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: 0.4, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  ctx.save();
  ctx.globalAlpha = 0.7 + Math.sin(t * 3.1) * 0.2;
  const eg = ctx.createRadialGradient(266, 386, 2, 266, 386, 42);
  eg.addColorStop(0, 'rgba(255,236,140,0.9)');
  eg.addColorStop(1, 'rgba(255,200,80,0)');
  ctx.fillStyle = eg;
  ctx.beginPath(); ctx.arc(266, 386, 42, 0, TAU); ctx.fill();
  ctx.restore();

  // 八戒（最右，假意安慰，心口不一）
  ctx.save();
  ctx.translate(880, 470); ctx.scale(2.2, 2.2);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true;
  drawHeroBody(ctx, pb, t);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 14; i++) {
    const px = ((i * 157 + t * (38 + (i % 4) * 16)) % (W + 60)) - 30;
    const py = 140 + ((i * 79 + t * 20) % 250);
    ctx.fillStyle = `rgba(232,236,224,${0.14 + (i % 3) * 0.05})`;
    ctx.beginPath(); ctx.arc(px, py, 1.8 + (i % 3), 0, TAU); ctx.fill();
  }
}

/* ---------------- 结局幕：二棒打杀 · 唐僧欲念咒 ---------------- */
function sceneStrike2(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#171F26');
  g.addColorStop(0.34, '#3C4850');
  g.addColorStop(0.66, '#7E8A84');
  g.addColorStop(1, '#181E1A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(40,48,52,0.85)';
  ctx.beginPath();
  ctx.moveTo(0, 348);
  ctx.quadraticCurveTo(240, 250, 480, 338);
  ctx.quadraticCurveTo(720, 260, W, 346);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1E2420';
  ctx.fillRect(0, 330, W, H - 330);
  ctx.fillStyle = '#2E3630';
  ctx.fillRect(0, 330, W, 6);

  ctx.save();
  ctx.translate(0, -74);

  // 倒地的假尸（第二具）
  ctx.save();
  ctx.translate(320, 466);
  ctx.rotate(-0.1);
  ctx.fillStyle = '#8A8078';
  ctx.beginPath();
  ctx.moveTo(-68, 6); ctx.quadraticCurveTo(0, -16, 68, 6);
  ctx.quadraticCurveTo(0, 20, -68, 6); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  // 横躺的白骨假尸
  ctx.save();
  ctx.translate(300, 466);
  ctx.rotate(-1.35);
  drawBoneSpirit(ctx, 0, 0, t, 2.2, 0.95);
  ctx.restore();
  // 断拐杖
  ctx.strokeStyle = '#6A5A3A'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(392, 468); ctx.lineTo(430, 452); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(438, 470); ctx.lineTo(470, 462); ctx.stroke();

  // 青烟逃遁
  for (let i = 0; i < 7; i++) {
    const ph = (t * 0.45 + i * 0.14) % 1;
    ctx.strokeStyle = `rgba(160,240,190,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 13 - ph * 7;
    ctx.beginPath();
    ctx.moveTo(340, 418 - ph * 180);
    ctx.quadraticCurveTo(400 - ph * 60, 356 - ph * 200, 312 - ph * 130, 296 - ph * 220);
    ctx.stroke();
  }

  // 悟空（中，棒指倒地，急辩）
  ctx.save();
  ctx.translate(500, 470); ctx.scale(2.6, 2.6);
  const pm = pose({ animT: t, onGround: true, attackT: 0.6, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 悟空的话泡：「师父！真是妖精！」
  ctx.save();
  ctx.translate(560, 236);
  oRR(ctx, -104, -28, 208, 52, 14, 'rgba(255,252,238,0.94)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 22); ctx.lineTo(-62, 46); ctx.lineTo(-14, 22);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.94)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 17px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('师父！那真是妖精！', 0, -2);
  ctx.restore();

  // 唐僧（右，闭目念咒，合掌）
  ctx.save();
  ctx.translate(724, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.blink = 0.2;              // 闭目念咒
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 紧箍咒的咒文环（绕唐僧头部的金环 + 音符样字符）
  ctx.save();
  ctx.globalAlpha = 0.75 + Math.sin(t * 4) * 0.2;
  ctx.strokeStyle = '#FFD24A'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    const rr2 = 26 + i * 12;
    ctx.beginPath();
    ctx.arc(724, 330, rr2, t * 2 + i, t * 2 + i + Math.PI * 1.2);
    ctx.stroke();
  }
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('唵 嘛 呢 叭 咪 吽', 724, 246);
  ctx.restore();

  // 八戒（最右，装哭挑唆）
  ctx.save();
  ctx.translate(886, 470); ctx.scale(2.2, 2.2);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const px = ((i * 149 + t * (34 + (i % 4) * 14)) % (W + 60)) - 30;
    const py = 120 + ((i * 83 + t * 24) % 280);
    ctx.fillStyle = `rgba(226,236,226,${0.16 + (i % 3) * 0.05})`;
    ctx.beginPath(); ctx.arc(px, py, 2 + (i % 3), 0, TAU); ctx.fill();
  }
}

export const art = {
  ...BJ,
  name: 'baigujing',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...BJ.scenes,
    oldwoman: sceneOldWoman,
    strike2: sceneStrike2,
  },
};
