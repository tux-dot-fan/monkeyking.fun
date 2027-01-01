// ============================================================
//  levels/l87/art.js —— 84-1 · 灭法国（theme: miefa，基于 l76 zhuzi 派生）
//  第84回：灭法国王许愿杀一万僧人，只差四个；悟空夜入宫中把国王百官头发全剃光
//  第85回起：国王改悔，改号「钦法国」
//  终点「钦法国」（goalKind: shave）
//  两幕：夜剃君臣头 / 改号钦法国
// ============================================================
import { art as ZZ } from '../l76/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 灭法国王（后来被剃光头的君王） ---------------- */
export function drawMiefaKing(ctx, x, y, t, s = 2.4, bald = true) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.2) * 1.0);
  // 龙袍（暗红）
  const rg = ctx.createLinearGradient(0, -50, 0, 0);
  rg.addColorStop(0, '#C84A3A'); rg.addColorStop(0.6, '#8A2A22'); rg.addColorStop(1, '#4A1410');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-19, -34, -8, -46);
  ctx.lineTo(8, -46); ctx.quadraticCurveTo(19, -34, 16, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 龙纹
  ctx.strokeStyle = 'rgba(240,200,120,0.7)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -26, 9, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  // 头
  sph(ctx, 0, -54, 8.8, 9.2, '#F2DCC0', '#E4C6A6', '#C0A284', INK, 1.4);
  if (bald) {
    // **光头**（被剃）+ 几根短发茬
    ctx.fillStyle = 'rgba(60,50,44,0.35)';
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * 1.1 + i * 0.22;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 7, -60 + Math.sin(a) * 5, 1.4, 0, TAU);
      ctx.fill();
    }
    // 头光（新剃）
    const gg = ctx.createRadialGradient(0, -62, 4, 0, -62, 26);
    gg.addColorStop(0, `rgba(255,250,220,${0.35 + Math.sin(t * 2.4) * 0.12})`);
    gg.addColorStop(1, 'rgba(255,246,200,0)');
    ctx.fillStyle = gg;
    ctx.beginPath(); ctx.arc(0, -62, 26, 0, TAU); ctx.fill();
  } else {
    ctx.fillStyle = '#2A2018';
    ctx.fillRect(-12, -68, 24, 7);
    ctx.fillStyle = '#E8C45A';
    for (let i = -2; i <= 2; i++) ctx.fillRect(i * 5 - 1, -68, 2.2, 11);
  }
  // 眼 / 眉 / 嘴（愁）
  ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-7, -58); ctx.lineTo(-2, -56.4);
  ctx.moveTo(7, -58); ctx.lineTo(2, -56.4);
  ctx.stroke();
  ctx.fillStyle = '#2A2018';
  ctx.beginPath(); ctx.arc(-3.4, -53, 1.6, 0, TAU); ctx.arc(3.4, -53, 1.6, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#8A4A3A'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(0, -47, 3.6, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke();
  ctx.restore();
}

