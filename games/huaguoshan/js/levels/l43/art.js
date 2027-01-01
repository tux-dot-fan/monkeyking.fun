// ============================================================
//  levels/l43/art.js —— 41-1 · 三昧真火（theme: huoyan，基于 l42 haoshan 派生）
//  第41回：红孩儿喷三昧真火，四海龙王降雨反助火势
//  终点「三昧真火」（goalKind: fire）
//  两幕：火烧悟空 / 龙王降雨火更旺
// ============================================================
import { art as HS, drawRedBoy } from '../l42/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 火焰（可复用） ---------------- */
export function drawFlame(ctx, x, y, w, h, t, seed = 0, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const layers = [
    ['rgba(255,90,30,0.9)', 1.0],
    ['rgba(255,150,40,0.9)', 0.72],
    ['rgba(255,224,120,0.95)', 0.44],
    ['rgba(255,255,230,0.9)', 0.2],
  ];
  for (const [col, k] of layers) {
    ctx.fillStyle = col;
    const ww = w * k, hh = h * k;
    const sway = Math.sin(t * 5 + seed) * ww * 0.14;
    ctx.beginPath();
    ctx.moveTo(x - ww * 0.5, y);
    ctx.quadraticCurveTo(x - ww * 0.42, y - hh * 0.5, x + sway * 0.4, y - hh);
    ctx.quadraticCurveTo(x + ww * 0.42, y - hh * 0.5, x + ww * 0.5, y);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 背景：火海枯松涧 ---------------- */
function drawHuoyanBg(ctx, t, camX) {
  HS.drawBackground(ctx, t, camX);
  // 火光压色（暖红）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(120,30,10,0.4)');
  g.addColorStop(0.5, 'rgba(200,80,30,0.26)');
  g.addColorStop(1, 'rgba(60,14,6,0.5)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 地面火苗（一排）
  for (let i = 0; i < 22; i++) {
    const px = ((i * 79 - camX * 0.9) % (W + 80) + W + 80) % (W + 80) - 40;
    drawFlame(ctx, px, 476, 34, 52 + (i % 3) * 18, t, i, 0.9);
  }
  // 上升火星
  for (let i = 0; i < 30; i++) {
    const px = ((i * 113 - camX * 0.7 + Math.sin(t * 1.4 + i) * 30) % (W + 60) + W + 60) % (W + 60) - 30;
    const py = 470 - ((i * 97 + t * (90 + (i % 5) * 40)) % (H + 40));
    ctx.fillStyle = `rgba(255,${150 + (i % 3) * 30},80,${0.4 + (i % 3) * 0.16})`;
    ctx.beginPath(); ctx.arc(px, py, 2 + (i % 3), 0, TAU); ctx.fill();
  }
  // 热浪（水平波纹）
  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = `rgba(255,180,110,${0.1 + Math.sin(t * 2 + i) * 0.04})`;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(-40, 200 + i * 60);
    ctx.bezierCurveTo(300, 180 + i * 60 + Math.sin(t * 1.6 + i) * 16, 700, 220 + i * 60, W + 40, 200 + i * 60);
    ctx.stroke();
  }
}

/* ---------------- 终点：三昧真火（goalKind: fire） ---------------- */
function drawFireGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 火圈（地上一个烈焰圆环，直冲天）
  const gl = ctx.createRadialGradient(cx, by - 180, 30, cx, by - 180, 380);
  gl.addColorStop(0, `rgba(255,150,60,${0.4 + Math.sin(t * 2.6) * 0.1})`);
  gl.addColorStop(0.5, 'rgba(255,110,40,0.2)');
  gl.addColorStop(1, 'rgba(255,90,30,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 420, by - 580, 840, 620);

  // 火圈本体（椭圆火环 + 火舌）
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * Math.PI * 2 + t * 0.5;
    const px = cx + Math.cos(a) * 250;
    const py = by - 20 + Math.sin(a) * 44;
    const hh = 110 + Math.sin(t * 6 + i) * 34;
    drawFlame(ctx, px, py, 60, hh, t, i * 1.7, 0.92);
  }
  // 中心火柱
  for (let i = 0; i < 6; i++) {
    drawFlame(ctx, cx + Math.sin(t * 3 + i) * 30, by, 130 - i * 12, 380 - i * 40, t, i, 0.72);
  }
  // 红孩儿立火中（吹火）
  ctx.save();
  ctx.translate(cx, by - 60);
  drawRedBoy(ctx, 0, 0, t, 3.0, false);
  ctx.restore();
  // 口中的火（吹出的扇面火束）
  const bg = ctx.createLinearGradient(cx, by - 150, cx + 200, by - 40);
  bg.addColorStop(0, `rgba(255,236,170,${0.6 + Math.sin(t * 5) * 0.2})`);
  bg.addColorStop(1, 'rgba(255,120,40,0)');
  ctx.fillStyle = bg;
  for (let i = 0; i < 5; i++) {
    const a = 0.2 + i * 0.16;
    ctx.beginPath();
    ctx.moveTo(cx + 12, by - 152);
    ctx.quadraticCurveTo(cx + Math.cos(a) * 120, by - 152 + Math.sin(a) * 30, cx + Math.cos(a) * 220, by - 152 + Math.sin(a) * 90);
    ctx.quadraticCurveTo(cx + Math.cos(a) * 100, by - 140 + Math.sin(a) * 20, cx + 12, by - 146);
    ctx.closePath(); ctx.fill();
  }
  // 地面焦痕
  ctx.fillStyle = 'rgba(30,12,6,0.55)';
  ctx.beginPath(); ctx.ellipse(cx, by - 6, 270, 44, 0, 0, TAU); ctx.fill();

  // 星屑（火星）
  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.6 + i * 0.038) % 1;
    sparkle(ctx, cx - 240 + (i * 71) % 480, by - 20 - ph * 400, 3 + (i % 3), i % 2 ? '#FFD070' : '#FFF0B0');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'fire') {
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
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawFireGoal(ctx, e, t, cam);
  }
}

