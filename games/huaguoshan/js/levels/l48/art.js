// ============================================================
//  levels/l48/art.js —— 44-1 · 三清观（theme: sanqing，基于 s4 shuilu 派生）
//  第44回：车迟国三道士，悟空夜入三清观，八戒偷供，三人假扮三清赐"圣水"
//  终点「三清观」（goalKind: shrine）
//  两幕：夜入三清观 / 圣水（其实是尿）
// ============================================================
import { art as SL } from '../s4/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 车迟国道士（虎力/鹿力/羊力） ---------------- */
export function drawTaoist(ctx, x, y, t, s = 2.5, kind = 'tiger') {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.4) * 1.0);
  // 道袍（青灰 + 太极图）
  const rg = ctx.createLinearGradient(0, -48, 0, 0);
  rg.addColorStop(0, '#8A96A8'); rg.addColorStop(0.55, '#5F6B7C'); rg.addColorStop(1, '#333B4A');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-19, -34, -8, -46);
  ctx.lineTo(8, -46); ctx.quadraticCurveTo(19, -34, 16, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 太极
  ctx.fillStyle = '#E8ECF2';
  ctx.beginPath(); ctx.arc(0, -26, 7, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2A3140';
  ctx.beginPath(); ctx.arc(0, -26, 7, -Math.PI / 2, Math.PI / 2); ctx.fill();
  // 头（兽首暗示：虎/鹿/羊）
  const face = kind === 'tiger' ? '#F0C070' : kind === 'deer' ? '#B08A5E' : '#E8E4D8';
  sph(ctx, 0, -56, 9.6, 10, face, face, face, INK, 1.5);
  // 耳/角
  if (kind === 'tiger') {
    for (const sd of [-1, 1]) {
      ctx.fillStyle = '#E8B45A';
      ctx.beginPath(); ctx.arc(sd * 8, -66, 5.4, 0, TAU); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
    }
    // 虎纹
    ctx.strokeStyle = 'rgba(40,30,20,0.7)'; ctx.lineWidth = 1.8;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 5, -66); ctx.lineTo(i * 5, -60); ctx.stroke();
    }
  } else if (kind === 'deer') {
    // 鹿角
    ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sd * 6, -66);
      ctx.lineTo(sd * 10, -84);
      ctx.moveTo(sd * 8, -76); ctx.lineTo(sd * 16, -80);
      ctx.moveTo(sd * 9, -80); ctx.lineTo(sd * 3, -86);
      ctx.stroke();
    }
  } else {
    // 羊角（弯）
    ctx.strokeStyle = '#C8BCA0'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sd * 7, -66);
      ctx.quadraticCurveTo(sd * 20, -76, sd * 14, -86);
      ctx.stroke();
    }
  }
  // 眉目（凶）
  ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-7, -60); ctx.lineTo(-2, -58);
  ctx.moveTo(7, -60); ctx.lineTo(2, -58);
  ctx.stroke();
  ctx.fillStyle = '#2A2018';
  ctx.beginPath(); ctx.arc(-4, -56, 1.8, 0, TAU); ctx.arc(4, -56, 1.8, 0, TAU); ctx.fill();
  // 须
  ctx.strokeStyle = '#3A3A46'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-2, -48); ctx.lineTo(-6, -40); ctx.moveTo(2, -48); ctx.lineTo(6, -40); ctx.stroke();
  // 道冠（束发金冠 + 簪）
  ctx.fillStyle = '#2A3140';
  ctx.beginPath();
  ctx.moveTo(-9, -64); ctx.quadraticCurveTo(0, -80, 9, -64);
  ctx.lineTo(7, -60); ctx.lineTo(-7, -60); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-12, -66); ctx.lineTo(12, -66); ctx.stroke();
  // 拂尘 / 宝剑
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(18, -18); ctx.lineTo(24, -54); ctx.stroke();
  ctx.strokeStyle = '#EDEFF4'; ctx.lineWidth = 2.6;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(24, -54);
    ctx.quadraticCurveTo(28 + i * 3, -40, 20 + i * 4, -32);
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 三清像 ---------------- */
function drawSanqingStatue(ctx, x, y, t, s = 2.2, idx = 0) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 莲花座
  ctx.fillStyle = '#B8963A';
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 12, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  // 道袍（金 / 青 / 白）
  const cols = [['#E8C45A', '#A8842A'], ['#7AB6C8', '#3E8296'], ['#E8ECF2', '#9AA6B4']];
  const rg = ctx.createLinearGradient(0, -62, 0, 0);
  rg.addColorStop(0, cols[idx][0]); rg.addColorStop(1, cols[idx][1]);
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-22, 0); ctx.quadraticCurveTo(-26, -44, -11, -60);
  ctx.lineTo(11, -60); ctx.quadraticCurveTo(26, -44, 22, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 头 + 道冠
  sph(ctx, 0, -70, 11, 11.4, '#F6EFE2', '#EBE0CC', '#CFC0A8', INK, 1.4);
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-12, -80); ctx.quadraticCurveTo(0, -96, 12, -80);
  ctx.lineTo(9, -76); ctx.lineTo(-9, -76); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.2; ctx.stroke();
  // 闭目（神像）
  ctx.strokeStyle = '#4A3A2A'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-7, -70); ctx.lineTo(-2, -70);
  ctx.moveTo(2, -70); ctx.lineTo(7, -70);
  ctx.stroke();
  // 手中法器（如意/经卷/拂尘）
  ctx.strokeStyle = '#C8A050'; ctx.lineWidth = 3;
  if (idx === 0) {
    ctx.beginPath(); ctx.moveTo(20, -40); ctx.lineTo(30, -66); ctx.stroke();
    ctx.fillStyle = '#E8C45A';
    ctx.beginPath(); ctx.arc(30, -68, 6, 0, TAU); ctx.fill();
  } else if (idx === 1) {
    ctx.fillStyle = '#F2E8C8';
    ctx.fillRect(16, -52, 16, 22);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.strokeRect(16, -52, 16, 22);
  } else {
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(24, -56);
      ctx.quadraticCurveTo(30 + i * 2, -44, 22 + i * 3, -34);
      ctx.stroke();
    }
  }
  // 脑后光背
  ctx.strokeStyle = `rgba(255,238,170,${0.5 + Math.sin(t * 1.6 + idx) * 0.12})`;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, -70, 24, 0, TAU); ctx.stroke();
  ctx.restore();
}

