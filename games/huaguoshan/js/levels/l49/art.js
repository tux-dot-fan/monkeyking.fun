// ============================================================
//  levels/l49/art.js —— 45-1 · 求雨斗法（theme: qiuyu，基于 l48 sanqing 派生）
//  第45回：虎力大仙登坛求雨，悟空上天拦住风伯雨师
//  终点「求雨高坛」（goalKind: altar）
//  两幕：登坛求雨 / 悟空拦雨
// ============================================================
import { art as SQ, drawTaoist } from '../l48/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';

/* ---------------- 求雨坛（可复用） ---------------- */
export function drawRainAltar(ctx, cx, by, t, s = 1) {
  ctx.save();
  ctx.translate(cx, by); ctx.scale(s, s);
  // 三层坛台
  for (let i = 0; i < 3; i++) {
    const hw = 220 - i * 46;
    const yy = -i * 34;
    ctx.fillStyle = i % 2 ? '#5A4A36' : '#6A5842';
    ctx.fillRect(-hw, yy - 34, hw * 2, 34);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
    ctx.strokeRect(-hw, yy - 34, hw * 2, 34);
    // 坛沿石线
    ctx.strokeStyle = 'rgba(220,200,150,0.4)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-hw + 12, yy - 30); ctx.lineTo(hw - 12, yy - 30); ctx.stroke();
  }
  // 台阶
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = '#4E4030';
    ctx.fillRect(-40, -i * 34 - 34, 80, 34);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.strokeRect(-40, -i * 34 - 34, 80, 34);
  }
  const topY = -3 * 34;
  // 五色旗（东青/南赤/西白/北黑/中黄）围坛
  const flags = [['#3EA86A', -200], ['#D8402E', -110], ['#F2F0E4', 110], ['#2A3440', 200], ['#E8C45A', 0]];
  for (const [col, fx] of flags) {
    const px = fx * 0.92;
    const y0 = topY - 10, y1 = topY - 190;
    ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(px, y0); ctx.lineTo(px, y1); ctx.stroke();
    const sway = Math.sin(t * 1.8 + fx) * 12;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(px, y1 + 6);
    ctx.quadraticCurveTo(px + 40 + sway, y1 + 30, px + 20 + sway, y1 + 62);
    ctx.quadraticCurveTo(px + 8 + sway, y1 + 44, px, y1 + 40);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(40,30,20,0.5)'; ctx.lineWidth = 1.6; ctx.stroke();
  }
  // 香案（坛顶）
  ctx.fillStyle = '#6A4A2A';
  ctx.fillRect(-96, topY - 44, 192, 44);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
  ctx.strokeRect(-96, topY - 44, 192, 44);
  // 三炷香 + 烟
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 3.4;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 14, topY - 46); ctx.lineTo(i * 14, topY - 86); ctx.stroke();
  }
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.4 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(232,228,214,${0.34 * (1 - ph)})`;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo((i - 1) * 14, topY - 90);
    ctx.quadraticCurveTo((i - 1) * 14 + Math.sin(t * 2 + i) * 22, topY - 130 - ph * 60, (i - 1) * 14, topY - 170 - ph * 80);
    ctx.stroke();
  }
  // 令牌 + 水盂
  ctx.fillStyle = '#C8A050';
  ctx.fillRect(52, topY - 66, 16, 24);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.strokeRect(52, topY - 66, 16, 24);
  ctx.fillStyle = '#7AB6C8';
  ctx.beginPath();
  ctx.moveTo(-74, topY - 44); ctx.quadraticCurveTo(-74, topY - 70, -58, topY - 70);
  ctx.quadraticCurveTo(-42, topY - 70, -42, topY - 44);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();
}

/* ---------------- 终点：求雨高坛（goalKind: altar） ---------------- */
function drawAltarGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 天色（求雨阴云）
  const gl = ctx.createLinearGradient(0, by - 520, 0, by);
  gl.addColorStop(0, 'rgba(120,150,180,0.24)');
  gl.addColorStop(1, 'rgba(60,90,120,0.1)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 380, by - 520, 760, 520);
  // 坛上方旋转云团（未落雨）
  for (let i = 0; i < 5; i++) {
    const a = t * 0.4 + i * (TAU / 5);
    ctx.fillStyle = `rgba(60,74,92,${0.5 + Math.sin(t + i) * 0.1})`;
    ctx.beginPath();
    ctx.ellipse(cx + Math.cos(a) * 160, by - 430 + Math.sin(a) * 40, 96, 34, 0, 0, TAU);
    ctx.fill();
  }
  // 坛
  drawRainAltar(ctx, cx, by, t, 1.0);
  // 虎力大仙（坛顶，执剑念咒）
  ctx.save();
  ctx.translate(cx - 10, by - 3 * 34 - 44);
  drawTaoist(ctx, 0, 0, t, 2.2, 'tiger');
  ctx.restore();
  // 火（他烧符）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.4 + i * 0.33) % 1;
    ctx.fillStyle = `rgba(255,${170 + (i % 2) * 40},80,${0.6 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(cx + 60 + i * 8, by - 3 * 34 - 120 - ph * 60, 6 - ph * 3, 0, TAU);
    ctx.fill();
  }
  // 金字「雨」（未应）
  ctx.save();
  ctx.globalAlpha = 0.5 + Math.sin(t * 2.4) * 0.2;
  ctx.fillStyle = '#FFE066';
  ctx.font = `800 40px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('雨', cx + 150, by - 3 * 34 - 120);
  ctx.restore();

  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.4 + i * 0.045) % 1;
    sparkle(ctx, cx - 220 + (i * 67) % 440, by - 30 - ph * 440, 2.8 + (i % 3), i % 2 ? '#DCF0FF' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'altar') {
    SQ.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  SQ.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawAltarGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：登坛求雨 ---------------- */
function sceneAltar(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A2434');
  g.addColorStop(0.34, '#3A4A5C');
  g.addColorStop(0.68, '#8A7A5A');
  g.addColorStop(1, '#141A16');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远城墙（车迟国）
  ctx.fillStyle = 'rgba(40,44,52,0.9)';
  ctx.fillRect(0, 330, W, 150);
  ctx.fillStyle = 'rgba(58,62,72,0.9)';
  for (let i = 0; i < 12; i++) ctx.fillRect(i * 110, 314, 70, 20);
  // 地面
  ctx.fillStyle = '#2A2A20';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#44442E';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 坛（中）
  drawRainAltar(ctx, 520, 470, t, 1.15);
  // 虎力大仙（坛顶）
  ctx.save();
  ctx.translate(510, 470 - 3 * 34 * 1.15 - 50);
  ctx.scale(1.15, 1.15);
  drawTaoist(ctx, 0, 0, t, 2.2, 'tiger');
  ctx.restore();
  // 桃木剑（指天）
  ctx.save();
  ctx.translate(452, 300);
  ctx.rotate(-0.3);
  ctx.strokeStyle = '#8A5A2A'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 40); ctx.lineTo(0, -50); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.moveTo(-4, -50); ctx.lineTo(0, -68); ctx.lineTo(4, -50); ctx.closePath(); ctx.fill();
  ctx.restore();

  // 悟空（右，冷笑旁观）
  ctx.save();
  ctx.translate(820, 470); ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 虎力话泡
  ctx.save();
  ctx.translate(500, 150);
  oRR(ctx, -128, -32, 256, 62, 13, 'rgba(255,250,232,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 28); ctx.lineTo(-64, 50); ctx.lineTo(-18, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,232,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3A20';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('看我求一场大雨，显显道法！', 0, -1);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(800, 176);
  oRR(ctx, -104, -28, 208, 54, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 24); ctx.lineTo(-64, 46); ctx.lineTo(-18, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我且上天去，叫他们别下雨', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：上天拦雨 ---------------- */
function sceneHold(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#16203A');
  g.addColorStop(0.34, '#2E4468');
  g.addColorStop(0.68, '#6E86A0');
  g.addColorStop(1, '#0C1018');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 云层（三重）
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = `rgba(226,236,248,${0.16 + i * 0.06})`;
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      ctx.ellipse(100 + k * 210 + i * 40, 380 + i * 40 + Math.sin(t * 0.9 + k) * 6, 120, 30, 0, 0, TAU);
      ctx.fill();
    }
  }

  ctx.save();
  ctx.translate(0, -92);

  // 风伯、雨师、雷公、电母（四位天神，被悟空拦住）
  const gods = [[180, 440, '#7AD0E8', '风'], [330, 456, '#8AA8E0', '雨'], [470, 440, '#E0A85A', '雷'], [610, 456, '#E8E0A0', '电']];
  for (const [gx, gy, col, label] of gods) {
    ctx.save();
    ctx.translate(gx, gy + Math.sin(t * 1.4 + gx) * 6);
    ctx.scale(1.9, 1.9);
    // 云托
    ctx.fillStyle = 'rgba(240,246,255,0.9)';
    ctx.beginPath();
    ctx.ellipse(0, 4, 34, 14, 0, 0, TAU); ctx.fill();
    // 神袍
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-18, -32, -8, -44);
    ctx.lineTo(8, -44); ctx.quadraticCurveTo(18, -32, 14, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
    // 头
    sph(ctx, 0, -54, 9, 9.4, '#FFEEDC', '#F6D8C0', '#DCB89E', INK, 1.4);
    // 盔
    ctx.fillStyle = '#E8C45A';
    ctx.beginPath();
    ctx.moveTo(-10, -62); ctx.quadraticCurveTo(0, -76, 10, -62);
    ctx.lineTo(8, -59); ctx.lineTo(-8, -59); ctx.closePath(); ctx.fill();
    // 字标
    ctx.fillStyle = '#2A2018';
    ctx.font = `700 12px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(label, 0, -22);
    ctx.restore();
  }

  // 悟空（右，举手拦阻）
  ctx.save();
  ctx.translate(830, 460); ctx.scale(2.6, 2.6);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(820, 170);
  oRR(ctx, -136, -34, 272, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-52, 30); ctx.lineTo(-76, 52); ctx.lineTo(-26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('那道士不当无罪之僧', 0, -12);
  ctx.fillText('列位且慢，等老孙号令！', 0, 12);
  ctx.restore();
  // 天神话泡
  ctx.save();
  ctx.translate(330, 190);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(240,248,255,0.95)', '#3E5A7A', 2.2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(240,248,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#16304A';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('既有大圣吩咐，我等且收雨', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 340, 2.4 + (i % 3), i % 2 ? '#E4F4FF' : '#FFFFFF');
  }
}

export const art = {
  ...SQ,
  name: 'qiuyu',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...SQ.scenes,
    altar: sceneAltar,
    hold: sceneHold,
  },
};
