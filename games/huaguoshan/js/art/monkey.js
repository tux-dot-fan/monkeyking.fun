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

function drawMonkeyLeg(ctx, x, swing, color) {
  ctx.save();
  ctx.translate(x, -9);
  ctx.rotate(swing * 0.5);
  oRR(ctx, -2.8, 0, 5.6, 9.6, 2.6, color, INK, 1.1);
  oEllipse(ctx, 1, 9.3, 3.7, 2.2, '#7A4B1E', INK, 1);
  ctx.restore();
}

function drawLeg(ctx, x, swing, color, footColor) {
  ctx.save();
  ctx.translate(x, -9);
  ctx.rotate(swing * 0.55);
  ctx.fillStyle = color;
  rr(ctx, -2.5, 0, 5, 9, 2.4);
  ctx.fill();
  ctx.fillStyle = footColor;
  ctx.beginPath();
  ctx.ellipse(0.8, 8.4, 3.3, 1.9, 0, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawMonkeyBody(ctx, p, t) {
  const P = CFG.PLAYER;
  const fm = p.form || null;
  const armored = !fm || fm.armor !== false;   // 披挂：黄金甲 / 披风 / 金箍 / 雉翎 / 虎皮裙
  const hasStaff = !fm || fm.staff !== false;  // 金箍棒

  const run = p.runPhase;
  const moving = p.onGround && Math.abs(p.vx) > 25;
  const air = !p.onGround;
  let swing = moving ? Math.sin(run) : 0;
  if (air) swing = p.vy < 0 ? -0.5 : 0.4;
  const bob = moving ? Math.abs(Math.sin(run)) * 1.4 : Math.sin(p.animT * 2.2) * 0.7;
  const atk = p.attackT > 0 ? 1 - p.attackT / (p.attackDur || P.ATTACK_TIME) : -1;
  const lean = atk >= 0 ? Math.sin(Math.min(1, atk / 0.95) * Math.PI) * (hasStaff ? 0.24 : 0.16) : 0;

  /* 挥棒轨迹角度：手在身体中心，棍子两头一起扫 —— 真·抡棍 */
  const back = -2.15;
  const end = air ? back + TAU : 0.95;
  const sw = clamp((atk - 0.18) / 0.44, 0, 1);
  let ang = atk < 0 ? -0.78
    : (atk < 0.18 ? lerp(-0.78, back, clamp(atk / 0.18, 0, 1)) : lerp(back, end, easeOutQuad(sw)));
  if (p.forceAng != null) ang = p.forceAng;

  ctx.save();
  ctx.translate(0, -bob * 0.4);

  /* ---------- 尾巴 ---------- */
  const wag = Math.sin(t * 4 + p.animT * 3) * 6;
  ctx.lineCap = 'round';
  for (const [col, lw] of [[INK, 5.6], [FUR, 3.1]]) {
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(-6, -12);
    ctx.bezierCurveTo(-14, -11, -19, -18 + wag * 0.4, -12, -26 + wag);
    ctx.stroke();
  }

  /* ---------- 红披风（有披挂时才有） ---------- */
  if (armored) {
    const fl = Math.sin(t * 7 + (moving ? run * 2 : 0)) * 3.5;
    ctx.beginPath();
    ctx.moveTo(-1, -23);
    ctx.bezierCurveTo(-12, -22 + fl, -20, -17 + fl * 1.3, -25, -9 + fl * 1.5);
    ctx.bezierCurveTo(-17, -12 + fl, -10, -13 + fl * 0.6, -3, -15);
    ctx.closePath();
    ctx.fillStyle = RED;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-3, -15);
    ctx.quadraticCurveTo(-13, -13 + fl * 0.7, -24, -10 + fl * 1.4);
    ctx.stroke();
  }

  /* ---------- 腿 ---------- */
  drawMonkeyLeg(ctx, -4.8, swing, armored ? FUR_D : FUR);

  /* ---------- 上身（绕腰部前倾） ---------- */
  ctx.save();
  ctx.translate(0, -9);
  ctx.rotate(lean);
  ctx.translate(0, 9);

  if (armored) {
    // 虎皮裙
    ctx.beginPath();
    ctx.moveTo(-8, -8);
    ctx.lineTo(8, -8);
    ctx.lineTo(10, 0);
    ctx.lineTo(-10, 0);
    ctx.closePath();
    ctx.fillStyle = '#F0C05A';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.fillStyle = FUR_D;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 5 - 1.2, -7.4);
      ctx.lineTo(i * 5 + 1.2, -0.4);
      ctx.lineTo(i * 5 + 3, -0.4);
      ctx.lineTo(i * 5 + 0.6, -7.4);
      ctx.closePath();
      ctx.fill();
    }
    // 黄金甲躯干
    sph(ctx, 0, -15, 8.8, 9.2, '#FFF3B8', GOLD, '#B9821A', INK, 1.3);
    sph(ctx, 1, -17, 5.4, 5.6, '#FFFBE4', '#FFE68C', '#E0AF35', null, 0);
    // 腰带
    oRR(ctx, -9, -11.4, 18, 4.4, 2.2, RED, INK, 1.1);
    oCircle(ctx, 0.6, -9.2, 2.3, GOLD, INK, 1);
    // 肩甲
    sph(ctx, -7, -20.5, 4.2, 3.4, '#E7B84A', GOLD_D, '#8E5F10', INK, 1.1);
    sph(ctx, 7.2, -20.5, 4.2, 3.4, '#E7B84A', GOLD_D, '#8E5F10', INK, 1.1);
  } else {
    // 石猴：一身毛，腰间围树叶
    ctx.beginPath();
    ctx.moveTo(-8, -9);
    ctx.lineTo(8, -9);
    ctx.lineTo(10, 1);
    ctx.lineTo(-10, 1);
    ctx.closePath();
    ctx.fillStyle = '#4FA83C';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.fillStyle = '#6FCB4E';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 5 - 2.4, -8.4);
      ctx.lineTo(i * 5, -1);
      ctx.lineTo(i * 5 + 2.4, -8.4);
      ctx.closePath();
      ctx.fill();
    }
    // 毛茸茸的躯干
    sph(ctx, 0, -15, 8.6, 9.2, '#D8A263', FUR, '#6B4118', INK, 1.3);
    ctx.save();
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = '#FFE9C8';
    ctx.beginPath();
    ctx.ellipse(-3.6, -19.4, 2.2, 3.2, -0.35, 0, TAU);
    ctx.fill();
    ctx.restore();
    sph(ctx, 1, -14, 5.2, 5.6, '#FFF1DC', SKIN, '#D9A277', null, 0);
  }

  /* ---------- 头 ---------- */
  const hy = -27;
  sph(ctx, -8.6, hy - 0.4, 3.3, 3.3, '#D8A263', FUR, '#6B4118', INK, 1.2);
  oCircle(ctx, -8.6, hy - 0.2, 1.7, SKIN_D, null);
  sph(ctx, 8.8, hy - 0.4, 3.3, 3.3, '#D8A263', FUR, '#6B4118', INK, 1.2);
  oCircle(ctx, 8.8, hy - 0.2, 1.7, SKIN_D, null);
  sph(ctx, 0.4, hy, 8.4, 8.4, '#E0AB6C', FUR, '#5F3812', INK, 1.3);
  // 头顶高光（让脑袋更立体）
  ctx.save();
  ctx.globalAlpha = 0.45;
  ctx.fillStyle = '#FFF2D8';
  ctx.beginPath();
  ctx.ellipse(-3.2, hy - 4.8, 2.6, 1.4, -0.5, 0, TAU);
  ctx.fill();
  ctx.restore();
  // 头顶一撮毛（无金箍时）
  if (!armored) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0.4, hy - 7.2);
    ctx.quadraticCurveTo(-2.4, hy - 12, 1.6 + Math.sin(t * 5) * 1.2, hy - 13.4);
    ctx.stroke();
    ctx.strokeStyle = FUR_L;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0.4, hy - 7.2);
    ctx.quadraticCurveTo(-2.4, hy - 12, 1.6 + Math.sin(t * 5) * 1.2, hy - 13.4);
    ctx.stroke();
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
  // 腮红
  ctx.fillStyle = 'rgba(240,150,140,0.5)';
  ctx.beginPath();
  ctx.arc(-2.2, hy + 2.6, 1.9, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(5.2, hy + 2.6, 1.6, 0, TAU);
  ctx.fill();

  // 眼睛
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
    ctx.fillStyle = '#2B1A0E';
    ctx.beginPath();
    ctx.arc(-1.5, hy - 1.1, 1.35, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(4.2, hy - 1.1, 1.35, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-1.1, hy - 1.9, 0.55, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(4.6, hy - 1.9, 0.55, 0, TAU);
    ctx.fill();
  }
  // 眉毛
  ctx.strokeStyle = FUR_D;
  ctx.lineWidth = 1.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-4.4, hy - 4.4);
  ctx.lineTo(-0.8, hy - 5.2);
  ctx.moveTo(2, hy - 5.2);
  ctx.lineTo(5.6, hy - 4.4);
  ctx.stroke();
  // 嘴
  ctx.strokeStyle = '#8A4B2A';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  if (atk >= 0) ctx.arc(1.6, hy + 2.4, 2.1, 0.05 * Math.PI, 0.95 * Math.PI);
  else ctx.arc(1.6, hy + 2.2, 1.8, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  if (armored) {
    // 金箍 + 红宝石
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
    // 两根雉鸡翎
    const wob = Math.sin(t * 3.4 + (moving ? run : 0)) * 2.6;
    for (const [ox, k, col] of [[-2.8, 1, '#E4572E'], [1.0, 1.2, '#F2A13C']]) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(ox, hy - 7);
      ctx.quadraticCurveTo(ox - 7, hy - 15 - k * 3, ox - 16 - k * 2, hy - 21 + wob);
      ctx.stroke();
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(ox, hy - 7);
      ctx.quadraticCurveTo(ox - 7, hy - 15 - k * 3, ox - 16 - k * 2, hy - 21 + wob);
      ctx.stroke();
    }
  }

  /* ---------- 武器：金箍棒 / 空手 ---------- */
  if (hasStaff) {
    ctx.save();
    ctx.translate(0, -16);
    if (atk >= 0) {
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
        rr(ctx, -STAFF_LEN / 2, -2.6, STAFF_LEN, 5.2, 2.6);
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.save();
    ctx.rotate(ang);
    drawStaff(ctx, STAFF_LEN);
    sph(ctx, -10, 0, 2.6, 2.6, '#FFF1DC', SKIN, '#D9A277', INK, 1);
    sph(ctx, 10, 0, 2.8, 2.8, '#FFF1DC', SKIN, '#D9A277', INK, 1);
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
  } else {
    /* 石猴：空手出拳 */
    const pp = atk >= 0 ? clamp((atk - 0.06) / 0.5, 0, 1) : 0;
    const ext = atk >= 0 ? Math.sin(Math.min(1, pp) * Math.PI) : 0;
    if (atk >= 0.1) {
      const k = 1 - clamp((atk - 0.5) / 0.5, 0, 1);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.55 * k;
      ctx.strokeStyle = '#FFF6D0';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(8, -18, 20 + (1 - k) * 12, -1.0, 1.0);
      ctx.stroke();
      ctx.restore();
    }
    const armLen = 15 + ext * 15;
    ctx.save();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(2, -19);
    ctx.lineTo(2 + armLen, -19 + ext * 2);
    ctx.stroke();
    ctx.strokeStyle = FUR;
    ctx.lineWidth = 5.6;
    ctx.beginPath();
    ctx.moveTo(2, -19);
    ctx.lineTo(2 + armLen, -19 + ext * 2);
    ctx.stroke();
    sph(ctx, 4 + armLen, -19 + ext * 2, 5, 5, '#FFF1DC', SKIN, '#D9A277', INK, 1.3);
    if (p.hitFlash > 0) {
      const hk = clamp(p.hitFlash / 0.16, 0, 1);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = hk;
      ctx.fillStyle = '#FFFDE8';
      for (let i = 0; i < 5; i++) {
        ctx.save();
        ctx.translate(4 + armLen, -19 + ext * 2);
        ctx.rotate((i * Math.PI * 2) / 5 + 0.3);
        ctx.beginPath();
        ctx.moveTo(0, -2.4);
        ctx.lineTo(18 * hk + 8, 0);
        ctx.lineTo(0, 2.4);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
    ctx.restore();
    // 后手自然下垂
    ctx.save();
    ctx.translate(-6, -19);
    ctx.rotate(0.5 + Math.sin(t * 3) * 0.12);
    oRR(ctx, -2.4, 0, 4.8, 10, 2.4, FUR, INK, 1.1);
    ctx.restore();
  }

  ctx.restore(); // 上身 group

  // 前腿
  drawMonkeyLeg(ctx, 4.8, -swing, armored ? FUR : FUR_D);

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
