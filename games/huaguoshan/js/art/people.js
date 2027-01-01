// ============================================================
//  art/people.js —— 猴子、老猴、土地公、龟丞相、对话气泡
// ============================================================
import { sph, TAU, FONT, INK, SKIN, rr, oEllipse, oCircle, oRR } from './core.js';

function drawKidArt(ctx, x, feetY, sc, t, phase, cheer) {
  ctx.save();
  ctx.translate(x, feetY);
  ctx.scale(sc, sc);
  const bounce = Math.abs(Math.sin(t * 3 + phase)) * (cheer ? 4.5 : 1.6);
  ctx.translate(0, -bounce);
  // 尾巴
  ctx.lineCap = 'round';
  for (const [col, lw] of [[INK, 4], ['#C08A50', 2]]) {
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(-5, -9);
    ctx.quadraticCurveTo(-13, -11, -11, -18 + Math.sin(t * 5 + phase) * 2.5);
    ctx.stroke();
  }
  // 身体
  sph(ctx, 0, -9.5, 6.6, 7.2, '#D9A165', '#B07A44', '#7A4E24', INK, 1.2);
  sph(ctx, 0.4, -8.4, 3.6, 4.2, '#FFE9C9', '#EBC48F', '#C99A66', null, 0);
  // 胳膊（举起来欢呼 / 垂下摆动）
  const armA = cheer ? -1.9 + Math.sin(t * 9 + phase) * 0.35 : 0.5 + Math.sin(t * 2.4 + phase) * 0.4;
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(side * 5.4, -12.5);
    ctx.rotate(side * armA * 0.8 + side * 0.3);
    oRR(ctx, -1.7, -0.8, 3.4, 8.6, 1.7, '#B07A44', INK, 1);
    ctx.restore();
  }
  // 头
  sph(ctx, -6.6, -18.6, 2.6, 2.6, '#D9A165', '#B07A44', '#7A4E24', INK, 1);
  sph(ctx, 7.2, -18.6, 2.6, 2.6, '#D9A165', '#B07A44', '#7A4E24', INK, 1);
  sph(ctx, 0.4, -18, 7.6, 7.6, '#E0AC70', '#B07A44', '#6B4320', INK, 1.3);
  ctx.beginPath();
  ctx.ellipse(1.4, -17.2, 5.2, 5.4, 0, 0, TAU);
  ctx.fillStyle = SKIN;
  ctx.fill();
  // 眼睛
  ctx.fillStyle = '#2B1A0E';
  ctx.beginPath();
  ctx.arc(0.4, -18.2, 1.15, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(3.8, -18.2, 1.15, 0, TAU);
  ctx.fill();
  // 嘴（欢呼时张大）
  ctx.fillStyle = cheer ? '#8A3A2A' : 'rgba(0,0,0,0)';
  if (cheer) {
    ctx.beginPath();
    ctx.ellipse(2.2, -14.4, 2, 1.5, 0, 0, TAU);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#8A4B2A';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(2, -15.6, 1.6, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
  ctx.restore();
}

function drawElderArt(ctx, x, feetY, t, phase) {
  ctx.save();
  ctx.translate(x, feetY);
  // 拐杖
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.4;
  ctx.lineCap = 'round';
  if (true) {
    const wob = Math.sin(t * 1.6 + phase) * 1.5;
    ctx.beginPath();
    ctx.moveTo(11, 1);
    ctx.lineTo(9 + wob, -34);
    ctx.stroke();
    ctx.strokeStyle = '#A9763C';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(11, 1);
    ctx.lineTo(9 + wob, -34);
    ctx.stroke();
  }
  // 身体（佝偻）
  ctx.save();
  ctx.rotate(0.12 + Math.sin(t * 1.4 + phase) * 0.03);
  sph(ctx, 0, -13, 8.4, 9.6, '#C6B094', '#9C8367', '#5E4C38', INK, 1.3);
  sph(ctx, -1, -11, 5, 5.6, '#FBF1E2', '#E4D3BC', '#B39A78', null, 0);
  // 头
  sph(ctx, 2, -27, 7.8, 7.8, '#C6B094', '#9C8367', '#5E4C38', INK, 1.3);
  ctx.beginPath();
  ctx.ellipse(3.4, -26, 5.2, 5.4, 0, 0, TAU);
  ctx.fillStyle = SKIN;
  ctx.fill();
  // 白眉白须
  ctx.strokeStyle = '#F4F1E8';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-1, -30.4);
  ctx.quadraticCurveTo(1, -32.4, 3, -30.6);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(3, -22.6);
  ctx.quadraticCurveTo(4, -14, 1 + Math.sin(t * 2 + phase), -6);
  ctx.stroke();
  // 眼睛（笑眯眯）
  ctx.strokeStyle = '#2B1A0E';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(1.2, -26.6, 1.8, 1.15 * Math.PI, 1.85 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(4.8, -26.6, 1.8, 1.15 * Math.PI, 1.85 * Math.PI);
  ctx.stroke();
  // 挥手
  const wave = Math.sin(t * 6 + phase) * 0.5;
  ctx.save();
  ctx.translate(-7, -19);
  ctx.rotate(-1.1 + wave);
  oRR(ctx, -1.7, 0, 3.4, 10, 1.7, '#9C8367', INK, 1);
  ctx.restore();
  ctx.restore();
  ctx.restore();
}

function drawTudiArt(ctx, x, feetY, t, phase) {
  ctx.save();
  ctx.translate(x, feetY);
  const nod = Math.sin(t * 2 + phase) * 0.06;
  // 木杖
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-12, 1);
  ctx.lineTo(-13, -30);
  ctx.stroke();
  ctx.strokeStyle = '#B98A4E';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-12, 1);
  ctx.lineTo(-13, -30);
  ctx.stroke();
  // 袍子
  ctx.beginPath();
  ctx.moveTo(-7, 0);
  ctx.quadraticCurveTo(-9, -16, -5, -22);
  ctx.lineTo(6, -22);
  ctx.quadraticCurveTo(10, -15, 8, 0);
  ctx.closePath();
  ctx.fillStyle = '#C8A24A';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.3;
  ctx.stroke();
  // 腰带
  oRR(ctx, -7.4, -14, 15, 3.6, 1.8, '#8A3A2A', INK, 1);
  // 头
  ctx.save();
  ctx.translate(0, -22);
  ctx.rotate(nod);
  oCircle(ctx, 0, -7, 6.6, SKIN, INK, 1.2);
  // 白须
  ctx.fillStyle = '#F4F1E8';
  ctx.beginPath();
  ctx.moveTo(-4, -4.6);
  ctx.quadraticCurveTo(0, -6.4, 4, -4.6);
  ctx.quadraticCurveTo(2.4, 5, 0, 6.4);
  ctx.quadraticCurveTo(-2.4, 5, -4, -4.6);
  ctx.closePath();
  ctx.fill();
  // 帽子
  oRR(ctx, -8, -16.5, 16, 4.6, 2, '#3C3A46', INK, 1);
  oRR(ctx, -4.6, -21, 9.2, 6, 2, '#4A4856', INK, 1);
  // 眼睛
  ctx.fillStyle = '#2B1A0E';
  ctx.beginPath();
  ctx.arc(-2.4, -8.6, 1.1, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(2.4, -8.6, 1.1, 0, TAU);
  ctx.fill();
  ctx.restore();
  ctx.restore();
}

function drawTurtleArt(ctx, x, feetY, t, phase) {
  const bob = Math.sin(t * 1.8 + phase) * 2;
  const nod = Math.sin(t * 1.5 + phase) * 0.08;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath();
  ctx.ellipse(0, 1, 20, 6, 0, 0, TAU);
  ctx.fill();
  ctx.translate(0, bob);
  for (const sx of [-1, 1]) {
    ctx.fillStyle = '#3E9A6B';
    ctx.beginPath();
    ctx.ellipse(sx * 12, -3 + Math.sin(t * 2 + sx) * 1.2, 8, 5, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    ctx.stroke();
  }
  const g = ctx.createRadialGradient(-6, -26, 3, 0, -20, 26);
  g.addColorStop(0, '#7ED8A4');
  g.addColorStop(1, '#2C7C58');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, -18, 21, 17, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(8,54,36,0.45)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(0, -18, 9, 7, 0, 0, TAU);
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 9, -18 + Math.sin(a) * 7);
    ctx.lineTo(Math.cos(a) * 19, -18 + Math.sin(a) * 15);
    ctx.stroke();
  }
  // 头（会点头）
  ctx.save();
  ctx.translate(21, -26);
  ctx.rotate(nod);
  ctx.fillStyle = '#5FC48C';
  ctx.beginPath();
  ctx.ellipse(4, 0, 11, 9, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(6, -3, 2.6, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#1E2A22';
  ctx.beginPath();
  ctx.arc(6.8, -3, 1.3, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = '#F4F7F9';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(4 + i * 3, 5);
    ctx.quadraticCurveTo(6 + i * 4, 12, 2 + i * 5, 16);
    ctx.stroke();
  }
  ctx.restore();
  // 拐杖
  ctx.strokeStyle = '#8A5A2B';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-24, -2);
  ctx.lineTo(-20, -30);
  ctx.stroke();
  // 官帽
  ctx.fillStyle = '#2C4E7A';
  rr(ctx, 14, -40, 24, 8, 3);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = '#E8C24A';
  ctx.beginPath();
  ctx.arc(26, -40, 2.4, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawSpeechBubble(ctx, cx, topY, text, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = `600 13px ${FONT}`;
  const maxW = 210;
  const words = /[\u4e00-\u9fff]/.test(text) ? Array.from(text) : text.split(' ');
  const sep = /[\u4e00-\u9fff]/.test(text) ? '' : ' ';
  const lines = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? cur + sep + w : w;
    if (ctx.measureText(next).width > maxW && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = next;
    }
  }
  if (cur) lines.push(cur);
  let wmax = 0;
  for (const l of lines) wmax = Math.max(wmax, ctx.measureText(l).width);
  const bw = wmax + 20;
  const bh = lines.length * 17 + 14;
  const bx = cx - bw / 2;
  const by = topY - bh - 10;

  ctx.fillStyle = 'rgba(20,16,10,0.28)';
  rr(ctx, bx + 2, by + 3, bw, bh, 10);
  ctx.fill();
  ctx.fillStyle = '#FFF8E6';
  rr(ctx, bx, by, bw, bh, 10);
  ctx.fill();
  ctx.strokeStyle = '#B98A4E';
  ctx.lineWidth = 2;
  rr(ctx, bx, by, bw, bh, 10);
  ctx.stroke();
  // 小尾巴
  ctx.beginPath();
  ctx.moveTo(cx - 7, by + bh - 1);
  ctx.lineTo(cx, by + bh + 9);
  ctx.lineTo(cx + 7, by + bh - 1);
  ctx.closePath();
  ctx.fillStyle = '#FFF8E6';
  ctx.fill();
  ctx.strokeStyle = '#B98A4E';
  ctx.beginPath();
  ctx.moveTo(cx - 7, by + bh - 1);
  ctx.lineTo(cx, by + bh + 9);
  ctx.lineTo(cx + 7, by + bh - 1);
  ctx.stroke();

  ctx.fillStyle = '#3A2A14';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  lines.forEach((l, i) => ctx.fillText(l, cx, by + 12 + i * 17));
  ctx.restore();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}


export { drawKidArt, drawElderArt, drawTudiArt, drawTurtleArt, drawSpeechBubble };

/* ---------- 樵夫（指路） ---------- */
function drawWoodcutterArt(ctx, x, feetY, t, phase) {
  const bob = Math.sin(t * 1.6 + phase) * 1.2;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath();
  ctx.ellipse(0, 1, 15, 4.5, 0, 0, TAU);
  ctx.fill();
  ctx.translate(0, bob);
  // 腿
  oRR(ctx, -8, -22, 6.5, 22, 3, '#4E5D6E', INK, 1.3);
  oRR(ctx, 2, -22, 6.5, 22, 3, '#4E5D6E', INK, 1.3);
  // 短褂
  oRR(ctx, -13, -54, 26, 34, 8, '#7E8A6E', INK, 1.6);
  // 束腰
  oRR(ctx, -14, -36, 28, 6, 3, '#8A6A3A', INK, 1.1);
  // 头 + 斗笠
  sph(ctx, 0, -66, 10.5, 10.5, '#FFF3DC', '#F0CFA6', '#C39A6C', INK, 1.6);
  ctx.fillStyle = '#B98A4A';
  ctx.beginPath();
  ctx.moveTo(-21, -72);
  ctx.lineTo(0, -94);
  ctx.lineTo(21, -72);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(80,56,24,0.5)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-14, -78);
  ctx.lineTo(14, -78);
  ctx.stroke();
  // 指路的手（朝右）
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(9, -46);
  ctx.lineTo(34, -56 + Math.sin(t * 3 + phase) * 2.5);
  ctx.stroke();
  ctx.strokeStyle = '#F0CFA6';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(12, -47);
  ctx.lineTo(33, -56 + Math.sin(t * 3 + phase) * 2.5);
  ctx.stroke();
  // 柴担与斧
  ctx.strokeStyle = '#7A5A30';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-18, -8);
  ctx.lineTo(-26, -56);
  ctx.stroke();
  ctx.fillStyle = '#C8D2DA';
  ctx.beginPath();
  ctx.moveTo(-26, -56);
  ctx.lineTo(-42, -52);
  ctx.lineTo(-38, -38);
  ctx.lineTo(-24, -42);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();
}