/* ---------------- 注：drawFlame 需在 scene 内可用 ---------------- */

/* ---------------- 序幕：火烧悟空 ---------------- */
function sceneFire(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E0E08');
  g.addColorStop(0.4, '#4A1C0C');
  g.addColorStop(0.72, '#8A3A12');
  g.addColorStop(1, '#160A06');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 地面
  ctx.fillStyle = '#1A100A';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A2012';
  ctx.fillRect(0, 470, W, 5);
  // 背景火苗一排
  for (let i = 0; i < 20; i++) {
    drawFlame(ctx, 40 + i * 62, 474, 54, 120 + (i % 3) * 40, t, i, 0.5);
  }

  ctx.save();
  ctx.translate(0, -92);

  // 红孩儿（右，站土台吹火）
  ctx.save();
  ctx.translate(760, 470);
  drawRedBoy(ctx, 0, 0, t, 3.0, false);
  ctx.restore();
  // 口中喷出的火（大扇形）
  for (let k = 0; k < 6; k++) {
    const a = Math.PI * 0.86 + k * 0.09;
    const len = 460 + Math.sin(t * 5 + k) * 60;
    const gg = ctx.createLinearGradient(738, 330, 738 + Math.cos(a) * len, 330 + Math.sin(a) * len * 0.2);
    gg.addColorStop(0, 'rgba(255,250,210,0.9)');
    gg.addColorStop(0.4, 'rgba(255,170,60,0.6)');
    gg.addColorStop(1, 'rgba(255,90,30,0)');
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.moveTo(736, 322);
    ctx.quadraticCurveTo(500 + k * 20, 250 + k * 8, 250 + k * 26, 330 + k * 26);
    ctx.quadraticCurveTo(520, 360 + k * 8, 736, 336);
    ctx.closePath(); ctx.fill();
  }

  // 悟空（左，被火烧得翻滚躲）
  ctx.save();
  ctx.translate(392, 430);
  ctx.rotate(-0.95 + Math.sin(t * 6) * 0.08);
  ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 悟空身上的火
  for (let i = 0; i < 3; i++) {
    drawFlame(ctx, 350 + i * 30, 448, 30, 56 + Math.sin(t * 7 + i) * 14, t, i * 2, 0.8);
  }
  // 悟空跳进涧水（右下水洼）
  ctx.fillStyle = 'rgba(70,140,160,0.9)';
  ctx.beginPath(); ctx.ellipse(392, 480, 150, 22, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(210,240,250,0.6)'; ctx.lineWidth = 3; ctx.stroke();
  // 水花（悟空跳进去溅起）
  for (let i = 0; i < 8; i++) {
    const ph = (t * 1.4 + i * 0.125) % 1;
    ctx.fillStyle = `rgba(200,240,255,${0.6 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(300 + i * 26, 470 - ph * 70, 5 - ph * 3, 8 - ph * 5, 0, 0, TAU);
    ctx.fill();
  }
  // 水汽（冷水浇火的蒸汽）
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.8 + i * 0.25) % 1;
    ctx.strokeStyle = `rgba(230,240,250,${0.3 * (1 - ph)})`;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(340 + i * 30, 460);
    ctx.quadraticCurveTo(340 + i * 30 + Math.sin(t * 2 + i) * 24, 420 - ph * 40, 340 + i * 30, 380 - ph * 50);
    ctx.stroke();
  }

  // 红孩儿话泡
  ctx.save();
  ctx.translate(700, 168);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(255,240,230,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,240,230,0.95)'; ctx.fill();
  ctx.fillStyle = '#8A1C1A';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('三昧真火！烧你这猴头！', 0, -1);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(300, 180);
  oRR(ctx, -104, -28, 208, 54, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 24); ctx.lineTo(64, 46); ctx.lineTo(20, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('好热的火！水也浇不灭！', 0, -1);
  ctx.restore();

  ctx.restore();

  // 全屏火星
  for (let i = 0; i < 34; i++) {
    const ph = (t * 0.7 + i * 0.03) % 1;
    ctx.fillStyle = `rgba(255,${160 + (i % 3) * 30},90,${0.5 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(60 + (i * 89) % (W - 120), H - ph * 520, 3 + (i % 3), 0, TAU);
    ctx.fill();
  }
}

/* ---------------- 结局幕：龙王降雨 · 火反更旺 ---------------- */
function sceneWater(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0A1826');
  g.addColorStop(0.36, '#12283C');
  g.addColorStop(0.7, '#3E2A20');
  g.addColorStop(1, '#100A06');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 云（四海龙王的雨云）
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = `rgba(40,60,86,${0.8 + (i % 2) * 0.1})`;
    ctx.beginPath();
    ctx.ellipse(100 + i * 180, 120 + (i % 3) * 20, 140, 48, 0, 0, TAU);
    ctx.fill();
  }
  // 雨丝
  for (let i = 0; i < 90; i++) {
    const rx = (i * 37 + t * 460) % (W + 60) - 30;
    const ry = (i * 91 + t * 1000) % (H + 40) - 20;
    ctx.strokeStyle = `rgba(190,224,250,${0.2 + (i % 3) * 0.06})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 8, ry + 26);
    ctx.stroke();
  }
  // 地面
  ctx.fillStyle = '#160E08';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#33200F';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 火反而更旺（一堆大火，雨浇不灭）
  for (let i = 0; i < 9; i++) {
    drawFlame(ctx, 560 + i * 30, 476, 110 - i * 4, 300 + Math.sin(t * 3 + i) * 60, t, i * 1.3, 0.9);
  }
  // 火中红孩儿（大笑）
  ctx.save();
  ctx.translate(620, 420);
  drawRedBoy(ctx, 0, 0, t, 2.6, false);
  ctx.restore();

  // 龙王们（左，束手无策）
  const dragons = [[150, 470, 2.2], [270, 470, 2.0]];
  for (const [dx, dy, ds] of dragons) {
    ctx.save();
    ctx.translate(dx, dy); ctx.scale(ds, ds);
    // 简化龙形：青袍 + 龙角 + 须
    ctx.fillStyle = '#2E8E86';
    ctx.beginPath();
    ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-18, -34, -8, -46);
    ctx.lineTo(8, -46); ctx.quadraticCurveTo(18, -34, 14, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#7EE0D4';
    ctx.beginPath(); ctx.arc(0, -56, 11, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = '#EAF6F2';
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sd * 6, -66); ctx.quadraticCurveTo(sd * 12, -80, sd * 6, -86);
      ctx.quadraticCurveTo(sd * 3, -76, sd * 1, -66);
      ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = '#FFF6C0';
    ctx.beginPath(); ctx.arc(-4, -58, 2.2, 0, TAU); ctx.arc(4, -58, 2.2, 0, TAU); ctx.fill();
    ctx.restore();
  }

  // 悟空（右，急）
  ctx.save();
  ctx.translate(860, 470); ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 龙王话泡
  ctx.save();
  ctx.translate(230, 210);
  oRR(ctx, -118, -30, 236, 60, 13, 'rgba(226,250,255,0.94)', '#2E6C7A', 2.2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(226,250,255,0.94)'; ctx.fill();
  ctx.fillStyle = '#0E3A46';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这火烧得怪，雨水助它更旺！', 0, -1);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(840, 170);
  oRR(ctx, -112, -28, 224, 56, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 24); ctx.lineTo(-64, 46); ctx.lineTo(-18, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('须请观音菩萨才有法治他', 0, -1);
  ctx.restore();

  ctx.restore();

  // 火光反射到雨上（暖色水雾）
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.6 + i * 0.0625) % 1;
    sparkle(ctx, 320 + (i * 59) % 560, 420 - ph * 340, 3 + (i % 3), i % 2 ? '#FFC070' : '#FFE8B0');
  }
}

export const art = {
  ...HS,
  name: 'huoyan',
  staticTiles: true,
  drawBackground: drawHuoyanBg,
  drawEntities,
  scenes: {
    ...HS.scenes,
    fire: sceneFire,
    water: sceneWater,
  },
};
