// ============================================================
//  levels/l17/art.js —— 6-2 · 五行山（theme: palm，基于 heaven 派生）
//  背景叠加「如来五指」远柱 / 终点如来掌心（goalKind: palm）
//  两幕：掌中世界 · 五行山压顶
// ============================================================
import { art as HV } from '../l10/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawRulaiArt } from '../../art/people.js';
import { getLang } from '../../i18n.js';

/* ---------------- 背景：天边五根肉红柱（如来五指） ---------------- */
function drawPalmBg(ctx, t, camX) {
  HV.drawBackground(ctx, t, camX);
  // 极远处五根柱子（视差极小，暗示 "天边五柱"）
  ctx.save();
  const off = -camX * 0.02;
  for (let i = 0; i < 5; i++) {
    const bx = 150 + i * 160 + off;
    const bxw = ((bx % 1400) + 1400) % 1400 - 100;
    const hgt = 150 + (i === 2 ? 40 : i === 1 || i === 3 ? 20 : 0);
    const g = ctx.createLinearGradient(0, 300 - hgt, 0, 330);
    g.addColorStop(0, 'rgba(240,170,150,0.42)');
    g.addColorStop(1, 'rgba(230,140,130,0.14)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(bxw - 34, 340);
    ctx.quadraticCurveTo(bxw - 32, 330 - hgt, bxw, 330 - hgt);
    ctx.quadraticCurveTo(bxw + 32, 330 - hgt, bxw + 34, 340);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 终点：如来掌心（goalKind: palm） ---------------- */
function drawPalmGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 320 || x + w < -320) return;
  const cx = x + w / 2, by = y + h;

  // 掌心（金色巨掌从云中伸出，五指张开朝上）
  ctx.save();
  // 云
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  for (let i = 0; i < 5; i++) ctx.beginPath(), ctx.arc(cx - 120 + i * 60, by + 10, 40, 0, TAU), ctx.fill();

  // 手掌（肉金渐变）
  const pg = ctx.createLinearGradient(cx - 130, by - 150, cx + 130, by);
  pg.addColorStop(0, '#FFE2C4');
  pg.addColorStop(0.5, '#F6C49A');
  pg.addColorStop(1, '#D89A70');
  // 掌根（手腕）
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.moveTo(cx - 70, by + 8);
  ctx.quadraticCurveTo(cx - 92, by - 60, cx - 100, by - 110);
  ctx.quadraticCurveTo(cx - 40, by - 140, cx + 40, by - 140);
  ctx.quadraticCurveTo(cx + 92, by - 110, cx + 70, by + 8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 五指（拇指 + 四指，扇形）
  const FINGERS = [
    { bx: -100, ang: -0.62, len: 92, wd: 24 },   // 拇指
    { bx: -74, ang: -0.14, len: 120, wd: 22 },
    { bx: -34, ang: -0.04, len: 140, wd: 23 },
    { bx: 8, ang: 0.04, len: 132, wd: 22 },
    { bx: 46, ang: 0.16, len: 108, wd: 20 },
  ];
  for (const f of FINGERS) {
    ctx.save();
    ctx.translate(cx + f.bx, by - 128);
    ctx.rotate(f.ang + Math.sin(t * 1.1 + f.bx) * 0.012);
    const fg = ctx.createLinearGradient(-f.wd, 0, f.wd, -f.len);
    fg.addColorStop(0, '#FFDDBE');
    fg.addColorStop(1, '#E8A878');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(-f.wd, 6);
    ctx.lineTo(-f.wd * 0.9, -f.len + f.wd);
    ctx.quadraticCurveTo(0, -f.len - 8, f.wd * 0.9, -f.len + f.wd);
    ctx.lineTo(f.wd, 6);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
    // 指节纹
    ctx.strokeStyle = 'rgba(160,100,70,0.45)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-f.wd + 4, -f.len * 0.42); ctx.lineTo(f.wd - 4, -f.len * 0.42); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-f.wd + 4, -f.len * 0.68); ctx.lineTo(f.wd - 4, -f.len * 0.68); ctx.stroke();
    ctx.restore();
  }
  // 掌心纹（「卍」+ 掌纹）
  ctx.strokeStyle = 'rgba(170,110,70,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 54, by - 100); ctx.quadraticCurveTo(cx, by - 66, cx + 54, by - 96);
  ctx.moveTo(cx - 40, by - 52); ctx.quadraticCurveTo(cx, by - 30, cx + 42, by - 54);
  ctx.stroke();
  ctx.fillStyle = 'rgba(200,60,50,0.85)';
  ctx.font = `800 34px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('卍', cx, by - 84);
  ctx.restore();

  // 佛光
  const gl = ctx.createRadialGradient(cx, by - 150, 10, cx, by - 150, 240);
  gl.addColorStop(0, `rgba(255,244,200,${0.45 + Math.sin(t * 2.2) * 0.1})`);
  gl.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 260, by - 400, 520, 420);
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.42 + i * 0.0625) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, cx - 120 + (i * 41) % 240, by - 20 - ph * 280, 2.4 + (i % 3), '#FFF2C8');
    ctx.restore();
  }
}

function drawEntities(ctx, world, t) {
  const palm = world.level && world.level.goalKind === 'palm';
  if (!palm) { HV.drawEntities(ctx, world, t); return; }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  HV.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 320 || e.x > cam + W + 320) continue;
    drawPalmGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：掌中世界 ---------------- */
/* 名牌 */
function namePlate17(ctx, x, y, zh, en, fs) {
  const size = fs || 15;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(56, ctx.measureText(txt).width + 26);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -14, w, 28, 5, 'rgba(40,22,16,0.86)', '#E8C45A', 1.6);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}

function bubble17(ctx, x, y, lines, tailX) {
  ctx.save();
  ctx.font = `700 15px ${FONT}`;
  let w = 0;
  for (const l of lines) w = Math.max(w, ctx.measureText(l).width);
  w += 34;
  const h = lines.length * 21 + 22;
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(-w / 2 + 12, -h / 2);
  ctx.lineTo(w / 2 - 12, -h / 2);
  ctx.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + 12);
  ctx.lineTo(w / 2, h / 2 - 12);
  ctx.quadraticCurveTo(w / 2, h / 2, w / 2 - 12, h / 2);
  ctx.lineTo(-w / 2 + 12, h / 2);
  ctx.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - 12);
  ctx.lineTo(-w / 2, -h / 2 + 12);
  ctx.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + 12, -h / 2);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,251,240,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(130,80,40,0.75)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 10, h / 2 - 1); ctx.lineTo(tx + 6, h / 2 + 26); ctx.lineTo(tx + 14, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,251,240,0.94)'; ctx.fill();
  ctx.fillStyle = '#5A2E10';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 18 + i * 21));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 一根手指（共用的肉红巨柱） */
function finger(ctx, bx, topY, halfW, baseY, t, idx) {
  const fg = ctx.createLinearGradient(bx - halfW, 0, bx + halfW, 0);
  fg.addColorStop(0, '#D08A62');
  fg.addColorStop(0.35, '#FFD3AE');
  fg.addColorStop(0.75, '#F0A87E');
  fg.addColorStop(1, '#B8704E');
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.moveTo(bx - halfW, baseY);
  ctx.lineTo(bx - halfW, topY + halfW * 0.9);
  ctx.quadraticCurveTo(bx - halfW, topY, bx, topY);
  ctx.quadraticCurveTo(bx + halfW, topY, bx + halfW, topY + halfW * 0.9);
  ctx.lineTo(bx + halfW, baseY);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(120,64,44,0.7)'; ctx.lineWidth = 2.2; ctx.stroke();
  // 指甲（月牙）
  ctx.fillStyle = 'rgba(255,238,224,0.75)';
  ctx.beginPath();
  ctx.ellipse(bx, topY + halfW * 0.42, halfW * 0.44, halfW * 0.34, 0, 0, TAU);
  ctx.fill();
  // 指节横纹
  ctx.strokeStyle = 'rgba(150,84,58,0.45)'; ctx.lineWidth = 2;
  for (let k = 1; k <= 2; k++) {
    const yy = topY + halfW * 0.9 + ((baseY - topY) * 0.22) * k;
    ctx.beginPath(); ctx.moveTo(bx - halfW * 0.72, yy); ctx.quadraticCurveTo(bx, yy + 8, bx + halfW * 0.72, yy); ctx.stroke();
  }
}

function scenePalmWorld(ctx, t, prog) {
  /* ---- 暖金天幕 + 云海 ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#FFE8CC');
  g.addColorStop(0.42, '#FFD2A6');
  g.addColorStop(0.78, '#E8A47E');
  g.addColorStop(1, '#7A4234');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 云海（底部）
  for (let i = 0; i < 14; i++) {
    const cx = ((i * 121 + t * 5) % (W + 220)) - 110;
    ctx.fillStyle = 'rgba(255,252,244,0.82)';
    ctx.beginPath();
    ctx.arc(cx, 448 + (i % 3) * 12, 50, 0, TAU);
    ctx.arc(cx + 50, 456 + (i % 3) * 12, 38, 0, TAU);
    ctx.fill();
  }

  /* ---- 如来的巨掌（掌心朝上，五指＝五根肉红巨柱） ---- */
  ctx.save();
  ctx.translate(0, -26);
  // 腕臂（从掌心右缘伸向如来）
  const armG = ctx.createLinearGradient(600, 420, 880, 440);
  armG.addColorStop(0, '#F6B88E');
  armG.addColorStop(1, '#CE8458');
  ctx.fillStyle = armG;
  ctx.beginPath();
  ctx.moveTo(646, 392);
  ctx.quadraticCurveTo(770, 372, 880, 392);
  ctx.lineTo(880, 438);
  ctx.quadraticCurveTo(760, 428, 640, 430);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(120,64,44,0.6)'; ctx.lineWidth = 2.2; ctx.stroke();
  // 掌面
  const pg = ctx.createLinearGradient(380, 250, 820, 440);
  pg.addColorStop(0, '#F6B88E');
  pg.addColorStop(0.5, '#FFD8B4');
  pg.addColorStop(1, '#D08A62');
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.moveTo(452, 424);
  ctx.quadraticCurveTo(400, 356, 470, 330);
  ctx.quadraticCurveTo(560, 300, 700, 322);
  ctx.quadraticCurveTo(792, 336, 780, 404);
  ctx.quadraticCurveTo(774, 440, 700, 442);
  ctx.lineTo(520, 442);
  ctx.quadraticCurveTo(476, 442, 452, 424);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(120,64,44,0.7)'; ctx.lineWidth = 2.4; ctx.stroke();
  // 掌纹
  ctx.strokeStyle = 'rgba(168,96,68,0.45)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(500, 356); ctx.quadraticCurveTo(600, 330, 690, 356); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(500, 386); ctx.quadraticCurveTo(600, 366, 706, 392); ctx.stroke();
  // 五指（食指到小指 + 拇指）
  const F = [[474, 240, 26], [532, 176, 28], [594, 196, 27], [652, 236, 25]];
  for (let i = 0; i < F.length; i++) finger(ctx, F[i][0], F[i][1], F[i][2], 344, t, i);
  // 拇指（左侧斜出，短粗）
  ctx.save();
  ctx.translate(430, 384);
  ctx.rotate(-0.42);
  finger(ctx, 0, -104, 30, 36, t, 9);
  ctx.restore();
  ctx.restore();   // 巨掌组结束

  /* ---- 中指上的题字：「齐天大圣到此一游」 ---- */
  ctx.save();
  ctx.translate(532, 190);
  ctx.font = `800 19px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  const LET = getLang() === 'zh' ? ['齐', '天', '大', '圣', '到', '此', '一', '游'] : ['W', 'U', 'K', 'O', 'N', 'G', '!'];
  const step = 15;
  for (let i = 0; i < LET.length; i++) {
    ctx.strokeStyle = 'rgba(255,244,230,0.95)'; ctx.lineWidth = 4.5;
    ctx.strokeText(LET[i], 0, i * step);
    ctx.fillStyle = '#B01E14';
    ctx.fillText(LET[i], 0, i * step);
  }
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 柱脚猴尿（黄色水渍 + 热气） ---- */
  ctx.save();
  ctx.fillStyle = 'rgba(232,190,60,0.82)';
  ctx.beginPath();
  ctx.ellipse(528, 328, 36, 10, 0, 0, TAU);
  ctx.ellipse(500, 314, 20, 8, 0, 0, TAU);
  ctx.ellipse(562, 322, 22, 8, 0, 0, TAU);
  ctx.fill();
  // 顺柱下淌
  ctx.fillStyle = 'rgba(232,190,60,0.7)';
  ctx.beginPath();
  ctx.moveTo(520, 322); ctx.quadraticCurveTo(510, 300, 518, 282);
  ctx.quadraticCurveTo(526, 300, 536, 322); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,236,150,0.7)';
  ctx.beginPath(); ctx.ellipse(536, 314, 18, 5, 0, 0, TAU); ctx.fill();
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.5 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(255,240,180,${(1 - ph) * 0.5})`;
    ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(512 + i * 12, 306 - ph * 26);
    ctx.quadraticCurveTo(518 + i * 12, 314 - ph * 26, 508 + i * 12, 318 - ph * 26);
    ctx.stroke();
  }
  ctx.restore();
  namePlate17(ctx, 420, 292, '柱脚撒尿', 'A PUDDLE', 12);

  /* ---- 筋斗云（左下→五指，来回虚线） ---- */
  ctx.save();
  ctx.strokeStyle = 'rgba(255,250,230,0.9)';
  ctx.lineWidth = 3.4; ctx.setLineDash([9, 10]); ctx.lineDashOffset = -t * 24;
  ctx.beginPath();
  ctx.moveTo(212, 404);
  ctx.quadraticCurveTo(120, 260, 250, 208);
  ctx.quadraticCurveTo(360, 168, 470, 214);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  namePlate17(ctx, 196, 250, '一筋斗十万八千里', 'A SOMERSAULT: 108,000 LI', 13);

  /* ---- 悟空（左，立筋斗云上，昂头看五柱） ---- */
  const fx = 236, fy = 372 + Math.sin(t * 1.8) * 6;
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.96)';
  ctx.beginPath();
  ctx.arc(fx - 42, fy + 16, 22, 0, TAU); ctx.arc(fx, fy + 6, 30, 0, TAU); ctx.arc(fx + 44, fy + 16, 22, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(150,170,200,0.55)'; ctx.lineWidth = 1.8; ctx.stroke();
  // 拖尾
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(fx - 70, fy + 26); ctx.quadraticCurveTo(fx - 150, fy + 58 + Math.sin(t * 3) * 8, fx - 210, fy + 40); ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.translate(fx, fy + 8);
  ctx.scale(2.15, 2.15);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, form: { armor: true, staff: true, cloud: false } }), t);
  ctx.restore();
  namePlate17(ctx, fx, fy - 150, '齐天大圣', 'GREAT SAGE', 14);
  bubble17(ctx, fx + 24, fy - 214, getLang() === 'zh' ? ['这里便是天尽头！'] : 'So this is the end of sky!', fx);

  /* ---- 如来（右，含笑摊掌） ---- */
  const hg = ctx.createRadialGradient(906, 300, 16, 906, 300, 160);
  hg.addColorStop(0, `rgba(255,244,190,${0.5 + Math.sin(t * 2) * 0.1})`);
  hg.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = hg;
  ctx.fillRect(740, 130, 320, 320);
  ctx.save();
  ctx.translate(900, 428);
  ctx.scale(2.05, 2.05);
  drawRulaiArt(ctx, 0, 0, t, 0.4);
  ctx.restore();
  namePlate17(ctx, 900, 300, '如来佛祖', 'THE TATHAGATA', 15);
  bubble17(ctx, 830, 236, getLang() === 'zh'
    ? ['你若有本事，一筋斗翻出', '我这手掌，便算你赢。']
    : ['Somersault clear of my palm', 'and the wager is yours.'], 880);

  /* ---- 五柱说明牌 ---- */
  namePlate17(ctx, 320, 300, '五根肉红柱子撑天', 'FIVE FLESH-RED PILLARS', 13);

  /* ---- 金屑 ---- */
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.3 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8;
    sparkle(ctx, 40 + ((i * 149) % (W - 80)) + Math.sin(t + i) * 12, 90 + ph * 300, 2.2 + (i % 3), '#FFF2C0');
    ctx.restore();
  }
}

/* ---------------- 结局幕：五行山压顶 ---------------- */
function sceneFiveMounts(ctx, t, prog) {
  /* ---- 暮色天幕 ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2E3A6E');
  g.addColorStop(0.4, '#6C5C90');
  g.addColorStop(0.74, '#D08A6E');
  g.addColorStop(1, '#2E2220');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 星点
  for (let i = 0; i < 36; i++) {
    ctx.globalAlpha = 0.25 + 0.45 * Math.abs(Math.sin(t * 0.8 + i));
    ctx.fillStyle = '#FFF3D0';
    ctx.fillRect((i * 191) % W, 90 + (i * 79) % 190, 2, 2);
  }
  ctx.globalAlpha = 1;
  // 云带
  for (const [cy2, cxx] of [[268, 320], [238, 760], [300, 520]]) {
    ctx.fillStyle = 'rgba(230,220,240,0.16)';
    ctx.beginPath(); ctx.ellipse(cxx, cy2, 230, 14, 0, 0, TAU); ctx.fill();
  }

  /* ---- 如来（左上云端，翻掌下压） ---- */
  ctx.save();
  ctx.fillStyle = 'rgba(255,252,244,0.94)';
  ctx.beginPath();
  ctx.arc(108, 244, 24, 0, TAU); ctx.arc(150, 236, 30, 0, TAU); ctx.arc(192, 244, 24, 0, TAU); ctx.fill();
  ctx.restore();
  const hg = ctx.createRadialGradient(148, 226, 14, 148, 226, 150);
  hg.addColorStop(0, `rgba(255,244,190,${0.4 + Math.sin(t * 2) * 0.1})`);
  hg.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = hg;
  ctx.fillRect(10, 90, 290, 300);
  ctx.save();
  ctx.translate(146, 246 + Math.sin(t * 1.3) * 3);
  ctx.scale(1.15, 1.15);
  drawRulaiArt(ctx, 0, 0, t, 0.3);
  ctx.restore();
  namePlate17(ctx, 236, 190, '如来佛祖', 'THE TATHAGATA', 14);
  // 下压之手（掌面朝下 + 五指）+ 红色压势箭头
  ctx.save();
  // 手臂：如来 → 掌
  ctx.save();
  const ag = ctx.createLinearGradient(190, 240, 380, 300);
  ag.addColorStop(0, '#FFD8B4'); ag.addColorStop(1, '#D08A62');
  ctx.strokeStyle = ag; ctx.lineWidth = 30; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(196, 258); ctx.quadraticCurveTo(300, 250, 392, 300); ctx.stroke();
  ctx.strokeStyle = 'rgba(120,64,44,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(196, 274); ctx.quadraticCurveTo(300, 266, 392, 316); ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.translate(420, 312);
  ctx.rotate(0.2);
  const hgd = ctx.createLinearGradient(0, -20, 0, 70);
  hgd.addColorStop(0, '#FFD8B4'); hgd.addColorStop(1, '#D08A62');
  ctx.fillStyle = hgd;
  // 掌
  ctx.beginPath(); ctx.ellipse(0, 0, 46, 26, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(120,64,44,0.7)'; ctx.lineWidth = 2; ctx.stroke();
  // 五指朝下
  for (let i = 0; i < 4; i++) {
    const fx2 = -30 + i * 20;
    ctx.beginPath();
    ctx.moveTo(fx2 - 8, 18); ctx.lineTo(fx2 - 7, 58 + (i === 1 || i === 2 ? 10 : 0));
    ctx.quadraticCurveTo(fx2, 68 + (i === 1 || i === 2 ? 10 : 0), fx2 + 7, 58 + (i === 1 || i === 2 ? 10 : 0));
    ctx.lineTo(fx2 + 8, 18); ctx.closePath();
    ctx.fillStyle = hgd; ctx.fill();
    ctx.strokeStyle = 'rgba(120,64,44,0.6)'; ctx.lineWidth = 1.6; ctx.stroke();
  }
  ctx.restore();
  // 压势箭头（红，下压）
  ctx.save();
  ctx.globalAlpha = 0.75 + Math.sin(t * 3) * 0.15;
  ctx.fillStyle = '#E8443A';
  for (let i = 0; i < 3; i++) {
    const ay = 322 + i * 28;
    ctx.beginPath();
    ctx.moveTo(430, ay); ctx.lineTo(452, ay + 15); ctx.lineTo(438, ay + 15);
    ctx.lineTo(438, ay + 32); ctx.lineTo(422, ay + 32); ctx.lineTo(422, ay + 15);
    ctx.lineTo(408, ay + 15); ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  /* ---- 五行山（五峰连体，按金木水火土配色 + 名牌） ---- */
  const PEAKS = [
    { x: 150, h: 178, c1: '#D8D2C0', c2: '#8E8672', tag: '金', en: 'METAL' },
    { x: 336, h: 214, c1: '#8FBF86', c2: '#3E6C42', tag: '木', en: 'WOOD' },
    { x: 528, h: 240, c1: '#8AC6E0', c2: '#2E5E7A', tag: '水', en: 'WATER' },
    { x: 716, h: 212, c1: '#E8A46C', c2: '#9A4A2E', tag: '火', en: 'FIRE' },
    { x: 898, h: 180, c1: '#C9A876', c2: '#6E5236', tag: '土', en: 'EARTH' },
  ];
  const baseY = 468;
  // 山体（先画整体外轮廓，再逐峰着色）
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, baseY);
  for (const pk of PEAKS) {
    ctx.quadraticCurveTo(pk.x - 96, baseY - pk.h * 0.42, pk.x, baseY - pk.h);
    ctx.quadraticCurveTo(pk.x + 96, baseY - pk.h * 0.42, pk.x + 100, baseY);
  }
  ctx.lineTo(W, baseY);
  ctx.closePath();
  ctx.fillStyle = '#2E3A42';
  ctx.fill();
  ctx.save();
  ctx.clip();
  for (const pk of PEAKS) {
    const pg2 = ctx.createLinearGradient(pk.x - 110, baseY - pk.h, pk.x + 110, baseY);
    pg2.addColorStop(0, pk.c1);
    pg2.addColorStop(1, pk.c2);
    ctx.fillStyle = pg2;
    ctx.beginPath();
    ctx.moveTo(pk.x - 130, baseY);
    ctx.quadraticCurveTo(pk.x - 96, baseY - pk.h * 0.42, pk.x, baseY - pk.h);
    ctx.quadraticCurveTo(pk.x + 96, baseY - pk.h * 0.42, pk.x + 130, baseY);
    ctx.closePath(); ctx.fill();
    // 岩纹
    ctx.strokeStyle = 'rgba(20,26,32,0.25)'; ctx.lineWidth = 2;
    for (let k = 1; k <= 3; k++) {
      const yy = baseY - pk.h * (0.24 * k);
      ctx.beginPath(); ctx.moveTo(pk.x - 62 + k * 8, yy); ctx.quadraticCurveTo(pk.x, yy - 16, pk.x + 58 - k * 8, yy); ctx.stroke();
    }
  }
  ctx.restore();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.restore();

  // 峰的五行名牌（山腰）
  for (const pk of PEAKS) {
    const py = pk.tag === '水' ? baseY - pk.h * 0.5 : baseY - pk.h * 0.5;
    const pxx = pk.tag === '水' ? pk.x - 96 : pk.x;
    namePlate17(ctx, pxx, py, pk.tag + '行山', pk.en + ' PEAK', 13);
  }
  // 山名大牌
  ctx.save();
  ctx.translate(528, baseY - 240 - 46);
  oRR(ctx, -82, -20, 164, 40, 6, 'rgba(20,18,40,0.88)', '#E8C45A', 2.2);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '五 行 山' : 'FIVE PEAKS', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 六字真言金帖（贴在中峰顶，金光） ---- */
  const sx2 = 528, sy2 = baseY - 240 + 34;
  ctx.save();
  ctx.translate(sx2, sy2);
  ctx.rotate(-0.05 + Math.sin(t * 1.4) * 0.02);
  oRR(ctx, -88, -24, 176, 48, 5, '#FFE9A8', '#B8742E', 2.6);
  ctx.fillStyle = '#B3322C';
  ctx.font = `800 21px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('唵 嘛 呢 叭 咪 吽', 0, 2);
  ctx.restore();
  const sg = ctx.createRadialGradient(sx2, sy2, 6, sx2, sy2, 150);
  sg.addColorStop(0, `rgba(255,240,180,${0.5 + Math.sin(t * 3) * 0.14})`);
  sg.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(sx2 - 160, sy2 - 160, 320, 320);
  namePlate17(ctx, sx2 + 168, sy2 + 52, '六字真言帖', 'SIX-SYLLABLE SEAL', 13);

  /* ---- 悟空：压在石缝里，只露头 + 伸出一只手 ---- */
  const wx = 528, wy = 424;
  // 石缝（两层岩石压住身体）
  ctx.save();
  ctx.fillStyle = '#1A2228';
  ctx.beginPath();
  ctx.moveTo(wx - 60, 424);
  ctx.quadraticCurveTo(wx - 52, 356, wx, 352);
  ctx.quadraticCurveTo(wx + 54, 356, wx + 62, 424);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  // 悟空头（在缝里，抬头）
  ctx.save();
  ctx.translate(wx, 396);
  ctx.scale(2.0, 2.0);
  sph(ctx, 0, -18, 15, 14, '#FFE0BE', '#E8BC92', '#B8875E', INK, 1.6);
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, -26, 15, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
  // 眼（金光 + 红瞳）
  ctx.fillStyle = '#FFF2B0';
  ctx.beginPath(); ctx.arc(-5.4, -18, 3.4, 0, TAU); ctx.arc(5.4, -18, 3.4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.arc(-5.4, -18, 1.7, 0, TAU); ctx.arc(5.4, -18, 1.7, 0, TAU); ctx.fill();
  // 怒眉 + 咬牙
  ctx.strokeStyle = '#8A3A2A'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-9, -24); ctx.lineTo(-3, -22); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(9, -24); ctx.lineTo(3, -22); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-5, -8); ctx.quadraticCurveTo(0, -11, 5, -8); ctx.stroke();
  // 咬紧的牙
  ctx.fillStyle = '#FBF6E6';
  ctx.fillRect(-4, -9.6, 8, 2.4);
  ctx.restore();
  // 伸出来的一只手（扒着石缝，五指张开）
  ctx.save();
  ctx.translate(wx + 74, 392);
  ctx.rotate(-0.32 + Math.sin(t * 2.2) * 0.04);
  // 手臂（从石缝里伸出来）
  ctx.strokeStyle = '#FFE0BE'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-30, 16); ctx.lineTo(-4, 2); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-30, 22); ctx.lineTo(-4, 7); ctx.stroke();
  ctx.fillStyle = '#FFE0BE';
  ctx.beginPath(); ctx.ellipse(0, 0, 13, 11, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(6, -12, 3.6, 7, 0.3, 0, TAU);
  ctx.ellipse(11, -6, 3.6, 7, 0.7, 0, TAU);
  ctx.ellipse(13, 2, 3.6, 7, 1.1, 0, TAU);
  ctx.fill(); ctx.stroke();
  ctx.restore();
  namePlate17(ctx, wx - 152, 388, '压在山下 · 只露头与一手', 'PINNED — HEAD AND ONE HAND SHOW', 12);
  // 眼金光
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const sd of [-1, 1]) {
    const rg = ctx.createLinearGradient(wx + sd * 12, 362, wx + sd * 74, 358);
    rg.addColorStop(0, 'rgba(255,244,180,0.85)');
    rg.addColorStop(1, 'rgba(255,210,90,0)');
    ctx.strokeStyle = rg; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(wx + sd * 12, 362); ctx.lineTo(wx + sd * 74, 358); ctx.stroke();
  }
  ctx.restore();

  /* ---- 苔藓 / 野草 / 藤蔓（五百年了） ---- */
  ctx.fillStyle = 'rgba(108,166,108,0.85)';
  for (const pk of PEAKS) {
    ctx.beginPath(); ctx.ellipse(pk.x + 22, baseY - pk.h + 22, 34, 11, 0.12, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(pk.x - 40, baseY - pk.h * 0.56, 22, 8, -0.1, 0, TAU); ctx.fill();
  }
  // 草
  ctx.strokeStyle = '#6FB86A'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (let i = 0; i < 22; i++) {
    const gx = 24 + i * 46, gy = 464;
    const sway = Math.sin(t * 1.6 + i) * 3;
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.quadraticCurveTo(gx + sway, gy - 12, gx + sway + 4, gy - 20); ctx.stroke();
  }
  // 藤蔓（从山顶垂下）
  ctx.strokeStyle = 'rgba(96,150,96,0.9)'; ctx.lineWidth = 3;
  for (const [vx, vtop, vlen] of [[392, 274, 80], [458, 258, 70], [616, 262, 72], [752, 282, 70]]) {
    ctx.beginPath();
    ctx.moveTo(vx, vtop);
    ctx.bezierCurveTo(vx + 14, vtop + vlen * 0.4, vx - 14 + Math.sin(t * 1.4) * 4, vtop + vlen * 0.7, vx + 4, vtop + vlen);
    ctx.stroke();
  }

  /* ---- 地面 ---- */
  ctx.fillStyle = '#1E2830';
  ctx.fillRect(0, baseY, W, H - baseY);
  ctx.fillStyle = 'rgba(150,190,150,0.35)';
  ctx.fillRect(0, baseY, W, 4);

  /* ---- 牧童 / 路人？（不提，避免节外生枝） ---- */
  /* ---- 落尘 ---- */
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.4 + i * 0.1) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.45;
    ctx.fillStyle = '#D8C8B8';
    ctx.beginPath();
    ctx.arc(60 + ((i * 149) % (W - 120)), 200 + ph * 220, 3 + (i % 3), 0, TAU);
    ctx.fill();
    ctx.restore();
  }
}

export const art = {
  ...HV,
  name: 'palm',
  staticTiles: true,
  drawBackground: drawPalmBg,
  drawEntities,
  scenes: {
    ...HV.scenes,
    palmWorld: scenePalmWorld,
    fiveMounts: sceneFiveMounts,
  },
};
