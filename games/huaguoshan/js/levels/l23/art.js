// ============================================================
//  levels/l23/art.js —— 27-1 · 白虎岭 · 村姑送斋（theme: baigujing，派生自 l25）
//  终点：村姑提着斋饭篮（goalKind: girl）
//  两幕：村姑送斋 / 一棒打杀·青烟遁走
// ============================================================
import { art as BJ, drawSkeletonWoman, drawSkull, drawBoneSpirit } from '../l25/art.js';
import { W, H, TAU, FONT, INK, sparkle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 终点：村姑提篮（goalKind: girl） ---------------- */
function drawGirlGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 300 || x + w < -300) return;
  const cx = x + w / 2, by = y + h;
  // 妖气光（青绿）
  const gl = ctx.createRadialGradient(cx, by - 90, 10, cx, by - 90, 190);
  gl.addColorStop(0, `rgba(150,235,180,${0.24 + Math.sin(t * 2) * 0.07})`);
  gl.addColorStop(1, 'rgba(120,220,160,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 220, by - 300, 440, 340);
  // 村姑（放大约 3.1 倍，比玩家高一头）
  drawSkeletonWoman(ctx, cx, by, t, 3.1, 'girl');
  // 斋篮上方的妖气（三缕青烟）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.5 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(160,240,190,${0.34 * (1 - ph)})`;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(cx + 48 + i * 8, by - 80 - ph * 40);
    ctx.quadraticCurveTo(cx + 74 - ph * 20, by - 140 - ph * 60, cx + 40 - ph * 40, by - 180 - ph * 70);
    ctx.stroke();
  }
  // 落地的影子
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath(); ctx.ellipse(cx, by + 2, 52, 10, 0, 0, TAU); ctx.fill();
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'girl') {
    BJ.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  BJ.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 300 || e.x > cam + W + 300) continue;
    drawGirlGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：村姑送斋 ---------------- */
