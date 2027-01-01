// ============================================================
//  art/heroes.js —— 主角立绘分派
//  drawHeroBody(ctx, p, t) 与 drawMonkeyBody 同约定：原点在脚底、朝向已翻好
// ============================================================
import { TAU, INK, sph, oCircle, oRR } from './core.js';
import { drawMonkeyBody } from './monkey.js';

const SKIN = '#FFE0BE';
const SKIN_D = '#E8BC92';
const SKIN_S = '#B8875E';

/* ---------- 通用：奔跑摆腿 ---------- */
function legs(ctx, p, cols, len = 12) {
  const moving = p.onGround && Math.abs(p.vx || 0) > 25;
  const run = p.runPhase || 0;
  const air = !p.onGround;
  for (const sd of [-1, 1]) {
    let off;
    if (air) off = sd * 4;
    else if (moving) off = Math.sin(run + (sd > 0 ? 0 : Math.PI)) * 5.4;
    else off = sd * 3.2;
    const lift = (moving && !air) ? Math.max(0, Math.sin(run + (sd > 0 ? 0 : Math.PI) + Math.PI / 2)) * 2.4 : 0;
    oRR(ctx, off - 3.6, -len - lift, 7.2, len + lift, 2.6, sd > 0 ? cols[0] : cols[1], INK, 1.1);
    oRR(ctx, off - 4.6, -2.4, 9.2, 4.2, 1.8, cols[2], INK, 1.0);
  }
}

