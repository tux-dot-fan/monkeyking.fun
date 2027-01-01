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

export { drawWoodcutterArt, drawSageArt, drawDragonKingArt, DRAGON_PAL };
