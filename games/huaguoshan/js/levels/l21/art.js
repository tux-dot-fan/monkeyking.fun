// ============================================================
//  levels/l21/art.js —— 22-1 · 流沙河（theme: liusha，基于 sea 派生）
//  八百流沙界：黄浊弱水、沙洲、界碑「流沙河」（goalKind: sandriver）
//  两幕：河中妖怪索命（黑水漩涡）/ 观音点化·沙僧拜师（骷髅船渡河）
// ============================================================
import { art as SEA } from '../l2/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 背景：黄浊弱水 + 沙洲 ---------------- */
function drawLiushaBg(ctx, t, camX) {
  SEA.drawBackground(ctx, t, camX);
  // 浊黄套色（把蓝海压成流沙河）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(226,182,96,0.6)');
  g.addColorStop(0.42, 'rgba(196,150,72,0.55)');
  g.addColorStop(0.72, 'rgba(150,110,52,0.6)');
  g.addColorStop(1, 'rgba(70,50,24,0.66)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 远岸沙洲（三条，视差 0.35）
  for (let i = 0; i < 3; i++) {
    const bx = ((i * 520 - camX * 0.35) % 1560 + 1560) % 1560 - 260;
    const by = 396 + i * 14;
    ctx.fillStyle = i % 2 ? 'rgba(226,200,132,0.85)' : 'rgba(206,178,112,0.8)';
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + 150, by - 30 - i * 6, bx + 300, by);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(120,92,44,0.5)'; ctx.lineWidth = 2; ctx.stroke();
    // 沙洲上枯苇
    for (let k = 0; k < 5; k++) {
      const rx = bx + 60 + k * 46;
      const sw = Math.sin(t * 1.5 + k + i) * 8;
      ctx.strokeStyle = 'rgba(120,96,50,0.75)'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(rx, by - 6); ctx.quadraticCurveTo(rx + sw * 0.5, by - 30, rx + sw, by - 56); ctx.stroke();
    }
  }

  // 浊浪（横向流动的亮纹）
  for (let i = 0; i < 10; i++) {
    const lx = ((i * 173 - camX * 0.5 - t * 26) % (W + 400) + W + 400) % (W + 400) - 200;
    const ly = 300 + i * 22 + Math.sin(t * 1.6 + i) * 6;
    ctx.strokeStyle = `rgba(255,232,168,${0.16 + Math.sin(t * 1.2 + i) * 0.06})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.quadraticCurveTo(lx + 70, ly - 10, lx + 150, ly);
    ctx.stroke();
  }
  // 浮不起的鹅毛（弱水三千）
  for (let i = 0; i < 7; i++) {
    const fx = ((i * 233 - camX * 0.6 + Math.sin(t * 0.9 + i) * 24) % (W + 120) + W + 120) % (W + 120) - 60;
    const fy = 424 + Math.sin(t * 1.4 + i * 1.7) * 6 + (i % 2) * 14;
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(Math.sin(t * 1.1 + i) * 0.5 - 0.3);
    ctx.fillStyle = 'rgba(255,252,244,0.85)';
    ctx.beginPath();
    ctx.moveTo(-9, 0); ctx.quadraticCurveTo(-2, -4.4, 6, -1.6);
    ctx.quadraticCurveTo(12, 0, 4, 1.8); ctx.quadraticCurveTo(-3, 3, -9, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(180,168,150,0.7)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.restore();
  }
  // 水雾（底层雾带）
  const mg = ctx.createLinearGradient(0, 360, 0, H);
  mg.addColorStop(0, 'rgba(232,208,150,0)');
  mg.addColorStop(1, `rgba(214,188,132,${0.28 + Math.sin(t * 1.1) * 0.05})`);
  ctx.fillStyle = mg;
  ctx.fillRect(0, 360, W, H - 360);
}

/* ---------------- 终点：流沙河界碑（goalKind: sandriver） ---------------- */
function drawSandriverGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 380 || x + w < -380) return;
  const cx = x + w / 2, by = y + h;

  // 大漩涡（弱水）
  ctx.save();
  ctx.translate(cx + 40, by - 54);
  for (let k = 0; k < 4; k++) {
    const rr2 = 30 + k * 26;
    const a0 = t * (1.2 - k * 0.15) + k;
    ctx.strokeStyle = `rgba(120,86,34,${0.55 - k * 0.1})`;
    ctx.lineWidth = 8 - k;
    ctx.beginPath();
    ctx.arc(0, 0, rr2, a0, a0 + Math.PI * 1.35);
    ctx.stroke();
    ctx.strokeStyle = `rgba(255,236,178,${0.42 - k * 0.08})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, rr2 - 4, a0, a0 + Math.PI * 1.2);
    ctx.stroke();
  }
  ctx.restore();

  // 石碑「流沙河」（大河碑，三人高）
  ctx.save();
  ctx.translate(cx - 120, by);
  // 碑座
  ctx.fillStyle = '#6E6A5A';
  ctx.beginPath();
  ctx.moveTo(-46, 0); ctx.lineTo(-38, -22); ctx.lineTo(38, -22); ctx.lineTo(46, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 碑身
  const bg = ctx.createLinearGradient(-34, -240, 34, -20);
  bg.addColorStop(0, '#A8A294'); bg.addColorStop(0.5, '#8A8578'); bg.addColorStop(1, '#5E5A50');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-34, -22); ctx.lineTo(-34, -206);
  ctx.quadraticCurveTo(0, -244, 34, -206);
  ctx.lineTo(34, -22);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 碑上朱字「流沙河」
  ctx.fillStyle = '#B8302A';
  ctx.font = `800 30px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('流', 0, -178);
  ctx.fillText('沙', 0, -140);
  ctx.fillText('河', 0, -102);
  // 小字「八百流沙界 三千弱水深」
  ctx.fillStyle = 'rgba(60,44,26,0.8)';
  ctx.font = `600 9px ${FONT}`;
  ctx.fillText('八百流沙界', 0, -70);
  ctx.fillText('三千弱水深', 0, -56);
  ctx.fillText('鹅毛飘不起', 0, -42);
  ctx.fillText('芦花定底沉', 0, -28);
  ctx.restore();

  // 碑顶灵光 + 涟漪光
  const gl = ctx.createRadialGradient(cx, by - 180, 10, cx, by - 180, 300);
  gl.addColorStop(0, `rgba(255,240,180,${0.28 + Math.sin(t * 2) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,214,130,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 320, by - 480, 640, 520);
  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.4 + i * 0.0455) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, cx - 160 + (i * 53) % 320, by - 30 - ph * 240, 2.6 + (i % 3), i % 2 ? '#FFF2C0' : '#FFE6A0');
    ctx.restore();
  }
}

