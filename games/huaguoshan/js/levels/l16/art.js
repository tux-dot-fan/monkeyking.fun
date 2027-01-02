// ============================================================
//  levels/l16/art.js —— 6-1 · 大闹天宫（theme: lingxiao，基于 heaven 派生）
//  雷将（walker）/ 雷部飞将（flyer）/ 通明殿门（goalKind: hall）
//  两幕：金光冲天 · 玉帝宣如来
// ============================================================
import { art as HV } from '../l10/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawTaibaiArt, drawRulaiArt } from '../../art/people.js';
import { getLang } from '../../i18n.js';

/* ---------------- 雷将（walker，王灵官部下的雷部天将） ---------------- */
function drawThunderGeneral(ctx, e, t, cam) {
  const x = e.x + e.w / 2 - cam, y = e.y + e.h;
  if (x < -70 || x > W + 70) return;
  const dir = e.dir || 1;
  const sd = Number.isFinite(e.seed) ? e.seed : 0.3;
  const bob = Math.abs(Math.sin(t * 6.4 + sd * 6)) * 2.0;
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(dir < 0 ? -1 : 1, 1);
  ctx.fillStyle = 'rgba(0,0,0,0.26)';
  ctx.beginPath(); ctx.ellipse(0, bob + 1, 14, 4.4, 0, 0, TAU); ctx.fill();
  // 腿
  for (const s2 of [-1, 1]) oRR(ctx, s2 * 5 - 3.4, -13, 6.8, 13, 2, '#3A4460', INK, 1);
  // 雷电甲（青金）
  const rg = ctx.createLinearGradient(0, -50, 0, -10);
  rg.addColorStop(0, '#7A8EC8'); rg.addColorStop(1, '#3A4C88');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-12, -10); ctx.quadraticCurveTo(-15, -38, -7, -48);
  ctx.lineTo(7, -48); ctx.quadraticCurveTo(15, -38, 12, -10);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  oCircle(ctx, 0, -32, 4.6, '#F2D480', INK, 1.1);
  oRR(ctx, -12, -22, 24, 5, 2, '#C8362E', INK, 1);
  // 肩甲
  for (const s2 of [-1, 1]) oCircle(ctx, s2 * 13, -44, 5.4, '#C8A050', INK, 1.1);
  // 头（雷盔，双目青光）
  ctx.save();
  ctx.translate(0, -56);
  sph(ctx, 0, 0, 8.6, 8.2, '#DCE4F4', '#A8B6D8', '#6A7AA4', INK, 1.3);
  ctx.fillStyle = '#E0B44A';
  ctx.beginPath();
  ctx.moveTo(-9, -3); ctx.quadraticCurveTo(0, -18, 9, -3);
  ctx.lineTo(7.4, 2); ctx.lineTo(-7.4, 2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  // 盔尖电光
  ctx.strokeStyle = '#BEEBFF'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(-3, -18); ctx.lineTo(2, -21); ctx.lineTo(-1, -27); ctx.stroke();
  ctx.fillStyle = '#9CE4FF';
  ctx.beginPath(); ctx.arc(-3, 0, 1.7, 0, TAU); ctx.arc(3, 0, 1.7, 0, TAU); ctx.fill();
  ctx.restore();
  // 雷锤（长柄金锤）
  ctx.strokeStyle = '#6A7284'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(14, -6); ctx.lineTo(18, -48); ctx.stroke();
  oRR(ctx, 10, -64, 17, 15, 3, '#C8A050', INK, 1.3);
  ctx.fillStyle = `rgba(190,236,255,${0.6 + Math.sin(t * 9 + sd * 4) * 0.3})`;
  ctx.beginPath(); ctx.arc(18.5, -56, 4, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 雷部飞将（flyer） ---------------- */
function drawThunderFlyer(ctx, e, t, cam) {
  const sd = Number.isFinite(e.seed) ? e.seed : 0.41;
  const x = e.x + e.w / 2 - cam, y = e.y + e.h / 2 + Math.sin(t * 3 + sd * 6) * 4;
  if (x < -70 || x > W + 70) return;
  const dir = e.dir || 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir < 0 ? -1 : 1, 1);
  // 电光翼（两片）
  const fl = Math.sin(t * 9 + sd * 5);
  for (const s2 of [-1, 1]) {
    ctx.fillStyle = 'rgba(170,226,255,0.55)';
    ctx.beginPath();
    ctx.moveTo(-2, -4);
    ctx.quadraticCurveTo(-22, -14 - fl * 8, -34, -2 - fl * 10);
    ctx.quadraticCurveTo(-18, 2, -2, 6);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(220,246,255,0.9)'; ctx.lineWidth = 1.4; ctx.stroke();
  }
  // 甲身
  ctx.fillStyle = '#5A6EB4';
  ctx.beginPath(); ctx.ellipse(0, -2, 10, 13, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#E0B44A';
  ctx.beginPath(); ctx.moveTo(-4, -12); ctx.lineTo(4, -12); ctx.lineTo(0, 2); ctx.closePath(); ctx.fill();
  // 头 + 电盔
  ctx.fillStyle = '#E0B44A';
  ctx.beginPath(); ctx.arc(0, -16, 6.4, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = '#DCE4F4';
  ctx.beginPath(); ctx.arc(0, -14, 4.6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#9CE4FF';
  ctx.beginPath(); ctx.arc(-1.6, -14, 1.1, 0, TAU); ctx.arc(2, -14, 1.1, 0, TAU); ctx.fill();
  // 雷锤
  ctx.strokeStyle = '#6A7284'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(12, 6); ctx.lineTo(19, -30); ctx.stroke();
  oRR(ctx, 15, -44, 14, 13, 3, '#C8A050', INK, 1.2);
  ctx.fillStyle = `rgba(190,236,255,${0.55 + fl * 0.3})`;
  ctx.beginPath(); ctx.arc(22, -38, 3.4, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(190,236,255,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - dir * 28, y + 4);
  ctx.lineTo(x - dir * 40, y + Math.sin(t * 8) * 5);
  ctx.lineTo(x - dir * 54, y + 10);
  ctx.stroke();
}

/* ---------------- 终点：通明殿门（goalKind: hall） ---------------- */
function drawHallGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 300 || x + w < -300) return;
  const cx = x + w / 2, by = y + h;

  ctx.save();
  // 殿身
  ctx.fillStyle = '#E8DFC8';
  ctx.fillRect(cx - 150, by - 200, 300, 200);
  // 重檐屋顶（两层）
  for (const [dy, ww] of [[0, 210], [-52, 160]]) {
    ctx.fillStyle = '#C8A050';
    ctx.beginPath();
    ctx.moveTo(cx - ww, by - 196 + dy);
    ctx.quadraticCurveTo(cx, by - 262 + dy, cx + ww, by - 196 + dy);
    ctx.lineTo(cx + ww - 16, by - 178 + dy);
    ctx.lineTo(cx - ww + 16, by - 178 + dy);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8A6A2A'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#3A6A5A';
    ctx.fillRect(cx - ww + 18, by - 178 + dy, ww * 2 - 36, 9);
    ctx.fillStyle = '#C8A050';
  }
  // 匾额「通明殿」
  oRR(ctx, cx - 86, by - 150, 172, 40, 5, '#1E2A4A', '#E8C45A', 2.6);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('通 明 殿', cx, by - 130);
  // 朱红大门（金钉）
  ctx.fillStyle = '#9A2E28';
  ctx.fillRect(cx - 62, by - 104, 58, 104);
  ctx.fillRect(cx + 4, by - 104, 58, 104);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
  ctx.strokeRect(cx - 62, by - 104, 58, 104);
  ctx.strokeRect(cx + 4, by - 104, 58, 104);
  ctx.fillStyle = '#E8C45A';
  for (const gx of [cx - 52, cx - 34, cx - 16, cx + 14, cx + 32, cx + 50]) {
    for (let r = 0; r < 3; r++) { ctx.beginPath(); ctx.arc(gx, by - 84 + r * 30, 2.8, 0, TAU); ctx.fill(); }
  }
  // 盘龙金柱 ×2
  for (const sd of [-1, 1]) {
    const px = cx + sd * 138;
    const cg = ctx.createLinearGradient(px - 14, 0, px + 14, 0);
    cg.addColorStop(0, '#B8433A'); cg.addColorStop(0.5, '#E0644A'); cg.addColorStop(1, '#B8433A');
    ctx.fillStyle = cg;
    ctx.fillRect(px - 14, by - 196, 28, 196);
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(px, by - 168 + i * 62, 11, 0, Math.PI * 1.3);
      ctx.stroke();
    }
  }
  // 玉阶
  ctx.fillStyle = '#F4EFE2';
  ctx.fillRect(cx - 84, by - 2, 168, 8);
  ctx.restore();

  // 金光
  const gl = ctx.createRadialGradient(cx, by - 150, 10, cx, by - 150, 220);
  gl.addColorStop(0, `rgba(255,244,200,${0.32 + Math.sin(t * 3) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 240, by - 370, 480, 400);
  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.45 + i * 0.07) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, cx - 120 + (i * 41) % 240, by - 30 - ph * 220, 2.4 + (i % 3), '#FFF2C8');
    ctx.restore();
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player) { HV.drawEntities(ctx, world, t); return; }
  const cam = world.cam.x;
  for (const m of world.movers) E.drawMover(ctx, m, t, cam);
  const hall = world.level && world.level.goalKind === 'hall';
  // 背景/装饰/拾取/非战斗实体沿用 heaven 主题
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'walker' && e.kind !== 'flyer' && e.kind !== 'player' && !(hall && e.kind === 'goal')),
  });
  HV.drawEntities(ctx, w2, t);
  for (const e of world.entities) {
    const margin = e.kind === 'goal' ? 300 : 100;
    if (e.x + e.w < cam - margin || e.x > cam + W + margin) continue;
    if (e.kind === 'walker') drawThunderGeneral(ctx, e, t, cam);
    else if (e.kind === 'flyer') drawThunderFlyer(ctx, e, t, cam);
    else if (e.kind === 'goal') { if (hall) drawHallGoal(ctx, e, t, cam); else E.drawGoal(ctx, e, t, cam); }
    else if (e.kind === 'player') E.drawPlayer(ctx, e, t, cam);
  }
  if (world.player) E.drawPlayer(ctx, world.player, t, cam);
}

/* ---------------- 序幕：一脚踢翻丹炉，直打到通明殿 ---------------- */
/* 名牌小工具 */
function namePlate(ctx, x, y, zh, en, fs) {
  const size = fs || 15;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(56, ctx.measureText(txt).width + 26);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -14, w, 28, 5, 'rgba(20,18,40,0.86)', '#E8C45A', 1.6);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}

/* 王灵官（金甲赤面，手执金鞭，挡在灵霄殿门外；face=-1 面向左） */
function drawLingguan(ctx, x, y, sc, t, face) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sc * (face < 0 ? -1 : 1), sc);
  ctx.rotate(-0.06 + Math.sin(t * 2.4) * 0.02);
  // 甲身
  const rg = ctx.createLinearGradient(-20, -70, 20, 0);
  rg.addColorStop(0, '#A8622E'); rg.addColorStop(1, '#5E3418');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-20, 0); ctx.quadraticCurveTo(-23, -46, -11, -66);
  ctx.lineTo(11, -66); ctx.quadraticCurveTo(23, -46, 20, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 护心镜 + 肩甲 + 战裙
  oCircle(ctx, 0, -44, 5.4, '#F2D480', INK, 1.2);
  for (const sd of [-1, 1]) oCircle(ctx, sd * 19, -62, 7.6, '#C8362E', INK, 1.2);
  ctx.fillStyle = '#8A2E2A';
  ctx.beginPath(); ctx.moveTo(-20, -12); ctx.lineTo(20, -12); ctx.lineTo(16, 6); ctx.lineTo(-16, 6); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,14,10,0.85)'; ctx.lineWidth = 1.3; ctx.stroke();
  // 腿
  ctx.strokeStyle = '#4A3038'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-8, 4); ctx.lineTo(-10, 16); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, 4); ctx.lineTo(10, 16); ctx.stroke();
  // 头（赤面怒目 + 金盔 + 红缨）
  sph(ctx, 0, -80, 11.4, 11, '#D8563E', '#B23E2E', '#7A2418', INK, 1.5);
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.moveTo(-12, -84); ctx.quadraticCurveTo(0, -104, 12, -84);
  ctx.lineTo(10, -80); ctx.lineTo(-10, -80); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.moveTo(0, -102); ctx.lineTo(-4, -116); ctx.lineTo(4, -116); ctx.closePath(); ctx.fill();
  // 怒眉 + 眼
  ctx.strokeStyle = '#3A1410'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-8, -86); ctx.lineTo(-2, -83); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, -86); ctx.lineTo(2, -83); ctx.stroke();
  ctx.fillStyle = '#FFF2D8';
  ctx.beginPath(); ctx.arc(-4.4, -79, 2.4, 0, TAU); ctx.arc(4.4, -79, 2.4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1A1A22';
  ctx.beginPath(); ctx.arc(-3.8, -79, 1.2, 0, TAU); ctx.arc(3.8, -79, 1.2, 0, TAU); ctx.fill();
  // 金鞭（节鞭，横举格挡）
  ctx.save();
  ctx.translate(24, -44);
  ctx.rotate(-0.62 - Math.sin(t * 3.2) * 0.08);
  // 白描边让金鞭从甲上跳出
  ctx.strokeStyle = 'rgba(255,252,230,0.95)'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -78); ctx.stroke();
  ctx.strokeStyle = '#F2C63C'; ctx.lineWidth = 5.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -78); ctx.stroke();
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = '#FFF6C8';
    ctx.beginPath(); ctx.arc(0, -14 - i * 15, 5, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(150,100,20,0.9)'; ctx.lineWidth = 1; ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

/* 雷将（小剪影 + 雷锤，云上围困悟空） */
function drawLeiGeneral(ctx, x, y, sc, t, seed) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sc, sc);
  // 云
  ctx.fillStyle = 'rgba(206,216,244,0.55)';
  ctx.beginPath();
  ctx.arc(-20, 6, 9, 0, TAU); ctx.arc(0, 2, 12, 0, TAU); ctx.arc(20, 6, 9, 0, TAU); ctx.fill();
  ctx.rotate(Math.sin(t * 2 + seed) * 0.05);
  // 身（深蓝甲，红带）
  ctx.fillStyle = '#3A4682';
  ctx.beginPath();
  ctx.moveTo(-9, -8); ctx.quadraticCurveTo(-11, -30, -6, -36); ctx.lineTo(6, -36);
  ctx.quadraticCurveTo(11, -30, 9, -8); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(14,16,32,0.9)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#C8402A'; ctx.fillRect(-9, -22, 18, 3);
  // 头 + 尖盔
  ctx.fillStyle = '#E4C49A';
  ctx.beginPath(); ctx.arc(0, -44, 7.4, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(40,26,16,0.85)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#8E9AD8';
  ctx.beginPath(); ctx.arc(0, -48, 7.8, Math.PI, TAU); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, -55); ctx.lineTo(-2.4, -66); ctx.lineTo(2.4, -66); ctx.closePath(); ctx.fill();
  // 雷锤
  ctx.save();
  ctx.translate(10, -30); ctx.rotate(-0.6 + Math.sin(t * 6 + seed) * 0.3);
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -16); ctx.stroke();
  ctx.fillStyle = '#DCE4F2';
  ctx.beginPath(); ctx.ellipse(0, -18, 6.4, 4.6, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(40,44,60,0.85)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.restore();
  ctx.restore();
}

/* 闪电（折线，从雷将到悟空，被金圈挡住） */
function bolt(ctx, x0, y0, x1, y1, seed, t, alpha) {
  const n = 6;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = `rgba(210,232,255,${alpha})`;
  ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  for (let i = 1; i <= n; i++) {
    const k = i / n;
    const px = x0 + (x1 - x0) * k + Math.sin(seed * 7 + i * 2.1 + t * 6) * 9 * (1 - k * 0.3);
    const py = y0 + (y1 - y0) * k + Math.cos(seed * 3 + i * 1.7 + t * 5) * 8;
    ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();
}

function sceneRampage(ctx, t, prog) {
  /* ---- 天幕：暮紫 → 焰橙 ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1C1E44');
  g.addColorStop(0.4, '#4A3468');
  g.addColorStop(0.72, '#B4563A');
  g.addColorStop(1, '#3A1A14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 星点
  for (let i = 0; i < 40; i++) {
    ctx.globalAlpha = 0.3 + 0.5 * Math.abs(Math.sin(t * 0.8 + i));
    ctx.fillStyle = '#FFF3D0';
    ctx.fillRect((i * 197) % W, (i * 83) % 210, 2, 2);
  }
  ctx.globalAlpha = 1;
  // 云带
  for (const [cy2, cw] of [[330, 320], [300, 200], [250, 260]]) {
    ctx.fillStyle = 'rgba(255,210,190,0.12)';
    ctx.beginPath(); ctx.ellipse(150 + cy2, cy2 + 40, cw, 12, 0, 0, TAU); ctx.fill();
  }

  /* ---- 兜率宫余火（左下，悟空打出来的火） ---- */
  for (let i = 0; i < 8; i++) {
    const fx = 20 + i * 60;
    const hh = 30 + Math.sin(t * 5 + i * 1.7) * 14;
    const fg = ctx.createLinearGradient(fx, 424 - hh, fx, 424);
    fg.addColorStop(0, 'rgba(255,236,150,0)');
    fg.addColorStop(0.5, 'rgba(255,180,70,0.7)');
    fg.addColorStop(1, 'rgba(255,110,40,0.85)');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(fx - 22, 424);
    ctx.quadraticCurveTo(fx - 10, 424 - hh * 0.6, fx + Math.sin(t * 6 + i) * 7, 424 - hh);
    ctx.quadraticCurveTo(fx + 12, 424 - hh * 0.5, fx + 22, 424);
    ctx.closePath(); ctx.fill();
  }

  /* ---- 地面 ---- */
  ctx.fillStyle = '#221220';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = 'rgba(255,180,110,0.35)';
  ctx.fillRect(0, 424, W, 4);

  /* ---- 灵霄宝殿门楼（右，被悟空打到门外） ---- */
  ctx.save();
  const gx = 890;
  // 台基
  ctx.fillStyle = '#4A3A5E';
  ctx.fillRect(gx - 130, 404, 260, 20);
  ctx.fillStyle = '#C8A050';
  ctx.fillRect(gx - 130, 404, 260, 4);
  // 红柱 4
  for (const dx of [-110, -60, 60, 110]) {
    const cg = ctx.createLinearGradient(gx + dx - 9, 0, gx + dx + 9, 0);
    cg.addColorStop(0, '#7A2420'); cg.addColorStop(0.5, '#D8563E'); cg.addColorStop(1, '#7A2420');
    ctx.fillStyle = cg;
    ctx.fillRect(gx + dx - 9, 190, 18, 214);
    ctx.fillStyle = '#C8A050';
    ctx.fillRect(gx + dx - 12, 190, 24, 8);
    ctx.fillRect(gx + dx - 12, 388, 24, 8);
  }
  // 门扇（朱门金钉）
  ctx.fillStyle = '#6E1E1C';
  ctx.fillRect(gx - 46, 240, 92, 164);
  ctx.strokeStyle = '#C8A050'; ctx.lineWidth = 2;
  ctx.strokeRect(gx - 46, 240, 92, 164);
  for (let r = 0; r < 5; r++) for (let c2 = 0; c2 < 4; c2++) {
    ctx.fillStyle = '#E8C45A';
    ctx.beginPath(); ctx.arc(gx - 32 + c2 * 21, 254 + r * 30, 3.2, 0, TAU); ctx.fill();
  }
  // 横梁 + 翘角金顶
  ctx.fillStyle = '#8A2E2A';
  ctx.fillRect(gx - 130, 176, 260, 20);
  ctx.beginPath();
  ctx.moveTo(gx - 152, 176);
  ctx.quadraticCurveTo(gx - 120, 150, gx - 86, 146);
  ctx.lineTo(gx + 86, 146);
  ctx.quadraticCurveTo(gx + 120, 150, gx + 152, 176);
  ctx.closePath();
  const roofG = ctx.createLinearGradient(0, 146, 0, 176);
  roofG.addColorStop(0, '#F2D480'); roofG.addColorStop(1, '#B8872A');
  ctx.fillStyle = roofG; ctx.fill();
  ctx.strokeStyle = 'rgba(74,46,14,0.8)'; ctx.lineWidth = 1.8; ctx.stroke();
  // 檐下斗拱
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(gx - 96 + i * 30, 168, 14, 8);
  }
  // 匾「灵霄宝殿」
  oRR(ctx, gx - 74, 196, 148, 36, 6, '#1C1630', '#E8C45A', 2.4);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `800 21px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '灵霄宝殿' : 'JADE PALACE', gx, 215);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 三十六员雷将（云上围困，闪电被挡） ---- */
  const LEI = [[452, 268], [540, 232], [636, 222], [732, 234], [816, 268]];
  for (let i = 0; i < LEI.length; i++) {
    drawLeiGeneral(ctx, LEI[i][0], LEI[i][1], 2.15, t, i * 1.7);
    if (i % 2 === 0) bolt(ctx, LEI[i][0] - 26, LEI[i][1] + 2, 404, 306, i + 1, t, 0.6 + Math.sin(t * 9 + i) * 0.25);
  }
  namePlate(ctx, 636, 190, '三十六员雷将', '36 THUNDER GENERALS', 14);

  /* ---- 王灵官（挡在门前，金鞭横举） ---- */
  drawLingguan(ctx, 716, 424, 2.5, t, -1);
  namePlate(ctx, 716, 252, '王灵官', 'WANG LINGGUAN', 15);
  namePlate(ctx, 604, 246, '金鞭', 'GOLDEN WHIP', 13);

  /* ---- 悟空（左中，擎棒杀到门前；金圈挡雷） ---- */
  const wx = 348, GY = 424;
  // 金星护体弧（把闪电挡在外面）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = `rgba(255,232,150,${0.5 + Math.sin(t * 5) * 0.18})`;
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(wx + 10, GY - 84, 118, -1.15, 1.15); ctx.stroke();
  ctx.strokeStyle = `rgba(255,246,210,${0.32 + Math.sin(t * 5 + 1) * 0.12})`;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(wx + 10, GY - 84, 128, -1.0, 1.0); ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.translate(wx, GY + 2);
  ctx.scale(3.1, 3.1);
  ctx.translate(0, Math.sin(t * 2.2) * 1.3);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: (t * 1.4) % 1, forceAng: -0.5, form: { armor: true, staff: true, cloud: false } }), t);
  ctx.restore();
  namePlate(ctx, wx, 214, '齐天大圣', 'GREAT SAGE', 16);

  /* ---- 被打飞的天将（悟空与王灵官之间） ---- */
  for (const [fx2, fy2, rot] of [[512, 330, -0.9], [566, 372, 0.7]]) {
    ctx.save();
    ctx.translate(fx2, fy2);
    ctx.rotate(rot + Math.sin(t * 3) * 0.08);
    ctx.scale(1.4, 1.4);
    ctx.fillStyle = '#3A4682';
    ctx.beginPath(); ctx.moveTo(-9, -12); ctx.quadraticCurveTo(-11, -32, -6, -38); ctx.lineTo(6, -38);
    ctx.quadraticCurveTo(11, -32, 9, -12); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(14,16,32,0.9)'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = '#E4C49A';
    ctx.beginPath(); ctx.arc(0, -46, 7.2, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#8E9AD8';
    ctx.beginPath(); ctx.arc(0, -50, 7.6, Math.PI, TAU); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  /* ---- 玉皇大帝（左上云端）+ 太白金星（奉命西去请如来） ---- */
  ctx.save();   // 玉帝宝座云
  ctx.fillStyle = 'rgba(255,250,240,0.94)';
  ctx.beginPath();
  ctx.arc(70, 356, 24, 0, TAU); ctx.arc(112, 348, 32, 0, TAU); ctx.arc(156, 356, 24, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(114, 342);
  ctx.scale(1.65, 1.65);
  // 身（明黄龙袍）
  ctx.fillStyle = '#E8C24A';
  ctx.beginPath(); ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-17, -34, -8, -46); ctx.lineTo(8, -46);
  ctx.quadraticCurveTo(17, -34, 15, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.strokeStyle = '#8A2E2A'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-9, -22); ctx.lineTo(9, -22); ctx.stroke();
  // 头
  ctx.fillStyle = '#F0D0A8';
  ctx.beginPath(); ctx.arc(0, -54, 9, 0, TAU); ctx.fill(); ctx.stroke();
  // 冕旒（平板 + 垂珠）
  ctx.fillStyle = '#2A2036';
  ctx.fillRect(-15, -70, 30, 5);
  ctx.strokeStyle = '#2A2036'; ctx.lineWidth = 1.2;
  for (let i = 0; i < 6; i++) {
    const bx = -13 + i * 5.2;
    ctx.beginPath(); ctx.moveTo(bx, -65); ctx.lineTo(bx, -58 + Math.sin(t * 3 + i) * 1); ctx.stroke();
    ctx.fillStyle = '#F2E2A0';
    ctx.beginPath(); ctx.arc(bx, -57, 1.3, 0, TAU); ctx.fill();
  }
  // 白须
  ctx.fillStyle = '#F2F0EA';
  ctx.beginPath(); ctx.moveTo(-6, -47); ctx.quadraticCurveTo(0, -34, 6, -47); ctx.closePath(); ctx.fill();
  ctx.restore();
  namePlate(ctx, 112, 260, '玉皇大帝', 'JADE EMPEROR', 14);

  // 太白金星（向右？——奉命往西天，走向左上）
  ctx.save();
  ctx.fillStyle = 'rgba(255,250,240,0.9)';
  ctx.beginPath();
  ctx.arc(196, 322, 14, 0, TAU); ctx.arc(220, 316, 18, 0, TAU); ctx.arc(244, 322, 14, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(220, 314 + Math.sin(t * 1.6) * 2);
  ctx.scale(1.45, 1.45);
  ctx.scale(-1, 1);
  drawTaibaiArt(ctx, 0, 0, t, 0.4);
  ctx.restore();
  namePlate(ctx, 224, 236, '太白金星', 'VENUS STAR', 13);
  // 「西天 · 灵山」方向标
  ctx.save();
  ctx.translate(82, 204);
  oRR(ctx, -56, -15, 112, 30, 5, 'rgba(20,18,40,0.8)', '#8ED8E8', 1.6);
  ctx.fillStyle = '#CFF3FA';
  ctx.font = `700 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '← 西天 · 灵山' : '← WEST: LINGSHAN', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 火星乱舞 ---- */
  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.6 + i * 0.0625) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, 40 + ((i * 151) % (W - 80)) + Math.sin(t * 2 + i) * 14, 40 + ph * 330, 2.2 + (i % 3), i % 2 ? '#FFD890' : '#FFF3C8');
    ctx.restore();
  }
}

/* ---------------- 结局幕：玉帝宣如来 ---------------- */
/* 气泡（自动换行，两行以内） */
function bubble2(ctx, x, y, lines, tailX) {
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
  // 尾巴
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

/* 菩萨（小，坐云，头光） */
function drawBodhisattva(ctx, x, y, sc, t, seed) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.4 + seed) * 2);
  ctx.scale(sc, sc);
  // 云
  ctx.fillStyle = 'rgba(255,250,242,0.92)';
  ctx.beginPath();
  ctx.arc(-26, 6, 14, 0, TAU); ctx.arc(0, 0, 20, 0, TAU); ctx.arc(28, 6, 14, 0, TAU); ctx.fill();
  // 头光
  ctx.fillStyle = 'rgba(255,232,150,0.55)';
  ctx.beginPath(); ctx.arc(0, -62, 24, 0, TAU); ctx.fill();
  // 身（袈裟）
  ctx.fillStyle = '#D8643A';
  ctx.beginPath(); ctx.moveTo(-16, -4); ctx.quadraticCurveTo(-18, -38, -9, -50); ctx.lineTo(9, -50);
  ctx.quadraticCurveTo(18, -38, 16, -4); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(40,20,12,0.85)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#F0C24A';
  ctx.beginPath(); ctx.moveTo(-16, -6); ctx.lineTo(16, -6); ctx.lineTo(10, -34); ctx.lineTo(-10, -34); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(110,70,14,0.8)'; ctx.stroke();
  // 头（肉髻）
  ctx.fillStyle = '#F4D8B4';
  ctx.beginPath(); ctx.arc(0, -58, 9, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(60,36,20,0.85)'; ctx.stroke();
  ctx.fillStyle = '#2A3E6A';
  ctx.beginPath(); ctx.arc(0, -64, 7, Math.PI, TAU); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -70, 3.4, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(60,36,20,0.6)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(-3.2, -57, 2, 0.2, 2.6); ctx.moveTo(5, -57); ctx.arc(3.2, -57, 2, 0.5, 2.9); ctx.stroke();
  ctx.restore();
}

function sceneSummonBuddha(ctx, t, prog) {
  /* ---- 天幕 ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#241E4A');
  g.addColorStop(0.42, '#3E3268');
  g.addColorStop(0.75, '#7A4A5E');
  g.addColorStop(1, '#221428');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 46; i++) {
    ctx.globalAlpha = 0.3 + 0.5 * Math.abs(Math.sin(t * 0.7 + i));
    ctx.fillStyle = '#FFF3D0';
    ctx.fillRect((i * 181) % W, 72 + (i * 71) % 240, 2, 2);
  }
  ctx.globalAlpha = 1;
  // 云带
  for (const [cy2, cxx, cw] of [[300, 200, 260], [262, 520, 200], [330, 820, 240]]) {
    ctx.fillStyle = 'rgba(210,196,226,0.16)';
    ctx.beginPath(); ctx.ellipse(cxx, cy2, cw, 14, 0, 0, TAU); ctx.fill();
  }

  /* ---- 地面 ---- */
  ctx.fillStyle = '#1E1428';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = 'rgba(200,160,80,0.5)';
  ctx.fillRect(0, 424, W, 4);

  /* ---- 左：灵山雷音寺（远景山 + 寺塔） ---- */
  ctx.save();
  ctx.fillStyle = '#2E2848';
  ctx.beginPath();
  ctx.moveTo(0, 424); ctx.lineTo(0, 300); ctx.quadraticCurveTo(70, 250, 130, 300);
  ctx.lineTo(180, 268); ctx.quadraticCurveTo(220, 240, 262, 300);
  ctx.lineTo(300, 340); ctx.lineTo(320, 424); ctx.closePath(); ctx.fill();
  // 寺（塔两层）
  ctx.fillStyle = '#4A3A4E';
  ctx.fillRect(196, 286, 44, 26);
  ctx.fillStyle = '#6A2A2A';
  ctx.fillRect(204, 300, 28, 14);
  ctx.beginPath(); ctx.moveTo(186, 286); ctx.quadraticCurveTo(218, 268, 250, 286); ctx.closePath();
  ctx.fillStyle = '#C8A050'; ctx.fill();
  oRR(ctx, 218 - 34, 310, 68, 22, 4, 'rgba(20,18,40,0.86)', '#E8C45A', 1.4);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 12px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '雷音寺' : 'TEMPLE', 218, 321);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 菩萨 2 位（法堂稳坐） ---- */
  drawBodhisattva(ctx, 84, 424, 1.5, t, 0.4);
  drawBodhisattva(ctx, 150, 430, 1.4, t, 1.9);
  namePlate(ctx, 116, 366, '众菩萨', 'BODHISATTVAS', 13);

  /* ---- 如来（左主位，乘云飞向灵霄；佛光） ---- */
  const hg = ctx.createRadialGradient(280, 300, 20, 280, 300, 180);
  hg.addColorStop(0, `rgba(255,240,180,${0.42 + Math.sin(t * 2) * 0.08})`);
  hg.addColorStop(1, 'rgba(255,220,130,0)');
  ctx.fillStyle = hg;
  ctx.fillRect(90, 120, 380, 380);
  ctx.save();
  ctx.translate(286, 428 + Math.sin(t * 1.2) * 3);
  ctx.scale(2.35, 2.35);
  drawRulaiArt(ctx, 0, 0, t, 0.2);
  ctx.restore();
  namePlate(ctx, 286, 262, '如来佛祖', 'THE TATHAGATA', 15);
  bubble2(ctx, 226, 196, getLang() === 'zh'
    ? ['汝等稳坐法堂，', '待我炼魔救驾去来。']
    : ['Sit steady in the hall —', 'I go to subdue the demon.'], 250);

  /* ---- 中：云路（从雷音寺到灵霄殿） ---- */
  ctx.save();
  ctx.strokeStyle = 'rgba(255,246,214,0.78)';
  ctx.lineWidth = 4.5; ctx.setLineDash([12, 12]); ctx.lineDashOffset = -t * 26;
  ctx.beginPath();
  ctx.moveTo(360, 404);
  ctx.quadraticCurveTo(470, 344, 552, 404);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  // 赌赛牌
  ctx.save();
  ctx.translate(462, 352);
  oRR(ctx, -56, -16, 112, 32, 6, 'rgba(20,18,40,0.86)', '#8ED8E8', 1.8);
  ctx.fillStyle = '#CFF3FA';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '打个赌赛' : 'A WAGER', 0, 0);
  ctx.restore();
  // 云路标签
  ctx.save();
  ctx.translate(462, 398);
  oRR(ctx, -104, -14, 208, 26, 5, 'rgba(20,18,40,0.72)', 'rgba(255,246,214,0.5)', 1.2);
  ctx.fillStyle = '#FFF6E0';
  ctx.font = `700 12.5px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '离雷音寺 · 赴灵霄殿' : 'from Lingshan to the Jade Palace', 0, -1);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 右：灵霄宝殿门外（柱 + 匾） ---- */
  for (const px of [604, 1000]) {
    const cg = ctx.createLinearGradient(px - 9, 0, px + 9, 0);
    cg.addColorStop(0, '#7A2420'); cg.addColorStop(0.5, '#D8563E'); cg.addColorStop(1, '#7A2420');
    ctx.fillStyle = cg;
    ctx.fillRect(px - 9, 196, 18, 228);
    ctx.fillStyle = '#C8A050';
    ctx.fillRect(px - 12, 196, 24, 8);
    ctx.fillRect(px - 12, 392, 24, 8);
  }
  ctx.fillStyle = '#8A2E2A';
  ctx.fillRect(604, 196, 396, 16);
  oRR(ctx, 726, 199, 152, 30, 6, '#1C1630', '#E8C45A', 2.2);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `800 18px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '灵霄殿外' : 'OUTSIDE THE PALACE', 802, 214);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 玉帝 + 太白（右下，观战） ---- */
  ctx.save();
  ctx.fillStyle = 'rgba(255,250,240,0.9)';
  ctx.beginPath();
  ctx.arc(742, 416, 22, 0, TAU); ctx.arc(780, 408, 30, 0, TAU); ctx.arc(820, 416, 22, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(780, 404);
  ctx.scale(1.5, 1.5);
  ctx.fillStyle = '#E8C24A';
  ctx.beginPath(); ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-17, -34, -8, -46); ctx.lineTo(8, -46);
  ctx.quadraticCurveTo(17, -34, 15, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#F0D0A8';
  ctx.beginPath(); ctx.arc(0, -54, 9, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2A2036';
  ctx.fillRect(-15, -70, 30, 5);
  ctx.strokeStyle = '#2A2036'; ctx.lineWidth = 1.2;
  for (let i = 0; i < 6; i++) {
    const bx = -13 + i * 5.2;
    ctx.beginPath(); ctx.moveTo(bx, -65); ctx.lineTo(bx, -58 + Math.sin(t * 3 + i) * 0.8); ctx.stroke();
  }
  // 眼（细眯）+ 鼻
  ctx.strokeStyle = '#3A2A1A'; ctx.lineWidth = 1.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-5.2, -56); ctx.lineTo(-2, -55.4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(5.2, -56); ctx.lineTo(2, -55.4); ctx.stroke();
  ctx.fillStyle = '#F2F0EA';
  ctx.beginPath(); ctx.moveTo(-6, -47); ctx.quadraticCurveTo(0, -34, 6, -47); ctx.closePath(); ctx.fill();
  ctx.restore();
  namePlate(ctx, 780, 318, '玉皇大帝', 'JADE EMPEROR', 13);
  // 太白（举宣佛旨）
  ctx.save();
  ctx.fillStyle = 'rgba(255,250,240,0.86)';
  ctx.beginPath();
  ctx.arc(886, 420, 16, 0, TAU); ctx.arc(912, 412, 20, 0, TAU); ctx.arc(938, 420, 16, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(912, 410 + Math.sin(t * 1.5) * 2);
  ctx.scale(1.5, 1.5);
  drawTaibaiArt(ctx, 0, 0, t, 0.4);
  ctx.restore();
  namePlate(ctx, 912, 318, '太白金星', 'VENUS STAR', 13);
  // 宣佛旨（卷轴，举在太白手边）
  ctx.save();
  ctx.translate(950, 356);
  ctx.rotate(0.14 + Math.sin(t * 1.6) * 0.03);
  oRR(ctx, -30, -15, 60, 30, 4, '#FBF3DA', '#8A6A3A', 2);
  oRR(ctx, -38, -17, 9, 34, 3, '#C8A050', INK, 1.2);
  oRR(ctx, 29, -17, 9, 34, 3, '#C8A050', INK, 1.2);
  ctx.fillStyle = '#3A2A1A';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('宣 佛', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 悟空（右前，面对如来，斜棒） ---- */
  ctx.save();
  ctx.translate(600, 420);
  ctx.scale(2.3, 2.3);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, form: { armor: true, staff: true, cloud: false } }), t);
  ctx.restore();
  namePlate(ctx, 560, 314, '齐天大圣', 'GREAT SAGE', 13);
  bubble2(ctx, 500, 232, getLang() === 'zh'
    ? ['强者为尊该让我，', '英雄只此敢争先！']
    : ['The strongest is master —', 'that seat should be mine!'], 556);
  // 如来回应气泡（中右）
  bubble2(ctx, 768, 254, getLang() === 'zh'
    ? ['你除了长生变化之法，', '再有何能，敢占天宫胜境？']
    : ['What power beside long life', 'dares to claim Heaven\'s seat?'], 700);

  /* ---- 天花乱坠（金屑） ---- */
  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.34 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8;
    sparkle(ctx, 40 + ((i * 149) % (W - 80)) + Math.sin(t + i) * 14, 60 + ph * 300, 2.2 + (i % 3), i % 2 ? '#FFEFB0' : '#FFF7DC');
    ctx.restore();
  }
}

export const art = {
  ...HV,
  name: 'lingxiao',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...HV.scenes,
    rampage: sceneRampage,
    summonBuddha: sceneSummonBuddha,
  },
};