/* ---------- 菩提祖师（白须道袍） ---------- */
function drawSageArt(ctx, x, feetY, t, phase) {
  const bob = Math.sin(t * 1.4 + phase) * 1.4;
  const nod = Math.sin(t * 1.1 + phase) * 0.06;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 1, 17, 5, 0, 0, TAU);
  ctx.fill();
  ctx.translate(0, bob);
  // 道袍（有体积的渐变）
  const rg = ctx.createLinearGradient(-18, -70, 18, 0);
  rg.addColorStop(0, '#FBFBF6');
  rg.addColorStop(0.55, '#E4E6E0');
  rg.addColorStop(1, '#B9C0BC');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-18, 0);
  ctx.quadraticCurveTo(-22, -52, -9, -66);
  ctx.lineTo(9, -66);
  ctx.quadraticCurveTo(22, -52, 18, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // 交领
  ctx.strokeStyle = '#9AA6B4';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-4, -64);
  ctx.lineTo(4, -40);
  ctx.lineTo(-2, -18);
  ctx.stroke();
  // 腰带
  oRR(ctx, -19, -34, 38, 6, 3, '#8E9BB0', INK, 1.1);
  // 头
  ctx.save();
  ctx.translate(0, -74);
  ctx.rotate(nod);
  sph(ctx, 0, 0, 11, 11, '#FFF6E6', '#F4DABC', '#C49F78', INK, 1.5);
  // 发髻
  ctx.fillStyle = '#E8ECEF';
  ctx.beginPath();
  ctx.arc(0, -11, 6.5, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  // 白须（渐变让它有厚度）
  const bg2 = ctx.createLinearGradient(0, 2, 0, 34);
  bg2.addColorStop(0, '#FFFFFF');
  bg2.addColorStop(1, '#C9D4DC');
  ctx.fillStyle = bg2;
  ctx.beginPath();
  ctx.moveTo(-9, 4);
  ctx.quadraticCurveTo(0, 40, 9, 4);
  ctx.quadraticCurveTo(0, 10, -9, 4);
  ctx.closePath();
  ctx.fill();
  // 长眉
  ctx.strokeStyle = '#F0F4F8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-7, -4); ctx.quadraticCurveTo(-14, 4, -11, 12);
  ctx.moveTo(7, -4); ctx.quadraticCurveTo(14, 4, 11, 12);
  ctx.stroke();
  // 眼
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-5, -1); ctx.quadraticCurveTo(-3, -3, -1, -1);
  ctx.moveTo(1, -1); ctx.quadraticCurveTo(3, -3, 5, -1);
  ctx.stroke();
  ctx.restore();
  // 拂尘
  ctx.strokeStyle = '#8A6A3A';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(15, -52);
  ctx.lineTo(23, -14);
  ctx.stroke();
  ctx.strokeStyle = '#F2F6FA';
  ctx.lineWidth = 1.6;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(23, -14);
    ctx.quadraticCurveTo(27 + i * 4, -2, 25 + i * 5 + Math.sin(t * 2 + i) * 2, 10);
    ctx.stroke();
  }
  ctx.restore();
}


/* ============================================================
   四海龙王（龙王立绘：龙首 + 龙角 + 长须 + 鳞袍 + 王冠）
   pal 由 variant 决定：东海青、南海赤、西海白、北海玄
   ============================================================ */
const DRAGON_PAL = {
  dragonking:   { robe: '#2F7F6E', robe2: '#1D5A4E', trim: '#F2C14E', scale: '#57A894', beard: '#E8F6EF', horn: '#E8D7A8' }, // 东海 · 青
  dragonking_s: { robe: '#A63A2E', robe2: '#7A241C', trim: '#F2C14E', scale: '#D2685A', beard: '#FFEDE4', horn: '#F0DCC0' }, // 南海 · 赤
  dragonking_w: { robe: '#D8DEE4', robe2: '#A8B2BC', trim: '#F2C14E', scale: '#F2F6FA', beard: '#FFFFFF', horn: '#EFE3C8' }, // 西海 · 白
  dragonking_n: { robe: '#2B3556', robe2: '#1B2340', trim: '#E8C15A', scale: '#4A5880', beard: '#DCE4F6', horn: '#D8D2B8' }, // 北海 · 玄
};

function drawDragonKingArt(ctx, x, feetY, t, phase, pal) {
  const P = pal || DRAGON_PAL.dragonking;
  const bob = Math.sin(t * 1.3 + phase) * 1.6;
  const sway = Math.sin(t * 1.0 + phase) * 0.05;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 1, 20, 5.5, 0, 0, TAU);
  ctx.fill();
  ctx.translate(0, bob);

  // 袍（钟形，下摆微摆）
  const rg = ctx.createLinearGradient(-20, -74, 20, 0);
  rg.addColorStop(0, P.robe);
  rg.addColorStop(1, P.robe2);
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-22 + sway * 6, 0);
  ctx.quadraticCurveTo(-24, -50, -10, -68);
  ctx.lineTo(10, -68);
  ctx.quadraticCurveTo(24, -50, 22 - sway * 6, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 鳞纹
  ctx.strokeStyle = P.scale;
  ctx.lineWidth = 1.1;
  ctx.globalAlpha = 0.75;
  for (let r = 0; r < 4; r++) {
    for (let c = -2; c <= 2; c++) {
      const yy = -14 - r * 13;
      const xx = c * 9 + (r % 2 ? 4.5 : 0);
      ctx.beginPath();
      ctx.arc(xx, yy, 4.6, 0.12 * Math.PI, 0.88 * Math.PI);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;

  // 腰带 + 玉扣
  oRR(ctx, -22, -40, 44, 7, 3, P.trim, INK, 1.1);
  oCircle(ctx, 0, -36.5, 3.4, '#FFF3C4', INK, 1);

  // 领口交领
  ctx.strokeStyle = P.trim;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-6, -66);
  ctx.lineTo(0, -52);
  ctx.lineTo(6, -66);
  ctx.stroke();

  // 袖 + 手（拱手）
  for (const sd of [-1, 1]) {
    ctx.save();
    ctx.translate(sd * 17, -52);
    ctx.rotate(sd * 0.5);
    oRR(ctx, -5, -4, 10, 22, 5, P.robe2, INK, 1.2);
    ctx.restore();
  }
  oCircle(ctx, 0, -34, 5.2, '#F6D8B4', INK, 1.1);

  // 头（龙首）
  ctx.save();
  ctx.translate(0, -72);
  ctx.rotate(sway * 0.8);
  // 角（鹿角状龙角）
  ctx.strokeStyle = P.horn;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 7, -8);
    ctx.quadraticCurveTo(sd * 12, -20, sd * 9, -27);
    ctx.moveTo(sd * 10, -18);
    ctx.quadraticCurveTo(sd * 16, -21, sd * 17, -25);
    ctx.stroke();
  }
  // 头骨 + 长吻
  sph(ctx, 0, 0, 12, 10.5, P.scale, P.robe, P.robe2, INK, 1.5);
  sph(ctx, 3, 4.5, 10.5, 6.2, P.scale, P.robe, P.robe2, INK, 1.3);
  // 鼻孔
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(8.5, 3.5, 1.1, 0, TAU);
  ctx.arc(11.5, 3.5, 1.1, 0, TAU);
  ctx.fill();
  // 眼（金瞳）
  oCircle(ctx, -1, -2.5, 3.4, '#FFF7E0', INK, 1.2);
  ctx.fillStyle = '#E8A020';
  ctx.beginPath();
  ctx.arc(-0.6, -2.4, 1.9, 0, TAU);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(-0.4, -2.4, 0.9, 0, TAU);
  ctx.fill();
  // 眉（白长眉）
  ctx.strokeStyle = P.beard;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-6, -7);
  ctx.quadraticCurveTo(-1, -11, 5, -8);
  ctx.stroke();
  // 长须（飘动）
  const wv = Math.sin(t * 2 + phase) * 2.2;
  ctx.strokeStyle = P.beard;
  ctx.lineWidth = 1.8;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(4 + i * 4, 8);
    ctx.quadraticCurveTo(6 + i * 5 + wv, 20, 2 + i * 6 + wv * 1.6, 32);
    ctx.stroke();
  }
  // 两根龙须（长而弯）
  ctx.strokeStyle = P.trim;
  ctx.lineWidth = 1.6;
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 12, 2);
    ctx.quadraticCurveTo(sd * 22 + wv, -2 + sd * 2, sd * 26 + wv * 1.4, 8);
    ctx.stroke();
  }
  // 王冠
  ctx.fillStyle = P.trim;
  ctx.beginPath();
  ctx.moveTo(-10, -8.5);
  ctx.lineTo(-8, -17);
  ctx.lineTo(-3, -12);
  ctx.lineTo(0, -19);
  ctx.lineTo(3, -12);
  ctx.lineTo(8, -17);
  ctx.lineTo(10, -8.5);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  oCircle(ctx, 0, -13, 2.2, '#E4572E', INK, 1);
  ctx.restore();

  ctx.restore();
}