function drawEntities(ctx, world, t) {
  const sr = world.level && world.level.goalKind === 'sandriver';
  if (!sr) { SEA.drawEntities(ctx, world, t); return; }
  if (!world.player) { SEA.drawEntities(ctx, world, t); return; }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  SEA.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 380 || e.x > cam + W + 380) continue;
    drawSandriverGoal(ctx, e, t, cam);
  }
}

/* ---------------- 配角：沙僧（水怪相）/ 观音 / 木吒 ---------------- */
function drawRiverDemon(ctx, x, y, t, s = 2.6, armed = true) {
  // 河中妖怪相：乱发、青面、獠牙、项挂九个骷髅、持降妖宝杖
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  const bob = Math.sin(t * 1.8) * (armed ? 2 : 0.6);
  ctx.translate(0, bob);
  // 肩背/披挂（褐红）
  const bg = ctx.createLinearGradient(0, -44, 0, 10);
  bg.addColorStop(0, '#4E7A6A'); bg.addColorStop(1, '#26423A');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-15, 10); ctx.quadraticCurveTo(-19, -26, -9, -44);
  ctx.lineTo(9, -44); ctx.quadraticCurveTo(19, -26, 15, 10);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 腰裙
  ctx.fillStyle = '#7A3A2A';
  ctx.beginPath();
  ctx.moveTo(-15, 4); ctx.quadraticCurveTo(0, 14, 15, 4);
  ctx.lineTo(13, 16); ctx.quadraticCurveTo(0, 22, -13, 16);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  // 手臂（持杖）
  if (armed) {
    ctx.strokeStyle = '#3E6458'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(10, -34); ctx.lineTo(26, -24); ctx.lineTo(34, -40); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-10, -34); ctx.lineTo(-24, -20); ctx.stroke();
    // 降妖宝杖（黑杖，两端金箍，杖头月牙铲）
    ctx.save();
    ctx.translate(36, -20);
    ctx.rotate(0.18 + Math.sin(t * 1.6) * 0.05);
    ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 46); ctx.lineTo(0, -58); ctx.stroke();
    ctx.strokeStyle = '#3A3E48'; ctx.lineWidth = 4.4;
    ctx.beginPath(); ctx.moveTo(0, 44); ctx.lineTo(0, -57); ctx.stroke();
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(-5, -60, 10, 7);
    ctx.fillRect(-5, 36, 10, 7);
    // 月牙铲头
    ctx.strokeStyle = '#C8CEDC'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(0, -78, 13, Math.PI * 0.16, Math.PI * 0.84); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -92, 14, Math.PI * 0.82, Math.PI * 0.18, true); ctx.stroke();
    ctx.fillStyle = '#FFE9A8';
    ctx.beginPath(); ctx.arc(6, -70, 4.4, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // 头（青面）
  sph(ctx, 0, -58, 10.6, 11, '#A8C6B4', '#7FA792', '#5B8170', INK, 1.5);
  // 乱发（蓬松，锯齿状）
  ctx.fillStyle = '#221A16';
  ctx.beginPath();
  ctx.moveTo(-11, -62);
  for (let k = 0; k <= 7; k++) {
    const a = Math.PI + k * (Math.PI / 7);
    ctx.lineTo(Math.cos(a) * 14, -62 + Math.sin(a) * 17 - (k % 2) * 5);
  }
  ctx.lineTo(11, -62); ctx.closePath(); ctx.fill();
  // 眼（赤金）
  ctx.fillStyle = '#FFE08A';
  ctx.beginPath(); ctx.arc(-4, -60, 2.6, 0, TAU); ctx.arc(4, -60, 2.6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#7A1A12';
  ctx.beginPath(); ctx.arc(-4, -60, 1.2, 0, TAU); ctx.arc(4, -60, 1.2, 0, TAU); ctx.fill();
  // 怒眉
  ctx.strokeStyle = '#221A16'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-8, -66); ctx.lineTo(-1.6, -63);
  ctx.moveTo(8, -66); ctx.lineTo(1.6, -63); ctx.stroke();
  // 张口 + 上下獠牙
  ctx.fillStyle = '#6E1E16';
  ctx.beginPath(); ctx.ellipse(0, -49, 5.4, 4.2, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#FFFDF2';
  ctx.beginPath();
  ctx.moveTo(-3.4, -52.4); ctx.lineTo(-2, -57); ctx.lineTo(-0.6, -52.4); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0.6, -52.4); ctx.lineTo(2, -57); ctx.lineTo(3.4, -52.4); ctx.closePath(); ctx.fill();
  // 九个骷髅项链（大、环在胸前，可数）
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, -36, 15, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * (0.16 + i * 0.085);
    const kx = Math.cos(a) * 15, ky = -36 + Math.sin(a) * 12;
    ctx.fillStyle = '#F4F0E2';
    ctx.beginPath(); ctx.arc(kx, ky, 4.6, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(70,58,40,0.65)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = '#3A3028';
    ctx.beginPath(); ctx.arc(kx - 1.4, ky - 0.6, 1, 0, TAU); ctx.arc(kx + 1.4, ky - 0.6, 1, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

function drawGuanyinCloud(ctx, x, y, t, s = 2.6) {
  // 祥云
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  for (const [dx, r] of [[-64, 26], [0, 36], [64, 26]]) {
    ctx.beginPath(); ctx.arc(x + dx, y + 6, r, 0, TAU); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(150,170,210,0.5)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const pg = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pg.hero = { body: 'guanyin' };
  drawHeroBody(ctx, pg, t);
  ctx.restore();
}

function drawMuzha(ctx, x, y, t, s = 2.4) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#C8A050';
  ctx.beginPath();
  ctx.moveTo(-11, 0); ctx.quadraticCurveTo(-13, -32, -6, -40);
  ctx.lineTo(6, -40); ctx.quadraticCurveTo(13, -32, 11, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  sph(ctx, 0, -48, 8.8, 9, '#FFE9D2', '#F2CBA8', '#CC9E7E', INK, 1.3);
  ctx.fillStyle = '#221C1E';
  ctx.beginPath(); ctx.arc(0, -54, 8.8, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.arc(0, -54, 2.6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-3.4, -48, 1.4, 0, TAU); ctx.arc(3.4, -48, 1.4, 0, TAU); ctx.fill();
  // 浑铁棍
  ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(13, 2); ctx.lineTo(15, -52); ctx.stroke();
  ctx.strokeStyle = '#8A8E98'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(15, -50); ctx.stroke();
  ctx.restore();
}

/* 名牌 / 气泡 */
function namePlate21(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(26,20,14,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble21(ctx, x, y, lines2, tailX) {
  ctx.save();
  ctx.font = `700 13px ${FONT}`;
  let w = 0;
  for (const l of lines2) w = Math.max(w, ctx.measureText(l).width);
  w += 26;
  const h = lines2.length * 18 + 18;
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(-w / 2 + 10, -h / 2);
  ctx.lineTo(w / 2 - 10, -h / 2);
  ctx.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + 10);
  ctx.lineTo(w / 2, h / 2 - 10);
  ctx.quadraticCurveTo(w / 2, h / 2, w / 2 - 10, h / 2);
  ctx.lineTo(-w / 2 + 10, h / 2);
  ctx.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - 10);
  ctx.lineTo(-w / 2, -h / 2 + 10);
  ctx.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + 10, -h / 2);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,251,240,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(130,90,40,0.78)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,251,240,0.94)'; ctx.fill();
  ctx.fillStyle = '#5A2E10';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* ---------------- 序幕：八百流沙界 · 河中妖怪 ---------------- */
function sceneRiver(ctx, t, prog) {
  // 浊黄河天（上暗下亮）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#3A3428');
  g.addColorStop(0.3, '#7A6840');
  g.addColorStop(0.56, '#C8A45C');
  g.addColorStop(1, '#2E2418');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 远岸沙洲剪影
  ctx.fillStyle = 'rgba(70,54,30,0.85)';
  ctx.beginPath();
  ctx.moveTo(0, 300);
  ctx.quadraticCurveTo(240, 268, 520, 296);
  ctx.quadraticCurveTo(820, 262, W, 300);
  ctx.lineTo(W, 330); ctx.lineTo(0, 330);
  ctx.closePath(); ctx.fill();

  // 河面（深浊，与天分辨明）
  const wg = ctx.createLinearGradient(0, 296, 0, H);
  wg.addColorStop(0, 'rgba(150,112,44,0.98)');
  wg.addColorStop(0.45, 'rgba(96,72,26,0.99)');
  wg.addColorStop(1, 'rgba(46,34,14,1)');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 296, W, H - 296);
  // 水面亮纹
  for (let i = 0; i < 16; i++) {
    const lx = ((i * 97 + t * 44) % (W + 140)) - 70;
    const ly = 312 + (i % 6) * 34;
    ctx.strokeStyle = `rgba(255,236,176,${0.12 + Math.sin(t * 1.6 + i) * 0.05})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.quadraticCurveTo(lx + 48, ly - 7, lx + 104, ly);
    ctx.stroke();
  }

  // 岸（左，师徒立足）
  ctx.fillStyle = '#6E5C38';
  ctx.beginPath();
  ctx.moveTo(0, 470); ctx.lineTo(0, 372);
  ctx.quadraticCurveTo(190, 360, 320, 424);
  ctx.lineTo(352, 470);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 岸边枯苇
  for (let k = 0; k < 4; k++) {
    const rx = 30 + k * 32, sw = Math.sin(t * 1.5 + k) * 7;
    ctx.strokeStyle = 'rgba(130,104,52,0.85)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(rx, 386); ctx.quadraticCurveTo(rx + sw * 0.5, 356, rx + sw, 328); ctx.stroke();
  }

  // 唐僧（左，惊退）
  ctx.save();
  ctx.translate(120, 452);
  ctx.scale(2.4, 2.4);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 悟空（中，掣棒戒备，朝右）
  ctx.save();
  ctx.translate(286, 448);
  ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: 0.26, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 八戒（岸上，惊看；已是徒弟）
  ctx.save();
  ctx.translate(206, 456);
  ctx.scale(2.2, 2.2);
  const pb2 = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb2.hero = { body: 'bajie' }; pb2.blink = 0;
  drawHeroBody(ctx, pb2, t);
  ctx.restore();

  // 名牌
  namePlate21(ctx, 120, 300, '唐僧', 'TANG MONK', 13);
  namePlate21(ctx, 206, 320, '猪八戒', 'BAJIE', 13);
  namePlate21(ctx, 288, 300, '孙悟空', 'SUN WUKONG', 13);
  bubble21(ctx, 292, 222, getLang() === 'zh' ? ['妖怪！看棒！'] : 'Demon — take that!', 288);

  // 「八百流沙界 · 三千弱水深」题板（右上）
  ctx.save();
  ctx.translate(830, 252);
  oRR(ctx, -132, -22, 264, 44, 6, 'rgba(20,16,10,0.86)', '#E8C45A', 2);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (getLang() === 'zh') {
    ctx.fillText('八百流沙界 · 三千弱水深', 0, -8);
    ctx.fillStyle = '#E8D8A8';
    ctx.font = `600 13px ${FONT}`;
    ctx.fillText('鹅毛飘不起 · 芦花定底沉', 0, 12);
  } else {
    ctx.fillText('800 li of shifting sand,', 0, -8);
    ctx.fillStyle = '#E8D8A8';
    ctx.font = `600 13px ${FONT}`;
    ctx.fillText('a feather sinks, a reed goes down', 0, 12);
  }
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  // 沉下去的鹅毛与芦花（说明弱水）
  for (let i = 0; i < 2; i++) {
    const sink = (t * 0.35 + i * 0.5) % 1;
    ctx.save();
    ctx.globalAlpha = 1 - sink * 0.8;
    ctx.translate(392 + i * 44, 316 + sink * 96);
    ctx.rotate(0.5 + i * 0.6 + sink * 1.6);
    if (i === 0) {
      ctx.fillStyle = 'rgba(252,248,236,0.92)';
      ctx.beginPath(); ctx.ellipse(0, 0, 9, 3.4, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(140,124,96,0.8)'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(11, 0); ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(206,182,132,0.9)';
      ctx.beginPath(); ctx.ellipse(0, 0, 11, 4, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(120,100,60,0.85)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(12, 0); ctx.stroke();
    }
    ctx.restore();
  }
  namePlate21(ctx, 396, 352, '鹅毛沉底', 'FEATHER SINKS', 12);

  // ── 河中妖怪（右，破水而出）
  const vx = 640, vy = 380;          // 水面处
  // 漩涡
  ctx.save();
  for (let k = 0; k < 5; k++) {
    const rr = 44 + k * 30;
    const a0 = t * (1.5 - k * 0.18) + k;
    ctx.strokeStyle = `rgba(38,28,10,${0.62 - k * 0.1})`;
    ctx.lineWidth = 12 - k * 1.6;
    ctx.beginPath(); ctx.ellipse(vx, vy, rr * 1.34, rr * 0.42, 0, a0, a0 + Math.PI * 1.3); ctx.stroke();
    ctx.strokeStyle = `rgba(255,224,150,${0.42 - k * 0.07})`;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(vx, vy, rr * 1.26, rr * 0.38, 0, a0, a0 + Math.PI * 1.1); ctx.stroke();
  }
  ctx.restore();
  // 破水浪花（左右两道弧形巨浪，不再用梯形水柱）
  for (const sd of [-1, 1]) {
    const wob = Math.sin(t * 2.4 + sd) * 10;
    ctx.fillStyle = 'rgba(214,178,104,0.92)';
    ctx.beginPath();
    ctx.moveTo(vx + sd * 26, vy + 10);
    ctx.quadraticCurveTo(vx + sd * (110 + wob), vy - 20, vx + sd * (96 + wob), vy - 96);
    ctx.quadraticCurveTo(vx + sd * (56 + wob * 0.4), vy - 46, vx + sd * 20, vy - 30);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(90,68,28,0.65)'; ctx.lineWidth = 2; ctx.stroke();
    // 浪尖白沫
    ctx.fillStyle = 'rgba(255,246,214,0.9)';
    for (let k = 0; k < 4; k++) {
      ctx.beginPath();
      ctx.arc(vx + sd * (96 + wob) + Math.sin(t * 4 + k) * 8, vy - 96 - k * 12 - ((t * 40 + k * 20) % 30), 6 - k, 0, TAU);
      ctx.fill();
    }
  }

  // 妖怪本体（比原来大、带手臂与宝杖、獠牙）
  drawRiverDemon(ctx, vx, vy, t, 2.2, true);
  namePlate21(ctx, 520, 322, '流沙河妖怪 · 项挂九骷髅', 'NINE SKULLS ROUND HIS NECK', 13);
  bubble21(ctx, 836, 318, getLang() === 'zh' ? ['过河的，留下做下酒菜！'] : 'Crossing my river? You are my supper!', 720);

  // 被吃取经人的头骨（半沉水面，明确只有三个）
  for (const [sx, sy, r] of [[420, 356, 9], [452, 372, 8], [396, 380, 7]]) {
    const yy = sy + Math.sin(t * 2 + sx) * 3;
    ctx.fillStyle = 'rgba(244,240,228,0.92)';
    ctx.beginPath(); ctx.arc(sx, yy, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(70,58,40,0.7)'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = '#3A3028';
    ctx.beginPath();
    ctx.arc(sx - r * 0.34, yy - r * 0.1, r * 0.22, 0, TAU);
    ctx.arc(sx + r * 0.34, yy - r * 0.1, r * 0.22, 0, TAU);
    ctx.fill();
  }

  // 风沙粒
  for (let i = 0; i < 26; i++) {
    const px = ((i * 131 + t * (70 + (i % 4) * 30)) % (W + 80)) - 40;
    const py = 100 + ((i * 71 + t * 30) % 220);
    ctx.fillStyle = `rgba(240,216,150,${0.16 + (i % 3) * 0.05})`;
    ctx.beginPath(); ctx.arc(px, py, 1.6 + (i % 3), 0, TAU); ctx.fill();
  }
}

/* ---------------- 结局幕：观音点化 · 沙僧拜师 ---------------- */
function sceneShou(ctx, t, prog) {
  // 明净天光（浊河转清）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E2A52');
  g.addColorStop(0.34, '#5E7AB0');
  g.addColorStop(0.62, '#E8D8A8');
  g.addColorStop(1, '#2A2418');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 结局幕底部被统计条盖住 → 整幅画面上移 74px（关键动作必须在统计条之上）
  ctx.save();
  ctx.translate(0, -74);

  // 佛光柱（云端落向河心）
  const lg = ctx.createLinearGradient(0, 0, 0, 330);
  lg.addColorStop(0, 'rgba(255,250,220,0)');
  lg.addColorStop(0.4, `rgba(255,246,206,${0.38 + Math.sin(t * 1.6) * 0.1})`);
  lg.addColorStop(1, 'rgba(255,232,170,0.4)');
  ctx.fillStyle = lg;
  ctx.beginPath();
  ctx.moveTo(610, 0); ctx.lineTo(790, 0); ctx.lineTo(850, 330); ctx.lineTo(552, 330);
  ctx.closePath(); ctx.fill();

  // 河面（已清：碧色）
  const wtop = 330;
  const wg = ctx.createLinearGradient(0, wtop, 0, H);
  wg.addColorStop(0, 'rgba(120,190,206,0.98)');
  wg.addColorStop(0.4, 'rgba(56,124,150,0.99)');
  wg.addColorStop(1, 'rgba(20,54,74,1)');
  ctx.fillStyle = wg;
  ctx.fillRect(0, wtop, W, H - wtop);
  ctx.strokeStyle = 'rgba(226,250,255,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, wtop); ctx.lineTo(W, wtop); ctx.stroke();
  for (let i = 0; i < 18; i++) {
    const lx = ((i * 83 + t * 34) % (W + 140)) - 70;
    const ly = wtop + 20 + (i % 6) * 26;
    ctx.strokeStyle = `rgba(226,250,255,${0.14 + Math.sin(t * 1.6 + i) * 0.05})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.quadraticCurveTo(lx + 44, ly - 6, lx + 104, ly);
    ctx.stroke();
  }

  // 左岸（沙洲，师徒立足）
  ctx.fillStyle = '#6E6048';
  ctx.beginPath();
  ctx.moveTo(0, 470); ctx.lineTo(0, 350);
  ctx.quadraticCurveTo(150, 338, 250, 400);
  ctx.lineTo(280, 470);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();

  // 唐僧（左，合十）
  ctx.save();
  ctx.translate(84, 452);
  ctx.scale(2.3, 2.3);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 八戒（左，扛耙观望）
  ctx.save();
  ctx.translate(196, 452);
  ctx.scale(2.3, 2.3);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();

  // 悟空（中左岸，收棒而立，不持棒）
  ctx.save();
  ctx.translate(310, 448);
  ctx.scale(2.3, 2.3);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // ── 沙僧：跪在沙滩/浅水，低头皈依
  ctx.save();
  ctx.translate(470, 470);
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath(); ctx.ellipse(0, 2, 62, 12, 0, 0, TAU); ctx.fill();
  ctx.rotate(-0.62);                 // 整个人前倾跪伏
  ctx.translate(0, 18);
  drawRiverDemon(ctx, 0, 0, t, 2.4, false);
  ctx.restore();
  // 跪姿光（皈依）
  const kg = ctx.createRadialGradient(470, 400, 12, 470, 400, 160);
  kg.addColorStop(0, `rgba(210,240,255,${0.3 + Math.sin(t * 2) * 0.08})`);
  kg.addColorStop(1, 'rgba(190,230,255,0)');
  ctx.fillStyle = kg;
  ctx.fillRect(310, 240, 320, 320);

  // ── 九骷髅法船（漂浮在碧水上，船中红葫芦，佛光）
  ctx.save();
  const bx = 644, by = wtop + 104 + Math.sin(t * 1.5) * 6;
  ctx.translate(bx, by);
  ctx.scale(1.15, 1.15);
  ctx.rotate(Math.sin(t * 1.2) * 0.03);
  // 船身倒影
  ctx.fillStyle = 'rgba(10,40,54,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 34, 118, 16, 0, 0, TAU); ctx.fill();
  // 筏身（木色）
  ctx.fillStyle = '#7A5A34';
  ctx.beginPath();
  ctx.moveTo(-104, 0); ctx.quadraticCurveTo(0, 34, 104, 0);
  ctx.quadraticCurveTo(0, 18, -104, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 九个骷髅（大、可数）
  for (let i = 0; i < 9; i++) {
    const kx = -88 + i * 22;
    ctx.fillStyle = '#F6F2E6';
    ctx.beginPath(); ctx.arc(kx, -12, 11, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(70,58,40,0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = '#3A3028';
    ctx.beginPath();
    ctx.arc(kx - 3.4, -14, 2.4, 0, TAU); ctx.arc(kx + 3.4, -14, 2.4, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(kx, -5, 2.2, 1.6, 0, 0, TAU); ctx.fill();
  }
  // 红葫芦（船心，放光）
  const gg = ctx.createRadialGradient(0, -34, 6, 0, -34, 86);
  gg.addColorStop(0, `rgba(255,226,150,${0.55 + Math.sin(t * 2.4) * 0.12})`);
  gg.addColorStop(1, 'rgba(255,196,110,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(0, -34, 86, 0, TAU); ctx.fill();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.arc(0, -26, 18, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -50, 12, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, -26, 18, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -50, 12, 0, TAU); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.ellipse(0, -38, 12, 4, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#8A6A3A';
  ctx.fillRect(-3, -66, 6, 6);
  ctx.restore();

  // ── 观音（云端）+ 木叉（惠岸行者，捧红葫芦）
  drawGuanyinCloud(ctx, 856, 430, t, 1.4);
  drawMuzha(ctx, 962, 462, t, 1.3);
  namePlate21(ctx, 856, 356, '观音菩萨', 'GUANYIN', 13);
  namePlate21(ctx, 962, 404, '木叉 · 惠岸行者', 'MUCHA', 13);
  bubble21(ctx, 660, 268, getLang() === 'zh'
    ? ['我师父早已替你受戒，', '教你在流沙河等取经人。']
    : ['My master gave you precepts —', 'wait here for the pilgrim.'], 830);

  // 名牌
  namePlate21(ctx, 84, 344, '唐僧', 'TANG MONK', 13);
  namePlate21(ctx, 196, 350, '猪八戒', 'BAJIE', 13);
  namePlate21(ctx, 310, 344, '孙悟空', 'SUN WUKONG', 13);
  namePlate21(ctx, 470, 372, '妖怪 → 沙悟净', 'DEMON → WUJING', 13);
  bubble21(ctx, 400, 300, getLang() === 'zh' ? ['弟子愿皈依！'] : 'I take refuge!', 456);
  // 法名牌（落发剃度）
  ctx.save();
  ctx.translate(212, 306);
  oRR(ctx, -78, -16, 156, 32, 5, 'rgba(255,248,226,0.95)', '#B8742E', 2.2);
  ctx.fillStyle = '#8A2A12';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '落发剃度 · 法名沙悟净' : 'SHORN — NAMED WUJING', 0, 1);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  // 法船说明牌（九骷髅 + 红葫芦）
  bubble21(ctx, 604, 306, getLang() === 'zh'
    ? ['九个骷髅结筏，', '红葫芦放当中 → 法船']
    : ['Nine skulls lashed into a raft,', 'the red gourd in the midst: a dharma boat'], 640);

  ctx.restore();

  // 金屑
  for (let i = 0; i < 28; i++) {
    const ph = (t * 0.34 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, 30 + ((i * 149) % (W - 60)) + Math.sin(t + i) * 12, 16 + ph * 330, 2.6 + (i % 3), i % 2 ? '#FFF2C8' : '#D8F4FF');
    ctx.restore();
  }
}

export const art = {
  ...SEA,
  name: 'liusha',
  staticTiles: true,
  drawBackground: drawLiushaBg,
  drawEntities,
  scenes: {
    ...SEA.scenes,
    river: sceneRiver,
    shou: sceneShou,
  },
};
