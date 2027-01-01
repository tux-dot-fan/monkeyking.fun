// ============================================================
//  levels/l65/art.js —— 58-1 · 如来辨真假（theme: zhenjia，基于 l64 liuer 派生）
//  第58回：真假猴王打到西天，如来道破六耳猕猴，悟空一棒打杀
//  终点「如来金莲」（goalKind: tathagata）
//  两幕：灵山辨伪 / 六耳现形
// ============================================================
import { art as LE } from '../l64/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';

/* ---------------- 如来佛祖（莲台金身） ---------------- */
export function drawTathagata(ctx, x, y, t, s = 2.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 莲台
  ctx.fillStyle = '#F2E8D8';
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.ellipse(i * 30, 0, 26, 13, i * 0.12, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#C8A0A8'; ctx.lineWidth = 1.6; ctx.stroke();
  }
  // 金身（袈裟）
  const rg = ctx.createLinearGradient(0, -110, 0, -10);
  rg.addColorStop(0, '#F2CE6E'); rg.addColorStop(0.5, '#D8A03A'); rg.addColorStop(1, '#9A6E1E');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-40, -12); ctx.quadraticCurveTo(-48, -84, -22, -112);
  ctx.lineTo(22, -112); ctx.quadraticCurveTo(48, -84, 40, -12);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 袈裟格纹
  ctx.strokeStyle = 'rgba(160,60,40,0.5)'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-34 + i * 4, -30 - i * 22);
    ctx.lineTo(34 - i * 4, -30 - i * 22);
    ctx.stroke();
  }
  // 头
  sph(ctx, 0, -134, 26, 28, '#FFE8C4', '#F6D8A8', '#D8B488', INK, 2.2);
  // 螺髻（头顶发髻团）
  ctx.fillStyle = '#2E2018';
  ctx.beginPath(); ctx.arc(0, -156, 18, Math.PI, 0); ctx.fill();
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.arc(i * 8, -158 - (i % 2 ? 0 : 5), 6, 0, TAU); ctx.fill();
  }
  // 白毫 / 眼 / 唇
  ctx.fillStyle = '#FFF8E0';
  ctx.beginPath(); ctx.arc(0, -146, 4.4, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#3A2A20'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-13, -136); ctx.lineTo(-5, -136);
  ctx.moveTo(5, -136); ctx.lineTo(13, -136);
  ctx.stroke();
  ctx.strokeStyle = '#B85A4A'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(0, -122, 8, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // 长耳垂
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#FFE0BC';
    ctx.beginPath(); ctx.ellipse(sd * 26, -132, 6, 20, sd * 0.2, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  }
  // 光背（三层圆光）
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = `rgba(255,240,170,${0.42 - i * 0.1 + Math.sin(t * 1.6 + i) * 0.1})`;
    ctx.lineWidth = 8 - i * 2;
    ctx.beginPath(); ctx.arc(0, -134, 52 + i * 22, 0, TAU); ctx.stroke();
  }
  // 手（结印）
  ctx.fillStyle = '#FFE0BC';
  ctx.beginPath(); ctx.ellipse(26, -60, 12, 9, 0.3, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.restore();
}

/* ---------------- 金钵（扣住六耳猕猴） ---------------- */
export function drawGoldenBowl(ctx, x, y, t, s = 1) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.6) * 3);
  // 钵光
  const g = ctx.createRadialGradient(0, -30, 10, 0, -30, 130);
  g.addColorStop(0, `rgba(255,248,190,${0.5 + Math.sin(t * 2.4) * 0.12})`);
  g.addColorStop(1, 'rgba(255,220,110,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, -30, 130, 0, TAU); ctx.fill();
  // 钵（倒扣，金）
  const bg = ctx.createLinearGradient(-70, -90, 70, 20);
  bg.addColorStop(0, '#F6D678'); bg.addColorStop(0.5, '#D8A83A'); bg.addColorStop(1, '#9A6E1E');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-74, 6);
  ctx.quadraticCurveTo(-70, -84, 0, -88);
  ctx.quadraticCurveTo(70, -84, 74, 6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 钵沿
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.ellipse(0, 6, 76, 14, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 钵顶钮
  ctx.fillStyle = '#F2D060';
  ctx.beginPath(); ctx.ellipse(0, -88, 14, 8, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 莲瓣纹
  ctx.strokeStyle = 'rgba(140,96,20,0.55)'; ctx.lineWidth = 2.4;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.arc(i * 22, -30, 20, 0.25 * Math.PI, 0.75 * Math.PI);
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 背景：灵山（金云 + 佛光） ---------------- */
function drawLingshanBg(ctx, t, camX) {
  LE.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(48,32,58,0.7)');
  g.addColorStop(0.5, 'rgba(120,86,64,0.5)');
  g.addColorStop(1, 'rgba(30,18,20,0.74)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 佛光（从上方洒下的金柱）
  for (let i = 0; i < 4; i++) {
    const px = ((i * 300 - camX * 0.4) % (W + 300) + W + 300) % (W + 300) - 150;
    const gg = ctx.createLinearGradient(px, 0, px, H);
    gg.addColorStop(0, `rgba(255,236,160,${0.16 + Math.sin(t * 1.2 + i) * 0.05})`);
    gg.addColorStop(1, 'rgba(255,214,110,0)');
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.moveTo(px - 40, 0); ctx.lineTo(px + 40, 0);
    ctx.lineTo(px + 150, H); ctx.lineTo(px - 130, H);
    ctx.closePath(); ctx.fill();
  }
  // 金云
  for (let i = 0; i < 5; i++) {
    const px = ((i * 250 - camX * 0.3) % (W + 250) + W + 250) % (W + 250) - 120;
    ctx.fillStyle = `rgba(255,240,200,${0.2 + (i % 2) * 0.06})`;
    ctx.beginPath();
    ctx.ellipse(px, 300 + (i % 3) * 44 + Math.sin(t * 0.8 + i) * 8, 110, 26, 0, 0, TAU);
    ctx.fill();
  }
}

/* ---------------- 终点：如来金莲（goalKind: tathagata） ---------------- */
function drawTathagataGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  // 大圆光
  const gl = ctx.createRadialGradient(cx, by - 300, 40, cx, by - 300, 460);
  gl.addColorStop(0, `rgba(255,246,200,${0.3 + Math.sin(t * 1.6) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,224,130,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 480, by - 760, 960, 800);

  // 如来（中）
  ctx.save();
  ctx.translate(cx, by - 10);
  drawTathagata(ctx, 0, 0, t, 2.5);
  ctx.restore();
  // 金钵（扣在右侧，六耳猕猴在下面）
  drawGoldenBowl(ctx, cx + 210, by - 90, t, 1.15);
  // 钵下露出的猴脚/尾
  ctx.strokeStyle = '#B8863A'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + 210, by - 76);
  ctx.quadraticCurveTo(cx + 250 + Math.sin(t * 3) * 8, by - 54, cx + 232, by - 24);
  ctx.stroke();

  // 真悟空（左，举棒）
  ctx.save();
  ctx.translate(cx - 220, by);
  ctx.scale(2.2, 2.2);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 1.4) % 1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 「六耳猕猴」名牌（在钵上）
  oRR(ctx, cx + 120, by - 260, 180, 40, 6, 'rgba(20,14,10,0.72)', '#E8C45A', 2.2);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 19px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('六耳猕猴', cx + 210, by - 240);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 240 + (i * 61) % 480, by - 30 - ph * 540, 2.8 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'tathagata') {
    LE.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  LE.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawTathagataGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：灵山辨伪 ---------------- */
function sceneJudge(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1E3A');
  g.addColorStop(0.36, '#4A3454');
  g.addColorStop(0.72, '#C09A6E');
  g.addColorStop(1, '#18101C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 金云
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = `rgba(255,240,200,${0.18 + (i % 2) * 0.06})`;
    ctx.beginPath();
    ctx.ellipse(120 + i * 260, 240 + (i % 3) * 40 + Math.sin(t * 0.9 + i) * 8, 130, 30, 0, 0, TAU);
    ctx.fill();
  }
  // 佛光柱
  for (let i = 0; i < 3; i++) {
    const gg = ctx.createLinearGradient(520 + i * 40, 0, 520 + i * 40, H);
    gg.addColorStop(0, 'rgba(255,236,160,0.2)');
    gg.addColorStop(1, 'rgba(255,214,110,0)');
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.moveTo(460 + i * 60, 0); ctx.lineTo(540 + i * 60, 0);
    ctx.lineTo(660 + i * 60, H); ctx.lineTo(380 + i * 60, H);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#2A2028';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#46343A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 如来（中，坐莲台）
  ctx.save();
  ctx.translate(560, 452);
  drawTathagata(ctx, 0, 0, t, 2.6);
  ctx.restore();
  // 莲台下的云
  ctx.fillStyle = 'rgba(244,250,255,0.92)';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.ellipse(380 + i * 90, 464 + Math.sin(t * 0.9 + i) * 5, 54, 22, 0, 0, TAU);
    ctx.fill();
  }

  // 两个猴王（左下，打作一团）
  ctx.save();
  ctx.translate(200, 470); ctx.scale(2.1, 2.1);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 1.5) % 1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  ctx.save();
  ctx.translate(330, 470); ctx.scale(2.1, 2.1);
  const pm2 = pose({ animT: t, onGround: true, attackT: (t * 1.5 + 0.5) % 1, forceAng: -1 });
  pm2.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm2, t);
  ctx.restore();
  // 交击火花
  ctx.save();
  ctx.translate(266, 350);
  const k = 0.6 + Math.abs(Math.sin(t * 5)) * 0.5;
  ctx.strokeStyle = `rgba(255,246,190,${0.7 * k})`;
  ctx.lineWidth = 6;
  for (let i = 0; i < 6; i++) {
    const a = i * (Math.PI / 3) + t * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 14, Math.sin(a) * 14);
    ctx.lineTo(Math.cos(a) * (40 * k), Math.sin(a) * (40 * k));
    ctx.stroke();
  }
  ctx.restore();

  // 如来说法话泡（右上）
  ctx.save();
  ctx.translate(790, 150);
  oRR(ctx, -150, -36, 300, 72, 14, 'rgba(255,250,226,0.95)', '#B08A2A', 2.4);
  ctx.beginPath();
  ctx.moveTo(-60, 32); ctx.lineTo(-84, 54); ctx.lineTo(-34, 32);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,226,0.95)'; ctx.fill();
  ctx.fillStyle = '#3A2A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('汝等俱是一心，且看二心竞斗而来', 0, -13);
  ctx.fillText('那假的是六耳猕猴', 0, 13);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.36 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：六耳现形 ---------------- */
function sceneReveal(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1E3A');
  g.addColorStop(0.36, '#543C5A');
  g.addColorStop(0.72, '#CAA070');
  g.addColorStop(1, '#18101C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#2A2028';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#46343A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 如来（左后，坐莲台）
  ctx.save();
  ctx.translate(280, 430);
  drawTathagata(ctx, 0, 0, t, 2.2);
  ctx.restore();

  // 金钵（中，飞到六耳猕猴上方/扣住）
  drawGoldenBowl(ctx, 620, 400, t, 1.35);
  // 钵下伏地的六耳猕猴（只露身与耳）
  ctx.save();
  ctx.translate(620, 452);
  ctx.scale(2.0, 2.0);
  ctx.rotate(1.45);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: false, staff: false, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 六耳（三只耳）标出
  ctx.fillStyle = '#C89A6A';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(660 + i * 12, 452, 7, 10, 0.4, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  }

  // 悟空（右，举棒要打）
  ctx.save();
  ctx.translate(900, 470);
  ctx.scale(2.4, 2.4);
  const pm2 = pose({ animT: t, onGround: true, attackT: (t * 1.4) % 1, forceAng: -1 });
  pm2.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm2, t);
  ctx.restore();

  // 如来的话泡
  ctx.save();
  ctx.translate(360, 140);
  oRR(ctx, -150, -34, 300, 68, 14, 'rgba(255,250,226,0.95)', '#B08A2A', 2.4);
  ctx.beginPath();
  ctx.moveTo(60, 30); ctx.lineTo(84, 52); ctx.lineTo(36, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,226,0.95)'; ctx.fill();
  ctx.fillStyle = '#3A2A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这妖名唤六耳猕猴，善聆音察理', 0, -12);
  ctx.fillText('悟空，你自拿去罢', 0, 12);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.38 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

export const art = {
  ...LE,
  name: 'zhenjia',
  staticTiles: true,
  drawBackground: drawLingshanBg,
  drawEntities,
  scenes: {
    ...LE.scenes,
    judge: sceneJudge,
    reveal: sceneReveal,
  },
};