/* ============================================================
   六大魔王（第三回 · 七圣结拜的六位兄长）
   kind: niu 牛魔王 / jiao 蛟魔王 / peng 鹏魔王 / shituo 狮驼王 / mihou 猕猴王 / yurong 禺狨王
   ============================================================ */
const DEMON_KINGS = {
  niu:    { fur: '#4A3B33', fur2: '#2E2521', face: '#C8A98A', trim: '#E8C15A', robe: '#7B2F25', robe2: '#4E1C16', band: '#F2B33D' }, // 牛魔王：黑牛 + 赤金甲
  jiao:   { fur: '#1F6B7A', fur2: '#124A57', face: '#9FD8E0', trim: '#D8E86A', robe: '#0F5A6E', robe2: '#0A3E4E', band: '#8CE0E8' }, // 蛟魔王：青蛟 + 水色甲
  peng:   { fur: '#6B4A2A', fur2: '#3F2A16', face: '#F2D28A', trim: '#F2C14E', robe: '#8A5A1E', robe2: '#5A3A10', band: '#FFE08A' }, // 鹏魔王：金翅大鹏
  shituo: { fur: '#8A6A3A', fur2: '#5A4322', face: '#E8C79A', trim: '#E8B84A', robe: '#6A4B22', robe2: '#43301A', band: '#FFD98A' }, // 狮驼王：狮鬃
  mihou:  { fur: '#6E4A30', fur2: '#452D1C', face: '#E2B98F', trim: '#BFC8D2', robe: '#3E4A5A', robe2: '#26303C', band: '#9FB4C8' }, // 猕猴王：灰蓝甲
  yurong: { fur: '#C8922E', fur2: '#8A5E17', face: '#F6E1B4', trim: '#FFE27A', robe: '#A8681E', robe2: '#6E4210', band: '#FFE9A8' }, // 禺狨王：金丝猴
};

function drawDemonKingArt(ctx, x, feetY, t, phase, kind) {
  const P = DEMON_KINGS[kind] || DEMON_KINGS.niu;
  const bob = Math.sin(t * 1.25 + phase) * 1.7;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 1, 21, 5.6, 0, 0, TAU);
  ctx.fill();
  ctx.translate(0, bob);

  /* ---- 背后的翅 / 鬃毛 / 尾（按种类） ---- */
  if (kind === 'peng') {
    // 展开一半的金翅
    for (const sd of [-1, 1]) {
      ctx.save();
      ctx.translate(sd * 9, -52);
      ctx.rotate(sd * (0.5 + Math.sin(t * 1.6 + phase) * 0.05));
      const wg = ctx.createLinearGradient(0, 0, sd * 30, -18);
      wg.addColorStop(0, '#C98A2A');
      wg.addColorStop(1, '#7A4E12');
      ctx.fillStyle = wg;
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.quadraticCurveTo(sd * 20, -22, sd * 34, -12);
      ctx.quadraticCurveTo(sd * 24, -6, sd * 30, 2);
      ctx.quadraticCurveTo(sd * 16, 4, sd * 20, 14);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.restore();
    }
  }
  if (kind === 'jiao') {
    // 蛟尾（从身后伸出）
    ctx.strokeStyle = P.fur2; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-12, -8);
    ctx.quadraticCurveTo(-30, -6 + Math.sin(t * 2 + phase) * 4, -34, -24 + Math.sin(t * 2 + phase) * 6);
    ctx.stroke();
    ctx.strokeStyle = P.fur; ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(-12, -8);
    ctx.quadraticCurveTo(-30, -6 + Math.sin(t * 2 + phase) * 4, -34, -24 + Math.sin(t * 2 + phase) * 6);
    ctx.stroke();
  }
  if (kind === 'shituo') {
    // 狮鬃
    ctx.fillStyle = P.fur2;
    for (let i = -7; i <= 7; i++) {
      const a = (i / 7) * Math.PI * 0.92 - Math.PI / 2;
      const rr0 = 15 + Math.sin(t * 1.5 + i + phase) * 1.2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 10, -70 + Math.sin(a) * 10);
      ctx.lineTo(Math.cos(a) * (rr0 + 9), -70 + Math.sin(a) * (rr0 + 9) - 2);
      ctx.lineTo(Math.cos(a + 0.2) * 11, -70 + Math.sin(a + 0.2) * 11);
      ctx.closePath();
      ctx.fill();
    }
  }
  if (kind === 'yurong') {
    // 金丝披肩毛
    ctx.strokeStyle = P.fur; ctx.lineWidth = 2; ctx.lineCap = 'round';
    for (let i = -5; i <= 5; i++) {
      const sx = i * 4.2;
      ctx.beginPath();
      ctx.moveTo(sx, -62);
      ctx.quadraticCurveTo(sx + i * 0.8, -52 + Math.sin(t * 2 + i) * 1.2, sx + i * 1.1 + Math.sin(t * 2 + phase + i) * 1.5, -40);
      ctx.stroke();
    }
  }

  /* ---- 袍 / 甲身 ---- */
  const rg = ctx.createLinearGradient(-20, -72, 20, 0);
  rg.addColorStop(0, P.robe);
  rg.addColorStop(1, P.robe2);
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-22, 0);
  ctx.quadraticCurveTo(-25, -46, -12, -64);
  ctx.lineTo(12, -64);
  ctx.quadraticCurveTo(25, -46, 22, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 腰带 + 护肩甲片
  oRR(ctx, -20, -38, 40, 7, 3, P.trim, INK, 1.1);
  oCircle(ctx, 0, -34.5, 3.2, '#FFF3C4', INK, 1);
  for (const sd of [-1, 1]) {
    ctx.save();
    ctx.translate(sd * 16, -60);
    ctx.rotate(sd * 0.35);
    oRR(ctx, -8, -5, 16, 12, 4, P.trim, INK, 1.2);
    ctx.restore();
  }
  // 胸前交叉甲绦
  ctx.strokeStyle = P.trim; ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-7, -62); ctx.lineTo(0, -46); ctx.lineTo(7, -62);
  ctx.stroke();
  // 手（拱手/抱拳）
  for (const sd of [-1, 1]) {
    ctx.save();
    ctx.translate(sd * 12, -44);
    ctx.rotate(sd * 0.6);
    oRR(ctx, -4.6, -3, 9.2, 20, 4.6, P.robe2, INK, 1.2);
    ctx.restore();
  }
  oCircle(ctx, 0, -32, 5.4, P.face, INK, 1.2);

  /* ---- 头（按种类） ---- */
  ctx.save();
  ctx.translate(0, -74);
  ctx.rotate(Math.sin(t * 1.1 + phase) * 0.05);

  if (kind === 'niu') {
    // 牛：大弯角 + 方吻 + 鼻环
    ctx.strokeStyle = '#E8D7A8'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sd * 8, -6);
      ctx.quadraticCurveTo(sd * 20, -12, sd * 15, -22);
      ctx.stroke();
    }
    sph(ctx, 0, 0, 12.5, 11, P.fur, P.fur2, '#1B1411', INK, 1.5);
    sph(ctx, 4, 6, 9, 6.4, P.face, '#D8B79A', '#9A7A5C', INK, 1.3);  // 牛吻
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(8, 5.2, 1.2, 0, TAU); ctx.arc(11, 5.2, 1.2, 0, TAU); ctx.fill();
    // 鼻环
    ctx.strokeStyle = P.band; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(9.5, 9.4, 2.6, 0, TAU); ctx.stroke();
    // 眼
    oCircle(ctx, -2, -2, 3.2, '#FFF6DF', INK, 1.2);
    ctx.fillStyle = '#B42222'; ctx.beginPath(); ctx.arc(-1.6, -2, 1.7, 0, TAU); ctx.fill();
    // 耳
    sph(ctx, -12, -1, 4, 2.6, P.fur, P.fur2, P.fur, INK, 1.1);
    // 髻
    ctx.fillStyle = P.fur2; ctx.beginPath(); ctx.arc(0, -11, 4.4, 0, TAU); ctx.fill();
    ctx.strokeStyle = P.band; ctx.lineWidth = 1.4; ctx.stroke();
  } else if (kind === 'jiao') {
    // 蛟：龙角 + 长吻 + 颊鳍
    ctx.strokeStyle = P.band; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sd * 7, -7);
      ctx.quadraticCurveTo(sd * 13, -16, sd * 10, -23);
      ctx.moveTo(sd * 10, -15);
      ctx.quadraticCurveTo(sd * 16, -18, sd * 17, -22);
      ctx.stroke();
    }
    // 颊鳍
    ctx.fillStyle = P.fur2;
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sd * 10, -2);
      ctx.quadraticCurveTo(sd * 20, -4, sd * 16, 6);
      ctx.quadraticCurveTo(sd * 13, 2, sd * 10, 4);
      ctx.closePath(); ctx.fill();
    }
    sph(ctx, 0, 0, 11.5, 10, P.fur, P.fur2, '#0A2E36', INK, 1.5);
    sph(ctx, 3.5, 5, 9.4, 5.6, P.face, '#7FC4CE', '#4A8A96', INK, 1.2);
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(8, 4.2, 1.1, 0, TAU); ctx.arc(11, 4.2, 1.1, 0, TAU); ctx.fill();
    oCircle(ctx, -1.5, -2.4, 3.2, '#FFFBE8', INK, 1.2);
    ctx.fillStyle = '#1F8A4C'; ctx.beginPath(); ctx.arc(-1, -2.4, 1.8, 0, TAU); ctx.fill();
    // 长须
    ctx.strokeStyle = P.band; ctx.lineWidth = 1.2;
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sd * 10, 6);
      ctx.quadraticCurveTo(sd * 20 + Math.sin(t * 2 + phase) * 2, 8, sd * 24 + Math.sin(t * 2 + phase) * 3, 16);
      ctx.stroke();
    }
  } else if (kind === 'peng') {
    // 鹏：鹰喙 + 凤翎冠
    sph(ctx, 0, 0, 11.5, 11, P.fur, P.fur2, '#2A1B0C', INK, 1.5);
    // 凤翎
    ctx.strokeStyle = P.band; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 4, -9);
      ctx.quadraticCurveTo(i * 8 + Math.sin(t * 2 + phase + i) * 2, -20, i * 6 + Math.sin(t * 2 + phase + i) * 3, -28);
      ctx.stroke();
    }
    // 喙
    ctx.fillStyle = '#F2B33D';
    ctx.beginPath();
    ctx.moveTo(7, 0.5); ctx.lineTo(20, 4.2); ctx.quadraticCurveTo(12, 9, 6, 6.5);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
    // 眼
    oCircle(ctx, -1, -3, 3.3, '#FFF6DF', INK, 1.2);
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-0.4, -3, 1.6, 0, TAU); ctx.fill();
    // 眉羽
    ctx.strokeStyle = P.fur2; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-7, -7); ctx.quadraticCurveTo(-1, -10, 5, -7); ctx.stroke();
  } else if (kind === 'shituo') {
    // 狮驼王：圆耳 + 宽鼻 + 虎牙
    sph(ctx, 0, 0, 12.5, 12, P.fur, P.fur2, '#3A2A14', INK, 1.5);
    for (const sd of [-1, 1]) sph(ctx, sd * 11, -8, 4.2, 4.2, P.fur, P.fur2, P.fur, INK, 1.2);
    sph(ctx, 3, 5, 8.6, 6, P.face, '#D8B88A', '#A88A5E', INK, 1.2);
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.moveTo(5, 3.5); ctx.lineTo(9, 3.5); ctx.lineTo(7, 6); ctx.closePath(); ctx.fill();
    // 虎牙
    ctx.fillStyle = '#FFFDF2';
    ctx.beginPath(); ctx.moveTo(4, 8); ctx.lineTo(5.4, 11.6); ctx.lineTo(6.6, 8); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(8, 8); ctx.lineTo(9.4, 11.6); ctx.lineTo(10.6, 8); ctx.closePath(); ctx.fill();
    // 眼
    oCircle(ctx, -1.5, -3, 3.3, '#FFF6DF', INK, 1.2);
    ctx.fillStyle = '#7A4A12'; ctx.beginPath(); ctx.arc(-1, -3, 1.7, 0, TAU); ctx.fill();
  } else {
    // 猴王（猕猴王 / 禺狨王）：猴脸 + 头冠带
    sph(ctx, 0, 0, 11.5, 11, P.fur, P.fur2, P.fur, INK, 1.5);
    for (const sd of [-1, 1]) sph(ctx, sd * 11.5, -1, 3.6, 3.6, P.fur, P.fur2, P.fur, INK, 1.2);
    // 脸盘
    sph(ctx, 1.5, 1, 8, 7.4, P.face, '#F0D6B0', '#C6A57C', INK, 1.2);
    // 眼
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(-1.5, -1.6, 1.6, 0, TAU); ctx.arc(4.4, -1.6, 1.6, 0, TAU); ctx.fill();
    // 嘴
    ctx.strokeStyle = '#8A4B2A'; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(1.6, 3.2, 3, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
    // 金箍带
    ctx.strokeStyle = P.band; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(-11, -6.5); ctx.quadraticCurveTo(0, -12, 11, -6.5); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.moveTo(-11, -8.4); ctx.quadraticCurveTo(0, -13.8, 11, -8.4); ctx.stroke();
    if (kind === 'yurong') {
      // 金丝顶毛
      ctx.strokeStyle = P.band; ctx.lineWidth = 2;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath(); ctx.moveTo(i * 2.4, -10.5);
        ctx.quadraticCurveTo(i * 3 + Math.sin(t * 2 + i) * 1.4, -17, i * 2.4, -21); ctx.stroke();
      }
    }
  }
  // 眉（各王通用）
  ctx.strokeStyle = P.fur2; ctx.lineWidth = 2; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-6, -7.5); ctx.quadraticCurveTo(-2, -10.5, 2, -7.6);
  ctx.stroke();
  ctx.restore();

  /* ---- 武器（斜背在身后） ---- */
  if (kind === 'niu') {
    // 混铁棍
    ctx.save();
    ctx.rotate(-0.52);
    oRR(ctx, -3, -84, 6, 96, 3, '#4A4A52', INK, 1.2);
    oRR(ctx, -4, -88, 8, 10, 3, '#C8CDD6', INK, 1.1);
    oRR(ctx, -4, 4, 8, 10, 3, '#C8CDD6', INK, 1.1);
    ctx.restore();
  } else if (kind === 'jiao') {
    // 三叉戟
    ctx.save();
    ctx.translate(-16, -6); ctx.rotate(-0.24);
    oRR(ctx, -1.8, -96, 3.6, 100, 2, '#8FE3E8', INK, 1.1);
    ctx.strokeStyle = '#BFF3F6'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    for (const dx of [-6, 0, 6]) { ctx.beginPath(); ctx.moveTo(dx, -96); ctx.lineTo(dx, -110); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-6, -96); ctx.lineTo(6, -96); ctx.stroke();
    ctx.restore();
  } else if (kind === 'shituo') {
    // 偃月刀
    ctx.save();
    ctx.translate(-16, -4); ctx.rotate(-0.2);
    oRR(ctx, -2, -92, 4, 96, 2, '#6A4B22', INK, 1.1);
    ctx.fillStyle = '#D6DEE6';
    ctx.beginPath();
    ctx.moveTo(0, -92);
    ctx.quadraticCurveTo(20, -104, 16, -74);
    ctx.quadraticCurveTo(10, -82, 0, -80);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.restore();
  } else if (kind === 'mihou') {
    // 双刀（短）
    ctx.save();
    ctx.translate(-15, -6); ctx.rotate(-0.3);
    oRR(ctx, -2, -60, 4, 62, 2, '#9FB4C8', INK, 1.1);
    ctx.restore();
  } else if (kind === 'yurong') {
    // 金箍短棒
    ctx.save();
    ctx.translate(-15, -4); ctx.rotate(-0.3);
    oRR(ctx, -2.6, -76, 5.2, 80, 2.6, '#E8C25A', INK, 1.1);
    ctx.restore();
  }

  ctx.restore();
}