/* ---------------- 背景：道观夜（香烟 + 符幡） ---------------- */
function drawSanqingBg(ctx, t, camX) {
  SL.drawBackground(ctx, t, camX);
  // 夜色压暗（青蓝）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(14,20,34,0.84)');
  g.addColorStop(0.5, 'rgba(22,30,48,0.68)');
  g.addColorStop(1, 'rgba(8,12,20,0.86)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 殿墙 + 木格窗（视差 0.45）
  const ox = ((-camX * 0.45) % 1080 + 1080) % 1080 - 200;
  ctx.save();
  ctx.translate(ox, 0);
  ctx.fillStyle = 'rgba(42,32,26,0.9)';
  ctx.fillRect(0, 90, 640, 380);
  // 木格窗（窗内有烛光）
  for (let i = 0; i < 3; i++) {
    const wx = 90 + i * 200;
    ctx.fillStyle = `rgba(255,206,120,${0.5 + Math.sin(t * 1.6 + i) * 0.1})`;
    ctx.fillRect(wx, 150, 110, 140);
    ctx.strokeStyle = '#2A1E16'; ctx.lineWidth = 6;
    ctx.strokeRect(wx, 150, 110, 140);
    ctx.lineWidth = 4;
    for (let k = 1; k < 3; k++) {
      ctx.beginPath(); ctx.moveTo(wx + k * 36, 150); ctx.lineTo(wx + k * 36, 290); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(wx, 150 + k * 46); ctx.lineTo(wx + 110, 150 + k * 46); ctx.stroke();
    }
  }
  ctx.restore();

  // 悬挂的符幡（数道）
  for (let i = 0; i < 5; i++) {
    const px = ((i * 223 - camX * 0.7) % (W + 200) + W + 200) % (W + 200) - 100;
    const sway = Math.sin(t * 1.5 + i) * 8;
    ctx.fillStyle = '#D8C88A';
    ctx.beginPath();
    ctx.moveTo(px, 0); ctx.lineTo(px + 26, 0);
    ctx.lineTo(px + 26 + sway, 96); ctx.lineTo(px + sway, 108);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(120,40,30,0.7)'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px + 12 + sway * 0.5, 12); ctx.lineTo(px + 12 + sway * 0.7, 90);
    ctx.stroke();
  }
  // 香烟
  for (let i = 0; i < 4; i++) {
    const px = ((i * 271 - camX * 0.6) % (W + 200) + W + 200) % (W + 200) - 100;
    ctx.strokeStyle = `rgba(226,222,206,${0.12 + Math.sin(t * 1.1 + i) * 0.04})`;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(px, 460);
    ctx.bezierCurveTo(px + Math.sin(t * 0.9 + i) * 26, 360, px - Math.sin(t * 0.9 + i) * 26, 250, px + Math.sin(t + i) * 18, 160);
    ctx.stroke();
  }
}

/* ---------------- 终点：三清观（goalKind: shrine） ---------------- */
function drawShrineGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 神龛暖光
  const gl = ctx.createRadialGradient(cx, by - 160, 20, cx, by - 160, 300);
  gl.addColorStop(0, `rgba(255,214,130,${0.34 + Math.sin(t * 1.8) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 320, by - 470, 640, 500);

  // 神龛（金漆木框 + 幔帐）
  ctx.fillStyle = '#5A3A22';
  ctx.fillRect(cx - 190, by - 300, 380, 300);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
  ctx.strokeRect(cx - 190, by - 300, 380, 300);
  // 幔帐（红）
  ctx.fillStyle = '#8E2A28';
  ctx.beginPath();
  ctx.moveTo(cx - 186, by - 296);
  ctx.quadraticCurveTo(cx - 150, by - 200, cx - 190, by - 150);
  ctx.lineTo(cx - 190, by - 296); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx + 186, by - 296);
  ctx.quadraticCurveTo(cx + 150, by - 200, cx + 190, by - 150);
  ctx.lineTo(cx + 190, by - 296); ctx.closePath(); ctx.fill();
  // 匾「三清观」
  oRR(ctx, cx - 96, by - 356, 192, 46, 6, '#161410', '#E8C45A', 2.8);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('三 清 观', cx, by - 332);

  // 三清像（三尊，台阶式）
  drawSanqingStatue(ctx, cx - 110, by - 70, t, 1.9, 0);
  drawSanqingStatue(ctx, cx, by - 96, t, 2.1, 1);
  drawSanqingStatue(ctx, cx + 110, by - 70, t, 1.9, 2);
  // 供桌
  ctx.fillStyle = '#6A4A2A';
  ctx.fillRect(cx - 150, by - 60, 300, 60);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
  ctx.strokeRect(cx - 150, by - 60, 300, 60);
  // 供品（桃 / 果 / 香炉 / 烛）
  for (const [dx, col] of [[-90, '#FF8A98'], [-52, '#FFD25A'], [-14, '#FFA05A']]) {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(cx + dx, by - 70, 12, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  }
  // 香炉
  ctx.fillStyle = '#C8A050';
  ctx.beginPath();
  ctx.moveTo(cx + 40, by - 60); ctx.quadraticCurveTo(cx + 46, by - 96, cx + 62, by - 88);
  ctx.quadraticCurveTo(cx + 78, by - 96, cx + 84, by - 60);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 香 + 烟
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 3;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(cx + 62 + i * 9, by - 84);
    ctx.lineTo(cx + 62 + i * 9, by - 120); ctx.stroke();
  }
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.4 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(232,228,214,${0.34 * (1 - ph)})`;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(cx + 62 + i * 6, by - 124);
    ctx.quadraticCurveTo(cx + 62 + i * 6 + Math.sin(t * 2 + i) * 20, by - 160 - ph * 60, cx + 62 + i * 6, by - 190 - ph * 80);
    ctx.stroke();
  }
  // 两支红烛
  for (const dx of [-130, 130]) {
    ctx.fillStyle = '#C8362E';
    ctx.fillRect(cx + dx - 6, by - 90, 12, 30);
    const fg = ctx.createRadialGradient(cx + dx, by - 96, 3, cx + dx, by - 96, 60);
    fg.addColorStop(0, `rgba(255,214,130,${0.8 + Math.sin(t * 5 + dx) * 0.14})`);
    fg.addColorStop(1, 'rgba(255,170,70,0)');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.arc(cx + dx, by - 96, 60, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFD24A';
    ctx.beginPath(); ctx.ellipse(cx + dx, by - 96, 5, 8, 0, 0, TAU); ctx.fill();
  }

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.4 + i * 0.05) % 1;
    sparkle(ctx, cx - 190 + (i * 53) % 380, by - 20 - ph * 380, 2.6 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'shrine') {
    SL.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  SL.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawShrineGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：夜入三清观 ---------------- */
function sceneSteal(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0C1220');
  g.addColorStop(0.36, '#1A2438');
  g.addColorStop(0.68, '#3A3026');
  g.addColorStop(1, '#080C10');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 殿内柱
  for (const px of [90, 240, 860, 990]) {
    ctx.fillStyle = '#5A3A22';
    ctx.fillRect(px - 18, 40, 36, 430);
    ctx.fillStyle = '#8A6A3A';
    ctx.fillRect(px - 22, 32, 44, 14);
  }
  // 地面
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3E3024';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 三清像（后景，三尊）
  drawSanqingStatue(ctx, 380, 440, t, 1.7, 0);
  drawSanqingStatue(ctx, 520, 420, t, 1.9, 1);
  drawSanqingStatue(ctx, 660, 440, t, 1.7, 2);
  // 供桌（被八戒掀翻，果滚一地）
  ctx.fillStyle = '#6A4A2A';
  ctx.fillRect(330, 440, 380, 46);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
  ctx.strokeRect(330, 440, 380, 46);
  // 滚落的果子
  for (const [dx, col] of [[260, '#FF8A98'], [300, '#FFD25A'], [760, '#FFA05A'], [800, '#FF8A98']]) {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(dx, 466 + Math.sin(t * 3 + dx) * 2, 11, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  }

  // 八戒（中，捧着供果大嚼）
  ctx.save();
  ctx.translate(430, 470); ctx.scale(2.6, 2.6);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 手里的桃子
  ctx.fillStyle = '#FF8A98';
  ctx.beginPath(); ctx.arc(478, 392 + Math.sin(t * 2) * 2, 14, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#B03048'; ctx.lineWidth = 2; ctx.stroke();

  // 悟空（右，扮作元始天尊坐在神龛上）
  ctx.save();
  ctx.translate(700, 400); ctx.scale(2.3, 2.3);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 八戒话泡
  ctx.save();
  ctx.translate(400, 186);
  oRR(ctx, -110, -28, 220, 56, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 24); ctx.lineTo(64, 46); ctx.lineTo(20, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('师兄，这供果归我老猪了！', 0, -1);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(700, 160);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我变作天尊，等他们来拜！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 340, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：赐"圣水" ---------------- */
function sceneWater(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0C1220');
  g.addColorStop(0.36, '#1E2A3E');
  g.addColorStop(0.68, '#4A3A2C');
  g.addColorStop(1, '#080C10');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  for (const px of [80, 230, 870, 1000]) {
    ctx.fillStyle = '#5A3A22';
    ctx.fillRect(px - 18, 40, 36, 430);
  }
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3E3024';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 三位道士（左，捧碗要喝"圣水"）
  drawTaoist(ctx, 250, 470, t, 2.3, 'tiger');
  drawTaoist(ctx, 380, 474, t + 0.3, 2.1, 'deer');
  drawTaoist(ctx, 500, 478, t + 0.6, 2.0, 'sheep');
  // 三只碗（冒气）
  for (const [bx, by] of [[300, 400], [420, 404], [536, 408]]) {
    ctx.fillStyle = '#E8E4D8';
    ctx.beginPath();
    ctx.moveTo(bx - 22, by - 14); ctx.quadraticCurveTo(bx, by + 14, bx + 22, by - 14);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    // 碗中黄汤
    ctx.fillStyle = 'rgba(226,206,110,0.9)';
    ctx.beginPath(); ctx.ellipse(bx, by - 14, 21, 6, 0, 0, TAU); ctx.fill();
    // 热气（尿味）
    for (let i = 0; i < 2; i++) {
      const ph = (t * 0.8 + i * 0.5) % 1;
      ctx.strokeStyle = `rgba(226,222,190,${0.4 * (1 - ph)})`;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(bx + i * 8 - 4, by - 20);
      ctx.quadraticCurveTo(bx + i * 8 - 4 + Math.sin(t * 2) * 10, by - 50 - ph * 20, bx + i * 8 - 4, by - 70 - ph * 30);
      ctx.stroke();
    }
  }

  // 悟空（右，假作天尊说话，掩口笑）
  ctx.save();
  ctx.translate(760, 470); ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(760, 168);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-60, 30); ctx.lineTo(-84, 52); ctx.lineTo(-34, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('此乃仙家圣水，喝下便能长生', 0, -12);
  ctx.fillText('快喝！快喝！', 0, 12);
  ctx.restore();
  // 道士话泡
  ctx.save();
  ctx.translate(300, 172);
  oRR(ctx, -108, -28, 216, 56, 13, 'rgba(255,250,232,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 24); ctx.lineTo(64, 46); ctx.lineTo(20, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,232,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3A20';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('多谢天尊赐水！……这味儿不对？', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 40 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

export const art = {
  ...SL,
  name: 'sanqing',
  staticTiles: true,
  drawBackground: drawSanqingBg,
  drawEntities,
  scenes: {
    ...SL.scenes,
    steal: sceneSteal,
    water: sceneWater,
  },
};
