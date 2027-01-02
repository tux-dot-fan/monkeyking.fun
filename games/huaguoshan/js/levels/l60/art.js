// ============================================================
//  levels/l60/art.js —— 53-1 · 子母河（theme: zimu，基于 l53 tongtian 派生）
//  第53回：唐僧八戒误饮子母河水怀胎；悟空赴解阳山破儿洞取落胎泉水
//  终点「落胎泉」（goalKind: spring）
//  两幕：误饮子母河水 / 落胎泉取水
// ============================================================
import { art as TT } from '../l53/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 如意真仙（红孩儿的叔父） ---------------- */
export function drawRuyi(ctx, x, y, t, s = 2.5) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.4) * 1.2);
  // 道袍（赤红 + 金纹）
  const rg = ctx.createLinearGradient(0, -50, 0, 0);
  rg.addColorStop(0, '#C84A3A'); rg.addColorStop(0.6, '#8E2A22'); rg.addColorStop(1, '#4A1410');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-19, -34, -8, -46);
  ctx.lineTo(8, -46); ctx.quadraticCurveTo(19, -34, 16, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 金纹
  ctx.strokeStyle = 'rgba(232,196,90,0.6)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-13, -14); ctx.quadraticCurveTo(0, -8, 13, -14); ctx.stroke();
  // 头 + 长须 + 火红发
  sph(ctx, 0, -56, 9.6, 10, '#F0C8A0', '#E0B088', '#C09068', INK, 1.4);
  ctx.fillStyle = '#B8342A';
  ctx.beginPath();
  ctx.moveTo(-10, -62); ctx.quadraticCurveTo(-12, -80, 0, -82);
  ctx.quadraticCurveTo(12, -80, 10, -62);
  ctx.quadraticCurveTo(0, -70, -10, -62); ctx.closePath(); ctx.fill();
  // 须（三绺）
  ctx.strokeStyle = '#DDD8CC'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (const sd of [-1, 0, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 3, -48);
    ctx.quadraticCurveTo(sd * 6, -34, sd * 2, -22);
    ctx.stroke();
  }
  // 凶眉 / 眼
  ctx.strokeStyle = '#3A2018'; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-7, -60); ctx.lineTo(-2, -57);
  ctx.moveTo(7, -60); ctx.lineTo(2, -57);
  ctx.stroke();
  ctx.fillStyle = '#2A1810';
  ctx.beginPath(); ctx.arc(-4, -55, 1.8, 0, TAU); ctx.arc(4, -55, 1.8, 0, TAU); ctx.fill();
  // 金冠
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-9, -68); ctx.lineTo(-9, -78); ctx.lineTo(-3, -72);
  ctx.lineTo(0, -82); ctx.lineTo(3, -72); ctx.lineTo(9, -78);
  ctx.lineTo(9, -68); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.1; ctx.stroke();
  // 如意金钩（兵器，弯钩）
  ctx.strokeStyle = '#C8D0D8'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(22, 2); ctx.lineTo(22, -46);
  ctx.quadraticCurveTo(22, -70, 34, -66);
  ctx.stroke();
  ctx.restore();
}

