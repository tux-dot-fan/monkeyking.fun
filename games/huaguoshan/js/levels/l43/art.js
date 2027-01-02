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
import { getLang } from '../../i18n.js';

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
/* 名牌 / 气泡 / 题板 */
function namePlate43(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(26,14,10,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble43(ctx, x, y, lines2, tailX, fs, col, stroke) {
  ctx.save();
  ctx.font = `700 ${fs || 13}px ${FONT}`;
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
  ctx.fillStyle = col || 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.strokeStyle = stroke || 'rgba(120,80,42,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = col || 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function caption43(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(16,10,8,0.86)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 四海龙王（青 / 白 / 赤 / 黑 四色龙袍 + 龙角 + 龙须） */
function drawDragonKing43(ctx, x, y, t, s, pal) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.4 + x * 0.01) * 2);
  // 龙袍
  const rg = ctx.createLinearGradient(0, -46, 0, 0);
  rg.addColorStop(0, pal[0]); rg.addColorStop(1, pal[1]);
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-20, -34, -9, -46);
  ctx.lineTo(9, -46); ctx.quadraticCurveTo(20, -34, 16, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 鳞纹（弧线 3 道）
  ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 1.4;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(0, -8 - i * 11, 11, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  }
  // 腰带
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-14, -22, 28, 5);
  // 头（龙面：宽吻）
  sph(ctx, 0, -58, 12, 12.4, pal[2], pal[2], pal[3], INK, 1.5);
  // 龙角（两支分叉）
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 7, -68);
    ctx.quadraticCurveTo(sd * 13, -80, sd * 8, -90);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sd * 10, -78); ctx.lineTo(sd * 17, -82);
    ctx.stroke();
  }
  // 龙须（两条长须，随风）
  ctx.strokeStyle = pal[2]; ctx.lineWidth = 3.4;
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 6, -53);
    ctx.quadraticCurveTo(sd * 30, -48 + Math.sin(t * 2 + sd) * 5, sd * 42, -28);
    ctx.stroke();
    ctx.strokeStyle = pal[3]; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(sd * 6, -50);
    ctx.quadraticCurveTo(sd * 28, -42 + Math.sin(t * 2 + sd) * 5, sd * 38, -24);
    ctx.stroke();
    ctx.strokeStyle = pal[2]; ctx.lineWidth = 3.4;
  }
  // 眼
  ctx.fillStyle = '#FFF2B0';
  ctx.beginPath(); ctx.arc(-5, -60, 2.6, 0, TAU); ctx.arc(5, -60, 2.6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#20140E';
  ctx.beginPath(); ctx.arc(-5, -60, 1.2, 0, TAU); ctx.arc(5, -60, 1.2, 0, TAU); ctx.fill();
  // 鼻 + 嘴
  ctx.fillStyle = pal[3];
  ctx.beginPath(); ctx.ellipse(0, -53, 3, 2, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(0, -48, 5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();
}

/* ---------------- 序幕：三昧真火 ---------------- */
function sceneFire(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E0E08');
  g.addColorStop(0.4, '#4A1C0C');
  g.addColorStop(0.72, '#8A3A12');
  g.addColorStop(1, '#160A06');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 火云洞（右侧洞门）
  ctx.fillStyle = '#2A1810';
  ctx.beginPath();
  ctx.moveTo(806, 424); ctx.lineTo(806, 300);
  ctx.quadraticCurveTo(896, 246, 986, 300);
  ctx.lineTo(986, 424); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A5230'; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = '#120A06';
  ctx.beginPath();
  ctx.moveTo(838, 424); ctx.lineTo(838, 316);
  ctx.quadraticCurveTo(896, 280, 954, 316);
  ctx.lineTo(954, 424); ctx.closePath(); ctx.fill();
  // 洞内火光（提亮洞体）
  const gv = ctx.createLinearGradient(0, 290, 0, 424);
  gv.addColorStop(0, 'rgba(255,120,50,0.42)');
  gv.addColorStop(1, 'rgba(255,80,20,0.12)');
  ctx.fillStyle = gv;
  ctx.fillRect(838, 310, 116, 114);
  namePlate43(ctx, 896, 268, '火云洞', 'FIRE-CLOUD CAVE', 11);

  // 地面
  ctx.fillStyle = '#1A100A';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#3A2012';
  ctx.fillRect(0, 424, W, 5);
  // 背景火苗一排
  for (let i = 0; i < 16; i++) {
    drawFlame(ctx, 30 + i * 64, 428, 52, 100 + (i % 3) * 34, t, i, 0.4);
  }

  /* ---- 红孩儿（右，挺火尖枪喷火） ---- */
  ctx.save();
  ctx.translate(720, 424);
  drawRedBoy(ctx, 0, 0, t, 1.86, false);
  ctx.restore();
  // 口中喷出的火（大扇形，自口部向左）
  const mouthX = 720, mouthY = 424 - 38 * 1.86;
  for (let k = 0; k < 6; k++) {
    const a = Math.PI * 0.86 + k * 0.09;
    const len = 400 + Math.sin(t * 5 + k) * 54;
    const gg = ctx.createLinearGradient(mouthX, mouthY, mouthX + Math.cos(a) * len, mouthY + Math.sin(a) * len * 0.2);
    gg.addColorStop(0, 'rgba(255,250,210,0.9)');
    gg.addColorStop(0.4, 'rgba(255,170,60,0.55)');
    gg.addColorStop(1, 'rgba(255,90,30,0)');
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.moveTo(mouthX - 4, mouthY - 14);
    ctx.quadraticCurveTo(470 + k * 20, 236 + k * 8, 330 + k * 26, 320 + k * 24);
    ctx.quadraticCurveTo(500, 352 + k * 8, mouthX - 4, mouthY + 12);
    ctx.closePath(); ctx.fill();
  }
  namePlate43(ctx, 720, 262, '红孩儿 · 口喷三昧真火', 'RED BOY SPITS TRUE FIRE', 12);
  bubble43(ctx, 660, 210, getLang() === 'zh'
    ? ['三昧真火！', '烧你这猴头！']
    : ['True Samadhi Fire —', 'burn, you monkey!'], 720, 12, 'rgba(255,240,230,0.95)');

  /* ---- 涧水（左下，蓝青对比色）+ 悟空半身浸水 ---- */
  const wg = ctx.createLinearGradient(0, 402, 0, 478);
  wg.addColorStop(0, '#7ED8EE');
  wg.addColorStop(0.45, '#2E90B4');
  wg.addColorStop(1, '#14405A');
  // 岸线（岩石）
  ctx.fillStyle = '#3E4650';
  for (const [rx, ry, rr] of [[70, 432, 30], [96, 420, 20], [430, 436, 26], [412, 424, 16]]) {
    ctx.beginPath(); ctx.ellipse(rx, ry, rr, rr * 0.62, 0, 0, TAU); ctx.fill();
  }
  // 水面
  ctx.fillStyle = wg;
  ctx.beginPath(); ctx.ellipse(250, 442, 210, 40, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(226,250,255,0.9)'; ctx.lineWidth = 3.5; ctx.stroke();
  // 水纹（3 道流动弧）
  ctx.strokeStyle = 'rgba(230,250,255,0.75)'; ctx.lineWidth = 2.5;
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.6 + i * 0.33) % 1;
    ctx.beginPath();
    ctx.ellipse(250, 442, 60 + ph * 130, 12 + ph * 22, 0, 0.1, Math.PI - 0.1);
    ctx.stroke();
  }
  // 悟空（半身浸在水里，一身烟火）
  ctx.save();
  ctx.translate(250, 428);
  ctx.rotate(-0.4 + Math.sin(t * 6) * 0.08);
  ctx.scale(1.6, 1.6);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 水面在他腰间叠一层（= 浸在水里）
  ctx.save();
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = '#2E90B4';
  ctx.beginPath();
  ctx.moveTo(140, 442); ctx.quadraticCurveTo(250, 428 + Math.sin(t * 5) * 4, 360, 442);
  ctx.quadraticCurveTo(250, 470, 140, 442); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(226,250,255,0.9)'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.restore();
  // 悟空身上的火苗
  for (let i = 0; i < 3; i++) {
    drawFlame(ctx, 216 + i * 28, 404, 24, 44 + Math.sin(t * 7 + i) * 12, t, i * 2, 0.85);
  }
  // 水花（四溅）
  for (let i = 0; i < 10; i++) {
    const ph = (t * 1.5 + i * 0.1) % 1;
    ctx.fillStyle = `rgba(210,246,255,${0.8 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(140 + i * 22, 432 - ph * 66, 6 - ph * 3.4, 9 - ph * 5, 0, 0, TAU);
    ctx.fill();
  }
  // 水汽（冷水激起的蒸汽）
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.8 + i * 0.2) % 1;
    ctx.strokeStyle = `rgba(240,248,255,${0.42 * (1 - ph)})`;
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(196 + i * 28, 432);
    ctx.quadraticCurveTo(196 + i * 28 + Math.sin(t * 2 + i) * 26, 392 - ph * 44, 196 + i * 28, 348 - ph * 50);
    ctx.stroke();
  }
  namePlate43(ctx, 250, 484, '涧水', 'RAVINE WATER', 10);
  namePlate43(ctx, 250, 300, '孙悟空 · 一身烟火', 'WUKONG, ROASTED BY FIRE', 12);
  bubble43(ctx, 250, 208, getLang() === 'zh'
    ? ['好热的火！水也浇不灭 —', '冷水一激，反觉危急！']
    : ['Such fire — water cannot quench it!', 'The cold shock leaves him worse!'], 250, 11, 'rgba(255,252,238,0.95)');

  caption43(ctx, 500, '火云洞前 · 红孩儿捶鼻喷火，烧得悟空一身烟火', 'Before the Fire-Cloud Cave — one blast of true fire scorches Wukong');

  // 全屏火星
  for (let i = 0; i < 34; i++) {
    const ph = (t * 0.7 + i * 0.03) % 1;
    ctx.fillStyle = `rgba(255,${160 + (i % 3) * 30},90,${0.5 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(60 + (i * 89) % (W - 120), 520 - ph * 300, 3 + (i % 3), 0, TAU);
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
  // 雨云（四海龙王驾云）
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
  ctx.fillRect(0, 400, W, H - 400);
  ctx.fillStyle = '#33200F';
  ctx.fillRect(0, 400, W, 5);

  /* ---- 四海龙王（左，驾云布雨，束手无策） ---- */
  // 云托
  ctx.fillStyle = 'rgba(226,236,248,0.94)';
  for (const [dx, rr] of [[-60, 24], [-10, 30], [40, 32], [86, 26], [126, 18]]) {
    ctx.beginPath(); ctx.arc(150 + dx, 330, rr, 0, TAU); ctx.fill();
  }
  const kings = [
    [78, 1.0, ['#2E8E86', '#14504E', '#7EE0D4', '#0E3A38']],   // 东海 · 青
    [140, 1.0, ['#E8EEF4', '#A8B8C8', '#FFFFFF', '#8A9AAA']],  // 西海 · 白
    [204, 1.0, ['#C8483C', '#7A2420', '#FF9A86', '#5A1A16']],  // 南海 · 赤
    [266, 1.0, ['#4A5A6E', '#222C36', '#8AA0B8', '#161E26']],  // 北海 · 黑
  ];
  for (const [kx, ks, pal] of kings) {
    drawDragonKing43(ctx, kx, 318, t, ks, pal);
  }
  namePlate43(ctx, 172, 244, '四海龙王 · 布云降雨', 'THE FOUR DRAGON KINGS', 11);
  bubble43(ctx, 176, 200, getLang() === 'zh'
    ? ['这火烧得怪，', '雨水反助它更旺！']
    : ['Strange fire —', 'the rain only feeds it!'], 172, 11, 'rgba(226,250,255,0.94)', '#2E6C7A');

  /* ---- 火反更旺（中右，一堆大火） ---- */
  for (let i = 0; i < 9; i++) {
    drawFlame(ctx, 596 + i * 26, 400, 96 - i * 3, 200 + Math.sin(t * 3 + i) * 40, t, i * 1.3, 0.9);
  }
  // 火中红孩儿（大笑）
  ctx.save();
  ctx.translate(700, 372);
  drawRedBoy(ctx, 0, 0, t, 1.6, false);
  ctx.restore();
  namePlate43(ctx, 700, 268, '红孩儿 · 火中大笑', 'RED BOY LAUGHS IN THE FIRE', 11);

  /* ---- 八戒 / 沙僧（火外干着急） ---- */
  ctx.save();
  ctx.translate(470, 400);
  ctx.scale(1.16, 1.16);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate43(ctx, 470, 330, '猪八戒 · 干着急', 'BAJIE, HELPLESS', 10);
  /* ---- 沙僧（同上火外干着急） ---- */
  ctx.save();
  ctx.translate(536, 400);
  ctx.scale(1.1, 1.1);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' };
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  namePlate43(ctx, 536, 336, '沙僧', 'SHA MONK', 10);

  /* ---- 悟空（右，急，想到观音） ---- */
  ctx.save();
  ctx.translate(900, 400);
  ctx.scale(1.42, 1.42);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate43(ctx, 896, 290, '孙悟空 · 急退', 'WUKONG FALLS BACK', 11);
  bubble43(ctx, 880, 210, getLang() === 'zh'
    ? ['须请观音菩萨的', '净瓶甘露，才压得住这火！']
    : ['Only Guanyin’s vase of sweet dew', 'can put this fire out!'], 900, 11, 'rgba(255,252,238,0.95)');

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.6 + i * 0.0625) % 1;
    sparkle(ctx, 380 + (i * 59) % 400, 388 - ph * 190, 3 + (i % 3), i % 2 ? '#FFC070' : '#FFE8B0');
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
