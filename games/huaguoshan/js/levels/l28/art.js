// ============================================================
//  levels/l28/art.js —— 28-2 · 百花羞（theme: bohua，基于 l27 heisong 派生）
//  波月洞后院：石室 + 百花（公主所植）；终点「公主递家书」（goalKind: princess）
//  两幕：洞中相见 / 后门送别
// ============================================================
import { art as HS, drawHuangpao } from '../l27/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 背景：石壁 + 洞中百花 ---------------- */
function drawBohuaBg(ctx, t, camX) {
  HS.drawBackground(ctx, t, camX);
  // 洞内暖光（比黑松林亮一档）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(40,50,58,0.4)');
  g.addColorStop(0.5, 'rgba(90,96,80,0.22)');
  g.addColorStop(1, 'rgba(30,36,30,0.44)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 石壁（视差 0.4）
  const wx = ((-camX * 0.4) % 900 + 900) % 900 - 180;
  ctx.save();
  ctx.translate(wx, 0);
  ctx.fillStyle = 'rgba(58,68,66,0.8)';
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.quadraticCurveTo(120, 250, 260, 330);
  ctx.quadraticCurveTo(420, 220, 560, 360);
  ctx.quadraticCurveTo(700, 300, 900, 420);
  ctx.lineTo(900, 470); ctx.lineTo(0, 470);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,28,26,0.7)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  // 洞中百花（公主手植，沿地面）
  for (let i = 0; i < 16; i++) {
    const fx = ((i * 97 - camX * 0.85) % (W + 120) + W + 120) % (W + 120) - 60;
    const fy = 448 + (i % 3) * 10;
    const sway = Math.sin(t * 1.4 + i * 0.8) * 5;
    const col = ['#F2A0B8', '#FFD86A', '#C8A0F2', '#FF9A6A'][i % 4];
    ctx.strokeStyle = '#3A6A48'; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(fx, fy + 22);
    ctx.quadraticCurveTo(fx + sway * 0.5, fy + 8, fx + sway, fy - 6);
    ctx.stroke();
    ctx.fillStyle = col;
    for (let k = 0; k < 5; k++) {
      const a = t * 0.4 + k * (TAU / 5) + i;
      ctx.beginPath();
      ctx.ellipse(fx + sway + Math.cos(a) * 5.4, fy - 8 + Math.sin(a) * 5.4, 4, 3, a, 0, TAU);
      ctx.fill();
    }
    ctx.fillStyle = '#FFE066';
    ctx.beginPath(); ctx.arc(fx + sway, fy - 8, 2.8, 0, TAU); ctx.fill();
  }
  // 花瓣飘落
  for (let i = 0; i < 14; i++) {
    const px = ((i * 113 - camX * 0.6 + Math.sin(t * 0.9 + i) * 22) % (W + 60) + W + 60) % (W + 60) - 30;
    const py = ((i * 71 + t * (22 + (i % 4) * 8)) % (H + 20)) - 10;
    ctx.save();
    ctx.translate(px, py); ctx.rotate(t * 1.6 + i);
    ctx.globalAlpha = 0.65;
    ctx.fillStyle = ['#F2A0B8', '#FFD8E2', '#E8A0C8'][i % 3];
    ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 公主（百花羞） ---------------- */
export function drawPrincess(ctx, x, y, t, s = 2.6, withLetter = true) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.5) * 0.7);
  // 宫装（藕荷 + 金缘）
  const rg = ctx.createLinearGradient(0, -44, 0, 0);
  rg.addColorStop(0, '#E4CDE8'); rg.addColorStop(0.6, '#B79AC8'); rg.addColorStop(1, '#7E5E94');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-11, 0); ctx.quadraticCurveTo(-15, -30, -6, -42);
  ctx.lineTo(6, -42); ctx.quadraticCurveTo(15, -30, 11, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 披帛
  ctx.strokeStyle = 'rgba(255,246,250,0.85)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-10, -38); ctx.quadraticCurveTo(0, -26, 10, -38); ctx.stroke();
  // 金缘裙摆
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(-11, -4); ctx.quadraticCurveTo(0, 2, 11, -4); ctx.stroke();
  // 头（花冠）
  sph(ctx, 0, -52, 9, 9.4, '#FFF0E6', '#F8D8C6', '#E0B8A6', INK, 1.4);
  ctx.fillStyle = '#241C20';
  ctx.beginPath(); ctx.arc(0, -58, 9.2, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(-8.4, -60, 4.4, 0, TAU); ctx.arc(8.4, -60, 4.4, 0, TAU); ctx.fill();
  // 花冠（几朵小花）
  const cols = ['#FF9AB4', '#FFD86A', '#C8A0F2', '#FF9A6A'];
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI * 0.86 + i * (Math.PI * 0.18);
    ctx.fillStyle = cols[i % 4];
    ctx.beginPath();
    ctx.arc(Math.cos(a) * 9.6, -62 + Math.sin(a) * 7.4, 3.4, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.arc(0, -70, 3, 0, TAU); ctx.fill();
  // 眉目（含愁）
  ctx.strokeStyle = '#4A3A3A'; ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-6.4, -55); ctx.quadraticCurveTo(-4, -57.4, -1.6, -55);
  ctx.moveTo(6.4, -55); ctx.quadraticCurveTo(4, -57.4, 1.6, -55);
  ctx.stroke();
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-4, -52, 1.5, 0, TAU); ctx.arc(4, -52, 1.5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.ellipse(0, -46.4, 2.2, 1.2, 0, 0, TAU); ctx.fill();
  // 泪
  ctx.fillStyle = 'rgba(190,232,255,0.9)';
  ctx.beginPath(); ctx.arc(-5.4, -48, 1.5, 0, TAU); ctx.fill();
  // 手捧家书
  if (withLetter) {
    ctx.save();
    ctx.translate(13, -28);
    ctx.rotate(-0.16);
    oRR(ctx, -10, -7, 20, 14, 2, '#FBF3DA', '#B8742E', 1.4);
    ctx.fillStyle = 'rgba(40,26,20,0.6)';
    ctx.fillRect(-6, -3, 12, 1.4); ctx.fillRect(-6, 0, 9, 1.4);
    ctx.restore();
    // 双手
    ctx.fillStyle = '#FFF0E6';
    ctx.beginPath(); ctx.arc(10, -24, 3.2, 0, TAU); ctx.arc(17, -28, 3.2, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 终点：公主递家书（goalKind: princess） ---------------- */
function drawPrincessGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 300 || x + w < -300) return;
  const cx = x + w / 2, by = y + h;
  // 柔光（洞中一线天光）
  const gl = ctx.createRadialGradient(cx, by - 130, 10, cx, by - 130, 220);
  gl.addColorStop(0, `rgba(255,236,214,${0.28 + Math.sin(t * 2) * 0.07})`);
  gl.addColorStop(1, 'rgba(255,220,190,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 240, by - 350, 480, 390);
  // 石阶
  ctx.fillStyle = '#3A443E';
  for (let i = 0; i < 2; i++) ctx.fillRect(cx - 70 - i * 14, by - 14 + i * 7, 150 + i * 28, 7);
  drawPrincess(ctx, cx, by - 14, t, 3.0, true);
  // 家书上的微光（提示目标）
  ctx.save();
  ctx.globalAlpha = 0.6 + Math.sin(t * 3) * 0.2;
  const lg = ctx.createRadialGradient(cx + 44, by - 100, 2, cx + 44, by - 100, 44);
  lg.addColorStop(0, 'rgba(255,246,200,0.9)');
  lg.addColorStop(1, 'rgba(255,230,150,0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.arc(cx + 44, by - 100, 44, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.beginPath(); ctx.ellipse(cx, by + 2, 46, 9, 0, 0, TAU); ctx.fill();
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'princess') {
    HS.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  HS.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 300 || e.x > cam + W + 300) continue;
    drawPrincessGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：洞中相见 ---------------- */
function sceneMeet(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A222C');
  g.addColorStop(0.34, '#33404A');
  g.addColorStop(0.68, '#4A5A52');
  g.addColorStop(1, '#141C18');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 洞内石壁
  ctx.fillStyle = '#222E2A';
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 210);
  ctx.quadraticCurveTo(W * 0.5, 140, 0, 220);
  ctx.closePath(); ctx.fill();
  // 地面
  ctx.fillStyle = '#1A2420';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2C3A34';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 洞中花丛
  for (let i = 0; i < 10; i++) {
    const fx = 520 + i * 42;
    const sway = Math.sin(t * 1.4 + i) * 5;
    ctx.strokeStyle = '#3A6A48'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(fx, 470); ctx.quadraticCurveTo(fx + sway * 0.5, 436, fx + sway, 410); ctx.stroke();
    ctx.fillStyle = ['#F2A0B8', '#FFD86A', '#C8A0F2'][i % 3];
    for (let k = 0; k < 5; k++) {
      const a = k * (TAU / 5) + i;
      ctx.beginPath();
      ctx.ellipse(fx + sway + Math.cos(a) * 7, 404 + Math.sin(a) * 7, 5.4, 4, a, 0, TAU);
      ctx.fill();
    }
    ctx.fillStyle = '#FFE066';
    ctx.beginPath(); ctx.arc(fx + sway, 404, 3.4, 0, TAU); ctx.fill();
  }

  // 公主（中右，合掌相求）
  drawPrincess(ctx, 640, 470, t, 2.8, true);

  // 唐僧（左，被松了绑，惊喜）
  ctx.save();
  ctx.translate(300, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 落地的绳索
  ctx.strokeStyle = '#E0C070'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(250, 466); ctx.bezierCurveTo(280, 452, 300, 470, 334, 462);
  ctx.stroke();

  // 公主的话泡
  ctx.save();
  ctx.translate(500, 240);
  oRR(ctx, -132, -46, 264, 78, 14, 'rgba(255,250,246,0.94)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(56, 30); ctx.lineTo(82, 56); ctx.lineTo(32, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,246,0.94)'; ctx.fill();
  ctx.fillStyle = '#3A2434';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('长老莫怕，我本宝象国三公主', 0, -16);
  ctx.fillText('这信烦你带到父王面前', 0, 12);
  ctx.restore();

  ctx.restore();

  // 花瓣
  for (let i = 0; i < 16; i++) {
    const px = (i * 73 + t * (24 + (i % 4) * 10)) % W;
    const py = (i * 111 + t * (26 + (i % 3) * 12)) % (H - 100);
    ctx.save();
    ctx.translate(px, py); ctx.rotate(t * 1.7 + i);
    ctx.globalAlpha = 0.6;
    ctx.fillStyle = ['#F2A0B8', '#FFD8E2', '#E8A0C8'][i % 3];
    ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 结局幕：后门送别 ---------------- */
function sceneEscape(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E2A44');
  g.addColorStop(0.34, '#4A5A6E');
  g.addColorStop(0.66, '#B8A48C');
  g.addColorStop(1, '#181E1A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远山
  ctx.fillStyle = 'rgba(36,44,48,0.82)';
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.quadraticCurveTo(240, 250, 490, 334);
  ctx.quadraticCurveTo(720, 258, W, 340);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  // 地面
  ctx.fillStyle = '#222A26';
  ctx.fillRect(0, 330, W, H - 330);
  ctx.fillStyle = '#33403A';
  ctx.fillRect(0, 330, W, 6);

  ctx.save();
  ctx.translate(0, -74);

  // 后门（石拱 + 木门半开，缝隙透光）
  ctx.save();
  ctx.translate(170, 330);
  ctx.fillStyle = '#3A443E';
  ctx.beginPath();
  ctx.moveTo(-110, 0); ctx.lineTo(-110, -150);
  ctx.quadraticCurveTo(-40, -216, 30, -150);
  ctx.lineTo(30, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 门缝透光
  ctx.fillStyle = `rgba(255,238,180,${0.5 + Math.sin(t * 2) * 0.12})`;
  ctx.beginPath();
  ctx.moveTo(6, -140); ctx.lineTo(26, -150); ctx.lineTo(30, 0); ctx.lineTo(6, 0);
  ctx.closePath(); ctx.fill();
  // 门板
  ctx.fillStyle = '#5A4228';
  ctx.beginPath();
  ctx.moveTo(-106, -146); ctx.quadraticCurveTo(-40, -206, 6, -146);
  ctx.lineTo(6, 0); ctx.lineTo(-106, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();

  // 公主（左，送至门口，挥手）
  drawPrincess(ctx, 300, 470, t, 2.6, false);

  // 唐僧（中，拱手辞别、怀中抱家书）
  ctx.save();
  ctx.translate(520, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 怀中的家书
  ctx.save();
  ctx.translate(548, 396);
  ctx.rotate(0.14);
  oRR(ctx, -14, -10, 28, 20, 3, '#FBF3DA', '#B8742E', 1.6);
  ctx.fillStyle = 'rgba(40,26,20,0.6)';
  ctx.fillRect(-9, -4, 18, 1.6); ctx.fillRect(-9, 0, 13, 1.6);
  ctx.restore();

  // 远处山道（西去路）
  ctx.strokeStyle = 'rgba(180,168,140,0.5)'; ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(640, 336);
  ctx.quadraticCurveTo(760, 320, 900, 330);
  ctx.stroke();
  // 远处灯笼（洞门方向的两点火光，表示洞还在身后）
  for (const lx of [880, 940]) {
    const lg = ctx.createRadialGradient(lx, 300, 4, lx, 300, 70);
    lg.addColorStop(0, `rgba(255,196,110,${0.6 + Math.sin(t * 3 + lx) * 0.12})`);
    lg.addColorStop(1, 'rgba(255,140,60,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(lx, 300, 70, 0, TAU); ctx.fill();
    ctx.fillStyle = '#D8342C';
    ctx.beginPath(); ctx.ellipse(lx, 300, 9, 12, 0, 0, TAU); ctx.fill();
  }

  ctx.restore();

  // 花瓣
  for (let i = 0; i < 18; i++) {
    const px = (i * 79 + t * (26 + (i % 4) * 10)) % W;
    const py = (i * 101 + t * (24 + (i % 3) * 12)) % (H - 120);
    ctx.save();
    ctx.translate(px, py); ctx.rotate(t * 1.5 + i);
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = ['#F2A0B8', '#FFD8E2'][i % 2];
    ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

export const art = {
  ...HS,
  name: 'bohua',
  staticTiles: true,
  drawBackground: drawBohuaBg,
  drawEntities,
  scenes: {
    ...HS.scenes,
    meet: sceneMeet,
    escape: sceneEscape,
  },
};