/* ============================================================
   幽冥界角色（第三回 · 大闹地府）
   ghost 青衣鬼差 / oxhead 牛头 / horseface 马面 / yama 阎罗王
   ============================================================ */
function drawGhostArt(ctx, x, feetY, t, phase) {
  const bob = Math.sin(t * 2.2 + phase) * 2.4;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(0, 1, 12, 4, 0, 0, TAU); ctx.fill();
  ctx.translate(0, bob);
  // 飘忽的袍（下摆化烟）
  const rg = ctx.createLinearGradient(0, -46, 0, 0);
  rg.addColorStop(0, '#3E6E74');
  rg.addColorStop(1, 'rgba(30,60,66,0.15)');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-11, -2);
  ctx.quadraticCurveTo(-13, -30, -6, -40);
  ctx.lineTo(6, -40);
  ctx.quadraticCurveTo(13, -30, 11, -2);
  ctx.quadraticCurveTo(4, 4, 0, 0);
  ctx.quadraticCurveTo(-4, 4, -11, -2);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  // 袖
  for (const sd of [-1, 1]) {
    ctx.save(); ctx.translate(sd * 9, -30); ctx.rotate(sd * 0.5);
    oRR(ctx, -3.4, -2, 6.8, 16, 3.2, '#2E565C', INK, 1);
    ctx.restore();
  }
  // 头（惨白青）
  sph(ctx, 0, -46, 8.6, 8.6, '#DCE8D8', '#A8C0A8', '#5E7A66', INK, 1.3);
  // 尖帽（白无常式高帽）
  ctx.fillStyle = '#E8E4D2';
  ctx.beginPath();
  ctx.moveTo(-7.4, -52); ctx.lineTo(-4, -78); ctx.lineTo(4, -78); ctx.lineTo(7.4, -52);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#B3322C';
  ctx.fillRect(-4.6, -70, 9.2, 12);
  // 眼（青火）
  ctx.fillStyle = '#9CF0C8';
  ctx.beginPath(); ctx.arc(-2.8, -46, 1.7, 0, TAU); ctx.arc(3, -46, 1.7, 0, TAU); ctx.fill();
  // 嘴（一横）
  ctx.strokeStyle = '#3A2A2A'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-2, -40.6); ctx.lineTo(2.6, -40.6); ctx.stroke();
  // 铁链
  ctx.strokeStyle = '#8E98A6'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.arc(-13 - i * 4, -22 + Math.sin(t * 3 + i + phase) * 2 + i * 2, 2.4, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}

function drawOxHeadArt(ctx, x, feetY, t, phase) {
  const bob = Math.sin(t * 1.2 + phase) * 1.6;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(0, 1, 22, 6, 0, 0, TAU); ctx.fill();
  ctx.translate(0, bob);
  // 披甲身躯
  const rg = ctx.createLinearGradient(-22, -74, 22, 0);
  rg.addColorStop(0, '#4A3A56'); rg.addColorStop(1, '#2A2033');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-24, 0); ctx.quadraticCurveTo(-27, -48, -13, -68);
  ctx.lineTo(13, -68); ctx.quadraticCurveTo(27, -48, 24, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  oRR(ctx, -22, -40, 44, 8, 3, '#9C8A4A', INK, 1.1);
  // 牛头
  ctx.strokeStyle = '#D8CFB0'; ctx.lineWidth = 4.6; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(sd * 9, -76); ctx.quadraticCurveTo(sd * 26, -84, sd * 22, -104); ctx.stroke();
  }
  sph(ctx, 0, -78, 14, 12, '#7A5E4A', '#4E3A2C', '#2A1E16', INK, 1.6);
  sph(ctx, 5, -72, 10, 7, '#C8A98A', '#A08060', '#6E543C', INK, 1.3);
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.arc(8.5, -73, 1.4, 0, TAU); ctx.arc(12, -73, 1.4, 0, TAU); ctx.fill();
  // 眼
  oCircle(ctx, -2.5, -82, 3.6, '#FFF2C8', INK, 1.2);
  ctx.fillStyle = '#C73B2C'; ctx.beginPath(); ctx.arc(-2, -82, 1.9, 0, TAU); ctx.fill();
  // 鼻环
  ctx.strokeStyle = '#E0B44A'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(10.5, -67, 3, 0, TAU); ctx.stroke();
  // 叉
  ctx.save(); ctx.translate(-22, -4); ctx.rotate(-0.16);
  oRR(ctx, -2.2, -120, 4.4, 124, 2, '#6A6A78', INK, 1.2);
  ctx.strokeStyle = '#AAB2C2'; ctx.lineWidth = 2.6;
  for (const dx of [-7, 0, 7]) { ctx.beginPath(); ctx.moveTo(dx, -120); ctx.lineTo(dx, -138); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-7, -120); ctx.lineTo(7, -120); ctx.stroke();
  ctx.restore();
  ctx.restore();
}

