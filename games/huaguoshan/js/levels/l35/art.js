// ============================================================
//  levels/l35/art.js —— 33-1 · 羊脂玉瓶与幌金绳（theme: yuping，基于 l34 lianhua 派生）
//  第34回：羊脂玉瓶、幌金绳；终点「羊脂玉瓶」（goalKind: vase）
//  两幕：玉瓶叫名 / 幌金绳捆身
// ============================================================
import { art as LH, drawSilverHorn, drawGoldHorn } from '../l34/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';

/* ---------------- 终点：羊脂玉瓶（goalKind: vase） ---------------- */
function drawVaseGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 340 || x + w < -340) return;
  const cx = x + w / 2, by = y + h;

  // 玉气（冷白光柱）
  const gl = ctx.createLinearGradient(0, by - 400, 0, by);
  gl.addColorStop(0, 'rgba(210,240,255,0)');
  gl.addColorStop(0.6, `rgba(200,236,250,${0.3 + Math.sin(t * 2.2) * 0.08})`);
  gl.addColorStop(1, 'rgba(240,252,255,0.5)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 120, by - 400, 240, 400);

  // 玉瓶（悬空）
  const bob = Math.sin(t * 1.4) * 8;
  ctx.save();
  ctx.translate(cx, by - 190 + bob);
  ctx.rotate(Math.sin(t * 0.8) * 0.07);
  const vg = ctx.createLinearGradient(-52, -100, 52, 90);
  vg.addColorStop(0, '#FFFFFF'); vg.addColorStop(0.42, '#EAF6F2'); vg.addColorStop(0.75, '#C4DED8'); vg.addColorStop(1, '#8FB2AE');
  ctx.fillStyle = vg;
  ctx.beginPath();     // 瓶身
  ctx.moveTo(-26, -96);
  ctx.quadraticCurveTo(-34, -60, -54, -28);
  ctx.quadraticCurveTo(-72, 24, -40, 62);
  ctx.quadraticCurveTo(0, 92, 40, 62);
  ctx.quadraticCurveTo(72, 24, 54, -28);
  ctx.quadraticCurveTo(34, -60, 26, -96);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 瓶口（撇口）
  ctx.fillStyle = '#D8EFEA';
  ctx.beginPath();
  ctx.moveTo(-34, -104); ctx.quadraticCurveTo(0, -120, 34, -104);
  ctx.quadraticCurveTo(0, -92, -34, -104);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 瓶颈金环 + 纹饰
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-28, -62); ctx.quadraticCurveTo(0, -52, 28, -62); ctx.stroke();
  ctx.strokeStyle = 'rgba(90,140,150,0.6)'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(0, 6 + i * 18, 34 - i * 6, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  }
  // 瓶身金字
  ctx.fillStyle = 'rgba(60,110,120,0.9)';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('羊脂', 0, -16);
  ctx.fillText('玉瓶', 0, 12);
  // 高光
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.beginPath(); ctx.ellipse(-30, -10, 11, 26, -0.35, 0, TAU); ctx.fill();
  ctx.restore();

  // 吸力漩涡
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.9 + i * 0.25) % 1;
    ctx.strokeStyle = `rgba(210,246,255,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(cx, by - 120, 42 + ph * 128, 16 + ph * 50, 0, 0, Math.PI * 1.6);
    ctx.stroke();
  }
  // 被吸的身影（悟空虚影）
  ctx.save();
  ctx.globalAlpha = 0.34 + Math.sin(t * 3) * 0.1;
  ctx.translate(cx, by - 64 - Math.sin(t * 2) * 10);
  ctx.scale(1.6, 1.6);
  const pm = pose({ animT: t, onGround: false, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 星屑
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.4 + i * 0.055) % 1;
    sparkle(ctx, cx - 110 + (i * 41) % 220, by - 30 - ph * 320, 2.6 + (i % 3), i % 2 ? '#E8FAFF' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'vase') {
    LH.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  LH.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 340 || e.x > cam + W + 340) continue;
    drawVaseGoal(ctx, e, t, cam);
  }
}

/* ---------------- 幌金绳（一圈圈金绳） ---------------- */
function drawRopeRings(ctx, cx, cy, t, alpha = 1, scale = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  for (let i = 0; i < 4; i++) {
    const rx = 58 - i * 7, ry = 22 - i * 3;
    const yy = -i * 26 + Math.sin(t * 2 + i * 0.6) * 4;
    ctx.strokeStyle = '#F2CE6E';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.ellipse(0, yy, rx, ry, 0, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = '#A8832A';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, yy + 4, rx, ry, 0, 0, TAU);
    ctx.stroke();
    // 绳纹
    ctx.strokeStyle = 'rgba(120,90,30,0.5)';
    ctx.lineWidth = 2;
    for (let k = 0; k < 10; k++) {
      const a = k * 0.63 + i;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * rx, yy + Math.sin(a) * ry);
      ctx.lineTo(Math.cos(a + 0.16) * rx, yy + Math.sin(a + 0.16) * ry);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/* ---------------- 序幕：玉瓶叫名 ---------------- */
function sceneVase(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0E1826');
  g.addColorStop(0.36, '#26384E');
  g.addColorStop(0.68, '#566472');
  g.addColorStop(1, '#0C1216');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(18,26,36,0.9)';
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.quadraticCurveTo(240, 240, 480, 332);
  ctx.quadraticCurveTo(720, 246, W, 336);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#141C20';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2A343A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 银角（右）+ 玉瓶
  drawSilverHorn(ctx, 720, 470, t, 2.8);
  // 手中大玉瓶（白亮）
  ctx.save();
  ctx.translate(608, 380);
  ctx.rotate(0.16 + Math.sin(t * 1.5) * 0.05);
  const vg = ctx.createLinearGradient(-26, -50, 26, 46);
  vg.addColorStop(0, '#FFFFFF'); vg.addColorStop(0.6, '#DCF0EC'); vg.addColorStop(1, '#9CBEBA');
  ctx.fillStyle = vg;
  ctx.beginPath();
  ctx.moveTo(-14, -52);
  ctx.quadraticCurveTo(-18, -30, -30, -12);
  ctx.quadraticCurveTo(-40, 18, -20, 36);
  ctx.quadraticCurveTo(0, 52, 20, 36);
  ctx.quadraticCurveTo(40, 18, 30, -12);
  ctx.quadraticCurveTo(18, -30, 14, -52);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-16, -34); ctx.quadraticCurveTo(0, -28, 16, -34); ctx.stroke();
  ctx.restore();
  // 玉瓶放光
  const bg = ctx.createRadialGradient(608, 366, 8, 608, 366, 150);
  bg.addColorStop(0, `rgba(215,246,255,${0.5 + Math.sin(t * 4) * 0.18})`);
  bg.addColorStop(1, 'rgba(190,236,255,0)');
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.arc(608, 366, 150, 0, TAU); ctx.fill();

  // 悟空（左，被吸）
  ctx.save();
  ctx.translate(330 + Math.sin(t * 3) * 12, 452);
  ctx.rotate(0.16);
  ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: false, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 吸力线
  for (let i = 0; i < 5; i++) {
    const ph = (t * 1.2 + i * 0.2) % 1;
    ctx.strokeStyle = `rgba(210,246,255,${0.55 * (1 - ph)})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(400 + ph * 170, 392 - i * 12 + Math.sin(t * 4 + i) * 8);
    ctx.quadraticCurveTo(490 + ph * 110, 378, 574, 372);
    ctx.stroke();
  }

  // 叫名话泡
  ctx.save();
  ctx.translate(700, 200);
  oRR(ctx, -116, -32, 232, 62, 14, 'rgba(248,254,255,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 28); ctx.lineTo(-64, 50); ctx.lineTo(-18, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(248,254,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#1A4A5A';
  ctx.font = `800 25px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('孙行者！', 0, -2);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 340, 2.4 + (i % 3), i % 2 ? '#E4F8FF' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：幌金绳捆住 ---------------- */
function sceneRope(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#121C22');
  g.addColorStop(0.36, '#2C3E40');
  g.addColorStop(0.68, '#54645C');
  g.addColorStop(1, '#0E1412');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#141C18';
  ctx.fillRect(0, 330, W, H - 330);
  ctx.fillStyle = '#28322C';
  ctx.fillRect(0, 330, W, 6);

  ctx.save();
  ctx.translate(0, -74);

  // 悟空（中，被金绳缠住，立着挣不开）
  ctx.save();
  ctx.translate(360, 470);
  ctx.scale(2.6, 2.6);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 金绳圈（一圈圈）
  drawRopeRings(ctx, 356, 404, t, 1, 1.1);
  // 金箍棒掉在脚边
  ctx.save();
  ctx.translate(266, 462);
  ctx.rotate(0.04);
  ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-52, 0); ctx.lineTo(52, 0); ctx.stroke();
  ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(50, 0); ctx.stroke();
  ctx.restore();

  // 金角（左，收绳）
  drawGoldHorn(ctx, 180, 470, t, 2.5);
  // 银角（右）
  drawSilverHorn(ctx, 640, 470, t, 2.5);
  // 银角手里的绳子（收尾那一截，连到悟空身上）
  ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(330, 430);
  ctx.quadraticCurveTo(440, 470, 560, 430);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(120,90,30,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(330, 436);
  ctx.quadraticCurveTo(440, 476, 560, 436);
  ctx.stroke();

  // 悟空的挣扎话泡
  ctx.save();
  ctx.translate(360, 190);
  oRR(ctx, -122, -30, 244, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-30, 26); ctx.lineTo(-54, 48); ctx.lineTo(-8, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这绳子越发挣得紧了！', 0, -2);
  ctx.restore();

  // 金角的话泡
  ctx.save();
  ctx.translate(150, 250);
  oRR(ctx, -96, -24, 192, 48, 12, 'rgba(255,246,224,0.94)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 22); ctx.lineTo(64, 42); ctx.lineTo(20, 22);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,246,224,0.94)'; ctx.fill();
  ctx.fillStyle = '#5A3A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('幌金绳，给我收！', 0, -1);
  ctx.restore();

  // 金绳的光
  const gl = ctx.createRadialGradient(356, 400, 10, 356, 400, 190);
  gl.addColorStop(0, `rgba(255,236,160,${0.3 + Math.sin(t * 3) * 0.09})`);
  gl.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = gl;
  ctx.beginPath(); ctx.arc(356, 400, 190, 0, TAU); ctx.fill();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.4 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 139) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF2C0' : '#FFFFFF');
  }
}

export const art = {
  ...LH,
  name: 'yuping',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...LH.scenes,
    vase: sceneVase,
    rope: sceneRope,
  },
};
