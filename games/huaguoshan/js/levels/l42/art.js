// ============================================================
//  levels/l42/art.js —— 40-1 · 号山枯松涧（theme: haoshan，基于 pingding 派生）
//  第40回：红孩儿变作孩童吊在树上呼救，摄走唐僧
//  终点「枯松涧 · 树上的孩童」（goalKind: hanging）
//  两幕：孩童呼救 / 旋风摄僧
// ============================================================
import { art as PD } from '../l33/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 红孩儿（圣婴大王） ---------------- */
export function drawRedBoy(ctx, x, y, t, s = 2.4, hanging = false) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  if (!hanging) ctx.translate(0, Math.sin(t * 1.6) * 1.2);
  // 红肚兜
  const rg = ctx.createLinearGradient(0, -36, 0, 0);
  rg.addColorStop(0, '#F0503C'); rg.addColorStop(0.6, '#C8302A'); rg.addColorStop(1, '#8A1C1A');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-11, 0); ctx.quadraticCurveTo(-14, -26, -7, -36);
  ctx.lineTo(7, -36); ctx.quadraticCurveTo(14, -26, 11, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 金锁片
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.arc(0, -20, 4.6, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.1; ctx.stroke();
  // 小手小腿（赤脚）
  ctx.strokeStyle = '#F6D3B4'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  if (hanging) {
    // 双手上举（举过头顶，好让吊绳露出来）
    ctx.moveTo(-8, -32); ctx.lineTo(-13, -74);
    ctx.moveTo(8, -32); ctx.lineTo(13, -74);
  } else {
    ctx.moveTo(-9, -28); ctx.lineTo(-17, -14);
    ctx.moveTo(9, -28); ctx.lineTo(17, -14);
  }
  ctx.moveTo(-5, -2); ctx.lineTo(-6, 10);
  ctx.moveTo(5, -2); ctx.lineTo(6, 10);
  ctx.stroke();
  // 头（童子面 + 红点眉心）
  sph(ctx, 0, -46, 10, 10.4, '#FFE6D2', '#F8CCB0', '#DEA98A', INK, 1.5);
  // 发（两个小髻 + 红绳）
  ctx.fillStyle = '#221A16';
  ctx.beginPath();
  ctx.arc(-9, -56, 5.4, 0, TAU); ctx.arc(9, -56, 5.4, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -54, 9.6, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = '#E03A2A'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-13, -58); ctx.lineTo(-5, -58);
  ctx.moveTo(5, -58); ctx.lineTo(13, -58);
  ctx.stroke();
  // 眉心红点
  ctx.fillStyle = '#D8302A';
  ctx.beginPath(); ctx.arc(0, -50, 2.2, 0, TAU); ctx.fill();
  // 眼（凶中带稚气）
  ctx.fillStyle = '#2A1C16';
  ctx.beginPath(); ctx.arc(-4, -45, 1.8, 0, TAU); ctx.arc(4, -45, 1.8, 0, TAU); ctx.fill();
  // 嘴
  ctx.strokeStyle = '#B03A30'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(0, -38, 3.2, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  // 手中火尖枪（不吊着时）
  if (!hanging) {
    ctx.strokeStyle = '#8A5A24'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(20, 6); ctx.lineTo(26, -46); ctx.stroke();
    const fg = ctx.createRadialGradient(26, -52, 2, 26, -52, 20);
    fg.addColorStop(0, 'rgba(255,240,170,0.95)');
    fg.addColorStop(1, 'rgba(255,140,50,0)');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.arc(26, -52, 20, 0, TAU); ctx.fill();
  }
  // 三昧真火气（脚下火苗，吊着时不画）
  for (let i = 0; i < (hanging ? 0 : 3); i++) {
    const hh = 16 + Math.sin(t * 5 + i * 1.4) * 6;
    ctx.fillStyle = i % 2 ? 'rgba(255,140,60,0.8)' : 'rgba(255,206,110,0.8)';
    ctx.beginPath();
    ctx.moveTo(-16 + i * 13, 8);
    ctx.quadraticCurveTo(-10 + i * 13, 8 - hh * 0.6, -4 + i * 13, 8 - hh);
    ctx.quadraticCurveTo(2 + i * 13, 8 - hh * 0.5, 8 + i * 13, 8);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 背景：号山枯松涧 ---------------- */
function drawHaoshanBg(ctx, t, camX) {
  PD.drawBackground(ctx, t, camX);
  // 枯松（灰色枯枝）+ 涧雾
  for (let pass = 0; pass < 2; pass++) {
    const par = pass ? 0.85 : 0.5;
    const sc = pass ? 0.95 : 0.64;
    for (let i = 0; i < 9; i++) {
      const px = ((i * 233 - camX * par) % (W + 420) + W + 420) % (W + 420) - 210;
      ctx.save();
      ctx.translate(px, 470);
      ctx.scale(sc, sc);
      // 枯干
      ctx.strokeStyle = pass ? '#3A3228' : 'rgba(64,56,46,0.8)';
      ctx.lineWidth = 16; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-16, -120, 6, -210);
      ctx.stroke();
      // 枯枝（无叶）
      ctx.lineWidth = 8;
      for (let k = 0; k < 4; k++) {
        const yy = -80 - k * 34;
        const sway = Math.sin(t * 0.8 + i + k) * 5;
        ctx.beginPath();
        ctx.moveTo(0, yy);
        ctx.quadraticCurveTo(-40 - k * 10, yy - 24, -70 - k * 14, yy - 12 + sway);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, yy - 8);
        ctx.quadraticCurveTo(36 + k * 8, yy - 30, 66 + k * 12, yy - 18 - sway);
        ctx.stroke();
      }
      ctx.restore();
    }
  }
  // 涧中红雾（红孩儿妖气）
  for (let i = 0; i < 3; i++) {
    const fy = 380 + i * 36;
    ctx.fillStyle = `rgba(214,110,90,${0.1 + Math.sin(t * 1.1 + i) * 0.04})`;
    ctx.fillRect(0, fy, W, 26);
  }
  // 火星
  for (let i = 0; i < 16; i++) {
    const px = ((i * 137 - camX * 0.8 + Math.sin(t + i) * 22) % (W + 60) + W + 60) % (W + 60) - 30;
    const py = ((i * 71 + t * (30 + (i % 4) * 12)) % (H + 20)) - 10;
    ctx.fillStyle = `rgba(255,150,70,${0.3 + (i % 3) * 0.14})`;
    ctx.beginPath(); ctx.arc(px, py, 2 + (i % 3), 0, TAU); ctx.fill();
  }
}

/* ---------------- 终点：枯松涧 · 树上的孩童（goalKind: hanging） ---------------- */
function drawHangingGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 380 || x + w < -380) return;
  const cx = x + w / 2, by = y + h;

  // 红云（妖气）
  const gl = ctx.createRadialGradient(cx, by - 200, 20, cx, by - 200, 300);
  gl.addColorStop(0, `rgba(230,110,90,${0.28 + Math.sin(t * 2) * 0.08})`);
  gl.addColorStop(1, 'rgba(210,80,70,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 320, by - 520, 640, 560);
  // 红云团
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = `rgba(216,72,60,${0.42 + Math.sin(t * 1.4 + i) * 0.08})`;
    ctx.beginPath();
    ctx.ellipse(cx - 150 + i * 76, by - 330 + Math.sin(t * 1.1 + i) * 10, 62, 24, 0, 0, TAU);
    ctx.fill();
  }

  // 老枯松（树身倾斜）
  ctx.strokeStyle = '#3E3428'; ctx.lineWidth = 30; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 130, by + 6);
  ctx.quadraticCurveTo(cx - 110, by - 170, cx - 60, by - 300);
  ctx.stroke();
  // 伸向右侧的横枝（孩童吊在这根枝上）
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.moveTo(cx - 70, by - 250);
  ctx.quadraticCurveTo(cx + 20, by - 300, cx + 96, by - 262);
  ctx.stroke();
  // 枯枝分叉
  ctx.lineWidth = 8;
  for (const [dx, dy] of [[-120, -330], [-30, -360], [70, -350]]) {
    ctx.beginPath();
    ctx.moveTo(cx - 60, by - 300);
    ctx.quadraticCurveTo(cx - 80, by + dy * 0.5, cx + dx, by + dy);
    ctx.stroke();
  }
  // 吊着孩童的藤/绳
  ctx.strokeStyle = '#6A8A4A'; ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx + 70, by - 272);
  ctx.quadraticCurveTo(cx + 62 + Math.sin(t * 1.4) * 6, by - 220, cx + 66, by - 176);
  ctx.stroke();
  // 孩童（吊着，摆动）
  ctx.save();
  ctx.translate(cx + 66, by - 168);
  ctx.rotate(Math.sin(t * 1.4) * 0.12);
  drawRedBoy(ctx, 0, 40, t, 2.3, true);
  ctx.restore();
  // 涧水（下方）
  ctx.fillStyle = 'rgba(70,140,160,0.8)';
  ctx.beginPath(); ctx.ellipse(cx, by + 6, 130, 18, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(210,240,250,0.5)'; ctx.lineWidth = 3; ctx.stroke();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.4 + i * 0.056) % 1;
    sparkle(ctx, cx - 160 + (i * 53) % 320, by - 40 - ph * 380, 2.6 + (i % 3), i % 2 ? '#FFD8B0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'hanging') {
    PD.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  PD.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 380 || e.x > cam + W + 380) continue;
    drawHangingGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：孩童呼救 ---------------- */
/* 名牌 / 气泡 / 题板 */
function namePlate42(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(20,16,14,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble42(ctx, x, y, lines2, tailX, fs, col) {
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
  ctx.strokeStyle = 'rgba(120,92,52,0.8)'; ctx.lineWidth = 2; ctx.stroke();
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
function caption42(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(14,12,10,0.84)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 枯松（号山枯松涧的标志：灰枯干 + 弯枝 + 少量枯针） */
function deadPine42(ctx, x, baseY, s, t, seed) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(s, s);
  ctx.strokeStyle = '#4A3E30'; ctx.lineWidth = 22; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-18, -110, 10, -206);
  ctx.stroke();
  ctx.strokeStyle = '#6A5A44'; ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-4, -40); ctx.quadraticCurveTo(4, -110, 12, -190);
  ctx.stroke();
  const sway = Math.sin(t * 0.7 + seed) * 5;
  const branches = [[-206, -1, 118], [-176, 1, 96], [-140, -1, 84], [-108, 1, 70]];
  ctx.strokeStyle = '#4A3E30'; ctx.lineWidth = 10;
  for (const [by, sd, len] of branches) {
    ctx.beginPath();
    ctx.moveTo(8, by);
    ctx.quadraticCurveTo(sd * len * 0.5, by - 30, sd * len, by - 6 + sway);
    ctx.stroke();
    // 枯针（几根短线）
    ctx.strokeStyle = 'rgba(90,78,58,0.7)'; ctx.lineWidth = 3;
    for (let k = 0; k < 4; k++) {
      const fx = sd * (len * 0.55 + k * 14);
      const fy = by - 22 - (k % 2) * 8;
      ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + 8, fy + 14); ctx.stroke();
    }
    ctx.strokeStyle = '#4A3E30'; ctx.lineWidth = 10;
  }
  ctx.restore();
}

/* ---------------- 序幕：枯松涧呼救 ---------------- */
function sceneChild(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#121C24');
  g.addColorStop(0.36, '#2C3E4A');
  g.addColorStop(0.68, '#6A6A54');
  g.addColorStop(1, '#0E1410');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远山（号山：险峻）
  ctx.fillStyle = 'rgba(22,30,34,0.92)';
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.quadraticCurveTo(180, 220, 380, 318);
  ctx.quadraticCurveTo(560, 214, 760, 316);
  ctx.quadraticCurveTo(900, 250, W, 322);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  // 枯松涧（涧水：加宽提亮 + 两岸石 + 流动水纹）
  ctx.fillStyle = '#28414C';
  ctx.beginPath();
  ctx.moveTo(392, 358); ctx.quadraticCurveTo(600, 336, 812, 360);
  ctx.quadraticCurveTo(600, 410, 392, 358); ctx.closePath(); ctx.fill();
  const wg2 = ctx.createLinearGradient(0, 344, 0, 400);
  wg2.addColorStop(0, 'rgba(120,190,214,0.85)');
  wg2.addColorStop(1, 'rgba(40,86,104,0.9)');
  ctx.fillStyle = wg2;
  ctx.beginPath();
  ctx.moveTo(400, 360); ctx.quadraticCurveTo(600, 340, 804, 362);
  ctx.quadraticCurveTo(600, 402, 400, 360); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(190,236,250,0.75)'; ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.5 + i * 0.2) % 1;
    const yy = 350 + i * 7;
    ctx.beginPath();
    ctx.moveTo(420 + ph * 330, yy);
    ctx.quadraticCurveTo(452 + ph * 330, yy + 4, 484 + ph * 330, yy);
    ctx.stroke();
  }
  // 两岸石
  ctx.fillStyle = '#3A4048';
  for (const [rx, ry, rr] of [[398, 352, 16], [408, 344, 10], [800, 356, 15], [792, 348, 10]]) {
    ctx.beginPath(); ctx.ellipse(rx, ry, rr, rr * 0.6, 0, 0, TAU); ctx.fill();
  }
  namePlate42(ctx, 442, 340, '枯松涧', 'WITHERED-PINE RAVINE', 11);
  // 地面
  ctx.fillStyle = '#18201C';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#2A342E';
  ctx.fillRect(0, 424, W, 5);

  /* ---- 枯松 + 藤 + 吊着的孩童（中右） ---- */
  deadPine42(ctx, 782, 424, 1.0, t, 1);
  // 横枝（粗，供吊人）
  ctx.strokeStyle = '#4A3E30'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(786, 240); ctx.quadraticCurveTo(700, 206, 604, 224); ctx.stroke();
  // 藤绳：横枝 → 双手（两条，明显）
  const ropeSw = Math.sin(t * 1.4) * 7;
  ctx.strokeStyle = '#7EA354'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (const dx of [-19.5, 19.5]) {
    ctx.beginPath();
    ctx.moveTo(660 + dx, 216);
    ctx.quadraticCurveTo(660 + dx + ropeSw, 236, 660 + dx + ropeSw * 0.5, 255);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(40,60,26,0.55)'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(663 + dx, 218); ctx.quadraticCurveTo(663 + dx + ropeSw, 238, 663 + dx + ropeSw * 0.5, 257);
    ctx.stroke();
    ctx.strokeStyle = '#7EA354'; ctx.lineWidth = 7;
    ctx.fillStyle = '#5E8A3A';
    ctx.beginPath(); ctx.ellipse(660 + dx + ropeSw * 0.5, 255, 8, 5, 0, 0, TAU); ctx.fill();
  }
  ctx.save();
  ctx.translate(660, 366);
  ctx.rotate(Math.sin(t * 1.4) * 0.1);
  drawRedBoy(ctx, 0, 0, t, 1.5, true);
  ctx.restore();
  // 名牌移到左侧，不挡脸和挂点
  namePlate42(ctx, 500, 216, '七岁孩童 · 吊在枯松上', 'A CHILD HANGING FROM THE PINE', 11);
  bubble42(ctx, 852, 224, getLang() === 'zh'
    ? ['师父救命！']
    : ['Help me, Master!'], 700, 13, 'rgba(255,244,234,0.95)');

  /* ---- 唐僧（左，合掌要救） ---- */
  ctx.save();
  ctx.translate(196, 424);
  ctx.scale(1.56, 1.56);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate42(ctx, 196, 252, '唐僧 · 慈悲要救', 'TANG MONK, MOVED TO PITY', 12);
  bubble42(ctx, 200, 200, getLang() === 'zh'
    ? ['出家人慈悲为本，', '快去救他！']
    : ['Mercy is our way —', 'go and cut him down!'], 196, 11);

  /* ---- 悟空（中，拦着摇头） ---- */
  ctx.save();
  ctx.translate(390, 424);
  ctx.scale(1.72, 1.72);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 伸出的手臂（自肩伸出 → 连到悟空身体，横挡唐僧）
  ctx.save();
  ctx.strokeStyle = '#E8C24A'; ctx.lineWidth = 26; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(376, 366); ctx.lineTo(304, 340); ctx.stroke();
  ctx.strokeStyle = 'rgba(120,80,20,0.55)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(372, 352); ctx.lineTo(306, 328); ctx.stroke();
  ctx.restore();
  // 手掌
  ctx.save();
  ctx.translate(300, 336);
  ctx.rotate(-0.1);
  ctx.fillStyle = '#F2C9A0';
  ctx.beginPath(); ctx.ellipse(0, 0, 22, 17, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 四指 + 拇指
  ctx.fillStyle = '#F2C9A0';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.ellipse(-12 + i * 8, -17, 5.4, 11, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  }
  ctx.beginPath(); ctx.ellipse(18, 4, 7, 11, 0.6, 0, TAU); ctx.fill(); ctx.stroke();
  // 掌纹
  ctx.strokeStyle = 'rgba(160,110,80,0.7)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(-2, 2, 8, 0.2, 2.6); ctx.stroke();
  ctx.restore();
  namePlate42(ctx, 390, 252, '孙悟空 · 拦住师父', 'WUKONG HOLDS HIM BACK', 12);
  bubble42(ctx, 420, 196, getLang() === 'zh'
    ? ['师父，荒山野涧哪来的孩童？', '定是妖怪变的！']
    : ['Master — what child hangs in a barren ravine?', 'It must be a fiend in disguise!'], 390, 11);

  /* ---- 八戒（最右，探头看） ---- */
  ctx.save();
  ctx.translate(930, 424);
  ctx.scale(1.36, 1.36);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate42(ctx, 930, 286, '猪八戒', 'BAJIE', 11);

  caption42(ctx, 498, '号山枯松涧 · 涧上吊着个孩童在喊救命', 'Haoshan’s withered-pine ravine — a child cries for help');

  for (let i = 0; i < 16; i++) {
    const px = ((i * 141 + t * 90) % (W + 60)) - 30;
    const py = 180 + ((i * 67 + t * 26) % 240);
    ctx.fillStyle = `rgba(255,150,70,${0.2 + (i % 3) * 0.08})`;
    ctx.beginPath(); ctx.arc(px, py, 2 + (i % 3), 0, TAU); ctx.fill();
  }
}

/* ---------------- 结局幕：旋风摄僧 ---------------- */
function sceneWind(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A1512');
  g.addColorStop(0.36, '#3E2A22');
  g.addColorStop(0.68, '#7A4A32');
  g.addColorStop(1, '#120C08');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远山
  ctx.fillStyle = 'rgba(30,20,16,0.8)';
  ctx.beginPath();
  ctx.moveTo(0, 340); ctx.quadraticCurveTo(300, 250, 620, 336);
  ctx.quadraticCurveTo(840, 270, W, 334);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  // 旋风（螺旋柱）
  const cx = 500;
  for (let i = 0; i < 26; i++) {
    const ph = (i / 26 + t * 0.35) % 1;
    const yy = 400 - ph * 300;
    const r = 34 + ph * 120;
    ctx.strokeStyle = `rgba(255,180,120,${0.5 * (1 - ph * 0.5)})`;
    ctx.lineWidth = 9 - ph * 4;
    ctx.beginPath();
    ctx.ellipse(cx + Math.sin(t * 3 + ph * 8) * 18, yy, r, r * 0.28, 0, 0, Math.PI * 1.5);
    ctx.stroke();
  }
  // 地面
  ctx.fillStyle = '#1A1410';
  ctx.fillRect(0, 400, W, H - 400);
  ctx.fillStyle = '#32241A';
  ctx.fillRect(0, 400, W, 5);

  /* ---- 唐僧被风卷起（空中旋） ---- */
  const tX = cx + Math.sin(t * 2) * 30;
  const tY = 286 + Math.cos(t * 2) * 16;
  ctx.save();
  ctx.translate(tX, tY);
  ctx.rotate(t * 2.4);
  ctx.scale(1.5, 1.5);
  const pt = pose({ animT: t, onGround: false, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 卷起的风圈
  ctx.strokeStyle = `rgba(255,206,150,${0.5 + Math.sin(t * 6) * 0.18})`;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(tX, tY + 6, 62, 22, 0.2, 0, TAU); ctx.stroke();
  namePlate42(ctx, 650, 286, '唐僧 · 卷在半空', 'TANG MONK IN THE WHIRLWIND', 12);

  /* ---- 红孩儿（右，现本相大笑，持火尖枪） ---- */
  ctx.save();
  ctx.translate(812, 384 + Math.sin(t * 1.6) * 10);
  drawRedBoy(ctx, 0, 0, t, 2.0, false);
  ctx.restore();
  // 妖气红光
  const rg2 = ctx.createRadialGradient(812, 350, 10, 812, 350, 130);
  rg2.addColorStop(0, `rgba(255,120,70,${0.3 + Math.sin(t * 3) * 0.1})`);
  rg2.addColorStop(1, 'rgba(255,120,70,0)');
  ctx.fillStyle = rg2;
  ctx.beginPath(); ctx.arc(812, 350, 130, 0, TAU); ctx.fill();
  namePlate42(ctx, 812, 250, '圣婴大王 · 红孩儿现本相', 'RED BOY, THE SAGE INFANT', 12);
  bubble42(ctx, 812, 202, getLang() === 'zh'
    ? ['哈哈！唐僧到手，', '拿回去请父亲吃肉！']
    : ['Ha! I have the monk —', 'he will make a fine feast!'], 812, 11, 'rgba(255,240,230,0.95)');

  /* ---- 悟空（左，被风吹得睁不开眼） ---- */
  ctx.save();
  ctx.translate(186, 400);
  ctx.rotate(-0.16 + Math.sin(t * 4) * 0.05);
  ctx.scale(1.52, 1.52);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate42(ctx, 186, 300, '孙悟空 · 被风迷了眼', 'WUKONG, BLINDED BY THE WIND', 11);
  bubble42(ctx, 196, 250, getLang() === 'zh'
    ? ['好妖精！', '把师父摄去了！']
    : ['Curse it!', 'He has taken our master!'], 186, 11);

  /* ---- 八戒（中左，捂眼跌坐） ---- */
  ctx.save();
  ctx.translate(330, 396);
  ctx.rotate(0.14);
  ctx.scale(1.26, 1.26);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate42(ctx, 332, 330, '猪八戒 · 飞沙走石', 'BAJIE IN THE SANDSTORM', 10);


  // 飞沙走石
  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.8 + i * 0.04) % 1;
    ctx.fillStyle = `rgba(230,190,150,${0.34 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(120 + ph * 900, 386 - ph * 190, 3 + (i % 3), 0, TAU);
    ctx.fill();
  }
}

export const art = {
  ...PD,
  name: 'haoshan',
  staticTiles: true,
  drawBackground: drawHaoshanBg,
  drawEntities,
  scenes: {
    ...PD.scenes,
    child: sceneChild,
    wind: sceneWind,
  },
};
