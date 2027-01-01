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
function sceneRampage(ctx, t, prog) {
  // 天宫火海（下方炉火 + 上方天光）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E2246');
  g.addColorStop(0.42, '#5A3A5E');
  g.addColorStop(0.72, '#E07A3A');
  g.addColorStop(1, '#3A1A14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 下方火海（丹炉余火）
  for (let i = 0; i < 14; i++) {
    const fx = 30 + i * 76;
    const hh = 40 + Math.sin(t * 5 + i * 1.7) * 18;
    const fg = ctx.createLinearGradient(fx, 470 - hh, fx, 470);
    fg.addColorStop(0, 'rgba(255,230,140,0)');
    fg.addColorStop(0.5, 'rgba(255,180,70,0.75)');
    fg.addColorStop(1, 'rgba(255,120,40,0.9)');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(fx - 26, 470);
    ctx.quadraticCurveTo(fx - 12, 470 - hh * 0.6, fx + Math.sin(t * 6 + i) * 8, 470 - hh);
    ctx.quadraticCurveTo(fx + 14, 470 - hh * 0.5, fx + 26, 470);
    ctx.closePath(); ctx.fill();
  }

  // 冲天的金光柱（悟空出世般的势）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const bg = ctx.createLinearGradient(0, 0, 0, 470);
  bg.addColorStop(0, 'rgba(255,236,170,0)');
  bg.addColorStop(0.5, `rgba(255,230,150,${0.42 + Math.sin(t * 3) * 0.1})`);
  bg.addColorStop(1, 'rgba(255,210,120,0.55)');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(420, 470);
  ctx.lineTo(470, 0);
  ctx.lineTo(560, 0);
  ctx.lineTo(610, 470);
  ctx.closePath(); ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(0, -74);

  // 两侧云上：王灵官 + 雷将剪影（金鞭，被震退）
  const cloud = (cx, cy, w) => {
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.beginPath();
    ctx.arc(cx - w * 0.5, cy + 6, w * 0.28, 0, TAU);
    ctx.arc(cx, cy, w * 0.34, 0, TAU);
    ctx.arc(cx + w * 0.5, cy + 6, w * 0.28, 0, TAU);
    ctx.fill();
  };
  for (let i = 0; i < 5; i++) {
    const bx = 660 + i * 76, by = 210 + (i % 2) * 22;
    cloud(bx, by + 8, 86);
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(-0.25 - i * 0.06);   // 被震得向后仰
    ctx.scale(1.25, 1.25);
    ctx.fillStyle = 'rgba(30,36,70,0.92)';
    ctx.beginPath(); ctx.ellipse(0, -20, 11, 15, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -42, 8.6, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(30,36,70,0.92)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(12, -16); ctx.lineTo(22, -66); ctx.stroke();
    ctx.fillStyle = 'rgba(200,220,255,0.9)';
    ctx.beginPath(); ctx.arc(22, -68, 6, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // 王灵官（金鞭，金甲）
  cloud(700, 360, 150);
  ctx.save();
  ctx.translate(700, 356);
  ctx.scale(1.95, 1.95);
  ctx.rotate(0.12);
  // 甲身
  const rg = ctx.createLinearGradient(-20, -70, 20, 0);
  rg.addColorStop(0, '#E8C45A'); rg.addColorStop(1, '#8A6A2A');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-20, 0); ctx.quadraticCurveTo(-23, -46, -11, -66);
  ctx.lineTo(11, -66); ctx.quadraticCurveTo(23, -46, 20, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  oCircle(ctx, 0, -44, 8, '#F2D480', INK, 1.2);
  for (const sd of [-1, 1]) oCircle(ctx, sd * 19, -62, 7, '#C8362E', INK, 1.2);
  // 头（赤面怒目，金盔）
  sph(ctx, 0, -80, 11.4, 11, '#D8563E', '#B23E2E', '#7A2418', INK, 1.5);
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.moveTo(-12, -84); ctx.quadraticCurveTo(0, -102, 12, -84);
  ctx.lineTo(10, -80); ctx.lineTo(-10, -80); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#FFF2D8';
  ctx.beginPath(); ctx.arc(-4.4, -80, 2.2, 0, TAU); ctx.arc(4.4, -80, 2.2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1A1A22';
  ctx.beginPath(); ctx.arc(-4, -80, 1.1, 0, TAU); ctx.arc(4, -80, 1.1, 0, TAU); ctx.fill();
  // 金鞭（节鞭）
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(20, -30); ctx.lineTo(30, -96); ctx.stroke();
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = '#FFF2B8';
    ctx.beginPath(); ctx.arc(23 + i * 2.4, -46 - i * 15, 4.6, 0, TAU); ctx.fill();
  }
  ctx.restore();

  // 悟空（中，立于金光柱中，掣棒仰身）
  ctx.save();
  ctx.translate(510, 436);
  ctx.scale(3.2, 3.2);
  ctx.translate(0, Math.sin(t * 2.2) * 1.4);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, form: { armor: true, staff: true, cloud: true } }), t);
  ctx.restore();

  ctx.restore();   // 上移结束

  // 火星
  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.6 + i * 0.0625) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.9;
    sparkle(ctx, 40 + ((i * 151) % (W - 80)) + Math.sin(t * 2 + i) * 14, 20 + ph * 360, 2.4 + (i % 3), i % 2 ? '#FFD890' : '#FFF3C8');
    ctx.restore();
  }
}

