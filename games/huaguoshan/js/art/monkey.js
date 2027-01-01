// ============================================================
//  art/monkey.js —— 孙悟空的画法（形态 / 挥棒 / 筋斗云 / 残影）
// ============================================================
import { CFG } from '../config.js';
import { sph, TAU, INK, FUR, FUR_D, FUR_L, SKIN, SKIN_D, GOLD, GOLD_D, RED, STAFF_LEN, easeOutQuad, rr, sparkle, oEllipse, oCircle, oRR } from './core.js';
import { clamp, lerp } from '../engine.js';

function drawStaff(ctx, len) {
  const half = len / 2;
  ctx.fillStyle = INK;
  rr(ctx, -half - 1.4, -4.2, len + 2.8, 8.4, 4.2);
  ctx.fill();
  const g = ctx.createLinearGradient(0, -3.2, 0, 3.2);
  g.addColorStop(0, '#FFF6CC');
  g.addColorStop(0.45, '#F2C544');
  g.addColorStop(1, '#B9840F');
  ctx.fillStyle = g;
  rr(ctx, -half, -3.2, len, 6.4, 3.2);
  ctx.fill();
  ctx.fillStyle = '#CE2E2E';
  rr(ctx, -half, -3.6, 8, 7.2, 3.2);
  ctx.fill();
  rr(ctx, half - 8, -3.6, 8, 7.2, 3.2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.fillRect(-half + 11, -1.9, len - 22, 1.4);
}

/* ---------- 肢体：折线（两段式，带关节） ---------- */
function strokeChain(ctx, pts, lw, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.stroke();
}

/* ---------- 小手：掌 + 三指的小爪（不再是圆球） ---------- */
function drawHand(ctx, x, y, ang, r = 2.3) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  // 三个小指头（先画，掌心压住根部）
  ctx.fillStyle = '#FFE9CE';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 0.8;
  for (const dy of [-1.15, 0.05, 1.1]) {
    ctx.beginPath();
    ctx.ellipse(r * 0.72, dy * 1.15, 1.35, 1.0, dy * 0.25, 0, TAU);
    ctx.fill();
    ctx.stroke();
  }
  // 掌心
  sph(ctx, 0, 0, r, r * 0.95, '#FFF7EA', '#FFE1BB', '#CFA070', INK, 1.0);
  // 拇指
  ctx.beginPath();
  ctx.ellipse(-r * 0.35, r * 0.75, 1.05, 0.85, 0.6, 0, TAU);
  ctx.fillStyle = '#FFE9CE';
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

/* ---------- 手臂：肩 → 肘 → 手（两段），返回手的坐标与角度 ---------- */
function drawArm(ctx, sx, sy, ang, bend, l1, l2, color, hand = true, handR = 2.3) {
  const ex = sx - Math.sin(ang) * l1;
  const ey = sy + Math.cos(ang) * l1;
  const a2 = ang + bend;
  const hx = ex - Math.sin(a2) * l2;
  const hy = ey + Math.cos(a2) * l2;
  strokeChain(ctx, [[sx, sy], [ex, ey], [hx, hy]], 6.0, INK);
  strokeChain(ctx, [[sx, sy], [ex, ey], [hx, hy]], 3.9, color);
  if (hand) drawHand(ctx, hx, hy, a2, handR);
  return { x: hx, y: hy, ang: a2 };
}

/* ---------- 腿：胯 → 膝 → 脚（两段），返回脚踝坐标 ---------- */
function drawLegChain(ctx, hipX, hipY, thighA, kneeBend, l1, l2, color, footColor) {
  const kx = hipX - Math.sin(thighA) * l1;
  const ky = hipY + Math.cos(thighA) * l1;
  const a2 = thighA + kneeBend;
  const fx = kx - Math.sin(a2) * l2;
  const fy = ky + Math.cos(a2) * l2;
  strokeChain(ctx, [[hipX, hipY], [kx, ky], [fx, fy]], 6.6, INK);
  strokeChain(ctx, [[hipX, hipY], [kx, ky], [fx, fy]], 4.6, color);
  // 脚掌（朝前）
  ctx.save();
  ctx.translate(fx, fy);
  ctx.rotate(-a2 * 0.75);
  oEllipse(ctx, 1.9, 0.3, 3.2, 1.95, footColor, INK, 1.0);
  ctx.restore();
  return { kx, ky, fx, fy, a2 };
}

function drawMonkeyLeg(ctx, x, swing, color) {
  drawLegChain(ctx, x, -13, swing * 0.8, 0.12, 6.5, 6.5, color, '#7A4B1E');
}

function drawLeg(ctx, x, swing, color, footColor) {
  drawLegChain(ctx, x, -13, swing * 0.8, 0.12, 6.5, 6.5, color, footColor);
}

/* 手臂直接伸到指定点（握棒 / 出拳用），中段自动带弯 */
function drawArmTo(ctx, sx, sy, tx, ty, bend, color, opts = {}) {
  const dx = tx - sx, dy = ty - sy;
  const d = Math.hypot(dx, dy) || 0.001;
  const nx = -dy / d, ny = dx / d;
  const mx = sx + dx * 0.5 + nx * bend;
  const my = sy + dy * 0.5 + ny * bend;
  strokeChain(ctx, [[sx, sy], [mx, my], [tx, ty]], 6.0, INK);
  strokeChain(ctx, [[sx, sy], [mx, my], [tx, ty]], 3.9, color);
  if (opts.hand !== false) drawHand(ctx, tx, ty, Math.atan2(dy, dx) - Math.PI / 2, opts.handR || 2.2);
}

function drawMonkeyBody(ctx, p, t) {
  const P = CFG.PLAYER;
  const fm = p.form || null;
  const armored = !fm || fm.armor !== false;   // 披挂：黄金甲 / 披风 / 金箍 / 雉翎 / 虎皮裙
  const hasStaff = !fm || fm.staff !== false;  // 金箍棒

  const run = p.runPhase;
  const air = !p.onGround;
  const speedK = clamp(Math.abs(p.vx || 0) / P.SPEED, 0, 1);
  const moving = p.onGround && Math.abs(p.vx || 0) > 25;
  const atk = p.attackT > 0 ? 1 - p.attackT / (p.attackDur || P.ATTACK_TIME) : -1;

  /* 步频：上下起伏 + 身体前倾 + 头点动 */
  const stride = Math.abs(Math.sin(run));
  const bob = moving ? stride * 2.1 * speedK : Math.sin(p.animT * 2.1) * 0.5;
  const leanRun = moving ? (0.10 + 0.16 * speedK) : 0;
  const leanAir = air ? clamp((p.vy || 0) / 1100, -0.14, 0.16) : 0;
  const leanAtk = atk >= 0 ? Math.sin(Math.min(1, atk / 0.95) * Math.PI) * (hasStaff ? 0.22 : 0.18) : 0;
  const lean = leanRun + leanAir + leanAtk;

  /* 挥棒轨迹角度：手在身体中心，棍子两头一起扫 —— 真·抡棍 */
  const back = -2.15;
  const end = air ? back + TAU : 0.95;
  const sw = clamp((atk - 0.18) / 0.44, 0, 1);
  let ang = atk < 0 ? -0.78
    : (atk < 0.18 ? lerp(-0.78, back, clamp(atk / 0.18, 0, 1)) : lerp(back, end, easeOutQuad(sw)));
  if (p.forceAng != null) ang = p.forceAng;

  ctx.save();
  ctx.translate(0, -bob);

  /* ---------- 尾巴（跟步频一起甩，速度越快甩得越大） ---------- */
  const wagA = Math.sin(t * 4.2 + run * 0.9) * (3.2 + 2.6 * speedK);
  const wagB = Math.sin(t * 4.2 + run * 0.9 + 1.4) * (2.4 + 1.4 * speedK);
  for (const [col, lw] of [[INK, 4.8], [armored ? FUR_D : FUR, 2.4]]) {
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-6, -16);
    ctx.bezierCurveTo(-13, -13 + wagB * 0.3, -21 - 1.5 * speedK, -19 + wagA * 0.5, -15 - 2 * speedK, -25 + wagA);
    ctx.stroke();
  }
  ctx.fillStyle = armored ? FUR_D : FUR;
  ctx.beginPath();
  ctx.arc(-15 - 2 * speedK, -25 + wagA, 1.8, 0, TAU);
  ctx.fill();

  /* ---------- 红披风（有披挂时才有，跑起来被风扯向后） ---------- */
  if (armored) {
    const fl = Math.sin(t * 7 + (moving ? run * 2 : 0)) * (2.4 + 2.6 * speedK);
    const drag = moving ? -8 * speedK : 0;
    ctx.beginPath();
    ctx.moveTo(-1, -27);
    ctx.bezierCurveTo(-12, -26 + fl, -20 + drag, -21 + fl * 1.3, -25 + drag, -13 + fl * 1.5);
    ctx.bezierCurveTo(-17, -16 + fl, -10, -17 + fl * 0.6, -3, -19);
    ctx.closePath();
    ctx.fillStyle = RED;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-3, -19);
    ctx.quadraticCurveTo(-13, -17 + fl * 0.7, -24 + drag, -14 + fl * 1.4);
    ctx.stroke();
  }

  /* ---------- 腿：一前一后的大步（膝盖折叠），脚踩地时贴地 ---------- */
  const legCol = armored ? FUR_D : '#8A5A2C';       // 远侧腿（暗）
  const legColNear = armored ? GOLD_D : '#B9763A';  // 近侧腿（亮，拉开层次）
  let thighA, thighB, kneeA, kneeB;
  if (air) {
    if ((p.vy || 0) < 0) {
      // 上升：前腿收起、后腿蹬直
      thighA = -0.85; kneeA = 1.25;
      thighB = 0.55;  kneeB = 0.2;
    } else {
      // 下落：两腿前后张开、膝盖放松
      thighA = -0.55; kneeA = 0.6;
      thighB = 0.6;   kneeB = 0.7;
    }
  } else if (moving) {
    const amp = 0.5 + 0.5 * speedK;
    thighA = -amp * Math.sin(run);
    thighB = amp * Math.sin(run);
    // 膝盖折叠跟着「腿正在往前摆」的相位（cos），这样两个过渡帧不会长得一样
    kneeA = 0.18 + 1.05 * speedK * Math.max(0, Math.cos(run));
    kneeB = 0.18 + 1.05 * speedK * Math.max(0, -Math.cos(run));
  } else {
    // 站立：前后分开一点，别糊成一条腿
    const br = Math.sin(p.animT * 2.1) * 0.03;
    thighA = -0.20 + br; thighB = 0.22 - br;
    kneeA = 0.10; kneeB = 0.12;
  }
  // 远侧腿（在后面，先画）
  drawLegChain(ctx, -3.4, -13, thighB, kneeB, 6.5, 6.5, legCol, '#6E4420');

  /* ---------- 双手位置先算出来（远手画在身体后面，近手画在前面） ---------- */
  let farHand = null, nearHand = null, fistSmear = 0;
  if (!hasStaff) {
    const s = Math.sin(run);
    if (atk >= 0) {
      const pp = clamp((atk - 0.06) / 0.5, 0, 1);
      const ext = Math.sin(Math.min(1, pp) * Math.PI);
      const reach = 10 + ext * 6.5;
      nearHand = { x: 4.5 + reach, y: -20.0 + ext * 1.5, r: 2.2 + ext * 0.5 };
      farHand = { x: -6.8, y: -14.0, r: 2.1 };
      fistSmear = ext;
    } else if (air) {
      if ((p.vy || 0) < 0) {
        nearHand = { x: 12.5, y: -27.5, r: 2.1 };
        farHand = { x: -11, y: -26.5, r: 2.1 };
      } else {
        nearHand = { x: 14, y: -21 + Math.sin(t * 9) * 1.5, r: 2.1 };
        farHand = { x: -13, y: -22 + Math.sin(t * 9) * 1.5, r: 2.1 };
      }
    } else {
      const dy = moving ? Math.sin(run * 2) * 0.5 : Math.sin(p.animT * 2.1) * 0.35;
      if (moving) {
        // 跑步：近手与近腿反向，大幅度前后甩
        const th = 0.85 * s * (0.45 + 0.55 * speedK);
        const sn = Math.sin(th);
        nearHand = { x: 4.6 - 10.5 * sn, y: -20.0 + 9.6 * Math.cos(th) + dy, r: 2.1 };
        farHand = { x: -4.8 + 10.5 * sn, y: -19.6 + 9.6 * Math.cos(th) + dy, r: 2.1 };
      } else {
        // 站立：双手自然垂在身体两侧，随呼吸轻晃
        const br = Math.sin(p.animT * 2.1) * 0.6;
        nearHand = { x: 8.8, y: -11.4 + br, r: 2.1 };
        farHand = { x: -8.6, y: -11.2 + br, r: 2.1 };
      }
    }
  }

  /* ---------- 上身（绕腰前倾） ---------- */
  ctx.save();
  ctx.translate(0, -13);
  ctx.rotate(lean);
  ctx.translate(0, 13);

  // 远手（在身体后面）
  if (farHand) {
    const bendF = atk >= 0 ? -1.6 : (air ? -1.2 : (moving ? -0.55 - 0.45 * Math.abs(Math.sin(run)) : -0.4));
    drawArmTo(ctx, -4.8, -19.6, farHand.x, farHand.y, bendF, armored ? GOLD_D : FUR_D, { handR: farHand.r });
  }

  // 裙（短一截，露出腿）
  const skirt = Math.sin(run) * (moving ? 1.1 : 0);
  if (armored) {
    ctx.beginPath();
    ctx.moveTo(-8, -12.5);
    ctx.lineTo(8, -12.5);
    ctx.lineTo(9.6 + skirt * 0.35, -7.4);
    ctx.lineTo(-9.6 + skirt * 0.35, -7.4);
    ctx.closePath();
    ctx.fillStyle = '#F0C05A';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.fillStyle = FUR_D;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 5 - 1.2, -12);
      ctx.lineTo(i * 5 + 1.2 + skirt * 0.4, -7.6);
      ctx.lineTo(i * 5 + 3 + skirt * 0.4, -7.6);
      ctx.lineTo(i * 5 + 0.6, -12);
      ctx.closePath();
      ctx.fill();
    }
    // 黄金甲躯干
    sph(ctx, 0, -19, 8.8, 9.2, '#FFF3B8', GOLD, '#B9821A', INK, 1.3);
    sph(ctx, 1, -21, 5.4, 5.6, '#FFFBE4', '#FFE68C', '#E0AF35', null, 0);
    // 腰带
    oRR(ctx, -9, -15.4, 18, 4.4, 2.2, RED, INK, 1.1);
    oCircle(ctx, 0.6, -13.2, 2.3, GOLD, INK, 1);
    // 肩甲
    sph(ctx, -7, -24.5, 4.2, 3.4, '#E7B84A', GOLD_D, '#8E5F10', INK, 1.1);
    sph(ctx, 7.2, -24.5, 4.2, 3.4, '#E7B84A', GOLD_D, '#8E5F10', INK, 1.1);
  } else {
    ctx.beginPath();
    ctx.moveTo(-8, -13);
    ctx.lineTo(8, -13);
    ctx.lineTo(9.6 + skirt * 0.35, -7.4);
    ctx.lineTo(-9.6 + skirt * 0.35, -7.4);
    ctx.closePath();
    ctx.fillStyle = '#3F8E37';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.fillStyle = '#63BE4F';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 5 - 2.4, -12.5);
      ctx.lineTo(i * 5 + skirt * 0.4, -7.6);
      ctx.lineTo(i * 5 + 2.4, -12.5);
      ctx.closePath();
      ctx.fill();
    }
    // 毛茸茸的躯干
    sph(ctx, 0, -19, 8.6, 9.2, '#D8A263', FUR, '#6B4118', INK, 1.3);
    ctx.save();
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = '#FFE9C8';
    ctx.beginPath();
    ctx.ellipse(-3.6, -23.4, 2.2, 3.2, -0.35, 0, TAU);
    ctx.fill();
    ctx.restore();
    sph(ctx, 1, -18, 5.2, 5.6, '#FFF1DC', SKIN, '#D9A277', null, 0);
  }

  /* ---------- 头（跑步点头） ---------- */
  const hy = -31.5 + (moving ? Math.sin(run * 2) * 0.8 * speedK : Math.sin(p.animT * 2.1) * 0.35);
  ctx.save();
  ctx.translate(0.4, hy);
  ctx.rotate(moving ? Math.sin(run * 2 + 0.5) * 0.06 * speedK : 0);
  ctx.translate(-0.4, -hy);
  const earK = Math.sin(t * 5.5) * 0.9 + speedK * 1.4;
  sph(ctx, -8.6, hy - 0.4, 3.3, 3.3, '#D8A263', FUR, '#6B4118', INK, 1.2);
  oCircle(ctx, -8.6, hy - 0.2, 1.7, SKIN_D, null);
  sph(ctx, 8.8 + earK * 0.3, hy - 0.4, 3.3, 3.3, '#D8A263', FUR, '#6B4118', INK, 1.2);
  oCircle(ctx, 8.8 + earK * 0.3, hy - 0.2, 1.7, SKIN_D, null);
  sph(ctx, 0.4, hy, 8.4, 8.4, '#E0AB6C', FUR, '#5F3812', INK, 1.3);
  ctx.save();
  ctx.globalAlpha = 0.45;
  ctx.fillStyle = '#FFF2D8';
  ctx.beginPath();
  ctx.ellipse(-3.2, hy - 4.8, 2.6, 1.4, -0.5, 0, TAU);
  ctx.fill();
  ctx.restore();
  if (!armored) {
    const tuft = Math.sin(t * 5 + run * 2) * 1.2 + speedK * 2.2;
    for (const [col, lw] of [[INK, 4.4], [FUR_L, 2.2]]) {
      ctx.strokeStyle = col;
      ctx.lineWidth = lw;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0.4, hy - 7.2);
      ctx.quadraticCurveTo(-2.4, hy - 12, 1.6 + tuft, hy - 13.6);
      ctx.stroke();
    }
  }
  // 脸
  ctx.beginPath();
  ctx.moveTo(1.4, hy - 6.4);
  ctx.bezierCurveTo(7.6, hy - 6.4, 8.6, hy + 0.4, 5, hy + 4.4);
  ctx.bezierCurveTo(2.6, hy + 6.8, -0.6, hy + 6.6, -2.6, hy + 4.2);
  ctx.bezierCurveTo(-6.2, hy + 0.4, -5.2, hy - 6.4, 1.4, hy - 6.4);
  ctx.closePath();
  ctx.fillStyle = SKIN;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 0.9;
  ctx.stroke();
  ctx.fillStyle = 'rgba(240,150,140,0.5)';
  ctx.beginPath();
  ctx.arc(-2.2, hy + 2.6, 1.9, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(5.2, hy + 2.6, 1.6, 0, TAU);
  ctx.fill();
  if (p.blink > 0) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-3.4, hy - 1.2);
    ctx.lineTo(-0.6, hy - 1.2);
    ctx.moveTo(2.2, hy - 1.2);
    ctx.lineTo(5, hy - 1.2);
    ctx.stroke();
  } else {
    oEllipse(ctx, -2, hy - 1.4, 2.3, 2.6, '#FFFFFF', null);
    oEllipse(ctx, 3.8, hy - 1.4, 2.3, 2.6, '#FFFFFF', null);
    const look = moving ? 0.45 : 0;
    ctx.fillStyle = '#2B1A0E';
    ctx.beginPath();
    ctx.arc(-1.5 + look, hy - 1.1, 1.35, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(4.2 + look, hy - 1.1, 1.35, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-1.1 + look, hy - 1.9, 0.55, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(4.6 + look, hy - 1.9, 0.55, 0, TAU);
    ctx.fill();
  }
  ctx.strokeStyle = FUR_D;
  ctx.lineWidth = 1.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-4.4, hy - 4.4 - (moving ? 0.4 : 0));
  ctx.lineTo(-0.8, hy - 5.2 - (moving ? 0.5 : 0));
  ctx.moveTo(2, hy - 5.2 - (moving ? 0.5 : 0));
  ctx.lineTo(5.6, hy - 4.4 - (moving ? 0.4 : 0));
  ctx.stroke();
  ctx.strokeStyle = '#8A4B2A';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  if (atk >= 0) ctx.arc(1.6, hy + 2.4, 2.1, 0.05 * Math.PI, 0.95 * Math.PI);
  else if (moving && speedK > 0.55) {
    ctx.fillStyle = '#8A3A2A';
    ctx.ellipse(1.9, hy + 3.2, 1.7, 1.15, 0, 0, TAU);
    ctx.fill();
  } else ctx.arc(1.6, hy + 2.2, 1.8, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  if (armored) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.moveTo(-7.8, hy - 2.6);
    ctx.quadraticCurveTo(0.4, hy - 7.4, 8.4, hy - 2.6);
    ctx.stroke();
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-7.8, hy - 2.6);
    ctx.quadraticCurveTo(0.4, hy - 7.4, 8.4, hy - 2.6);
    ctx.stroke();
    oCircle(ctx, 1.2, hy - 5.6, 1.8, '#E23B3B', INK, 0.8);
    const wob = Math.sin(t * 3.4 + (moving ? run * 2 : 0)) * (2.2 + 1.6 * speedK);
    const drag = 3 + 8 * speedK;
    for (const [ox, k, col] of [[-2.8, 1, '#E4572E'], [1.0, 1.2, '#F2A13C']]) {
      for (const [c, lw] of [[INK, 3.4], [col, 1.9]]) {
        ctx.strokeStyle = c;
        ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(ox, hy - 7);
        ctx.quadraticCurveTo(ox - 5 - drag * 0.35, hy - 12 - k * 2.4, ox - 13 - k * 2 - drag, hy - 17 + wob);
        ctx.stroke();
      }
    }
  }
  ctx.restore();   // 头部 group

  /* ---------- 近手 / 武器 ---------- */
  if (hasStaff) {
    const carry = atk < 0 ? -2.30 + (moving ? Math.sin(run * 2) * 0.05 : Math.sin(p.animT * 2.1) * 0.03) : ang;
    const px = atk < 0 ? -1.0 : 0, py = atk < 0 ? -22 : -19;
    const handA = { x: px + Math.cos(carry) * 10, y: py + Math.sin(carry) * 10 };
    const handB = { x: px - Math.cos(carry) * 10, y: py - Math.sin(carry) * 10 };
    if (atk < 0) {
      // 远手先扶住棒尾（在棒后面）
      drawArmTo(ctx, -4.8, -19.6, handB.x, handB.y, -1.6, armored ? GOLD_D : FUR_D, { handR: 2.1 });
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(carry);
      drawStaff(ctx, STAFF_LEN * 0.72);
      ctx.restore();
      drawArmTo(ctx, 4.6, -20.0, handA.x, handA.y, 1.8, armored ? GOLD : FUR, { handR: 2.1 });
    } else {
      ctx.save();
      ctx.translate(px, py);
      if (atk >= 0.18) {
        const tailA = lerp(back, end, easeOutQuad(Math.max(0, sw - 0.42)));
        if (ang - tailA > 0.03) {
          const alpha = 1 - clamp((atk - 0.6) / 0.4, 0, 1);
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          const g = ctx.createRadialGradient(0, 0, 24, 0, 0, 52);
          g.addColorStop(0, 'rgba(255,255,255,0)');
          g.addColorStop(0.55, `rgba(255,240,170,${0.26 * alpha})`);
          g.addColorStop(0.88, `rgba(255,196,60,${0.58 * alpha})`);
          g.addColorStop(1, 'rgba(255,150,20,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(0, 0, 52, tailA, ang);
          ctx.arc(0, 0, 24, ang, tailA, true);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = `rgba(255,252,230,${0.8 * alpha})`;
          ctx.lineWidth = 2.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(0, 0, 46, tailA, ang);
          ctx.stroke();
          ctx.restore();
        }
      }
      for (let k = 3; k >= 1; k--) {
        ctx.save();
        ctx.rotate(ang - k * 0.22);
        ctx.globalAlpha = 0.34 - k * 0.08;
        ctx.fillStyle = '#FFE9A8';
        rr(ctx, -STAFF_LEN * 0.46, -2.6, STAFF_LEN * 0.92, 5.2, 2.6);
        ctx.fill();
        ctx.restore();
      }
      ctx.save();
      ctx.rotate(ang);
      drawStaff(ctx, STAFF_LEN * 0.92);
      if (p.hitFlash > 0) {
        const hk = clamp(p.hitFlash / 0.16, 0, 1);
        ctx.save();
        ctx.translate(STAFF_LEN / 2 + 4, 0);
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = hk * 0.9;
        ctx.strokeStyle = '#FFF0A8';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, 12 + (1 - hk) * 24, 0, TAU);
        ctx.stroke();
        ctx.globalAlpha = hk;
        ctx.fillStyle = '#FFFDE8';
        for (let i = 0; i < 5; i++) {
          ctx.save();
          ctx.rotate((i * Math.PI * 2) / 5 + 0.3);
          ctx.beginPath();
          ctx.moveTo(0, -2.6);
          ctx.lineTo(24 * hk + 12, 0);
          ctx.lineTo(0, 2.6);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
        ctx.beginPath();
        ctx.arc(0, 0, 7 * hk + 3, 0, TAU);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
      ctx.restore();
      drawArmTo(ctx, 4.6, -20.0, handA.x, handA.y, 2.0, armored ? GOLD : FUR, { handR: 2.1 });
    }
  } else {
    /* 近手（在身体前面）：挥拳 / 摆臂 */
    if (fistSmear > 0.05) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createLinearGradient(3, -23, nearHand.x, nearHand.y);
      g.addColorStop(0, 'rgba(255,246,208,0)');
      g.addColorStop(0.7, `rgba(255,240,180,${0.34 * fistSmear})`);
      g.addColorStop(1, `rgba(255,252,230,${0.6 * fistSmear})`);
      ctx.strokeStyle = g;
      ctx.lineWidth = 7 * fistSmear + 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(3, -23);
      ctx.lineTo(nearHand.x, nearHand.y);
      ctx.stroke();
      ctx.restore();
    }
    const bendN = atk >= 0 ? 1.4 - fistSmear * 1.4 : (air ? 1.2 : (moving ? 0.55 + 0.45 * Math.abs(Math.sin(run)) : 0.4));
    drawArmTo(ctx, 4.6, -20.0, nearHand.x, nearHand.y, bendN, FUR, { handR: nearHand.r });
    if (p.hitFlash > 0 && atk >= 0) {
      const hk = clamp(p.hitFlash / 0.16, 0, 1);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = hk;
      ctx.fillStyle = '#FFFDE8';
      for (let i = 0; i < 5; i++) {
        ctx.save();
        ctx.translate(nearHand.x, nearHand.y);
        ctx.rotate((i * Math.PI * 2) / 5 + 0.3);
        ctx.beginPath();
        ctx.moveTo(0, -2.4);
        ctx.lineTo(14 * hk + 6, 0);
        ctx.lineTo(0, 2.4);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
  }

  ctx.restore(); // 上身 group

  /* ---------- 近侧腿（画在最前） ---------- */
  drawLegChain(ctx, 2.8, -13, thighA, kneeA, 6.5, 6.5, legColNear, '#7A4B1E');

  ctx.restore();
}

function drawGhost(ctx, g, cam) {
  const k = clamp(1 - g.age / 0.3, 0, 1);
  if (k <= 0) return;
  const cx = g.x + 12 - cam, feet = g.y + 32;
  ctx.save();
  ctx.globalAlpha = 0.36 * k;
  ctx.translate(cx, feet);
  ctx.scale(g.facing, 1);
  if (g.flip > 0) {
    ctx.translate(0, -17);
    ctx.rotate(g.flip * TAU);
    ctx.translate(0, 17);
  }
  ctx.fillStyle = g.attack ? '#FFE9A8' : '#BFE8FF';
  ctx.beginPath();
  ctx.ellipse(0, -15, 8.4, 9, 0, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0.5, -26, 8.2, 0, TAU);
  ctx.fill();
  if (g.attack) {
    ctx.save();
    ctx.translate(4, -19);
    ctx.rotate(g.ang);
    ctx.fillRect(10, -2, 34, 4);
    ctx.restore();
  }
  ctx.restore();
}

function drawKinDouYun(ctx, cx, feet, k, tt, facing) {
  const grow = 1 - k;
  const sc = 1.1 + grow * 0.38;
  ctx.save();
  ctx.translate(cx, feet + 6);

  // 暖色光晕
  const halo = ctx.createRadialGradient(0, -2, 4, 0, -2, 48 * sc);
  halo.addColorStop(0, `rgba(255,246,200,${0.45 * k})`);
  halo.addColorStop(1, 'rgba(255,246,200,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, -2, 48 * sc, 0, TAU);
  ctx.fill();

  ctx.globalAlpha = Math.min(1, k * 1.6);

  // 上升气流（脚底往下的速度线）
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const lx = -24 + i * 12;
    const ph = (tt * 6 + i * 0.55) % 1;
    ctx.globalAlpha = Math.min(1, k * 1.6) * (1 - ph * 0.7);
    ctx.beginPath();
    ctx.moveTo(lx, 10 + ph * 16);
    ctx.lineTo(lx, 24 + ph * 22);
    ctx.stroke();
  }
  ctx.globalAlpha = Math.min(1, k * 1.6);

  // 云尾
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  for (let i = 1; i <= 3; i++) {
    const off = i * 15 * (0.6 + grow);
    ctx.beginPath();
    ctx.ellipse(-facing * off, 3 + i * 1.6, (18 - i * 3) * sc, (5 - i) * sc, 0, 0, TAU);
    ctx.fill();
  }

  // 云体五瓣
  const lobes = [[-21, 1, 10.5], [-9, -5.5, 13], [7, -6.5, 12.5], [21, -0.5, 10.5], [0, 3, 15.5]];
  const g = ctx.createLinearGradient(0, -18, 0, 16);
  g.addColorStop(0, '#FFFFFF');
  g.addColorStop(0.6, '#EAF6FF');
  g.addColorStop(1, '#B0D6F2');
  ctx.fillStyle = g;
  for (const [lx, ly, r] of lobes) {
    ctx.beginPath();
    ctx.ellipse(lx * sc, ly * sc, r * sc, r * 0.82 * sc, 0, 0, TAU);
    ctx.fill();
  }

  // 祥云卷纹（两侧小卷）
  ctx.strokeStyle = 'rgba(255,208,90,0.95)';
  ctx.lineWidth = 2.1;
  for (const s of [-1, 1]) {
    const bx = s * 19 * sc, by = -4 * sc;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + s * 8, by - 5, bx + s * 5, by - 10);
    ctx.quadraticCurveTo(bx - s * 0.5, by - 12.5, bx - s * 1.5, by - 7);
    ctx.stroke();
  }
  // 顶部金边高光
  ctx.strokeStyle = 'rgba(255,222,130,0.85)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(0, -8 * sc, 15 * sc, 5 * sc, 0, Math.PI, TAU);
  ctx.stroke();

  // 星芒（在云周围旋转上升）
  for (let i = 0; i < 6; i++) {
    const ph = (tt * 1.6 + i * 0.17) % 1;
    const ang = i * 1.05 + tt * 2.2;
    ctx.globalAlpha = Math.max(0, (1 - ph)) * Math.min(1, k * 1.6);
    sparkle(ctx, Math.cos(ang) * 33 * sc, -10 + Math.sin(ang) * 15 * sc - ph * 12, 5.4 - ph * 2.6, '#FFF7CF');
  }
  ctx.restore();
}

function pose(o) {
  return Object.assign({
    runPhase: 0, animT: 0, vx: 0, onGround: true, vy: 0, attackT: -1,
    blink: 0, hitFlash: 0, forceAng: null, sx: 1, sy: 1,
  }, o);
}


export { drawStaff, drawMonkeyLeg, drawLeg, drawMonkeyBody, drawGhost, drawKinDouYun, pose };