/* ---------- 唐僧：九环锡杖 + 毗卢帽 + 红金袈裟 ---------- */
function drawTangsengBody(ctx, p, t) {
  const moving = p.onGround && Math.abs(p.vx || 0) > 25;
  const run = p.runPhase || 0;
  const bob = moving ? Math.abs(Math.sin(run)) * 1.8 : Math.sin(p.animT * 2.2) * 0.5;
  const atk = p.attackT > 0 ? 1 - p.attackT / (p.attackDur || 0.34) : -1;
  const lean = moving ? 0.07 : 0;

  ctx.save();
  ctx.translate(0, -bob);
  ctx.rotate(lean);

  // 袈裟飘带（身后）
  const fl = Math.sin(t * 5 + (moving ? run * 2 : 0)) * (2 + (moving ? 3 : 0));
  ctx.fillStyle = '#C8362E';
  ctx.beginPath();
  ctx.moveTo(-2, -26);
  ctx.quadraticCurveTo(-13, -24 + fl, -19 - (moving ? 4 : 0), -14 + fl * 1.4);
  ctx.quadraticCurveTo(-11, -15 + fl * 0.6, -3, -18);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();

  legs(ctx, p, ['#EDE5D6', '#D8CDBA', '#6A5A44'], 11);

  // 僧袍：整件朱红金格袈裟（留一线白色僧衣下摆）+ 金色田相格
  const rg = ctx.createLinearGradient(-12, -42, 12, -6);
  rg.addColorStop(0, '#E04A34'); rg.addColorStop(1, '#9E2620');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-11, -8); ctx.quadraticCurveTo(-13, -33, -6, -41);
  ctx.lineTo(6, -41); ctx.quadraticCurveTo(13, -33, 11, -8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 白色僧衣下摆 + 领口
  ctx.fillStyle = '#FBF6EA';
  ctx.beginPath();
  ctx.moveTo(-11, -8); ctx.lineTo(11, -8); ctx.lineTo(10, -3);
  ctx.quadraticCurveTo(0, -1, -10, -3); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-5, -40); ctx.lineTo(0, -31); ctx.lineTo(5, -40);
  ctx.closePath(); ctx.fillStyle = '#FBF6EA'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
  // 田相格金线
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-11, -9); ctx.quadraticCurveTo(-13, -33, -6, -41);
  ctx.lineTo(6, -41); ctx.quadraticCurveTo(13, -33, 11, -9);
  ctx.closePath(); ctx.clip();
  ctx.strokeStyle = 'rgba(242,206,110,0.95)'; ctx.lineWidth = 1.5;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(-14, -35 + i * 7); ctx.lineTo(14, -35 + i * 7); ctx.stroke();
  }
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(-9 + i * 6, -43); ctx.lineTo(-9 + i * 6, -6); ctx.stroke();
  }
  ctx.restore();
  // 腰带（金，斜系）
  oRR(ctx, -11, -21, 22, 5.4, 2, '#F2CE6E', INK, 1.0);

  // 头
  ctx.save();
  ctx.translate(0, -50);
  sph(ctx, 0, 0, 9.4, 9.8, SKIN, SKIN_D, SKIN_S, INK, 1.4);
  // 毗卢帽（金边僧帽 + 五叶冠）
  ctx.fillStyle = '#C8362E';
  ctx.beginPath();
  ctx.moveTo(-10, -4); ctx.quadraticCurveTo(0, -10, 10, -4);
  ctx.quadraticCurveTo(9, -18, 0, -20);
  ctx.quadraticCurveTo(-9, -18, -10, -4);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#F2CE6E';
  for (const dx of [-6, 0, 6]) {
    ctx.beginPath(); ctx.arc(dx, -13, 2.4, 0, TAU); ctx.fill();
  }
  oRR(ctx, -11, -6, 22, 4.4, 2, '#F2CE6E', INK, 1.0);
  // 眼（慈悲，偶尔眨）
  const blink = p.blink > 0;
  ctx.strokeStyle = '#3A2A24'; ctx.lineWidth = 1.5;
  if (blink) {
    ctx.beginPath(); ctx.moveTo(-6.4, 1); ctx.lineTo(-2.4, 1); ctx.moveTo(2.4, 1); ctx.lineTo(6.4, 1); ctx.stroke();
  } else {
    ctx.fillStyle = '#2E2220';
    ctx.beginPath(); ctx.arc(-4.4, 1.2, 1.7, 0, TAU); ctx.arc(4.4, 1.2, 1.7, 0, TAU); ctx.fill();
  }
  // 眉 + 嘴
  ctx.strokeStyle = '#4A3A32'; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.moveTo(-6.8, -2.4); ctx.quadraticCurveTo(-4.4, -3.8, -2, -2.6);
  ctx.moveTo(6.8, -2.4); ctx.quadraticCurveTo(4.4, -3.8, 2, -2.6); ctx.stroke();
  ctx.strokeStyle = '#A05A46'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(0, 4.4, 2.6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();

  // 九环锡杖（右手持，挥击时横扫）—— 剧情同框时可用 p.noSword 隐藏
  if (p.noSword) { ctx.restore(); return; }
  const back = -2.0, end = 0.9;
  let ang = atk < 0 ? -0.62 : (atk < 0.18 ? -0.62 + (atk / 0.18) * (back + 0.62) : back + (end - back) * Math.min(1, (atk - 0.18) / 0.5));
  // 挥击时手臂前伸
  const hx = 9 + (atk >= 0 ? Math.sin(Math.min(1, atk) * Math.PI) * 4 : 0);
  const hy = -22;
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(ang);
  // 杖杆
  ctx.strokeStyle = INK; ctx.lineWidth = 4.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 34); ctx.lineTo(0, -32); ctx.stroke();
  ctx.strokeStyle = '#B8872A'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(0, 32); ctx.lineTo(0, -31); ctx.stroke();
  // 杖首：金冠 + 大锡环（三环晃动，一眼能看出是锡杖）
  ctx.fillStyle = '#F2CE6E';
  ctx.beginPath();
  ctx.moveTo(-5, -30); ctx.quadraticCurveTo(0, -40, 5, -30); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  for (const [dx, ph] of [[-7.4, 0], [0, 0.7], [7.4, 1.4]]) {
    const sw2 = Math.sin(t * 9 + ph) * 0.4;
    ctx.save();
    ctx.translate(dx, -36);
    ctx.rotate(sw2);
    ctx.strokeStyle = INK; ctx.lineWidth = 3.6;
    ctx.beginPath(); ctx.ellipse(0, 6, 4.2, 6.4, 0, 0, TAU); ctx.stroke();
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.ellipse(0, 6, 4.2, 6.4, 0, 0, TAU); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,252,220,0.85)'; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.ellipse(-0.6, 4.4, 3.2, 5, 0.2, 0, TAU); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // 手
  oCircle(ctx, hx, hy, 4.2, SKIN, INK, 1.1);

  // 挥击金光弧（杖扫过）
  if (atk >= 0.18 && atk < 0.85) {
    const k = (atk - 0.18) / 0.67;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = (1 - k) * 0.85;
    ctx.strokeStyle = '#FFF3C0';
    ctx.lineWidth = 5 - k * 2;
    ctx.beginPath();
    ctx.arc(14, -22, 34, -1.5 + k * 2.2, -0.5 + k * 2.4);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

/* ---------- 猪八戒：九齿钉耙 + 大肚 + 猪脸 ---------- */
function drawBajieBody(ctx, p, t) {
  const moving = p.onGround && Math.abs(p.vx || 0) > 25;
  const run = p.runPhase || 0;
  const bob = moving ? Math.abs(Math.sin(run)) * 2.2 : Math.sin(p.animT * 2) * 0.6;
  const atk = p.attackT > 0 ? 1 - p.attackT / (p.attackDur || 0.42) : -1;
  const lean = moving ? 0.09 : 0;

  ctx.save();
  ctx.translate(0, -bob);
  ctx.rotate(lean);
  legs(ctx, p, ['#4A4A5E', '#33333F', '#1E1E24'], 11);

  // 僧衣大肚（玄色袍 + 敞开的肚子）
  const bg = ctx.createLinearGradient(-14, -40, 14, -8);
  bg.addColorStop(0, '#5A5A6E'); bg.addColorStop(1, '#33333F');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-13, -8);
  ctx.quadraticCurveTo(-18, -28, -9, -40);
  ctx.lineTo(9, -40);
  ctx.quadraticCurveTo(19, -28, 13, -8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 肚皮（粉白）
  ctx.fillStyle = '#FFD8C8';
  ctx.beginPath(); ctx.ellipse(4, -20, 9, 10.5, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(160,110,90,0.7)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.strokeStyle = 'rgba(170,120,100,0.55)';
  ctx.beginPath(); ctx.arc(4, -22, 2.4, 0, TAU); ctx.stroke();
  // 腰带
  oRR(ctx, -13, -12, 27, 5, 2, '#3A2A22', INK, 1.0);

  // 头（猪）
  ctx.save();
  ctx.translate(1, -48);
  // 大耳（扇）
  for (const sd of [-1, 1]) {
    const fl = Math.sin(t * 5 + sd) * 0.12;
    ctx.save();
    ctx.translate(sd * 9, -6);
    ctx.rotate(sd * (0.5 + fl));
    ctx.fillStyle = '#F6C6A8';
    ctx.beginPath(); ctx.ellipse(sd * 6, 2, 6.4, 9.4, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = '#E8A88C';
    ctx.beginPath(); ctx.ellipse(sd * 6.6, 2, 3.2, 5.6, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  sph(ctx, 0, 0, 11.4, 10.6, '#FFD4B8', '#F2B696', '#C88E70', INK, 1.4);
  // 僧帽（黑巾 + 小尖）
  ctx.fillStyle = '#2A2A36';
  ctx.beginPath();
  ctx.moveTo(-11, -5); ctx.quadraticCurveTo(0, -20, 11, -5);
  ctx.lineTo(9, -2); ctx.lineTo(-9, -2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A8A9A'; ctx.lineWidth = 1; ctx.stroke();
  // 猪鼻
  ctx.fillStyle = '#FFB8A0';
  ctx.beginPath(); ctx.ellipse(0, 4.6, 5.6, 4.2, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#B87A62'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.fillStyle = '#8A5240';
  ctx.beginPath(); ctx.arc(-2, 4.6, 1.2, 0, TAU); ctx.arc(2, 4.6, 1.2, 0, TAU); ctx.fill();
  // 小眼
  ctx.fillStyle = '#241A16';
  const blink = p.blink > 0;
  if (blink) { ctx.strokeStyle = '#241A16'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-6.4, -1.6); ctx.lineTo(-2.8, -1.6); ctx.moveTo(2.8, -1.6); ctx.lineTo(6.4, -1.6); ctx.stroke(); }
  else { ctx.beginPath(); ctx.arc(-4.6, -1.6, 1.7, 0, TAU); ctx.arc(4.6, -1.6, 1.7, 0, TAU); ctx.fill(); }
  // 獠牙
  ctx.fillStyle = '#FFFDF2';
  ctx.beginPath(); ctx.moveTo(4.6, 7.6); ctx.lineTo(6.4, 11.4); ctx.lineTo(2.8, 8.2); ctx.closePath(); ctx.fill();
  ctx.restore();

  // 九齿钉耙（长柄 + 横耙）——剧情里可用 p.noSword 隐藏
  if (p.noSword) { ctx.restore(); return; }
  const back = -2.25, end = 1.0;
  let ang = atk < 0 ? -0.5 : (atk < 0.22 ? -0.5 + (atk / 0.22) * (back + 0.5) : back + (end - back) * Math.min(1, (atk - 0.22) / 0.5));
  const hx = 11, hy = -24;
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(ang);
  ctx.strokeStyle = INK; ctx.lineWidth = 4.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 34); ctx.lineTo(0, -34); ctx.stroke();
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(0, 32); ctx.lineTo(0, -33); ctx.stroke();
  // 耙头（横梁 + 九齿）
  oRR(ctx, -15, -42, 30, 7, 2.4, '#C8CEDC', INK, 1.2);
  ctx.fillStyle = '#E4ECF6';
  for (let i = -4; i <= 4; i++) {
    const tx = i * 3.5;
    ctx.beginPath();
    ctx.moveTo(tx - 1.3, -42); ctx.lineTo(tx - 1.1, -52); ctx.lineTo(tx, -55); ctx.lineTo(tx + 1.1, -52); ctx.lineTo(tx + 1.3, -42);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 0.7; ctx.stroke();
  }
  ctx.restore();
  oCircle(ctx, hx, hy, 4.4, '#FFD4B8', INK, 1.1);

  // 挥击气浪（土黄弧形）
  if (atk >= 0.22 && atk < 0.9) {
    const k = (atk - 0.22) / 0.68;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = (1 - k) * 0.8;
    ctx.strokeStyle = '#FFD9A0';
    ctx.lineWidth = 7 - k * 3;
    ctx.beginPath();
    ctx.arc(16, -24, 44, -1.35 + k * 2.1, -0.35 + k * 2.4);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

/* ---------- 沙僧：降妖宝杖（月牙铲）+ 蓝袍 + 骷髅念珠 ---------- */
function drawShaBody(ctx, p, t) {
  const moving = p.onGround && Math.abs(p.vx || 0) > 25;
  const run = p.runPhase || 0;
  const bob = moving ? Math.abs(Math.sin(run)) * 2.0 : Math.sin(p.animT * 2.1) * 0.5;
  const atk = p.attackT > 0 ? 1 - p.attackT / (p.attackDur || 0.31) : -1;
  const lean = moving ? 0.08 : 0;

  ctx.save();
  ctx.translate(0, -bob);
  ctx.rotate(lean);
  // 袍摆飘起
  const fl = Math.sin(t * 5 + (moving ? run * 2 : 0)) * (2 + (moving ? 3 : 0));
  ctx.fillStyle = '#2E4468';
  ctx.beginPath();
  ctx.moveTo(-4, -18);
  ctx.quadraticCurveTo(-16, -16 + fl, -22 - (moving ? 3 : 0), -6 + fl * 1.3);
  ctx.quadraticCurveTo(-13, -8 + fl * 0.5, -4, -10);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();

  legs(ctx, p, ['#3A4A6A', '#2A3A58', '#1E2636'], 12);

  // 长袍（青蓝 + 腰带 + 卷云纹）
  const rg = ctx.createLinearGradient(-11, -42, 11, -8);
  rg.addColorStop(0, '#4A6490'); rg.addColorStop(1, '#2A3A58');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-11, -9); ctx.quadraticCurveTo(-13, -34, -6, -42);
  ctx.lineTo(6, -42); ctx.quadraticCurveTo(13, -34, 11, -9);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.strokeStyle = 'rgba(232,196,90,0.8)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-9, -16); ctx.quadraticCurveTo(0, -12, 9, -16); ctx.stroke();
  oRR(ctx, -11, -21, 22, 5, 2, '#C8A050', INK, 1.0);
  // 骷髅念珠（斜挂）
  for (let i = 0; i < 5; i++) {
    const bx = -6 + i * 3.4, by = -39 + i * 4.4;
    oCircle(ctx, bx, by, 2.1, '#F2EDE0', INK, 0.8);
  }

  // 头（浓眉络腮胡）
  ctx.save();
  ctx.translate(0, -52);
  sph(ctx, 0, 0, 9.2, 9.6, '#FFD8B8', '#EFC09C', '#C08E68', INK, 1.4);
  // 裹头巾（深蓝）
  ctx.fillStyle = '#28385A';
  ctx.beginPath();
  ctx.moveTo(-10, -4); ctx.quadraticCurveTo(0, -19, 10, -4);
  ctx.lineTo(8.4, -2); ctx.lineTo(-8.4, -2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A98B8'; ctx.lineWidth = 1; ctx.stroke();
  // 络腮胡
  ctx.fillStyle = '#4A3A34';
  ctx.beginPath();
  ctx.moveTo(-9, 0); ctx.quadraticCurveTo(-10, 8, 0, 12);
  ctx.quadraticCurveTo(10, 8, 9, 0);
  ctx.quadraticCurveTo(6, 5, 0, 4.4);
  ctx.quadraticCurveTo(-6, 5, -9, 0);
  ctx.closePath(); ctx.fill();
  // 眉（浓）+ 眼
  ctx.strokeStyle = '#33261F'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-7, -3.4); ctx.lineTo(-2.4, -2.2);
  ctx.moveTo(7, -3.4); ctx.lineTo(2.4, -2.2); ctx.stroke();
  if (p.blink > 0) {
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-6.4, 0.6); ctx.lineTo(-2.6, 0.6); ctx.moveTo(2.6, 0.6); ctx.lineTo(6.4, 0.6); ctx.stroke();
  } else {
    ctx.fillStyle = '#241A16';
    ctx.beginPath(); ctx.arc(-4.6, 0.6, 1.7, 0, TAU); ctx.arc(4.6, 0.6, 1.7, 0, TAU); ctx.fill();
  }
  ctx.restore();

  // 降妖宝杖（月牙铲）
  const back = -2.1, end = 0.95;
  let ang = atk < 0 ? -0.6 : (atk < 0.2 ? -0.6 + (atk / 0.2) * (back + 0.6) : back + (end - back) * Math.min(1, (atk - 0.2) / 0.5));
  const hx = 10, hy = -23;
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(ang);
  ctx.strokeStyle = INK; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 32); ctx.lineTo(0, -32); ctx.stroke();
  ctx.strokeStyle = '#7A8898'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(0, 30); ctx.lineTo(0, -31); ctx.stroke();
  // 月牙铲头
  ctx.fillStyle = '#DCE6F2';
  ctx.beginPath();
  ctx.arc(0, -36, 10, Math.PI * 0.16, Math.PI * 0.84);
  ctx.arc(0, -45, 11, Math.PI * 0.80, Math.PI * 0.20, true);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  oCircle(ctx, 0, -32, 3.4, '#C8A050', INK, 1.0);
  ctx.restore();
  oCircle(ctx, hx, hy, 4.2, '#FFD8B8', INK, 1.1);

  // 挥击水蓝弧
  if (atk >= 0.2 && atk < 0.88) {
    const k = (atk - 0.2) / 0.68;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = (1 - k) * 0.85;
    ctx.strokeStyle = '#9BE7FF';
    ctx.lineWidth = 5.5 - k * 2.4;
    ctx.beginPath(); ctx.arc(14, -23, 38, -1.4 + k * 2.2, -0.4 + k * 2.4); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

/* ---------- 白龙马：四足天马（白马 + 龙角 + 云气） ---------- */
function drawDragonBody(ctx, p, t) {
  const moving = p.onGround && Math.abs(p.vx || 0) > 25;
  const run = p.runPhase || 0;
  const air = !p.onGround;
  const atk = p.attackT > 0 ? 1 - p.attackT / (p.attackDur || 0.24) : -1;
  const bob = moving ? Math.abs(Math.sin(run)) * 2.2 : Math.sin(p.animT * 2) * 0.5;

  ctx.save();
  ctx.translate(0, -bob);

  // 云气（蹄下）
  if (!p.onGround) {
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    for (const [dx, r] of [[-10, 5], [0, 6.6], [11, 5]]) {
      ctx.beginPath(); ctx.arc(dx, 2, r, 0, TAU); ctx.fill();
    }
  }

  // 四蹄
  for (const [i, sd] of [[0, -1], [1, -1], [2, 1], [3, 1]]) {
    const phase = run + (i % 2 ? Math.PI : 0) + (sd < 0 ? 0 : 0.6);
    const off = air ? (sd < 0 ? -6 : 6) : (moving ? Math.sin(phase) * 5.4 : sd * 4);
    const lift = air ? 4 : (moving ? Math.max(0, Math.cos(phase)) * 2.2 : 0);
    oRR(ctx, off - 2.2, -10 - lift, 4.4, 11 + lift, 1.6, '#E4ECF6', INK, 1.0);
    oRR(ctx, off - 2.6, -1.6 - lift, 5.2, 3.4, 1.4, '#3A4A60', INK, 0.9);
  }

  // 身躯（白，淡蓝阴影）
  const bg = ctx.createLinearGradient(0, -30, 0, -8);
  bg.addColorStop(0, '#FFFFFF'); bg.addColorStop(1, '#CFE2F4');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.ellipse(0, -18, 15, 9.6, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();

  // 尾巴（龙须状，飘）
  const tw = Math.sin(t * 6) * 4;
  ctx.strokeStyle = INK; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-13, -20); ctx.quadraticCurveTo(-23, -22 + tw, -28, -12 + tw); ctx.stroke();
  ctx.strokeStyle = '#F2F8FF'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-13, -20); ctx.quadraticCurveTo(-23, -22 + tw, -28, -12 + tw); ctx.stroke();

  // 颈 + 头（朝前）
  const nod = Math.sin(p.animT * 3) * 0.05 + (atk >= 0 ? -0.25 * Math.sin(Math.min(1, atk) * Math.PI) : 0);
  ctx.save();
  ctx.translate(10, -24);
  ctx.rotate(nod);
  // 颈
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-4, 6); ctx.quadraticCurveTo(-2, -6, 3, -10);
  ctx.lineTo(9, -6); ctx.quadraticCurveTo(5, 0, 5, 8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  // 头
  ctx.save();
  ctx.translate(8, -12);
  ctx.beginPath();
  ctx.moveTo(-6, 2); ctx.quadraticCurveTo(-5, -6, 2, -7);
  ctx.quadraticCurveTo(10, -7, 13, -1);
  ctx.quadraticCurveTo(12, 4, 6, 5);
  ctx.quadraticCurveTo(0, 6, -6, 2);
  ctx.closePath();
  ctx.fillStyle = '#FFFFFF'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  // 眼（蓝）
  ctx.fillStyle = '#2E6AC8';
  ctx.beginPath(); ctx.arc(6, -1.6, 1.8, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(6.6, -2.2, 0.7, 0, TAU); ctx.fill();
  // 鼻孔 + 嘴
  ctx.fillStyle = '#8A98AC';
  ctx.beginPath(); ctx.arc(11.4, 0.4, 0.9, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#8A98AC'; ctx.lineWidth = 0.8;
  ctx.beginPath(); ctx.moveTo(8, 3); ctx.lineTo(12, 2.4); ctx.stroke();
  // 龙角（两支大角，蓝白带暗边 —— 30px 下也要读得出）
  const horn = (bx, by, len, lean, wd) => {
    ctx.beginPath();
    ctx.moveTo(bx - wd, by);
    ctx.quadraticCurveTo(bx - wd * 0.6 + lean * 0.5, by - len * 0.6, bx + lean, by - len);
    ctx.quadraticCurveTo(bx + wd * 0.9 + lean * 0.4, by - len * 0.5, bx + wd, by);
    ctx.closePath();
    ctx.fillStyle = '#CFE9FF'; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
    // 角纹
    ctx.strokeStyle = 'rgba(90,150,214,0.85)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(bx - wd * 0.4, by - len * 0.35); ctx.lineTo(bx + wd * 0.7, by - len * 0.5); ctx.stroke();
  };
  horn(-4, -5, 13, -4, 2.6);
  horn(3, -6, 14, 2, 2.6);

  // 鬃毛（蓝白相间的一大绺，飘在颈后）
  const mw = Math.sin(t * 7) * 1.6;
  ctx.beginPath();
  ctx.moveTo(-1, -8);
  ctx.quadraticCurveTo(-12, -12 + mw, -20, -4 + mw * 1.4);
  ctx.quadraticCurveTo(-13, 0 + mw, -6, 3);
  ctx.quadraticCurveTo(-2, -1, -1, -8);
  ctx.closePath();
  ctx.fillStyle = '#9CC8F0'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.strokeStyle = 'rgba(240,250,255,0.9)'; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(-4, -6); ctx.quadraticCurveTo(-11, -9 + mw, -17, -3 + mw * 1.3); ctx.stroke();
  ctx.restore();  // 头
  ctx.restore();  // 颈

  // 挥击（前蹄踏 + 月牙风刃）
  if (atk >= 0.1 && atk < 0.9) {
    const k = (atk - 0.1) / 0.8;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = (1 - k) * 0.9;
    ctx.strokeStyle = '#CFE9FF';
    ctx.lineWidth = 5 - k * 2.4;
    ctx.beginPath(); ctx.arc(16, -20, 30, -1.2 + k * 1.8, -0.2 + k * 2.2); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

/* ---------- 观音菩萨：白衣白纱 + 净瓶杨柳 + 莲台 ---------- */
function drawGuanyinBody(ctx, p, t) {
  const moving = p.onGround && Math.abs(p.vx || 0) > 25;
  const run = p.runPhase || 0;
  const bob = Math.sin(p.animT * 2) * 0.7;
  const atk = p.attackT > 0 ? 1 - p.attackT / (p.attackDur || 0.30) : -1;

  // 莲台（脚下两瓣）
  ctx.save();
  ctx.translate(0, 0);
  ctx.fillStyle = '#F6C0CE';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.quadraticCurveTo(sd * 10, -8, sd * 15, -1);
    ctx.quadraticCurveTo(sd * 8, 3, 0, -2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(150,80,110,0.5)'; ctx.lineWidth = 1; ctx.stroke();
  }
  ctx.restore();

  ctx.save();
  ctx.translate(0, -bob - 3);

  // 裙裾飘动
  const fl = Math.sin(t * 4 + (moving ? run * 2 : 0)) * (2 + (moving ? 2.5 : 0));
  ctx.beginPath();
  ctx.moveTo(-4, -14);
  ctx.quadraticCurveTo(-14, -12 + fl, -18 - (moving ? 3 : 0), -3 + fl * 1.3);
  ctx.quadraticCurveTo(-10, -6 + fl * 0.5, -3, -8);
  ctx.closePath();
  ctx.fillStyle = '#EAF2FA'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();

  // 白衣
  const rg = ctx.createLinearGradient(-11, -40, 11, -10);
  rg.addColorStop(0, '#FFFFFF'); rg.addColorStop(0.6, '#EEF5FC'); rg.addColorStop(1, '#C8D9EC');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-10, -10); ctx.quadraticCurveTo(-11, -34, -6, -40);
  ctx.lineTo(6, -40); ctx.quadraticCurveTo(11, -34, 10, -10);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  // 淡蓝披巾
  ctx.strokeStyle = '#9CC8E8'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-7, -38); ctx.quadraticCurveTo(0, -30, 7, -38); ctx.stroke();
  ctx.strokeStyle = '#DCEFFA'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-7, -38); ctx.quadraticCurveTo(0, -30, 7, -38); ctx.stroke();
  // 腰带（淡金）
  oRR(ctx, -10, -22, 20, 4.4, 2, '#F2E2B0', INK, 1.0);

  // 头（白纱盖头 + 发髻 + 慈目 + 朱点）
  ctx.save();
  ctx.translate(0, -50);
  sph(ctx, 0, 0, 9.2, 9.6, '#FFEEE2', '#F8D9C8', '#DFB8A2', INK, 1.4);
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-10, -1); ctx.quadraticCurveTo(-9.6, -12, 0, -13);
  ctx.quadraticCurveTo(9.6, -12, 10, -1);
  ctx.quadraticCurveTo(4.4, -7.4, 0, -5.2);
  ctx.quadraticCurveTo(-4.4, -7.4, -10, -1);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(160,180,210,0.75)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = '#2A2A3A';
  ctx.beginPath(); ctx.arc(0, -14, 3.8, 0, TAU); ctx.fill();
  // 眼（半闭慈目）
  ctx.strokeStyle = '#3A2A30'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(-4.2, 0.6, 2.6, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(4.2, 0.6, 2.6, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
  // 眉 + 嘴 + 朱点
  ctx.strokeStyle = '#2A2A44'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-6.4, -2.6); ctx.quadraticCurveTo(-4, -4, -1.8, -2.8);
  ctx.moveTo(6.4, -2.6); ctx.quadraticCurveTo(4, -4, 1.8, -2.8); ctx.stroke();
  ctx.strokeStyle = '#B3604A'; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.arc(0, 4.4, 2.6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.arc(0, -1.6, 1.3, 0, TAU); ctx.fill();
  ctx.restore();

  // 净瓶 + 杨柳枝（右手，挥洒甘露）
  const hx = 9, hy = -24;
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(atk >= 0 ? Math.sin(Math.min(1, atk) * Math.PI) * 0.7 : 0);
  ctx.fillStyle = '#BFDCF2';
  ctx.beginPath();
  ctx.moveTo(-4.4, 5); ctx.quadraticCurveTo(-6.6, -4, -2.2, -9);
  ctx.lineTo(2.2, -9); ctx.quadraticCurveTo(6.6, -4, 4.4, 5);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.ellipse(-1.6, -1, 1.5, 2.8, 0.3, 0, TAU); ctx.fill();
  // 杨柳枝
  ctx.strokeStyle = '#6FBF7A'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -9); ctx.quadraticCurveTo(6, -20, 1, -26); ctx.stroke();
  for (const [dy, sd] of [[-14, 1], [-20, -1], [-25, 1]]) {
    ctx.beginPath(); ctx.moveTo(2, dy); ctx.quadraticCurveTo(2 + sd * 6, dy - 1.4, 2 + sd * 7, dy - 6); ctx.stroke();
  }
  ctx.restore();
  oCircle(ctx, hx, hy, 3.8, '#FFEEE2', INK, 1.0);

  // 甘露飞洒（挥击时水珠弧）
  if (atk >= 0.15 && atk < 0.9) {
    const k = (atk - 0.15) / 0.75;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = (1 - k) * 0.9;
    ctx.strokeStyle = '#BFEFFF';
    ctx.lineWidth = 4.4 - k * 2;
    ctx.beginPath(); ctx.arc(12, -24, 40, -1.3 + k * 1.9, -0.3 + k * 2.3); ctx.stroke();
    for (let i = 0; i < 2; i++) {
      ctx.fillStyle = '#E4FAFF';
      ctx.beginPath();
      ctx.arc(14 + i * 12 + k * 16, -30 + i * 14 - k * 12, 2.4 - k, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
}

/* ---------- 唐太宗：平天冠（冕旒）+ 明黄龙袍 + 玉带 + 天子剑 ---------- */
function drawTaizongBody(ctx, p, t) {
  const moving = p.onGround && Math.abs(p.vx || 0) > 25;
  const run = p.runPhase || 0;
  const bob = moving ? Math.abs(Math.sin(run)) * 1.8 : Math.sin(p.animT * 2.1) * 0.5;
  const atk = p.attackT > 0 ? 1 - p.attackT / (p.attackDur || 0.31) : -1;
  const lean = moving ? 0.07 : 0;

  ctx.save();
  ctx.translate(0, -bob);
  ctx.rotate(lean);

  // 后垂的龙袍下摆
  const fl = Math.sin(t * 5 + (moving ? run * 2 : 0)) * (2 + (moving ? 3 : 0));
  ctx.fillStyle = '#D8A32C';
  ctx.beginPath();
  ctx.moveTo(-3, -22);
  ctx.quadraticCurveTo(-16, -20 + fl, -22 - (moving ? 3 : 0), -4 + fl * 1.2);
  ctx.quadraticCurveTo(-12, -9 + fl * 0.5, -3, -12);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();

  legs(ctx, p, ['#3A2E42', '#2A2230', '#1A1620'], 11);

  // 明黄龙袍（robe === 'official' 时改成魏征的绛紫官袍，用于剧情同框）
  const official = p.robe === 'official';
  const rg = ctx.createLinearGradient(-11, -42, 11, -4);
  if (official) {
    rg.addColorStop(0, '#6E3050'); rg.addColorStop(0.55, '#4E2038'); rg.addColorStop(1, '#331526');
  } else {
    rg.addColorStop(0, '#F6D45A'); rg.addColorStop(0.55, '#E0A828'); rg.addColorStop(1, '#B47C18');
  }
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-11, -6); ctx.quadraticCurveTo(-13, -34, -6, -42);
  ctx.lineTo(6, -42); ctx.quadraticCurveTo(13, -34, 11, -6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 龙袍团龙纹（皇帝才有）
  if (!official) {
    ctx.strokeStyle = 'rgba(150,90,20,0.75)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(0, -30, 6.4, 0, TAU); ctx.stroke();
    ctx.fillStyle = 'rgba(150,90,20,0.7)';
    ctx.beginPath();
    ctx.moveTo(-3.4, -30); ctx.quadraticCurveTo(0, -35, 3.4, -30);
    ctx.quadraticCurveTo(0, -27, -3.4, -30);
    ctx.fill();
  }
  // 下摆云纹
  ctx.strokeStyle = 'rgba(150,90,20,0.55)'; ctx.lineWidth = 1.1;
  for (const dx of [-6, 0, 6]) {
    ctx.beginPath(); ctx.arc(dx, -11, 3, Math.PI, 0); ctx.stroke();
  }
  // 玉带
  oRR(ctx, -11.5, -22, 23, 5.4, 2, '#2E6A8A', INK, 1.0);
  ctx.fillStyle = '#EAF6FF';
  for (const dx of [-7, 0, 7]) { ctx.beginPath(); ctx.arc(dx, -19.4, 1.5, 0, TAU); ctx.fill(); }
  // 蔽膝（红金）
  oRR(ctx, -4.6, -16, 9.2, 12, 2, '#C8362E', INK, 1.0);

  // 头（平天冠 + 冕旒 + 短须）
  ctx.save();
  ctx.translate(0, -52);
  sph(ctx, 0, 0, 9.2, 9.6, '#FFE4C6', '#F2C8A4', '#C8946C', INK, 1.4);
  if (official) {
    // 乌纱帽（双翅）
    ctx.fillStyle = '#1A1E24';
    ctx.beginPath();
    ctx.moveTo(-11, -3); ctx.quadraticCurveTo(0, -18, 11, -3);
    ctx.lineTo(9, 1); ctx.lineTo(-9, 1); ctx.closePath(); ctx.fill();
    ctx.fillRect(-22, -6, 12, 3.6);
    ctx.fillRect(10, -6, 12, 3.6);
    ctx.strokeStyle = '#C8A050'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(-9, -2); ctx.lineTo(9, -2); ctx.stroke();
  } else {
    // 平天冠（黑冠板 + 前后旒珠）
    ctx.fillStyle = '#1E1A22';
    ctx.beginPath();
    ctx.moveTo(-13, -9); ctx.lineTo(13, -9); ctx.lineTo(11, -4); ctx.lineTo(-11, -4);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = '#1E1A22';
    ctx.beginPath();
    ctx.moveTo(-14, -9); ctx.lineTo(14, -9); ctx.lineTo(12, -14); ctx.lineTo(-12, -14);
    ctx.closePath(); ctx.fill();
    // 旒珠
    for (const sd of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const bx = sd * (12 - i * 2.6);
        ctx.strokeStyle = 'rgba(242,206,110,0.95)'; ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.moveTo(bx, -13); ctx.lineTo(bx, -6); ctx.stroke();
        ctx.fillStyle = '#FFFDF2';
        ctx.beginPath(); ctx.arc(bx, -7.4, 1.1, 0, TAU); ctx.fill();
      }
    }
    // 冠上红缨
    ctx.fillStyle = '#C8362E';
    ctx.beginPath(); ctx.arc(0, -16, 2.6, 0, TAU); ctx.fill();
  }
  // 眼（威严）+ 眉 + 短须
  if (p.blink > 0) {
    ctx.strokeStyle = '#2E2220'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-6.4, 0.6); ctx.lineTo(-2.6, 0.6); ctx.moveTo(2.6, 0.6); ctx.lineTo(6.4, 0.6); ctx.stroke();
  } else {
    ctx.fillStyle = '#2E2220';
    ctx.beginPath(); ctx.arc(-4.6, 0.6, 1.8, 0, TAU); ctx.arc(4.6, 0.6, 1.8, 0, TAU); ctx.fill();
  }
  ctx.strokeStyle = '#2E2220'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(-7.4, -2.6); ctx.lineTo(-2.6, -1.4);
  ctx.moveTo(7.4, -2.6); ctx.lineTo(2.6, -1.4); ctx.stroke();
  // 八字须 + 短髯
  ctx.strokeStyle = '#33262A'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-5, 5.2); ctx.quadraticCurveTo(-8, 6.6, -8.6, 9.4);
  ctx.moveTo(5, 5.2); ctx.quadraticCurveTo(8, 6.6, 8.6, 9.4); ctx.stroke();
  ctx.fillStyle = '#33262A';
  ctx.beginPath();
  ctx.moveTo(-3.4, 8.6); ctx.quadraticCurveTo(0, 14.6, 3.4, 8.6); ctx.quadraticCurveTo(0, 12.4, -3.4, 8.6);
  ctx.fill();
  ctx.restore();

  // 天子剑（长剑，挥击横扫）——剧情同框时可用 p.noSword 隐藏
  if (p.noSword) { ctx.restore(); return; }
  const back = -2.05, end = 0.95;
  let ang = atk < 0 ? -0.66 : (atk < 0.18 ? -0.66 + (atk / 0.18) * (back + 0.66) : back + (end - back) * Math.min(1, (atk - 0.18) / 0.5));
  const hx = 10, hy = -24;
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(ang);
  // 剑身
  const bg = ctx.createLinearGradient(-3, 0, 3, 0);
  bg.addColorStop(0, '#F2F8FF'); bg.addColorStop(0.5, '#C8D8E8'); bg.addColorStop(1, '#8CA2B8');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-3, -6); ctx.lineTo(-3, -40); ctx.lineTo(0, -46); ctx.lineTo(3, -40); ctx.lineTo(3, -6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  // 剑脊血槽
  ctx.strokeStyle = 'rgba(120,140,160,0.8)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(0, -40); ctx.stroke();
  // 剑格（金）+ 剑柄 + 剑首
  oRR(ctx, -8, -8, 16, 4.4, 2, '#F2CE6E', INK, 1.0);
  ctx.strokeStyle = INK; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(0, 9); ctx.stroke();
  ctx.strokeStyle = '#8A2E28'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(0, 8); ctx.stroke();
  oCircle(ctx, 0, 11, 2.8, '#F2CE6E', INK, 1.0);
  ctx.restore();
  oCircle(ctx, hx, hy, 4.2, '#FFE4C6', INK, 1.1);

  // 挥击剑气（金色弧形剑气，比兵器更长）
  if (atk >= 0.18 && atk < 0.9) {
    const k = (atk - 0.18) / 0.72;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = (1 - k) * 0.9;
    ctx.strokeStyle = '#FFE08A';
    ctx.lineWidth = 6.5 - k * 3;
    ctx.beginPath(); ctx.arc(14, -24, 42, -1.4 + k * 2.1, -0.35 + k * 2.4); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(14, -24, 42, -1.4 + k * 2.1, -0.35 + k * 2.4); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

export function drawHeroBody(ctx, p, t) {
  const body = (p.hero && p.hero.body) || 'wukong';
  switch (body) {
    case 'tangseng': return drawTangsengBody(ctx, p, t);
    case 'bajie': return drawBajieBody(ctx, p, t);
    case 'sha': return drawShaBody(ctx, p, t);
    case 'dragon': return drawDragonBody(ctx, p, t);
    case 'guanyin': return drawGuanyinBody(ctx, p, t);
    case 'taizong': return drawTaizongBody(ctx, p, t);
    default: return drawMonkeyBody(ctx, p, t);
  }
}
