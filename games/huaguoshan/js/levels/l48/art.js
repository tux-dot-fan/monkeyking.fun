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
import { getLang } from '../../i18n.js';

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
/* 名牌 / 气泡 / 题板 */
function namePlate48(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(12,10,14,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble48(ctx, x, y, lines2, tailX, fs, col, stroke) {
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
  ctx.strokeStyle = stroke || 'rgba(110,86,42,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = col || 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function caption48(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(10,10,14,0.86)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 供桌 + 供品（果盘、香炉、烛台） */
function altarTable48(ctx, cx, y, w, t) {
  ctx.save();
  ctx.translate(cx, y);
  // 桌身
  ctx.fillStyle = '#6A4A2A';
  ctx.fillRect(-w / 2, 0, w, 30);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(-w / 2, 0, w, 30);
  // 桌围（黄缎 + 云纹）
  ctx.fillStyle = '#8A2E26';
  ctx.fillRect(-w / 2 + 10, 6, w - 20, 20);
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2; ctx.strokeRect(-w / 2 + 10, 6, w - 20, 20);
  // 供盘 + 果
  for (const [px, cols] of [[-w * 0.32, ['#FF8A98', '#FFD25A', '#FF8A98']], [w * 0.30, ['#FFD25A', '#FF8A98']]]) {
    ctx.fillStyle = '#EDE6D2';
    ctx.beginPath(); ctx.ellipse(px, -2, 30, 8, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    cols.forEach((c, i) => {
      const fx = px - 16 + i * 16;
      ctx.fillStyle = c;
      ctx.beginPath(); ctx.arc(fx, -12 - (i % 2) * 4, 9, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(90,40,30,0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
      // 桃尖
      ctx.fillStyle = 'rgba(255,120,140,0.7)';
      ctx.beginPath(); ctx.arc(fx + 2, -17 - (i % 2) * 4, 3, 0, TAU); ctx.fill();
    });
  }
  // 香炉（中间）+ 香烟
  ctx.fillStyle = '#8A6A32';
  ctx.beginPath();
  ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-20, -22, 0, -26);
  ctx.quadraticCurveTo(20, -22, 16, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 三炷香
  ctx.strokeStyle = '#C8302A'; ctx.lineWidth = 2.4;
  for (const sx of [-7, 0, 7]) {
    ctx.beginPath(); ctx.moveTo(sx, -26); ctx.lineTo(sx * 1.4, -44); ctx.stroke();
    ctx.fillStyle = '#FFE08A';
    ctx.beginPath(); ctx.arc(sx * 1.4, -46, 2.4, 0, TAU); ctx.fill();
  }
  // 香烟
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.30 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(226,220,206,${0.34 * (1 - ph)})`;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(-6 + i * 6, -48);
    ctx.quadraticCurveTo(-6 + i * 6 + Math.sin(t * 1.6 + i) * 18, -78 - ph * 26, -4 + i * 6, -104 - ph * 30);
    ctx.stroke();
  }
  ctx.restore();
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
  // 殿内朱柱（带柱础）
  for (const px of [46, 962]) {
    ctx.fillStyle = '#5A3A22';
    ctx.fillRect(px - 16, 60, 32, 364);
    ctx.strokeStyle = 'rgba(30,16,8,0.7)'; ctx.lineWidth = 1.8;
    ctx.strokeRect(px - 16, 60, 32, 364);
    ctx.fillStyle = '#8A6A3A';
    ctx.fillRect(px - 21, 52, 42, 12);
    ctx.fillStyle = '#4A4A50';
    ctx.fillRect(px - 20, 424, 40, 12);
  }
  // 卦幡（垂挂）
  for (const px of [110, 880]) {
    ctx.fillStyle = '#8A2E26';
    ctx.fillRect(px - 14, 60, 28, 120);
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2;
    ctx.strokeRect(px - 14, 60, 28, 120);
    ctx.fillStyle = '#F6E2A0'; ctx.font = `700 15px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('道', px, 106);
  }
  // 地面
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#3E3024';
  ctx.fillRect(0, 424, W, 5);

  /* ---- 神龛（中，悟空变作元始天尊坐在其上） ---- */
  ctx.fillStyle = '#4A2E1C';
  ctx.fillRect(462, 300, 220, 130);
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 3; ctx.strokeRect(462, 300, 220, 130);
  // 龛内暗底
  ctx.fillStyle = '#1A1016';
  ctx.fillRect(474, 312, 196, 106);
  // 金光（假天尊的圣光）
  const hg = ctx.createRadialGradient(572, 372, 8, 572, 372, 120);
  hg.addColorStop(0, `rgba(255,240,180,${0.5 + Math.sin(t * 2) * 0.12})`);
  hg.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.arc(572, 372, 120, 0, TAU); ctx.fill();
  // 悟空（扮元始天尊）
  ctx.save();
  ctx.translate(572, 404);
  ctx.scale(1.34, 1.34);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 天尊同心圆背光
  ctx.strokeStyle = `rgba(255,238,170,${0.6 + Math.sin(t * 1.8) * 0.14})`;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(572, 358, 52, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.arc(572, 358, 66, 0, TAU); ctx.stroke();
  // 匾
  oRR(ctx, 512, 274, 120, 26, 4, '#12201E', '#E8C45A', 2);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `700 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '三清神龛' : 'THE SANQING NICHE', 572, 287);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  namePlate48(ctx, 572, 246, '孙悟空 · 变作元始天尊', 'WUKONG AS THE CELESTIAL WORTHY', 12);
  bubble48(ctx, 596, 202, getLang() === 'zh'
    ? ['我变作天尊，', '等那三个道士来拜！']
    : ['I will sit as the deity —', 'and wait for the three Taoists to bow!'], 572, 11);
  // 三清像两尊（两侧，莲花座）
  drawSanqingStatue(ctx, 330, 424, t, 1.24, 1);
  drawSanqingStatue(ctx, 812, 424, t, 1.24, 2);
  namePlate48(ctx, 330, 288, '三清像 · 左', 'A SANQING STATUE', 10);
  namePlate48(ctx, 812, 288, '三清像 · 右', 'A SANQING STATUE', 10);

  /* ---- 供桌（中，供果被八戒啃） ---- */
  altarTable48(ctx, 572, 404, 300, t);

  /* ---- 八戒（左，捧供果大嚼） ---- */
  ctx.save();
  ctx.translate(150, 424);
  ctx.scale(1.5, 1.5);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 手里的桃子（啃了一口）
  ctx.fillStyle = '#FF8A98';
  ctx.beginPath(); ctx.arc(214, 344 + Math.sin(t * 2) * 2, 15, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#B03048'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#F6E6C8';
  ctx.beginPath(); ctx.arc(220, 338, 6, 0, TAU); ctx.fill();
  // 桃核 / 果皮掉落
  ctx.fillStyle = 'rgba(255,138,152,0.85)';
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.7 + i * 0.33) % 1;
    ctx.beginPath();
    ctx.ellipse(206 + i * 10, 372 + ph * 40, 4, 2.4, 0.6, 0, TAU);
    ctx.fill();
  }
  namePlate48(ctx, 150, 286, '猪八戒 · 偷吃供果', 'BAJIE EATS THE OFFERINGS', 12);
  bubble48(ctx, 146, 210, getLang() === 'zh'
    ? ['师兄，这供果', '归我老猪了！']
    : ['Elder brother —', 'these offerings are mine!'], 150, 11);

  /* ---- 沙僧（左中，望风） ---- */
  ctx.save();
  ctx.translate(268, 424);
  ctx.scale(1.3, 1.3);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' };
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  namePlate48(ctx, 268, 332, '沙僧 · 望风', 'SHA SENG KEEPS WATCH', 11);

  caption48(ctx, 500, '车迟国三清观 · 八戒偷供，悟空变作天尊坐上神龛', 'The Sanqing temple — Bajie eats, Wukong sits as the deity');

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 180 + ph * 240, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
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
  for (const px of [40, 986]) {
    ctx.fillStyle = '#5A3A22';
    ctx.fillRect(px - 16, 60, 32, 364);
    ctx.fillStyle = '#8A6A3A';
    ctx.fillRect(px - 21, 52, 42, 12);
  }
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, 400, W, H - 400);
  ctx.fillStyle = '#3E3024';
  ctx.fillRect(0, 400, W, 5);

  /* ---- 三位道士（左，捧碗喝"圣水"） ---- */
  const taoists = [[150, 1.26, 'tiger', '虎力大仙', 'TIGER TAOIST'], [268, 1.22, 'deer', '鹿力大仙', 'DEER TAOIST'], [386, 1.18, 'sheep', '羊力大仙', 'SHEEP TAOIST']];
  for (const [tx, ts, kind, zh2, en2] of taoists) {
    ctx.save();
    ctx.translate(tx, 400);
    drawTaoist(ctx, 0, 0, t, ts, kind);
    ctx.restore();
    namePlate48(ctx, tx, 316, zh2, en2, 11);
  }
  // 恶心表情（皱眉 + 绿脸 + 干呕须线）叠在三位道士脸上
  for (const [tx, ts] of [[150, 1.26], [268, 1.22], [386, 1.18]]) {
    const fy0 = 400 - 56 * ts;
    ctx.save();
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = '#8ED46A';
    ctx.beginPath(); ctx.arc(tx, fy0, 11 * ts, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(tx - 8, fy0 - 5); ctx.lineTo(tx - 2, fy0 - 1);
    ctx.moveTo(tx + 8, fy0 - 5); ctx.lineTo(tx + 2, fy0 - 1);
    ctx.stroke();
    // 干呕线（嘴边三道）
    ctx.strokeStyle = 'rgba(160,210,120,0.9)'; ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(tx - 6 + i * 6, fy0 + 10 * ts);
      ctx.lineTo(tx - 8 + i * 7, fy0 + 18 * ts + Math.sin(t * 6 + i) * 3);
      ctx.stroke();
    }
  }
  // 虎力额头「王」字
  ctx.fillStyle = '#2A2018'; ctx.font = `800 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('王', 150, 400 - 70 * 1.26);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  // 三只碗（在手里，冒酸气）
  for (const [bx, by] of [[190, 356], [308, 358], [424, 362]]) {
    // 捧着碗的手（明确"捧"）
    ctx.fillStyle = '#F2C9A0';
    ctx.beginPath(); ctx.ellipse(bx - 22, by - 4, 8, 10, 0.3, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(bx + 22, by - 4, 8, 10, -0.3, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#E8E4D8';
    ctx.beginPath();
    ctx.moveTo(bx - 20, by - 12); ctx.quadraticCurveTo(bx, by + 14, bx + 20, by - 12);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(226,206,110,0.92)';
    ctx.beginPath(); ctx.ellipse(bx, by - 12, 19, 5.6, 0, 0, TAU); ctx.fill();
    // 骚气（歪扭的臭气线）
    for (let i = 0; i < 2; i++) {
      const ph = (t * 0.9 + i * 0.5) % 1;
      ctx.strokeStyle = `rgba(214,226,150,${0.55 * (1 - ph)})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(bx - 4 + i * 8, by - 18);
      ctx.quadraticCurveTo(bx - 4 + i * 8 + Math.sin(t * 3 + i) * 12, by - 44 - ph * 16, bx - 6 + i * 8, by - 58 - ph * 16);
      ctx.stroke();
    }
    // 苍蝇 2 只
    for (let i = 0; i < 2; i++) {
      const fx = bx + Math.sin(t * 2.2 + i * 2) * 26 - 8;
      const fy = by - 34 + Math.cos(t * 2.6 + i) * 12;
      ctx.fillStyle = '#1E1E1E';
      ctx.beginPath(); ctx.arc(fx, fy, 4.2, 0, TAU); ctx.fill();
      // 双翅
      ctx.fillStyle = 'rgba(226,240,246,0.85)';
      ctx.beginPath(); ctx.ellipse(fx - 5, fy - 5, 5.4, 3, -0.6, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(fx + 5, fy - 5, 5.4, 3, 0.6, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(40,40,40,0.8)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(fx - 4, fy - 5); ctx.lineTo(fx, fy); ctx.lineTo(fx + 4, fy - 5); ctx.stroke();
    }
  }
  bubble48(ctx, 250, 220, getLang() === 'zh'
    ? ['多谢天尊赐水！', '……这味儿不对？']
    : ['Thanks for the holy water!', '…Why does it smell odd?'], 268, 11, 'rgba(255,250,232,0.95)');

  /* ---- 尿缸（"圣水"的来源） ---- */
  ctx.save();
  ctx.translate(534, 384);
  // 缸口冒出的臭气（3 道绿黄波纹）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.6 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(206,226,120,${0.72 * (1 - ph * 0.7)})`;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(-26 + i * 22, -58);
    ctx.quadraticCurveTo(-18 + i * 22 + Math.sin(t * 3 + i) * 14, -80 - ph * 24, -26 + i * 22, -100 - ph * 28);
    ctx.stroke();
  }
  ctx.fillStyle = '#4A4038';
  ctx.beginPath();
  ctx.moveTo(-42, 0); ctx.quadraticCurveTo(-50, -36, -30, -52);
  ctx.lineTo(30, -52); ctx.quadraticCurveTo(50, -36, 42, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 缸口 + 液面
  ctx.fillStyle = '#6A5C4E';
  ctx.beginPath(); ctx.ellipse(0, -52, 32, 9, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = 'rgba(226,206,110,0.95)';
  ctx.beginPath(); ctx.ellipse(0, -51, 26, 6.4, 0, 0, TAU); ctx.fill();
  // 缸身字
  ctx.fillStyle = '#E8C45A'; ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '圣水' : 'HOLY', 0, -26);
  ctx.restore();
  namePlate48(ctx, 534, 296, '圣水（实是尿）· 尿骚气', 'THE “HOLY WATER” (IT IS PISS)', 11);
  bubble48(ctx, 600, 224, getLang() === 'zh'
    ? ['此乃仙家圣水，喝下便能长生 — 快喝！']
    : ['This is holy water — drink, and live forever!'], 704, 11);

  /* ---- 悟空（右，假作天尊掩口笑） ---- */
  ctx.save();
  ctx.translate(704, 400);
  ctx.scale(1.44, 1.44);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate48(ctx, 704, 300, '孙悟空 · 掩口偷笑', 'WUKONG HIDES HIS LAUGH', 11);

  /* ---- 八戒 / 沙僧（右，跟着偷笑） ---- */
  ctx.save();
  ctx.translate(824, 400);
  ctx.scale(1.26, 1.26);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate48(ctx, 824, 324, '猪八戒 · 憋着笑', 'BAJIE HOLDS HIS LAUGH', 10);
  ctx.save();
  ctx.translate(930, 400);
  ctx.scale(1.16, 1.16);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' };
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  namePlate48(ctx, 930, 334, '沙僧', 'SHA SENG', 10);

  caption48(ctx, 396, '“圣水”一饮而尽 · 三人只觉一股尿骚气直冲脑门', 'One gulp of the “holy water” — and the smell hits them');

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 190 + ph * 190, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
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
