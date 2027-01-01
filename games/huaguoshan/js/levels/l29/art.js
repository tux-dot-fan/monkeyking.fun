// ============================================================
//  levels/l29/art.js —— 29-1 · 宝象国（theme: baoxiang，基于 town 派生）
//  宝象国金殿：金阶 + 白象雕 + 匾「宝象国」（goalKind: palace）
//  两幕：国王见家书 / 八戒沙僧夸口领命
// ============================================================
import { art as TOWN } from '../l4/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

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
function drawOfficial(ctx, x, y, t, s = 2.0, col = '#4A5E8A') {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(-10, 0); ctx.quadraticCurveTo(-12, -30, -6, -40);
  ctx.lineTo(6, -40); ctx.quadraticCurveTo(12, -30, 10, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  sph(ctx, 0, -48, 8.4, 8.8, '#FFE9D2', '#F2C8A6', '#CC9E7E', INK, 1.3);
  // 乌纱帽 + 双翅
  ctx.fillStyle = '#22242E';
  ctx.beginPath();
  ctx.moveTo(-9, -52); ctx.quadraticCurveTo(0, -62, 9, -52);
  ctx.lineTo(8, -49); ctx.lineTo(-8, -49); ctx.closePath(); ctx.fill();
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.ellipse(sd * 13, -53, 6, 2.4, sd * 0.2, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-3.4, -47, 1.4, 0, TAU); ctx.arc(3.4, -47, 1.4, 0, TAU); ctx.fill();
  ctx.restore();
}

function drawKing(ctx, x, y, t, s = 2.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  const p = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  p.hero = { body: 'taizong' };
  p.noSword = true;
  p.blink = 0.2;
  drawHeroBody(ctx, p, t);
  ctx.restore();
}

/* ---------------- 序幕：国王见家书 ---------------- */
function sceneCourt(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A2038');
  g.addColorStop(0.34, '#4E3A54');
  g.addColorStop(0.66, '#C88A5A');
  g.addColorStop(1, '#231A14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 殿内金柱（两排）
  for (const px of [90, 250, 800, 950]) {
    ctx.fillStyle = '#A82E26';
    ctx.fillRect(px - 16, 120, 32, 350);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.strokeRect(px - 16, 120, 32, 350);
    ctx.fillStyle = '#E8B93A';
    ctx.fillRect(px - 20, 110, 40, 14);
  }
  // 地面
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3E3024';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 御座（金）
  ctx.fillStyle = '#E8B93A';
  ctx.beginPath();
  ctx.moveTo(430, 470); ctx.lineTo(430, 330);
  ctx.quadraticCurveTo(520, 268, 610, 330);
  ctx.lineTo(610, 470);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#B8342C';
  ctx.beginPath();
  ctx.moveTo(452, 470); ctx.lineTo(452, 344);
  ctx.quadraticCurveTo(520, 300, 588, 344);
  ctx.lineTo(588, 470);
  ctx.closePath(); ctx.fill();

  // 国王（御座上，读信垂泪）
  drawKing(ctx, 520, 470, t, 2.8);

  // 家书（悬在国王面前，展开）
  ctx.save();
  ctx.translate(520, 252);
  ctx.rotate(-0.04 + Math.sin(t * 1.2) * 0.03);
  ctx.scale(0.86, 0.86);
  oRR(ctx, -74, -30, 148, 60, 4, '#FBF3DA', '#B8742E', 2.2);
  oRR(ctx, -84, -34, 14, 68, 3, '#C8A050', INK, 1.2);
  oRR(ctx, 70, -34, 14, 68, 3, '#C8A050', INK, 1.2);
  ctx.fillStyle = 'rgba(40,26,20,0.72)';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('三公主 拜上父王', 0, -8);
  ctx.fillText('儿陷波月洞 一十三年', 0, 14);
  ctx.restore();

  // 唐僧（右，合掌禀告）
  ctx.save();
  ctx.translate(694, 470); ctx.scale(2.4, 2.4);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 唐僧手中的家书（呈上）
  ctx.save();
  ctx.translate(640, 400);
  ctx.rotate(-0.2);
  oRR(ctx, -12, -9, 24, 18, 3, '#FBF3DA', '#B8742E', 1.4);
  ctx.restore();

  // 百官（两侧）
  drawOfficial(ctx, 300, 470, t, 2.0, '#3A4E7A');
  drawOfficial(ctx, 220, 474, t + 0.3, 1.9, '#5A3E6A');
  drawOfficial(ctx, 860, 470, t, 2.0, '#3A4E7A');
  drawOfficial(ctx, 930, 474, t + 0.3, 1.9, '#5A3E6A');

  ctx.restore();

  // 金屑
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.36 + i * 0.055) % 1;
    sparkle(ctx, 40 + (i * 137) % (W - 80), 40 + ph * 380, 2.4 + (i % 3), i % 2 ? '#FFF2C0' : '#FFE0A0');
  }
}

/* ---------------- 结局幕：八戒沙僧夸口领命 ---------------- */
function sceneBrag(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#231C34');
  g.addColorStop(0.34, '#463A5A');
  g.addColorStop(0.66, '#D0A070');
  g.addColorStop(1, '#1E1812');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  for (const px of [80, 230, 830, 950]) {
    ctx.fillStyle = '#A82E26';
    ctx.fillRect(px - 16, 120, 32, 350);
  }
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, 330, W, H - 330);
  ctx.fillStyle = '#3E3024';
  ctx.fillRect(0, 330, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 八戒（中，拍胸夸口）
  ctx.save();
  ctx.translate(360, 470); ctx.scale(2.6, 2.6);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();

  // 沙僧（中右，合掌领命）
  ctx.save();
  ctx.translate(520, 470); ctx.scale(2.5, 2.5);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' };
  drawHeroBody(ctx, ps, t);
  ctx.restore();

  // 八戒的夸口气泡
  ctx.save();
  ctx.translate(300, 250);
  oRR(ctx, -128, -34, 256, 62, 14, 'rgba(255,252,238,0.94)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(46, 26); ctx.lineTo(72, 50); ctx.lineTo(24, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.94)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 17px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('降妖小事一桩！我二人足够！', 0, -4);
  ctx.restore();

  // 国王（右，抚须、松一口气）
  drawKing(ctx, 780, 470, t + 0.4, 2.5);
  // 赐酒（金杯）
  ctx.save();
  ctx.translate(690, 408);
  ctx.fillStyle = '#E8B93A';
  ctx.beginPath();
  ctx.moveTo(-16, 0); ctx.lineTo(-11, -28); ctx.lineTo(11, -28); ctx.lineTo(16, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#A8322A';
  ctx.beginPath(); ctx.ellipse(0, -26, 11, 4, 0, 0, TAU); ctx.fill();
  // 酒气
  for (let i = 0; i < 2; i++) {
    const ph = (t * 0.6 + i * 0.5) % 1;
    ctx.strokeStyle = `rgba(255,240,200,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-6 + i * 12, -34 - ph * 10);
    ctx.quadraticCurveTo(-14 + i * 12, -50 - ph * 20, -2 + i * 12, -62 - ph * 26);
    ctx.stroke();
  }
  ctx.restore();

  // 百官（后景剪影）
  for (const bx of [120, 180, 900, 960]) {
    drawOfficial(ctx, bx, 470, t, 1.9, '#38425E');
  }

  ctx.restore();

  // 金屑
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.36 + i * 0.055) % 1;
    sparkle(ctx, 40 + (i * 137) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF2C0' : '#FFE0A0');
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