/* ---------------- 落胎泉（井/泉眼） ---------------- */
export function drawSpringWell(ctx, cx, by, t, s = 1) {
  ctx.save();
  ctx.translate(cx, by); ctx.scale(s, s);
  // 石井栏
  ctx.fillStyle = '#6A7472';
  ctx.beginPath(); ctx.ellipse(0, -30, 120, 40, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 井口（清泉）+ 井壁
  ctx.fillStyle = '#0E3A48';
  ctx.beginPath(); ctx.ellipse(0, -34, 86, 26, 0, 0, TAU); ctx.fill();
  // 泉水（亮青，冒泡）
  const wg = ctx.createRadialGradient(0, -42, 8, 0, -42, 90);
  wg.addColorStop(0, '#8AF0E8'); wg.addColorStop(1, 'rgba(60,180,190,0.7)');
  ctx.fillStyle = wg;
  ctx.beginPath(); ctx.ellipse(0, -40, 74, 20, 0, 0, TAU); ctx.fill();
  for (let i = 0; i < 8; i++) {
    const ph = (t * 1.2 + i * 0.125) % 1;
    ctx.strokeStyle = `rgba(210,250,248,${0.6 * (1 - ph)})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(-64 + (i * 31) % 128, -40, 4 + ph * 12, 0, TAU);
    ctx.stroke();
  }
  // 井半石座
  ctx.fillStyle = '#545E5C';
  ctx.fillRect(-130, -34, 260, 34);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
  ctx.strokeRect(-130, -34, 260, 34);
  ctx.restore();
}

/* ---------------- 终点：落胎泉（goalKind: spring） ---------------- */
function drawSpringGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 泉上清光（青白，向上冲）
  const gl = ctx.createLinearGradient(0, by - 560, 0, by);
  gl.addColorStop(0, 'rgba(150,240,240,0)');
  gl.addColorStop(0.6, `rgba(130,230,235,${0.2 + Math.sin(t * 1.9) * 0.07})`);
  gl.addColorStop(1, 'rgba(180,250,248,0.32)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 260, by - 560, 520, 560);

  drawSpringWell(ctx, cx, by, t, 1.5);
  // 泉眼冲起的水柱
  for (let i = 0; i < 5; i++) {
    const ph = (t * 1.1 + i * 0.2) % 1;
    ctx.fillStyle = `rgba(200,250,250,${0.5 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(cx - 40 + i * 20, by - 60 - ph * 240, 6 - ph * 3, 20 - ph * 10, 0, 0, TAU);
    ctx.fill();
  }
  // 泉边石头刻字
  oRR(ctx, cx - 150, by - 96, 108, 34, 5, '#3E4A48', '#A8DCD8', 2);
  ctx.fillStyle = '#C8F2EE';
  ctx.font = `800 17px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('落胎泉', cx - 96, by - 79);

  // 如意真仙（守在泉边）
  drawRuyi(ctx, cx + 190, by - 6, t, 2.1);

  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.42 + i * 0.045) % 1;
    sparkle(ctx, cx - 200 + (i * 61) % 400, by - 30 - ph * 460, 2.6 + (i % 3), i % 2 ? '#B8F4F0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'spring') {
    TT.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  TT.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawSpringGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：误饮子母河水 ---------------- */
/* 名牌 / 气泡 / 题板 */
function namePlate60(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(8,16,14,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble60(ctx, x, y, lines2, tailX, fs, col, stroke) {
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
  ctx.fillStyle = col || 'rgba(250,255,248,0.95)'; ctx.fill();
  ctx.strokeStyle = stroke || 'rgba(60,110,90,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = col || 'rgba(250,255,248,0.95)'; ctx.fill();
  ctx.fillStyle = '#16302A';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function caption60(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(8,14,14,0.86)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 肚子（隆起的胎气 + 抱腹的手） */
function bigBelly60(ctx, x, y, t, r, col) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 6) * 1.4);
  const bg = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 3, 0, 0, r * 1.3);
  bg.addColorStop(0, '#FFE6C8'); bg.addColorStop(1, col);
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.94, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 高光
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.beginPath(); ctx.ellipse(-r * 0.34, -r * 0.34, r * 0.24, r * 0.16, -0.5, 0, TAU); ctx.fill();
  // 抱腹的手 2 只
  ctx.fillStyle = '#F2C9A0';
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.ellipse(sd * r * 0.72, r * 0.2, r * 0.3, r * 0.2, sd * 0.4, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  }
  // 痛感线 3 道
  for (let i = 0; i < 3; i++) {
    const a = -0.9 + i * 0.9;
    ctx.strokeStyle = `rgba(255,110,90,${0.5 + Math.sin(t * 8 + i) * 0.3})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (r + 8), Math.sin(a) * (r + 8));
    ctx.lineTo(Math.cos(a) * (r + 22), Math.sin(a) * (r + 22));
    ctx.stroke();
  }
  ctx.restore();
}

/* 钵（盛水的瓦钵） */
function bowl60(ctx, x, y, t, s = 1, water = true) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#8A8E86';
  ctx.beginPath();
  ctx.moveTo(-22, -14); ctx.quadraticCurveTo(-19, 4, 0, 6);
  ctx.quadraticCurveTo(19, 4, 22, -14); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.fillStyle = '#5E625C';
  ctx.beginPath(); ctx.ellipse(0, -14, 22, 7, 0, 0, TAU); ctx.fill();
  if (water) {
    ctx.fillStyle = '#4FC8B4';
    ctx.beginPath(); ctx.ellipse(0, -14, 18, 5.4, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(210,255,246,0.8)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(0, -14, 18, 5.4, 0, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 序幕：子母河 ---------------- */
function sceneRiver(ctx, t, prog) {
  const FLOOR = 424;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1C3228');
  g.addColorStop(0.36, '#33543E');
  g.addColorStop(0.72, '#5E8A62');
  g.addColorStop(1, '#0E1610');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远山
  ctx.fillStyle = 'rgba(38,64,48,0.85)';
  ctx.beginPath();
  ctx.moveTo(0, 300); ctx.quadraticCurveTo(200, 216, 420, 296);
  ctx.quadraticCurveTo(680, 206, W, 292);
  ctx.lineTo(W, FLOOR); ctx.lineTo(0, FLOOR); ctx.closePath(); ctx.fill();
  // 桃树 2（左侧）
  for (const [tx, ts] of [[70, 1.0], [148, 0.78]]) {
    ctx.strokeStyle = '#4A3A24'; ctx.lineWidth = 9 * ts; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(tx, FLOOR); ctx.lineTo(tx, FLOOR - 96 * ts); ctx.stroke();
    ctx.fillStyle = 'rgba(240,150,180,0.9)';
    for (const [dx, dy, rr] of [[-22, -104, 22], [18, -116, 26], [0, -90, 20], [-38, -84, 16]]) {
      ctx.beginPath();
      ctx.arc(tx + dx * ts, FLOOR + (dy) * ts, rr * ts, 0, TAU);
      ctx.fill();
    }
  }
  // 子母河（碧绿清溪，横贯中景）
  const wg = ctx.createLinearGradient(0, 336, 0, FLOOR + 10);
  wg.addColorStop(0, 'rgba(96,196,170,0.95)');
  wg.addColorStop(0.6, 'rgba(48,140,124,0.95)');
  wg.addColorStop(1, 'rgba(24,84,78,0.96)');
  ctx.fillStyle = wg;
  ctx.beginPath();
  ctx.moveTo(0, 336); ctx.lineTo(W, 336); ctx.lineTo(W, FLOOR + 14); ctx.lineTo(0, FLOOR + 14);
  ctx.closePath(); ctx.fill();
  // 水流纹 4 道
  ctx.strokeStyle = 'rgba(226,252,244,0.4)'; ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 28) {
      const yy = 350 + i * 22 + Math.sin(x * 0.03 + t * 1.6 + i) * 6;
      if (x === -20) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // 河面反光
  for (let i = 0; i < 8; i++) {
    const ph = (t * 0.5 + i * 0.125) % 1;
    ctx.fillStyle = `rgba(240,255,250,${0.34 * (1 - ph)})`;
    ctx.fillRect(60 + i * 122, 344 + (i % 3) * 22, 40, 5);
  }
  // 岸（人物所立）
  ctx.fillStyle = '#26341E';
  ctx.fillRect(0, FLOOR + 8, W, H - FLOOR - 8);
  ctx.fillStyle = '#3E5230';
  ctx.fillRect(0, FLOOR + 8, W, 6);
  const bl = ctx.createLinearGradient(0, 356, 0, FLOOR + 8);
  bl.addColorStop(0, 'rgba(180,230,200,0)');
  bl.addColorStop(1, 'rgba(180,230,200,0.22)');
  ctx.fillStyle = bl;
  ctx.fillRect(0, 356, W, FLOOR - 348);
  namePlate60(ctx, 512, 192, '子母河 · 水色碧绿', 'THE MOTHER-CHILD RIVER', 11);

  /* ---- 唐僧（左中，捧腹呼痛） ---- */
  const tg = ctx.createRadialGradient(268, 356, 8, 268, 356, 120);
  tg.addColorStop(0, 'rgba(255,240,200,0.5)');
  tg.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = tg;
  ctx.beginPath(); ctx.arc(268, 356, 120, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(268, FLOOR + 10);
  ctx.scale(1.24, 1.24);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  bigBelly60(ctx, 268, FLOOR - 22, t, 30, '#C04A46');
  // 手里的钵
  bowl60(ctx, 218, FLOOR - 42, t, 0.74, true);
  namePlate60(ctx, 268, 312, '唐僧 · 捧腹呼痛', 'TANG MONK DOUBLES OVER', 11);
  bubble60(ctx, 268, 240, getLang() === 'zh'
    ? ['这水好清甜…哎呀，', '肚里怎么疼起来了！']
    : ['Sweet water… oh,', 'my belly is cramping!'], 268, 10);

  /* ---- 八戒（中右，肚大如鼓） ---- */
  const bg2 = ctx.createRadialGradient(596, 356, 8, 596, 356, 122);
  bg2.addColorStop(0, 'rgba(255,240,200,0.5)');
  bg2.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = bg2;
  ctx.beginPath(); ctx.arc(596, 356, 122, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(596, FLOOR + 10);
  ctx.scale(1.28, 1.28);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  bigBelly60(ctx, 590, FLOOR - 24, t, 36, '#4A4A6A');
  namePlate60(ctx, 596, 312, '八戒 · 灌了一肚子', 'BAJIE DRANK HIS FILL', 11);
  bubble60(ctx, 596, 240, getLang() === 'zh'
    ? ['老猪肚里……咕噜咕噜！']
    : ['My belly is… rumbling!'], 596, 10, 'rgba(255,246,240,0.95)', 'rgba(150,96,60,0.85)');

  /* ---- 悟空（右，笑道破） ---- */
  const mg = ctx.createRadialGradient(872, 356, 8, 872, 356, 120);
  mg.addColorStop(0, 'rgba(255,240,200,0.6)');
  mg.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(872, 356, 120, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(872, FLOOR + 6);
  ctx.scale(1.22, 1.22);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate60(ctx, 872, 312, '孙悟空 · 笑道破', 'WUKONG LAUGHS', 11);
  bubble60(ctx, 850, 236, getLang() === 'zh'
    ? ['这是子母河的水，', '喝了便要怀胎！']
    : ['This is the Mother-Child River —', 'whoever drinks will bear a child!'], 872, 10);

  caption60(ctx, 500, '清溪碧绿 · 师徒舀水而饮，不半个时辰腹痛鼓胀', 'Green water, a bowl drunk — and within the hour their bellies swell');

  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.3 + i * 0.07) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 180 + ph * 220, 2.4 + (i % 3), i % 2 ? '#E8FFF0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：落胎泉 ---------------- */
function sceneSpring(ctx, t, prog) {
  // 结局幕可见带 y∈[189,387]：地面 356
  const FLOOR = 356;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#12202A');
  g.addColorStop(0.4, '#2A3E44');
  g.addColorStop(0.74, '#4E6258');
  g.addColorStop(1, '#0C1414');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 破儿洞（山壁洞口，右上）
  ctx.fillStyle = '#2A3430';
  ctx.beginPath();
  ctx.moveTo(700, 190); ctx.lineTo(1024, 190); ctx.lineTo(1024, FLOOR);
  ctx.lineTo(676, FLOOR); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(16,22,20,0.8)'; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(730 + i * 74, 196); ctx.quadraticCurveTo(746 + i * 74, 270, 722 + i * 74, FLOOR);
    ctx.stroke();
  }
  // 洞口（暗）
  ctx.fillStyle = '#0A1012';
  ctx.beginPath(); ctx.ellipse(846, 286, 56, 68, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#5E6A62'; ctx.lineWidth = 4; ctx.stroke();
  // 地面
  ctx.fillStyle = '#26302A';
  ctx.fillRect(0, FLOOR, W, H - FLOOR);
  ctx.fillStyle = '#3E4A40';
  ctx.fillRect(0, FLOOR, W, 5);
  const bl = ctx.createLinearGradient(0, 288, 0, FLOOR);
  bl.addColorStop(0, 'rgba(170,200,190,0)');
  bl.addColorStop(1, 'rgba(170,206,196,0.26)');
  ctx.fillStyle = bl;
  ctx.fillRect(0, 288, W, FLOOR - 288);

  /* ---- 落胎泉（中，泉眼） ---- */
  drawSpringWell(ctx, 470, FLOOR + 14, t, 0.62);
  namePlate60(ctx, 470, 268, '落胎泉 · 解阳山破儿洞', 'THE ABORTION SPRING', 11);
  // 泉眼上升的水汽 3 缕
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.5 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(190,250,244,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    const bx = 428 + i * 42;
    ctx.moveTo(bx, FLOOR - 12);
    ctx.quadraticCurveTo(bx + Math.sin(t * 2 + i) * 10, FLOOR - 44 - ph * 30, bx + 4, FLOOR - 76 - ph * 40);
    ctx.stroke();
  }

  /* ---- 如意真仙（右，持如意金钩不许） ---- */
  const rg2 = ctx.createRadialGradient(848, 300, 8, 848, 300, 112);
  rg2.addColorStop(0, 'rgba(255,180,150,0.4)');
  rg2.addColorStop(1, 'rgba(255,140,110,0)');
  ctx.fillStyle = rg2;
  ctx.beginPath(); ctx.arc(848, 300, 112, 0, TAU); ctx.fill();
  drawRuyi(ctx, 848, FLOOR, t, 1.0);
  namePlate60(ctx, 848, 246, '如意真仙 · 不肯与', 'Ruyi Immortal REFUSES', 10);
  bubble60(ctx, 800, 212, getLang() === 'zh'
    ? ['你曾害我侄儿红孩儿，', '还想取我的水？']
    : ['You wronged my nephew Red Boy —', 'and now you want my water?'], 848, 10,
    'rgba(255,236,226,0.95)', 'rgba(150,60,40,0.85)');

  /* ---- 悟空（左，舀了一壶泉水） ---- */
  const mg2 = ctx.createRadialGradient(180, 300, 8, 180, 300, 112);
  mg2.addColorStop(0, 'rgba(255,240,196,0.6)');
  mg2.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = mg2;
  ctx.beginPath(); ctx.arc(180, 300, 112, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(180, FLOOR);
  ctx.scale(0.9, 0.9);
  const pm2 = pose({ animT: t, onGround: true, attackT: 0.5, forceAng: -1 });
  pm2.form = { armor: true, staff: true, cloud: false };
  drawMonkeyBody(ctx, pm2, t);
  ctx.restore();
  // 手里的壶（泉水 + 滴水）
  ctx.save();
  ctx.translate(238, FLOOR - 56);
  ctx.fillStyle = '#B87A3A';
  ctx.beginPath(); ctx.ellipse(0, 0, 16, 13, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillRect(-5, -20, 10, 10);
  ctx.fillStyle = '#4FC8B4';
  ctx.beginPath(); ctx.ellipse(0, -12, 9, 3.4, 0, 0, TAU); ctx.fill();
  ctx.restore();
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.2 + i * 0.33) % 1;
    ctx.fillStyle = `rgba(180,250,244,${0.85 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(238, FLOOR - 34 + ph * 26, 3.4, 5.6, 0, 0, TAU);
    ctx.fill();
  }
  namePlate60(ctx, 180, 246, '孙悟空 · 趁空舀泉', 'WUKONG SNATCHES THE WATER', 10);
  bubble60(ctx, 176, 212, getLang() === 'zh'
    ? ['趁空舀一壶就走！']
    : ['I will grab a jug and run!'], 180, 10);

  // 唐僧八戒喝下（小图在左下角，胎气消散）
  const cured = [[330, 'tangseng'], [392, 'bajie']];
  for (const [cx2, who] of cured) {
    ctx.save();
    ctx.translate(cx2, FLOOR + 2);
    ctx.scale(0.5, 0.5);
    const pc = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
    pc.hero = { body: who };
    pc.noSword = true;
    drawHeroBody(ctx, pc, t);
    ctx.restore();
  }

  caption60(ctx, 372, '悟空趁空舀一壶泉水 · 唐僧八戒喝下，胎气顿消', 'Wukong snatches a jug of spring water — one drink and the swelling is gone');

  for (let i = 0; i < 14; i++) {
    const ph2 = (t * 0.34 + i * 0.07) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 195 + ph2 * 155, 2.4 + (i % 3), i % 2 ? '#DCFFF8' : '#FFFFFF');
  }
}

export const art = {
  ...TT,
  name: 'zimu',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...TT.scenes,
    river: sceneRiver,
    spring: sceneSpring,
  },
};
