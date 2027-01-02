// ============================================================
//  levels/l40/art.js —— 38-1 · 借尸还魂（theme: jindan，基于 l15 furnace 派生）
//  第39回：悟空上兜率宫求老君九转还魂丹，度入国王口中——三年故主复活
//  终点「九转还魂丹」（goalKind: pill）
//  两幕：兜率宫求丹 / 金丹还魂
// ============================================================
import { art as FUR } from '../l15/art.js';
import { drawLaojun } from '../l37/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 终点：九转还魂丹（goalKind: pill） ---------------- */
function drawPillGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 340 || x + w < -340) return;
  const cx = x + w / 2, by = y + h;

  // 金光（丹光冲天）
  const gl = ctx.createLinearGradient(0, by - 460, 0, by);
  gl.addColorStop(0, 'rgba(255,236,150,0)');
  gl.addColorStop(0.55, `rgba(255,224,120,${0.26 + Math.sin(t * 2.4) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,238,170,0.5)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 130, by - 460, 260, 460);

  // 丹炉（三足鼎，铜色，炉口冒火与烟）
  ctx.save();
  ctx.translate(cx, by - 20);
  const fg = ctx.createLinearGradient(-90, -160, 90, 0);
  fg.addColorStop(0, '#C89A50'); fg.addColorStop(0.5, '#8A6428'); fg.addColorStop(1, '#4E3614');
  ctx.fillStyle = fg;
  // 炉身
  ctx.beginPath();
  ctx.moveTo(-76, -130);
  ctx.quadraticCurveTo(-92, -60, -66, -18);
  ctx.lineTo(66, -18);
  ctx.quadraticCurveTo(92, -60, 76, -130);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 炉口沿
  ctx.fillStyle = '#E8C074';
  ctx.beginPath();
  ctx.moveTo(-88, -132); ctx.lineTo(88, -132); ctx.lineTo(78, -152); ctx.lineTo(-78, -152);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 三足
  for (const [dx, r] of [[-52, 1], [0, 1.2], [52, 1]]) {
    ctx.fillStyle = '#6A4A1E';
    ctx.beginPath();
    ctx.moveTo(dx - 12 * r, -18); ctx.lineTo(dx + 12 * r, -18); ctx.lineTo(dx + 8 * r, 22); ctx.lineTo(dx - 8 * r, 22);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  }
  // 炉身八卦纹
  ctx.strokeStyle = 'rgba(255,230,160,0.7)'; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-40 + i * 26, -96);
    ctx.lineTo(-28 + i * 26, -96);
    ctx.moveTo(-40 + i * 26, -84);
    ctx.lineTo(-28 + i * 26, -84);
    ctx.stroke();
  }
  // 炉火
  for (let k = 0; k < 5; k++) {
    const hh = 50 + Math.sin(t * 6 + k * 1.4) * 16;
    ctx.fillStyle = k % 2 ? 'rgba(255,150,60,0.9)' : 'rgba(255,214,110,0.9)';
    ctx.beginPath();
    ctx.moveTo(-52 + k * 26, -152);
    ctx.quadraticCurveTo(-40 + k * 26, -152 - hh * 0.6, -30 + k * 26, -152 - hh);
    ctx.quadraticCurveTo(-18 + k * 26, -152 - hh * 0.5, -8 + k * 26, -152);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  // 悬在炉上的金丹（九转还魂丹，缓缓转动发光）
  const bob = Math.sin(t * 1.5) * 10;
  ctx.save();
  ctx.translate(cx, by - 300 + bob);
  const hg = ctx.createRadialGradient(0, 0, 6, 0, 0, 90);
  hg.addColorStop(0, `rgba(255,250,210,${0.9 + Math.sin(t * 3) * 0.1})`);
  hg.addColorStop(0.4, 'rgba(255,216,110,0.42)');
  hg.addColorStop(1, 'rgba(255,200,80,0)');
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.arc(0, 0, 90, 0, TAU); ctx.fill();
  // 丹丸
  const pg = ctx.createRadialGradient(-10, -12, 4, 0, 0, 34);
  pg.addColorStop(0, '#FFFBE0'); pg.addColorStop(0.5, '#FFD85A'); pg.addColorStop(1, '#C88A18');
  ctx.fillStyle = pg;
  ctx.beginPath(); ctx.arc(0, 0, 32, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 2.6; ctx.stroke();
  // 丹纹（九转螺纹）
  ctx.strokeStyle = 'rgba(180,120,20,0.6)'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(0, 0, 26 - i * 7, 10 - i * 3, t * 0.6 + i, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();

  // 绕丹的灵气环
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.6 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(255,236,170,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(cx, by - 300, 50 + ph * 90, 18 + ph * 34, 0, 0, TAU);
    ctx.stroke();
  }
  // 星屑
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.4 + i * 0.056) % 1;
    sparkle(ctx, cx - 130 + (i * 47) % 260, by - 60 - ph * 380, 2.6 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'pill') {
    FUR.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  FUR.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 340 || e.x > cam + W + 340) continue;
    drawPillGoal(ctx, e, t, cam);
  }
}

/* ---------------- 国王（复活前后） ---------------- */
function drawKingAlive(ctx, x, y, t, s = 2.5, revive = 0) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.6) * 0.8);
  // 王袍
  const rg = ctx.createLinearGradient(0, -46, 0, 0);
  rg.addColorStop(0, '#F6E08A'); rg.addColorStop(0.55, '#D0A236'); rg.addColorStop(1, '#8E6418');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-17, -34, -8, -46);
  ctx.lineTo(8, -46); ctx.quadraticCurveTo(17, -34, 14, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 腰带 + 玉带
  ctx.fillStyle = '#C8362E';
  ctx.fillRect(-15, -22, 30, 6);
  // 头
  sph(ctx, 0, -56, 9.6, 10, '#FFEBD8', '#F8D6BA', '#DEB696', INK, 1.4);
  // 冕旒
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-20, -74, 40, 7);
  ctx.strokeStyle = 'rgba(240,214,130,0.95)'; ctx.lineWidth = 1.5;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(-16 + i * 5.4, -67);
    ctx.lineTo(-16 + i * 5.4, -57 + Math.sin(t * 2 + i) * 1.2);
    ctx.stroke();
  }
  // 眼（由闭到睁）
  ctx.strokeStyle = '#3A2A22'; ctx.lineWidth = 1.6;
  if (revive < 0.5) {
    ctx.beginPath();
    ctx.moveTo(-6.4, -56); ctx.lineTo(-2.4, -56);
    ctx.moveTo(2.4, -56); ctx.lineTo(6.4, -56);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#2E2220';
    ctx.beginPath(); ctx.arc(-4.4, -56, 1.7, 0, TAU); ctx.arc(4.4, -56, 1.7, 0, TAU); ctx.fill();
    // 笑
    ctx.strokeStyle = '#8A4A3A'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, -48, 3.4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  }
  // 金丹光（口边）
  if (revive > 0.2 && revive < 0.8) {
    const bg = ctx.createRadialGradient(0, -46, 2, 0, -46, 26);
    bg.addColorStop(0, `rgba(255,246,190,${0.7 * (1 - Math.abs(revive - 0.5) * 2)})`);
    bg.addColorStop(1, 'rgba(255,220,120,0)');
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.arc(0, -46, 26, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 序幕：兜率宫求丹 ---------------- */
/* 名牌 / 气泡 / 题板 */
function namePlate40(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(24,18,12,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble40(ctx, x, y, lines2, tailX, fs) {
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
  ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.strokeStyle = 'rgba(120,92,44,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.94)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function caption40(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(14,12,8,0.84)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* ---------------- 序幕：兜率宫求丹 ---------------- */
function sceneAsk(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#241A2E');
  g.addColorStop(0.36, '#4A3654');
  g.addColorStop(0.68, '#C89A66');
  g.addColorStop(1, '#1A1410');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 兜率宫金柱
  for (const px of [64, 196, 838, 962]) {
    ctx.fillStyle = '#8A5A24';
    ctx.fillRect(px - 15, 60, 30, 400);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.strokeRect(px - 15, 60, 30, 400);
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px - 19, 50, 38, 14);
  }
  // 丹炉（背景，冒烟）
  ctx.fillStyle = '#6A4A1E';
  ctx.beginPath();
  ctx.moveTo(860, 424); ctx.lineTo(878, 348); ctx.lineTo(946, 348); ctx.lineTo(964, 424);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(880, 342, 64, 10);
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.5 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(240,232,214,${0.26 * (1 - ph)})`;
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(912, 342);
    ctx.quadraticCurveTo(912 + Math.sin(t + i) * 26, 296 - ph * 36, 906 - Math.sin(t + i) * 18, 250 - ph * 36);
    ctx.stroke();
  }
  namePlate40(ctx, 912, 320, '八卦炼丹炉', 'THE CAULDRON', 10);
  // 地面 + 八卦地砖
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#3E3024';
  ctx.fillRect(0, 424, W, 5);
  ctx.save();
  ctx.translate(520, 452);
  ctx.strokeStyle = 'rgba(232,196,90,0.35)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(0, 0, 120, 26, 0, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, 74, 16, 0, 0, TAU); ctx.stroke();
  ctx.restore();

  /* ---- 太上老君（中右，摇头不肯） ---- */
  drawLaojun(ctx, 704, 424, t, 1.56);
  namePlate40(ctx, 704, 252, '太上老君 · 摇头不肯', 'THE SUPREME SIRE SHAKES HIS HEAD', 12);
  // 手中的丹葫芦
  ctx.save();
  ctx.translate(646, 348);
  ctx.rotate(0.12);
  const gg = ctx.createLinearGradient(-14, -22, 14, 24);
  gg.addColorStop(0, '#E8C45A'); gg.addColorStop(0.6, '#C88A20'); gg.addColorStop(1, '#7A5210');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.ellipse(0, -12, 12, 14, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 12, 17, 18, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#8A5A24';
  ctx.fillRect(-5, -30, 10, 7);
  const dg = ctx.createRadialGradient(0, -30, 2, 0, -30, 40);
  dg.addColorStop(0, `rgba(255,246,200,${0.7 + Math.sin(t * 4) * 0.16})`);
  dg.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = dg;
  ctx.beginPath(); ctx.arc(0, -30, 40, 0, TAU); ctx.fill();
  ctx.restore();
  namePlate40(ctx, 646, 300, '九转还魂丹', 'THE NINE-TURN PILL', 10);
  bubble40(ctx, 742, 208, getLang() === 'zh'
    ? ['这猴头又来缠我！']
    : ['That monkey is pestering me again!'], 704, 11);

  /* ---- 悟空（左，拱手讨丹） ---- */
  ctx.save();
  ctx.translate(272, 424);
  ctx.scale(1.7, 1.7);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate40(ctx, 272, 252, '孙悟空 · 上门讨丹', 'WUKONG COMES TO BEG A PILL', 12);
  bubble40(ctx, 300, 200, getLang() === 'zh'
    ? ['老官儿，借我一粒九转还魂丹，', '救那乌鸡国王一命！']
    : ['Old neighbour — lend me one Nine-Turn Pill',
       'to save the king of Wuji’s life!'], 272, 11);

  caption40(ctx, 500, '兜率宫 · 悟空上天求九转还魂丹', 'The Tushita Palace — Wukong begs for the reviving pill');

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 137) % (W - 80), 180 + ph * 230, 2.4 + (i % 3), i % 2 ? '#FFF2C0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：金丹还魂 ---------------- */
function sceneRevive(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#16243E');
  g.addColorStop(0.34, '#3C5276');
  g.addColorStop(0.66, '#D8B686');
  g.addColorStop(1, '#141A14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 朝阳
  const sg = ctx.createRadialGradient(880, 350, 10, 880, 350, 220);
  sg.addColorStop(0, `rgba(255,226,150,${0.76 + Math.sin(t * 1.5) * 0.08})`);
  sg.addColorStop(1, 'rgba(255,200,120,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.arc(880, 350, 220, 0, TAU); ctx.fill();
  // 殿柱
  for (const px of [56, 916]) {
    ctx.fillStyle = '#8A2E28';
    ctx.fillRect(px - 15, 60, 30, 364);
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px - 19, 50, 38, 13);
  }
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, 400, W, H - 400);
  ctx.fillStyle = '#3E3024';
  ctx.fillRect(0, 400, W, 5);

  // 复活进度（循环）
  const rev = (t * 0.35) % 1;
  const rise = Math.max(0, (rev - 0.3) / 0.5);

  /* ---- 唐僧（左，合掌度丹） ---- */
  ctx.save();
  ctx.translate(244, 400);
  ctx.scale(1.5, 1.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate40(ctx, 244, 270, '唐僧 · 度丹入口', 'TANG MONK FEEDS THE PILL', 11);

  /* ---- 乌鸡国王（中，由躺到坐起） ---- */
  ctx.save();
  ctx.translate(520, 400 - Math.min(1, rise) * 22);
  ctx.rotate((1 - Math.min(1, rise)) * -0.8);
  drawKingAlive(ctx, 0, 0, t, 1.6, rev);
  ctx.restore();
  namePlate40(ctx, 520, 252, '乌鸡国王 · 还魂坐起', 'THE KING SITS UP, REVIVED', 11);
  // 度丹金光（唐僧手 → 国王口）
  for (let i = 0; i < 5; i++) {
    const ph = (t * 1.1 + i * 0.2) % 1;
    ctx.fillStyle = `rgba(255,240,170,${0.75 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(298 + ph * 180, 344 - Math.sin(ph * Math.PI) * 26, 6 - ph * 3, 0, TAU);
    ctx.fill();
  }
  if (rev > 0.3) {
    const kg = ctx.createRadialGradient(520, 330, 10, 520, 330, 180);
    kg.addColorStop(0, `rgba(255,244,190,${0.44 * Math.min(1, rise)})`);
    kg.addColorStop(1, 'rgba(255,224,140,0)');
    ctx.fillStyle = kg;
    ctx.beginPath(); ctx.arc(520, 330, 180, 0, TAU); ctx.fill();
  }

  /* ---- 悟空（右，笑） ---- */
  ctx.save();
  ctx.translate(752, 400);
  ctx.scale(1.46, 1.46);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate40(ctx, 752, 282, '孙悟空', 'WUKONG', 11);

  /* ---- 妃后群臣闻讯赶来（右后，小 + 嚎啕） ---- */
  ctx.save();
  ctx.fillStyle = '#4A5E8A';
  for (const [ox, col] of [[846, '#4A5E8A'], [888, '#3A6A4A']]) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(ox - 16, 396); ctx.quadraticCurveTo(ox - 18, 356, ox - 8, 344);
    ctx.lineTo(ox + 8, 344); ctx.quadraticCurveTo(ox + 18, 356, ox + 16, 396);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    // 乌纱双翅
    ctx.fillStyle = '#1E2630';
    ctx.fillRect(ox - 14, 326, 28, 8);
    ctx.beginPath();
    ctx.moveTo(ox - 14, 330); ctx.lineTo(ox - 30, 326); ctx.lineTo(ox - 14, 336);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(ox + 14, 330); ctx.lineTo(ox + 30, 326); ctx.lineTo(ox + 14, 336);
    ctx.closePath(); ctx.fill();
    // 头
    ctx.fillStyle = '#F2D3B8';
    ctx.beginPath(); ctx.arc(ox, 338, 10, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
    // 袖口（掩面嚎哭）
    ctx.fillStyle = '#E8E2D2';
    ctx.beginPath(); ctx.ellipse(ox - 12, 356, 9, 12, 0.3, 0, TAU); ctx.fill();
  }
  // 泪
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.1 + i * 0.33) % 1;
    ctx.fillStyle = `rgba(190,230,255,${0.8 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(848 + i * 40, 344 + ph * 30, 3, 5, 0.2, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
  namePlate40(ctx, 872, 306, '群臣妃后 · 嚎啕赶来', 'COURTIERS AND QUEENS WEEPING', 10);

  /* ---- 气泡 ---- */
  bubble40(ctx, 244, 214, getLang() === 'zh'
    ? ['金丹入腹，陛下请醒！']
    : ['The pill is in — wake, Your Majesty!'], 244, 11);
  if (rev > 0.62) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, (rev - 0.62) * 6);
    bubble40(ctx, 560, 210, getLang() === 'zh'
      ? ['朕……朕活了！', '若非长老，我三载之冤何时得雪！']
      : ['I… I live again!', 'Were it not for you, when would my wrong be righted?'], 520, 11);
    ctx.restore();
  }

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 151) % (W - 80), 190 + ph * 190, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

export const art = {
  ...FUR,
  name: 'jindan',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...FUR.scenes,
    ask: sceneAsk,
    revive: sceneRevive,
  },
};