/* ---------------- 剃刀 + 落发 ---------------- */
export function drawRazor(ctx, x, y, t, s = 1.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.rotate(-0.4 + Math.sin(t * 3) * 0.12);
  // 刀柄
  ctx.fillStyle = '#7A5A3A';
  ctx.fillRect(-40, -6, 30, 12);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(-40, -6, 30, 12);
  // 刀身（银）
  ctx.fillStyle = '#E8EEF6';
  ctx.beginPath();
  ctx.moveTo(-10, -8); ctx.lineTo(34, -10); ctx.lineTo(44, 0);
  ctx.lineTo(30, 10); ctx.lineTo(-10, 8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 刃光
  const gg = ctx.createRadialGradient(28, 0, 2, 28, 0, 30);
  gg.addColorStop(0, `rgba(255,255,255,${0.7 + Math.sin(t * 5) * 0.2})`);
  gg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(28, 0, 30, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 背景：灭法国（红墙 + 悬僧头榜文） ---------------- */
function drawMiefaBg(ctx, t, camX) {
  ZZ.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(50,18,18,0.62)');
  g.addColorStop(0.5, 'rgba(96,36,30,0.44)');
  g.addColorStop(1, 'rgba(28,10,12,0.7)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 城墙 + 榜文（视差 0.55）
  const ox = ((-camX * 0.55) % 760 + 760) % 760 - 120;
  ctx.save();
  ctx.translate(ox, 0);
  ctx.fillStyle = 'rgba(120,44,36,0.92)';
  ctx.fillRect(0, 250, 760, 220);
  ctx.fillStyle = 'rgba(46,18,14,0.94)';
  ctx.fillRect(0, 232, 760, 22);
  // 榜文（黄纸）
  for (let i = 0; i < 2; i++) {
    ctx.fillStyle = 'rgba(232,214,150,0.9)';
    ctx.fillRect(140 + i * 320, 300, 90, 120);
    ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 3;
    ctx.strokeRect(140 + i * 320, 300, 90, 120);
    for (let k = 0; k < 5; k++) {
      ctx.fillStyle = 'rgba(60,40,20,0.7)';
      ctx.fillRect(154 + i * 320, 314 + k * 20, 62, 6);
    }
  }
  ctx.restore();
}

/* ---------------- 终点：钦法国（goalKind: shave） ---------------- */
function drawShaveGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  // 金光（改号受封）
  const gl = ctx.createRadialGradient(cx, by - 260, 40, cx, by - 260, 420);
  gl.addColorStop(0, `rgba(255,244,180,${0.28 + Math.sin(t * 1.8) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,230,130,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 440, by - 640, 880, 680);

  // 城楼（匾「钦法国」）
  ctx.fillStyle = '#8A3A2E';
  ctx.fillRect(cx - 190, by - 240, 380, 240);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.strokeRect(cx - 190, by - 240, 380, 240);
  ctx.fillStyle = '#4A1A14';
  ctx.beginPath();
  ctx.moveTo(cx - 230, by - 240); ctx.quadraticCurveTo(cx, by - 330, cx + 230, by - 240);
  ctx.lineTo(cx + 200, by - 214); ctx.lineTo(cx - 200, by - 214);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 匾「钦法国」
  oRR(ctx, cx - 96, by - 296, 192, 48, 6, '#181010', '#E8C45A', 2.8);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('钦 法 国', cx, by - 272);

  // 国王（中，光头合十）
  drawMiefaKing(ctx, cx, by - 8, t, 2.2, true);
  // 左右光头大臣（简笔）
  for (const sd of [-1, 1]) {
    ctx.save();
    ctx.translate(cx + sd * 130, by - 6); ctx.scale(1.6, 1.6);
    ctx.fillStyle = sd < 0 ? '#3A5A7A' : '#4A6A3A';
    ctx.beginPath();
    ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-17, -30, -7, -42);
    ctx.lineTo(7, -42); ctx.quadraticCurveTo(17, -30, 14, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
    sph(ctx, 0, -50, 8, 8.4, '#F2DCC0', '#E4C6A6', '#C0A284', INK, 1.4);
    ctx.restore();
  }
  // 落发（飘落）
  for (let i = 0; i < 10; i++) {
    const ph = (t * 0.5 + i * 0.1) % 1;
    ctx.strokeStyle = `rgba(40,32,28,${0.7 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 150 + (i * 33) % 300, by - 200 + ph * 180);
    ctx.lineTo(cx - 144 + (i * 33) % 300, by - 208 + ph * 180);
    ctx.stroke();
  }
  // 剃刀（悬空反光）
  drawRazor(ctx, cx + 200, by - 180, t, 1.2);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 260 + (i * 61) % 520, by - 30 - ph * 460, 2.8 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'shave') {
    ZZ.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  ZZ.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawShaveGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：夜剃君臣头 ---------------- */
function sceneShave(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A1020');
  g.addColorStop(0.36, '#33203C');
  g.addColorStop(0.72, '#7A5A50');
  g.addColorStop(1, '#110C14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 宫中柱子
  for (const px of [80, 210, 900]) {
    ctx.fillStyle = '#6A2A2A';
    ctx.fillRect(px - 18, 40, 36, 430);
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px - 24, 30, 48, 16);
  }
  ctx.fillStyle = '#1E1418';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#5A3A30';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 国王（右，躺着睡，已剃一半）
  ctx.save();
  ctx.translate(660, 470); ctx.rotate(-0.06);
  drawMiefaKing(ctx, 0, 0, t, 2.3, true);
  ctx.restore();
  // 悟空（中，持剃刀）
  ctx.save();
  ctx.translate(420, 470); ctx.scale(2.3, 2.3);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  drawRazor(ctx, 500, 360, t, 1.4);
  // 飘落的头发
  for (let i = 0; i < 12; i++) {
    const ph = (t * 0.6 + i * 0.09) % 1;
    ctx.strokeStyle = `rgba(40,32,28,${0.75 * (1 - ph)})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(540 + (i * 27) % 200, 320 + ph * 140);
    ctx.lineTo(548 + (i * 27) % 200, 312 + ph * 140);
    ctx.stroke();
  }
  // 八戒沙僧（左，拍手）
  ctx.save();
  ctx.translate(220, 470); ctx.scale(2.0, 2.0);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(360, 140);
  oRR(ctx, -150, -36, 300, 72, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 32); ctx.lineTo(74, 54); ctx.lineTo(26, 32);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这国王许愿杀一万个和尚', 0, -13);
  ctx.fillText('老孙今夜把他君臣的头发全剃了！', 0, 13);
  ctx.restore();
  // 国王话泡
  ctx.save();
  ctx.translate(820, 170);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(255,246,232,0.95)', '#8A3A2A', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,246,232,0.95)'; ctx.fill();
  ctx.fillStyle = '#5A1A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('朕的头……怎么凉了？', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#FFE0C0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：改号钦法国 ---------------- */
function sceneChef(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1A1A');
  g.addColorStop(0.36, '#4E2A22');
  g.addColorStop(0.72, '#C08A5A');
  g.addColorStop(1, '#150E0C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#1B1210';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#553424';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 国王（中，光头合十跪）
  drawMiefaKing(ctx, 500, 470, t, 2.3, true);
  // 唐僧（左，合十）
  ctx.save();
  ctx.translate(230, 470); ctx.scale(2.3, 2.3);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 八戒（右，摸自己光头乐）
  ctx.save();
  ctx.translate(800, 470); ctx.scale(2.0, 2.0);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 落发
  for (let i = 0; i < 10; i++) {
    const ph = (t * 0.5 + i * 0.1) % 1;
    ctx.strokeStyle = `rgba(40,32,28,${0.6 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(480 + (i * 31) % 130, 200 + ph * 200);
    ctx.lineTo(486 + (i * 31) % 130, 206 + ph * 200);
    ctx.stroke();
  }

  // 国王话泡
  ctx.save();
  ctx.translate(500, 140);
  oRR(ctx, -156, -36, 312, 72, 14, 'rgba(255,250,236,0.95)', '#8A3A2A', 2.4);
  ctx.beginPath();
  ctx.moveTo(60, 32); ctx.lineTo(84, 54); ctx.lineTo(36, 32);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,236,0.95)'; ctx.fill();
  ctx.fillStyle = '#5A1A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('朕愿改过，从此再不杀僧', 0, -13);
  ctx.fillText('国号改作「钦法国」！', 0, 13);
  ctx.restore();
  // 八戒话泡
  ctx.save();
  ctx.translate(800, 176);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#7A4A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('老猪也剃了，凉快！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFE8C0' : '#FFFFFF');
  }
}

export const art = {
  ...ZZ,
  name: 'miefa',
  staticTiles: true,
  drawBackground: drawMiefaBg,
  drawEntities,
  scenes: {
    ...ZZ.scenes,
    shave: sceneShave,
    chef: sceneChef,
  },
};
