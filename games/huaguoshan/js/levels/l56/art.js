// ============================================================
//  levels/l56/art.js —— 49-1 · 鱼篮观音（theme: yulan，基于 l44 shancai 派生）
//  第49回：悟空请观音，观音以竹篮收金鱼精；老鼋驮师徒过通天河
//  终点「鱼篮观音」（goalKind: basket）
//  两幕：观音现鱼篮 / 老鼋驮渡
// ============================================================
import { art as SC, drawGuanyin } from '../l44/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 竹篮（篮中金鱼） ---------------- */
export function drawBasket(ctx, x, y, t, s = 1.6, withFish = true) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 篮身（竹编）
  ctx.fillStyle = '#C8A860';
  ctx.beginPath();
  ctx.moveTo(-40, -46);
  ctx.quadraticCurveTo(-34, 0, 0, 6);
  ctx.quadraticCurveTo(34, 0, 40, -46);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#6A4E20'; ctx.lineWidth = 3; ctx.stroke();
  // 编纹
  ctx.strokeStyle = 'rgba(106,78,32,0.6)'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-38 + i * 3, -36 + i * 10);
    ctx.quadraticCurveTo(0, -24 + i * 10, 38 - i * 3, -36 + i * 10);
    ctx.stroke();
  }
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 14, -44); ctx.lineTo(i * 11, 0); ctx.stroke();
  }
  // 篮口
  ctx.strokeStyle = '#8A6A2A'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.ellipse(0, -46, 40, 12, 0, 0, TAU); ctx.stroke();
  // 提梁
  ctx.strokeStyle = '#8A6A2A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, -48, 40, Math.PI, 0); ctx.stroke();
  // 篮中金鱼
  if (withFish) {
    const bob = Math.sin(t * 2.4) * 5;
    ctx.save();
    ctx.translate(0, -54 + bob);
    // 身
    const fg = ctx.createLinearGradient(-26, 0, 26, 0);
    fg.addColorStop(0, '#FFC24A'); fg.addColorStop(0.5, '#FFE08A'); fg.addColorStop(1, '#E89A2A');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.ellipse(0, 0, 26, 16, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#8A5A10'; ctx.lineWidth = 2.4; ctx.stroke();
    // 尾
    ctx.fillStyle = '#FFD86A';
    ctx.beginPath();
    ctx.moveTo(24, 0); ctx.lineTo(46, -14); ctx.lineTo(42, 0); ctx.lineTo(46, 14);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8A5A10'; ctx.lineWidth = 2; ctx.stroke();
    // 眼
    ctx.fillStyle = '#2A1E10';
    ctx.beginPath(); ctx.arc(-14, -4, 3, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFF6D0';
    ctx.beginPath(); ctx.arc(-15, -5, 1.2, 0, TAU); ctx.fill();
    // 鳞
    ctx.strokeStyle = 'rgba(150,100,20,0.5)'; ctx.lineWidth = 1.8;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.arc(i * 8, 0, 7, 0.2 * Math.PI, 0.8 * Math.PI);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

/* ---------------- 老鼋（大白鳖） ---------------- */
export function drawOldTurtle(ctx, x, y, t, s = 1.4) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.2) * 4); ctx.scale(s, s);
  // 背甲（大扁椭圆 + 甲纹）
  const sg = ctx.createLinearGradient(0, -70, 0, 20);
  sg.addColorStop(0, '#6E7A62'); sg.addColorStop(1, '#3E4636');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.ellipse(0, -30, 150, 52, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3.4; ctx.stroke();
  // 甲纹（六角）
  ctx.strokeStyle = 'rgba(30,36,24,0.55)'; ctx.lineWidth = 3;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.ellipse(i * 44, -30, 26, 30, 0, 0, TAU);
    ctx.stroke();
  }
  // 腹甲边缘
  ctx.fillStyle = '#D8CEAA';
  ctx.beginPath(); ctx.ellipse(0, -4, 148, 16, 0, 0, Math.PI); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 头（伸向前）
  ctx.fillStyle = '#7A8A6E';
  ctx.beginPath();
  ctx.moveTo(-140, -34);
  ctx.quadraticCurveTo(-196, -46, -206, -28);
  ctx.quadraticCurveTo(-198, -8, -140, -6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 眼
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.arc(-184, -30, 5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1E2418';
  ctx.beginPath(); ctx.arc(-185, -30, 2.2, 0, TAU); ctx.fill();
  // 四鳍
  ctx.fillStyle = '#4E5A42';
  for (const [fx, fy, fr] of [[-110, 14, 0.5], [110, 14, -0.5], [-60, 20, 0.3], [70, 20, -0.3]]) {
    ctx.save(); ctx.translate(fx, fy); ctx.rotate(fr);
    ctx.beginPath(); ctx.ellipse(0, 6, 34, 14, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.restore();
  }
  // 尾
  ctx.beginPath();
  ctx.moveTo(140, -28); ctx.quadraticCurveTo(184, -24, 190, -44);
  ctx.quadraticCurveTo(160, -50, 140, -44); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.restore();
}

/* ---------------- 终点：鱼篮观音（goalKind: basket） ---------------- */
function drawBasketGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 祥光
  const gl = ctx.createRadialGradient(cx, by - 220, 30, cx, by - 220, 400);
  gl.addColorStop(0, `rgba(255,250,220,${0.32 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,240,180,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 420, by - 600, 840, 640);

  // 莲台
  ctx.fillStyle = '#F2E8D8';
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.ellipse(cx + i * 44, by - 12, 34, 16, i * 0.12, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#C8A0A8'; ctx.lineWidth = 2; ctx.stroke();
  }
  // 观音
  ctx.save();
  ctx.translate(cx, by - 26);
  drawGuanyin(ctx, 0, 0, t, 2.4);
  ctx.restore();
  // 手中竹篮（金鱼）
  drawBasket(ctx, cx + 120, by - 250, t, 1.8, true);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.4 + i * 0.042) % 1;
    sparkle(ctx, cx - 240 + (i * 61) % 480, by - 30 - ph * 480, 2.8 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'basket') {
    SC.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  SC.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawBasketGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：观音现鱼篮 ---------------- */
/* 名牌 / 气泡 / 题板 */
function namePlate56(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(10,16,24,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble56(ctx, x, y, lines2, tailX, fs, col, stroke) {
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
  ctx.fillStyle = col || 'rgba(255,252,244,0.95)'; ctx.fill();
  ctx.strokeStyle = stroke || 'rgba(150,110,130,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = col || 'rgba(255,252,244,0.95)'; ctx.fill();
  ctx.fillStyle = '#22283A';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function caption56(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(8,14,22,0.86)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 紫竹林（南海）：竹竿 + 竹叶 3 丛 */
function bamboo56(ctx, x, baseY, t, s = 1, col = '#2E7A5A') {
  for (let i = 0; i < 4; i++) {
    const bx = x + i * 22 * s;
    const hh = (150 + (i % 2) * 40) * s;
    ctx.strokeStyle = col; ctx.lineWidth = 7 * s; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx, baseY);
    ctx.quadraticCurveTo(bx + Math.sin(t * 1.1 + i) * 8 * s, baseY - hh * 0.5, bx + Math.sin(t * 1.1 + i) * 14 * s, baseY - hh);
    ctx.stroke();
    // 竹节
    ctx.strokeStyle = 'rgba(230,246,220,0.5)'; ctx.lineWidth = 2.4 * s;
    for (let k = 1; k <= 3; k++) {
      const yy = baseY - hh * k / 4;
      ctx.beginPath();
      ctx.moveTo(bx - 6 * s, yy); ctx.lineTo(bx + 6 * s, yy);
      ctx.stroke();
    }
    // 竹叶 3 片
    ctx.fillStyle = col;
    for (let k = 0; k < 3; k++) {
      const ly = baseY - hh * (0.72 + k * 0.1);
      ctx.save();
      ctx.translate(bx + Math.sin(t * 1.1 + i) * 10 * s, ly);
      ctx.rotate(-0.5 + k * 0.5 + Math.sin(t * 1.6 + i + k) * 0.1);
      ctx.beginPath();
      ctx.ellipse(0, 0, 22 * s, 5 * s, 0, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
  }
}

/* ---------------- 序幕：鱼篮现 ---------------- */
function sceneGuanyin(ctx, t, prog) {
  const FLOOR = 430;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E3A58');
  g.addColorStop(0.36, '#3E6E9A');
  g.addColorStop(0.72, '#A8CFE0');
  g.addColorStop(1, '#0E2028');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 云海（中后景）
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = `rgba(244,250,255,${0.14 + i * 0.06})`;
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      ctx.ellipse(100 + k * 210 + i * 40, 392 + i * 26 + Math.sin(t * 0.9 + k) * 6, 120, 26, 0, 0, TAU);
      ctx.fill();
    }
  }
  // 紫竹林（左右两丛）
  bamboo56(ctx, 42, 300, t, 1.0);
  bamboo56(ctx, 958, 300, t, 0.92);
  // 河面（下方）
  const wg2 = ctx.createLinearGradient(0, FLOOR, 0, H);
  wg2.addColorStop(0, 'rgba(40,74,96,0.92)');
  wg2.addColorStop(1, 'rgba(16,32,44,0.96)');
  ctx.fillStyle = wg2;
  ctx.fillRect(0, FLOOR, W, H - FLOOR);
  ctx.fillStyle = 'rgba(180,220,236,0.55)';
  ctx.fillRect(0, FLOOR, W, 5);
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = `rgba(220,240,250,${0.16 + i * 0.05})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 30) {
      const yy = FLOOR + 14 + i * 16 + Math.sin(x * 0.03 + t * 1.4 + i) * 5;
      if (x === -20) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  /* ---- 莲台 + 观音（中） ---- */
  // 莲台花瓣 7 片
  for (let i = -3; i <= 3; i++) {
    ctx.fillStyle = i % 2 ? '#F6EEDE' : '#FBF6EC';
    ctx.beginPath();
    ctx.ellipse(516 + i * 40, FLOOR - 6, 32, 15, i * 0.12, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#C8A0A8'; ctx.lineWidth = 2; ctx.stroke();
  }
  // 观音背光（大圆光）
  const hg = ctx.createRadialGradient(516, 300, 10, 516, 300, 190);
  hg.addColorStop(0, `rgba(255,250,220,${0.34 + Math.sin(t * 2) * 0.08})`);
  hg.addColorStop(1, 'rgba(255,246,200,0)');
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.arc(516, 300, 190, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(516, FLOOR - 20);
  drawGuanyin(ctx, 0, 0, t, 1.9);
  ctx.restore();
  namePlate56(ctx, 516, 240, '观音菩萨 · 南海', 'GUANYIN OF THE SOUTH SEA', 11);
  bubble56(ctx, 470, 200, getLang() === 'zh'
    ? ['这妖精原是我莲花池中的一尾金鱼，', '每日浮头听经，修成手段。']
    : ['He was a goldfish in my lotus pond —', 'listening to scripture, he gained his powers.'], 516, 10, 'rgba(255,252,244,0.95)', 'rgba(150,110,130,0.85)');

  /* ---- 竹篮（右，金鱼在篮中） ---- */
  drawBasket(ctx, 700, 300, t, 1.1, true);
  namePlate56(ctx, 700, 232, '竹篮 · 收得金鱼', 'THE BAMBOO BASKET', 11);
  // 篮边水珠
  for (let i = 0; i < 4; i++) {
    const ph = (t * 1.2 + i * 0.25) % 1;
    ctx.fillStyle = `rgba(200,240,255,${0.7 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(660 + i * 22, 300 + ph * 40, 3.4, 5.4, 0, 0, TAU);
    ctx.fill();
  }

  /* ---- 悟空（左，合掌求救） ---- */
  const mg = ctx.createRadialGradient(214, 356, 8, 214, 356, 130);
  mg.addColorStop(0, 'rgba(255,238,200,0.5)');
  mg.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(214, 356, 130, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(214, FLOOR);
  ctx.scale(1.4, 1.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate56(ctx, 214, 300, '孙悟空 · 南海求救', 'WUKONG SEEKS GUANYIN', 11);
  bubble56(ctx, 196, 240, getLang() === 'zh'
    ? ['菩萨救命！还我师父！']
    : ['Save us, Bodhisattva —', 'give me back my master!'], 214, 11);

  /* ---- 八戒（右，合掌跪） ---- */
  const bg2 = ctx.createRadialGradient(900, 366, 8, 900, 366, 120);
  bg2.addColorStop(0, 'rgba(255,238,200,0.46)');
  bg2.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = bg2;
  ctx.beginPath(); ctx.arc(900, 366, 120, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(900, FLOOR);
  ctx.scale(1.26, 1.26);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate56(ctx, 900, 310, '猪八戒 · 合掌', 'BAJIE PRAYS', 11);

  caption56(ctx, 500, '南海紫竹林 · 观音取竹编篮，念真言把金鱼精拘入篮中', 'Mount Potalaka — Guanyin weaves a bamboo basket and draws the goldfish spirit into it');

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 180 + ph * 220, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：老鼋驮渡 ---------------- */
function sceneTurtle(ctx, t, prog) {
  // 结局幕可见带 y∈[189,387]：水面 316
  const WATER = 316;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A4A6A');
  g.addColorStop(0.36, '#5A86A8');
  g.addColorStop(0.7, '#B8D6DE');
  g.addColorStop(1, '#10202A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远岸（左侧岸影）
  ctx.fillStyle = 'rgba(40,70,60,0.75)';
  ctx.beginPath();
  ctx.moveTo(0, 210); ctx.quadraticCurveTo(90, 240, 150, WATER);
  ctx.lineTo(0, WATER); ctx.closePath(); ctx.fill();
  // 大河（水面 316 往下）
  const wg = ctx.createLinearGradient(0, WATER, 0, WATER + 120);
  wg.addColorStop(0, 'rgba(70,110,132,0.94)');
  wg.addColorStop(1, 'rgba(20,40,52,0.96)');
  ctx.fillStyle = wg;
  ctx.fillRect(0, WATER, W, 140);
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = `rgba(224,240,250,${0.24 + i * 0.06})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 30) {
      const yy = WATER + 12 + i * 20 + Math.sin(x * 0.028 + t * 1.4 + i) * 6;
      if (x === -20) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  /* ---- 老鼋（中，驮着师徒） ---- */
  const TS = 1.06, TY = WATER + 6;
  drawOldTurtle(ctx, 600, TY, t, TS);
  // 鼋背上的水纹（分开水路）
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.9 + i * 0.25) % 1;
    ctx.strokeStyle = `rgba(230,246,255,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(600, TY - 6, 120 + ph * 130, 26 + ph * 26, 0, 0, TAU);
    ctx.stroke();
  }

  /* ---- 师徒四人（鼋背上，0.62×） ---- */
  const shellY = TY - TS * 56;
  const riders = [
    [436, 'tangseng', 1, '唐僧'],
    [524, 'bajie', 0, '八戒'],
    [612, 'sha', 0, '沙僧'],
    [700, 'wukong', 0, '悟空'],
  ];
  for (const [rx, who, flip, label] of riders) {
    // 站脚光
    const lg = ctx.createRadialGradient(rx, shellY - 18, 4, rx, shellY - 18, 50);
    lg.addColorStop(0, 'rgba(255,246,214,0.78)');
    lg.addColorStop(0.6, 'rgba(255,238,190,0.4)');
    lg.addColorStop(1, 'rgba(255,226,160,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(rx, shellY - 18, 50, 0, TAU); ctx.fill();
    ctx.save();
    ctx.translate(rx, shellY - 3);
    ctx.scale(0.66, 0.66);
    if (who === 'wukong') {
      const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
      pm.form = { armor: true, staff: true, cloud: false };
      ctx.scale(-1, 1);
      drawMonkeyBody(ctx, pm, t);
    } else {
      const pr = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
      pr.hero = { body: who };
      pr.noSword = true;
      if (flip) ctx.scale(-1, 1);
      drawHeroBody(ctx, pr, t);
    }
    ctx.restore();
  }
  namePlate56(ctx, 570, shellY - 74, '师徒四人 · 立鼋背之上', 'THE FOUR RIDERS ON HIS BACK', 11);
  namePlate56(ctx, 600, WATER + 40, '老鼋 · 通天河旧主', 'THE OLD TURTLE, ONCE LORD OF THE RIVER', 11);

  /* ---- 老鼋话泡 ---- */
  bubble56(ctx, 824, 236, getLang() === 'zh'
    ? ['大圣到灵山，替我问问佛祖', '几时得脱本壳，修成人身？']
    : ['Great Sage — at Lingshan, ask the Buddha', 'when I may cast off this shell.'], 780, 10, 'rgba(232,246,224,0.95)', 'rgba(62,74,50,0.85)');

  /* ---- 水流向前（船头浪花） ---- */
  for (let i = 0; i < 6; i++) {
    const ph = (t * 1.1 + i * 0.17) % 1;
    ctx.fillStyle = `rgba(228,246,255,${0.6 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(412 + i * 14, WATER + 4 - ph * 22, 5 - ph * 2, 8 - ph * 4, 0.4, 0, TAU);
    ctx.fill();
  }

  caption56(ctx, 378, '老鼋分开水路，驮师徒四人缓缓渡到东岸', 'The old turtle parts the waters and bears the four across to the eastern shore');

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 195 + ph * 160, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

export const art = {
  ...SC,
  name: 'yulan',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...SC.scenes,
    guanyin: sceneGuanyin,
    turtle: sceneTurtle,
  },
};