function drawHorseFaceArt(ctx, x, feetY, t, phase) {
  const bob = Math.sin(t * 1.3 + phase) * 1.6;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(0, 1, 22, 6, 0, 0, TAU); ctx.fill();
  ctx.translate(0, bob);
  const rg = ctx.createLinearGradient(-22, -74, 22, 0);
  rg.addColorStop(0, '#3A4A5E'); rg.addColorStop(1, '#20293A');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-24, 0); ctx.quadraticCurveTo(-27, -48, -13, -68);
  ctx.lineTo(13, -68); ctx.quadraticCurveTo(27, -48, 24, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  oRR(ctx, -22, -40, 44, 8, 3, '#9C8A4A', INK, 1.1);
  // 马脸（长吻）
  sph(ctx, -2, -80, 12.5, 12, '#C8C2B4', '#9A9484', '#6A6558', INK, 1.6);
  sph(ctx, 6, -72, 9.5, 7.4, '#DCD6C6', '#B2AC9C', '#7E7868', INK, 1.3);
  // 鬃毛
  ctx.strokeStyle = '#3A3440'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(-10 + i * 1.2, -90 + i * 3);
    ctx.quadraticCurveTo(-18 + i, -88 + i * 3 + Math.sin(t * 2 + i + phase) * 2, -16 + i, -78 + i * 3);
    ctx.stroke();
  }
  // 耳
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(-2 + sd * 5, -92); ctx.lineTo(-2 + sd * 8, -104); ctx.lineTo(-2 + sd * 1, -94); ctx.closePath();
    ctx.fillStyle = '#9A9484'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  }
  // 眼
  oCircle(ctx, 1, -84, 3.4, '#FFF2C8', INK, 1.2);
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(1.6, -84, 1.8, 0, TAU); ctx.fill();
  // 鼻息
  ctx.fillStyle = 'rgba(180,220,220,0.5)';
  ctx.beginPath(); ctx.arc(13, -70, 1.6, 0, TAU); ctx.arc(11, -70, 1.6, 0, TAU); ctx.fill();
  // 锁链（缠身）
  ctx.strokeStyle = '#8E98A6'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(-16, -58); ctx.quadraticCurveTo(0, -48 + Math.sin(t * 2) * 2, 16, -56); ctx.stroke();
  ctx.restore();
}

function drawYamaArt(ctx, x, feetY, t, phase) {
  const bob = Math.sin(t * 1.1 + phase) * 1.4;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  ctx.beginPath(); ctx.ellipse(0, 1, 24, 6, 0, 0, TAU); ctx.fill();
  ctx.translate(0, bob);
  // 紫黑袍
  const rg = ctx.createLinearGradient(-24, -78, 24, 0);
  rg.addColorStop(0, '#3E2A5A'); rg.addColorStop(1, '#1E1430');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-26, 0); ctx.quadraticCurveTo(-30, -52, -14, -76);
  ctx.lineTo(14, -76); ctx.quadraticCurveTo(30, -52, 26, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 金边 + 玉带
  ctx.strokeStyle = '#E0B44A'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-14, -70); ctx.lineTo(0, -44); ctx.lineTo(14, -70);
  ctx.stroke();
  oRR(ctx, -25, -36, 50, 8, 3, '#E0B44A', INK, 1.1);
  oCircle(ctx, 0, -32, 3.6, '#C8E8E0', INK, 1);
  // 手 + 笏板
  oCircle(ctx, 17, -32, 5, '#B8A6C8', INK, 1.1);
  oRR(ctx, 16, -52, 8, 24, 2, '#E8E0C8', INK, 1.1);
  // 头（紫黑面 + 长须）
  sph(ctx, 0, -84, 13, 12.5, '#9A8AB4', '#6A5A86', '#3A2E50', INK, 1.6);
  // 冕冠
  ctx.fillStyle = '#1A1420';
  ctx.beginPath(); ctx.moveTo(-16, -96); ctx.lineTo(16, -96); ctx.lineTo(14, -102); ctx.lineTo(-14, -102); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E0B44A'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#2A2032';
  ctx.fillRect(-18, -108, 36, 7);
  ctx.fillStyle = '#E0B44A';
  for (let i = -3; i <= 3; i++) ctx.fillRect(i * 5 - 1, -108, 2, 3);
  // 长须（白）
  ctx.strokeStyle = '#E8E4DA'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 3, -74);
    ctx.quadraticCurveTo(i * 4 + Math.sin(t * 2 + i) * 2, -58, i * 5 + Math.sin(t * 2 + i + 1) * 3, -38);
    ctx.stroke();
  }
  // 眼（赤）
  ctx.fillStyle = '#FF6A4A';
  ctx.beginPath(); ctx.arc(-4, -86, 1.9, 0, TAU); ctx.arc(4, -86, 1.9, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFE0C8';
  ctx.beginPath(); ctx.arc(-4, -86, 0.8, 0, TAU); ctx.arc(4, -86, 0.8, 0, TAU); ctx.fill();
  // 眉
  ctx.strokeStyle = '#1A1420'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(-9, -92); ctx.lineTo(-1, -89); ctx.moveTo(9, -92); ctx.lineTo(1, -89); ctx.stroke();
  ctx.restore();
}


/* ============================================================
   天宫角色（第四回 · 官封弼马温）
   taibai 太白金星 / officer 御马监监丞
   ============================================================ */
