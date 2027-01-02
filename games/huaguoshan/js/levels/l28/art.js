// ============================================================
//  levels/l28/art.js —— 28-2 · 百花羞（theme: bohua，基于 l27 heisong 派生）
//  波月洞后院：石室 + 百花（公主所植）；终点「公主递家书」（goalKind: princess）
//  两幕：洞中相见 / 后门送别
// ============================================================
import { art as HS, drawHuangpao } from '../l27/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 背景：石壁 + 洞中百花 ---------------- */
function drawBohuaBg(ctx, t, camX) {
  HS.drawBackground(ctx, t, camX);
  // 洞内暖光（比黑松林亮一档）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(40,50,58,0.4)');
  g.addColorStop(0.5, 'rgba(90,96,80,0.22)');
  g.addColorStop(1, 'rgba(30,36,30,0.44)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 石壁（视差 0.4）
  const wx = ((-camX * 0.4) % 900 + 900) % 900 - 180;
  ctx.save();
  ctx.translate(wx, 0);
  ctx.fillStyle = 'rgba(58,68,66,0.8)';
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.quadraticCurveTo(120, 250, 260, 330);
  ctx.quadraticCurveTo(420, 220, 560, 360);
  ctx.quadraticCurveTo(700, 300, 900, 420);
  ctx.lineTo(900, 470); ctx.lineTo(0, 470);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,28,26,0.7)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  // 洞中百花（公主手植，沿地面）
  for (let i = 0; i < 16; i++) {
    const fx = ((i * 97 - camX * 0.85) % (W + 120) + W + 120) % (W + 120) - 60;
    const fy = 448 + (i % 3) * 10;
    const sway = Math.sin(t * 1.4 + i * 0.8) * 5;
    const col = ['#F2A0B8', '#FFD86A', '#C8A0F2', '#FF9A6A'][i % 4];
    ctx.strokeStyle = '#3A6A48'; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(fx, fy + 22);
    ctx.quadraticCurveTo(fx + sway * 0.5, fy + 8, fx + sway, fy - 6);
    ctx.stroke();
    ctx.fillStyle = col;
    for (let k = 0; k < 5; k++) {
      const a = t * 0.4 + k * (TAU / 5) + i;
      ctx.beginPath();
      ctx.ellipse(fx + sway + Math.cos(a) * 5.4, fy - 8 + Math.sin(a) * 5.4, 4, 3, a, 0, TAU);
      ctx.fill();
    }
    ctx.fillStyle = '#FFE066';
    ctx.beginPath(); ctx.arc(fx + sway, fy - 8, 2.8, 0, TAU); ctx.fill();
  }
  // 花瓣飘落
  for (let i = 0; i < 14; i++) {
    const px = ((i * 113 - camX * 0.6 + Math.sin(t * 0.9 + i) * 22) % (W + 60) + W + 60) % (W + 60) - 30;
    const py = ((i * 71 + t * (22 + (i % 4) * 8)) % (H + 20)) - 10;
    ctx.save();
    ctx.translate(px, py); ctx.rotate(t * 1.6 + i);
    ctx.globalAlpha = 0.65;
    ctx.fillStyle = ['#F2A0B8', '#FFD8E2', '#E8A0C8'][i % 3];
    ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 公主（百花羞） ---------------- */
export function drawPrincess(ctx, x, y, t, s = 2.6, withLetter = true) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.5) * 0.7);
  // 影
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath(); ctx.ellipse(0, 1, 15, 4, 0, 0, TAU); ctx.fill();
  // 宫装（藕荷 + 金缘）
  const rg = ctx.createLinearGradient(0, -44, 0, 0);
  rg.addColorStop(0, '#F2E2F6'); rg.addColorStop(0.5, '#C4A8D6'); rg.addColorStop(1, '#7E5E94');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-13, 0); ctx.quadraticCurveTo(-15, -28, -7, -42);
  ctx.lineTo(7, -42); ctx.quadraticCurveTo(15, -28, 13, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 裙褶
  ctx.strokeStyle = 'rgba(90,60,110,0.6)'; ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-4, -30); ctx.quadraticCurveTo(-6, -14, -8, -2);
  ctx.moveTo(4, -30); ctx.quadraticCurveTo(6, -14, 8, -2);
  ctx.stroke();
  // 金缘裙摆 + 绣花
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(-13, -4); ctx.quadraticCurveTo(0, 2, 13, -4); ctx.stroke();
  ctx.fillStyle = 'rgba(232,196,90,0.85)';
  ctx.beginPath(); ctx.arc(0, -16, 2, 0, TAU); ctx.fill();
  // 腰带
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-12, -30, 24, 4.4);
  ctx.strokeStyle = 'rgba(120,90,20,0.85)'; ctx.lineWidth = 1; ctx.strokeRect(-12, -30, 24, 4.4);
  // 广袖（双袖垂下）
  ctx.fillStyle = '#D8C2E4';
  ctx.beginPath();
  ctx.moveTo(-7, -40); ctx.quadraticCurveTo(-19, -34, -18, -18);
  ctx.quadraticCurveTo(-11, -20, -8, -30); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(70,50,90,0.8)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(7, -40); ctx.quadraticCurveTo(19, -34, 18, -18);
  ctx.quadraticCurveTo(11, -20, 8, -30); ctx.closePath(); ctx.fill();
  ctx.stroke();
  // 披帛（飘）
  ctx.strokeStyle = 'rgba(255,246,250,0.9)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-11, -38);
  ctx.quadraticCurveTo(-22 + Math.sin(t * 1.3) * 3, -30, -16, -14);
  ctx.moveTo(11, -38);
  ctx.quadraticCurveTo(22 + Math.sin(t * 1.3 + 1) * 3, -30, 16, -14);
  ctx.stroke();
  // 头（面）
  sph(ctx, 0, -52, 9.2, 9.6, '#FFF0E6', '#F8D8C6', '#E0B8A6', INK, 1.4);
  // 发（中分 + 双鬓 + 高髻）
  ctx.fillStyle = '#241C20';
  ctx.beginPath();
  ctx.arc(0, -57, 9.6, Math.PI, 0);
  ctx.quadraticCurveTo(4, -55, 0, -55);
  ctx.quadraticCurveTo(-4, -55, -9.6, -57);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-9.4, -56, 4.2, 6.4, 0.2, 0, TAU);
  ctx.ellipse(9.4, -56, 4.2, 6.4, -0.2, 0, TAU);
  ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -68, 5.4, 4.6, 0, 0, TAU); ctx.fill();
  // 花冠（5 朵小花 + 珠）
  const cols = ['#FF9AB4', '#FFD86A', '#C8A0F2', '#FF9A6A'];
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI * 0.88 + i * (Math.PI * 0.19);
    ctx.fillStyle = cols[i % 4];
    ctx.beginPath();
    ctx.arc(Math.cos(a) * 10.4, -62 + Math.sin(a) * 8, 3.2, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(120,60,80,0.55)'; ctx.lineWidth = 0.7; ctx.stroke();
  }
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.arc(0, -72, 3.2, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(120,90,20,0.8)'; ctx.lineWidth = 0.8; ctx.stroke();
  // 眉（含愁：八字）
  ctx.strokeStyle = '#3A2A2A'; ctx.lineWidth = 1.2; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-6.6, -54.6); ctx.quadraticCurveTo(-4, -56.8, -1.6, -55.6);
  ctx.moveTo(6.6, -54.6); ctx.quadraticCurveTo(4, -56.8, 1.6, -55.6);
  ctx.stroke();
  // 眼（眼白 + 瞳 + 泪）
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.ellipse(-4, -51.4, 2.3, 2.1, 0, 0, TAU); ctx.ellipse(4, -51.4, 2.3, 2.1, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-4, -51.2, 1.5, 0, TAU); ctx.arc(4, -51.2, 1.5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(-4.6, -52, 0.6, 0, TAU); ctx.arc(3.4, -52, 0.6, 0, TAU); ctx.fill();
  // 腮红 + 唇 + 鼻
  ctx.fillStyle = 'rgba(255,150,150,0.45)';
  ctx.beginPath(); ctx.arc(-6.4, -47.4, 2.2, 0, TAU); ctx.arc(6.4, -47.4, 2.2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.ellipse(0, -45.2, 2.3, 1.3, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(150,80,70,0.5)'; ctx.lineWidth = 0.8;
  ctx.beginPath(); ctx.moveTo(-0.8, -47.2); ctx.quadraticCurveTo(0, -46.6, 0.8, -47.2); ctx.stroke();
  // 泪（面颊一侧）
  ctx.fillStyle = 'rgba(190,232,255,0.95)';
  ctx.beginPath(); ctx.ellipse(-5.6, -48.6, 1.2, 2, 0.2, 0, TAU); ctx.fill();
  // 手捧家书
  if (withLetter) {
    ctx.save();
    ctx.translate(14, -26);
    ctx.rotate(-0.16);
    oRR(ctx, -10, -7, 20, 14, 2, '#FBF3DA', '#B8742E', 1.4);
    ctx.fillStyle = 'rgba(40,26,20,0.6)';
    ctx.fillRect(-6, -3, 12, 1.4); ctx.fillRect(-6, 0, 9, 1.4);
    // 火漆印
    ctx.fillStyle = '#C8362E';
    ctx.beginPath(); ctx.arc(5, 3.4, 2.4, 0, TAU); ctx.fill();
    ctx.restore();
    // 双手
    ctx.fillStyle = '#FFF0E6';
    ctx.beginPath(); ctx.arc(10, -22, 3.2, 0, TAU); ctx.arc(18, -26, 3.2, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(120,80,60,0.6)'; ctx.lineWidth = 0.9; ctx.stroke();
  } else {
    // 挥手/指路手势
    ctx.fillStyle = '#FFF0E6';
    ctx.beginPath(); ctx.arc(16, -30 + Math.sin(t * 2.4) * 1.6, 3.2, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(120,80,60,0.6)'; ctx.lineWidth = 0.9; ctx.stroke();
  }
  ctx.restore();
}

/* 名牌 / 气泡 */
function namePlate28(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(26,20,26,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble28(ctx, x, y, lines2, tailX, fs) {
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
  ctx.fillStyle = 'rgba(255,250,246,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(140,90,110,0.72)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,246,0.94)'; ctx.fill();
  ctx.fillStyle = '#3A2434';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 洞中石室底景（石壁 + 石灯 + 石榻 + 花丛） */
function caveBg28(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A222C');
  g.addColorStop(0.34, '#33404A');
  g.addColorStop(0.68, '#4A5A52');
  g.addColorStop(1, '#141C18');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 石壁（岩棱）
  ctx.fillStyle = '#222E2A';
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 250);
  ctx.lineTo(900, 216); ctx.lineTo(800, 256); ctx.lineTo(690, 220);
  ctx.lineTo(560, 258); ctx.lineTo(430, 218); ctx.lineTo(300, 256);
  ctx.lineTo(170, 214); ctx.lineTo(60, 250); ctx.lineTo(0, 220);
  ctx.closePath(); ctx.fill();
  // 地面
  ctx.fillStyle = '#1A2420';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#2C3A34';
  ctx.fillRect(0, 424, W, 5);
  // 石灯两盏（暖光）
  for (const lx of [300, 700]) {
    ctx.fillStyle = '#3A4438';
    ctx.fillRect(lx - 9, 336, 18, 88);
    ctx.fillStyle = '#5A6656';
    ctx.beginPath();
    ctx.moveTo(lx - 20, 336); ctx.lineTo(lx - 14, 312); ctx.lineTo(lx + 14, 312); ctx.lineTo(lx + 20, 336);
    ctx.closePath(); ctx.fill();
    const lg = ctx.createRadialGradient(lx, 306, 4, lx, 306, 110);
    lg.addColorStop(0, `rgba(255,206,120,${0.6 + Math.sin(t * 4 + lx) * 0.12})`);
    lg.addColorStop(1, 'rgba(255,150,60,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(lx, 306, 110, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFB03A';
    ctx.beginPath(); ctx.ellipse(lx, 304, 6, 9, 0, 0, TAU); ctx.fill();
  }
  // 洞中花丛（公主所植）
  for (let i = 0; i < 10; i++) {
    const fx = 720 + i * 34;
    const sway = Math.sin(t * 1.4 + i) * 5;
    ctx.strokeStyle = '#3A6A48'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(fx, 424); ctx.quadraticCurveTo(fx + sway * 0.5, 400, fx + sway, 378); ctx.stroke();
    ctx.fillStyle = ['#F2A0B8', '#FFD86A', '#C8A0F2'][i % 3];
    for (let k = 0; k < 5; k++) {
      const a = k * (TAU / 5) + i;
      ctx.beginPath();
      ctx.ellipse(fx + sway + Math.cos(a) * 6, 372 + Math.sin(a) * 6, 4.6, 3.4, a, 0, TAU);
      ctx.fill();
    }
    ctx.fillStyle = '#FFE066';
    ctx.beginPath(); ctx.arc(fx + sway, 372, 2.8, 0, TAU); ctx.fill();
  }
}

/* ---------------- 序幕：洞中相见（百花羞递家书） ---------------- */
function sceneMeet(ctx, t, prog) {
  caveBg28(ctx, t);

  /* ---- 石榻上醉卧的黄袍怪（酒坛 + 醉意 Zzz） ---- */
  ctx.save();
  ctx.translate(560, 400);
  // 石榻
  ctx.fillStyle = '#4A544E';
  ctx.beginPath();
  ctx.moveTo(-96, 0); ctx.lineTo(-88, -22); ctx.lineTo(88, -22); ctx.lineTo(96, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(14,20,18,0.9)'; ctx.lineWidth = 2; ctx.stroke();
  // 醉卧的黄袍怪（横躺：旋转 -1.35）
  ctx.save();
  ctx.translate(-14, -22);
  ctx.rotate(-1.35);
  drawHuangpao(ctx, 0, 0, t * 0.6, 0.92, 1);
  ctx.restore();
  // 酒坛 2 只
  for (const [jx, js] of [[62, 1.0], [80, 0.86]]) {
    ctx.save();
    ctx.translate(jx, -8);
    ctx.scale(js, js);
    ctx.fillStyle = '#6A5A44';
    ctx.beginPath();
    ctx.moveTo(-10, 0); ctx.quadraticCurveTo(-14, -16, -6, -22);
    ctx.lineTo(6, -22); ctx.quadraticCurveTo(14, -16, 10, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(20,16,10,0.9)'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#8A7658';
    ctx.beginPath(); ctx.ellipse(0, -24, 7, 2.6, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#C8362E';
    ctx.fillRect(-8, -28, 16, 5);
    ctx.restore();
  }
  ctx.restore();
  // 醉意 Zzz
  ctx.save();
  ctx.fillStyle = 'rgba(226,240,255,0.9)';
  ctx.font = `700 18px ${FONT}`;
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.6 + i * 0.33) % 1;
    ctx.globalAlpha = 0.85 * (1 - ph);
    ctx.fillText('z', 520 + i * 13, 306 - ph * 34 - i * 10);
  }
  ctx.restore();
  namePlate28(ctx, 556, 254, '黄袍怪 · 醉卧石榻', 'THE FIEND, DRUNK', 12);

  /* ---- 公主（中右，捧家书） ---- */
  drawPrincess(ctx, 690, 424, t, 1.95, true);
  namePlate28(ctx, 690, 202, '百花羞 · 宝象国三公主', 'PRINCESS BAIHUAXIU', 12);
  bubble28(ctx, 520, 232, getLang() === 'zh'
    ? ['长老莫怕，我本宝象国三公主，', '被这怪摄来十三年。这信烦你', '带到父王面前！']
    : ['Fear not — I am the third princess', 'of Baoxiang, stolen here 13 years', 'ago. Carry this letter to my father!'], 664);

  /* ---- 唐僧（左，松绑落地、惊喜合掌） ---- */
  ctx.save();
  ctx.translate(300, 424);
  ctx.scale(1.9, 1.9);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 松开的绳索落地
  ctx.strokeStyle = '#E0C070'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(236, 420); ctx.bezierCurveTo(262, 408, 284, 424, 316, 416);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(90,70,20,0.7)'; ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(236, 416); ctx.bezierCurveTo(262, 404, 284, 420, 316, 412);
  ctx.stroke();
  namePlate28(ctx, 300, 300, '唐僧 · 松了绑', 'TANG MONK FREED', 12);
  bubble28(ctx, 300, 224, getLang() === 'zh'
    ? ['贫僧记下了。', '定送到你父王手中！']
    : ['I will remember.', 'It shall reach your father!'], 300);

  /* ---- 花瓣飘落 ---- */
  for (let i = 0; i < 16; i++) {
    const px = (i * 73 + t * (24 + (i % 4) * 10)) % W;
    const py = 180 + ((i * 111 + t * (26 + (i % 3) * 12)) % 240);
    ctx.save();
    ctx.translate(px, py); ctx.rotate(t * 1.7 + i);
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = ['#F2A0B8', '#FFD8E2', '#E8A0C8'][i % 3];
    ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 结局幕：后门送别 ---------------- */
function sceneEscape(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E2A44');
  g.addColorStop(0.34, '#4A5A6E');
  g.addColorStop(0.66, '#B8A48C');
  g.addColorStop(1, '#181E1A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远山
  ctx.fillStyle = 'rgba(36,44,48,0.82)';
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.quadraticCurveTo(240, 250, 490, 334);
  ctx.quadraticCurveTo(720, 258, W, 340);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  // 地面
  ctx.fillStyle = '#222A26';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#33403A';
  ctx.fillRect(0, 424, W, 6);

  /* ---- 后门（石拱 + 木门半开 + 门内灯火） ---- */
  ctx.save();
  ctx.translate(170, 424);
  ctx.fillStyle = '#3A443E';
  ctx.beginPath();
  ctx.moveTo(-104, 0); ctx.lineTo(-104, -150);
  ctx.quadraticCurveTo(-40, -212, 34, -150);
  ctx.lineTo(34, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 门内暖光（半开的缝）
  ctx.fillStyle = `rgba(255,232,168,${0.55 + Math.sin(t * 2) * 0.12})`;
  ctx.beginPath();
  ctx.moveTo(8, -140); ctx.lineTo(30, -150); ctx.lineTo(34, 0); ctx.lineTo(8, 0);
  ctx.closePath(); ctx.fill();
  // 门板
  ctx.fillStyle = '#5A4228';
  ctx.beginPath();
  ctx.moveTo(-100, -146); ctx.quadraticCurveTo(-40, -202, 8, -146);
  ctx.lineTo(8, 0); ctx.lineTo(-100, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 门环
  ctx.fillStyle = '#C8A254';
  ctx.beginPath(); ctx.arc(-26, -74, 6, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(50,34,10,0.9)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
  namePlate28(ctx, 170, 222, '波月洞 · 后门', 'THE BACK GATE', 12);

  /* ---- 公主（门边，指路） ---- */
  drawPrincess(ctx, 296, 424, t, 1.9, false);
  namePlate28(ctx, 296, 300, '百花羞', 'BAIHUAXIU', 13);
  bubble28(ctx, 320, 218, getLang() === 'zh'
    ? ['此去宝象国，只有百余里。', '长老快走，切莫再被', '那怪撞见！']
    : ['Baoxiang is barely a hundred li', 'from here. Go quickly — do not let', 'the fiend see you!'], 306);

  /* ---- 唐僧（中，辞别、怀中抱家书） ---- */
  ctx.save();
  ctx.translate(520, 424);
  ctx.scale(1.9, 1.9);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 怀中家书（火漆）
  ctx.save();
  ctx.translate(500, 366);
  ctx.rotate(0.14);
  oRR(ctx, -13, -9, 26, 18, 3, '#FBF3DA', '#B8742E', 1.6);
  ctx.fillStyle = 'rgba(40,26,20,0.6)';
  ctx.fillRect(-8, -4, 16, 1.5); ctx.fillRect(-8, -1, 12, 1.5);
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.arc(6, 5, 2.6, 0, TAU); ctx.fill();
  ctx.restore();
  namePlate28(ctx, 520, 300, '唐僧', 'TANG MONK', 13);
  bubble28(ctx, 660, 250, getLang() === 'zh'
    ? ['公主保重，贫僧去了。']
    : ['Take care, Princess. I am off.'], 540, 12);

  /* ---- 西去山道 + 里程碑 ---- */
  ctx.save();
  ctx.strokeStyle = 'rgba(206,192,158,0.75)';
  ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(600, 424);
  ctx.quadraticCurveTo(760, 410, 940, 416);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(240,228,190,0.5)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(600, 420); ctx.quadraticCurveTo(760, 406, 940, 412); ctx.stroke();
  // 里程碑
  ctx.fillStyle = '#8A8478';
  ctx.beginPath();
  ctx.moveTo(880, 424); ctx.lineTo(884, 388); ctx.lineTo(896, 388); ctx.lineTo(900, 424);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,18,12,0.9)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();
  namePlate28(ctx, 892, 372, '西去 · 宝象国 百余里', 'TO BAOXIANG: 100+ LI', 11);
  // 远处两点灯火（洞还在身后）
  for (const lx of [1040, 1096]) {
    const lg = ctx.createRadialGradient(lx, 330, 4, lx, 330, 64);
    lg.addColorStop(0, `rgba(255,196,110,${0.55 + Math.sin(t * 3 + lx) * 0.12})`);
    lg.addColorStop(1, 'rgba(255,140,60,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(lx, 330, 64, 0, TAU); ctx.fill();
    ctx.fillStyle = '#D8342C';
    ctx.beginPath(); ctx.ellipse(lx, 330, 8, 11, 0, 0, TAU); ctx.fill();
  }
  namePlate28(ctx, 1068, 296, '身后 · 波月洞', 'BEHIND: THE CAVE', 11);

  /* ---- 花瓣 ---- */
  for (let i = 0; i < 18; i++) {
    const px = (i * 79 + t * (26 + (i % 4) * 10)) % W;
    const py = 190 + ((i * 101 + t * (24 + (i % 3) * 12)) % 230);
    ctx.save();
    ctx.translate(px, py); ctx.rotate(t * 1.5 + i);
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = ['#F2A0B8', '#FFD8E2'][i % 2];
    ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 终点：公主递家书（goalKind: princess） ---------------- */
function drawPrincessGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 300 || x + w < -300) return;
  const cx = x + w / 2, by = y + h;
  // 柔光（洞中一线天光）
  const gl = ctx.createRadialGradient(cx, by - 130, 10, cx, by - 130, 220);
  gl.addColorStop(0, `rgba(255,236,214,${0.28 + Math.sin(t * 2) * 0.07})`);
  gl.addColorStop(1, 'rgba(255,220,190,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 240, by - 350, 480, 390);
  // 石阶
  ctx.fillStyle = '#3A443E';
  for (let i = 0; i < 2; i++) ctx.fillRect(cx - 70 - i * 14, by - 14 + i * 7, 150 + i * 28, 7);
  drawPrincess(ctx, cx, by - 14, t, 3.0, true);
  // 家书上的微光（提示目标）
  ctx.save();
  ctx.globalAlpha = 0.6 + Math.sin(t * 3) * 0.2;
  const lg = ctx.createRadialGradient(cx + 44, by - 100, 2, cx + 44, by - 100, 44);
  lg.addColorStop(0, 'rgba(255,246,200,0.9)');
  lg.addColorStop(1, 'rgba(255,230,150,0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.arc(cx + 44, by - 100, 44, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.beginPath(); ctx.ellipse(cx, by + 2, 46, 9, 0, 0, TAU); ctx.fill();
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'princess') {
    HS.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  HS.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 300 || e.x > cam + W + 300) continue;
    drawPrincessGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：洞中相见 ---------------- */
export const art = {
  ...HS,
  name: 'bohua',
  staticTiles: true,
  drawBackground: drawBohuaBg,
  drawEntities,
  scenes: {
    ...HS.scenes,
    meet: sceneMeet,
    escape: sceneEscape,
  },
};
