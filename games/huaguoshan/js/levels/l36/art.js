// ============================================================
//  levels/l36/art.js —— 34-1 · 压龙洞（theme: yalong，基于 l34 lianhua 派生）
//  第34回：银角请老母吃唐僧，悟空半途打死九尾狐老妖婆，夺了幌金绳
//  终点「九尾狐老母」（goalKind: fox）
//  两幕：老妖婆出洞 / 悟空夺绳
// ============================================================
import { art as LH, drawSilverHorn, drawGoldHorn } from '../l34/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { getLang } from '../../i18n.js';

/* ---------------- 九尾狐老妖婆（压龙洞老母） ---------------- */
export function drawOldFox(ctx, x, y, t, s = 2.8) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 0.9);
  // 九条尾巴（在身后，扇形摇动）
  for (let i = 0; i < 9; i++) {
    const a = -1.5 + i * 0.2 + Math.sin(t * 1.6 + i * 0.6) * 0.1;
    const len = 46 + (i % 3) * 8;
    ctx.strokeStyle = i % 2 ? '#E8E2D2' : '#DCD4C0';
    ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-16, -26);
    ctx.quadraticCurveTo(-16 + Math.cos(a) * len * 0.6, -26 + Math.sin(a) * len * 0.6,
      -16 + Math.cos(a) * len, -26 + Math.sin(a) * len);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(150,140,120,0.5)'; ctx.lineWidth = 1.6; ctx.stroke();
  }
  // 灰褐长袍（老妪）
  const rg = ctx.createLinearGradient(0, -40, 0, 0);
  rg.addColorStop(0, '#8A7A66'); rg.addColorStop(0.6, '#625444'); rg.addColorStop(1, '#3A3028');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-11, 0); ctx.quadraticCurveTo(-15, -30, -6, -40);
  ctx.lineTo(6, -40); ctx.quadraticCurveTo(15, -30, 11, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 头（灰白面 + 皱纹）
  sph(ctx, 0, -50, 8.8, 9.4, '#E4DACC', '#CFC2B0', '#AE9E8C', INK, 1.4);
  // 白发髻
  ctx.fillStyle = '#E8E8E8';
  ctx.beginPath(); ctx.arc(0, -60, 7.4, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(-9, -56, 5.4, 0, TAU); ctx.arc(9, -56, 5.4, 0, TAU); ctx.fill();
  // 狐耳（一对尖耳，暗示是狐妖）
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#CFC2B0';
    ctx.beginPath();
    ctx.moveTo(sd * 7, -58); ctx.lineTo(sd * 15, -74); ctx.lineTo(sd * 11, -54);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  }
  // 皱纹 + 眼（昏老 + 一点妖光）
  ctx.strokeStyle = '#9A8C7A'; ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-5, -45); ctx.quadraticCurveTo(0, -43, 5, -45);
  ctx.moveTo(-4, -43); ctx.quadraticCurveTo(0, -41.5, 4, -43);
  ctx.stroke();
  ctx.fillStyle = '#FFD86A';
  ctx.beginPath(); ctx.arc(-3.4, -51, 1.5, 0, TAU); ctx.arc(3.4, -51, 1.5, 0, TAU); ctx.fill();
  // 拐杖（龙头杖）
  ctx.strokeStyle = '#5A4630'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(18, -46); ctx.stroke();
  ctx.fillStyle = '#C8A96A';
  ctx.beginPath(); ctx.arc(18, -50, 6, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  // 手中幌金绳（一卷金光）
  ctx.save();
  ctx.translate(-16, -28);
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 4.6;
    ctx.beginPath();
    ctx.ellipse(0, i * 5, 13 - i * 2, 5, 0.1, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

/* ---------------- 终点：九尾狐老母（goalKind: fox） ---------------- */
function drawFoxGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 320 || x + w < -320) return;
  const cx = x + w / 2, by = y + h;
  // 妖气（灰黄）
  const gl = ctx.createRadialGradient(cx, by - 130, 10, cx, by - 130, 220);
  gl.addColorStop(0, `rgba(226,206,150,${0.3 + Math.sin(t * 2.2) * 0.08})`);
  gl.addColorStop(1, 'rgba(210,186,120,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 240, by - 360, 480, 400);
  // 洞口（压龙洞）
  ctx.fillStyle = '#0A1012';
  ctx.beginPath(); ctx.ellipse(cx, by - 96, 84, 108, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#3A4A4A'; ctx.lineWidth = 8; ctx.stroke();
  // 匾「压龙洞」
  oRR(ctx, cx - 68, by - 226, 136, 40, 5, '#141A16', '#C6C2A6', 2.6);
  ctx.fillStyle = '#EDE8D0';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('压 龙 洞', cx, by - 205);
  // 两只抬轿小妖（剪影）
  for (const sd of [-1, 1]) {
    const dx = cx + sd * 168;
    ctx.fillStyle = '#2A343A';
    ctx.beginPath(); ctx.ellipse(dx, by - 40, 15, 20, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(dx, by - 62, 12, 0, TAU); ctx.fill();
    ctx.fillStyle = '#8AE0F0';
    ctx.beginPath(); ctx.arc(dx - 4, by - 64, 2.2, 0, TAU); ctx.arc(dx + 4, by - 64, 2.2, 0, TAU); ctx.fill();
  }
  // 老妖婆立洞前
  drawOldFox(ctx, cx, by - 4, t, 3.0);
  // 金绳的光
  ctx.save();
  ctx.globalAlpha = 0.5 + Math.sin(t * 3) * 0.2;
  const rg = ctx.createRadialGradient(cx - 46, by - 90, 2, cx - 46, by - 90, 60);
  rg.addColorStop(0, 'rgba(255,236,160,0.9)');
  rg.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = rg;
  ctx.beginPath(); ctx.arc(cx - 46, by - 90, 60, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath(); ctx.ellipse(cx, by + 2, 62, 11, 0, 0, TAU); ctx.fill();
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'fox') {
    LH.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  LH.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 320 || e.x > cam + W + 320) continue;
    drawFoxGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：老妖婆出洞 ---------------- */
/* 名牌 / 气泡 */
function namePlate36(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(14,20,20,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble36(ctx, x, y, lines2, tailX, fs) {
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
  ctx.fillStyle = 'rgba(252,250,238,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(120,100,70,0.75)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = 'rgba(252,250,238,0.94)'; ctx.fill();
  ctx.fillStyle = '#2A2418';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 压龙洞山道底景 */
function yalongBg36(ctx, t, dark) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, dark ? '#121C1E' : '#141E20');
  g.addColorStop(0.36, dark ? '#2A3C3E' : '#2E4042');
  g.addColorStop(0.68, dark ? '#566660' : '#5A6660');
  g.addColorStop(1, dark ? '#0C1210' : '#0E1412');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 山影
  ctx.fillStyle = 'rgba(20,30,32,0.9)';
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.quadraticCurveTo(240, 244, 480, 332);
  ctx.quadraticCurveTo(720, 248, W, 336);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  // 压龙洞洞口（左后）
  ctx.fillStyle = '#0A1010';
  ctx.beginPath();
  ctx.moveTo(56, 424); ctx.quadraticCurveTo(66, 320, 128, 300);
  ctx.quadraticCurveTo(192, 320, 200, 424);
  ctx.closePath(); ctx.fill();
  // 地面（山道）
  ctx.fillStyle = '#161E1C';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#2A3834';
  ctx.fillRect(0, 424, W, 5);
  ctx.strokeStyle = 'rgba(96,112,100,0.45)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 18; i++) {
    const gx = 20 + i * 56 + (i % 3) * 8;
    ctx.beginPath();
    ctx.moveTo(gx, 428);
    ctx.quadraticCurveTo(gx + 3, 418, gx + (i % 2 ? 8 : -6), 410 + (i % 3) * 3);
    ctx.stroke();
  }
}

/* 小轿（两人抬的竹轿 + 轿帘） */
function drawSedanChair36(ctx, x, y, t, s, occupied) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // 轿杆（前后两根，出轿身）
  ctx.strokeStyle = '#6A5232'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-78, -44); ctx.lineTo(78, -44); ctx.stroke();
  ctx.strokeStyle = 'rgba(180,150,96,0.6)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-76, -46); ctx.lineTo(76, -46); ctx.stroke();
  // 轿厢
  const bg = ctx.createLinearGradient(0, -96, 0, 0);
  bg.addColorStop(0, '#7A5E3A'); bg.addColorStop(1, '#4A3822');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-52, -88); ctx.lineTo(52, -88); ctx.lineTo(52, -6); ctx.lineTo(-52, -6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 轿顶（歇山小顶 + 檐角）
  ctx.fillStyle = '#8E3A2E';
  ctx.beginPath();
  ctx.moveTo(-62, -86); ctx.quadraticCurveTo(0, -112, 62, -86);
  ctx.lineTo(52, -82); ctx.lineTo(-52, -82); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 轿窗（帘半卷）
  if (occupied) {
    ctx.fillStyle = '#231A12';
    ctx.fillRect(-42, -80, 84, 62);
    // 老母坐在里面（放大、可辨）
    ctx.save();
    ctx.translate(-2, 8);
    ctx.beginPath();
    ctx.rect(-44, -92, 88, 76); ctx.clip();
    drawOldFox(ctx, 0, 0, t, 0.92);
    ctx.restore();
  }
  // 轿帘（卷起的一角）
  ctx.fillStyle = '#A8703A';
  ctx.beginPath();
  ctx.moveTo(-40, -78); ctx.quadraticCurveTo(-30, -66, -40, -54);
  ctx.lineTo(-46, -56); ctx.lineTo(-46, -76); ctx.closePath(); ctx.fill();
  // 前帘穗子
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-36, -78); ctx.lineTo(-36, -52); ctx.stroke();
  // 踏板
  ctx.fillStyle = '#5A4630';
  ctx.fillRect(-46, -6, 92, 8);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.strokeRect(-46, -6, 92, 8);
  ctx.restore();
}

/* ---------------- 序幕：压龙洞请母 ---------------- */
function sceneHag(ctx, t, prog) {
  yalongBg36(ctx, t, false);
  namePlate36(ctx, 128, 268, '压龙洞', 'DRAGON-PRESS CAVE', 11);

  /* ---- 老妖婆（左，拄杖出洞） ---- */
  drawOldFox(ctx, 250, 424, t, 1.86);
  namePlate36(ctx, 250, 236, '压龙洞老母 · 九尾狐', 'THE OLD MOTHER, A NINE-TAILED FOX', 11);
  bubble36(ctx, 178, 226, getLang() === 'zh'
    ? ['为娘这就去！']
    : ['Mother will come at once!'], 250, 12);
  // 龙头杖顶的灯光
  const lg = ctx.createRadialGradient(250 + 18 * 1.86, 424 - 50 * 1.86, 4, 250 + 18 * 1.86, 424 - 50 * 1.86, 110);
  lg.addColorStop(0, `rgba(255,226,150,${0.46 + Math.sin(t * 3) * 0.12})`);
  lg.addColorStop(1, 'rgba(255,200,90,0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.arc(250 + 18 * 1.86, 424 - 50 * 1.86, 110, 0, TAU); ctx.fill();

  /* ---- 银角（中，躬身来请） ---- */
  drawSilverHorn(ctx, 520, 424, t, 1.86, true);
  namePlate36(ctx, 520, 240, '银角大王 · 躬身来请', 'SILVER-HORN, BOWING', 12);
  bubble36(ctx, 560, 300, getLang() === 'zh'
    ? ['母亲，孩儿拿住唐僧了！', '请您老人家同吃唐僧肉！']
    : ['Mother — I have caught the Tang monk!', 'Come and share the feast!'], 520, 11);

  /* ---- 小轿（右后，等着抬人） ---- */
  drawSedanChair36(ctx, 792, 424, t, 1.0, false);
  namePlate36(ctx, 792, 300, '小轿 · 抬母出洞', 'HER SEDAN CHAIR', 11);

  /* ---- 悟空（最右，悄悄跟在后头） ---- */
  ctx.save();
  ctx.translate(926, 424);
  ctx.scale(1.24, 1.24);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate36(ctx, 926, 258, '孙悟空 · 悄悄跟在后头', 'WUKONG, FOLLOWING QUIETLY', 11);

  /* ---- 题板 ---- */
  ctx.save();
  ctx.translate(440, 188);
  oRR(ctx, -180, -15, 360, 30, 5, 'rgba(12,18,18,0.86)', '#E8C45A', 1.6);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh'
    ? '银角遣小妖去请老母 — 同吃唐僧肉'
    : 'Silver-Horn sends for his mother to share the monk', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 190 + ph * 220, 2.4 + (i % 3), i % 2 ? '#FFF2C0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：半路夺绳 · 变作老母 ---------------- */
function sceneSeize(ctx, t, prog) {
  yalongBg36(ctx, t, true);
  ctx.fillStyle = '#141C1A';
  ctx.fillRect(0, 400, W, H - 400);
  ctx.fillStyle = '#28342E';
  ctx.fillRect(0, 400, W, 6);

  /* ---- 倒地的九尾狐（左，现了原形） ---- */
  ctx.save();
  ctx.translate(112, 388);
  ctx.rotate(-0.52);
  ctx.globalAlpha = 0.96;
  drawOldFox(ctx, 0, 0, t, 1.42);
  ctx.restore();
  // 倒地尘 + 闷棍星
  ctx.fillStyle = 'rgba(120,124,110,0.5)';
  ctx.beginPath(); ctx.ellipse(150, 408, 96, 12, 0, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(96, 300);
  ctx.fillStyle = '#FFD86A';
  ctx.font = `800 18px ${FONT}`;
  ctx.fillText('✳', 0, 0);
  ctx.restore();
  namePlate36(ctx, 168, 250, '九尾狐 · 一棒打死现原形', 'THE FOX, STRUCK DOWN', 11);
  // 掉地的龙头拐杖
  ctx.save();
  ctx.translate(238, 404);
  ctx.rotate(0.06);
  ctx.strokeStyle = '#5A4630'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-44, 0); ctx.lineTo(44, 0); ctx.stroke();
  ctx.fillStyle = '#C8A96A';
  ctx.beginPath(); ctx.arc(48, 0, 8, 0, TAU); ctx.fill();
  ctx.restore();

  /* ---- 悟空（中，举着夺来的幌金绳） ---- */
  ctx.save();
  ctx.translate(410, 400);
  ctx.scale(1.8, 1.8);
  const pm = pose({ animT: t, onGround: true, attackT: 0.35, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 夺来的幌金绳（金光圈缠在手上）
  for (let i = 0; i < 4; i++) {
    const yy = 268 + i * 13 + Math.sin(t * 2 + i * 0.5) * 3;
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.ellipse(548, yy, 34 - i * 4, 11, 0.06, 0, TAU); ctx.stroke();
    ctx.strokeStyle = 'rgba(120,90,30,0.5)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(548, yy + 3, 34 - i * 4, 11, 0.06, 0, TAU); ctx.stroke();
  }
  const kg = ctx.createRadialGradient(548, 290, 8, 548, 290, 130);
  kg.addColorStop(0, `rgba(255,236,160,${0.42 + Math.sin(t * 3.4) * 0.12})`);
  kg.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = kg;
  ctx.beginPath(); ctx.arc(548, 290, 130, 0, TAU); ctx.fill();
  namePlate36(ctx, 410, 232, '孙悟空 · 半路夺绳', 'WUKONG SEIZES THE CORD', 12);
  bubble36(ctx, 404, 192, getLang() === 'zh'
    ? ['宝贝到手！我变作老母去会他！']
    : ['The treasure is mine — I will go as his mother!'], 410, 12);

  /* ---- 变化术 swirl（悟空 → 轿中老母） ---- */
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.1 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(255,236,170,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(626, 336, 14 + ph * 44, 0.2, Math.PI * 1.4);
    ctx.stroke();
  }

  /* ---- 轿中老母（悟空变的） ---- */
  drawSedanChair36(ctx, 800, 400, t, 1.22, true);
  namePlate36(ctx, 800, 214, '悟空 · 变作老母坐轿', 'WUKONG AS THE OLD MOTHER', 11);

  /* ---- 落款 ---- */
  ctx.save();
  ctx.translate(470, 380);
  oRR(ctx, -178, -14, 356, 28, 5, 'rgba(10,14,12,0.84)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh'
    ? '解下幌金绳 · 变作老母 · 坐轿往莲花洞去'
    : 'Cord taken — now he rides to the cave as the mother', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.4 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 190 + ph * 200, 2.4 + (i % 3), i % 2 ? '#FFF2C0' : '#FFFFFF');
  }
}

export const art = {
  ...LH,
  name: 'yalong',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...LH.scenes,
    hag: sceneHag,
    seize: sceneSeize,
  },
};
