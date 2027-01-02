// ============================================================
//  levels/l54/art.js —— 48-1 · 冰封通天河（theme: binghe，基于 l53 tongtian 派生）
//  第48回：灵感大王弄寒风、飘大雪，冻住通天河；唐僧踏冰落水被擒
//  终点「冰河裂窟」（goalKind: ice）
//  两幕：寒风冻河 / 冰裂落水
// ============================================================
import { art as TT } from '../l53/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 背景：风雪通天河 ---------------- */
function drawIceBg(ctx, t, camX) {
  TT.drawBackground(ctx, t, camX);
  // 寒夜压暗（青白）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(18,30,48,0.86)');
  g.addColorStop(0.5, 'rgba(40,58,78,0.72)');
  g.addColorStop(1, 'rgba(14,20,28,0.9)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 冰面（覆盖下半幅）
  const ig = ctx.createLinearGradient(0, 360, 0, 620);
  ig.addColorStop(0, 'rgba(196,224,240,0.82)');
  ig.addColorStop(1, 'rgba(120,158,190,0.9)');
  ctx.fillStyle = ig;
  ctx.fillRect(0, 360, W, H - 360);
  // 冰纹（裂纹线）
  ctx.strokeStyle = 'rgba(250,254,255,0.5)'; ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    const bx = (((i * 220 - camX * 0.6) % (W + 300) + W + 300) % (W + 300)) - 150;
    ctx.beginPath();
    ctx.moveTo(bx, 400 + (i % 3) * 40);
    ctx.lineTo(bx + 60, 428 + (i % 3) * 40);
    ctx.lineTo(bx + 30, 462 + (i % 3) * 40);
    ctx.stroke();
  }
  // 大雪（斜飞）
  for (let i = 0; i < 90; i++) {
    const sx = (i * 137 + t * 90) % (W + 80) - 40;
    const sy = (i * 89 + t * 150) % (H + 60) - 30;
    ctx.fillStyle = `rgba(255,255,255,${0.35 + (i % 3) * 0.16})`;
    ctx.beginPath();
    ctx.arc(sx, sy, 1.6 + (i % 3) * 0.8, 0, TAU);
    ctx.fill();
  }
  // 风声线
  for (let i = 0; i < 5; i++) {
    const wy = 120 + i * 66;
    ctx.strokeStyle = `rgba(220,240,255,${0.1 + Math.sin(t * 2 + i) * 0.04})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(((i * 260 - camX * 0.8) % (W + 400) + W + 400) % (W + 400) - 200, wy);
    ctx.quadraticCurveTo(200 + i * 100, wy - 26, 620 + i * 60, wy);
    ctx.stroke();
  }
}

/* ---------------- 冰窟（冰面裂口） ---------------- */
export function drawIceHole(ctx, cx, by, t, s = 1) {
  ctx.save();
  ctx.translate(cx, by); ctx.scale(s, s);
  // 冰台
  ctx.fillStyle = '#CFE4F2';
  ctx.beginPath(); ctx.ellipse(0, -18, 210, 36, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(120,160,190,0.9)'; ctx.lineWidth = 3; ctx.stroke();
  // 裂口（深蓝黑洞）
  ctx.fillStyle = '#0E2038';
  ctx.beginPath(); ctx.ellipse(0, -22, 96, 22, 0, 0, TAU); ctx.fill();
  // 洞中水光
  ctx.fillStyle = `rgba(70,140,190,${0.4 + Math.sin(t * 2) * 0.1})`;
  ctx.beginPath(); ctx.ellipse(0, -18, 78, 14, 0, 0, TAU); ctx.fill();
  // 放射裂纹
  ctx.strokeStyle = 'rgba(250,254,255,0.8)'; ctx.lineWidth = 3.4;
  for (let i = 0; i < 7; i++) {
    const a = -0.2 + i * 0.34;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 96, -22 + Math.sin(a) * 22);
    ctx.lineTo(Math.cos(a) * 168, -20 + Math.sin(a) * 34);
    ctx.lineTo(Math.cos(a) * 206, -30 + Math.sin(a) * 40);
    ctx.stroke();
  }
  // 冒出的水花
  for (let i = 0; i < 6; i++) {
    const ph = (t * 1.1 + i * 0.17) % 1;
    ctx.fillStyle = `rgba(210,236,252,${0.5 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(-70 + i * 28, -30 - ph * 60, 8 - ph * 4, 12 - ph * 6, 0.3, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 终点：冰河裂窟（goalKind: ice） ---------------- */
function drawIceGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  // 窟口寒光
  const cx = x + w / 2, by = y + h;
  const gl = ctx.createRadialGradient(cx, by - 60, 20, cx, by - 60, 380);
  gl.addColorStop(0, `rgba(190,230,255,${0.28 + Math.sin(t * 1.8) * 0.08})`);
  gl.addColorStop(1, 'rgba(170,210,250,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 400, by - 440, 800, 480);

  drawIceHole(ctx, cx, by, t, 1.4);

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.4 + i * 0.05) % 1;
    sparkle(ctx, cx - 220 + (i * 61) % 440, by - 30 - ph * 400, 2.8 + (i % 3), i % 2 ? '#DCF0FF' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'ice') {
    TT.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  TT.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawIceGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：寒风冻河 ---------------- */
/* 名牌 / 气泡 / 题板 */
function namePlate54(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(10,16,24,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble54(ctx, x, y, lines2, tailX, fs, col, stroke) {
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
  ctx.fillStyle = col || 'rgba(255,252,242,0.96)'; ctx.fill();
  ctx.strokeStyle = stroke || 'rgba(96,110,128,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = col || 'rgba(255,252,242,0.96)'; ctx.fill();
  ctx.fillStyle = '#1E2E40';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function caption54(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(8,14,22,0.86)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 灵感大王（鱼首妖王：青鳞 + 金冠 + 长须 + 鱼鳍 + 尾，驾云吹寒风） */
export function drawJadeKing54(ctx, x, y, t, s = 1.3) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.4) * 6);
  ctx.scale(s, s);
  // 云托
  ctx.fillStyle = 'rgba(232,244,252,0.92)';
  for (const [dx, rr] of [[-34, 15], [-12, 20], [12, 20], [34, 14]]) {
    ctx.beginPath(); ctx.arc(dx, 4, rr, 0, TAU); ctx.fill();
  }
  // 鱼身（青鳞渐变）
  const bg = ctx.createLinearGradient(0, -56, 0, 4);
  bg.addColorStop(0, '#5AA0C4'); bg.addColorStop(0.6, '#2E6E96'); bg.addColorStop(1, '#16385A');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-20, 2); ctx.quadraticCurveTo(-26, -38, -12, -54);
  ctx.lineTo(12, -54); ctx.quadraticCurveTo(26, -38, 20, 2);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  // 鳞片（弧形 3 排）
  ctx.strokeStyle = 'rgba(190,236,252,0.6)'; ctx.lineWidth = 2;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 2; c++) {
      ctx.beginPath();
      ctx.arc(-9 + c * 16 + (r % 2) * 7, -12 - r * 13, 8, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    }
  }
  // 鱼尾（身后）
  ctx.fillStyle = '#1E4A6E';
  ctx.beginPath();
  ctx.moveTo(-18, 0); ctx.quadraticCurveTo(-46, -6, -40, 14);
  ctx.quadraticCurveTo(-30, 6, -18, 10); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 背鳍
  ctx.fillStyle = '#2E7AA0';
  ctx.beginPath();
  ctx.moveTo(-8, -50); ctx.quadraticCurveTo(0, -70, 10, -50); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 鱼首（大嘴 + 圆眼）
  sph(ctx, 0, -66, 13, 13.6, '#7CBCDC', '#5AA0C4', '#347A9E', INK, 1.8);
  // 张开的嘴（吹风）
  ctx.fillStyle = '#0E2A42';
  ctx.beginPath();
  ctx.ellipse(-9, -62, 7.4, 5 + Math.sin(t * 5) * 1.8, 0.2, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#2E6E96'; ctx.lineWidth = 1.6; ctx.stroke();
  // 尖牙 2 枚
  ctx.fillStyle = '#FFFCF0';
  for (const dx of [-6, -12]) {
    ctx.beginPath(); ctx.moveTo(dx, -65); ctx.lineTo(dx + 3, -58); ctx.lineTo(dx + 6, -65); ctx.closePath(); ctx.fill();
  }
  // 金竖瞳眼
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.ellipse(4, -72, 5.4, 4.6, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#0E2A42';
  ctx.beginPath(); ctx.ellipse(4.6, -72, 1.8, 4, 0, 0, TAU); ctx.fill();
  // 长须 2 条（摆）
  ctx.strokeStyle = '#9ED8F0'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 9, -60);
    ctx.quadraticCurveTo(sd * (26 + Math.sin(t * 2 + sd) * 6), -64, sd * 36, -50);
    ctx.stroke();
  }
  // 金冠（三峰 + 顶珠）
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-13, -80); ctx.lineTo(-13, -92); ctx.lineTo(-5, -85);
  ctx.lineTo(0, -98); ctx.lineTo(5, -85); ctx.lineTo(13, -92);
  ctx.lineTo(13, -80); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#7A5E14'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#FFF2C0';
  ctx.beginPath(); ctx.arc(0, -100, 3.4, 0, TAU); ctx.fill();
  ctx.restore();
}

/* 鳜婆（鱼面老妇：花布巾 + 拐杖 + 鱼尾） */
export function drawGuipo54(ctx, x, y, t, s = 1.15) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.6 + 1) * 4);
  ctx.scale(s, s);
  // 灰袍
  const rg = ctx.createLinearGradient(0, -46, 0, 0);
  rg.addColorStop(0, '#8A9AA8'); rg.addColorStop(1, '#4E5C6A');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-18, 0); ctx.quadraticCurveTo(-22, -34, -10, -46);
  ctx.lineTo(10, -46); ctx.quadraticCurveTo(22, -34, 18, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 鱼尾（从裙下露出）
  ctx.fillStyle = '#4E7A96';
  ctx.beginPath();
  ctx.moveTo(-8, 0); ctx.quadraticCurveTo(-26, 6, -22, 16);
  ctx.quadraticCurveTo(-10, 12, -2, 4); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 拐杖（鱼骨杖）
  ctx.strokeStyle = '#D8E4EE'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(26, 2); ctx.lineTo(30, -54); ctx.stroke();
  ctx.fillStyle = '#D8E4EE';
  ctx.beginPath(); ctx.arc(30, -58, 6, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  // 鱼面（青灰 + 大嘴 + 圆眼）
  sph(ctx, 0, -58, 12, 12.6, '#A8C4D6', '#8AA8BC', '#5E7E92', INK, 1.6);
  ctx.fillStyle = '#0E2A42';
  ctx.beginPath(); ctx.ellipse(-2, -50, 8, 4.4 + Math.sin(t * 6) * 1.2, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.arc(-6, -62, 3.4, 0, TAU); ctx.arc(6, -62, 3.4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#0E2A42';
  ctx.beginPath(); ctx.arc(-6, -62, 1.6, 0, TAU); ctx.arc(6, -62, 1.6, 0, TAU); ctx.fill();
  // 花布头巾（蓝底黄点 + 结角）
  ctx.fillStyle = '#2E5E8A';
  ctx.beginPath();
  ctx.moveTo(-15, -64); ctx.quadraticCurveTo(0, -84, 15, -64);
  ctx.quadraticCurveTo(0, -70, -15, -64); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#F2D25A';
  for (const [dx, dy] of [[-8, -70], [0, -74], [8, -70], [-4, -66], [4, -66]]) {
    ctx.beginPath(); ctx.arc(dx, dy, 1.8, 0, TAU); ctx.fill();
  }
  // 巾结（飘带）
  ctx.strokeStyle = '#2E5E8A'; ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(14, -66);
  ctx.quadraticCurveTo(26, -58 + Math.sin(t * 2) * 4, 22, -44);
  ctx.stroke();
  ctx.restore();
}

/* 玉龙马（冰窟里探出的白马头颈） */
export function drawWhiteHorse54(ctx, x, y, t, s = 1) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 2.2) * 3);
  ctx.scale(s, s);
  // 颈
  ctx.fillStyle = '#F2F6FA';
  ctx.beginPath();
  ctx.moveTo(-12, 20); ctx.quadraticCurveTo(-6, -18, 2, -34);
  ctx.lineTo(18, -30); ctx.quadraticCurveTo(14, 4, 12, 22);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8AA8C0'; ctx.lineWidth = 2.2; ctx.stroke();
  // 头（长脸）
  ctx.fillStyle = '#F6FAFD';
  ctx.beginPath();
  ctx.moveTo(-2, -34); ctx.quadraticCurveTo(6, -54, 24, -50);
  ctx.quadraticCurveTo(42, -46, 44, -34);
  ctx.quadraticCurveTo(40, -24, 22, -24);
  ctx.quadraticCurveTo(8, -24, -2, -34);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8AA8C0'; ctx.lineWidth = 2.2; ctx.stroke();
  // 耳 2 只
  ctx.fillStyle = '#F2F6FA';
  for (const [ex, ey] of [[8, -52], [20, -54]]) {
    ctx.beginPath();
    ctx.moveTo(ex - 5, ey + 4); ctx.lineTo(ex, ey - 12); ctx.lineTo(ex + 6, ey + 3);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8AA8C0'; ctx.lineWidth = 1.8; ctx.stroke();
  }
  // 眼（惊）
  ctx.fillStyle = '#1E2E40';
  ctx.beginPath(); ctx.arc(22, -40, 3.6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(23, -41, 1.4, 0, TAU); ctx.fill();
  // 鼻
  ctx.fillStyle = '#3A4A5A';
  ctx.beginPath(); ctx.ellipse(41, -33, 3, 3.6, 0, 0, TAU); ctx.fill();
  // 鬃毛（飘）
  ctx.strokeStyle = '#CFE2F2'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(4 - i * 2, -40 + i * 10);
    ctx.quadraticCurveTo(-8 - i * 2 + Math.sin(t * 3 + i) * 4, -34 + i * 10, -14 - i * 2, -26 + i * 10);
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 序幕：冻河 ---------------- */
function sceneSnow(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#16263C');
  g.addColorStop(0.4, '#2E4A66');
  g.addColorStop(0.74, '#93B4CC');
  g.addColorStop(1, '#0E1A26');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远山雪
  ctx.fillStyle = 'rgba(190,220,240,0.35)';
  ctx.beginPath();
  ctx.moveTo(420, 380); ctx.quadraticCurveTo(560, 290, 700, 372);
  ctx.quadraticCurveTo(840, 280, W, 380);
  ctx.lineTo(W, 430); ctx.lineTo(420, 430); ctx.closePath(); ctx.fill();

  /* ---- 冰封的通天河（右侧大冰带） ---- */
  const ig = ctx.createLinearGradient(0, 364, 0, 434);
  ig.addColorStop(0, 'rgba(226,244,252,0.96)');
  ig.addColorStop(1, 'rgba(150,196,224,0.95)');
  ctx.fillStyle = ig;
  ctx.beginPath();
  ctx.moveTo(600, 364); ctx.lineTo(W, 364); ctx.lineTo(W, 434); ctx.lineTo(566, 434);
  ctx.closePath(); ctx.fill();
  // 冰面反光条 5 + 冰纹（折线）
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  for (let i = 0; i < 5; i++) ctx.fillRect(650 + i * 78, 386 + (i % 2) * 14, 62, 7);
  ctx.strokeStyle = 'rgba(110,160,196,0.85)'; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(680 + i * 88, 402); ctx.lineTo(716 + i * 88, 410);
    ctx.lineTo(680 + i * 88, 418);
    ctx.stroke();
  }
  // 冰面冷光
  const cg2 = ctx.createLinearGradient(600, 0, W, 0);
  cg2.addColorStop(0, 'rgba(200,238,255,0)');
  cg2.addColorStop(1, 'rgba(220,246,255,0.3)');
  ctx.fillStyle = cg2;
  ctx.fillRect(566, 360, W - 566, 76);
  namePlate54(ctx, 806, 350, '八百里通天河 · 冻成一块冰镜', '800 LI OF RIVER — FROZEN SOLID', 11);

  // 岸线 + 土岸（左侧，人物所立）
  ctx.fillStyle = '#3E3830';
  ctx.fillRect(0, 428, 600, 6);
  ctx.fillStyle = '#2E2A24';
  ctx.fillRect(0, 434, 600, 90);
  // 岸边雪堆
  ctx.fillStyle = 'rgba(232,244,252,0.9)';
  for (const [sx, sr] of [[60, 30], [180, 22], [330, 26], [470, 20], [560, 24]]) {
    ctx.beginPath(); ctx.ellipse(sx, 428, sr, sr * 0.4, 0, 0, TAU); ctx.fill();
  }
  // 雪
  for (let i = 0; i < 80; i++) {
    const sx = (i * 137 + t * 70) % (W + 80) - 40;
    const sy = (i * 71 + t * 180) % (H + 60) - 30;
    ctx.fillStyle = `rgba(255,255,255,${0.3 + (i % 3) * 0.16})`;
    ctx.beginPath(); ctx.arc(sx, sy, 1.8 + (i % 3) * 0.8, 0, TAU); ctx.fill();
  }

  /* ---- 灵感大王 + 鳜婆（左上云端，吹寒风） ---- */
  const kg2 = ctx.createRadialGradient(210, 300, 10, 210, 300, 150);
  kg2.addColorStop(0, 'rgba(150,220,255,0.34)');
  kg2.addColorStop(1, 'rgba(120,200,240,0)');
  ctx.fillStyle = kg2;
  ctx.beginPath(); ctx.arc(210, 300, 150, 0, TAU); ctx.fill();
  drawJadeKing54(ctx, 226, 336, t, 1.32);
  namePlate54(ctx, 226, 238, '灵感大王 · 夜弄寒风', 'THE KING SPIRIT RAISES THE WIND', 11);
  // 鳜婆（献策）
  drawGuipo54(ctx, 92, 344, t, 1.1);
  namePlate54(ctx, 92, 258, '鳜婆 · 献计', 'AUNT MANDARIN FISH', 10);
  // 吹出的寒风（扇形气线）
  ctx.strokeStyle = `rgba(220,244,255,${0.5 + Math.sin(t * 3) * 0.14})`;
  ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(270, 300 + i * 12);
    ctx.quadraticCurveTo(420, 300 + i * 16 + Math.sin(t * 2 + i) * 12, 580, 322 + i * 22);
    ctx.stroke();
  }
  // 雪片（风吹出的密集雪线）
  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.9 + i * 0.04) % 1;
    const sx = 300 + ph * 640;
    const sy = 292 + i * 6 + Math.sin(ph * 6 + i) * 16;
    ctx.strokeStyle = `rgba(255,255,255,${0.7 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 16, sy + 8); ctx.stroke();
  }
  bubble54(ctx, 214, 200, getLang() === 'zh'
    ? ['冻了这河，叫他师徒过不去！']
    : ['Freeze the river — let them not pass!'], 226, 11, 'rgba(226,246,255,0.95)', 'rgba(46,94,132,0.85)');

  /* ---- 唐僧（岸上，欢喜望冰） ---- */
  const tg = ctx.createRadialGradient(714, 388, 8, 714, 388, 130);
  tg.addColorStop(0, 'rgba(255,236,190,0.5)');
  tg.addColorStop(1, 'rgba(255,216,150,0)');
  ctx.fillStyle = tg;
  ctx.beginPath(); ctx.arc(714, 388, 130, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(714, 432);
  ctx.scale(1.38, 1.38);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate54(ctx, 714, 306, '唐僧 · 欢喜', 'TANG MONK IS PLEASED', 11);
  bubble54(ctx, 700, 252, getLang() === 'zh'
    ? ['这等厚冰，正好走得！']
    : ['Such thick ice — we can walk right over!'], 714, 11);

  /* ---- 悟空（右，劝止） ---- */
  const mg = ctx.createRadialGradient(886, 388, 8, 886, 388, 130);
  mg.addColorStop(0, 'rgba(255,236,190,0.5)');
  mg.addColorStop(1, 'rgba(255,216,150,0)');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(886, 388, 130, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(886, 432);
  ctx.scale(1.42, 1.42);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate54(ctx, 886, 306, '孙悟空 · 劝止', 'WUKONG WARNS HIM', 11);
  bubble54(ctx, 880, 252, getLang() === 'zh'
    ? ['师父且慢，', '看冰结实了再走。']
    : ['Wait, master —', 'let the ice set first.'], 886, 10);

  caption54(ctx, 500, '一夜大雪，八百里通天河冻成一块冰镜', 'One snowy night freezes eight hundred li of river into a mirror of ice');

  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.3 + i * 0.07) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 180 + ph * 230, 2.4 + (i % 3), i % 2 ? '#DCF0FF' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：冰裂落水 ---------------- */
function sceneBreak(ctx, t, prog) {
  // 结局幕可见带 y∈[189,387]：冰面压到 366
  const FLOOR = 366;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#14243A');
  g.addColorStop(0.4, '#2C4660');
  g.addColorStop(0.74, '#9CBCD4');
  g.addColorStop(1, '#0C1822');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 冰面
  const ig2 = ctx.createLinearGradient(0, FLOOR - 30, 0, FLOOR + 24);
  ig2.addColorStop(0, 'rgba(230,246,253,0.96)');
  ig2.addColorStop(1, 'rgba(136,188,220,0.96)');
  ctx.fillStyle = ig2;
  ctx.fillRect(0, FLOOR - 22, W, 60);
  // 冰面反射条 + 冰纹
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  for (let i = 0; i < 6; i++) ctx.fillRect(50 + i * 172, FLOOR - 6, 58, 6);
  ctx.strokeStyle = 'rgba(110,160,196,0.8)'; ctx.lineWidth = 2.6;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(700 + i * 80, FLOOR - 12); ctx.lineTo(730 + i * 80, FLOOR - 4);
    ctx.lineTo(700 + i * 80, FLOOR + 4);
    ctx.stroke();
  }

  /* ---- 冰窟（中，更深更破） ---- */
  drawIceHole(ctx, 596, FLOOR + 4, t, 0.78);
  // 破冰缺口（不规则锯齿）
  ctx.fillStyle = 'rgba(232,248,255,0.95)';
  ctx.beginPath();
  ctx.moveTo(468, FLOOR - 22);
  for (let i = 0; i <= 10; i++) {
    const px2 = 468 + i * 26;
    const up = i % 2 ? 12 : 4;
    ctx.lineTo(px2, FLOOR - 22 - up);
  }
  ctx.lineTo(728, FLOOR - 18); ctx.lineTo(468, FLOOR - 18); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(120,168,200,0.9)'; ctx.lineWidth = 2.4; ctx.stroke();
  // 浮冰碎块 5
  for (let i = 0; i < 5; i++) {
    const fx = 486 + i * 54 + Math.sin(t * 1.6 + i) * 4;
    const fy = FLOOR - 14 + Math.sin(t * 2 + i) * 3;
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(Math.sin(t * 1.2 + i) * 0.3);
    ctx.fillStyle = 'rgba(238,250,255,0.95)';
    ctx.fillRect(-9, -5, 18, 10);
    ctx.strokeStyle = 'rgba(120,168,200,0.85)'; ctx.lineWidth = 1.6; ctx.strokeRect(-9, -5, 18, 10);
    ctx.restore();
  }

  /* ---- 白马（冰窟里探出的马头，半没水中） ---- */
  drawWhiteHorse54(ctx, 672, FLOOR - 26, t, 0.62);

  /* ---- 唐僧（半身在水里，举手呼救） ---- */
  ctx.save();
  ctx.translate(586, FLOOR - 14);
  ctx.rotate(-0.1);
  ctx.scale(0.86, 0.86);
  const pt = pose({ animT: t, onGround: false, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 举起的手臂（自肩部连出，明确连在身上）
  const wave = Math.abs(Math.sin(t * 3)) * 12;
  ctx.strokeStyle = '#F2D3AE'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(572, FLOOR - 40);
  ctx.quadraticCurveTo(556, FLOOR - 62, 552, FLOOR - 78 - wave);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(90,60,30,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(572, FLOOR - 40);
  ctx.quadraticCurveTo(556, FLOOR - 62, 552, FLOOR - 78 - wave);
  ctx.stroke();
  ctx.fillStyle = '#F2D3AE';
  ctx.beginPath(); ctx.arc(551, FLOOR - 84 - wave, 9, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 水面（盖住胸以下）
  ctx.fillStyle = 'rgba(18,50,82,0.94)';
  ctx.beginPath();
  ctx.moveTo(500, FLOOR - 8); ctx.quadraticCurveTo(586, FLOOR - 22 + Math.sin(t * 5) * 4, 672, FLOOR - 8);
  ctx.quadraticCurveTo(586, FLOOR + 30, 500, FLOOR - 8); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(214,242,255,0.9)'; ctx.lineWidth = 3; ctx.stroke();
  // 涟漪 2 圈
  ctx.strokeStyle = `rgba(214,242,255,${0.5 + Math.sin(t * 4) * 0.16})`; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(586, FLOOR - 6, 96, 22, 0, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(586, FLOOR - 4, 130, 30, 0, 0, TAU); ctx.stroke();
  // 水花（10 点）
  for (let i = 0; i < 10; i++) {
    const ph = (t * 1.3 + i * 0.1) % 1;
    ctx.fillStyle = `rgba(226,246,255,${0.75 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(506 + i * 18, FLOOR - 16 - ph * 58, 5 - ph * 2.4, 10 - ph * 5, 0.3, 0, TAU);
    ctx.fill();
  }
  namePlate54(ctx, 586, 258, '唐僧落水 · 白马同坠', 'MONK AND HORSE IN THE HOLE', 11);
  bubble54(ctx, 566, 214, getLang() === 'zh'
    ? ['徒弟救我！冰是假的！']
    : ['Save me! The ice was false!'], 586, 11);

  /* ---- 悟空（左，急得直跳） ---- */
  const mg2 = ctx.createRadialGradient(268, 300, 8, 268, 300, 130);
  mg2.addColorStop(0, 'rgba(255,238,196,0.6)');
  mg2.addColorStop(1, 'rgba(255,216,150,0)');
  ctx.fillStyle = mg2;
  ctx.beginPath(); ctx.arc(268, 300, 130, 0, TAU); ctx.fill();
  // 跳跃弧线（虚线抛物线）
  ctx.save();
  ctx.setLineDash([9, 9]);
  ctx.strokeStyle = 'rgba(255,238,170,0.75)'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(210, FLOOR + 4);
  ctx.quadraticCurveTo(268, FLOOR - 96 - Math.abs(Math.sin(t * 5)) * 16, 326, FLOOR + 4);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  // 落点尘
  for (let i = 0; i < 4; i++) {
    const ph = (t * 2 + i * 0.25) % 1;
    ctx.fillStyle = `rgba(226,246,255,${0.6 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(206 + i * 10, FLOOR + 2 - ph * 12, 7 - ph * 3, 4, 0, 0, TAU); ctx.fill();
  }
  ctx.save();
  ctx.translate(268, FLOOR - 4 - Math.abs(Math.sin(t * 5)) * 10);
  ctx.scale(1.0, 1.0);
  const pm = pose({ animT: t, onGround: false, attackT: 0.4, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate54(ctx, 268, 250, '孙悟空 · 急得直跳', 'WUKONG LEAPS IN FRUSTRATION', 11);
  bubble54(ctx, 250, 210, getLang() === 'zh'
    ? ['师父小心！那冰是假的！']
    : ['Master, take care — that ice was false!'], 268, 10);

  /* ---- 八戒（右，俯身扶住冰窟边缘） ---- */
  const bg3 = ctx.createRadialGradient(806, 300, 8, 806, 300, 130);
  bg3.addColorStop(0, 'rgba(255,238,196,0.6)');
  bg3.addColorStop(1, 'rgba(255,216,150,0)');
  ctx.fillStyle = bg3;
  ctx.beginPath(); ctx.arc(806, 300, 130, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(792, FLOOR + 2);
  ctx.rotate(0.34);            // 朝冰窟俯身
  ctx.scale(0.92, 0.92);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 前伸扶住冰沿的手（连到冰沿）
  ctx.strokeStyle = '#F2C9A0'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(742, FLOOR - 34);
  ctx.quadraticCurveTo(716, FLOOR - 30, 700, FLOOR - 22);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(90,60,30,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(742, FLOOR - 34);
  ctx.quadraticCurveTo(716, FLOOR - 30, 700, FLOOR - 22);
  ctx.stroke();
  ctx.fillStyle = '#F2C9A0';
  ctx.beginPath(); ctx.ellipse(696, FLOOR - 20, 11, 8, -0.3, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  namePlate54(ctx, 860, 250, '猪八戒 · 扶着冰沿', 'BAJIE CLINGS TO THE ICE EDGE', 11);
  bubble54(ctx, 902, 214, getLang() === 'zh'
    ? ['师父莫慌，我拉你！']
    : ['Hold on, master — I have you!'], 860, 10);

  caption54(ctx, 378, '行到河心「咔嚓」一声 · 冰是妖法，只冻了上面一层', 'Mid-river the ice cracks — demon magic froze only the surface');

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 195 + ph * 160, 2.4 + (i % 3), i % 2 ? '#DCF0FF' : '#FFFFFF');
  }
}

export const art = {
  ...TT,
  name: 'binghe',
  staticTiles: true,
  drawBackground: drawIceBg,
  drawEntities,
  scenes: {
    ...TT.scenes,
    snow: sceneSnow,
    break: sceneBreak,
  },
};
