// ============================================================
//  levels/l30/art.js —— 30-1 · 波月洞之战（theme: wuzhan，基于 l27 heisong 派生）
//  洞口雪地/杀场：终点沿用波月洞（goalKind: mooncave）
//  两幕：八戒沙僧双战黄袍怪 / 八戒败走·沙僧被擒
// ============================================================
import { art as HS, drawHuangpao } from '../l27/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 序幕：双战黄袍怪 ---------------- */
/* 名牌 / 气泡 */
function namePlate30(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(16,20,18,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble30(ctx, x, y, lines2, tailX, fs) {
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

/* 洞前战场底景（夜 + 远山 + 洞口石碣 + 火把） */
function fieldBg30(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0E1620');
  g.addColorStop(0.36, '#26323A');
  g.addColorStop(0.68, '#3E4A44');
  g.addColorStop(1, '#0C1210');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 山影
  ctx.fillStyle = 'rgba(20,28,30,0.9)';
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.quadraticCurveTo(220, 236, 470, 326);
  ctx.quadraticCurveTo(720, 240, W, 330);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  // 洞口（右上，山凹里）
  ctx.save();
  const cg = ctx.createLinearGradient(0, 200, 0, 330);
  cg.addColorStop(0, '#232E36'); cg.addColorStop(1, '#0C1216');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.moveTo(940, 330); ctx.quadraticCurveTo(946, 246, 1004, 224);
  ctx.quadraticCurveTo(1064, 246, 1070, 330);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(8,14,18,0.9)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#080C0E';
  ctx.beginPath();
  ctx.moveTo(978, 330); ctx.quadraticCurveTo(982, 276, 1004, 264);
  ctx.quadraticCurveTo(1028, 276, 1032, 330);
  ctx.closePath(); ctx.fill();
  // 洞口暖光（洞里灯火）
  const og = ctx.createRadialGradient(1004, 300, 6, 1004, 300, 120);
  og.addColorStop(0, `rgba(255,186,96,${0.4 + Math.sin(t * 3) * 0.08})`);
  og.addColorStop(1, 'rgba(255,140,60,0)');
  ctx.fillStyle = og;
  ctx.beginPath(); ctx.arc(1004, 300, 120, 0, TAU); ctx.fill();
  ctx.restore();
  namePlate30(ctx, 1004, 208, '波月洞', 'MOON-WAVE CAVE', 12);
  // 地面
  ctx.fillStyle = '#18201C';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#2A342E';
  ctx.fillRect(0, 424, W, 5);
  ctx.strokeStyle = 'rgba(80,96,80,0.5)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 20; i++) {
    const gx = 18 + i * 58 + (i % 3) * 10;
    ctx.beginPath();
    ctx.moveTo(gx, 428);
    ctx.quadraticCurveTo(gx + 3, 418, gx + (i % 2 ? 8 : -6), 410 + (i % 3) * 3);
    ctx.stroke();
  }
  // 火把 2 根
  for (const fx of [130, 800]) {
    ctx.strokeStyle = '#4A3A26'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(fx, 424); ctx.lineTo(fx + 6, 330); ctx.stroke();
    const fg = ctx.createRadialGradient(fx + 6, 318, 6, fx + 6, 318, 130);
    fg.addColorStop(0, `rgba(255,196,110,${0.6 + Math.sin(t * 5 + fx) * 0.14})`);
    fg.addColorStop(1, 'rgba(255,140,60,0)');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.arc(fx + 6, 318, 130, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFB03A';
    for (let k = 0; k < 3; k++) {
      const hh = 34 + Math.sin(t * 7 + k * 2 + fx) * 11;
      ctx.beginPath();
      ctx.moveTo(fx - 9 + k * 9, 324);
      ctx.quadraticCurveTo(fx - 2 + k * 9, 324 - hh * 0.6, fx + 6 + k * 9, 324 - hh);
      ctx.quadraticCurveTo(fx + 10 + k * 9, 324 - hh * 0.5, fx + 15 + k * 9, 324);
      ctx.closePath(); ctx.fill();
    }
  }
}

/* ---------------- 序幕：八戒沙僧双战黄袍怪 ---------------- */
function sceneFight(ctx, t, prog) {
  fieldBg30(ctx, t);

  /* ---- 黄袍怪（中，钢刀横扫） ---- */
  ctx.save();
  ctx.translate(636, 424);
  ctx.scale(-1, 1);           // 镜像：钢刀朝左
  drawHuangpao(ctx, 0, 0, t, 2.2);
  ctx.restore();
  namePlate30(ctx, 636, 250, '黄袍怪', 'THE YELLOW-ROBED FIEND', 12);

  /* ---- 八戒（左，举耙叫阵） ---- */
  ctx.save();
  ctx.translate(330, 424);
  ctx.scale(1.85, 1.85);
  const pb = pose({ animT: t, onGround: true, attackT: 0.55, forceAng: -1 });
  pb.hero = { body: 'bajie' }; pb.blink = 0;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate30(ctx, 330, 300, '猪八戒', 'BAJIE', 13);
  bubble30(ctx, 300, 214, getLang() === 'zh'
    ? ['泼怪！快把我师父', '与公主送出来！']
    : ['Fiend! Send out my master', 'and the princess at once!'], 330, 12);

  /* ---- 沙僧（右，月牙铲助战） ---- */
  ctx.save();
  ctx.translate(840, 424);
  ctx.scale(1.8, 1.8);
  const ps = pose({ animT: t, onGround: true, attackT: 0.5, forceAng: -1 });
  ps.hero = { body: 'sha' }; ps.blink = 0;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  namePlate30(ctx, 840, 306, '沙僧', 'SHA MONK', 13);
  bubble30(ctx, 852, 232, getLang() === 'zh'
    ? ['大师兄不在，', '你我须得齐心！']
    : ['With Wukong gone,', 'we two must stand together!'], 840, 12);

  /* ---- 兵器交击：火花 + 闪光 + 十字星 ---- */
  const sx = 470, sy = 336;
  for (let i = 0; i < 10; i++) {
    const ph = (t * 1.6 + i * 0.1) % 1;
    const a = -Math.PI * 0.5 + (i - 5) * 0.32;
    const dd = 18 + ph * 66;
    ctx.save();
    ctx.globalAlpha = 1 - ph;
    ctx.fillStyle = i % 2 ? '#FFF3B0' : '#FFD04A';
    ctx.beginPath();
    ctx.arc(sx + Math.cos(a) * dd, sy + Math.sin(a) * dd, 4 - ph * 2.4, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  const fl = ctx.createRadialGradient(sx, sy, 4, sx, sy, 100 + Math.sin(t * 9) * 16);
  fl.addColorStop(0, 'rgba(255,252,230,0.95)');
  fl.addColorStop(0.4, 'rgba(255,224,130,0.5)');
  fl.addColorStop(1, 'rgba(255,200,90,0)');
  ctx.fillStyle = fl;
  ctx.beginPath(); ctx.arc(sx, sy, 104, 0, TAU); ctx.fill();
  ctx.save();
  ctx.globalAlpha = 0.8 + Math.sin(t * 11) * 0.15;
  ctx.strokeStyle = '#FFFDF0'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  const cr = 46 + Math.sin(t * 11) * 10;
  ctx.beginPath();
  ctx.moveTo(sx - cr, sy); ctx.lineTo(sx + cr, sy);
  ctx.moveTo(sx, sy - cr * 0.8); ctx.lineTo(sx, sy + cr * 0.8);
  ctx.stroke();
  ctx.restore();
  // 尘土
  for (let i = 0; i < 12; i++) {
    const ph = (t * 0.7 + i * 0.083) % 1;
    ctx.fillStyle = `rgba(190,180,150,${0.28 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(360 + (i % 5) * 66, 420 - ph * 36, 16 + ph * 18, 8 + ph * 7, 0, 0, TAU);
    ctx.fill();
  }

  /* ---- 题板 ---- */
  ctx.save();
  ctx.translate(430, 210);
  oRR(ctx, -150, -16, 300, 32, 6, 'rgba(12,18,16,0.86)', '#E8C45A', 1.8);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '洞前叫阵 · 双战黄袍怪' : 'TWO AGAINST THE FIEND', 0, 1);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 火星 ---- */
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.6 + i * 0.05) % 1;
    ctx.fillStyle = `rgba(255,180,90,${0.5 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(120 + (i * 97) % (W - 200), 300 - ph * 200, 2 + (i % 3), 0, TAU);
    ctx.fill();
  }
}

/* ---------------- 结局幕：八戒败走 · 沙僧被擒 ---------------- */
function sceneRout(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#101A20');
  g.addColorStop(0.36, '#2C3A40');
  g.addColorStop(0.68, '#465048');
  g.addColorStop(1, '#0C1210');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(22,30,32,0.88)';
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.quadraticCurveTo(240, 250, 480, 332);
  ctx.quadraticCurveTo(720, 252, W, 336);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  // 洞口（远景右）
  ctx.save();
  ctx.fillStyle = '#1A242C';
  ctx.beginPath();
  ctx.moveTo(1060, 330); ctx.quadraticCurveTo(1068, 250, 1120, 230);
  ctx.quadraticCurveTo(1176, 250, 1184, 330);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#080C0E';
  ctx.beginPath();
  ctx.moveTo(1096, 330); ctx.quadraticCurveTo(1100, 280, 1120, 268);
  ctx.quadraticCurveTo(1142, 280, 1146, 330);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  // 地面
  ctx.fillStyle = '#18201C';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#2A342E';
  ctx.fillRect(0, 424, W, 5);

  /* ---- 草丛（八戒钻进去） ---- */
  for (let i = 0; i < 16; i++) {
    const gx = 30 + i * 24;
    const hh = 62 + Math.sin(i * 1.7) * 26;
    ctx.fillStyle = i % 2 ? '#22381E' : '#2A4424';
    ctx.beginPath();
    ctx.moveTo(gx, 424);
    ctx.quadraticCurveTo(gx + 12, 424 - hh * 0.6, gx + 6 + Math.sin(t * 2 + i) * 6, 424 - hh);
    ctx.quadraticCurveTo(gx + 22, 424 - hh * 0.5, gx + 26, 424);
    ctx.closePath(); ctx.fill();
  }

  /* ---- 八戒钻进草里（露个屁股 + 尾巴）+ 丢掉的耙 ---- */
  ctx.save();
  ctx.translate(158, 420);
  ctx.rotate(-0.62);
  ctx.scale(1.62, 1.62);
  const pb = pose({ animT: t, onGround: false, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' }; pb.noSword = true; pb.blink = 0;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 盖在身上的草
  for (let i = 0; i < 8; i++) {
    const gx = 96 + i * 22;
    const hh = 78 + Math.sin(i * 1.4) * 24;
    ctx.fillStyle = i % 2 ? '#2A4424' : '#22381E';
    ctx.beginPath();
    ctx.moveTo(gx, 424);
    ctx.quadraticCurveTo(gx + 14, 424 - hh * 0.6, gx + 7 + Math.sin(t * 2.4 + i) * 6, 424 - hh);
    ctx.quadraticCurveTo(gx + 24, 424 - hh * 0.5, gx + 28, 424);
    ctx.closePath(); ctx.fill();
  }
  // 掉在地上的耙（九齿清楚）
  ctx.save();
  ctx.translate(210, 410);
  ctx.rotate(0.28);
  ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, -6); ctx.stroke();
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(-38, 0); ctx.lineTo(38, -6); ctx.stroke();
  ctx.strokeStyle = '#C8D2DC'; ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(38, -6); ctx.lineTo(48 + i * 2, -20 - i * 2.6);
    ctx.stroke();
  }
  ctx.restore();
  namePlate30(ctx, 150, 336, '猪八戒 · 弃耙钻草而逃', 'BAJIE FLEES INTO THE GRASS', 11);

  /* ---- 黄袍怪（中，按住沙僧） ---- */
  drawHuangpao(ctx, 700, 424, t, 2.1);
  namePlate30(ctx, 700, 250, '黄袍怪', 'THE YELLOW-ROBED FIEND', 12);
  bubble30(ctx, 742, 306, getLang() === 'zh'
    ? ['你师父已在我手里，', '倒要拿你去见你师父！']
    : ['Your master is already mine —', 'now take me to him with you!'], 700, 12);

  /* ---- 沙僧（右，被按倒捆绑） ---- */
  ctx.save();
  ctx.translate(880, 424);
  ctx.rotate(-1.3);
  ctx.scale(1.66, 1.66);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' }; ps.noSword = true; ps.blink = 0;
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  // 捆绳（三道）
  ctx.strokeStyle = '#E0C070'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const ry of [372, 392, 410]) {
    ctx.beginPath();
    ctx.moveTo(830, ry); ctx.quadraticCurveTo(884, ry + 9, 936, ry);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(90,70,20,0.7)'; ctx.lineWidth = 1.3;
  for (const ry of [372, 392, 410]) {
    ctx.beginPath();
    ctx.moveTo(830, ry - 3); ctx.quadraticCurveTo(884, ry + 6, 936, ry - 3);
    ctx.stroke();
  }
  // 黄袍怪压在沙僧肩上的手臂（掌 = 青靛色）
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(760, 316); ctx.quadraticCurveTo(812, 300, 856, 312);
  ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(760, 309); ctx.quadraticCurveTo(812, 293, 856, 305); ctx.stroke();
  ctx.fillStyle = '#5C7BA8';
  ctx.beginPath(); ctx.arc(862, 312, 15, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  namePlate30(ctx, 892, 332, '沙僧 · 被擒', 'SHA MONK SEIZED', 12);
  // 被打落的月牙铲
  ctx.save();
  ctx.translate(1000, 414);
  ctx.rotate(-0.06);
  ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-46, 0); ctx.lineTo(46, 0); ctx.stroke();
  ctx.strokeStyle = '#8A8E98'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(-44, 0); ctx.lineTo(44, 0); ctx.stroke();
  ctx.fillStyle = '#C8CEDC';
  ctx.beginPath(); ctx.arc(52, 0, 11, Math.PI * 0.55, Math.PI * 1.45); ctx.stroke();
  ctx.restore();

  /* ---- 八戒气泡（逃跑） ---- */
  bubble30(ctx, 246, 246, getLang() === 'zh'
    ? ['不好！手软脚麻——', '先走一步罢！']
    : ['Uh oh — my arms are failing…', 'I am getting out of here!'], 168, 12);

  /* ---- 落款 ---- */
  ctx.save();
  ctx.translate(520, 400);
  oRR(ctx, -172, -15, 344, 30, 5, 'rgba(12,16,14,0.84)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh'
    ? '八九回合 · 八戒手软弃耙 · 沙僧被擒'
    : 'Eight or nine rounds: Bajie fled, Sha was taken', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 落叶 + 火星 ---- */
  for (let i = 0; i < 20; i++) {
    const px = ((i * 149 + t * (30 + (i % 4) * 12)) % (W + 70)) - 35;
    const py = 190 + ((i * 83 + t * 26) % 220);
    ctx.fillStyle = `rgba(226,214,190,${0.16 + (i % 3) * 0.05})`;
    ctx.beginPath(); ctx.arc(px, py, 2 + (i % 3), 0, TAU); ctx.fill();
  }
}

export const art = {
  ...HS,
  name: 'wuzhan',
  staticTiles: true,
  scenes: {
    ...HS.scenes,
    fight: sceneFight,
    rout: sceneRout,
  },
};
