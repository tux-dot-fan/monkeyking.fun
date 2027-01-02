// ============================================================
//  levels/l49/art.js —— 45-1 · 求雨斗法（theme: qiuyu，基于 l48 sanqing 派生）
//  第45回：虎力大仙登坛求雨，悟空上天拦住风伯雨师
//  终点「求雨高坛」（goalKind: altar）
//  两幕：登坛求雨 / 悟空拦雨
// ============================================================
import { art as SQ, drawTaoist } from '../l48/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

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
    const y0 = topY - 10, y1 = topY - 128;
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
/* 名牌 / 气泡 / 题板 */
function namePlate49(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(12,14,20,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble49(ctx, x, y, lines2, tailX, fs, col, stroke) {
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
  ctx.strokeStyle = stroke || 'rgba(96,84,52,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = col || 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#28303A';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function caption49(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(10,12,18,0.86)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 天神（风伯 / 雨师 / 雷公 / 电母，各带法器） */
function drawSkyGod49(ctx, x, y, t, s, kind) {
  const meta = {
    wind: ['#7AD0E8', '风', '风', 'WIND'],
    rain: ['#8AA8E0', '雨', '雨', 'RAIN'],
    thunder: ['#E0A85A', '雷', '雷', 'THUNDER'],
    lightning: ['#F2E27A', '电', '电', 'LIGHTNING'],
  }[kind];
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.4 + x * 0.01) * 5);
  ctx.scale(s, s);
  // 云托
  ctx.fillStyle = 'rgba(240,246,255,0.95)';
  for (const [dx, rr] of [[-24, 13], [-6, 17], [14, 16], [30, 12]]) {
    ctx.beginPath(); ctx.arc(dx, 0, rr, 0, TAU); ctx.fill();
  }
  // 神袍（渐变 + 下摆）
  const rg = ctx.createLinearGradient(0, -46, 0, 0);
  rg.addColorStop(0, meta[0]); rg.addColorStop(1, 'rgba(40,60,90,0.9)');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-19, -34, -9, -46);
  ctx.lineTo(9, -46); ctx.quadraticCurveTo(19, -34, 15, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 腰带
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-13, -20, 26, 5);
  // 头
  sph(ctx, 0, -56, 9.4, 9.8, '#FFEEDC', '#F6D8C0', '#DCB89E', INK, 1.4);
  // 五官
  ctx.fillStyle = '#2A2018';
  ctx.beginPath(); ctx.arc(-3.4, -57, 1.6, 0, TAU); ctx.arc(3.4, -57, 1.6, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-3, -51); ctx.quadraticCurveTo(0, -49, 3, -51); ctx.stroke();
  // 金盔 + 顶珠
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-11, -63); ctx.quadraticCurveTo(0, -79, 11, -63);
  ctx.lineTo(9, -60); ctx.lineTo(-9, -60); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#FFF2C0';
  ctx.beginPath(); ctx.arc(0, -80, 3, 0, TAU); ctx.fill();
  // 头饰差异化（去掉名牌也能分人）
  if (kind === 'rain') {
    // 雨滴冠（3 滴水珠）
    ctx.fillStyle = '#8AC8F6';
    for (const dx of [-7, 0, 7]) {
      ctx.beginPath();
      ctx.moveTo(dx, -86); ctx.quadraticCurveTo(dx + 4, -78, dx, -74);
      ctx.quadraticCurveTo(dx - 4, -78, dx, -86); ctx.fill();
    }
  } else if (kind === 'thunder') {
    // 雷公嘴（鸟喙）
    ctx.fillStyle = '#E8B45A';
    ctx.beginPath();
    ctx.moveTo(0, -54); ctx.lineTo(13, -49); ctx.lineTo(0, -45); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  } else if (kind === 'lightning') {
    // 电母发髻 + 双鬓
    ctx.fillStyle = '#2A2A38';
    ctx.beginPath(); ctx.arc(0, -70, 8, Math.PI, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(-11, -60, 5, 0, TAU); ctx.arc(11, -60, 5, 0, TAU); ctx.fill();
  } else {
    // 风伯白巾（飘带）
    ctx.fillStyle = '#F2F6FA';
    ctx.beginPath(); ctx.moveTo(-12, -62); ctx.quadraticCurveTo(-26, -56, -34, -44); ctx.lineTo(-24, -44);
    ctx.quadraticCurveTo(-18, -52, -10, -58); ctx.closePath(); ctx.fill();
  }
  // 字标（胸前徽记圆 + 字）
  ctx.fillStyle = 'rgba(12,18,28,0.7)';
  ctx.beginPath(); ctx.arc(0, -30, 10, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(meta[2], 0, -29);
  // 法器
  if (kind === 'wind') {
    // 风口袋（斜背大袋 + 口吐风线）
    ctx.fillStyle = '#D8E4EE';
    ctx.beginPath(); ctx.ellipse(20, -26, 11, 15, 0.3, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = `rgba(190,236,250,${0.7 - i * 0.15})`; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(28, -34 - i * 4);
      ctx.quadraticCurveTo(40, -38 - i * 6, 46 + Math.sin(t * 3 + i) * 4, -30 - i * 5);
      ctx.stroke();
    }
  } else if (kind === 'rain') {
    // 雨盂（净瓶倒水 + 雨滴）
    ctx.fillStyle = '#CFE2F6';
    ctx.beginPath();
    ctx.moveTo(14, -30); ctx.quadraticCurveTo(24, -26, 22, -16);
    ctx.lineTo(14, -16); ctx.quadraticCurveTo(10, -24, 14, -30); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const ph = (t * 1.2 + i * 0.25) % 1;
      ctx.fillStyle = `rgba(170,216,246,${0.85 * (1 - ph * 0.7)})`;
      ctx.beginPath(); ctx.ellipse(24 + i * 5, -14 + ph * 26, 2.2, 5, 0, 0, TAU); ctx.fill();
    }
  } else if (kind === 'thunder') {
    // 锤 + 凿（交击出雷纹）
    ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(16, -14); ctx.lineTo(28, -40); ctx.stroke();
    ctx.fillStyle = '#9AA2AC';
    ctx.beginPath(); ctx.roundRect(22, -48, 16, 12, 3); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = '#D8ECFA';
    ctx.font = `700 15px ${FONT}`;
    ctx.fillText('⚡', 36, -46 + Math.sin(t * 6) * 2);
  } else {
    // 双镜（两面铜镜 + 电光）
    for (const sd of [-1, 1]) {
      ctx.fillStyle = '#F6F0C8';
      ctx.beginPath(); ctx.arc(18 * sd + (sd > 0 ? 14 : -2), -30, 7, 0, TAU); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
    }
    ctx.strokeStyle = `rgba(255,246,160,${0.85 + Math.sin(t * 7) * 0.15})`;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(26, -52); ctx.lineTo(32, -42); ctx.lineTo(24, -40); ctx.lineTo(34, -26);
    ctx.stroke();
  }
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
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
  // 渐聚的阴云（顶部）
  for (let i = 0; i < 5; i++) {
    const cx = 90 + i * 200 + Math.sin(t * 0.6 + i) * 14;
    ctx.fillStyle = `rgba(44,58,74,${0.55 + i * 0.04})`;
    for (const [dx, rr] of [[-70, 30], [-30, 42], [20, 40], [66, 28]]) {
      ctx.beginPath(); ctx.arc(cx + dx, 190 + (i % 2) * 12, rr, 0, TAU); ctx.fill();
    }
  }
  // 隐隐雷光（5 道闪电，分叉更明显）
  for (let i = 0; i < 5; i++) {
    const on = (Math.sin(t * 2.6 + i * 1.9) > 0.35);
    if (!on) continue;
    const lx = 150 + i * 165;
    ctx.save();
    ctx.strokeStyle = 'rgba(255,248,190,0.95)'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lx, 200); ctx.lineTo(lx + 16, 236); ctx.lineTo(lx - 6, 240); ctx.lineTo(lx + 18, 282);
    ctx.stroke();
    // 分叉
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(lx + 16, 236); ctx.lineTo(lx + 44, 254);
    ctx.stroke();
    ctx.restore();
  }
  // 舞台底光（把左右人物从暗部托出来）
  const bl = ctx.createLinearGradient(0, 380, 0, 470);
  bl.addColorStop(0, 'rgba(120,132,150,0)');
  bl.addColorStop(1, 'rgba(150,164,184,0.34)');
  ctx.fillStyle = bl;
  ctx.fillRect(0, 380, W, 92);
  // 远城墙（车迟国）
  ctx.fillStyle = 'rgba(40,44,52,0.9)';
  ctx.fillRect(0, 392, W, 80);
  ctx.fillStyle = 'rgba(58,62,72,0.9)';
  for (let i = 0; i < 12; i++) ctx.fillRect(i * 90, 378, 56, 16);
  // 地面
  ctx.fillStyle = '#2A2A20';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#44442E';
  ctx.fillRect(0, 470, W, 5);

  /* ---- 祈雨坛（中）+ 虎力大仙 ---- */
  drawRainAltar(ctx, 512, 470, t, 0.86);
  // 虎力大仙（坛顶香案上）
  ctx.save();
  ctx.translate(512, 344);
  drawTaoist(ctx, 0, 0, t, 1.05, 'tiger');
  ctx.restore();
  namePlate49(ctx, 512, 236, '虎力大仙 · 登坛求雨', 'TIGER TAOIST CALLS FOR RAIN', 12);
  bubble49(ctx, 498, 200, getLang() === 'zh'
    ? ['雨来！']
    : ['Come, rain!'], 512, 12, 'rgba(255,250,232,0.95)');
  // 桃木剑（手中指天）
  ctx.save();
  ctx.translate(566, 306);
  ctx.rotate(0.3 + Math.sin(t * 2) * 0.05);
  // 剑身（桃木：粗、竖直、木纹）
  const sw = ctx.createLinearGradient(-6, 0, 6, 0);
  sw.addColorStop(0, '#B4763A'); sw.addColorStop(0.5, '#D89A52'); sw.addColorStop(1, '#8A5A2A');
  ctx.fillStyle = sw;
  ctx.beginPath();
  ctx.moveTo(-7, 6); ctx.lineTo(-6, -58); ctx.lineTo(0, -74); ctx.lineTo(6, -58); ctx.lineTo(7, 6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3E2410'; ctx.lineWidth = 2; ctx.stroke();
  // 木纹
  ctx.strokeStyle = 'rgba(70,40,14,0.55)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(-2, -56); ctx.moveTo(2, -8); ctx.lineTo(2, -48); ctx.stroke();
  // 护手 + 剑柄 + 红穗
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-13, 4, 26, 7);
  ctx.strokeStyle = '#7A5E14'; ctx.lineWidth = 1.4; ctx.strokeRect(-13, 4, 26, 7);
  ctx.strokeStyle = '#6A3E1E'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 12); ctx.lineTo(0, 34); ctx.stroke();
  ctx.strokeStyle = '#C8302A'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-4 + i * 4, 34);
    ctx.quadraticCurveTo(-8 + i * 5 + Math.sin(t * 4 + i) * 4, 48, -6 + i * 5, 60);
    ctx.stroke();
  }
  // 符纸（绕剑飘）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.8 + i * 0.33) % 1;
    ctx.save();
    ctx.translate(Math.sin(t * 3 + i) * 16, -20 - ph * 60);
    ctx.rotate(Math.sin(t * 4 + i) * 0.5);
    ctx.fillStyle = `rgba(246,224,140,${0.9 * (1 - ph * 0.6)})`;
    ctx.fillRect(-7, -10, 14, 20);
    ctx.strokeStyle = '#C8302A'; ctx.lineWidth = 1.4;
    ctx.strokeRect(-7, -10, 14, 20);
    ctx.restore();
  }
  ctx.restore();

  /* ---- 车迟国王（左，观坛） ---- */
  // 背光
  const kg2 = ctx.createRadialGradient(150, 420, 8, 150, 420, 130);
  kg2.addColorStop(0, 'rgba(255,232,180,0.34)');
  kg2.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = kg2;
  ctx.beginPath(); ctx.arc(150, 420, 130, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(150, 464);
  ctx.scale(1.46, 1.46);
  const pk = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pk.hero = { body: 'taizong' };
  drawHeroBody(ctx, pk, t);
  ctx.restore();
  namePlate49(ctx, 152, 320, '车迟国王 · 观坛', 'THE KING WATCHES', 11);
  bubble49(ctx, 258, 286, getLang() === 'zh'
    ? ['你说是神僧，', '敢与国师赌一场？']
    : ['If you are holy monks,', 'then wager against my preceptor!'], 150, 10);

  /* ---- 悟空（右，冷笑旁观） ---- */
  const mg = ctx.createRadialGradient(834, 410, 8, 834, 410, 140);
  mg.addColorStop(0, 'rgba(255,228,170,0.36)');
  mg.addColorStop(1, 'rgba(255,214,140,0)');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(834, 410, 140, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(834, 464);
  ctx.scale(1.52, 1.52);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate49(ctx, 834, 306, '孙悟空 · 冷笑旁观', 'WUKONG SCOFFS', 11);
  bubble49(ctx, 886, 250, getLang() === 'zh'
    ? ['我上去看看。']
    : ['Let me go up and look.'], 834, 11);

  caption49(ctx, 500, '祈雨坛上五色旗 · 虎力大仙执剑念咒，半空阴云渐聚', 'Five-colour flags on the rain altar — clouds gather as the Taoist chants');

  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 180 + ph * 220, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：悟空拦雨 ---------------- */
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
    ctx.fillStyle = `rgba(226,236,248,${0.14 + i * 0.06})`;
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      ctx.ellipse(100 + k * 210 + i * 40, 386 + i * 34 + Math.sin(t * 0.9 + k) * 6, 120, 28, 0, 0, TAU);
      ctx.fill();
    }
  }

  /* ---- 四位天神（左中，被悟空拦住） ---- */
  const gods = [[152, 344, 'wind', '风伯', 'LORD OF WIND'], [310, 350, 'rain', '雨师', 'MASTER OF RAIN'], [468, 344, 'thunder', '雷公', 'DUKE OF THUNDER'], [624, 350, 'lightning', '电母', 'MOTHER OF LIGHTNING']];
  for (const [gx, gy, kind, zh, en] of gods) {
    drawSkyGod49(ctx, gx, gy, t, 1.06, kind);
    namePlate49(ctx, gx, gy - 100, zh, en, 11);
  }
  bubble49(ctx, 330, 206, getLang() === 'zh'
    ? ['既有大圣吩咐，我等且收雨。']
    : ['At the Great Sage’s word, we hold the rain back.'], 310, 11, 'rgba(240,248,255,0.95)', 'rgba(62,90,122,0.85)');

  /* ---- 悟空（右，横棒拦在四神之前） ---- */
  // 横持金箍棒（拦截线）
  ctx.save();
  ctx.translate(0, Math.sin(t * 1.6) * 3);
  const sg = ctx.createLinearGradient(0, 300, 0, 316);
  sg.addColorStop(0, '#FFE27A'); sg.addColorStop(0.5, '#F2C440'); sg.addColorStop(1, '#B8862A');
  ctx.fillStyle = sg;
  ctx.fillRect(688, 300, 250, 15);
  ctx.strokeStyle = '#5E4210'; ctx.lineWidth = 2.4; ctx.strokeRect(688, 300, 250, 15);
  for (const ex of [688, 906]) {
    ctx.fillStyle = '#D8402E';
    ctx.fillRect(ex, 296, 32, 23);
    ctx.strokeStyle = '#6A1A12'; ctx.lineWidth = 2; ctx.strokeRect(ex, 296, 32, 23);
  }
  ctx.restore();
  ctx.save();
  ctx.translate(820, 344);
  ctx.scale(1.28, 1.28);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate49(ctx, 820, 226, '孙悟空', 'WUKONG', 12);
  bubble49(ctx, 826, 196, getLang() === 'zh'
    ? ['且莫下雨，听我号令！']
    : ['Hold the rain — wait for my word!'], 820, 11);

  caption49(ctx, 372, '悟空拦住风伯雨师雷公电母 · 坛上太阳越发明亮，一滴雨也没下', 'Wukong holds the four deities — the sun shines brighter, not a drop falls');

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 190 + ph * 180, 2.6 + (i % 3), i % 2 ? '#E4F4FF' : '#FFFFFF');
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