/* 名牌 / 气泡 */
function namePlate23(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(20,24,22,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble23(ctx, x, y, lines2, tailX, fs) {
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
  ctx.strokeStyle = 'rgba(130,90,40,0.78)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,251,240,0.94)'; ctx.fill();
  ctx.fillStyle = '#4A2A10';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 村姑（白骨精所变）：双丫髻 + 青襦长裙 + 提竹篮（青砂罐） */
function drawVillageGirl(ctx, x, y, t, s = 2.4) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const bob = Math.sin(t * 1.6) * 1.2;
  // 脚下影
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath(); ctx.ellipse(0, 2, 24, 6, 0, 0, TAU); ctx.fill();
  ctx.translate(0, bob);
  // 长裙（青灰，带褶）
  const rg = ctx.createLinearGradient(0, -48, 0, 0);
  rg.addColorStop(0, '#7FB2A6'); rg.addColorStop(1, '#3E6A62');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-15, -48); ctx.lineTo(15, -48);
  ctx.quadraticCurveTo(21, -22, 25, 0);
  ctx.lineTo(-25, 0);
  ctx.quadraticCurveTo(-21, -22, -15, -48);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,32,28,0.85)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.strokeStyle = 'rgba(30,52,46,0.55)'; ctx.lineWidth = 1.2;
  for (const dx of [-9, 0, 9]) {
    ctx.beginPath(); ctx.moveTo(dx * 0.6, -44); ctx.quadraticCurveTo(dx, -22, dx * 1.3, -3); ctx.stroke();
  }
  // 上襦（淡青）
  ctx.fillStyle = '#CFE6DC';
  ctx.beginPath();
  ctx.moveTo(-14, -46); ctx.quadraticCurveTo(-18, -68, -9, -76);
  ctx.lineTo(9, -76); ctx.quadraticCurveTo(18, -68, 14, -46);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,32,28,0.85)'; ctx.lineWidth = 1.4; ctx.stroke();
  // 交领（V 字红边）
  ctx.strokeStyle = '#B8483C'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-8, -76); ctx.lineTo(0, -60); ctx.lineTo(8, -76); ctx.stroke();
  // 腰带
  ctx.fillStyle = '#C8623A';
  ctx.fillRect(-15, -51, 30, 6);
  ctx.strokeStyle = 'rgba(60,26,12,0.8)'; ctx.lineWidth = 1.2; ctx.strokeRect(-15, -51, 30, 6);
  // 腰结飘带
  ctx.strokeStyle = '#A84A2E'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(12, -48); ctx.quadraticCurveTo(19, -38, 16, -26); ctx.stroke();
  // 右臂（提篮，伸向右前）
  ctx.strokeStyle = '#CFE6DC'; ctx.lineWidth = 7.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(11, -70); ctx.quadraticCurveTo(22, -58, 24, -49); ctx.stroke();
  ctx.strokeStyle = 'rgba(20,32,28,0.7)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(11, -70); ctx.quadraticCurveTo(22, -58, 24, -49); ctx.stroke();
  ctx.fillStyle = '#F6D9C0';
  ctx.beginPath(); ctx.arc(25, -46, 4, 0, TAU); ctx.fill();
  // 左臂（自然下垂，宽袖）
  ctx.fillStyle = '#BFD9CE';
  ctx.beginPath();
  ctx.moveTo(-13, -72); ctx.quadraticCurveTo(-24, -60, -19, -44);
  ctx.lineTo(-10, -46); ctx.quadraticCurveTo(-12, -58, -8, -68);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,32,28,0.7)'; ctx.lineWidth = 1.2; ctx.stroke();
  // 竹篮 + 青砂罐 + 斋饭
  ctx.save();
  ctx.translate(27 + Math.sin(t * 1.6 + 0.6) * 1.2, -34 + Math.sin(t * 1.6) * 1.0);
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(0, -6, 11, Math.PI, 0); ctx.stroke();
  const bg = ctx.createLinearGradient(0, -8, 0, 14);
  bg.addColorStop(0, '#C8A468'); bg.addColorStop(1, '#8A6E40');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-15, -6); ctx.lineTo(15, -6); ctx.lineTo(11, 14); ctx.lineTo(-11, 14);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(44,30,12,0.9)'; ctx.lineWidth = 1.5; ctx.stroke();
  // 编织纹
  ctx.strokeStyle = 'rgba(70,50,24,0.6)'; ctx.lineWidth = 1;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(-13 + i, -2 + i * 5); ctx.lineTo(13 - i, -2 + i * 5); ctx.stroke();
  }
  // 青砂罐（罐身 + 罐口 + 斋饭）
  ctx.fillStyle = '#6E9E92';
  ctx.beginPath();
  ctx.moveTo(-9, -3); ctx.quadraticCurveTo(-11, -12, -6, -16);
  ctx.lineTo(6, -16); ctx.quadraticCurveTo(11, -12, 9, -3);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(24,44,40,0.9)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#F6EBC4';
  ctx.beginPath(); ctx.ellipse(0, -16, 6.4, 2.8, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(24,44,40,0.7)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.restore();
  // 热气（斋饭香）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.5 + i * 0.33) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.55;
    ctx.strokeStyle = '#FFF6DC'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(26 + i * 2, -44 - ph * 14);
    ctx.quadraticCurveTo(32, -52 - ph * 18, 24, -58 - ph * 22);
    ctx.stroke();
    ctx.restore();
  }
  // 头 + 脸
  ctx.fillStyle = '#FBE3CC';
  ctx.beginPath(); ctx.arc(0, -88, 13.5, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(60,36,24,0.9)'; ctx.lineWidth = 1.5; ctx.stroke();
  // 发（黑，中分 + 双丫髻）
  ctx.fillStyle = '#241C1A';
  ctx.beginPath();
  ctx.arc(0, -90, 14, Math.PI * 1.03, Math.PI * 1.97);
  ctx.quadraticCurveTo(6, -84, 0, -80);
  ctx.quadraticCurveTo(-6, -84, -14.2, -88);
  ctx.closePath(); ctx.fill();
  for (const dx of [-12, 12]) {
    ctx.beginPath(); ctx.arc(dx, -102, 6.4, 0, TAU); ctx.fill();
    ctx.fillStyle = '#D04A3A';
    ctx.beginPath(); ctx.arc(dx + (dx < 0 ? 3 : -3), -96, 2.2, 0, TAU); ctx.fill();
    ctx.fillStyle = '#241C1A';
  }
  // 眉（细弯）+ 眼 + 腮红 + 唇
  ctx.strokeStyle = '#3A2A22'; ctx.lineWidth = 1.2; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-8.6, -93.4); ctx.quadraticCurveTo(-5.4, -95.4, -2.4, -93.4);
  ctx.moveTo(8.6, -93.4); ctx.quadraticCurveTo(5.4, -95.4, 2.4, -93.4);
  ctx.stroke();
  ctx.fillStyle = '#2A1E1A';
  ctx.beginPath();
  ctx.ellipse(-5.6, -89, 1.9, 2.4, 0, 0, TAU);
  ctx.ellipse(5.6, -89, 1.9, 2.4, 0, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(240,140,130,0.55)';
  ctx.beginPath();
  ctx.arc(-9, -85, 3.2, 0, TAU);
  ctx.arc(9, -85, 3.2, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#C8423A';
  ctx.beginPath(); ctx.ellipse(0, -83, 2.6, 1.5, 0, 0, TAU); ctx.fill();
  ctx.restore();
}

function sceneGirl(ctx, t, prog) {
  /* ---- 白虎岭 · 阴沉山色 ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E2630');
  g.addColorStop(0.32, '#4E5A64');
  g.addColorStop(0.66, '#98A29C');
  g.addColorStop(1, '#1E2422');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远峰（尖峭）
  ctx.fillStyle = 'rgba(52,62,70,0.75)';
  ctx.beginPath();
  ctx.moveTo(-30, 400);
  ctx.lineTo(90, 236); ctx.lineTo(170, 330);
  ctx.lineTo(268, 208); ctx.lineTo(360, 340);
  ctx.lineTo(470, 224); ctx.lineTo(560, 352);
  ctx.lineTo(680, 216); ctx.lineTo(780, 344);
  ctx.lineTo(900, 232); ctx.lineTo(1054, 396);
  ctx.lineTo(1054, 440); ctx.lineTo(-30, 440);
  ctx.closePath(); ctx.fill();
  // 雪顶
  ctx.fillStyle = 'rgba(226,236,240,0.4)';
  for (const [px, py] of [[268, 208], [470, 224], [680, 216], [90, 236]]) {
    ctx.beginPath();
    ctx.moveTo(px, py); ctx.lineTo(px - 18, py + 34); ctx.lineTo(px + 6, py + 24); ctx.lineTo(px + 18, py + 36);
    ctx.closePath(); ctx.fill();
  }
  // 山腰云雾
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.06 + i * 0.25) % 1;
    ctx.fillStyle = `rgba(206,220,224,${0.14 - i * 0.02})`;
    ctx.beginPath();
    ctx.ellipse(120 + ph * 900, 320 + (i % 2) * 26, 150, 22, 0, 0, TAU);
    ctx.fill();
  }
  // 山凹（村姑出来的缺口，mid-left）
  ctx.fillStyle = 'rgba(30,38,42,0.85)';
  ctx.beginPath();
  ctx.moveTo(330, 424); ctx.quadraticCurveTo(420, 344, 520, 424);
  ctx.closePath(); ctx.fill();

  /* ---- 地面 ---- */
  ctx.fillStyle = '#222A26';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#38423A';
  ctx.fillRect(0, 424, W, 5);
  // 枯草
  ctx.strokeStyle = 'rgba(120,132,110,0.7)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 22; i++) {
    const gx = 20 + i * 47 + (i % 3) * 12;
    ctx.beginPath();
    ctx.moveTo(gx, 426);
    ctx.quadraticCurveTo(gx + 3, 416, gx + (i % 2 ? 8 : -6), 408 + (i % 3) * 3);
    ctx.stroke();
  }

  /* ---- 妖气（村姑脚下青绿） ---- */
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.45 + i * 0.2) % 1;
    ctx.strokeStyle = `rgba(140,235,170,${0.32 * (1 - ph)})`;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(414 + i * 9, 420 - ph * 70);
    ctx.quadraticCurveTo(384 - ph * 28, 384 - ph * 88, 378 - ph * 50, 336 - ph * 96);
    ctx.stroke();
  }
  // 妖精本相的一丝影子（白骨骷髅虚影，藏在身后）
  ctx.save();
  ctx.globalAlpha = 0.22 + Math.sin(t * 1.6) * 0.06;
  drawBoneSpirit(ctx, 452, 424, t, 1.35, 1);
  ctx.restore();

  /* ---- 村姑（中，提篮袅袅走来） ---- */
  drawVillageGirl(ctx, 452, 424, t, 1.95);
  namePlate23(ctx, 452, 198, '村姑 · 白骨精所变', 'A GIRL (THE BONE DEMON)', 13);
  bubble23(ctx, 606, 232, getLang() === 'zh'
    ? ['长老，罐里是香油米面', '做的斋饭，特来施与长老。']
    : ['Elder, this jar holds rice and', 'noodles — I bring it as offering.'], 492);

  /* ---- 悟空（左，火眼金睛已看破） ---- */
  ctx.save();
  ctx.translate(300, 424);
  ctx.scale(2.0, 2.0);
  const pm = pose({ animT: t, onGround: true, attackT: 0.34, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 火眼金睛光
  ctx.save();
  ctx.globalAlpha = 0.7 + Math.sin(t * 3.2) * 0.2;
  const eg = ctx.createRadialGradient(322, 352, 2, 322, 352, 40);
  eg.addColorStop(0, 'rgba(255,236,140,0.9)');
  eg.addColorStop(1, 'rgba(255,200,80,0)');
  ctx.fillStyle = eg;
  ctx.beginPath(); ctx.arc(322, 352, 40, 0, TAU); ctx.fill();
  ctx.restore();
  // 双眼金光（火眼金睛）
  for (const [ex, ey] of [[312, 348], [332, 348]]) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const eg2 = ctx.createRadialGradient(ex, ey, 1, ex, ey, 13);
    eg2.addColorStop(0, 'rgba(255,252,214,0.98)');
    eg2.addColorStop(0.45, 'rgba(255,220,110,0.8)');
    eg2.addColorStop(1, 'rgba(255,190,60,0)');
    ctx.fillStyle = eg2;
    ctx.beginPath(); ctx.arc(ex, ey, 13, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFFBE4';
    ctx.beginPath(); ctx.arc(ex, ey, 3.2, 0, TAU); ctx.fill();
    ctx.restore();
  }
  namePlate23(ctx, 292, 300, '孙悟空', 'SUN WUKONG', 13);
  bubble23(ctx, 232, 212, getLang() === 'zh'
    ? ['师父，这山叫做白虎岭，', '岭上有个尸魔，', '专会变化骗人，须要仔细！']
    : ['Master, this is White Tiger Ridge —', 'a corpse-demon lives here and', 'takes false shapes. Be careful!'], 292);

  /* ---- 唐僧（右，欢喜合掌） ---- */
  ctx.save();
  ctx.translate(700, 424);
  ctx.scale(1.9, 1.9);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate23(ctx, 700, 302, '唐僧', 'TANG MONK', 13);

  /* ---- 沙僧（右后） ---- */
  ctx.save();
  ctx.translate(830, 424);
  ctx.scale(1.8, 1.8);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' }; ps.blink = 0;
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  namePlate23(ctx, 830, 308, '沙僧', 'SHA MONK', 13);

  /* ---- 八戒（最右后，馋得咽口水） ---- */
  ctx.save();
  ctx.translate(944, 424);
  ctx.scale(1.85, 1.85);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' }; pb.noSword = true; pb.blink = 0;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate23(ctx, 944, 308, '猪八戒', 'BAJIE', 13);
  // 口水
  ctx.save();
  ctx.globalAlpha = 0.8;
  ctx.strokeStyle = '#DFF4FF'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(922, 364); ctx.quadraticCurveTo(918, 374 + Math.sin(t * 3) * 2, 919, 382 + Math.sin(t * 3) * 3);
  ctx.stroke();
  ctx.restore();
  bubble23(ctx, 912, 240, getLang() === 'zh' ? ['好香！好香！', '快拿来我吃！'] : ['Smells wonderful!', 'Give it here!'], 944);

  /* ---- 空气里的浮尘/飞絮 ---- */
  for (let i = 0; i < 16; i++) {
    const px = ((i * 157 + t * (36 + (i % 4) * 14)) % (W + 60)) - 30;
    const py = 180 + ((i * 79 + t * 18) % 220);
    ctx.fillStyle = `rgba(232,236,224,${0.14 + (i % 3) * 0.05})`;
    ctx.beginPath(); ctx.arc(px, py, 1.8 + (i % 3), 0, TAU); ctx.fill();
  }
}

/* ---------------- 结局幕：一棒打杀 · 青烟遁走 ---------------- */
function sceneStrike1(ctx, t, prog) {
  /* ---- 白虎岭（黄昏阴霾） ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#161E24');
  g.addColorStop(0.34, '#3A464E');
  g.addColorStop(0.68, '#8A9690');
  g.addColorStop(1, '#181E1A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 峰
  ctx.fillStyle = 'rgba(46,56,62,0.8)';
  ctx.beginPath();
  ctx.moveTo(-30, 420);
  ctx.lineTo(120, 240); ctx.lineTo(230, 350);
  ctx.lineTo(360, 216); ctx.lineTo(470, 358);
  ctx.lineTo(620, 232); ctx.lineTo(740, 356);
  ctx.lineTo(860, 226); ctx.lineTo(1054, 400);
  ctx.lineTo(1054, 440); ctx.lineTo(-30, 440);
  ctx.closePath(); ctx.fill();
  // 雾
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.05 + i * 0.33) % 1;
    ctx.fillStyle = `rgba(200,214,218,${0.12 - i * 0.02})`;
    ctx.beginPath();
    ctx.ellipse(160 + ph * 820, 336 + (i % 2) * 24, 150, 20, 0, 0, TAU);
    ctx.fill();
  }

  /* ---- 地面 ---- */
  ctx.fillStyle = '#1E2622';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#2E3832';
  ctx.fillRect(0, 424, W, 5);
  ctx.strokeStyle = 'rgba(110,122,102,0.65)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 20; i++) {
    const gx = 16 + i * 52 + (i % 3) * 10;
    ctx.beginPath();
    ctx.moveTo(gx, 426);
    ctx.quadraticCurveTo(gx + 3, 416, gx + (i % 2 ? 8 : -6), 408 + (i % 3) * 3);
    ctx.stroke();
  }

  /* ---- 左：青砂罐倾倒 + 撒了一地的"斋饭" = 蛆虫与癞虾蟆 ---- */
  ctx.save();
  ctx.translate(126, 424);
  // 倒罐
  ctx.save();
  ctx.translate(10, -38);
  ctx.scale(1.7, 1.7);
  ctx.rotate(-1.0);
  const jg = ctx.createLinearGradient(-30, 0, 30, 0);
  jg.addColorStop(0, '#9ED0C4'); jg.addColorStop(1, '#4E8478');
  ctx.fillStyle = jg;
  ctx.beginPath();
  ctx.moveTo(-28, -26); ctx.quadraticCurveTo(-34, -4, -22, 12);
  ctx.quadraticCurveTo(0, 20, 22, 12); ctx.quadraticCurveTo(34, -4, 28, -26);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,40,36,0.9)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#2E4A44';
  ctx.beginPath(); ctx.ellipse(0, -26, 28, 8, 0, 0, TAU); ctx.fill();
  ctx.restore();
  // 撒落的"斋饭"
  ctx.fillStyle = 'rgba(250,240,200,0.95)';
  ctx.beginPath(); ctx.ellipse(52, -4, 62, 12, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(120,100,50,0.5)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.strokeStyle = 'rgba(140,116,60,0.55)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 米粒
  for (let i = 0; i < 16; i++) {
    const px = 6 + (i * 37) % 92;
    const py = -8 - (i % 4) * 3;
    ctx.fillStyle = '#FBF3D6';
    ctx.beginPath(); ctx.ellipse(px, py, 3, 1.8, i * 0.7, 0, TAU); ctx.fill();
  }
  // 蛆虫（扭动的白色短条）
  for (let i = 0; i < 11; i++) {
    const bx = 8 + (i % 6) * 17 + (i > 5 ? 8 : 0);
    const by = -8 - (i % 3) * 6 - (i > 5 ? 2 : 0);
    const wg = Math.sin(t * 5 + i) * 3.4;
    ctx.strokeStyle = '#FFFDF0'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + 5, by - 6 + wg, bx + 12, by + wg * 0.6);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(190,180,140,0.8)'; ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + 5, by - 6 + wg, bx + 12, by + wg * 0.6);
    ctx.stroke();
  }
  // 癞虾蟆（两只，一只在罐口探头）
  const drawToad = (tx, ty, sc, hop) => {
    ctx.save();
    ctx.translate(tx, ty - Math.abs(Math.sin(t * 2.4 + hop)) * 5 * sc);
    ctx.scale(sc, sc);
    ctx.fillStyle = '#7A8A5A';
    ctx.beginPath(); ctx.ellipse(0, 0, 13, 9, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(35,45,24,0.9)'; ctx.lineWidth = 1.6; ctx.stroke();
    // 背上疙瘩
    ctx.fillStyle = 'rgba(60,74,40,0.85)';
    for (const [ax, ay] of [[-5, -3], [2, -4], [6, 0], [-2, 1]]) {
      ctx.beginPath(); ctx.arc(ax, ay, 1.7, 0, TAU); ctx.fill();
    }
    // 后腿
    ctx.strokeStyle = '#6E7E50'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-10, 3); ctx.quadraticCurveTo(-17, 2, -15, 8);
    ctx.moveTo(9, 3); ctx.quadraticCurveTo(16, 2, 14, 8);
    ctx.stroke();
    // 眼
    ctx.fillStyle = '#7A8A5A';
    ctx.beginPath(); ctx.arc(-6, -7, 3.4, 0, TAU); ctx.arc(6, -7, 3.4, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFFCE8';
    ctx.beginPath(); ctx.arc(-6, -8, 2.2, 0, TAU); ctx.arc(6, -8, 2.2, 0, TAU); ctx.fill();
    ctx.fillStyle = '#1E1A14';
    ctx.beginPath(); ctx.arc(-6, -8, 1.1, 0, TAU); ctx.arc(6, -8, 1.1, 0, TAU); ctx.fill();
    ctx.restore();
  };
  drawToad(84, -14, 1.1, 0);
  drawToad(-24, -46, 0.95, 1.4);
  ctx.restore();
  namePlate23(ctx, 112, 296, '哪有斋饭：蛆虫、癞虾蟆', 'WORMS & TOADS — NO RICE', 12);

  /* ---- 倒地的假尸（白骨 + 青衣碎片） ---- */
  ctx.save();
  ctx.translate(286, 420);
  ctx.rotate(-1.32);
  drawBoneSpirit(ctx, 0, 0, t, 2.0, 1);
  ctx.restore();
  // 青衣碎片
  ctx.fillStyle = '#7FB2A6';
  ctx.beginPath();
  ctx.moveTo(200, 416); ctx.quadraticCurveTo(260, 400, 330, 418);
  ctx.quadraticCurveTo(262, 430, 200, 416); ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(20,32,28,0.7)'; ctx.lineWidth = 1.6; ctx.stroke();
  namePlate23(ctx, 286, 350, '村姑 · 原是白骨一堆', 'ONLY BONES IN TRUTH', 12);

  /* ---- 悟空（中，掣棒指地） ---- */
  ctx.save();
  ctx.translate(430, 424);
  ctx.scale(2.05, 2.05);
  const pm = pose({ animT: t, onGround: true, attackT: 0.62, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 火眼金睛
  for (const [ex, ey] of [[448, 348], [466, 348]]) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const eg = ctx.createRadialGradient(ex, ey, 1, ex, ey, 12);
    eg.addColorStop(0, 'rgba(255,252,214,0.95)');
    eg.addColorStop(0.45, 'rgba(255,220,110,0.75)');
    eg.addColorStop(1, 'rgba(255,190,60,0)');
    ctx.fillStyle = eg;
    ctx.beginPath(); ctx.arc(ex, ey, 12, 0, TAU); ctx.fill();
    ctx.restore();
  }
  namePlate23(ctx, 430, 300, '孙悟空', 'SUN WUKONG', 13);

  /* ---- 唐僧（埋怨）+ 沙僧 + 八戒 ---- */
  ctx.save();
  ctx.translate(596, 424);
  ctx.scale(1.85, 1.85);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate23(ctx, 596, 302, '唐僧', 'TANG MONK', 13);
  bubble23(ctx, 620, 232, getLang() === 'zh'
    ? ['你这猴头！', '无故伤人性命！']
    : ['You ape! You have killed', 'an innocent soul!'], 596);
  ctx.save();
  ctx.translate(694, 424);
  ctx.scale(1.72, 1.72);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' }; ps.blink = 0;
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  namePlate23(ctx, 694, 308, '沙僧', 'SHA MONK', 13);
  ctx.save();
  ctx.translate(770, 424);
  ctx.scale(1.72, 1.72);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' }; pb.noSword = true; pb.blink = 0;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate23(ctx, 770, 308, '猪八戒', 'BAJIE', 13);

  /* ---- 右：青烟遁走（白骨精真身化作一缕青烟） ---- */
  const sx = 930;
  for (let i = 0; i < 7; i++) {
    const ph = (t * 0.42 + i * 0.143) % 1;
    ctx.strokeStyle = `rgba(160,240,190,${0.42 * (1 - ph)})`;
    ctx.lineWidth = 15 - ph * 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, 420 - ph * 190);
    ctx.quadraticCurveTo(sx + 34 - ph * 30, 360 - ph * 200, sx - 26 - ph * 20, 300 - ph * 220);
    ctx.stroke();
  }
  // 青烟里的一张妖脸（白骨精）
  ctx.save();
  ctx.translate(sx, 330 + Math.sin(t * 1.8) * 6);
  ctx.globalAlpha = 1;
  ctx.scale(1.35, 1.35);
  ctx.fillStyle = 'rgba(240,248,236,0.94)';
  ctx.beginPath(); ctx.ellipse(0, 0, 20, 24, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(40,70,54,0.95)'; ctx.lineWidth = 2.2; ctx.stroke();
  // 颧骨 / 骨缝
  ctx.strokeStyle = 'rgba(60,90,74,0.9)'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-13, 4); ctx.quadraticCurveTo(-8, 10, -2, 6);
  ctx.moveTo(13, 4); ctx.quadraticCurveTo(8, 10, 2, 6);
  ctx.stroke();
  // 裂口（阴森）
  ctx.strokeStyle = 'rgba(50,80,64,0.9)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-4, -18); ctx.lineTo(2, -10); ctx.lineTo(-2, -12); ctx.stroke();
  // 眼窝（黑 + 绿火）
  ctx.fillStyle = '#12241C';
  ctx.beginPath();
  ctx.ellipse(-7, -4, 4.6, 5.4, 0.2, 0, TAU);
  ctx.ellipse(7, -4, 4.6, 5.4, -0.2, 0, TAU);
  ctx.fill();
  ctx.fillStyle = `rgba(140,255,190,${0.6 + Math.sin(t * 4) * 0.3})`;
  ctx.beginPath();
  ctx.arc(-7, -4, 2.1, 0, TAU);
  ctx.arc(7, -4, 2.1, 0, TAU);
  ctx.fill();
  // 牙
  ctx.strokeStyle = 'rgba(20,40,30,0.9)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-8, 8); ctx.lineTo(8, 8); ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i < 4; i++) { ctx.moveTo(-6 + i * 4, 8); ctx.lineTo(-6 + i * 4, 12); }
  ctx.stroke();
  ctx.restore();
  namePlate23(ctx, 930, 200, '白骨精 · 化青烟遁走', 'THE BONE DEMON ESCAPES', 13);
  bubble23(ctx, 852, 262, getLang() === 'zh'
    ? ['我定要吃他，', '只消再变两番！']
    : ['I will eat him yet —', 'two more guises will do it!'], 916, 12);

  /* ---- 浮尘 ---- */
  for (let i = 0; i < 14; i++) {
    const px = ((i * 163 + t * (30 + (i % 4) * 12)) % (W + 60)) - 30;
    const py = 190 + ((i * 83 + t * 16) % 200);
    ctx.fillStyle = `rgba(236,240,228,${0.12 + (i % 3) * 0.05})`;
    ctx.beginPath(); ctx.arc(px, py, 1.8 + (i % 3), 0, TAU); ctx.fill();
  }
}

export const art = {
  ...BJ,
  name: 'baigujing',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...BJ.scenes,
    girl: sceneGirl,
    strike1: sceneStrike1,
  },
};
