// ============================================================
//  levels/l52/art.js —— 46-3 · 油锅（theme: youguo，基于 l51 caimei 派生）
//  第46回：砍头、剖腹、下油锅——三仙现原形（黄毛虎 / 白毛鹿 / 羚羊）
//  终点「滚油大锅」（goalKind: cauldron）
//  两幕：悟空下油锅 / 三兽现原形
// ============================================================
import { art as CM, drawCabinet } from '../l51/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { drawTaoist } from '../l48/art.js';
import { getLang } from '../../i18n.js';

/* ---------------- 滚油大锅（可复用） ---------------- */
export function drawCauldron(ctx, x, y, t, s = 1, boiling = true) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 灶台（砖砌）
  ctx.fillStyle = '#4A4038';
  ctx.fillRect(-170, -70, 340, 70);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.strokeRect(-170, -70, 340, 70);
  // 砖缝
  ctx.strokeStyle = 'rgba(20,16,14,0.5)'; ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(-170, -52 + i * 16); ctx.lineTo(170, -52 + i * 16); ctx.stroke();
  }
  for (let i = 0; i < 7; i++) {
    ctx.beginPath(); ctx.moveTo(-150 + i * 50, -70); ctx.lineTo(-150 + i * 50, 0); ctx.stroke();
  }
  // 灶门 + 火
  ctx.fillStyle = '#1A0E08';
  ctx.beginPath();
  ctx.moveTo(-44, -6); ctx.quadraticCurveTo(-44, -44, 0, -44);
  ctx.quadraticCurveTo(44, -44, 44, -6);
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < 5; i++) {
    const hh = 34 + Math.sin(t * 7 + i * 1.3) * 12;
    ctx.fillStyle = i % 2 ? 'rgba(255,150,50,0.9)' : 'rgba(255,214,110,0.9)';
    ctx.beginPath();
    ctx.moveTo(-34 + i * 16, -8);
    ctx.quadraticCurveTo(-28 + i * 16, -8 - hh * 0.6, -22 + i * 16, -8 - hh);
    ctx.quadraticCurveTo(-14 + i * 16, -8 - hh * 0.5, -8 + i * 16, -8);
    ctx.closePath(); ctx.fill();
  }
  // 大锅（铁锅，锅口朝上）
  const pg = ctx.createLinearGradient(-150, -180, 150, -60);
  pg.addColorStop(0, '#5A5A62'); pg.addColorStop(0.5, '#33333A'); pg.addColorStop(1, '#17171C');
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.moveTo(-150, -150);
  ctx.quadraticCurveTo(-140, -64, 0, -64);
  ctx.quadraticCurveTo(140, -64, 150, -150);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 锅沿
  ctx.fillStyle = '#4A4A52';
  ctx.beginPath();
  ctx.ellipse(0, -150, 152, 26, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 滚油（金黄，油面冒泡）
  const og = ctx.createLinearGradient(0, -160, 0, -130);
  og.addColorStop(0, '#FFE08A'); og.addColorStop(1, '#D89A2A');
  ctx.fillStyle = og;
  ctx.beginPath();
  ctx.ellipse(0, -148, 138, 20, 0, 0, TAU); ctx.fill();
  // 油泡
  if (boiling) {
    for (let i = 0; i < 10; i++) {
      const ph = (t * 1.4 + i * 0.1) % 1;
      const bx = -110 + (i * 47) % 220;
      ctx.strokeStyle = `rgba(255,250,200,${0.6 * (1 - ph)})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(bx, -148, 4 + ph * 14, 0, TAU);
      ctx.stroke();
      // 气泡破
      if (ph > 0.8) {
        ctx.fillStyle = `rgba(255,246,190,${(1 - ph) * 2})`;
        ctx.beginPath(); ctx.arc(bx, -164 - ph * 18, 3, 0, TAU); ctx.fill();
      }
    }
  }
  // 锅边火焰 + 油烟
  for (let i = 0; i < 6; i++) {
    const hh = 44 + Math.sin(t * 6 + i) * 14;
    ctx.fillStyle = `rgba(255,${150 + (i % 2) * 50},70,0.5)`;
    ctx.beginPath();
    ctx.moveTo(-140 + i * 56, -154);
    ctx.quadraticCurveTo(-132 + i * 56, -154 - hh * 0.6, -126 + i * 56, -154 - hh);
    ctx.quadraticCurveTo(-118 + i * 56, -154 - hh * 0.4, -112 + i * 56, -154);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 三兽原形 ---------------- */
export function drawBeast(ctx, x, y, t, s = 1.8, kind = 'tiger', down = true) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  if (down) ctx.rotate(0.05);   // 躺平：动物横卧，四条腿朝下
  // 身
  const col = kind === 'tiger' ? '#F0C070' : kind === 'deer' ? '#E8E0D0' : '#D8C8A8';
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.ellipse(0, -18, 54, 28, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 头
  ctx.beginPath(); ctx.arc(50, -34, 22, 0, TAU); ctx.fill(); ctx.stroke();
  // 腿（四只，僵直）
  for (const lx of [-34, -14, 16, 36]) {
    ctx.fillStyle = col;
    ctx.fillRect(lx - 7, -6, 14, 26);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(lx - 7, -6, 14, 26);
  }
  // 尾
  ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-52, -24); ctx.quadraticCurveTo(-74, -30, -70, -54);
  ctx.stroke();
  // 斑纹 / 角 / 须
  if (kind === 'tiger') {
    ctx.strokeStyle = '#2E2A26'; ctx.lineWidth = 4;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(i * 16, -42); ctx.lineTo(i * 16, -8); ctx.stroke();
    }
    // 虎耳
    for (const sd of [-1, 1]) {
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(50 + sd * 16, -52, 7, 0, TAU); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    }
  } else if (kind === 'deer') {
    // 鹿角
    ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 4;
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(46 + sd * 6, -52); ctx.lineTo(44 + sd * 12, -76);
      ctx.moveTo(46 + sd * 8, -66); ctx.lineTo(46 + sd * 20, -70);
      ctx.stroke();
    }
  } else {
    // 羚羊角（弯）
    ctx.strokeStyle = '#8A7A5A'; ctx.lineWidth = 5;
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(50 + sd * 6, -50);
      ctx.quadraticCurveTo(50 + sd * 24, -64, 50 + sd * 16, -80);
      ctx.stroke();
    }
  }
  // 眼（闭，死了）
  ctx.strokeStyle = '#2E2220'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(44, -36); ctx.lineTo(52, -36); ctx.stroke();
  ctx.restore();
}

/* ---------------- 终点：滚油大锅（goalKind: cauldron） ---------------- */
function drawCauldronGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 400 || x + w < -400) return;
  const cx = x + w / 2, by = y + h;

  // 火光冲天
  const gl = ctx.createLinearGradient(0, by - 520, 0, by);
  gl.addColorStop(0, 'rgba(255,160,60,0)');
  gl.addColorStop(0.6, `rgba(255,140,50,${0.2 + Math.sin(t * 2.4) * 0.06})`);
  gl.addColorStop(1, 'rgba(255,190,90,0.34)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 320, by - 520, 640, 520);

  drawCauldron(ctx, cx, by, t, 1.5, true);
  // 锅中翻腾的悟空（只有头露出油面）
  ctx.save();
  ctx.translate(cx, by - 150 * 1.5 + 12);
  ctx.scale(1.5, 1.5);
  // 头
  const hg = ctx.createRadialGradient(0, -6, 3, 0, 0, 26);
  hg.addColorStop(0, '#FFE0C0'); hg.addColorStop(1, '#C89A6A');
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.arc(0, 0, 22, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 猴耳
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.arc(sd * 22, 0, 8, 0, TAU); ctx.fill(); ctx.stroke();
  }
  // 金箍
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, -6, 22, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  // 眼笑
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-7, -4, 2.6, 0, TAU); ctx.arc(7, -4, 2.6, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#8A4A3A'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(0, 4, 7, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();
  // 油花
  for (let i = 0; i < 14; i++) {
    const ph = (t * 1.6 + i * 0.07) % 1;
    ctx.fillStyle = `rgba(255,226,140,${0.6 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(cx - 120 + (i * 37) % 240, by - 232 - ph * 90, 4 - ph * 2, 0, TAU);
    ctx.fill();
  }
  // 三兽（远处，已成原形倒地）
  drawBeast(ctx, cx - 300, by - 12, t, 1.1, 'tiger', true);
  drawBeast(ctx, cx + 300, by - 12, t, 1.05, 'deer', true);

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.5 + i * 0.05) % 1;
    sparkle(ctx, cx - 220 + (i * 61) % 440, by - 40 - ph * 440, 2.8 + (i % 3), i % 2 ? '#FFD080' : '#FFF6D0');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'cauldron') {
    CM.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  CM.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 400 || e.x > cam + W + 400) continue;
    drawCauldronGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：悟空下油锅 ---------------- */
/* 名牌 / 气泡 / 题板 */
function namePlate52(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(20,10,10,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble52(ctx, x, y, lines2, tailX, fs, col, stroke) {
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
  ctx.strokeStyle = stroke || 'rgba(110,74,40,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = col || 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A1810';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function caption52(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(14,10,10,0.86)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 殿内背景（朱柱 + 御阶 + 屏风 + 匾） */
function hall52(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1620');
  g.addColorStop(0.36, '#5A2A28');
  g.addColorStop(0.7, '#B8742E');
  g.addColorStop(1, '#1A0E08');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 屏风
  ctx.fillStyle = 'rgba(64,34,28,0.9)';
  ctx.fillRect(356, 214, 312, 190);
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 3;
  ctx.strokeRect(356, 214, 312, 190);
  ctx.fillStyle = 'rgba(84,74,66,0.85)';
  ctx.beginPath();
  ctx.moveTo(368, 400); ctx.quadraticCurveTo(440, 316, 512, 388);
  ctx.quadraticCurveTo(582, 312, 656, 400); ctx.closePath(); ctx.fill();
  // 朱柱（带金卷云纹 + 柱头柱础）
  for (const px of [44, 968]) {
    ctx.fillStyle = '#8E2620';
    ctx.fillRect(px - 20, 40, 40, 430);
    ctx.strokeStyle = 'rgba(30,10,8,0.7)'; ctx.lineWidth = 2;
    ctx.strokeRect(px - 20, 40, 40, 430);
    ctx.strokeStyle = 'rgba(232,196,90,0.7)'; ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(px - 14, 112 + i * 96);
      ctx.quadraticCurveTo(px + 16, 132 + i * 96, px - 6, 160 + i * 96);
      ctx.stroke();
    }
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px - 27, 30, 54, 16);
    ctx.fillStyle = '#4A4A50';
    ctx.fillRect(px - 26, 458, 52, 14);
  }
  // 地面
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#C8A050';
  ctx.fillRect(0, 470, W, 5);
  // 匾
  oRR(ctx, 386, 172, 252, 32, 5, '#1A1410', '#E8C45A', 2.4);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `700 18px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '车迟国 · 金銮殿' : 'THE PALACE OF CHECHI', 512, 188);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 柴火堆（锅下） */
function firewood52(ctx, cx, y, t) {
  ctx.save();
  ctx.translate(cx, y);
  // 火光晕
  const wg2 = ctx.createRadialGradient(0, -20, 8, 0, -20, 150);
  wg2.addColorStop(0, `rgba(255,170,70,${0.55 + Math.sin(t * 7) * 0.1})`);
  wg2.addColorStop(1, 'rgba(255,140,40,0)');
  ctx.fillStyle = wg2;
  ctx.beginPath(); ctx.arc(0, -20, 150, 0, TAU); ctx.fill();
  for (let i = 0; i < 5; i++) {
    const px = -70 + i * 35;
    ctx.save();
    ctx.translate(px, 0);
    ctx.rotate((i % 2 ? 0.3 : -0.28));
    ctx.fillStyle = '#A8682E';
    ctx.fillRect(-26, -11, 52, 20);
    ctx.strokeStyle = '#3A2010'; ctx.lineWidth = 2.4; ctx.strokeRect(-26, -11, 52, 20);
    // 年轮端面
    ctx.fillStyle = '#D8A45E';
    ctx.beginPath(); ctx.arc(-26, -1, 9, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#7A4A22'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.strokeStyle = 'rgba(40,20,8,0.6)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-18, -2); ctx.lineTo(18, -2); ctx.stroke();
    ctx.restore();
  }
  // 火焰（跳动 4 簇）
  for (let i = 0; i < 5; i++) {
    const hh = 46 + Math.sin(t * 8 + i * 1.4) * 14;
    ctx.fillStyle = i % 2 ? 'rgba(255,140,40,0.92)' : 'rgba(255,222,120,0.92)';
    ctx.beginPath();
    ctx.moveTo(-72 + i * 32, -6);
    ctx.quadraticCurveTo(-62 + i * 32, -6 - hh * 0.6, -52 + i * 32, -6 - hh);
    ctx.quadraticCurveTo(-40 + i * 32, -6 - hh * 0.4, -32 + i * 32, -6);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,250,210,0.6)'; ctx.lineWidth = 1.6; ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 序幕：滚油锅 ---------------- */
function sceneOil(ctx, t, prog) {
  hall52(ctx, t);

  /* ---- 滚油大锅（中） ---- */
  const cx = 512, base = 470, sc = 1.08;
  drawCauldron(ctx, cx, base, t, sc, true);
  firewood52(ctx, cx, base - 42, t);
  // 柴火红亮（火光映在锅内）
  const fg = ctx.createRadialGradient(cx, base - 30, 10, cx, base - 30, 200);
  fg.addColorStop(0, `rgba(255,160,60,${0.32 + Math.sin(t * 6) * 0.08})`);
  fg.addColorStop(1, 'rgba(255,140,40,0)');
  ctx.fillStyle = fg;
  ctx.beginPath(); ctx.arc(cx, base - 30, 200, 0, TAU); ctx.fill();

  /* ---- 悟空（锅里泡着，只露上半身） ---- */
  const oilY = base - 150 * sc;   // 油面高度
  // 暗光晕（把悟空从亮黄油面里托出来）
  const halo = ctx.createRadialGradient(cx, oilY - 40, 10, cx, oilY - 40, 108);
  halo.addColorStop(0, 'rgba(40,18,10,0.55)');
  halo.addColorStop(1, 'rgba(40,18,10,0)');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(cx, oilY - 40, 108, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(cx, oilY + 20);
  ctx.scale(1.72, 1.72);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 油面（盖住他胸以下）+ 油花
  const og2 = ctx.createLinearGradient(0, oilY - 16, 0, oilY + 30);
  og2.addColorStop(0, 'rgba(255,236,150,0.95)');
  og2.addColorStop(1, 'rgba(206,138,34,0.95)');
  ctx.fillStyle = og2;
  ctx.beginPath();
  ctx.ellipse(cx, oilY + 6, 138 * sc, 24 * sc, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,252,210,0.85)'; ctx.lineWidth = 2.4;
  ctx.stroke();
  // 油花（飞溅 12 点 + 涟漪 2 圈）
  for (let i = 0; i < 12; i++) {
    const ph = (t * 1.6 + i * 0.083) % 1;
    ctx.fillStyle = `rgba(255,238,170,${0.8 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(cx - 110 + (i * 23) % 220, oilY - ph * 80, 4 - ph * 2, 7 - ph * 4, 0, 0, TAU);
    ctx.fill();
  }
  ctx.strokeStyle = `rgba(255,250,210,${0.5 + Math.sin(t * 5) * 0.18})`; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(cx, oilY + 6, 168, 30, 0, 0, TAU); ctx.stroke();
  // 双手搭在油面（明确"泡在锅里"的姿势）
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#F2D3AE';
    ctx.beginPath(); ctx.ellipse(cx + sd * 64, oilY + 8 + Math.sin(t * 3 + sd) * 2, 15, 11, sd * 0.2, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  }
  // 蒸汽 3 缕
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.6 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(255,246,220,${0.3 * (1 - ph)})`;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(cx - 60 + i * 60, oilY - 10);
    ctx.quadraticCurveTo(cx - 30 + i * 60 + Math.sin(t * 2 + i) * 20, oilY - 60 - ph * 30, cx - 60 + i * 60, oilY - 110 - ph * 34);
    ctx.stroke();
  }
  namePlate52(ctx, cx, 368, '滚油锅 · 油花四溅', 'THE BOILING CAULDRON', 11);
  bubble52(ctx, cx + 168, oilY - 84, getLang() === 'zh'
    ? ['这澡洗得舒服！再热些！']
    : ['Lovely bath! Make it hotter!'], cx + 30, 11);

  /* ---- 虎力大仙（左，作法请神） ---- */
  const lg = ctx.createRadialGradient(210, 396, 8, 210, 396, 130);
  lg.addColorStop(0, 'rgba(255,232,180,0.5)');
  lg.addColorStop(1, 'rgba(255,216,150,0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.arc(210, 396, 130, 0, TAU); ctx.fill();
  drawTaoist(ctx, 210, 470, t, 1.32, 'tiger');
  // 作法光环（金圈 2 道）
  for (let i = 0; i < 2; i++) {
    ctx.strokeStyle = `rgba(255,238,170,${0.5 - i * 0.18})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(210, 410, 54 + i * 16, 14 + i * 5, 0, 0, TAU);
    ctx.stroke();
  }
  // 符纸 3 张（绕身飘起）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.7 + i * 0.33) % 1;
    ctx.save();
    ctx.translate(210 + Math.sin(t * 3 + i * 2) * 44, 420 - ph * 90);
    ctx.rotate(Math.sin(t * 4 + i) * 0.6);
    ctx.fillStyle = `rgba(246,224,140,${0.95 - ph * 0.5})`;
    ctx.fillRect(-8, -12, 16, 24);
    ctx.strokeStyle = '#C8302A'; ctx.lineWidth = 1.6;
    ctx.strokeRect(-8, -12, 16, 24);
    ctx.restore();
  }
  // 请神金光（头顶 3 道光）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.7 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(255,236,150,${0.5 * (1 - ph)})`; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(210 + (i - 1) * 18, 320);
    ctx.lineTo(210 + (i - 1) * 26, 280 - ph * 30);
    ctx.stroke();
  }
  namePlate52(ctx, 210, 316, '虎力大仙 · 作法护身', 'TIGER TAOIST CALLS ON THE GODS', 11);
  bubble52(ctx, 214, 234, getLang() === 'zh'
    ? ['滚油锅侍候！', '看他熬不熬得住！']
    : ['Into the boiling oil with him —', 'let us see if he can bear it!'], 210, 10, 'rgba(255,250,232,0.95)');

  /* ---- 羊力大仙（右，惊恐看锅） ---- */
  const sg = ctx.createRadialGradient(880, 396, 8, 880, 396, 130);
  sg.addColorStop(0, 'rgba(255,232,180,0.5)');
  sg.addColorStop(1, 'rgba(255,216,150,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.arc(880, 396, 130, 0, TAU); ctx.fill();
  drawTaoist(ctx, 880, 470, t + 0.4, 1.24, 'sheep');
  // 惊恐：汗珠 3 + 颤抖线 2 + 张嘴
  ctx.fillStyle = 'rgba(190,232,250,0.92)';
  for (const [dx, dy] of [[902, 396], [916, 408], [890, 414]]) {
    ctx.beginPath(); ctx.ellipse(dx, dy, 4.4, 6.6, 0.3, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(90,140,170,0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,240,200,0.8)'; ctx.lineWidth = 3;
  for (const sdx of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(880 + sdx * 26, 428);
    ctx.lineTo(880 + sdx * 34, 442 + Math.sin(t * 12) * 3);
    ctx.stroke();
  }
  ctx.fillStyle = '#3A2420';
  ctx.beginPath(); ctx.ellipse(880, 432, 6.5, 5, 0, 0, TAU); ctx.fill();
  namePlate52(ctx, 880, 330, '羊力大仙 · 心惊胆战', 'SHEEP TAOIST TREMBLES', 11);

  caption52(ctx, 500, '比过砍头剖腹，最后是下油锅 · 滚油翻腾，柴火通红', 'Last comes the oil cauldron — oil rolling, fire roaring');

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.7 + i * 0.05) % 1;
    ctx.fillStyle = `rgba(255,${170 + (i % 3) * 30},80,${0.5 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(60 + (i * 97) % (W - 120), H - ph * 460, 3 + (i % 3), 0, TAU);
    ctx.fill();
  }
}

/* ---------------- 结局幕：三仙现形 ---------------- */
function sceneBeasts(ctx, t, prog) {
  // 结局幕可见区只有 y∈[189,387]，全部内容压缩在这 200px 内
  const FLOOR = 372;
  hall52(ctx, t);
  // 地面（抬到 372）
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, FLOOR, W, H - FLOOR);
  ctx.fillStyle = '#C8A050';
  ctx.fillRect(0, FLOOR, W, 5);
  ctx.fillStyle = 'rgba(10,8,6,0)';

  /* ---- 油锅（后景，只留锅口与半身） ---- */
  drawCauldron(ctx, 512, FLOOR + 6, t, 0.52, false);
  for (let i = 0; i < 2; i++) {
    const ph = (t * 0.5 + i * 0.5) % 1;
    ctx.strokeStyle = `rgba(230,226,214,${0.32 * (1 - ph)})`;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(486 + i * 52, 296);
    ctx.quadraticCurveTo(494 + i * 52 + Math.sin(t * 2 + i) * 12, 274 - ph * 18, 486 + i * 52, 252 - ph * 20);
    ctx.stroke();
  }
  namePlate52(ctx, 512, 236, '油锅 · 现了原形', 'THE CAULDRON', 11);

  /* ---- 三兽原形（横陈在地，y≈372） ---- */
  const beasts = [
    [228, 0.86, 'tiger', '黄毛虎', 'YELLOW TIGER'],
    [512, 0.82, 'deer', '白毛鹿', 'WHITE DEER'],
    [790, 0.78, 'sheep', '羚羊', 'ANTELOPE'],
  ];
  for (const [bx, bs, kind, zh, en] of beasts) {
    // 接地阴影
    ctx.fillStyle = 'rgba(8,6,4,0.55)';
    ctx.beginPath(); ctx.ellipse(bx, FLOOR - 2, 72 * bs, 10, 0, 0, TAU); ctx.fill();
    drawBeast(ctx, bx, FLOOR - 2, t, bs, kind, true);
    namePlate52(ctx, bx, 276, zh + ' · 现原形', en + ' REVEALED', 11);
  }
  // 地上残留的道袍 / 道冠
  for (const [dx, sc2] of [[92, 1], [318, 0.85], [650, 0.85], [936, 0.8]]) {
    ctx.save();
    ctx.translate(dx, FLOOR - 6);
    ctx.fillStyle = '#5F6B7C';
    ctx.beginPath(); ctx.ellipse(0, 0, 30 * sc2, 9 * sc2, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#2A3140'; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = '#2A3140';
    ctx.beginPath();
    ctx.moveTo(-8 * sc2, -6); ctx.quadraticCurveTo(0, -19 * sc2, 8 * sc2, -6);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-10 * sc2, -7); ctx.lineTo(10 * sc2, -7); ctx.stroke();
    ctx.restore();
  }

  /* ---- 国王（左，又惊又愧） ---- */
  const kg = ctx.createRadialGradient(84, 330, 6, 84, 330, 90);
  kg.addColorStop(0, 'rgba(255,236,190,0.62)');
  kg.addColorStop(1, 'rgba(255,216,150,0)');
  ctx.fillStyle = kg;
  ctx.beginPath(); ctx.arc(84, 330, 90, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(84, FLOOR + 2);
  ctx.scale(1.0, 1.0);
  const pk = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pk.hero = { body: 'taizong' };
  pk.noSword = true;
  drawHeroBody(ctx, pk, t);
  ctx.restore();
  namePlate52(ctx, 84, 268, '国王 · 又惊又愧', 'THE KING, ASHAMED', 10);

  /* ---- 孙悟空（右，劝谏） ---- */
  const mg = ctx.createRadialGradient(944, 330, 6, 944, 330, 90);
  mg.addColorStop(0, 'rgba(255,236,190,0.62)');
  mg.addColorStop(1, 'rgba(255,216,150,0)');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(944, 330, 90, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(944, FLOOR + 2);
  ctx.scale(1.06, 1.06);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate52(ctx, 944, 268, '孙悟空 · 劝谏', 'WUKONG ADVISES', 10);
  bubble52(ctx, 852, 218, getLang() === 'zh'
    ? ['陛下以后只当敬僧重道，莫听妖言！']
    : ['Honour monks and the Way — heed no more false words!'], 938, 10);

  caption52(ctx, 374, '三位“国师”原是黄毛虎 · 白毛鹿 · 羚羊，国师之位自此空了', 'The three “preceptors” were a tiger, a deer and an antelope');

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.34 + i * 0.062) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 195 + ph * 180, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

export const art = {
  ...CM,
  name: 'youguo',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...CM.scenes,
    oil: sceneOil,
    beasts: sceneBeasts,
  },
};
