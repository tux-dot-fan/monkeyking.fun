// ============================================================
//  levels/l23/art.js —— 27-1 · 白虎岭 · 村姑送斋（theme: baigujing，派生自 l25）
//  终点：村姑提着斋饭篮（goalKind: girl）
//  两幕：村姑送斋 / 一棒打杀·青烟遁走
// ============================================================
import { art as BJ, drawSkeletonWoman, drawSkull, drawBoneSpirit } from '../l25/art.js';
import { W, H, TAU, FONT, INK, sparkle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 终点：村姑提篮（goalKind: girl） ---------------- */
function drawGirlGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 300 || x + w < -300) return;
  const cx = x + w / 2, by = y + h;
  // 妖气光（青绿）
  const gl = ctx.createRadialGradient(cx, by - 90, 10, cx, by - 90, 190);
  gl.addColorStop(0, `rgba(150,235,180,${0.24 + Math.sin(t * 2) * 0.07})`);
  gl.addColorStop(1, 'rgba(120,220,160,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 220, by - 300, 440, 340);
  // 村姑（放大约 3.1 倍，比玩家高一头）
  drawSkeletonWoman(ctx, cx, by, t, 3.1, 'girl');
  // 斋篮上方的妖气（三缕青烟）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.5 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(160,240,190,${0.34 * (1 - ph)})`;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(cx + 48 + i * 8, by - 80 - ph * 40);
    ctx.quadraticCurveTo(cx + 74 - ph * 20, by - 140 - ph * 60, cx + 40 - ph * 40, by - 180 - ph * 70);
    ctx.stroke();
  }
  // 落地的影子
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath(); ctx.ellipse(cx, by + 2, 52, 10, 0, 0, TAU); ctx.fill();
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'girl') {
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
    drawGirlGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：村姑送斋 ---------------- */
function sceneGirl(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E2630');
  g.addColorStop(0.32, '#4E5A64');
  g.addColorStop(0.66, '#98A29C');
  g.addColorStop(1, '#1E2422');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(46,54,60,0.85)';
  ctx.beginPath();
  ctx.moveTo(0, 370);
  ctx.quadraticCurveTo(230, 250, 470, 360);
  ctx.quadraticCurveTo(700, 262, W, 368);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#232824';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A403A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 村姑（中，提篮袅袅走来）
  drawSkeletonWoman(ctx, 520, 470, t, 2.9, 'girl');
  // 篮上热气（斋饭香）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.6 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(255,246,214,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(548 + i * 6, 400 - ph * 30);
    ctx.quadraticCurveTo(566, 370 - ph * 50, 540, 340 - ph * 60);
    ctx.stroke();
  }
  // 妖气（她脚下的一丝青绿）
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.5 + i * 0.25) % 1;
    ctx.strokeStyle = `rgba(150,235,180,${0.3 * (1 - ph)})`;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(506 + i * 10, 452 - ph * 90);
    ctx.quadraticCurveTo(476 - ph * 40, 410 - ph * 110, 470 - ph * 80, 360 - ph * 130);
    ctx.stroke();
  }

  // 唐僧（右，合掌欢喜）
  ctx.save();
  ctx.translate(690, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 悟空（左后，火眼金睛，已举棒）
  ctx.save();
  ctx.translate(250, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: 0.34, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  ctx.save();
  ctx.globalAlpha = 0.7 + Math.sin(t * 3.2) * 0.2;
  const eg = ctx.createRadialGradient(276, 386, 2, 276, 386, 42);
  eg.addColorStop(0, 'rgba(255,236,140,0.9)');
  eg.addColorStop(1, 'rgba(255,200,80,0)');
  ctx.fillStyle = eg;
  ctx.beginPath(); ctx.arc(276, 386, 42, 0, TAU); ctx.fill();
  ctx.restore();

  // 八戒（右后，馋）
  ctx.save();
  ctx.translate(880, 470); ctx.scale(2.2, 2.2);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  ctx.restore();

  for (let i = 0; i < 14; i++) {
    const px = ((i * 157 + t * (40 + (i % 4) * 16)) % (W + 60)) - 30;
    const py = 140 + ((i * 79 + t * 20) % 250);
    ctx.fillStyle = `rgba(232,236,224,${0.14 + (i % 3) * 0.05})`;
    ctx.beginPath(); ctx.arc(px, py, 1.8 + (i % 3), 0, TAU); ctx.fill();
  }
}

/* ---------------- 结局幕：一棒打杀 · 青烟遁走 ---------------- */
function sceneStrike1(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#161E24');
  g.addColorStop(0.34, '#3A464E');
  g.addColorStop(0.66, '#7C8882');
  g.addColorStop(1, '#181E1A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(40,48,52,0.85)';
  ctx.beginPath();
  ctx.moveTo(0, 350);
  ctx.quadraticCurveTo(240, 250, 480, 340);
  ctx.quadraticCurveTo(720, 260, W, 348);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1E2420';
  ctx.fillRect(0, 330, W, H - 330);
  ctx.fillStyle = '#2E3630';
  ctx.fillRect(0, 330, W, 6);

  ctx.save();
  ctx.translate(0, -74);

  // 倒地的假尸（白骨骷髅 + 青衣碎片）
  ctx.save();
  ctx.translate(360, 466);
  ctx.rotate(-0.12);
  ctx.fillStyle = '#9AC8BE';
  ctx.beginPath();
  ctx.moveTo(-70, 6); ctx.quadraticCurveTo(0, -18, 70, 6);
  ctx.quadraticCurveTo(0, 22, -70, 6); ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  // 倒地的白骨假尸（横躺）
  ctx.save();
  ctx.translate(292, 448);
  ctx.rotate(-1.35);
  drawBoneSpirit(ctx, 0, 0, t, 2.2, 0.95);
  ctx.restore();
  // 斋篮倾倒（青砂罐 + 撒了一地的斋饭/蛆虫）
  ctx.save();
  // 撒在地上的斋饭（一大堆，浅色）
  ctx.fillStyle = '#F6EBC4';
  ctx.beginPath(); ctx.ellipse(400, 446, 50, 9, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(140,110,50,0.6)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.translate(424, 414);
  ctx.rotate(1.1);
  oRR(ctx, -38, -30, 76, 60, 10, '#8AC0B4', '#2E544C', 2.6);
  ctx.fillStyle = '#B8E0D6';
  ctx.beginPath(); ctx.ellipse(-38, 0, 11, 29, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(40,74,66,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  ctx.fillStyle = '#F2E6C0';
  for (const [dx, dy, r] of [[386, 442, 6], [406, 448, 5], [426, 442, 5.4], [368, 436, 4]]) {
    ctx.beginPath(); ctx.arc(dx, dy, r, 0, TAU); ctx.fill();
  }
  // 蛆虫（几段短白线，恶心一下）
  ctx.strokeStyle = '#FFF8E0'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (const [ax, ay] of [[396, 438], [414, 444], [432, 440]]) {
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(ax + 4, ay - 3 + Math.sin(t * 6 + ax) * 2, ax + 9, ay); ctx.stroke();
  }

  // 青烟逃遁（向上）
  for (let i = 0; i < 7; i++) {
    const ph = (t * 0.45 + i * 0.14) % 1;
    ctx.strokeStyle = `rgba(160,240,190,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 13 - ph * 7;
    ctx.beginPath();
    ctx.moveTo(380, 420 - ph * 180);
    ctx.quadraticCurveTo(440 - ph * 60, 360 - ph * 200, 350 - ph * 130, 300 - ph * 220);
    ctx.stroke();
  }

  // 悟空（中，棒指地）
  ctx.save();
  ctx.translate(520, 470); ctx.scale(2.6, 2.6);
  const pm = pose({ animT: t, onGround: true, attackT: 0.62, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 唐僧（右，惊怒指责）
  ctx.save();
  ctx.translate(716, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 唐僧怒气的感叹/合掌念
  ctx.save();
  ctx.globalAlpha = 0.6 + Math.sin(t * 3) * 0.2;
  ctx.fillStyle = '#FFD86A';
  ctx.font = `800 30px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('!', 760, 250);
  ctx.restore();

  // 八戒（最右，挑唆指指点点）
  ctx.save();
  ctx.translate(880, 470); ctx.scale(2.2, 2.2);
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
    girl: sceneGirl,
    strike1: sceneStrike1,
  },
};
