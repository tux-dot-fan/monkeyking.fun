// ============================================================
//  levels/l29/art.js —— 29-1 · 宝象国（theme: baoxiang，基于 town 派生）
//  宝象国金殿：金阶 + 白象雕 + 匾「宝象国」（goalKind: palace）
//  两幕：国王见家书 / 八戒沙僧夸口领命
// ============================================================
import { art as TOWN } from '../l4/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 背景：金殿前的御街 ---------------- */
function drawBaoxiangBg(ctx, t, camX) {
  TOWN.drawBackground(ctx, t, camX);
  // 金红宫廷调
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(255,214,140,0.34)');
  g.addColorStop(0.48, 'rgba(230,170,96,0.2)');
  g.addColorStop(1, 'rgba(90,44,20,0.34)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 远处宫墙 + 琉璃瓦（视差 0.45）
  const ox = ((-camX * 0.45) % 1200 + 1200) % 1200 - 220;
  ctx.save();
  ctx.translate(ox, 0);
  ctx.fillStyle = '#B8342C';
  ctx.fillRect(0, 330, 700, 150);
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.strokeRect(0, 330, 700, 150);
  ctx.fillStyle = '#E8B93A';
  ctx.fillRect(-16, 306, 732, 26);
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 2;
  ctx.strokeRect(-16, 306, 732, 26);
  // 瓦钉
  for (let i = 0; i < 30; i++) {
    ctx.beginPath(); ctx.arc(6 + i * 24, 318, 5, 0, TAU); ctx.fillStyle = '#C89A20'; ctx.fill();
  }
  // 宫墙上的白象浮雕（宝象国标志）
  for (const ex of [200, 520]) {
    ctx.save();
    ctx.translate(ex, 400);
    ctx.fillStyle = 'rgba(250,246,236,0.92)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 44, 30, 0, 0, TAU); ctx.fill();          // 身
    ctx.beginPath(); ctx.arc(40, -12, 22, 0, TAU); ctx.fill();  // 头
    ctx.beginPath(); ctx.ellipse(-40, -22, 26, 12, -0.5, 0, TAU); ctx.fill(); // 耳
    // 象鼻
    ctx.beginPath();
    ctx.moveTo(58, -4); ctx.quadraticCurveTo(80, 14, 66, 38);
    ctx.quadraticCurveTo(58, 22, 50, 12);
    ctx.closePath(); ctx.fill();
    // 象牙
    ctx.strokeStyle = '#F6F2E0'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(48, 8); ctx.quadraticCurveTo(60, 22, 52, 34); ctx.stroke();
    // 腿
    ctx.fillStyle = 'rgba(250,246,236,0.92)';
    for (const lx of [-26, -6, 14, 30]) ctx.fillRect(lx, 22, 12, 26);
    // 眼
    ctx.fillStyle = '#2A2620';
    ctx.beginPath(); ctx.arc(44, -16, 3, 0, TAU); ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // 御街旗幡（金红）
  for (let i = 0; i < 6; i++) {
    const fx = ((i * 197 - camX * 0.75) % (W + 160) + W + 160) % (W + 160) - 80;
    const sway = Math.sin(t * 1.3 + i) * 9;
    ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(fx, 250); ctx.lineTo(fx, 470); ctx.stroke();
    ctx.fillStyle = i % 2 ? '#C8362E' : '#E8B93A';
    ctx.beginPath();
    ctx.moveTo(fx - 3, 258);
    ctx.quadraticCurveTo(fx + 34 + sway, 296, fx + 16 + sway, 350);
    ctx.quadraticCurveTo(fx + 4 + sway, 320, fx - 3, 312);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 2; ctx.stroke();
  }
  // 香烟（宫前香炉）
  for (let i = 0; i < 4; i++) {
    const px = ((i * 261 - camX * 0.5) % (W + 160) + W + 160) % (W + 160) - 80;
    ctx.strokeStyle = `rgba(240,236,224,${0.14 + Math.sin(t * 1.2 + i) * 0.05})`;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(px, 440);
    ctx.bezierCurveTo(px + Math.sin(t * 0.9 + i) * 24, 360, px - Math.sin(t * 0.9 + i) * 24, 280, px + Math.sin(t + i) * 16, 200);
    ctx.stroke();
  }
}

/* ---------------- 终点：宝象国金殿（goalKind: palace） ---------------- */
function drawPalaceGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 金殿台基（三层）
  for (let i = 0; i < 3; i++) {
    const hw = 220 - i * 42;
    const yy = by - i * 34;
    ctx.fillStyle = i === 0 ? '#E8DFC8' : '#EFE7D4';
    ctx.fillRect(cx - hw, yy - 34, hw * 2, 34);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.strokeRect(cx - hw, yy - 34, hw * 2, 34);
    // 金阶沿
    ctx.fillStyle = '#E8B93A';
    ctx.fillRect(cx - hw, yy - 40, hw * 2, 8);
    ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.6;
    ctx.strokeRect(cx - hw, yy - 40, hw * 2, 8);
    // 栏柱
    for (let k = -2; k <= 2; k++) {
      const px = cx + k * (hw * 0.44);
      ctx.fillStyle = '#F6F0DC';
      ctx.fillRect(px - 5, yy - 70, 10, 32);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
      ctx.strokeRect(px - 5, yy - 70, 10, 32);
      ctx.fillStyle = '#E8B93A';
      ctx.beginPath(); ctx.arc(px, yy - 72, 6, 0, TAU); ctx.fill();
    }
  }
  const topY = by - 3 * 34 - 40;

  // 殿柱 + 重檐
  ctx.fillStyle = '#B8342C';
  for (const sd of [-1, 1]) {
    ctx.fillRect(cx + sd * 96 - 12, topY - 180, 24, 180);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.strokeRect(cx + sd * 96 - 12, topY - 180, 24, 180);
  }
  for (const [dy, ww] of [[0, 168], [-52, 132]]) {
    ctx.fillStyle = '#E8B93A';
    ctx.beginPath();
    ctx.moveTo(cx - ww, topY - 176 + dy);
    ctx.quadraticCurveTo(cx, topY - 236 + dy, cx + ww, topY - 176 + dy);
    ctx.lineTo(cx + ww - 18, topY - 160 + dy);
    ctx.lineTo(cx - ww + 18, topY - 160 + dy);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 2.2; ctx.stroke();
    // 瓦楞
    ctx.strokeStyle = 'rgba(140,96,16,0.5)'; ctx.lineWidth = 1.6;
    for (let i = -5; i <= 5; i++) {
      ctx.beginPath();
      ctx.moveTo(cx + i * 26, topY - 170 + dy);
      ctx.lineTo(cx + i * 22, topY - 206 + dy);
      ctx.stroke();
    }
  }
  // 匾「宝象国」
  oRR(ctx, cx - 84, topY - 160, 168, 44, 5, '#1A1410', '#E8C45A', 2.8);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('宝 象 国', cx, topY - 138);

  // 白象雕像（殿前两侧）
  for (const sd of [-1, 1]) {
    const px = cx + sd * 168, py = by - 24;
    ctx.save();
    ctx.translate(px, py);
    ctx.fillStyle = '#F6F2E6';
    ctx.beginPath(); ctx.ellipse(0, -34, 34, 24, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(sd * 30, -48, 18, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-sd * 26, -58, 20, 9, sd * 0.5, 0, TAU); ctx.fill();
    // 象鼻
    ctx.beginPath();
    ctx.moveTo(sd * 44, -42); ctx.quadraticCurveTo(sd * 62, -26, sd * 50, -6);
    ctx.quadraticCurveTo(sd * 42, -22, sd * 36, -30);
    ctx.closePath(); ctx.fill();
    // 牙
    ctx.strokeStyle = '#E4DCC4'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(sd * 36, -34); ctx.quadraticCurveTo(sd * 48, -22, sd * 40, -12); ctx.stroke();
    // 腿 + 座
    ctx.fillStyle = '#F6F2E6';
    for (const lx of [-20, -4, 14, 28]) ctx.fillRect(lx - 6, -18, 12, 20);
    ctx.fillStyle = '#C8A050';
    ctx.fillRect(-46, 0, 92, 10);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.strokeRect(-46, 0, 92, 10);
    ctx.fillStyle = '#2A2620';
    ctx.beginPath(); ctx.arc(sd * 34, -52, 2.6, 0, TAU); ctx.fill();
    ctx.restore();
  }

  // 金顶光 + 星屑
  const gl = ctx.createRadialGradient(cx, topY - 120, 20, cx, topY - 120, 320);
  gl.addColorStop(0, `rgba(255,238,170,${0.34 + Math.sin(t * 2) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 340, topY - 380, 680, 440);
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.4 + i * 0.05) % 1;
    sparkle(ctx, cx - 170 + (i * 61) % 340, by - 60 - ph * 320, 2.6 + (i % 3), i % 2 ? '#FFF2C0' : '#FFE2A0');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'palace') {
    TOWN.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  TOWN.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawPalaceGoal(ctx, e, t, cam);
  }
}

/* ---------------- 配角：百官 / 国王 ---------------- */
/* 名牌 / 气泡 */
function namePlate29(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(30,20,20,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble29(ctx, x, y, lines2, tailX, fs) {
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
  ctx.fillStyle = 'rgba(255,251,240,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(130,90,40,0.75)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,251,240,0.94)'; ctx.fill();
  ctx.fillStyle = '#2A1A10';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 金殿底景（红柱 + 金阶 + 匾「宝象国」） */
function hallBg29(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A2038');
  g.addColorStop(0.36, '#4A3C56');
  g.addColorStop(0.68, '#D8A874');
  g.addColorStop(1, '#1E1812');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 红柱 4 根
  for (const px of [96, 250, 1030, 1184]) {
    const cg = ctx.createLinearGradient(px - 20, 0, px + 20, 0);
    cg.addColorStop(0, '#7A1E18'); cg.addColorStop(0.4, '#C8362E'); cg.addColorStop(1, '#6A1812');
    ctx.fillStyle = cg;
    ctx.fillRect(px - 20, 150, 40, 300);
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px - 24, 150, 48, 12);
    ctx.fillRect(px - 24, 430, 48, 12);
  }
  // 金阶（三级）
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = ['#C89A4A', '#B0823A', '#96702E'][i];
    ctx.beginPath();
    ctx.moveTo(300 - i * 46, 386 + i * 14);
    ctx.lineTo(980 + i * 46, 386 + i * 14);
    ctx.lineTo(980 + i * 46, 400 + i * 14);
    ctx.lineTo(300 - i * 46, 400 + i * 14);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(60,40,10,0.5)'; ctx.lineWidth = 1.4; ctx.stroke();
  }
  // 地面
  ctx.fillStyle = '#3A2A1E';
  ctx.fillRect(0, 424, W, H - 424);
  // 匾「宝象国」（放在可见区）
  ctx.save();
  ctx.translate(640, 214);
  oRR(ctx, -108, -26, 216, 52, 6, '#1E3A2E', '#E8C45A', 3);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `800 26px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '宝 象 国' : 'BAOXIANG', 0, 2);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  // 香炉（烟雾）
  for (const cx of [420, 860]) {
    ctx.fillStyle = '#8A6A32';
    ctx.beginPath();
    ctx.moveTo(cx - 18, 424); ctx.lineTo(cx - 14, 400); ctx.lineTo(cx + 14, 400); ctx.lineTo(cx + 18, 424);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(cx - 16, 396, 32, 5);
    for (let i = 0; i < 3; i++) {
      const ph = (t * 0.4 + i * 0.33) % 1;
      ctx.strokeStyle = `rgba(232,232,220,${0.28 * (1 - ph)})`;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(cx - 4 + i * 4, 392 - ph * 40);
      ctx.quadraticCurveTo(cx - 16 + i * 8, 366 - ph * 60, cx + 2 + i * 4, 336 - ph * 80);
      ctx.stroke();
    }
  }
}

/* 百官：同模换色 + 姿态/表情变化（mood: 0 低眉 1 缩肩后退 2 摇头） */
export function drawOfficial(ctx, x, y, t, s = 2.0, col = '#4A5E8A', mood = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  if (mood === 1) { ctx.rotate(-0.06); ctx.translate(-2, 0); }
  // 影
  ctx.fillStyle = 'rgba(0,0,0,0.26)';
  ctx.beginPath(); ctx.ellipse(0, 1, 12, 3.4, 0, 0, TAU); ctx.fill();
  // 袍
  const rg = ctx.createLinearGradient(0, -42, 0, 0);
  rg.addColorStop(0, col); rg.addColorStop(1, 'rgba(20,20,26,0.9)');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-9, 0); ctx.quadraticCurveTo(-12, -30, -6, -40);
  ctx.lineTo(6, -40); ctx.quadraticCurveTo(12, -30, 9, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  // 补子（胸前方饰）+ 玉带
  ctx.fillStyle = 'rgba(232,196,90,0.9)';
  ctx.fillRect(-4.4, -32, 8.8, 8.8);
  ctx.strokeStyle = 'rgba(40,30,10,0.8)'; ctx.lineWidth = 0.8; ctx.strokeRect(-4.4, -32, 8.8, 8.8);
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-9, -22, 18, 3.4);
  // 袖手（拱手在袖里）
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.ellipse(0, -26, 9, 5.4, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  // 头
  sph(ctx, 0, -48, 8.4, 8.8, '#FFE9D2', '#F2C8A6', '#CC9E7E', INK, 1.3);
  // 乌纱帽 + 双翅
  ctx.fillStyle = '#22242E';
  ctx.beginPath();
  ctx.moveTo(-9, -52); ctx.quadraticCurveTo(0, -62, 9, -52);
  ctx.lineTo(8, -49); ctx.lineTo(-8, -49); ctx.closePath(); ctx.fill();
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.ellipse(sd * 13, -53 + (mood === 2 ? sd * 1.6 : 0), 6, 2.4, sd * 0.2, 0, TAU); ctx.fill();
  }
  // 眉/眼（依 mood）
  ctx.strokeStyle = '#2E2220'; ctx.lineWidth = 1.4; ctx.lineCap = 'round';
  if (mood === 1) {
    // 缩肩惊惶：眉高挑
    ctx.beginPath();
    ctx.moveTo(-5.6, -52.4); ctx.lineTo(-2.4, -50.6);
    ctx.moveTo(5.6, -52.4); ctx.lineTo(2.4, -50.6);
    ctx.stroke();
  } else if (mood === 2) {
    // 摇头：眉平 + 闭眼
    ctx.beginPath();
    ctx.moveTo(-5.6, -50.4); ctx.lineTo(-2.4, -50.4);
    ctx.moveTo(5.6, -50.4); ctx.lineTo(2.4, -50.4);
    ctx.stroke();
  } else {
    // 低眉
    ctx.beginPath();
    ctx.moveTo(-5.4, -50.2); ctx.quadraticCurveTo(-3.6, -52, -1.8, -50.2);
    ctx.moveTo(5.4, -50.2); ctx.quadraticCurveTo(3.6, -52, 1.8, -50.2);
    ctx.stroke();
  }
  ctx.fillStyle = '#2E2220';
  if (mood === 2) {
    ctx.beginPath();
    ctx.moveTo(-5.4, -47.4); ctx.lineTo(-2.6, -47.4);
    ctx.moveTo(5.4, -47.4); ctx.lineTo(2.6, -47.4);
    ctx.strokeStyle = '#2E2220'; ctx.lineWidth = 1.4; ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(-4, -47.4, 1.4, 0, TAU); ctx.arc(4, -47.4, 1.4, 0, TAU); ctx.fill();
  }
  // 嘴（愁）
  ctx.strokeStyle = '#7A3A2E'; ctx.lineWidth = 1.1;
  ctx.beginPath();
  if (mood === 1) { ctx.ellipse(0, -43.4, 2, 1.6, 0, 0, TAU); ctx.stroke(); }
  else { ctx.moveTo(-2.2, -43.2); ctx.quadraticCurveTo(0, -45, 2.2, -43.2); ctx.stroke(); }
  // 汗珠（惊惶）
  if (mood === 1) {
    ctx.fillStyle = 'rgba(190,232,255,0.9)';
    ctx.beginPath(); ctx.ellipse(8.4, -56, 1.6, 2.4, 0.3, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

/* 宝象国国王（老年：冕旒 + 白须 + 龙袍；wet=落泪 reading=展信） */
export function drawKing(ctx, x, y, t, s = 2.6, opts = {}) {
  const reading = opts.reading !== false;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.4) * 0.6);
  // 影
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath(); ctx.ellipse(0, 1, 22, 5, 0, 0, TAU); ctx.fill();
  // 龙袍（明黄 + 云纹 + 玉带）
  const rg = ctx.createLinearGradient(0, -58, 0, 0);
  rg.addColorStop(0, '#F2D25A'); rg.addColorStop(0.55, '#D8AE28'); rg.addColorStop(1, '#8C6A12');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-20, 0); ctx.quadraticCurveTo(-24, -40, -13, -56);
  ctx.lineTo(13, -56); ctx.quadraticCurveTo(24, -40, 20, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 龙纹（盘龙简笔）
  ctx.strokeStyle = 'rgba(120,80,10,0.55)'; ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-10, -34); ctx.quadraticCurveTo(0, -42, 10, -34);
  ctx.quadraticCurveTo(0, -26, -10, -34);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-8, -16); ctx.quadraticCurveTo(0, -22, 8, -16);
  ctx.quadraticCurveTo(0, -10, -8, -16);
  ctx.stroke();
  // 玉带
  ctx.fillStyle = '#3A6A48';
  ctx.fillRect(-20, -30, 40, 6);
  ctx.fillStyle = '#E8C45A';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.arc(i * 7, -27, 2, 0, TAU); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(30,40,20,0.8)'; ctx.lineWidth = 1.1; ctx.strokeRect(-20, -30, 40, 6);
  // 宽袖
  ctx.fillStyle = '#E8C445';
  ctx.beginPath();
  ctx.moveTo(-13, -54); ctx.quadraticCurveTo(-28, -46, -26, -26);
  ctx.quadraticCurveTo(-16, -30, -12, -42); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(70,50,10,0.85)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(13, -54); ctx.quadraticCurveTo(28, -46, 26, -26);
  ctx.quadraticCurveTo(16, -30, 12, -42); ctx.closePath(); ctx.fill();
  ctx.stroke();
  // 头
  sph(ctx, 0, -68, 12, 12.4, '#FFEFDE', '#F4CFB4', '#D0A184', INK, 1.6);
  // 白须（长，垂到胸前）+ 八字胡
  ctx.fillStyle = '#F6F6F2';
  ctx.beginPath();
  ctx.moveTo(-9, -62); ctx.quadraticCurveTo(-11, -44, 0, -38);
  ctx.quadraticCurveTo(11, -44, 9, -62);
  ctx.quadraticCurveTo(0, -58, -9, -62);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(150,150,140,0.75)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.strokeStyle = 'rgba(180,180,170,0.7)'; ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-4, -58); ctx.quadraticCurveTo(-3, -46, -1, -40);
  ctx.moveTo(4, -58); ctx.quadraticCurveTo(3, -46, 1, -40);
  ctx.stroke();
  // 眉（白，紧锁）+ 额纹 + 眼袋
  ctx.strokeStyle = '#F2F2EE'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-8.6, -72.6); ctx.quadraticCurveTo(-5, -75.6, -1.8, -73.4);
  ctx.moveTo(8.6, -72.6); ctx.quadraticCurveTo(5, -75.6, 1.8, -73.4);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(150,110,80,0.85)'; ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-6, -78.4); ctx.quadraticCurveTo(0, -80.4, 6, -78.4);
  ctx.moveTo(-5, -75.8); ctx.quadraticCurveTo(0, -77.6, 5, -75.8);
  ctx.moveTo(-7.4, -66.6); ctx.quadraticCurveTo(-5, -64.6, -2.4, -66.6);
  ctx.moveTo(7.4, -66.6); ctx.quadraticCurveTo(5, -64.6, 2.4, -66.6);
  ctx.stroke();
  // 眼（悲，含泪）
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.ellipse(-4.4, -69.4, 2.6, 2.2, 0, 0, TAU); ctx.ellipse(4.4, -69.4, 2.6, 2.2, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2A1E1A';
  ctx.beginPath(); ctx.arc(-4.4, -69.2, 1.6, 0, TAU); ctx.arc(4.4, -69.2, 1.6, 0, TAU); ctx.fill();
  // 老泪（两行，下落）
  if (opts.wet !== false) {
    for (let i = 0; i < 2; i++) {
      const ph = (t * 0.8 + i * 0.5) % 1;
      ctx.fillStyle = `rgba(190,232,255,${0.95 * (1 - ph * 0.5)})`;
      ctx.beginPath();
      ctx.ellipse(-4.4 + i * 8.8, -66 + ph * 16, 1.8, 3.4, 0, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = 'rgba(110,170,210,0.8)'; ctx.lineWidth = 0.8; ctx.stroke();
    }
  }
  // 鼻 + 嘴（张口悲声）
  ctx.strokeStyle = 'rgba(150,110,80,0.7)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-1, -64); ctx.quadraticCurveTo(0, -62.6, 1, -64); ctx.stroke();
  ctx.fillStyle = '#5A2A22';
  ctx.beginPath(); ctx.ellipse(0, -59.6, 2.6, 2, 0, 0, TAU); ctx.fill();
  // 冕旒（王冠：平板 + 垂珠）
  ctx.fillStyle = '#1E1A24';
  ctx.beginPath();
  ctx.moveTo(-16, -84); ctx.lineTo(16, -84); ctx.lineTo(14, -80); ctx.lineTo(-14, -80);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-16, -86, 32, 3.4);
  // 冠身
  ctx.fillStyle = '#2A2632';
  ctx.beginPath();
  ctx.moveTo(-9, -80); ctx.lineTo(9, -80); ctx.lineTo(7, -75); ctx.lineTo(-7, -75);
  ctx.closePath(); ctx.fill();
  // 垂珠（前后各 5 串）
  for (let i = 0; i < 5; i++) {
    const bx = -12 + i * 6;
    const sw = Math.sin(t * 2 + i) * 1.4;
    ctx.strokeStyle = 'rgba(232,196,90,0.9)'; ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(bx, -84); ctx.lineTo(bx + sw, -74); ctx.stroke();
    ctx.fillStyle = '#FFF0B0';
    ctx.beginPath(); ctx.arc(bx + sw, -73, 1.3, 0, TAU); ctx.fill();
  }
  // 手中家书（展开）
  if (reading) {
    ctx.save();
    ctx.translate(0, -44);
    ctx.rotate(-0.04 + Math.sin(t * 1.2) * 0.02);
    oRR(ctx, -15, -10, 30, 21, 2, '#FBF3DA', '#B8742E', 1.4);
    ctx.strokeStyle = 'rgba(40,26,20,0.55)'; ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-11, -6 + i * 4.4);
      ctx.lineTo(9 - (i === 3 ? 6 : 0), -6 + i * 4.4);
      ctx.stroke();
    }
    ctx.restore();
    // 双手捧信（覆在信两侧）
    ctx.fillStyle = '#FFEFDE';
    ctx.beginPath();
    ctx.arc(-15, -46, 4.6, 0, TAU); ctx.arc(15, -46, 4.6, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(110,80,50,0.8)'; ctx.lineWidth = 1.1; ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 序幕：宝象国呈书 ---------------- */
function sceneCourt(ctx, t, prog) {
  hallBg29(ctx, t);

  /* ---- 百官（两班，姿态各异） ---- */
  drawOfficial(ctx, 132, 424, t, 1.7, '#4A5E8A', 0);
  drawOfficial(ctx, 218, 424, t + 0.3, 1.7, '#6A3A5A', 1);
  drawOfficial(ctx, 1058, 424, t + 0.6, 1.7, '#3A6A4A', 2);
  drawOfficial(ctx, 1148, 424, t + 0.9, 1.7, '#8A5A2A', 1);
  namePlate29(ctx, 176, 300, '文武百官 · 无人敢领兵', 'NO MINISTER DARES GO', 11);
  // 百官惊惶符号（缩肩 + 汗）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.9 + i * 0.33) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.7;
    ctx.fillStyle = '#BFE8FF';
    ctx.beginPath();
    ctx.ellipse(212 + i * 18, 300 + ph * 26, 3, 5, 0.3, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  /* ---- 国王（御案后，展信落泪） ---- */
  ctx.save();
  // 御案
  ctx.translate(640, 424);
  ctx.fillStyle = '#6A3A22';
  ctx.beginPath();
  ctx.moveTo(-72, 0); ctx.lineTo(-66, -46); ctx.lineTo(66, -46); ctx.lineTo(72, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,12,6,0.9)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#8A5A32';
  ctx.fillRect(-72, -52, 144, 7);
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-50, -45, 100, 4);
  // 案上玉玺 + 茶杯
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(36, -62, 16, 12);
  ctx.fillStyle = '#C8362E';
  ctx.fillRect(40, -70, 8, 9);
  ctx.restore();
  drawKing(ctx, 640, 424, t, 1.62, { reading: true, wet: true });
  namePlate29(ctx, 640, 250, '宝象国国王 · 老泪纵横', 'THE KING IN TEARS', 12);
  bubble29(ctx, 700, 300, getLang() === 'zh'
    ? ['我儿被摄十三年，', '孤竟半点不知！']
    : ['My daughter — taken for', 'thirteen years, and I knew not!'], 664, 12);

  /* ---- 唐僧（阶下，合掌呈书） ---- */
  ctx.save();
  ctx.translate(392, 424);
  ctx.scale(1.77, 1.77);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate29(ctx, 392, 306, '唐僧 · 呈书', 'TANG MONK PRESENTS IT', 12);
  bubble29(ctx, 330, 232, getLang() === 'zh'
    ? ['陛下，此信乃是', '三公主亲笔，', '陛下请看！']
    : ['Your Majesty — this letter', 'is in your daughter\'s own hand.'], 396, 12);

  /* ---- 金屑 ---- */
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.36 + i * 0.055) % 1;
    sparkle(ctx, 40 + (i * 137) % (W - 80), 190 + ph * 220, 2.2 + (i % 3), i % 2 ? '#FFF2C0' : '#FFE0A0');
  }
}