function drawTaibaiArt(ctx, x, feetY, t, phase) {
  const bob = Math.sin(t * 1.1 + phase) * 1.5;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath(); ctx.ellipse(0, 1, 20, 5.4, 0, 0, TAU); ctx.fill();
  ctx.translate(0, bob);
  // 白鹤氅
  const rg = ctx.createLinearGradient(-20, -74, 20, 0);
  rg.addColorStop(0, '#F2EFE2'); rg.addColorStop(1, '#C8C2AE');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-22, 0); ctx.quadraticCurveTo(-24, -48, -12, -68);
  ctx.lineTo(12, -68); ctx.quadraticCurveTo(24, -48, 22, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 云纹边 + 玉带
  ctx.strokeStyle = '#8FB6C8'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-11, -64); ctx.lineTo(-2, -44); ctx.lineTo(11, -64); ctx.stroke();
  oRR(ctx, -21, -36, 42, 7, 3, '#5A7A8E', INK, 1.1);
  oCircle(ctx, 0, -32.5, 3.2, '#E8E0B8', INK, 1);
  // 袖 + 拂尘
  const sw = Math.sin(t * 1.8 + phase) * 4;
  ctx.save();
  ctx.translate(15, -42); ctx.rotate(0.5);
  oRR(ctx, -5, -3, 10, 22, 5, '#E8E4D4', INK, 1.2);
  ctx.restore();
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(18, -30); ctx.quadraticCurveTo(30, -46, 34 + sw * 0.4, -62); ctx.stroke();
  ctx.strokeStyle = '#F6F4EA'; ctx.lineWidth = 1.4;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(34 + sw * 0.4, -62);
    ctx.quadraticCurveTo(38 + i * 3 + sw, -70, 36 + i * 4 + sw, -82 + Math.abs(i) * 2);
    ctx.stroke();
  }
  // 头（慈祥老者）
  sph(ctx, 0, -80, 12, 11.6, '#F6E4C8', '#E0C6A4', '#B89A78', INK, 1.5);
  // 白发髻 + 发簪
  ctx.fillStyle = '#F2EFE6';
  ctx.beginPath(); ctx.ellipse(0, -92, 8.4, 5.4, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.strokeStyle = '#C8A050'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(-10, -93); ctx.lineTo(10, -95); ctx.stroke();
  // 白须（三缕长髯）
  ctx.strokeStyle = '#F4F0E6'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 5, -74);
    ctx.quadraticCurveTo(i * 6 + Math.sin(t * 2 + i) * 2, -56, i * 7 + Math.sin(t * 2 + i + 1) * 3, -36);
    ctx.stroke();
  }
  // 眉 + 眼（笑眼）
  ctx.strokeStyle = '#F4F0E6'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(-8, -86); ctx.quadraticCurveTo(-4, -89, -1, -86);
  ctx.moveTo(8, -86); ctx.quadraticCurveTo(4, -89, 1, -86); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(-4.4, -82, 2, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(4.4, -82, 2, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();
}

function drawStableOfficerArt(ctx, x, feetY, t, phase) {
  const bob = Math.sin(t * 1.6 + phase) * 1.4;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath(); ctx.ellipse(0, 1, 17, 4.8, 0, 0, TAU); ctx.fill();
  ctx.translate(0, bob);
  // 青绿官袍（小吏）
  const rg = ctx.createLinearGradient(-18, -66, 18, 0);
  rg.addColorStop(0, '#3E7A6E'); rg.addColorStop(1, '#1E463E');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-19, 0); ctx.quadraticCurveTo(-21, -44, -11, -62);
  ctx.lineTo(11, -62); ctx.quadraticCurveTo(21, -44, 19, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  oRR(ctx, -18, -32, 36, 6, 2.6, '#C8A050', INK, 1);
  // 袖 + 簿册（捧在胸前）
  oRR(ctx, -14, -46, 28, 20, 3, '#EFE7CE', INK, 1.2);   // 簿
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(0, -45); ctx.lineTo(0, -27); ctx.stroke();
  ctx.strokeStyle = '#5A4A3A'; ctx.lineWidth = 1;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-11, -42 + i * 5); ctx.lineTo(-2, -42 + i * 5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(2, -42 + i * 5); ctx.lineTo(11, -42 + i * 5); ctx.stroke(); }
  for (const sd of [-1, 1]) oCircle(ctx, sd * 14, -34, 4.4, '#F2D7B4', INK, 1.1);
  // 头（瘦小、八字须、乌纱帽）
  sph(ctx, 0, -72, 10.4, 10.2, '#F2DCC0', '#DCC0A0', '#B49A7C', INK, 1.4);
  ctx.fillStyle = '#20242C';
  ctx.beginPath();
  ctx.moveTo(-11, -80); ctx.quadraticCurveTo(0, -92, 11, -80); ctx.lineTo(11, -76); ctx.lineTo(-11, -76); ctx.closePath(); ctx.fill();
  ctx.fillRect(-16, -80, 5, 3.4); ctx.fillRect(11, -80, 5, 3.4);   // 帽翅
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(-3.6, -73, 1.8, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(3.6, -73, 1.8, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // 八字须
  ctx.strokeStyle = '#2A2A30'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-1, -66); ctx.quadraticCurveTo(-6, -66, -8, -63);
  ctx.moveTo(1, -66); ctx.quadraticCurveTo(6, -66, 8, -63); ctx.stroke();
  ctx.restore();
}


/* ============================================================
   天庭战将（第四回 · 天兵捉猴王）
   juling 巨灵神 / nezha 哪吒三太子 / litianwang 托塔李天王
   ============================================================ */
function drawJulingArt(ctx, x, feetY, t, phase) {
  // 巨灵神：身材魁梧，青黑面皮，宣花板斧
  const bob = Math.sin(t * 1.0 + phase) * 2.0;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.scale(1.35, 1.35);
  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  ctx.beginPath(); ctx.ellipse(0, 2, 26, 7, 0, 0, TAU); ctx.fill();
  ctx.translate(0, bob);
  // 甲身（厚重）
  const rg = ctx.createLinearGradient(-28, -80, 28, 0);
  rg.addColorStop(0, '#5A6478'); rg.addColorStop(1, '#2A3040');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-28, 0); ctx.quadraticCurveTo(-32, -54, -16, -76);
  ctx.lineTo(16, -76); ctx.quadraticCurveTo(32, -54, 28, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  // 护心镜 + 腰带 + 肩甲
  oCircle(ctx, 0, -50, 9, '#C8A050', INK, 1.4);
  oCircle(ctx, 0, -50, 4.4, '#F2D98A', INK, 1);
  oRR(ctx, -26, -36, 52, 9, 3, '#8A5A2A', INK, 1.2);
  for (const sd of [-1, 1]) {
    ctx.save(); ctx.translate(sd * 24, -70); ctx.rotate(sd * 0.3);
    oRR(ctx, -12, -8, 24, 18, 6, '#C8A050', INK, 1.4); ctx.restore();
  }
  // 手臂（粗）
  for (const sd of [-1, 1]) {
    ctx.save(); ctx.translate(sd * 24, -50); ctx.rotate(sd * 0.35);
    oRR(ctx, -7, -4, 14, 34, 7, '#4A5468', INK, 1.4);
    oCircle(ctx, 0, 30, 7.4, '#B8A88A', INK, 1.3);
    ctx.restore();
  }
  // 腿
  for (const sd of [-1, 1]) oRR(ctx, sd * 12 - 7, -8, 14, 12, 4, '#3A4256', INK, 1.2);
  // 头（青黑面，怒目）
  ctx.save();
  ctx.translate(0, -92);
  sph(ctx, 0, 0, 15, 14, '#9FB0B8', '#6A7A86', '#3A4652', INK, 1.7);
  // 兜鍪
  ctx.fillStyle = '#C8A050';
  ctx.beginPath();
  ctx.moveTo(-16, -4); ctx.quadraticCurveTo(0, -26, 16, -4);
  ctx.lineTo(14, 4); ctx.lineTo(-14, 4); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.moveTo(0, -20); ctx.quadraticCurveTo(8, -32, 2, -38); ctx.quadraticCurveTo(-4, -30, 0, -20); ctx.fill();
  // 眼（赤） + 浓眉
  ctx.fillStyle = '#FFE4C8';
  ctx.beginPath(); ctx.ellipse(-6, 0, 4.2, 3.2, 0.2, 0, TAU); ctx.ellipse(6, 0, 4.2, 3.2, -0.2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#B42222';
  ctx.beginPath(); ctx.arc(-5, 0, 2, 0, TAU); ctx.arc(5, 0, 2, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#1A222C'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(-13, -5); ctx.lineTo(-2, -1); ctx.moveTo(13, -5); ctx.lineTo(2, -1); ctx.stroke();
  // 络腮胡
  ctx.strokeStyle = '#2A2A32'; ctx.lineWidth = 2;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath(); ctx.moveTo(i * 3.4, 7); ctx.lineTo(i * 4.2, 14 + Math.abs(i)); ctx.stroke();
  }
  ctx.restore();
  // 宣花板斧（大斧）
  ctx.save();
  ctx.translate(-30, -6); ctx.rotate(-0.28);
  oRR(ctx, -3.4, -128, 6.8, 132, 3, '#6A5A3A', INK, 1.4);
  ctx.fillStyle = '#D6DEE8';
  ctx.beginPath();
  ctx.moveTo(0, -128);
  ctx.quadraticCurveTo(34, -138, 30, -100);
  ctx.quadraticCurveTo(18, -112, 0, -108);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#AEB8C6';
  ctx.beginPath();
  ctx.moveTo(0, -128); ctx.quadraticCurveTo(-20, -134, -16, -106); ctx.quadraticCurveTo(-8, -112, 0, -108); ctx.closePath(); ctx.fill();
  ctx.stroke();
  ctx.restore();
  ctx.restore();
}

function drawNezhaArt(ctx, x, feetY, t, phase) {
  // 哪吒：总角双髻，红肚兜，混天绫，乾坤圈，火尖枪，风火轮
  const bob = Math.sin(t * 2.0 + phase) * 1.8;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.26)';
  ctx.beginPath(); ctx.ellipse(0, 1, 18, 5, 0, 0, TAU); ctx.fill();
  ctx.translate(0, bob);
  // 风火轮（脚下两轮）
  for (const sd of [-1, 1]) {
    const wx = sd * 10, wy = -4;
    ctx.save();
    ctx.translate(wx, wy);
    ctx.rotate(t * 6 + sd);
    ctx.strokeStyle = '#E84A32'; ctx.lineWidth = 3.6;
    ctx.beginPath(); ctx.arc(0, 0, 9.6, 0, TAU); ctx.stroke();
    const fg = ctx.createRadialGradient(0, 0, 1, 0, 0, 14);
    fg.addColorStop(0, 'rgba(255,232,140,0.98)');
    fg.addColorStop(0.5, 'rgba(255,170,60,0.7)');
    fg.addColorStop(1, 'rgba(255,120,40,0)');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.arc(0, 0, 12, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#F2B33D'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(i * 2.1) * 7, Math.sin(i * 2.1) * 7); ctx.stroke();
    }
    ctx.restore();
  }
  // 混天绫（飘带）
  ctx.strokeStyle = 'rgba(214,60,50,0.9)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-8, -40);
  ctx.bezierCurveTo(-40, -50 + Math.sin(t * 3) * 10, -44, -16 + Math.sin(t * 3 + 1) * 10, -20, -8);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(242,120,100,0.9)'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-8, -42);
  ctx.bezierCurveTo(-40, -52 + Math.sin(t * 3) * 10, -44, -18 + Math.sin(t * 3 + 1) * 10, -20, -10);
  ctx.stroke();
  // 身子（红肚兜 + 金项圈）
  const rg = ctx.createLinearGradient(0, -44, 0, -4);
  rg.addColorStop(0, '#E85A44'); rg.addColorStop(1, '#B3322C');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-10, -6); ctx.quadraticCurveTo(-12, -30, -6, -40);
  ctx.lineTo(6, -40); ctx.quadraticCurveTo(12, -30, 10, -6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  // 荷叶裙边
  ctx.fillStyle = '#3E8A6A';
  ctx.beginPath();
  ctx.moveTo(-12, -12); ctx.quadraticCurveTo(0, -4, 12, -12);
  ctx.lineTo(10, -2); ctx.quadraticCurveTo(0, 4, -10, -2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  // 金项圈 + 乾坤圈（手中）
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(0, -40, 7.4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.save();
  ctx.translate(17, -34); ctx.rotate(Math.sin(t * 4) * 0.3);
  ctx.strokeStyle = '#F2D98A'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(0, 0, 8.4, 0, TAU); ctx.stroke();
  ctx.strokeStyle = '#B89040'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(0, 0, 8.4, 0, TAU); ctx.stroke();
  ctx.restore();
  // 火尖枪
  ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-14, -4); ctx.lineTo(14, -72); ctx.stroke();
  ctx.fillStyle = '#F2D98A';
  ctx.beginPath(); ctx.moveTo(14, -72); ctx.lineTo(10, -84); ctx.lineTo(18, -80); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 1.2; ctx.stroke();
  // 头（童子：双髻 + 莲花冠圈）
  ctx.save();
  ctx.translate(0, -52);
  sph(ctx, 0, 0, 11, 10.6, '#FFE8D2', '#F6CFAE', '#D8A47E', INK, 1.5);
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#1E1A1E';
    ctx.beginPath(); ctx.arc(sd * 9, -9, 4.6, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(sd * 9, -9, 4.6, 0, TAU); ctx.stroke();
  }
  // 额间朱砂 + 眼
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.arc(0, -4, 1.5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1A1A22';
  ctx.beginPath(); ctx.ellipse(-4, 0, 1.8, 2.4, 0, 0, TAU); ctx.ellipse(4, 0, 1.8, 2.4, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#B3322C'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(0, 3, 3.4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();
  ctx.restore();
}

function drawLiTianwangArt(ctx, x, feetY, t, phase) {
  // 托塔李天王：金甲、长须、手托玲珑宝塔
  const bob = Math.sin(t * 1.1 + phase) * 1.6;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(0, 1, 23, 6, 0, 0, TAU); ctx.fill();
  ctx.translate(0, bob);
  // 战袍 + 甲
  const rg = ctx.createLinearGradient(-24, -76, 24, 0);
  rg.addColorStop(0, '#6A7A9A'); rg.addColorStop(1, '#2E3A56');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-24, 0); ctx.quadraticCurveTo(-28, -50, -14, -72);
  ctx.lineTo(14, -72); ctx.quadraticCurveTo(28, -50, 24, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 金甲片（胸 + 腰）
  oRR(ctx, -16, -62, 32, 20, 4, '#E0B44A', INK, 1.2);
  ctx.strokeStyle = 'rgba(120,80,20,0.6)'; ctx.lineWidth = 1.2;
  for (let r = 0; r < 3; r++) for (let c = -1; c <= 1; c++) {
    ctx.beginPath(); ctx.arc(c * 9, -56 + r * 6, 2.6, 0, TAU); ctx.stroke();
  }
  oRR(ctx, -22, -36, 44, 8, 3, '#C8362E', INK, 1.1);
  oCircle(ctx, 0, -32, 3.6, '#F2D98A', INK, 1);
  // 肩甲
  for (const sd of [-1, 1]) {
    ctx.save(); ctx.translate(sd * 20, -66); ctx.rotate(sd * 0.3);
    oRR(ctx, -10, -7, 20, 16, 5, '#E0B44A', INK, 1.3); ctx.restore();
  }
  // 披风
  ctx.fillStyle = 'rgba(150,40,36,0.9)';
  ctx.beginPath();
  ctx.moveTo(-16, -70); ctx.quadraticCurveTo(-40, -40, -30, 4);
  ctx.lineTo(-18, -6); ctx.closePath(); ctx.fill();
  // 手：右手托塔，左手持戟
  oCircle(ctx, 18, -40, 5.4, '#E8C8A8', INK, 1.2);
  // 宝塔（托在手上）
  const tx = 20, ty0 = -46;
  ctx.save();
  ctx.translate(tx, ty0);
  ctx.scale(1.35, 1.35);
  for (let i = 0; i < 4; i++) {
    const w = 22 - i * 4.4, y = -i * 11;
    ctx.fillStyle = i % 2 ? '#E0B44A' : '#FFE08A';
    ctx.beginPath();
    ctx.moveTo(-w / 2, y); ctx.lineTo(w / 2, y);
    ctx.lineTo(w / 2 - 3, y - 7); ctx.lineTo(-w / 2 + 3, y - 7);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
    // 檐角
    ctx.beginPath(); ctx.moveTo(-w / 2, y); ctx.lineTo(-w / 2 - 4, y - 2); ctx.moveTo(w / 2, y); ctx.lineTo(w / 2 + 4, y - 2); ctx.stroke();
  }
  ctx.fillStyle = '#F2D98A';
  ctx.beginPath(); ctx.moveTo(0, -52); ctx.lineTo(3, -44); ctx.lineTo(-3, -44); ctx.closePath(); ctx.fill();
  // 塔光
  const tg = ctx.createRadialGradient(0, -24, 2, 0, -24, 30);
  tg.addColorStop(0, `rgba(255,244,190,${0.35 + Math.sin(t * 3) * 0.12})`);
  tg.addColorStop(1, 'rgba(255,220,130,0)');
  ctx.fillStyle = tg;
  ctx.fillRect(-34, -58, 68, 68);
  ctx.restore();
  // 戟
  ctx.strokeStyle = '#7A6A4A'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(-24, -96); ctx.stroke();
  ctx.fillStyle = '#D6DEE8';
  ctx.beginPath(); ctx.moveTo(-24, -96); ctx.lineTo(-30, -116); ctx.lineTo(-22, -108); ctx.lineTo(-18, -116); ctx.lineTo(-18, -96); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  // 头（金盔 + 长须）
  ctx.save();
  ctx.translate(0, -88);
  sph(ctx, 0, 0, 12.4, 12, '#F2DCC2', '#DCC0A0', '#B49A7C', INK, 1.5);
  // 金盔
  ctx.fillStyle = '#E0B44A';
  ctx.beginPath();
  ctx.moveTo(-14, -4); ctx.quadraticCurveTo(0, -30, 14, -4);
  ctx.lineTo(12, 3); ctx.lineTo(-12, 3); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.moveTo(0, -24); ctx.quadraticCurveTo(9, -36, 2, -44); ctx.quadraticCurveTo(-5, -34, 0, -24); ctx.fill();
  // 眼 + 眉
  ctx.fillStyle = '#1A1A22';
  ctx.beginPath(); ctx.arc(-4.4, -2, 1.9, 0, TAU); ctx.arc(4.4, -2, 1.9, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#1A1A22'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-10, -7); ctx.lineTo(-2, -4.6); ctx.moveTo(10, -7); ctx.lineTo(2, -4.6); ctx.stroke();
  // 长须（黑）
  ctx.strokeStyle = '#2A2A32'; ctx.lineWidth = 2.4;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(i * 3.4, 7);
    ctx.quadraticCurveTo(i * 4 + Math.sin(t * 2 + i) * 1.6, 18, i * 4.6 + Math.sin(t * 2 + i + 1) * 2, 30);
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}


/* ============================================================
   第五回角色：土地公 / 七仙女（蟠桃园）
   ============================================================ */
function drawTudigongArt(ctx, x, feetY, t, phase) {
  const bob = Math.sin(t * 1.5 + phase) * 1.4;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath(); ctx.ellipse(0, 1, 16, 4.6, 0, 0, TAU); ctx.fill();
  ctx.translate(0, bob);
  // 矮小身形：土黄布袍
  const rg = ctx.createLinearGradient(-15, -46, 15, 0);
  rg.addColorStop(0, '#C8A468'); rg.addColorStop(1, '#8A6A3A');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-17, -34, -8, -46);
  ctx.lineTo(8, -46); ctx.quadraticCurveTo(17, -34, 15, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  oRR(ctx, -14, -22, 28, 5, 2, '#6A4A2A', INK, 1);
  // 拐杖
  ctx.strokeStyle = '#7A5A2A'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(15, 0); ctx.lineTo(17, -44); ctx.quadraticCurveTo(18, -52, 12, -52); ctx.stroke();
  oCircle(ctx, 11, -44, 4, '#F2DCC0', INK, 1.1);
  // 头（慈眉善目，白须白眉）
  ctx.save();
  ctx.translate(0, -52);
  sph(ctx, 0, 0, 10.4, 10, '#F6E0C4', '#E4C6A2', '#BC9C78', INK, 1.4);
  // 小帽
  ctx.fillStyle = '#6A4A2A';
  ctx.beginPath(); ctx.moveTo(-10, -5); ctx.quadraticCurveTo(0, -16, 10, -5); ctx.lineTo(8, -1); ctx.lineTo(-8, -1); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  // 白眉 + 眯眼
  ctx.strokeStyle = '#F8F4EA'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-8, -3); ctx.quadraticCurveTo(-4, -7, -0.6, -3.4);
  ctx.moveTo(8, -3); ctx.quadraticCurveTo(4, -7, 0.6, -3.4); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(-4.4, -0.6, 1.8, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(4.4, -0.6, 1.8, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  // 白须三缕
  ctx.strokeStyle = '#F8F4EA'; ctx.lineWidth = 2.6;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath(); ctx.moveTo(i * 4, 5);
    ctx.quadraticCurveTo(i * 4.6 + Math.sin(t * 2 + i) * 1.4, 14, i * 5 + Math.sin(t * 2 + i + 1) * 1.6, 22);
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

function drawFairyArt(ctx, x, feetY, t, phase) {
  // 七仙女之一：高髻、披帛、长裙、提花篮
  const bob = Math.sin(t * 1.4 + phase) * 1.8;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath(); ctx.ellipse(0, 1, 16, 4.6, 0, 0, TAU); ctx.fill();
  ctx.translate(0, bob);
  // 裙（粉白渐变，裙摆飘）
  const rg = ctx.createLinearGradient(-18, -60, 18, 0);
  rg.addColorStop(0, '#FFF0F2'); rg.addColorStop(0.5, '#F8CBD8'); rg.addColorStop(1, '#E79AB6');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-18, 0);
  ctx.quadraticCurveTo(-14, -34, -9, -56);
  ctx.lineTo(9, -56);
  ctx.quadraticCurveTo(14, -34, 18, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 腰带 + 裙边
  oRR(ctx, -11, -36, 22, 5, 2, '#E8C45A', INK, 1);
  ctx.strokeStyle = 'rgba(230,120,150,0.6)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-16, -4); ctx.quadraticCurveTo(0, -9, 16, -4); ctx.stroke();
  // 披帛（飘带）
  ctx.strokeStyle = 'rgba(160,220,240,0.85)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-10, -52);
  ctx.bezierCurveTo(-34, -44 + Math.sin(t * 2.4) * 6, -30, -16 + Math.sin(t * 2.4 + 1) * 6, -18, -6);
  ctx.stroke();
  // 手 + 花篮
  oCircle(ctx, 13, -36, 4.6, '#F8E0C8', INK, 1.1);
  ctx.save();
  ctx.translate(18, -22);
  ctx.strokeStyle = '#B8894A'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 0, 7, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = '#E8C888';
  ctx.beginPath(); ctx.moveTo(-10, 0); ctx.quadraticCurveTo(0, 12, 10, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  for (const [fx, fy, c] of [[-5, -1, '#F6A8BC'], [1, -3, '#FFE0A8'], [6, -1, '#F6A8BC']]) {
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.arc(fx, fy, 3.6, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(150,70,90,0.6)'; ctx.lineWidth = 0.9; ctx.stroke();
  }
  ctx.restore();
  // 头（高髻 + 簪花）
  ctx.save();
  ctx.translate(0, -66);
  sph(ctx, 0, 0, 10.4, 10, '#FFF0E2', '#F8D8C2', '#D8AEA0', INK, 1.4);
  // 乌发高髻
  ctx.fillStyle = '#241C22';
  ctx.beginPath();
  ctx.moveTo(-11, -3); ctx.quadraticCurveTo(-12, -16, 0, -17);
  ctx.quadraticCurveTo(12, -16, 11, -3);
  ctx.quadraticCurveTo(4, -9, -11, -3); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -22, 6.4, 5.6, 0, 0, TAU); ctx.fill();
  // 髻上金钗 + 粉花
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-9, -24); ctx.lineTo(9, -26); ctx.stroke();
  ctx.fillStyle = '#F6A8BC';
  for (let i = 0; i < 5; i++) {
    const a = i * TAU / 5;
    ctx.beginPath(); ctx.arc(8 + Math.cos(a) * 3.4, -17 + Math.sin(a) * 3.4, 2.6, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = '#FFE9A8'; ctx.beginPath(); ctx.arc(8, -17, 1.6, 0, TAU); ctx.fill();
  // 眼（笑）+ 腮红 + 口
  ctx.strokeStyle = '#3A2A30'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(-6, 0); ctx.quadraticCurveTo(-3.6, -2.4, -1.4, 0);
  ctx.moveTo(6, 0); ctx.quadraticCurveTo(3.6, -2.4, 1.4, 0); ctx.stroke();
  ctx.fillStyle = 'rgba(240,140,160,0.5)';
  ctx.beginPath(); ctx.arc(-6.6, 3, 2.4, 0, TAU); ctx.arc(6.6, 3, 2.4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#C84A5A';
  ctx.beginPath(); ctx.arc(0, 5, 1.7, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.restore();
}


/* ---------- 赤脚大仙（第五回 · 蟠桃胜会） ---------- */
function drawChijiaoArt(ctx, x, feetY, t, phase) {
  const bob = Math.sin(t * 1.3 + phase) * 1.5;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath(); ctx.ellipse(0, 1, 20, 5.6, 0, 0, TAU); ctx.fill();
  ctx.translate(0, bob);
  // 蓝袍大肚
  const rg = ctx.createLinearGradient(-22, -70, 22, 0);
  rg.addColorStop(0, '#5A8EC8'); rg.addColorStop(1, '#2A4E86');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-21, 0);
  ctx.quadraticCurveTo(-26, -34, -6, -44);
  ctx.quadraticCurveTo(20, -46, 22, -26);
  ctx.quadraticCurveTo(24, -10, 20, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 敞怀（露出肚皮）+ 腰带
  ctx.fillStyle = '#F6D8BC';
  ctx.beginPath(); ctx.ellipse(4, -24, 11, 13, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(150,110,80,0.5)'; ctx.lineWidth = 1.2; ctx.stroke();
  oRR(ctx, -20, -14, 42, 7, 3, '#E8C45A', INK, 1.1);
  // 赤脚（两只）
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#F2D2B4';
    ctx.beginPath(); ctx.ellipse(sd * 8 - 2, -1, 8, 3.6, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  }
  // 手臂 + 大蒲扇
  ctx.save(); ctx.translate(22, -34); ctx.rotate(0.3);
  oRR(ctx, -5, -3, 10, 22, 5, '#4A7EB4', INK, 1.2);
  ctx.translate(0, 22);
  ctx.fillStyle = '#D8B87A';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(18, -6, 22, -20); ctx.quadraticCurveTo(6, -24, -4, -10); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
  // 头（圆脸 + 披发 + 笑）
  ctx.save(); ctx.translate(0, -56);
  sph(ctx, 0, 0, 12.4, 11.6, '#FFE9D2', '#F8CFB0', '#D8A688', INK, 1.5);
  ctx.fillStyle = '#2A2228';
  ctx.beginPath();
  ctx.moveTo(-13, -2); ctx.quadraticCurveTo(-14, -16, 0, -16);
  ctx.quadraticCurveTo(14, -16, 13, -2);
  ctx.quadraticCurveTo(8, -8, 0, -8); ctx.quadraticCurveTo(-8, -8, -13, -2);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1A1A22';
  ctx.beginPath(); ctx.arc(-4.4, -2, 1.7, 0, TAU); ctx.arc(4.4, -2, 1.7, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#B3604A'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, 2, 4.6, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
  ctx.fillStyle = 'rgba(240,140,140,0.45)';
  ctx.beginPath(); ctx.arc(-8, 2, 2.6, 0, TAU); ctx.arc(8, 2, 2.6, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.restore();
}


/* ---------- 二郎神杨戬（第五回 · 二郎捉圣） ---------- */
function drawErlangArt(ctx, x, feetY, t, phase) {
  const bob = Math.sin(t * 1.2 + phase) * 1.5;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath(); ctx.ellipse(0, 1, 22, 5.6, 0, 0, TAU); ctx.fill();
  ctx.translate(0, bob);
  // 银甲战袍
  const rg = ctx.createLinearGradient(-22, -74, 22, 0);
  rg.addColorStop(0, '#D4E2F0'); rg.addColorStop(0.55, '#9CB2CE'); rg.addColorStop(1, '#586C8A');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-22, 0); ctx.quadraticCurveTo(-26, -48, -12, -70);
  ctx.lineTo(12, -70); ctx.quadraticCurveTo(26, -48, 22, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 金甲护心 + 腰带 + 肩兽
  oCircle(ctx, 0, -46, 8.6, '#E8C45A', INK, 1.3);
  oCircle(ctx, 0, -46, 4, '#FFF2C0', INK, 1);
  oRR(ctx, -20, -32, 40, 7, 3, '#C8362E', INK, 1.1);
  for (const sd of [-1, 1]) {
    ctx.save(); ctx.translate(sd * 20, -64); ctx.rotate(sd * 0.3);
    oRR(ctx, -10, -7, 20, 15, 5, '#E8C45A', INK, 1.3);
    ctx.restore();
  }
  // 红披风
  ctx.fillStyle = 'rgba(178,40,44,0.92)';
  ctx.beginPath();
  ctx.moveTo(-14, -68); ctx.quadraticCurveTo(-42, -36, -30, 6);
  ctx.lineTo(-16, -6); ctx.closePath(); ctx.fill();
  // 三尖两刃刀（斜背/手持）
  ctx.save();
  ctx.translate(22, -8); ctx.rotate(0.1);
  oRR(ctx, -2.6, -118, 5.2, 128, 2.4, '#6A7284', INK, 1.3);
  ctx.fillStyle = '#E4ECF6';
  ctx.beginPath();
  ctx.moveTo(0, -118); ctx.lineTo(-8, -140); ctx.lineTo(0, -132); ctx.lineTo(8, -140);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
  // 手
  oCircle(ctx, 22, -40, 5, '#F2D7B4', INK, 1.1);
  // 头（金冠 + 额间天眼 + 俊朗）
  ctx.save();
  ctx.translate(0, -86);
  sph(ctx, 0, 0, 12.4, 11.8, '#FFF0DC', '#F4D6B6', '#C8A484', INK, 1.5);
  // 金冠（束发）
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-12, -6); ctx.quadraticCurveTo(0, -22, 12, -6);
  ctx.lineTo(9, -2); ctx.lineTo(-9, -2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  // 冠上红缨
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.moveTo(0, -16); ctx.quadraticCurveTo(7, -26, 3, -34); ctx.quadraticCurveTo(-2, -26, 0, -16); ctx.fill();
  // 第三只眼（天眼，竖线金红）
  ctx.save();
  ctx.translate(0, -7);
  ctx.rotate(Math.PI / 2);
  ctx.fillStyle = '#FFF6DC';
  ctx.beginPath(); ctx.ellipse(0, 0, 5.2, 2.8, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#D83A2E';
  ctx.beginPath(); ctx.arc(0, 0, 2, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,120,0.9)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.ellipse(0, 0, 7.4, 4.4, 0, 0, TAU); ctx.stroke();
  ctx.restore();
  // 双眼 + 眉
  ctx.fillStyle = '#1A1A22';
  ctx.beginPath(); ctx.ellipse(-5, -1, 1.9, 2.5, 0, 0, TAU); ctx.ellipse(5, -1, 1.9, 2.5, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#1A1A22'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(-9.4, -5); ctx.lineTo(-2.4, -6.4); ctx.moveTo(9.4, -5); ctx.lineTo(2.4, -6.4); ctx.stroke();
  // 口
  ctx.strokeStyle = '#B3604A'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(0, 4, 3, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();
  ctx.restore();
}

/* ---------- 太上老君（兜率宫） ---------- */
function drawLaoziArt(ctx, x, feetY, t, phase) {
  const bob = Math.sin(t * 1.1 + phase) * 1.4;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath(); ctx.ellipse(0, 1, 18, 5, 0, 0, TAU); ctx.fill();
  ctx.translate(0, bob);
  // 八卦道袍（紫金）
  const rg = ctx.createLinearGradient(-18, -66, 18, 0);
  rg.addColorStop(0, '#6A5AA8'); rg.addColorStop(1, '#3A2E68');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-19, 0); ctx.quadraticCurveTo(-21, -44, -10, -62);
  ctx.lineTo(10, -62); ctx.quadraticCurveTo(21, -44, 19, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 太极纹 + 金边
  oCircle(ctx, 0, -34, 8, '#F2EFE2', INK, 1.1);
  ctx.fillStyle = '#2E2648';
  ctx.beginPath(); ctx.arc(0, -34, 4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#F2EFE2';
  ctx.beginPath(); ctx.arc(0, -37, 2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-3, -44, 6, 2); ctx.fillRect(-3, -26, 6, 2);
  // 拂尘
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(16, -26); ctx.lineTo(26, -52); ctx.stroke();
  ctx.strokeStyle = '#F6F4EA'; ctx.lineWidth = 1.3;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(26, -52);
    ctx.quadraticCurveTo(28 + i * 3 + Math.sin(t * 2 + i) * 2, -60, 27 + i * 4, -70 + Math.abs(i) * 2);
    ctx.stroke();
  }
  // 头（白发白须 + 道冠）
  ctx.save();
  ctx.translate(0, -74);
  sph(ctx, 0, 0, 10.6, 10.4, '#F6E8D0', '#E8D2B4', '#C0A888', INK, 1.4);
  ctx.fillStyle = '#F2EFE6';
  ctx.beginPath(); ctx.ellipse(0, -9, 7.4, 4.6, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-8, -11); ctx.lineTo(8, -11); ctx.stroke();
  ctx.strokeStyle = '#F8F4EA'; ctx.lineWidth = 2.2;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath(); ctx.moveTo(i * 4, 5);
    ctx.quadraticCurveTo(i * 5 + Math.sin(t * 2 + i) * 1.4, 16, i * 6 + Math.sin(t * 2 + i + 1) * 1.6, 28);
    ctx.stroke();
  }
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(-4, -1, 1.6, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(4, -1, 1.6, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  ctx.restore();
  ctx.restore();
}


/* ---------- 如来佛祖（第六回 · 小圣施威） ---------- */
function drawRulaiArt(ctx, x, feetY, t, phase) {
  const bob = Math.sin(t * 0.9 + phase) * 1.2;
  ctx.save();
  ctx.translate(x, feetY);
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.beginPath(); ctx.ellipse(0, 2, 30, 7, 0, 0, TAU); ctx.fill();
  ctx.translate(0, bob);
  // 莲台
  ctx.fillStyle = '#F2B8C8';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 15, 2);
    ctx.quadraticCurveTo(i * 15 - 4, -16, i * 15 + 8 * Math.sign(i || 1), -18);
    ctx.quadraticCurveTo(i * 15 + 12, -8, i * 15, 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(150,80,110,0.55)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#E89AAE';
  ctx.beginPath(); ctx.ellipse(0, -16, 44, 10, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  // 金色佛光（背光圆轮）
  const hg = ctx.createRadialGradient(0, -92, 10, 0, -92, 74);
  hg.addColorStop(0, 'rgba(255,244,190,0.75)');
  hg.addColorStop(0.7, 'rgba(255,222,130,0.35)');
  hg.addColorStop(1, 'rgba(255,210,110,0)');
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.arc(0, -92, 74, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,240,180,0.9)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, -92, 58, 0, TAU); ctx.stroke();
  // 袈裟（金红）
  const rg = ctx.createLinearGradient(-34, -84, 34, -14);
  rg.addColorStop(0, '#E8B44A'); rg.addColorStop(0.5, '#C8563A'); rg.addColorStop(1, '#8A3428');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-34, -16); ctx.quadraticCurveTo(-30, -60, -14, -80);
  ctx.lineTo(14, -80); ctx.quadraticCurveTo(30, -60, 34, -16);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 袈裟田字格金线
  ctx.strokeStyle = 'rgba(255,230,150,0.75)'; ctx.lineWidth = 1.6;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath(); ctx.moveTo(i * 14, -76); ctx.lineTo(i * 17, -18); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(-28, -54); ctx.lineTo(28, -54); ctx.moveTo(-31, -34); ctx.lineTo(31, -34); ctx.stroke();
  // 结印双手
  oCircle(ctx, 0, -40, 10, '#FFE4C8', INK, 1.4);
  oCircle(ctx, 0, -52, 6, '#FFE4C8', INK, 1.3);
  // 头（螺发 + 肉髻 + 白毫 + 长耳垂）
  ctx.save();
  ctx.translate(0, -104);
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#F6D8B8';
    ctx.beginPath(); ctx.ellipse(sd * 17, 4, 5, 13, sd * 0.12, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  }
  sph(ctx, 0, 0, 21, 21, '#FFE9D2', '#F8CFB0', '#D8A688', INK, 1.7);
  // 螺发
  ctx.fillStyle = '#2A2A44';
  ctx.beginPath();
  ctx.arc(0, -2, 22, Math.PI * 1.06, Math.PI * 1.94);
  ctx.quadraticCurveTo(0, -16, -21, -8);
  ctx.closePath(); ctx.fill();
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath(); ctx.arc(i * 6, -20 - Math.abs(i) * -1.5, 3, 0, TAU); ctx.fill();
  }
  // 肉髻
  ctx.beginPath(); ctx.arc(0, -26, 9, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(180,200,255,0.5)'; ctx.lineWidth = 1; ctx.stroke();
  // 白毫（眉间白点）
  ctx.fillStyle = '#FFFDF2';
  ctx.beginPath(); ctx.arc(0, -3, 2.6, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#E8B44A'; ctx.lineWidth = 1; ctx.stroke();
  // 眼（半闭慈悲）
  ctx.strokeStyle = '#3A2A30'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(-7.6, 1, 4, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(7.6, 1, 4, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
  // 眉 + 嘴
  ctx.strokeStyle = '#2A2A44'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-12, -5); ctx.quadraticCurveTo(-8, -8, -4, -5.6);
  ctx.moveTo(12, -5); ctx.quadraticCurveTo(8, -8, 4, -5.6); ctx.stroke();
  ctx.strokeStyle = '#B3604A'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, 8, 5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();
  ctx.restore();
}

export { drawWoodcutterArt, drawSageArt, drawDragonKingArt, DRAGON_PAL, drawDemonKingArt, DEMON_KINGS, drawGhostArt, drawOxHeadArt, drawHorseFaceArt, drawYamaArt, drawTaibaiArt, drawStableOfficerArt, drawJulingArt, drawNezhaArt, drawLiTianwangArt, drawTudigongArt, drawFairyArt, drawChijiaoArt, drawErlangArt, drawLaoziArt, drawRulaiArt };
