// ============================================================
//  levels/l50/art.js —— 46-1 · 云梯显圣（theme: yunti，基于 l49 qiuyu 派生）
//  第46回：唐僧与虎力大仙比坐禅，五十丈云梯高台
//  终点「云梯高台」（goalKind: yunti）
//  两幕：高台坐禅 / 悟空变虫
// ============================================================
import { art as QY } from '../l49/art.js';
import { drawTaoist } from '../l48/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 云梯高台（五十丈高台） ---------------- */
export function drawZenTower(ctx, cx, by, t, s = 1, hh = 300) {
  ctx.save();
  ctx.translate(cx, by); ctx.scale(s, s);
  // 台基
  ctx.fillStyle = '#5A4A36';
  ctx.fillRect(-130, -40, 260, 40);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
  ctx.strokeRect(-130, -40, 260, 40);
  ctx.fillStyle = 'rgba(220,200,150,0.35)';
  ctx.fillRect(-122, -34, 244, 6);
  // 台身（木质高柱 + 交叉撑）
  ctx.fillStyle = '#6A5338';
  ctx.fillRect(-100, -hh, 200, hh - 40);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
  ctx.strokeRect(-100, -hh, 200, hh - 40);
  // 木纹竖条
  ctx.strokeStyle = 'rgba(40,28,16,0.4)'; ctx.lineWidth = 3;
  for (let i = 1; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(-100 + i * 40, -hh); ctx.lineTo(-100 + i * 40, -40); ctx.stroke();
  }
  // 交叉撑
  ctx.strokeStyle = 'rgba(50,36,20,0.55)'; ctx.lineWidth = 5;
  for (let i = 0; i < 5; i++) {
    const y0 = -40 - i * 52, y1 = y0 - 52;
    ctx.beginPath();
    ctx.moveTo(-96, y0); ctx.lineTo(96, y1);
    ctx.moveTo(96, y0); ctx.lineTo(-96, y1);
    ctx.stroke();
  }
  // 台顶平台 + 栏杆
  ctx.fillStyle = '#8A6E46';
  ctx.fillRect(-120, -hh - 18, 240, 18);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
  ctx.strokeRect(-120, -hh - 18, 240, 18);
  ctx.strokeStyle = '#B08A50'; ctx.lineWidth = 5;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 34, -hh - 18); ctx.lineTo(i * 34, -hh - 56); ctx.stroke();
  }
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-120, -hh - 56); ctx.lineTo(120, -hh - 56); ctx.stroke();
  // 顶上飞檐（小亭盖）
  ctx.fillStyle = '#8E2A28';
  ctx.beginPath();
  ctx.moveTo(-130, -hh - 96);
  ctx.quadraticCurveTo(0, -hh - 132, 130, -hh - 96);
  ctx.lineTo(96, -hh - 76); ctx.lineTo(-96, -hh - 76);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 梯（左侧软梯）
  ctx.strokeStyle = '#8A7A4A'; ctx.lineWidth = 3;
  for (const dx of [-128, -108]) {
    ctx.beginPath(); ctx.moveTo(dx, -40); ctx.lineTo(dx, -hh - 18); ctx.stroke();
  }
  for (let i = 0; i < 12; i++) {
    const yy = -50 - i * 24;
    ctx.beginPath(); ctx.moveTo(-128, yy); ctx.lineTo(-108, yy); ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 终点：云梯高台（goalKind: yunti） ---------------- */
function drawYuntiGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  // 天光（高台上的光）
  const gl = ctx.createRadialGradient(cx, by - 320, 40, cx, by - 320, 420);
  gl.addColorStop(0, `rgba(255,246,210,${0.3 + Math.sin(t * 1.6) * 0.07})`);
  gl.addColorStop(1, 'rgba(255,236,170,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 720, 920, 780);

  // 云带（高台在半空）
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = `rgba(240,248,255,${0.18 + (i % 2) * 0.06})`;
    ctx.beginPath();
    ctx.ellipse(cx - 200 + i * 140, by - 180 - (i % 2) * 40 + Math.sin(t * 0.9 + i) * 8, 140, 26, 0, 0, TAU);
    ctx.fill();
  }

  drawZenTower(ctx, cx, by, t, 1.0, 320);
  // 唐僧（台上，端坐合掌）
  ctx.save();
  ctx.translate(cx + 44, by - 320 - 18);
  ctx.scale(1.5, 1.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 唐僧周身禅光
  const zg = ctx.createRadialGradient(cx + 44, by - 380, 8, cx + 44, by - 380, 110);
  zg.addColorStop(0, `rgba(255,246,200,${0.4 + Math.sin(t * 2.2) * 0.1})`);
  zg.addColorStop(1, 'rgba(255,236,170,0)');
  ctx.fillStyle = zg;
  ctx.beginPath(); ctx.arc(cx + 44, by - 380, 110, 0, TAU); ctx.fill();
  // 虎力大仙（台另一侧，坐禅）
  ctx.save();
  ctx.translate(cx - 56, by - 320 - 18);
  ctx.scale(1.4, 1.4);
  drawTaoist(ctx, 0, 0, t, 2.0, 'tiger');
  ctx.restore();
  // 台上双方对坐的「禅」字（可视化比试）
  ctx.save();
  ctx.globalAlpha = 0.55 + Math.sin(t * 2) * 0.2;
  ctx.fillStyle = '#FFE066';
  ctx.font = `800 30px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('禅', cx, by - 320 - 140);
  ctx.restore();

  // 星屑
  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.4 + i * 0.042) % 1;
    sparkle(ctx, cx - 240 + (i * 61) % 480, by - 40 - ph * 520, 2.8 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'yunti') {
    QY.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  QY.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawYuntiGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：高台坐禅 ---------------- */
/* 名牌 / 气泡 / 题板 */
function namePlate50(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(12,16,22,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble50(ctx, x, y, lines2, tailX, fs, col, stroke) {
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
function caption50(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(10,14,20,0.86)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 云梯高台（自绘：无屋顶，台面在 topY，塔身没入云中） */
function yunti50(ctx, cx, topY, t) {
  const hw = 116;
  ctx.save();
  // 塔身（从台面往下，底部没入云）
  ctx.fillStyle = '#6A5338';
  ctx.fillRect(cx - hw + 8, topY + 10, (hw - 8) * 2, 220);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
  ctx.strokeRect(cx - hw + 8, topY + 10, (hw - 8) * 2, 220);
  // 竖木纹
  ctx.strokeStyle = 'rgba(40,28,16,0.42)'; ctx.lineWidth = 3;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(cx - hw + 8 + i * 54, topY + 10);
    ctx.lineTo(cx - hw + 8 + i * 54, topY + 230);
    ctx.stroke();
  }
  // 交叉撑
  ctx.strokeStyle = 'rgba(46,32,18,0.6)'; ctx.lineWidth = 6;
  for (let i = 0; i < 4; i++) {
    const y0 = topY + 12 + i * 56, y1 = y0 + 56;
    ctx.beginPath();
    ctx.moveTo(cx - hw + 14, y0); ctx.lineTo(cx + hw - 14, y1);
    ctx.moveTo(cx + hw - 14, y0); ctx.lineTo(cx - hw + 14, y1);
    ctx.stroke();
  }
  // 平台板
  ctx.fillStyle = '#8A6E46';
  ctx.fillRect(cx - hw, topY, hw * 2, 16);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
  ctx.strokeRect(cx - hw, topY, hw * 2, 16);
  // 栏杆（立柱 + 横杆，中间留空让人看得见）
  ctx.strokeStyle = '#B08A50'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const px of [cx - hw + 6, cx - hw + 40, cx + hw - 40, cx + hw - 6]) {
    ctx.beginPath(); ctx.moveTo(px, topY); ctx.lineTo(px, topY - 34); ctx.stroke();
  }
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx - hw + 6, topY - 34); ctx.lineTo(cx - hw + 40, topY - 34);
  ctx.moveTo(cx + hw - 40, topY - 34); ctx.lineTo(cx + hw - 6, topY - 34);
  ctx.stroke();
  // 左侧软梯
  ctx.strokeStyle = '#8A7A4A'; ctx.lineWidth = 3;
  for (const dx of [cx - hw - 26, cx - hw - 8]) {
    ctx.beginPath(); ctx.moveTo(dx, topY + 14); ctx.lineTo(dx, topY + 220); ctx.stroke();
  }
  for (let i = 0; i < 9; i++) {
    const yy = topY + 26 + i * 22;
    ctx.beginPath(); ctx.moveTo(cx - hw - 26, yy); ctx.lineTo(cx - hw - 8, yy); ctx.stroke();
  }
  ctx.restore();
  // 塔底云雾（表示"五十丈高，没入云中"）
  for (let k = 0; k < 2; k++) {
    for (let i = 0; i < 6; i++) {
      const px = cx - 180 + i * 72 + Math.sin(t * 0.8 + i + k * 2) * 8;
      ctx.fillStyle = `rgba(244,250,255,${0.72 - k * 0.18})`;
      ctx.beginPath(); ctx.ellipse(px, 404 + k * 22 + (i % 3) * 8, 62, 26, 0, 0, TAU); ctx.fill();
    }
  }
}

/* ---------------- 序幕：云梯显圣 ---------------- */
function sceneChan(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E3A5A');
  g.addColorStop(0.42, '#4E7CA4');
  g.addColorStop(0.75, '#C8DCC4');
  g.addColorStop(1, '#1A2418');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远云
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = `rgba(244,250,255,${0.16 + (i % 2) * 0.08})`;
    ctx.beginPath();
    ctx.ellipse(80 + i * 190, 200 + (i % 3) * 34 + Math.sin(t * 0.9 + i) * 8, 120, 26, 0, 0, TAU);
    ctx.fill();
  }
  // 地面（提到 440，给台下两人留出亮度）
  ctx.fillStyle = '#26301E';
  ctx.fillRect(0, 440, W, H - 440);
  ctx.fillStyle = '#3A4A2C';
  ctx.fillRect(0, 440, W, 5);
  // 舞台底光
  const bl2 = ctx.createLinearGradient(0, 360, 0, 440);
  bl2.addColorStop(0, 'rgba(140,156,140,0)');
  bl2.addColorStop(1, 'rgba(160,178,156,0.34)');
  ctx.fillStyle = bl2;
  ctx.fillRect(0, 360, W, 80);

  /* ---- 云梯（中，台面 y=330） ---- */
  yunti50(ctx, 512, 330, t);
  namePlate50(ctx, 512, 392, '云梯 · 五十丈', 'THE FIFTY-ZHANG CLOUD LADDER', 11);

  // 禅光
  const zg = ctx.createRadialGradient(512, 300, 10, 512, 300, 190);
  zg.addColorStop(0, `rgba(255,246,200,${0.3 + Math.sin(t * 2) * 0.08})`);
  zg.addColorStop(1, 'rgba(255,236,170,0)');
  ctx.fillStyle = zg;
  ctx.beginPath(); ctx.arc(512, 300, 190, 0, TAU); ctx.fill();

  /* ---- 虎力大仙（台左，盘坐） ---- */
  ctx.save();
  ctx.translate(452, 366);
  ctx.scale(1.0, 1.0);
  drawTaoist(ctx, 0, 0, t, 1.65, 'tiger');
  ctx.restore();
  namePlate50(ctx, 452, 214, '虎力大仙 · 对坐比禅', 'TIGER TAOIST SITS IN MEDITATION', 11);
  bubble50(ctx, 300, 246, getLang() === 'zh'
    ? ['比坐禅？', '我坐三天也不动！']
    : ['Meditate? I could sit', 'three days without moving!'], 452, 10, 'rgba(255,250,232,0.95)');

  /* ---- 唐僧（台右，端坐，暗自心慌） ---- */
  ctx.save();
  ctx.translate(578, 366);
  ctx.scale(1.12, 1.12);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 汗珠 2 颗（心慌）
  ctx.fillStyle = 'rgba(190,232,250,0.9)';
  for (const [dx, dy] of [[606, 268], [620, 280]]) {
    ctx.beginPath(); ctx.ellipse(dx, dy, 4.4, 6.4, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(90,140,170,0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
  }
  // 前方挡板（挡住两人下半身 = 盘坐平台上）
  const fg2 = ctx.createLinearGradient(0, 332, 0, 370);
  fg2.addColorStop(0, '#9A7C50'); fg2.addColorStop(1, '#6E5636');
  ctx.fillStyle = fg2;
  ctx.fillRect(396, 332, 236, 38);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
  ctx.strokeRect(396, 332, 236, 38);
  ctx.strokeStyle = 'rgba(40,28,16,0.4)'; ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath(); ctx.moveTo(412 + i * 40, 334); ctx.lineTo(412 + i * 40, 368); ctx.stroke();
  }
  // 蒲团（露在挡板上沿）
  for (const px of [452, 578]) {
    ctx.fillStyle = '#C8A45A';
    ctx.beginPath(); ctx.ellipse(px, 334, 30, 8, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#7A5E14'; ctx.lineWidth = 2; ctx.stroke();
  }
  namePlate50(ctx, 578, 232, '唐僧 · 端坐比禅', 'TANG MONK SITS', 11);

  /* ---- 悟空（左，台下抬头，暗使神通） ---- */
  const mg2 = ctx.createRadialGradient(196, 392, 8, 196, 392, 130);
  mg2.addColorStop(0, 'rgba(255,236,190,0.55)');
  mg2.addColorStop(1, 'rgba(255,216,150,0)');
  ctx.fillStyle = mg2;
  ctx.beginPath(); ctx.arc(196, 392, 130, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(196, 426);
  ctx.scale(1.44, 1.44);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate50(ctx, 196, 312, '孙悟空 · 台下暗助', 'WUKONG WORKS HIS MAGIC BELOW', 11);
  bubble50(ctx, 190, 252, getLang() === 'zh'
    ? ['师父，坐稳了，', '老孙在此。']
    : ['Steady, master —', 'I am right here.'], 196, 11);

  /* ---- 八戒（右，仰头看热闹） ---- */
  const bg3 = ctx.createRadialGradient(838, 392, 8, 838, 392, 130);
  bg3.addColorStop(0, 'rgba(255,236,190,0.55)');
  bg3.addColorStop(1, 'rgba(255,216,150,0)');
  ctx.fillStyle = bg3;
  ctx.beginPath(); ctx.arc(838, 392, 130, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(838, 426);
  ctx.scale(1.34, 1.34);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate50(ctx, 838, 326, '猪八戒 · 仰头看热闹', 'BAJIE WATCHES FROM BELOW', 11);
  bubble50(ctx, 856, 274, getLang() === 'zh'
    ? ['谁先动谁输！']
    : ['First to move loses!'], 838, 11);

  caption50(ctx, 500, '云梯五十丈 · 唐僧与虎力大仙分坐台顶，比谁先动', 'Fifty zhang up — the monk and the Taoist sit, first to move loses');

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 180 + ph * 250, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：虫叮坐禅 ---------------- */
function sceneBug(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A3250');
  g.addColorStop(0.4, '#46708E');
  g.addColorStop(0.74, '#C0D0B0');
  g.addColorStop(1, '#141C14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = `rgba(244,250,255,${0.16 + (i % 2) * 0.08})`;
    ctx.beginPath();
    ctx.ellipse(70 + i * 190, 210 + (i % 3) * 30 + Math.sin(t * 0.9 + i) * 8, 118, 25, 0, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#26301E';
  ctx.fillRect(0, 440, W, H - 440);
  ctx.fillStyle = '#3A4A2C';
  ctx.fillRect(0, 440, W, 5);
  const bl3 = ctx.createLinearGradient(0, 360, 0, 440);
  bl3.addColorStop(0, 'rgba(140,156,140,0)');
  bl3.addColorStop(1, 'rgba(160,178,156,0.34)');
  ctx.fillStyle = bl3;
  ctx.fillRect(0, 360, W, 80);

  /* ---- 云梯（中，台面 y=330） ---- */
  yunti50(ctx, 512, 330, t);

  /* ---- 唐僧（台右，安然端坐） ---- */
  ctx.save();
  ctx.translate(578, 366);
  ctx.scale(1.12, 1.12);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate50(ctx, 578, 228, '唐僧 · 安然不动', 'TANG MONK SITS UNMOVED', 11);

  /* ---- 虎力大仙（台左，痒得歪倒） ---- */
  ctx.save();
  ctx.translate(444, 326 + Math.sin(t * 5) * 3);
  ctx.rotate(-0.24 + Math.sin(t * 5) * 0.08);
  drawTaoist(ctx, 0, 0, t, 1.62, 'tiger');
  ctx.restore();
  // 抓挠的手 + 痒线 + 汗珠 + 惊线
  ctx.strokeStyle = `rgba(255,236,150,${0.6 + Math.sin(t * 6) * 0.25})`; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(430 + i * 9, 240);
    ctx.lineTo(422 + i * 11, 214 - (i % 2) * 8 + Math.sin(t * 8 + i) * 4);
    ctx.stroke();
  }
  // 汗珠 3
  ctx.fillStyle = 'rgba(190,232,250,0.92)';
  for (const [dx, dy] of [[400, 250], [388, 268], [412, 286]]) {
    ctx.beginPath(); ctx.ellipse(dx, dy, 4.6, 7, 0.3, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(90,140,170,0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
  }
  // 挠鼻的手（明确"抓痒"）
  ctx.strokeStyle = '#F2C9A0'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(470, 300);
  ctx.quadraticCurveTo(492, 276 + Math.sin(t * 9) * 5, 480, 250 + Math.sin(t * 9) * 4);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(90,60,30,0.6)'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(470, 300);
  ctx.quadraticCurveTo(492, 276 + Math.sin(t * 9) * 5, 480, 250 + Math.sin(t * 9) * 4);
  ctx.stroke();
  // 前方挡板（遮腿 = 盘坐）
  const fg3 = ctx.createLinearGradient(0, 332, 0, 370);
  fg3.addColorStop(0, '#9A7C50'); fg3.addColorStop(1, '#6E5636');
  ctx.fillStyle = fg3;
  ctx.fillRect(440, 332, 200, 38);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
  ctx.strokeRect(440, 332, 200, 38);
  ctx.fillStyle = '#C8A45A';
  ctx.beginPath(); ctx.ellipse(578, 334, 30, 8, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#7A5E14'; ctx.lineWidth = 2; ctx.stroke();
  namePlate50(ctx, 432, 196, '虎力大仙 · 奇痒难忍', 'THE TAOIST CANNOT STOP SCRATCHING', 11);
  bubble50(ctx, 250, 236, getLang() === 'zh'
    ? ['痒！痒死我也！']
    : ['Itchy! I am dying of the itch!'], 440, 11, 'rgba(255,240,232,0.95)', 'rgba(150,60,40,0.8)');

  /* ---- 小虫特写（放大镜：nose zoom） ---- */
  ctx.save();
  ctx.translate(700, 272);
  // 镜片
  ctx.fillStyle = 'rgba(255,252,236,0.95)';
  ctx.beginPath(); ctx.arc(0, 0, 62, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 6; ctx.stroke();
  ctx.strokeStyle = 'rgba(90,70,30,0.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 0, 62, 0, TAU); ctx.stroke();
  // 镜中：虎力鼻尖 + 大虫
  ctx.save();
  ctx.beginPath(); ctx.arc(0, 0, 58, 0, TAU); ctx.clip();
  ctx.fillStyle = '#F0C070';
  ctx.beginPath(); ctx.ellipse(0, 30, 46, 34, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(120,80,30,0.6)'; ctx.lineWidth = 2; ctx.stroke();
  // 鼻孔
  ctx.fillStyle = 'rgba(120,70,26,0.8)';
  ctx.beginPath(); ctx.ellipse(-14, 34, 6, 4, 0.2, 0, TAU); ctx.ellipse(14, 34, 6, 4, -0.2, 0, TAU); ctx.fill();
  // 大虫（悟空所变：金头黑身 + 双翅）
  ctx.save();
  ctx.translate(0, -6 + Math.sin(t * 4) * 1.6);
  ctx.fillStyle = '#2A3A56';
  ctx.beginPath(); ctx.ellipse(0, 4, 20, 13, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#101826'; ctx.lineWidth = 2; ctx.stroke();
  // 复眼 + 金毛头
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.arc(0, -10, 11, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#7A5E14'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#FFFDF0';
  ctx.beginPath(); ctx.arc(-4, -12, 3.4, 0, TAU); ctx.arc(4, -12, 3.4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#101826';
  ctx.beginPath(); ctx.arc(-4, -12, 1.6, 0, TAU); ctx.arc(4, -12, 1.6, 0, TAU); ctx.fill();
  // 双翅
  ctx.fillStyle = 'rgba(220,240,255,0.8)';
  ctx.beginPath(); ctx.ellipse(-20, -2, 16, 8, -0.5, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(20, -2, 16, 8, 0.5, 0, TAU); ctx.fill();
  // 六足
  ctx.strokeStyle = '#101826'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-12 + i * 12, 12); ctx.lineTo(-18 + i * 12, 22);
    ctx.moveTo(-12 + i * 12, 12); ctx.lineTo(-6 + i * 12, 22);
    ctx.stroke();
  }
  // 叮咬光点
  const bg2 = ctx.createRadialGradient(0, 16, 2, 0, 16, 26);
  bg2.addColorStop(0, `rgba(255,240,170,${0.8 + Math.sin(t * 7) * 0.2})`);
  bg2.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = bg2;
  ctx.beginPath(); ctx.arc(0, 16, 26, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.restore();
  // 镜柄
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(48, 48); ctx.lineTo(78, 82); ctx.stroke();
  ctx.restore();
  namePlate50(ctx, 700, 200, '悟空变的小虫 · 叮鼻尖', 'WUKONG AS A BUG ON HIS NOSE', 11);

  /* ---- 孙悟空（右，收起神通，合掌笑） ---- */
  const mg3 = ctx.createRadialGradient(884, 392, 8, 884, 392, 130);
  mg3.addColorStop(0, 'rgba(255,236,190,0.58)');
  mg3.addColorStop(1, 'rgba(255,216,150,0)');
  ctx.fillStyle = mg3;
  ctx.beginPath(); ctx.arc(884, 392, 130, 0, TAU); ctx.fill();
  // 收回神通的光点（自放大镜飞回）
  for (let i = 0; i < 4; i++) {
    const ph = ((t * 0.5 + i * 0.25) % 1);
    sparkle(ctx, 700 + (884 - 700) * ph, 272 + (388 - 272) * ph, 5 - ph * 2, '#FFE89A');
  }
  ctx.save();
  ctx.translate(884, 426);
  ctx.scale(1.34, 1.34);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate50(ctx, 884, 326, '孙悟空 · 收起神通', 'WUKONG WITHDRAWS HIS POWER', 11);
  bubble50(ctx, 876, 288, getLang() === 'zh'
    ? ['嘿嘿，收了神通！']
    : ['Heh — power withdrawn!'], 884, 11);

  /* ---- 车迟国王（左，大惊失色） ---- */
  const kg3 = ctx.createRadialGradient(150, 392, 8, 150, 392, 130);
  kg3.addColorStop(0, 'rgba(255,236,190,0.58)');
  kg3.addColorStop(1, 'rgba(255,216,150,0)');
  ctx.fillStyle = kg3;
  ctx.beginPath(); ctx.arc(150, 392, 130, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(150, 426);
  ctx.scale(1.3, 1.3);
  const pk = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pk.hero = { body: 'taizong' };
  drawHeroBody(ctx, pk, t);
  ctx.restore();
  namePlate50(ctx, 150, 300, '车迟国王 · 大惊失色', 'THE KING IS ASTONISHED', 10);

  caption50(ctx, 372, '小虫一叮，虎力奇痒跌下云梯 · 唐僧安然下台', 'One bite — the Taoist tumbles off the ladder, the monk steps down unharmed');

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 180 + ph * 200, 2.6 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

export const art = {
  ...QY,
  name: 'yunti',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...QY.scenes,
    chan: sceneChan,
    bug: sceneBug,
  },
};