/* ---------------- 结局幕：八戒沙僧夸口 ---------------- */
function sceneBrag(ctx, t, prog) {
  hallBg29(ctx, t);
  // 宴席案（御赐酒席）
  ctx.save();
  ctx.translate(300, 424);
  ctx.fillStyle = '#6A3A22';
  ctx.beginPath();
  ctx.moveTo(-84, 0); ctx.lineTo(-78, -34); ctx.lineTo(78, -34); ctx.lineTo(84, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,12,6,0.9)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#8A5A32';
  ctx.fillRect(-86, -40, 172, 7);
  // 酒壶 + 杯 3 + 果盘
  ctx.fillStyle = '#C8A254';
  ctx.beginPath();
  ctx.moveTo(-56, -40); ctx.quadraticCurveTo(-62, -62, -50, -66);
  ctx.lineTo(-36, -66); ctx.quadraticCurveTo(-24, -62, -30, -40);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(50,34,10,0.9)'; ctx.lineWidth = 1.4; ctx.stroke();
  for (const gx of [-8, 14, 36]) {
    ctx.fillStyle = '#E8B93A';
    ctx.beginPath();
    ctx.moveTo(gx - 6, -40); ctx.lineTo(gx - 4, -52); ctx.lineTo(gx + 4, -52); ctx.lineTo(gx + 6, -40);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#A8322A';
    ctx.beginPath(); ctx.ellipse(gx, -51, 4, 1.6, 0, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = '#C8362E';
  for (const fx of [58, 66, 62]) {
    ctx.beginPath(); ctx.arc(fx, -46 + (fx === 62 ? -5 : 0), 5, 0, TAU); ctx.fill();
  }
  ctx.restore();

  /* ---- 八戒（中，拍胸夸口）+ 沙僧（中右） ---- */
  ctx.save();
  ctx.translate(430, 424);
  ctx.scale(1.92, 1.92);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' }; pb.noSword = true; pb.blink = 0;
  drawHeroBody(ctx, pb, t);
  // 拍胸的手（在局部坐标里）
  ctx.save();
  ctx.translate(-4, -52);
  ctx.rotate(Math.sin(t * 6) * 0.12);
  ctx.fillStyle = '#EBCFB2';
  ctx.beginPath(); ctx.arc(0, 0, 5.6, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(70,50,30,0.8)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
  ctx.restore();
  namePlate29(ctx, 430, 300, '猪八戒 · 拍胸夸口', 'BAJIE BOASTS', 12);
  bubble29(ctx, 404, 214, getLang() === 'zh'
    ? ['降妖小事一桩！', '我二人足够拿那妖怪！']
    : ['Slaying a demon is nothing!', 'The two of us are quite enough!'], 430);

  ctx.save();
  ctx.translate(590, 424);
  ctx.scale(1.84, 1.84);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' }; ps.blink = 0;
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  namePlate29(ctx, 590, 306, '沙僧', 'SHA MONK', 13);

  /* ---- 国王（右，大喜举杯） ---- */
  drawKing(ctx, 800, 424, t + 0.4, 1.6, { reading: false, wet: false });
  namePlate29(ctx, 800, 250, '宝象国国王 · 大喜', 'THE KING, DELIGHTED', 12);
  // 赐酒金杯（国王举起）
  ctx.save();
  ctx.translate(866, 330);
  ctx.rotate(Math.sin(t * 2) * 0.08);
  ctx.fillStyle = '#E8B93A';
  ctx.beginPath();
  ctx.moveTo(-11, 0); ctx.lineTo(-7.4, -22); ctx.lineTo(7.4, -22); ctx.lineTo(11, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(50,34,10,0.9)'; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.fillStyle = '#A8322A';
  ctx.beginPath(); ctx.ellipse(0, -20, 7.4, 2.8, 0, 0, TAU); ctx.fill();
  ctx.restore();
  bubble29(ctx, 760, 214, getLang() === 'zh'
    ? ['二位神僧若救回公主，', '重赏千金！']
    : ['Bring back my daughter,', 'and you shall be richly rewarded!'], 800, 12);

  /* ---- 百官（两侧，看神僧） ---- */
  drawOfficial(ctx, 122, 424, t, 1.68, '#4A5E8A', 2);
  drawOfficial(ctx, 205, 424, t + 0.3, 1.68, '#6A3A5A', 0);
  drawOfficial(ctx, 1066, 424, t + 0.6, 1.68, '#3A6A4A', 2);
  drawOfficial(ctx, 1150, 424, t + 0.9, 1.68, '#8A5A2A', 0);
  namePlate29(ctx, 162, 300, '满朝文武 · 当是神僧', 'ALL HAIL THE HOLY MONKS', 11);

  /* ---- 一举一动的对比：右下角「酒足饭饱 · 到洞前心怯」预告 ---- */
  ctx.save();
  ctx.translate(640, 404);
  oRR(ctx, -168, -15, 336, 30, 5, 'rgba(16,12,10,0.84)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh'
    ? '谁料酒足饭饱，一到波月洞前，心先怯了'
    : 'Yet at Moon-Wave Cave, their courage failed', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 金屑 ---- */
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.36 + i * 0.055) % 1;
    sparkle(ctx, 40 + (i * 137) % (W - 80), 190 + ph * 220, 2.2 + (i % 3), i % 2 ? '#FFF2C0' : '#FFE0A0');
  }
}

export const art = {
  ...TOWN,
  name: 'baoxiang',
  staticTiles: true,
  drawBackground: drawBaoxiangBg,
  drawEntities,
  scenes: {
    ...TOWN.scenes,
    court: sceneCourt,
    brag: sceneBrag,
  },
};
