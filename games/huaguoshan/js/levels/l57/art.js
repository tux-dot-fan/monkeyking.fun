// ============================================================
//  levels/l57/art.js —— 50-1 · 金兜山（theme: jindou，基于 l33 pingding 派生）
//  第50回：八戒沙僧穿纳锦背心被绑，独角兕大王擒三人
//  终点「金兜洞」（goalKind: cave）
//  两幕：纳锦背心 / 三僧被擒
// ============================================================
import { art as PD } from '../l33/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 独角兕大王（青牛精） ---------------- */
export function drawDujiao(ctx, x, y, t, s = 2.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.4) * 1.2);
  // 妖袍（墨青 + 金边）
  const rg = ctx.createLinearGradient(0, -50, 0, 0);
  rg.addColorStop(0, '#3E5A66'); rg.addColorStop(0.6, '#24404C'); rg.addColorStop(1, '#12232A');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-17, 0); ctx.quadraticCurveTo(-20, -36, -9, -48);
  ctx.lineTo(9, -48); ctx.quadraticCurveTo(20, -36, 17, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 金边纹
  ctx.strokeStyle = 'rgba(232,196,90,0.65)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-14, -14); ctx.quadraticCurveTo(0, -8, 14, -14); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-16, -30); ctx.quadraticCurveTo(0, -24, 16, -30); ctx.stroke();
  // 牛首
  sph(ctx, 0, -58, 10.6, 11, '#6E8E8A', '#4E706C', '#34504E', INK, 1.5);
  // 鼻口（牛鼻）
  ctx.fillStyle = '#C8D8D0';
  ctx.beginPath(); ctx.ellipse(0, -50, 7.6, 5, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#3A4A48'; ctx.lineWidth = 1.2; ctx.stroke();
  // 鼻孔
  ctx.fillStyle = '#2A3836';
  ctx.beginPath(); ctx.arc(-2.6, -50, 1.4, 0, TAU); ctx.arc(2.6, -50, 1.4, 0, TAU); ctx.fill();
  // 独（单）角：额上一根金角
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-3.4, -68); ctx.quadraticCurveTo(0, -96, 5.4, -70);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.4; ctx.stroke();
  // 双耳
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#4E706C';
    ctx.beginPath(); ctx.ellipse(sd * 12, -64, 5.4, 3.4, sd * 0.5, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  }
  // 眼（黄，凶）
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.ellipse(-4.4, -60, 3.4, 2.6, 0, 0, TAU); ctx.ellipse(4.4, -60, 3.4, 2.6, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1E2A28';
  ctx.beginPath(); ctx.arc(-4.4, -60, 1.4, 0, TAU); ctx.arc(4.4, -60, 1.4, 0, TAU); ctx.fill();
  // 手里兵器（一根点钢枪）
  ctx.strokeStyle = '#8AA8A0'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(22, 4); ctx.lineTo(22, -66); ctx.stroke();
  ctx.fillStyle = '#D8E8E0';
  ctx.beginPath(); ctx.moveTo(18, -66); ctx.lineTo(22, -80); ctx.lineTo(26, -66); ctx.closePath(); ctx.fill();
  ctx.restore();
}

/* ---------------- 纳锦背心 ---------------- */
export function drawVest(ctx, x, y, t, s = 1.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.6) * 2);
  // 背心（锦缎：红底金纹）
  const g = ctx.createLinearGradient(0, -40, 0, 20);
  g.addColorStop(0, '#D8494E'); g.addColorStop(1, '#7A1E24');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-20, -34); ctx.lineTo(-8, -40); ctx.lineTo(-4, -28);
  ctx.lineTo(4, -28); ctx.lineTo(8, -40); ctx.lineTo(20, -34);
  ctx.quadraticCurveTo(24, 0, 16, 18);
  ctx.lineTo(-16, 18); ctx.quadraticCurveTo(-24, 0, -20, -34);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 金纹（云纹）
  ctx.strokeStyle = 'rgba(240,208,110,0.85)'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(0, -20 + i * 13, 8, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
  // 光（诱人）
  const lg = ctx.createRadialGradient(0, -10, 4, 0, -10, 52);
  lg.addColorStop(0, `rgba(255,236,170,${0.36 + Math.sin(t * 2.4) * 0.1})`);
  lg.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.arc(0, -10, 52, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 终点：金兜洞（goalKind: cave） ---------------- */
function drawCaveGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 洞口幽光
  const gl = ctx.createRadialGradient(cx, by - 190, 30, cx, by - 190, 400);
  gl.addColorStop(0, `rgba(80,150,170,${0.28 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(60,120,140,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 420, by - 600, 840, 640);

  // 山崖（洞口所在）
  ctx.fillStyle = '#2A3A40';
  ctx.beginPath();
  ctx.moveTo(cx - 300, by); ctx.lineTo(cx - 250, by - 300);
  ctx.quadraticCurveTo(cx - 40, by - 420, cx + 60, by - 330);
  ctx.lineTo(cx + 210, by - 120); ctx.lineTo(cx + 260, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 洞口（黑）
  ctx.fillStyle = '#0A1216';
  ctx.beginPath();
  ctx.moveTo(cx - 110, by); ctx.lineTo(cx - 100, by - 170);
  ctx.quadraticCurveTo(cx, by - 250, cx + 100, by - 170);
  ctx.lineTo(cx + 110, by); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4A6068'; ctx.lineWidth = 6; ctx.stroke();
  // 石匾「金兜洞」
  oRR(ctx, cx - 96, by - 300, 192, 46, 6, '#131A16', '#C8B882', 2.8);
  ctx.fillStyle = '#EDE0B0';
  ctx.font = `800 23px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('金 兜 洞', cx, by - 276);

  // 洞内石桌 + 挂着的纳锦背心
  drawVest(ctx, cx - 46, by - 150, t, 1.5);
  drawVest(ctx, cx + 46, by - 150, t + 0.4, 1.5);
  // 被绑的八戒沙僧（吊在洞侧）
  for (const [dx, who] of [[-210, 'bajie'], [210, 'sha']]) {
    ctx.save();
    ctx.translate(cx + dx, by - 150 + Math.sin(t * 1.6 + dx) * 3);
    ctx.scale(1.5, 1.5);
    ctx.rotate(dx < 0 ? 0.12 : -0.12);
    const p = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
    p.hero = { body: who };
    p.noSword = true;
    drawHeroBody(ctx, p, t);
    ctx.restore();
    // 绳子
    ctx.strokeStyle = '#B08A50'; ctx.lineWidth = 5;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(cx + dx, by - 130 + i * 16, 32, 12, 0.1, 0, TAU);
      ctx.stroke();
    }
  }

  // 独角兕大王（洞口）
  drawDujiao(ctx, cx + 150, by - 6, t, 2.2);

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.4 + i * 0.05) % 1;
    sparkle(ctx, cx - 220 + (i * 61) % 440, by - 30 - ph * 420, 2.6 + (i % 3), i % 2 ? '#C8E8F0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'cave') {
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
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawCaveGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：纳锦背心 ---------------- */
/* 名牌 / 气泡 / 题板 */
function namePlate57(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(10,14,18,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble57(ctx, x, y, lines2, tailX, fs, col, stroke) {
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
  ctx.strokeStyle = stroke || 'rgba(96,84,60,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = col || 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#22283A';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function caption57(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(10,12,16,0.86)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 石桌（放两件纳锦背心） */
function stoneTable57(ctx, cx, by, t, s = 1) {
  ctx.save();
  ctx.translate(cx, by);
  ctx.scale(s, s);
  // 桌腿 2
  ctx.fillStyle = '#5E6458';
  ctx.fillRect(-46, -34, 16, 34);
  ctx.fillRect(30, -34, 16, 34);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(-46, -34, 16, 34);
  ctx.strokeRect(30, -34, 16, 34);
  // 桌面
  const tg = ctx.createLinearGradient(0, -50, 0, -30);
  tg.addColorStop(0, '#8E968A'); tg.addColorStop(1, '#5E6458');
  ctx.fillStyle = tg;
  ctx.beginPath();
  ctx.moveTo(-64, -34); ctx.lineTo(-52, -50); ctx.lineTo(52, -50); ctx.lineTo(64, -34);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 石纹 2
  ctx.strokeStyle = 'rgba(50,56,48,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-30, -45); ctx.lineTo(10, -40); ctx.stroke();
  ctx.restore();
}

/* 枷（背心妖法 → 脖上生出的铁箍 + 链 + 符） */
function yoke57(ctx, x, y, t, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // 铁箍（套在脖颈的椭圆环，前粗后细）
  ctx.strokeStyle = '#5E6672'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.ellipse(0, 0, 22, 9, 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = '#AAB2BE'; ctx.lineWidth = 3.6;
  ctx.beginPath(); ctx.ellipse(0, -3, 22, 9, 0, Math.PI, TAU); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.ellipse(0, 0, 26.5, 13, 0, 0, TAU); ctx.stroke();
  // 锁（正面小锁）
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.roundRect(-8, 4, 16, 14, 3); ctx.fill();
  ctx.strokeStyle = '#7A5E14'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#7A5E14';
  ctx.beginPath(); ctx.arc(0, 11, 2.2, 0, TAU); ctx.fill();
  // 垂链 3 环
  ctx.strokeStyle = '#B8BEC6'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(6 + i * 2 + Math.sin(t * 3 + i) * 2, 22 + i * 9, 4.4, 6, 0.2, 0, TAU);
    ctx.stroke();
  }
  // 妖法金光（背心→枷）
  const gg = ctx.createRadialGradient(0, 0, 4, 0, 0, 40);
  gg.addColorStop(0, `rgba(255,220,120,${0.34 + Math.sin(t * 4) * 0.14})`);
  gg.addColorStop(1, 'rgba(255,200,90,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(0, 0, 40, 0, TAU); ctx.fill();
  ctx.restore();
}

/* 小妖（绿皮独角，举短棒） */
function imp57(ctx, x, y, t, s = 1, kind = 0) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 2 + kind) * 2);
  ctx.scale(s, s);
  // 身（短衣）
  ctx.fillStyle = kind ? '#5A4A6A' : '#3E6A3A';
  ctx.beginPath();
  ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-15, -26, -7, -34);
  ctx.lineTo(7, -34); ctx.quadraticCurveTo(15, -26, 12, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 腰带
  ctx.fillStyle = '#C8A03A'; ctx.fillRect(-13, -18, 26, 5);
  // 头（绿）
  sph(ctx, 0, -46, 11.4, 12, '#6AA85C', '#4E8A46', '#2E5E2A', INK, 1.6);
  // 独角
  ctx.fillStyle = '#F2E4C0';
  ctx.beginPath(); ctx.moveTo(-3, -56); ctx.lineTo(0, -70); ctx.lineTo(3.4, -56); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#7A6A3A'; ctx.lineWidth = 1.2; ctx.stroke();
  // 尖耳 2
  ctx.fillStyle = '#4E8A46';
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(sd * 10, -50); ctx.lineTo(sd * 20, -56); ctx.lineTo(sd * 12, -44);
    ctx.closePath(); ctx.fill();
  }
  // 眼
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.arc(-4.4, -48, 3, 0, TAU); ctx.arc(4.4, -48, 3, 0, TAU); ctx.fill();
  ctx.fillStyle = '#181E16';
  ctx.beginPath(); ctx.arc(-4.4, -48, 1.4, 0, TAU); ctx.arc(4.4, -48, 1.4, 0, TAU); ctx.fill();
  // 尖牙
  ctx.fillStyle = '#FFFCF0';
  ctx.beginPath(); ctx.moveTo(-5, -40); ctx.lineTo(-2, -45); ctx.lineTo(0, -40); ctx.closePath(); ctx.fill();
  // 举短棒
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(14, -14);
  ctx.lineTo(20 + Math.sin(t * 3 + kind) * 4, -46 - Math.abs(Math.sin(t * 3 + kind)) * 8);
  ctx.stroke();
  ctx.restore();
}

/* 空钵 */
function emptyBowl57(ctx, x, y, t, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#8A8E86';
  ctx.beginPath();
  ctx.moveTo(-26, -16); ctx.quadraticCurveTo(-22, 4, 0, 6);
  ctx.quadraticCurveTo(22, 4, 26, -16); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.fillStyle = '#5E625C';
  ctx.beginPath(); ctx.ellipse(0, -16, 26, 8, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#C8A03A'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}

/* ---------------- 序幕：纳锦背心 ---------------- */
function sceneVest(ctx, t, prog) {
  const FLOOR = 424;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E2A3C');
  g.addColorStop(0.4, '#3A4A5C');
  g.addColorStop(0.74, '#6A6A5A');
  g.addColorStop(1, '#12100E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远山 + 松影
  ctx.fillStyle = 'rgba(40,56,50,0.8)';
  ctx.beginPath();
  ctx.moveTo(0, 300); ctx.quadraticCurveTo(160, 210, 330, 296);
  ctx.quadraticCurveTo(520, 200, 720, 290);
  ctx.quadraticCurveTo(900, 220, W, 296);
  ctx.lineTo(W, FLOOR); ctx.lineTo(0, FLOOR); ctx.closePath(); ctx.fill();
  // 石壁（右侧，妖洞入口）
  ctx.fillStyle = '#3A3630';
  ctx.beginPath();
  ctx.moveTo(860, 180); ctx.lineTo(1024, 160); ctx.lineTo(1024, FLOOR); ctx.lineTo(840, FLOOR);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,18,14,0.7)'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(880 + i * 44, 200); ctx.lineTo(872 + i * 48, FLOOR); ctx.stroke();
  }
  // 地面
  ctx.fillStyle = '#2A2620';
  ctx.fillRect(0, FLOOR, W, H - FLOOR);
  ctx.fillStyle = '#3E3A30';
  ctx.fillRect(0, FLOOR, W, 5);
  // 舞台底光
  const bl = ctx.createLinearGradient(0, 340, 0, FLOOR);
  bl.addColorStop(0, 'rgba(160,158,150,0)');
  bl.addColorStop(1, 'rgba(170,166,158,0.26)');
  ctx.fillStyle = bl;
  ctx.fillRect(0, 340, W, FLOOR - 340);

  /* ---- 悟空画的圈子（左）+ 唐僧坐圈中 + 空钵 ---- */
  ctx.strokeStyle = `rgba(255,224,120,${0.72 + Math.sin(t * 2) * 0.16})`;
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.ellipse(160, FLOOR - 6, 96, 26, 0, 0, TAU); ctx.stroke();
  // 圈上金光
  const rg2 = ctx.createRadialGradient(160, FLOOR - 20, 10, 160, FLOOR - 20, 120);
  rg2.addColorStop(0, 'rgba(255,230,150,0.34)');
  rg2.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = rg2;
  ctx.beginPath(); ctx.arc(160, FLOOR - 20, 120, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(160, FLOOR - 22);
  ctx.scale(1.04, 1.04);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 蒲团 + 盘腿（前挡，明确「坐着」）
  ctx.fillStyle = '#C8A85A';
  ctx.beginPath(); ctx.ellipse(160, FLOOR - 14, 54, 18, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#7A6420'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.strokeStyle = 'rgba(122,100,32,0.6)'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(160, FLOOR - 16, 42 - i * 12, 12 - i * 3, 0, 0, TAU);
    ctx.stroke();
  }
  // 袈裟下摆盖腿（明确盘坐）
  ctx.fillStyle = '#B8383E';
  ctx.beginPath();
  ctx.moveTo(118, FLOOR - 26); ctx.quadraticCurveTo(160, FLOOR - 44, 202, FLOOR - 26);
  ctx.quadraticCurveTo(160, FLOOR - 4, 118, FLOOR - 26); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2.4; ctx.stroke();
  namePlate57(ctx, 160, 300, '悟空所画圈子 · 唐僧在内', 'THE CIRCLE WUKONG DREW', 11);
  bubble57(ctx, 170, 232, getLang() === 'zh'
    ? ['悟空化斋去了，', '在圈里坐着便无妨。']
    : ['Wukong has gone for food —', 'stay inside the circle and you are safe.'], 160, 10);
  emptyBowl57(ctx, 96, FLOOR - 4, t, 0.62);

  /* ---- 石桌 + 两件纳锦背心 ---- */
  stoneTable57(ctx, 470, FLOOR - 30, t, 1.06);
  drawVest(ctx, 442, FLOOR - 84, t, 0.92);
  drawVest(ctx, 512, FLOOR - 84, t + 0.6, 0.92);
  namePlate57(ctx, 470, 274, '石桌上的纳锦背心', 'TWO BROCADE VESTS ON THE STONE TABLE', 11);
  // 光彩照人（星芒）
  for (let i = 0; i < 6; i++) {
    const a = t * 1.2 + i * 1.05;
    sparkle(ctx, 476 + Math.cos(a) * 52, FLOOR - 108 + Math.sin(a) * 26, 4.4, '#FFE9A8');
  }

  /* ---- 八戒（中右，一把抓起就穿） ---- */
  const bg2 = ctx.createRadialGradient(690, 356, 8, 690, 356, 120);
  bg2.addColorStop(0, 'rgba(255,238,200,0.52)');
  bg2.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = bg2;
  ctx.beginPath(); ctx.arc(690, 356, 120, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(690, FLOOR);
  ctx.scale(1.34, 1.34);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 穿在身上的纳锦背心（红底金纹）
  ctx.save();
  ctx.translate(690, FLOOR - 44);
  ctx.scale(0.98, 0.98);
  const vg = ctx.createLinearGradient(0, -22, 0, 26);
  vg.addColorStop(0, '#E25258'); vg.addColorStop(1, '#8A2026');
  ctx.fillStyle = vg;
  ctx.beginPath();
  ctx.moveTo(-22, -20); ctx.lineTo(-9, -26); ctx.lineTo(-4, -12);
  ctx.lineTo(4, -12); ctx.lineTo(9, -26); ctx.lineTo(22, -20);
  ctx.quadraticCurveTo(26, 8, 18, 26);
  ctx.lineTo(-18, 26); ctx.quadraticCurveTo(-26, 8, -22, -20);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = 'rgba(246,214,120,0.9)'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(0, -6 + i * 12, 9, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  }
  ctx.restore();
  namePlate57(ctx, 690, 300, '猪八戒 · 抓起就穿', 'BAJIE GRABS ONE AND WEARS IT', 11);
  bubble57(ctx, 700, 232, getLang() === 'zh'
    ? ['这背心又暖又软，', '老猪先穿一件！']
    : ['Warm and soft — I am putting one on!'], 690, 10, 'rgba(255,246,236,0.95)', 'rgba(150,96,60,0.85)');

  /* ---- 沙僧（右，也穿上一件 → 脖上生枷） ---- */
  const sg = ctx.createRadialGradient(898, 356, 8, 898, 356, 118);
  sg.addColorStop(0, 'rgba(255,238,200,0.52)');
  sg.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.arc(898, 356, 118, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(898, FLOOR);
  ctx.scale(1.24, 1.24);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' };
  ps.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  // 沙僧身上的背心
  ctx.save();
  ctx.translate(898, FLOOR - 42);
  const vg2 = ctx.createLinearGradient(0, -22, 0, 24);
  vg2.addColorStop(0, '#E25258'); vg2.addColorStop(1, '#8A2026');
  ctx.fillStyle = vg2;
  ctx.beginPath();
  ctx.moveTo(-20, -18); ctx.lineTo(-8, -24); ctx.lineTo(-4, -11);
  ctx.lineTo(4, -11); ctx.lineTo(8, -24); ctx.lineTo(20, -18);
  ctx.quadraticCurveTo(24, 8, 16, 24);
  ctx.lineTo(-16, 24); ctx.quadraticCurveTo(-24, 8, -20, -18);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = 'rgba(246,214,120,0.9)'; ctx.lineWidth = 2.2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(0, -5 + i * 11, 8, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  }
  ctx.restore();
  // 颈上枷
  yoke57(ctx, 898, FLOOR - 74, t, 0.86);
  namePlate57(ctx, 898, 300, '沙僧 · 脖上生枷', 'SHA SENG — A YOKE GROWS ROUND HIS NECK', 11);

  caption57(ctx, 500, '悟空化斋未归 · 八戒沙僧贪穿纳锦背心，脖上顿时像上了枷', 'Wukong away — Bajie and Sha put on the vests and yokes lock round their necks');

  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.3 + i * 0.07) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 180 + ph * 220, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：三僧被擒 ---------------- */
function sceneCapture(ctx, t, prog) {
  // 结局幕可见带 y∈[189,387]：地面 356
  const FLOOR = 356;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#12161C');
  g.addColorStop(0.4, '#26261E');
  g.addColorStop(0.74, '#4A4436');
  g.addColorStop(1, '#0E0C0A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 洞壁岩纹
  ctx.strokeStyle = 'rgba(70,66,52,0.8)'; ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(40 + i * 150, 196);
    ctx.quadraticCurveTo(70 + i * 150, 250, 30 + i * 150, FLOOR);
    ctx.stroke();
  }
  // 地面
  ctx.fillStyle = '#2A2620';
  ctx.fillRect(0, FLOOR, W, H - FLOOR);
  ctx.fillStyle = '#4A4438';
  ctx.fillRect(0, FLOOR, W, 5);
  const bl = ctx.createLinearGradient(0, 290, 0, FLOOR);
  bl.addColorStop(0, 'rgba(170,158,130,0)');
  bl.addColorStop(1, 'rgba(180,164,130,0.28)');
  ctx.fillStyle = bl;
  ctx.fillRect(0, 290, W, FLOOR - 290);

  /* ---- 独角兕大王（左，下令） ---- */
  const dg = ctx.createRadialGradient(150, 300, 8, 150, 300, 120);
  dg.addColorStop(0, 'rgba(180,230,220,0.4)');
  dg.addColorStop(1, 'rgba(140,210,200,0)');
  ctx.fillStyle = dg;
  ctx.beginPath(); ctx.arc(150, 300, 120, 0, TAU); ctx.fill();
  drawDujiao(ctx, 150, FLOOR, t, 1.06);
  namePlate57(ctx, 150, 268, '独角兕大王 · 一声令下', 'THE ONE-HORNED RHINO KING COMMANDS', 11);
  bubble57(ctx, 150, 218, getLang() === 'zh'
    ? ['小妖们，一拥而上，', '连那和尚一起吊起来！']
    : ['Seize them all —', 'string the monk up with them!'], 150, 10, 'rgba(226,246,240,0.95)', 'rgba(46,96,88,0.85)');

  /* ---- 小妖 2（一拥而上） ---- */
  imp57(ctx, 282, FLOOR, t, 0.96, 0);
  imp57(ctx, 346, FLOOR, t + 0.5, 0.9, 1);
  // 冲势线 + 牵着上梁的绳（一拥而上）
  ctx.strokeStyle = 'rgba(255,236,180,0.7)'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(236 + i * 8, FLOOR - 30 - i * 14);
    ctx.lineTo(258 + i * 8, FLOOR - 38 - i * 14);
    ctx.stroke();
  }
  // 小妖手上的绳头（握在手里的一小段）
  ctx.strokeStyle = '#D8C69A'; ctx.lineWidth = 3.6; ctx.lineCap = 'round';
  for (const [gx, gy] of [[352, FLOOR - 44], [404, FLOOR - 40]]) {
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.quadraticCurveTo(gx + 10, gy - 18, gx + 4, gy - 34);
    ctx.stroke();
  }
  namePlate57(ctx, 314, 274, '小妖 · 一拥而上', 'THE IMPS RUSH IN', 10);

  /* ---- 被吊起的唐僧三人（绳 + 横梁） ---- */
  // 横梁
  ctx.fillStyle = '#5A442A';
  ctx.fillRect(392, 196, 340, 12);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
  ctx.strokeRect(392, 196, 340, 12);
  // 吊绳 3 根
  const hung = [[446, 'tangseng', 1], [562, 'bajie', 0], [678, 'sha', 0]];
  for (let i = 0; i < hung.length; i++) {
    const [hx, who, flip] = hung[i];
    const sway = Math.sin(t * 1.6 + i * 0.7) * 3;
    ctx.strokeStyle = '#C8B48A'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx, 202);
    ctx.lineTo(hx + sway, 214);
    ctx.stroke();
    // 绳结（系在头顶 / 双手被缚处）
    ctx.fillStyle = '#C8B48A';
    ctx.beginPath(); ctx.arc(hx + sway, 212, 5.6, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#8A7A4A'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(hx + sway, 212, 5.6, 0, TAU); ctx.stroke();
    // 被吊的人（双手被缚在头顶 → 简化：倒吊姿态 rotate π/2? 用正向吊挂 + 头顶绳）
    ctx.save();
    ctx.translate(hx + sway, 274);
    ctx.rotate(Math.sin(t * 1.6 + i * 0.7) * 0.04);
    ctx.scale(0.68, 0.68);
    if (who === 'tangseng') {
      const p = pose({ animT: t, onGround: false, attackT: -1, forceAng: -1 });
      p.hero = { body: 'tangseng' };
      p.noSword = true;
      if (flip) ctx.scale(-1, 1);
      drawHeroBody(ctx, p, t);
    } else {
      const p = pose({ animT: t, onGround: false, attackT: -1, forceAng: -1 });
      p.hero = { body: who };
      p.noSword = true;
      if (flip) ctx.scale(-1, 1);
      drawHeroBody(ctx, p, t);
    }
    ctx.restore();
    // 缚绳（绕身一圈 + 手被缚在头顶）
    // 双手被举缚于顶（皮肤色手臂，与麻绳区分）
    for (const sd of [-1, 1]) {
      ctx.strokeStyle = '#5A3A22'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(hx + sway + sd * 15, 246);
      ctx.quadraticCurveTo(hx + sway + sd * 12, 228, hx + sway + sd * 4, 218);
      ctx.stroke();
      ctx.strokeStyle = '#F2C9A0'; ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(hx + sway + sd * 15, 246);
      ctx.quadraticCurveTo(hx + sway + sd * 12, 228, hx + sway + sd * 4, 218);
      ctx.stroke();
    }
    // 麻绳横绑 2 道（深棕粗绳 + 绳结 + 垂尾）
    for (const dy of [14, 26]) {
      oRR(ctx, hx + sway - 18, 274 - dy - 5, 36, 11, 5, '#A87840', '#4A2E12', 2);
      ctx.fillStyle = '#7A5A2A';
      ctx.beginPath(); ctx.arc(hx + sway + 17, 274 - dy, 5, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#3A220C'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(hx + sway + 17, 274 - dy, 5, 0, TAU); ctx.stroke();
      ctx.strokeStyle = '#A87840'; ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(hx + sway + 20, 274 - dy + 4);
      ctx.quadraticCurveTo(hx + sway + 27, 274 - dy + 15, hx + sway + 21, 274 - dy + 24);
      ctx.stroke();
    }
  }
  namePlate57(ctx, 562, 232 - 44, '唐僧八戒沙僧 · 一起吊在洞里', 'THE THREE HANG IN THE CAVE', 11);

  /* ---- 悟空（右，回来只见空钵） ---- */
  const mg = ctx.createRadialGradient(884, 300, 8, 884, 300, 118);
  mg.addColorStop(0, 'rgba(255,238,196,0.6)');
  mg.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(884, 300, 118, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(884, FLOOR);
  ctx.scale(0.96, 0.96);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 手里的空钵
  emptyBowl57(ctx, 838, FLOOR - 40, t, 0.62);
  namePlate57(ctx, 884, 268, '孙悟空 · 回来只见空钵', 'WUKONG RETURNS TO AN EMPTY BOWL', 11);
  bubble57(ctx, 900, 218, getLang() === 'zh'
    ? ['不好！师父不见了！']
    : ['Oh no — my master is gone!'], 884, 10);

  caption57(ctx, 372, '圈子里空空，只剩一只空钵', 'The circle is empty — only an empty bowl remains');

  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.34 + i * 0.07) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 195 + ph * 155, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

export const art = {
  ...PD,
  name: 'jindou',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...PD.scenes,
    vest: sceneVest,
    capture: sceneCapture,
  },
};