/* ---------------- 结局幕：玉帝宣如来 ---------------- */
function sceneSummonBuddha(ctx, t, prog) {
  // 灵霄殿（金碧辉煌）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A2450');
  g.addColorStop(0.4, '#4A3A6A');
  g.addColorStop(0.75, '#8A5A4A');
  g.addColorStop(1, '#2A1A1E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 匾额（画在上移之前，始终在顶部可见）
  oRR(ctx, W / 2 - 130, 22, 260, 52, 6, '#1E1C3A', '#E8C45A', 3);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 28px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('灵 霄 宝 殿', W / 2, 50);

  ctx.save();
  ctx.translate(0, -82);

  // 灵霄殿柱 + 屋顶
  for (const px of [60, 964]) {
    const cg = ctx.createLinearGradient(px - 26, 0, px + 26, 0);
    cg.addColorStop(0, '#8A2E28'); cg.addColorStop(0.5, '#D8563E'); cg.addColorStop(1, '#8A2E28');
    ctx.fillStyle = cg;
    ctx.fillRect(px - 26, 60, 52, 420);
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 4;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.arc(px, 110 + i * 92, 16, 0, Math.PI * 1.3); ctx.stroke();
    }
  }
  // 地面（金砖）
  ctx.fillStyle = '#3A2A44';
  ctx.fillRect(0, 420, W, H - 420);
  ctx.fillStyle = '#C8A050';
  ctx.fillRect(0, 420, W, 6);

  // 云（玉帝的御座云台 + 如来脚下祥云）
  const cloud = (cx, cy, w) => {
    ctx.fillStyle = 'rgba(255,252,244,0.95)';
    ctx.beginPath();
    ctx.arc(cx - w * 0.5, cy + 8, w * 0.26, 0, TAU);
    ctx.arc(cx, cy, w * 0.32, 0, TAU);
    ctx.arc(cx + w * 0.5, cy + 8, w * 0.26, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(160,140,180,0.5)'; ctx.lineWidth = 1.6; ctx.stroke();
  };

  // 太白金星（中右，宣旨）
  cloud(840, 430, 140);
  ctx.save();
  ctx.translate(840, 426 + Math.sin(t * 1.3) * 3); ctx.scale(2.1, 2.1);
  drawTaibaiArt(ctx, 0, 0, t, 0.4);
  ctx.restore();
  // 圣旨（卷轴）
  ctx.save();
  ctx.translate(742, 320);
  ctx.rotate(-0.1);
  oRR(ctx, -34, -16, 68, 32, 4, '#FBF3DA', '#8A6A3A', 2);
  oRR(ctx, -42, -18, 10, 36, 3, '#C8A050', INK, 1.2);
  oRR(ctx, 32, -18, 10, 36, 3, '#C8A050', INK, 1.2);
  ctx.fillStyle = '#3A2A1A';
  ctx.font = `700 17px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('宣 佛', 0, 0);
  ctx.restore();

  // 如来（左，乘云而来，佛光普照）
  cloud(300, 440, 210);
  // 普照金圈
  const hg = ctx.createRadialGradient(300, 300, 20, 300, 300, 230);
  hg.addColorStop(0, `rgba(255,240,180,${0.5 + Math.sin(t * 2) * 0.1})`);
  hg.addColorStop(1, 'rgba(255,220,130,0)');
  ctx.fillStyle = hg;
  ctx.fillRect(60, 60, 480, 480);
  ctx.save();
  ctx.translate(300, 436 + Math.sin(t * 1.2) * 4); ctx.scale(2.45, 2.45);
  drawRulaiArt(ctx, 0, 0, t, 0.2);
  ctx.restore();

  // 灵霄殿门外被拦的那道光（悟空一路打来的余威）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const rg = ctx.createLinearGradient(0, 470, 0, 240);
  rg.addColorStop(0, `rgba(255,220,140,${0.3 + Math.sin(t * 4) * 0.1})`);
  rg.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(600, 476); ctx.lineTo(640, 240); ctx.lineTo(690, 240); ctx.lineTo(720, 476);
  ctx.closePath(); ctx.fill();
  ctx.restore();

  ctx.restore();   // 上移结束

  // 天花乱坠（金屑）
  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.34 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, 40 + ((i * 149) % (W - 80)) + Math.sin(t + i) * 14, 16 + ph * 340, 2.2 + (i % 3), i % 2 ? '#FFEFB0' : '#FFF7DC');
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
