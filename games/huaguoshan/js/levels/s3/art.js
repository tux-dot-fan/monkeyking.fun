// ============================================================
//  levels/s3/art.js —— 支线 3 · 唐王游地府（theme: difu，基于 underworld 派生）
//  黄泉路/鬼门关/奈何桥 叠加；终点「森罗殿·崔判官改生死簿」（goalKind: yinfu）
//  两幕：魏征梦斩泾河龙 / 唐王还魂
// ============================================================
import { art as UW } from '../l9/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 背景：黄泉路 + 鬼门关 + 忘川雾 ---------------- */
function drawDifuBg(ctx, t, camX) {
  UW.drawBackground(ctx, t, camX);
  // 幽冥压暗 + 冷青
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(8,16,30,0.55)');
  g.addColorStop(0.5, 'rgba(12,28,44,0.4)');
  g.addColorStop(1, 'rgba(4,10,18,0.62)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 鬼门关（远景，视差 0.35）
  const gx = ((-camX * 0.35) % 1500 + 1500) % 1500 - 220;
  ctx.save();
  ctx.translate(gx, 0);
  // 关楼
  ctx.fillStyle = '#1E2A2E';
  ctx.fillRect(0, 250, 420, 220);
  ctx.strokeStyle = 'rgba(120,180,170,0.35)'; ctx.lineWidth = 2;
  ctx.strokeRect(0, 250, 420, 220);
  ctx.fillStyle = '#141E22';
  ctx.beginPath();
  ctx.moveTo(-40, 254); ctx.quadraticCurveTo(210, 168, 460, 254);
  ctx.lineTo(436, 274); ctx.lineTo(-16, 274); ctx.closePath(); ctx.fill();
  // 匾「鬼门关」
  oRR(ctx, 130, 282, 160, 44, 5, '#0E1A1E', '#6FBFB0', 2.4);
  ctx.fillStyle = '#9BE7DA';
  ctx.font = `800 26px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('鬼 门 关', 210, 305);
  // 大门（黑，森然）
  ctx.fillStyle = '#080E12';
  ctx.fillRect(150, 344, 120, 126);
  ctx.strokeStyle = '#3A5A56'; ctx.lineWidth = 2;
  ctx.strokeRect(150, 344, 120, 126);
  // 门钉
  ctx.fillStyle = '#4A6A66';
  for (const dx of [166, 196, 226, 256]) {
    for (const dy of [364, 392, 420, 448]) { ctx.beginPath(); ctx.arc(dx, dy, 2.6, 0, TAU); ctx.fill(); }
  }
  // 两只石灯笼（幽绿火）
  for (const lx of [40, 380]) {
    ctx.fillStyle = '#22303A';
    ctx.fillRect(lx - 10, 330, 20, 140);
    ctx.fillRect(lx - 18, 320, 36, 14);
    const lg = ctx.createRadialGradient(lx, 300, 2, lx, 300, 44);
    lg.addColorStop(0, `rgba(150,255,220,${0.75 + Math.sin(t * 3 + lx) * 0.2})`);
    lg.addColorStop(1, 'rgba(80,220,180,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(lx, 300, 44, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(170,255,225,0.95)';
    ctx.beginPath(); ctx.arc(lx, 300, 6, 0, TAU); ctx.fill();
  }
  ctx.restore();

  // 忘川雾带（横向流动）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.1 + i * 0.33) % 1;
    const fx = ph * (W + 400) - 200;
    const fg = ctx.createRadialGradient(fx, 430, 20, fx, 430, 260);
    fg.addColorStop(0, 'rgba(150,220,210,0.16)');
    fg.addColorStop(1, 'rgba(150,220,210,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(fx - 280, 330, 560, 220);
  }
  // 幽灵游魂（极小剪影，缓慢飘）
  for (let i = 0; i < 10; i++) {
    const px = ((i * 197 - camX * 0.6 + t * 12) % (W + 120) + W + 120) % (W + 120) - 60;
    const py = 300 + ((i * 71) % 190) + Math.sin(t * 1.2 + i) * 12;
    ctx.save();
    ctx.globalAlpha = 0.35 + Math.sin(t * 1.6 + i) * 0.12;
    ctx.fillStyle = '#BFEFE6';
    ctx.beginPath();
    ctx.moveTo(px, py - 12);
    ctx.quadraticCurveTo(px + 8, py - 2, px + 5, py + 12);
    ctx.quadraticCurveTo(px, py + 6, px - 5, py + 12);
    ctx.quadraticCurveTo(px - 8, py - 2, px, py - 12);
    ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 崔判官（NPC/agent，scene 用） ---------------- */
function drawCuipanguan(ctx, x, y, t, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.5) * 0.8);
  // 官袍（深绛 + 青缘）
  const rg = ctx.createLinearGradient(-13, -46, 13, -6);
  rg.addColorStop(0, '#7A2E44'); rg.addColorStop(1, '#3A1622');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-13, -6); ctx.quadraticCurveTo(-15, -36, -7, -46);
  ctx.lineTo(7, -46); ctx.quadraticCurveTo(15, -36, 13, -6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.strokeStyle = '#4E8E8A'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-12, -34); ctx.quadraticCurveTo(0, -26, 12, -34); ctx.stroke();
  // 玉带
  oRR(ctx, -13, -22, 26, 5.4, 2, '#4E8E8A', INK, 1.0);
  // 头（乌纱帽双翅 + 长须）
  ctx.save();
  ctx.translate(0, -56);
  sph(ctx, 0, 0, 9.4, 9.8, '#DCE4D0', '#B8C8B0', '#88987C', INK, 1.4);   // 阴间青白脸
  ctx.fillStyle = '#1A1E24';
  ctx.beginPath();
  ctx.moveTo(-11, -4); ctx.quadraticCurveTo(0, -19, 11, -4);
  ctx.lineTo(9, 0); ctx.lineTo(-9, 0); ctx.closePath(); ctx.fill();
  ctx.fillRect(-20, -8, 10, 3.4);
  ctx.fillRect(10, -8, 10, 3.4);
  // 眼（青绿幽光）
  ctx.fillStyle = '#9BE7DA';
  ctx.beginPath(); ctx.arc(-4.2, -2, 1.9, 0, TAU); ctx.arc(4.2, -2, 1.9, 0, TAU); ctx.fill();
  // 长须
  ctx.fillStyle = '#2A2E2A';
  ctx.beginPath();
  ctx.moveTo(-5, 6); ctx.quadraticCurveTo(0, 22, 5, 6); ctx.quadraticCurveTo(0, 12, -5, 6);
  ctx.fill();
  ctx.restore();
  // 判官笔（朱笔）
  ctx.save();
  ctx.translate(15, -30);
  ctx.rotate(0.5);
  ctx.strokeStyle = INK; ctx.lineWidth = 3.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 16); ctx.lineTo(0, -18); ctx.stroke();
  ctx.strokeStyle = '#8A5A2A'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 15); ctx.lineTo(0, -16); ctx.stroke();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(-3.4, -18); ctx.lineTo(3.4, -18); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.restore();
}

/* ---------------- 终点：森罗殿 · 崔判官改生死簿（goalKind: yinfu） ---------------- */
function drawYinfuGoal(ctx, e, t, cam, world) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 340 || x + w < -340) return;
  const cx = x + w / 2, by = y + h;
  const edited = world.cleared ? 1 : 0;

  // 殿柱 + 匾
  for (const sd of [-1, 1]) {
    const px = cx + sd * 132;
    ctx.fillStyle = '#2A1A2A';
    ctx.fillRect(px - 14, by - 250, 28, 250);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.strokeRect(px - 14, by - 250, 28, 250);
    ctx.strokeStyle = 'rgba(155,231,218,0.5)'; ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.arc(px, by - 210 + i * 76, 12, 0, Math.PI * 1.3); ctx.stroke();
    }
  }
  oRR(ctx, cx - 96, by - 306, 192, 44, 5, '#0E1A1E', '#6FBFB0', 2.6);
  ctx.fillStyle = '#9BE7DA';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('森 罗 殿', cx, by - 283);

  // 案桌（深木）
  ctx.fillStyle = '#3A2622';
  ctx.fillRect(cx - 100, by - 74, 200, 74);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
  ctx.strokeRect(cx - 100, by - 74, 200, 74);
  ctx.fillStyle = '#4E3630';
  ctx.fillRect(cx - 108, by - 84, 216, 12);
  ctx.strokeRect(cx - 108, by - 84, 216, 12);

  // 生死簿（摊开在案上，右侧一页正在被朱笔改动）
  ctx.save();
  ctx.translate(cx - 4, by - 88);
  // 册页
  oRR(ctx, -76, -18, 76, 26, 3, '#F4EEDC', '#8A6A3A', 1.6);
  oRR(ctx, 0, -18, 76, 26, 3, '#FBF6E6', '#8A6A3A', 1.6);
  // 行（判词）
  ctx.strokeStyle = 'rgba(70,50,30,0.5)'; ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(-68, -13 + i * 5.6); ctx.lineTo(-8, -13 + i * 5.6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, -13 + i * 5.6); ctx.lineTo(68, -13 + i * 5.6); ctx.stroke();
  }
  // 朱笔红勾（改寿）——未改前是灰圈，改后是红勾
  if (edited) {
    const k = Math.min(1, (world.relicT || 0) / 0.8);
    ctx.strokeStyle = '#D8342C'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(16, -9); ctx.lineTo(22, -3 + k * 0.5); ctx.lineTo(20 + k * 22, -18 + k * 2);
    ctx.stroke();
    ctx.fillStyle = '#D8342C';
    ctx.font = `700 12px ${FONT}`;
    ctx.fillText('三十三年', 34, -6);
  } else {
    ctx.strokeStyle = 'rgba(120,100,90,0.7)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(30, -8, 7, 0, TAU); ctx.stroke();
  }
  ctx.restore();

  // 崔判官（案后，执朱笔）
  drawCuipanguan(ctx, cx + 78, by - 62, t, 1.5);

  // 幽绿光（殿内）
  const gl = ctx.createRadialGradient(cx, by - 150, 10, cx, by - 150, 240);
  gl.addColorStop(0, `rgba(150,240,220,${0.26 + Math.sin(t * 2) * 0.08})`);
  gl.addColorStop(1, 'rgba(80,200,180,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 260, by - 400, 520, 420);
  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.4 + i * 0.0714) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, cx - 110 + (i * 43) % 220, by - 40 - ph * 220, 2.4 + (i % 3), i % 2 ? '#9BE7DA' : '#DCF6FF');
    ctx.restore();
  }
  // 揭改后金红双光柱
  if (edited) {
    const pk = Math.max(0, 1 - (world.relicT || 0) / 1.0);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = pk * 0.8;
    const pg = ctx.createLinearGradient(0, by - 420, 0, by);
    pg.addColorStop(0, 'rgba(255,240,200,0)');
    pg.addColorStop(0.5, 'rgba(255,230,170,0.85)');
    pg.addColorStop(1, 'rgba(255,200,140,0.5)');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.moveTo(cx - 90, by); ctx.lineTo(cx - 34, by - 420);
    ctx.lineTo(cx + 34, by - 420); ctx.lineTo(cx + 90, by);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
}

function drawEntities(ctx, world, t) {
  const yinfu = world.level && world.level.goalKind === 'yinfu';
  if (!yinfu) { UW.drawEntities(ctx, world, t); return; }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  UW.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 340 || e.x > cam + W + 340) continue;
    drawYinfuGoal(ctx, e, t, cam, world);
  }
}

/* 古人衣冠（scene 用） */
function drawCourtMonk(ctx, x, y, t, s = 2.2, robe = '#8A2E28', hat = 'official') {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  const rg = ctx.createLinearGradient(-12, -42, 12, 0);
  rg.addColorStop(0, robe); rg.addColorStop(1, '#3A1418');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-14, -34, -6, -42);
  ctx.lineTo(6, -42); ctx.quadraticCurveTo(14, -34, 12, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  sph(ctx, 0, -52, 9.4, 9.8, '#FFE4C6', '#F2C8A4', '#C8946C', INK, 1.4);
  ctx.fillStyle = '#1A1E24';
  if (hat === 'official') {
    ctx.beginPath();
    ctx.moveTo(-11, -56); ctx.quadraticCurveTo(0, -71, 11, -56);
    ctx.lineTo(9, -52); ctx.lineTo(-9, -52); ctx.closePath(); ctx.fill();
    ctx.fillRect(-20, -60, 10, 3.4); ctx.fillRect(10, -60, 10, 3.4);
  } else {
    ctx.beginPath();
    ctx.moveTo(-12, -55); ctx.lineTo(12, -55); ctx.lineTo(10, -60); ctx.lineTo(-10, -60);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-3.6, -52, 1.6, 0, TAU); ctx.arc(3.6, -52, 1.6, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 序幕：魏征梦斩泾河龙王 ---------------- */
function sceneBehead(ctx, t, prog) {
  // 宫室（次夜，烛光）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A1830');
  g.addColorStop(0.42, '#3A2A44');
  g.addColorStop(0.75, '#6A4634');
  g.addColorStop(1, '#1E1614');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 殿柱 + 帷幔
  for (const px of [70, 954]) {
    const cg = ctx.createLinearGradient(px - 26, 0, px + 26, 0);
    cg.addColorStop(0, '#5A2020'); cg.addColorStop(0.5, '#8A3428'); cg.addColorStop(1, '#5A2020');
    ctx.fillStyle = cg;
    ctx.fillRect(px - 26, 0, 52, 470);
    ctx.strokeStyle = '#C8A050'; ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(px, 90 + i * 140, 14, 0, Math.PI * 1.3); ctx.stroke(); }
  }
  // 地面
  ctx.fillStyle = '#2A2020';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3E2E26';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 烛台 ×2（暖光）
  for (const lx of [220, 820]) {
    ctx.fillStyle = '#8A6A3A';
    ctx.fillRect(lx - 6, 360, 12, 112);
    ctx.fillRect(lx - 16, 470, 32, 8);
    const lg = ctx.createRadialGradient(lx, 340, 2, lx, 340, 90);
    lg.addColorStop(0, `rgba(255,224,150,${0.85 + Math.sin(t * 6 + lx) * 0.1})`);
    lg.addColorStop(0.4, 'rgba(255,150,70,0.35)');
    lg.addColorStop(1, 'rgba(255,120,50,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(lx, 340, 90, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFE9A8';
    ctx.beginPath(); ctx.ellipse(lx, 344, 5, 9 + Math.sin(t * 9 + lx) * 1.6, 0, 0, TAU); ctx.fill();
  }

  // 棋案（透视棋盘 + 黑白子，两人对坐）
  ctx.fillStyle = '#4A3428';
  ctx.beginPath();
  ctx.moveTo(300, 430); ctx.lineTo(720, 430); ctx.lineTo(756, 470); ctx.lineTo(264, 470);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 棋盘（梯形透视）
  ctx.fillStyle = '#D8B87A';
  ctx.beginPath();
  ctx.moveTo(352, 392); ctx.lineTo(668, 392); ctx.lineTo(706, 442); ctx.lineTo(314, 442);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 2; ctx.stroke();
  // 棋盘线（横 4 竖 9，随透视收窄）
  ctx.strokeStyle = 'rgba(106,74,42,0.85)'; ctx.lineWidth = 1.1;
  for (let i = 1; i < 4; i++) {
    const y = 392 + i * 12.5;
    const t2 = i / 4;
    ctx.beginPath();
    ctx.moveTo(352 - (352 - 314) * t2, y); ctx.lineTo(668 + (706 - 668) * t2, y); ctx.stroke();
  }
  for (let i = 1; i < 9; i++) {
    const u = i / 9;
    ctx.beginPath();
    ctx.moveTo(352 + (668 - 352) * u, 392);
    ctx.lineTo(314 + (706 - 314) * u, 442);
    ctx.stroke();
  }
  // 棋子（黑白各若干，落错落）
  const STONES = [[0.2, 0.25, '#1E1E24'], [0.34, 0.25, '#F6F2E6'], [0.5, 0.25, '#1E1E24'], [0.66, 0.25, '#F6F2E6'],
    [0.26, 0.55, '#F6F2E6'], [0.42, 0.55, '#1E1E24'], [0.58, 0.55, '#F6F2E6'], [0.74, 0.55, '#1E1E24'],
    [0.36, 0.82, '#1E1E24'], [0.52, 0.82, '#F6F2E6'], [0.68, 0.82, '#1E1E24']];
  for (const [u, v, col] of STONES) {
    const y = 392 + v * 50;
    const xl = 352 + (668 - 352) * u - (352 - 314) * v * u;
    const xr = 352 + (668 - 352) * u + (706 - 668) * v * u;
    const bx = xl + (xr - xl) * 0.5;
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(bx, y, 6.4, 3.6, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
  }

  // 唐太宗（左，前倾观棋）
  ctx.save();
  ctx.translate(300, 478);
  ctx.rotate(0.1);
  ctx.scale(2.2, 2.2);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'taizong' };
  pt.blink = 0;
  pt.noSword = true;
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 魏征（右，伏案睡着，绛紫官袍 + 乌纱帽 + 闭眼）
  ctx.save();
  ctx.translate(736, 486);
  ctx.rotate(-0.95);              // 伏案（几乎趴在案上）
  ctx.scale(2.1, 2.1);
  const pw = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pw.hero = { body: 'taizong' };
  pw.robe = 'official';
  pw.noSword = true;
  pw.blink = 0.2;          // 闭眼
  drawHeroBody(ctx, pw, t);
  ctx.restore();
  // 手臂/头枕在案上的暗影（让「伏案」更明确）
  ctx.save();
  ctx.globalAlpha = 0.28;
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.ellipse(700, 430, 40, 12, -0.2, 0, TAU);
  ctx.fill();
  ctx.restore();
  // 睡意「z Z」
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.7 + i * 0.33) % 1;
    ctx.globalAlpha = (1 - ph) * 0.9;
    ctx.font = `700 ${12 + i * 5}px ${FONT}`;
    ctx.fillStyle = '#DCEBFF';
    ctx.fillText('Z', 760 + i * 6 + ph * 22, 356 - ph * 62 - i * 12);
  }
  ctx.restore();

  // 梦中：魏征元神执剑斩白龙（右上大梦泡）
  const dk = clamp01((t - 0.3) / 1.7);
  ctx.save();
  ctx.translate(756, 232);
  // 梦泡（云边 + 淡蓝）
  ctx.beginPath(); ctx.arc(0, 0, 132, 0, TAU);
  const dp = ctx.createRadialGradient(0, 0, 20, 0, 0, 132);
  dp.addColorStop(0, 'rgba(226,244,255,0.92)');
  dp.addColorStop(0.7, 'rgba(160,206,246,0.72)');
  dp.addColorStop(1, 'rgba(120,170,220,0.4)');
  ctx.fillStyle = dp; ctx.fill();
  ctx.save(); ctx.clip();
  // 云海
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (let i = 0; i < 5; i++) ctx.beginPath(), ctx.arc(-100 + i * 52, 96, 40, 0, TAU), ctx.fill();
  // 白龙（盘曲，头颈断口）
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-104, 60);
  ctx.bezierCurveTo(-70, -20, -20, 50, 6, -14);
  ctx.stroke();
  ctx.strokeStyle = '#BFDCF2'; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-104, 60); ctx.bezierCurveTo(-70, -20, -20, 50, 6, -14); ctx.stroke();
  // 龙身断口（红）
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.ellipse(6, -16, 8, 5, -0.3, 0, TAU); ctx.fill();
  // 龙首（被斩下，正坠落）
  const headY = -8 + dk * 84;
  ctx.save();
  ctx.translate(40, headY);
  ctx.rotate(0.6 + dk * 1.1);
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.ellipse(0, 0, 26, 15, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#4E8ECF';
  ctx.beginPath(); ctx.arc(10, -5, 3, 0, TAU); ctx.fill();
  // 角
  ctx.strokeStyle = '#9AD0F2'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-8, -12); ctx.quadraticCurveTo(-14, -24, -2, -30); ctx.stroke();
  // 须
  ctx.strokeStyle = '#EAF6FF'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-20, 4); ctx.quadraticCurveTo(-40, 6, -52, 12); ctx.stroke();
  ctx.restore();
  // 元神剑（大剑自右上劈下）
  ctx.save();
  ctx.translate(-88, -96 + Math.min(1, dk * 2) * 44);
  ctx.rotate(-0.75 + dk * 0.5);
  ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 78); ctx.stroke();
  ctx.strokeStyle = '#F2F8FF'; ctx.lineWidth = 5.4;
  ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(0, 76); ctx.stroke();
  oRR(ctx, -12, -5, 24, 6, 2, '#F2CE6E', INK, 1.2);
  ctx.restore();
  // 斩击光
  if (dk > 0.32) {
    const k = clamp01((dk - 0.32) / 0.45);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = (1 - k) * 0.95;
    const bg2 = ctx.createRadialGradient(14, -20, 2, 14, -20, 90);
    bg2.addColorStop(0, 'rgba(255,255,255,0.98)');
    bg2.addColorStop(0.35, 'rgba(255,226,150,0.75)');
    bg2.addColorStop(1, 'rgba(255,180,90,0)');
    ctx.fillStyle = bg2;
    ctx.beginPath(); ctx.arc(14, -20, 90, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 7 - k * 4;
    ctx.beginPath(); ctx.arc(14, -20, 26 + k * 66, 0.4, 2.2); ctx.stroke();
    ctx.restore();
    // 血珠（龙血溅落）
    for (let i = 0; i < 8; i++) {
      const ph = (t * 1.4 + i * 0.125) % 1;
      ctx.save();
      ctx.globalAlpha = (1 - ph) * 0.9;
      ctx.fillStyle = '#D8342C';
      ctx.beginPath();
      ctx.arc(14 + Math.sin(i * 2.1) * 46 * (0.4 + ph), -20 + ph * 90, 2.6 + (i % 3), 0, TAU);
      ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();  // clip
  // 梦泡云边
  ctx.beginPath(); ctx.arc(0, 0, 132, 0, TAU);
  ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 7; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 126, 0, TAU);
  ctx.strokeStyle = 'rgba(150,200,240,0.9)'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.restore();

  ctx.restore();

  // 火星
  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.5 + i * 0.07) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.7;
    sparkle(ctx, 60 + ((i * 151) % (W - 120)), 120 + ph * 300, 2 + (i % 3), '#FFE0A0');
    ctx.restore();
  }
}

/* ---------------- 结局幕：唐王还魂 ---------------- */
function sceneReturnLife(ctx, t, prog) {
  // 地府 → 阳世：左冷右暖
  const g = ctx.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, '#12202E');
  g.addColorStop(0.42, '#2E4A5E');
  g.addColorStop(0.62, '#8AA2A8');
  g.addColorStop(0.82, '#F0D8A8');
  g.addColorStop(1, '#FFF3D2');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 右侧阳光（还阳）
  const sx = 900, sy = 250;
  const sg = ctx.createRadialGradient(sx, sy, 12, sx, sy, 260);
  sg.addColorStop(0, 'rgba(255,250,222,0.95)');
  sg.addColorStop(0.3, 'rgba(255,236,170,0.55)');
  sg.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(sx - 300, sy - 300, 600, 600);

  // 地面
  ctx.fillStyle = 'rgba(30,34,38,0.55)';
  ctx.fillRect(0, 470, W, H - 470);

  ctx.save();
  ctx.translate(0, -92);

  // 鬼门关（左，半隐）
  ctx.save();
  ctx.globalAlpha = 0.9;
  ctx.translate(0, 0);
  ctx.fillStyle = '#141E24';
  ctx.fillRect(30, 250, 240, 220);
  ctx.beginPath();
  ctx.moveTo(0, 254); ctx.quadraticCurveTo(150, 176, 300, 254);
  ctx.lineTo(284, 272); ctx.lineTo(16, 272); ctx.closePath(); ctx.fill();
  oRR(ctx, 70, 282, 160, 42, 5, '#0C1618', '#6FBFB0', 2.4);
  ctx.fillStyle = '#9BE7DA';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('鬼 门 关', 150, 304);
  ctx.restore();

  // 崔判官（左中，躬身送行）
  ctx.save();
  ctx.translate(360, 462);
  ctx.rotate(0.34);            // 躬身送行
  drawCuipanguan(ctx, 0, 0, t, 3.0);
  ctx.restore();

  // 奈何桥（右侧，实心桥面 + 桥栏 + 匾）
  ctx.save();
  // 桥面（上缘弧 + 下缘弧）
  ctx.beginPath();
  ctx.moveTo(466, 456);
  ctx.quadraticCurveTo(664, 376, 862, 456);
  ctx.lineTo(862, 470);
  ctx.quadraticCurveTo(664, 392, 466, 470);
  ctx.closePath();
  ctx.fillStyle = '#5A6672'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 桥面石纹
  ctx.strokeStyle = 'rgba(200,220,235,0.45)'; ctx.lineWidth = 1.6;
  for (let i = 1; i < 8; i++) {
    const u = i / 8;
    const bx = 466 + u * 396;
    const byy = 456 - Math.sin(u * Math.PI) * 76;
    ctx.beginPath(); ctx.moveTo(bx, byy + 4); ctx.lineTo(bx, byy + 12); ctx.stroke();
  }
  // 桥栏柱
  for (let i = 0; i <= 8; i++) {
    const u = i / 8;
    const bx = 466 + u * 396;
    const byy = 456 - Math.sin(u * Math.PI) * 76;
    ctx.strokeStyle = 'rgba(206,226,240,0.9)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(bx, byy); ctx.lineTo(bx, byy - 20); ctx.stroke();
    ctx.fillStyle = 'rgba(230,244,255,0.95)';
    ctx.beginPath(); ctx.arc(bx, byy - 22, 3.4, 0, TAU); ctx.fill();
  }
  // 桥栏横索
  ctx.strokeStyle = 'rgba(206,226,240,0.75)'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(466, 436);
  ctx.quadraticCurveTo(664, 356, 862, 436);
  ctx.stroke();
  // 匾「奈何桥」
  oRR(ctx, 610, 300, 116, 30, 4, '#12202A', '#6FBFB0', 2);
  ctx.fillStyle = '#9BE7DA';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('奈 何 桥', 668, 315);
  ctx.restore();

  // 唐太宗（中，魂归阳世，回望地府）
  ctx.save();
  ctx.translate(600, 452);
  ctx.scale(2.6, 2.6);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'taizong' };
  ctx.scale(-1, 1);   // 回望（面向左侧地府）
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 生死簿（朱笔改过的那一页，金光浮在他手边）
  ctx.save();
  ctx.translate(520, 320);
  ctx.rotate(-0.12 + Math.sin(t * 1.6) * 0.03);
  oRR(ctx, -56, -22, 112, 44, 4, '#FBF6E6', '#8A6A3A', 2);
  ctx.strokeStyle = 'rgba(70,50,30,0.5)'; ctx.lineWidth = 1;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(-48, -14 + i * 9); ctx.lineTo(-6, -14 + i * 9); ctx.stroke();
  }
  ctx.fillStyle = '#8A2E28';
  ctx.font = `700 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('贞观', 26, -12);
  ctx.fillStyle = '#C8362E';
  ctx.fillText('三十三年', 26, 6);
  ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(26, 6, 24, 0, TAU); ctx.stroke();
  ctx.restore();

  // 冤魂列队（左下，头+魂身+眼，等他许愿超度）
  for (const [bx, sc] of [[110, 0.95], [190, 1.05], [268, 0.88]]) {
    ctx.save();
    ctx.translate(bx, 452 + Math.sin(t * 1.4 + bx) * 4);
    ctx.globalAlpha = 0.8;
    // 魂身（上宽下摆，尾端飘散）
    const g2 = ctx.createLinearGradient(0, -70 * sc, 0, 10);
    g2.addColorStop(0, 'rgba(200,238,255,0.95)');
    g2.addColorStop(1, 'rgba(120,190,235,0.15)');
    ctx.fillStyle = g2;
    ctx.beginPath();
    ctx.moveTo(0, -70 * sc);
    ctx.quadraticCurveTo(16 * sc, -34 * sc, 12 * sc, 6 * sc);
    ctx.quadraticCurveTo(4 * sc, -4 * sc, 0, 8 * sc);
    ctx.quadraticCurveTo(-4 * sc, -4 * sc, -12 * sc, 6 * sc);
    ctx.quadraticCurveTo(-16 * sc, -34 * sc, 0, -70 * sc);
    ctx.closePath();
    ctx.fill();
    // 头
    ctx.fillStyle = 'rgba(220,244,255,0.95)';
    ctx.beginPath(); ctx.arc(0, -74 * sc, 11 * sc, 0, TAU); ctx.fill();
    // 眼（空洞）
    ctx.fillStyle = 'rgba(20,40,60,0.85)';
    ctx.beginPath();
    ctx.ellipse(-4 * sc, -76 * sc, 2.4 * sc, 3.4 * sc, 0, 0, TAU);
    ctx.ellipse(4 * sc, -76 * sc, 2.4 * sc, 3.4 * sc, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // 还阳的暖光粒子
  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.4 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, 420 + ((i * 149) % (W - 420)) - ph * 60, 60 + ph * 330, 2.4 + (i % 3), i % 2 ? '#FFF2C8' : '#FFE8A0');
    ctx.restore();
  }
}
function clamp01(v) { return Math.max(0, Math.min(1, v)); }

export const art = {
  ...UW,
  name: 'difu',
  staticTiles: true,
  drawBackground: drawDifuBg,
  drawEntities,
  scenes: {
    ...UW.scenes,
    behead: sceneBehead,
    returnLife: sceneReturnLife,
  },
};
