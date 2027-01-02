// ============================================================
//  art/entities.js —— 通用实体：玩家、小妖、仙桃、宝箱、存档点、终点、路牌、云台
// ============================================================
import { W, TAU, FONT, INK, rr, sparkle } from './core.js';
import { drawMonkeyBody, drawGhost, drawKinDouYun } from './monkey.js';
import { drawHeroBody } from './heroes.js';
import { drawKidArt, drawElderArt, drawTudiArt, drawTurtleArt, drawSpeechBubble, drawWoodcutterArt, drawSageArt, drawDragonKingArt, DRAGON_PAL, drawDemonKingArt, drawGhostArt, drawOxHeadArt, drawHorseFaceArt, drawYamaArt, drawTaibaiArt, drawStableOfficerArt, drawJulingArt, drawNezhaArt, drawLiTianwangArt, drawTudigongArt, drawFairyArt, drawChijiaoArt, drawErlangArt, drawLaoziArt, drawRulaiArt } from './people.js';
import { T as tr, t as trs, getLang } from '../i18n.js';
import { clamp } from '../engine.js';

function drawTrail(ctx, p, cam) {
  const tr = p.trail;
  if (!tr || tr.length < 2) return;
  const col = '#FFC24A';
  const ember = '#FF8A2B';
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  for (let i = 1; i < tr.length; i++) {
    const a = tr[i - 1], b = tr[i];
    const k = 1 - b.age / 0.32;
    if (k <= 0) continue;
    const wdt = (2.0 + k * 7.0) * (b.hot || 1);
    const x0 = a.x - cam, y0 = a.y, x1 = b.x - cam, y1 = b.y;
    // 外焰（橙，窄而实）
    ctx.strokeStyle = ember;
    ctx.globalAlpha = k * 0.11; ctx.lineWidth = wdt * 2.0;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    // 主体（金）
    ctx.strokeStyle = col;
    ctx.globalAlpha = k * 0.40; ctx.lineWidth = wdt;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    // 白芯
    ctx.strokeStyle = '#FFF8E4';
    ctx.globalAlpha = k * 0.55; ctx.lineWidth = Math.max(0.8, wdt * 0.22);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  }
  const tip = tr[tr.length - 1];
  const kt = Math.max(0, 1 - tip.age / 0.32);
  if (kt > 0.02) {
    const rr0 = 7 + kt * 7;
    const g = ctx.createRadialGradient(tip.x - cam, tip.y, 0, tip.x - cam, tip.y, rr0);
    g.addColorStop(0, 'rgba(255,250,230,0.9)');
    g.addColorStop(0.45, col);
    g.addColorStop(1, 'rgba(255,140,40,0)');
    ctx.globalAlpha = kt * 0.7;
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(tip.x - cam, tip.y, rr0, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

function drawPlayer(ctx, p, t, cam) {
  const cx = p.x + p.w / 2 - cam;
  const feet = p.y + p.h;

  // 残影（最底层，孙悟空专属）
  if (p.ghosts && p.ghosts.length && (!p.hero || p.hero.id === 'wukong')) {
    for (const g of p.ghosts) drawGhost(ctx, g, cam);
  }

  // 影子
  if (p.onGround && !p.dead) {
    ctx.save();
    ctx.globalAlpha = 0.2;
    ctx.fillStyle = '#1A0F06';
    ctx.beginPath();
    ctx.ellipse(cx, feet + 1, 11, 3.6, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  // 筋斗云起跳冲击环
  if (p.burstT > 0) {
    const bk = 1 - p.burstT / 0.3;
    ctx.save();
    ctx.globalAlpha = (1 - bk) * 0.8;
    ctx.strokeStyle = '#FFF1BF';
    ctx.lineWidth = 3.2 * (1 - bk) + 1;
    ctx.beginPath();
    ctx.arc(cx, feet - 4, 12 + bk * 48, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }

  // 筋斗云
  if (p.cloudT > 0) {
    drawKinDouYun(ctx, cx, feet, clamp(p.cloudT / 0.46, 0, 1), t, p.facing);
  }

  if (p.dead) {
    const k = clamp(p.deadT / 0.75, 0, 1);
    ctx.save();
    ctx.globalAlpha = k;
    ctx.translate(cx, feet);
    ctx.rotate((1 - k) * 1.5);
    ctx.scale(p.facing, 1);
    drawHeroBody(ctx, p, t);
    ctx.restore();
    return;
  }

  ctx.save();
  if (p.invuln > 0 && p.hurtT <= 0 && Math.floor(p.invuln * 14) % 2 === 0) ctx.globalAlpha = 0.45;
  if (p.hurtT > 0.3) ctx.globalAlpha = 0.55;
  ctx.translate(cx, feet);
  // 筋斗云：翻滚气旋
  if (p.flipT > 0) {
    const fk = 1 - p.flipT / 0.44;
    ctx.save();
    ctx.globalAlpha = (1 - fk) * 0.8;
    ctx.strokeStyle = '#FFF3C4';
    ctx.lineWidth = 2.6;
    for (let i = 0; i < 3; i++) {
      const a0 = t * 13 + i * 2.1;
      ctx.beginPath();
      ctx.arc(0, -17, 20 + i * 5.5, a0, a0 + 1.5);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.scale(p.facing * p.sx, p.sy);
  // 筋斗云：空中前空翻
  if (p.flipT > 0) {
    const prog = 1 - p.flipT / 0.44;
    ctx.translate(0, -17);
    ctx.rotate(prog * TAU);
    ctx.translate(0, 17);
  }
  drawHeroBody(ctx, p, t);
  ctx.restore();

  // 棍芒拖尾（画在人物之上：不会被人物的身体挡住中间那截弧）
  if (p.trail && p.trail.length > 1) drawTrail(ctx, p, cam);
}

function drawWalker(ctx, e, t, cam) {
  const cx = e.x + e.w / 2 - cam;
  const feet = e.y + e.h;
  const dead = e.dead;
  const k = dead ? clamp(e.deathT / 0.26, 0, 1) : 1;

  if (!dead) {
    ctx.save();
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.ellipse(cx, feet + 1, 13, 4, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  ctx.translate(cx, feet);
  if (dead) {
    ctx.globalAlpha = k;
    ctx.scale(1 + (1 - k) * 0.45, Math.max(0.18, k));
  }
  ctx.rotate(Math.sin(e.animT * 9) * 0.05 * (e.dir || 1));

  const GREEN = '#5FA83C';
  const GREEN_D = '#3F7D28';
  const GREEN_L = '#9BD86A';

  // 脚
  ctx.fillStyle = GREEN_D;
  ctx.beginPath();
  ctx.ellipse(-6.5, -1.5, 4.8, 2.5, 0, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(6.5, -1.5, 4.8, 2.5, 0, 0, TAU);
  ctx.fill();

  // 身体
  const sq = 1 + Math.sin(e.animT * 9) * 0.045;
  ctx.fillStyle = GREEN;
  ctx.beginPath();
  ctx.ellipse(0, -12, 12.5 / sq, 11 * sq, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.fillStyle = GREEN_L;
  ctx.beginPath();
  ctx.ellipse(0, -8.4, 8, 5.8, 0, 0, TAU);
  ctx.fill();

  // 尖耳
  ctx.fillStyle = GREEN_D;
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(s * 4, -21);
    ctx.lineTo(s * 9.5, -26);
    ctx.lineTo(s * 9.5, -18.5);
    ctx.closePath();
    ctx.fill();
  }

  // 眼睛
  const look = (e.dir || 1) * 1.6;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-4.6, -15.6, 4.3, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(4.6, -15.6, 4.3, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#22301A';
  ctx.beginPath();
  ctx.arc(-4.6 + look, -15.3, 2.1, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(4.6 + look, -15.3, 2.1, 0, TAU);
  ctx.fill();

  // 凶眉
  ctx.strokeStyle = GREEN_D;
  ctx.lineWidth = 1.9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-8.4, -20.8);
  ctx.lineTo(-2.6, -18.3);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(8.4, -20.8);
  ctx.lineTo(2.6, -18.3);
  ctx.stroke();

  // 嘴和小牙
  ctx.strokeStyle = '#27351A';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, -9.6, 3.8, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-1.6, -6.6);
  ctx.lineTo(0.1, -3.2);
  ctx.lineTo(1.8, -6.6);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawFlyer(ctx, e, t, cam) {
  const cx = e.x + e.w / 2 - cam;
  const cy = e.y + e.h / 2;
  const dead = e.dead;
  const k = dead ? clamp(e.deathT / 0.26, 0, 1) : 1;

  ctx.save();
  ctx.translate(cx, cy);
  if (dead) {
    ctx.globalAlpha = k;
    ctx.scale(1 + (1 - k) * 0.4, Math.max(0.2, k));
  }
  const flip = (e.facing || 1) >= 0 ? 1 : -1;
  ctx.scale(flip, 1);

  // 翅膀
  const flap = Math.sin(e.t * 15) * 8;
  for (const s of [-1, 1]) {
    ctx.save();
    ctx.scale(s, 1);
    ctx.fillStyle = '#6E45AC';
    ctx.beginPath();
    ctx.moveTo(2, -3);
    ctx.quadraticCurveTo(12, -15 + flap, 21, -7 + flap * 0.85);
    ctx.quadraticCurveTo(14, 0 + flap * 0.4, 4, 3);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#4A2C7A';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  // 身体
  ctx.fillStyle = '#7B4BB5';
  ctx.beginPath();
  ctx.ellipse(0, 0, 8.5, 8, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.fillStyle = '#9C6FD6';
  ctx.beginPath();
  ctx.ellipse(0, 2.6, 5, 4, 0, 0, TAU);
  ctx.fill();

  // 耳朵
  ctx.fillStyle = '#5B3A90';
  ctx.beginPath();
  ctx.moveTo(-5.5, -6);
  ctx.lineTo(-8, -13.5);
  ctx.lineTo(-1, -8.6);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(5.5, -6);
  ctx.lineTo(8, -13.5);
  ctx.lineTo(1, -8.6);
  ctx.closePath();
  ctx.fill();

  // 眼睛
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-3.2, -1.4, 3.1, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(3.2, -1.4, 3.1, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#2A1444';
  ctx.beginPath();
  ctx.arc(-3.2 + flip * 0.3, -1.1, 1.55, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(3.2 + flip * 0.3, -1.1, 1.55, 0, TAU);
  ctx.fill();

  // 小尖牙
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-1.9, 3.4);
  ctx.lineTo(-1, 6.4);
  ctx.lineTo(-0.1, 3.4);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0.5, 3.4);
  ctx.lineTo(1.4, 6.4);
  ctx.lineTo(2.3, 3.4);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawPeach(ctx, e, t, cam) {
  const cx = e.x + e.w / 2 - cam;
  const cy = e.y + e.h / 2 + Math.sin(e.t * 3) * 3;
  const s = 1 + Math.sin(e.t * 4) * 0.05;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.fillStyle = 'rgba(255,190,205,0.30)';
  ctx.beginPath();
  ctx.arc(0, 0, 15, 0, TAU);
  ctx.fill();
  const g = ctx.createRadialGradient(-3, -4, 1, 0, 0, 11);
  g.addColorStop(0, '#FFE3E7');
  g.addColorStop(0.45, '#FF9AA9');
  g.addColorStop(1, '#F2607C');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, -9);
  ctx.bezierCurveTo(10.5, -10, 12, 3, 0, 10.5);
  ctx.bezierCurveTo(-12, 3, -10.5, -10, 0, -9);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(200,60,90,0.40)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, -7);
  ctx.quadraticCurveTo(-2.2, 0, 0, 8.5);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.beginPath();
  ctx.ellipse(-3.6, -3.6, 2.2, 3.3, -0.5, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#4FA83C';
  ctx.beginPath();
  ctx.moveTo(0, -9);
  ctx.quadraticCurveTo(6, -16, 12.5, -12);
  ctx.quadraticCurveTo(6.5, -9, 0, -9);
  ctx.closePath();
  ctx.fill();
  // 描边
  ctx.strokeStyle = 'rgba(140,50,70,0.55)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, -9);
  ctx.bezierCurveTo(10.5, -10, 12, 3, 0, 10.5);
  ctx.bezierCurveTo(-12, 3, -10.5, -10, 0, -9);
  ctx.stroke();
  // 星芒
  sparkle(ctx, 8, -10 + Math.sin(e.t * 5) * 1.5, 3.2, 'rgba(255,255,255,0.9)');
  ctx.restore();
}

function drawJade(ctx, e, t, cam) {
  const cx = e.x + e.w / 2 - cam;
  const cy = e.y + e.h / 2 + Math.sin(e.t * 2.6) * 3.6;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.sin(e.t * 1.8) * 0.35);
  ctx.shadowColor = '#7BF1E2';
  ctx.shadowBlur = 13;
  ctx.fillStyle = '#5FE3D8';
  ctx.beginPath();
  ctx.moveTo(0, -11.5);
  ctx.lineTo(9.2, 0);
  ctx.lineTo(0, 11.5);
  ctx.lineTo(-9.2, 0);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(230,255,252,0.92)';
  ctx.beginPath();
  ctx.moveTo(0, -7.2);
  ctx.lineTo(5.6, 0);
  ctx.lineTo(0, 7.2);
  ctx.lineTo(-5.6, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2FB8C6';
  ctx.beginPath();
  ctx.moveTo(0, -3.6);
  ctx.lineTo(2.8, 0);
  ctx.lineTo(0, 3.6);
  ctx.lineTo(-2.8, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawHeartPickup(ctx, e, t, cam) {
  const cx = e.x + e.w / 2 - cam;
  const cy = e.y + e.h / 2 + Math.sin(e.t * 3.4) * 3;
  const s = 1 + Math.sin(e.t * 6) * 0.07;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.fillStyle = 'rgba(255,120,150,0.26)';
  ctx.beginPath();
  ctx.arc(0, 0, 15, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#FF5C7A';
  ctx.beginPath();
  ctx.moveTo(0, 8.5);
  ctx.bezierCurveTo(-12.5, -1, -7.5, -12, 0, -5.5);
  ctx.bezierCurveTo(7.5, -12, 12.5, -1, 0, 8.5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.78)';
  ctx.beginPath();
  ctx.ellipse(-3.6, -3.2, 1.8, 2.4, -0.4, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawCrate(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y;
  const shake = Math.sin(e.t * 2.2) * 0.6;
  ctx.save();
  ctx.translate(x + 14, y + 14);
  ctx.rotate(shake * 0.008);
  ctx.translate(-14, -14);
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  rr(ctx, 2, 4, 28, 27, 4);
  ctx.fill();
  ctx.fillStyle = '#C68B4E';
  rr(ctx, 0, 0, 28, 28, 4);
  ctx.fill();
  ctx.fillStyle = '#E3B273';
  rr(ctx, 2.5, 2.5, 23, 5, 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(96,58,24,0.55)';
  ctx.lineWidth = 1.8;
  rr(ctx, 1, 1, 26, 26, 4);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(2.5, 14);
  ctx.lineTo(25.5, 14);
  ctx.moveTo(14, 2.5);
  ctx.lineTo(14, 25.5);
  ctx.stroke();
  ctx.fillStyle = '#7E4F20';
  for (const [px, py] of [[4, 4], [24, 4], [4, 24], [24, 24]]) {
    ctx.beginPath();
    ctx.arc(px, py, 1.4, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

function drawCheckpoint(ctx, e, t, cam) {
  const x = e.x - cam;
  const baseY = e.y + e.h;
  const poleX = x + 8;

  ctx.fillStyle = '#8E8577';
  rr(ctx, poleX - 10, baseY - 8, 22, 9, 3.5);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.2)';
  rr(ctx, poleX - 10, baseY - 8, 22, 3, 2);
  ctx.fill();

  ctx.fillStyle = '#8A5A2E';
  rr(ctx, poleX - 2.2, e.y + 2, 4.4, e.h - 8, 2);
  ctx.fill();
  ctx.fillStyle = '#B07C45';
  rr(ctx, poleX - 2, e.y + 2, 1.6, e.h - 8, 1);
  ctx.fill();

  if (e.active) {
    ctx.save();
    ctx.globalAlpha = 0.22 + Math.sin(e.t * 4) * 0.07;
    ctx.fillStyle = '#FFD54A';
    ctx.beginPath();
    ctx.arc(poleX, e.y + 18, 28, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  ctx.fillStyle = e.active ? '#FFD54A' : '#C9B48E';
  ctx.beginPath();
  ctx.arc(poleX, e.y + 1, 4.4, 0, TAU);
  ctx.fill();

  const wave = Math.sin(e.t * 5) * 3;
  ctx.fillStyle = e.active ? '#E5484D' : '#9AA0A6';
  ctx.beginPath();
  ctx.moveTo(poleX + 2, e.y + 6);
  ctx.quadraticCurveTo(poleX + 16, e.y + 8 + wave, poleX + 29, e.y + 14 + wave);
  ctx.quadraticCurveTo(poleX + 16, e.y + 21 - wave * 0.5, poleX + 2, e.y + 25);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = e.active ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.moveTo(poleX + 2, e.y + 6);
  ctx.quadraticCurveTo(poleX + 14, e.y + 8 + wave, poleX + 24, e.y + 12 + wave);
  ctx.quadraticCurveTo(poleX + 14, e.y + 10 + wave, poleX + 2, e.y + 10);
  ctx.closePath();
  ctx.fill();

  if (e.active) {
    // 金色小星
    for (let i = 0; i < 3; i++) {
      const ph = (e.t * 0.7 + i / 3) % 1;
      const sx = poleX + 6 + i * 9 + Math.sin(e.t * 2 + i) * 4;
      const sy = e.y + 8 - ph * 30;
      ctx.globalAlpha = (1 - ph) * 0.9;
      ctx.fillStyle = '#FFF3B0';
      ctx.beginPath();
      ctx.arc(sx, sy, 2, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}

function drawSign(ctx, e, t, cam) {
  const x = e.x - cam;
  const baseY = e.y;
  const wave = Math.sin(t * 2 + e.tx) * 0.6;

  ctx.fillStyle = '#8A5A2E';
  rr(ctx, x - 2.6, baseY - 40, 5.2, 40, 2);
  ctx.fill();

  const label = typeof e.text === 'string' ? e.text : tr(e.text);
  const lines = label.split('\n');
  ctx.font = `600 12.5px ${FONT}`;
  let tw = 0;
  for (const ln of lines) tw = Math.max(tw, ctx.measureText(ln).width);
  tw = Math.min(tw, 300);
  const bw = tw + 20;
  const lh = 16;
  const bh = 14 + lines.length * lh;
  const bx = x - bw / 2;
  const by = baseY - 42 - bh + wave;

  ctx.fillStyle = 'rgba(0,0,0,0.20)';
  rr(ctx, bx + 2, by + 3, bw, bh, 5);
  ctx.fill();
  ctx.fillStyle = '#F4DDB4';
  rr(ctx, bx, by, bw, bh, 5);
  ctx.fill();
  ctx.strokeStyle = '#A9763C';
  ctx.lineWidth = 2;
  rr(ctx, bx + 1, by + 1, bw - 2, bh - 2, 4);
  ctx.stroke();

  ctx.fillStyle = '#4A2F1A';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  lines.forEach((ln, k) => {
    ctx.fillText(ln, x, by + 8 + k * lh + lh / 2, bw - 12);
  });
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

function drawGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w, h = e.h;
  if (x > W + 160 || x + w < -160) return;
  const cx = x + w / 2;

  /* 洞内金光 */
  const ig = ctx.createRadialGradient(cx, y + h * 0.62, 4, cx, y + h * 0.62, w * 0.75);
  ig.addColorStop(0, 'rgba(255,240,180,0.98)');
  ig.addColorStop(0.35, 'rgba(196,150,80,0.92)');
  ig.addColorStop(0.75, 'rgba(92,66,44,0.95)');
  ig.addColorStop(1, 'rgba(48,34,24,0.96)');
  ctx.fillStyle = ig;
  ctx.beginPath();
  ctx.moveTo(x + 12, y + h + 2);
  ctx.lineTo(x + 12, y + 66);
  ctx.quadraticCurveTo(cx, y + 2, x + w - 12, y + 66);
  ctx.lineTo(x + w - 12, y + h + 2);
  ctx.closePath();
  ctx.fill();

  /* 水帘 */
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + 12, y + h + 2);
  ctx.lineTo(x + 12, y + 66);
  ctx.quadraticCurveTo(cx, y + 2, x + w - 12, y + 66);
  ctx.lineTo(x + w - 12, y + h + 2);
  ctx.closePath();
  ctx.clip();
  const wg = ctx.createLinearGradient(0, y + 30, 0, y + h);
  wg.addColorStop(0, 'rgba(196,236,255,0.55)');
  wg.addColorStop(0.55, 'rgba(140,206,240,0.46)');
  wg.addColorStop(1, 'rgba(210,242,255,0.62)');
  ctx.fillStyle = wg;
  ctx.fillRect(x + 6, y + 10, w - 12, h);
  for (let i = 0; i < 16; i++) {
    const lx = x + 14 + (i * (w - 28)) / 15;
    const ph = (t * 0.85 + i * 0.29) % 1;
    const wob = Math.sin(t * 3 + i * 0.8) * 1.8;
    const y0 = y + 26 + ph * 70;
    ctx.strokeStyle = `rgba(255,255,255,${0.34 + 0.5 * (1 - ph)})`;
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(lx + wob, y0);
    ctx.lineTo(lx + wob * 1.4, y0 + 56);
    ctx.stroke();
  }
  // 顶部垂落的水帘亮边
  ctx.strokeStyle = 'rgba(255,255,255,0.8)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 14, y + 62);
  ctx.quadraticCurveTo(cx, y + 2, x + w - 14, y + 62);
  ctx.stroke();
  ctx.restore();

  /* 洞口岩石拱门 */
  ctx.save();
  ctx.lineWidth = 13;
  ctx.strokeStyle = '#7A6455';
  ctx.beginPath();
  ctx.moveTo(x + 5, y + h);
  ctx.lineTo(x + 5, y + 66);
  ctx.quadraticCurveTo(cx, y - 14, x + w - 5, y + 66);
  ctx.lineTo(x + w - 5, y + h);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.moveTo(x + 2, y + 60);
  ctx.quadraticCurveTo(cx, y - 22, x + w - 2, y + 60);
  ctx.stroke();
  ctx.restore();

  /* 两盏红灯笼 */
  for (const lx of [x + 16, x + w - 16]) {
    const swayL = Math.sin(t * 2 + lx) * 2.5;
    ctx.strokeStyle = 'rgba(50,34,20,0.8)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(lx, y + 44);
    ctx.lineTo(lx + swayL, y + 58);
    ctx.stroke();
    const lg = ctx.createRadialGradient(lx + swayL, y + 68, 2, lx + swayL, y + 68, 22);
    lg.addColorStop(0, 'rgba(255,170,90,0.55)');
    lg.addColorStop(1, 'rgba(255,170,90,0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.arc(lx + swayL, y + 68, 22, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#E23C42';
    ctx.beginPath();
    ctx.ellipse(lx + swayL, y + 68, 7, 9, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = '#FFD24A';
    ctx.fillRect(lx + swayL - 3.5, y + 57, 7, 2.5);
    ctx.fillRect(lx + swayL - 3.5, y + 76, 7, 2.5);
  }

  /* 洞口青苔 */
  ctx.fillStyle = '#4E9E56';
  for (let i = 0; i < 8; i++) {
    const k = i / 7;
    const mx = x + 8 + k * (w - 16);
    const my = y + 62 - Math.sin(k * Math.PI) * 46;
    ctx.beginPath();
    ctx.arc(mx, my, 5 + Math.sin(i * 2.1) * 2, 0, TAU);
    ctx.fill();
  }

  /* 底部水花 */
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.6 + i * 0.2) % 1;
    ctx.globalAlpha = (1 - ph) * 0.5;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(cx - 34 + i * 17, y + h - 4 - ph * 12, 9 + ph * 8, 4 + ph * 3, 0, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  /* 匾额文字 */
  ctx.save();
  const glabel = trs('goal.label');
  ctx.font = `800 ${getLang() === 'en' ? 17 : 22}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const ty = y - 26 + Math.sin(t * 2) * 3;
  ctx.lineWidth = 5;
  ctx.strokeStyle = 'rgba(60,34,10,0.72)';
  ctx.strokeText(glabel, cx, ty);
  const tg = ctx.createLinearGradient(0, ty - 14, 0, ty + 14);
  tg.addColorStop(0, '#FFF3B0');
  tg.addColorStop(0.5, '#FFD34D');
  tg.addColorStop(1, '#E8A020');
  ctx.fillStyle = tg;
  ctx.fillText(glabel, cx, ty);
  ctx.restore();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  /* 门口光点 */
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.5 + i * 0.2) % 1;
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.7;
    ctx.fillStyle = '#FFF6C8';
    ctx.beginPath();
    ctx.arc(cx + Math.sin(t * 1.4 + i * 2) * 26, y + h - 30 - ph * 90, 2.2, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawMover(ctx, m, t, cam) {
  const x = m.x - cam, y = m.y, w = m.w, h = m.h;
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  rr(ctx, x + 2, y + 5, w, h, 7);
  ctx.fill();
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#FFFFFF');
  g.addColorStop(1, '#C9E4F5');
  ctx.fillStyle = g;
  rr(ctx, x, y, w, h, 7);
  ctx.fill();
  ctx.fillStyle = 'rgba(150,200,232,0.5)';
  rr(ctx, x + 6, y + h - 5, w - 12, 4, 2);
  ctx.fill();
  const n = Math.max(2, Math.round(w / 34));
  ctx.fillStyle = '#FFFFFF';
  for (let i = 0; i < n; i++) {
    const px = x + ((i + 0.5) * w) / n;
    ctx.beginPath();
    ctx.arc(px, y + 2, 7, 0, TAU);
    ctx.fill();
  }
}

function drawNpc(ctx, e, t, cam, world) {
  const x = e.x - cam, y = e.y;
  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.ellipse(x, y + 1, 12, 4, 0, 0, TAU);
  ctx.fill();
  ctx.restore();

  if (e.variant === 'ghost') drawGhostArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'oxhead') drawOxHeadArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'horseface') drawHorseFaceArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'yama') drawYamaArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'taibai') drawTaibaiArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'officer') drawStableOfficerArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'juling') drawJulingArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'nezha') drawNezhaArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'litianwang') drawLiTianwangArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'tudigong') drawTudigongArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'fairy') drawFairyArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'chijiao') drawChijiaoArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'erlang') drawErlangArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'laozi') drawLaoziArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'rulai') drawRulaiArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant && e.variant.startsWith('king_')) drawDemonKingArt(ctx, x, y, t, e.seed * 6, e.variant.slice(5));
  else if (DRAGON_PAL[e.variant]) drawDragonKingArt(ctx, x, y, t, e.seed * 6, DRAGON_PAL[e.variant]);
  else if (e.variant === 'turtle') drawTurtleArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'woodcutter') drawWoodcutterArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'sage') drawSageArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'elder') drawElderArt(ctx, x, y, t, e.seed * 6);
  else if (e.variant === 'tudi') drawTudiArt(ctx, x, y, t, e.seed * 6);
  else drawKidArt(ctx, x, y, 1, t, e.seed * 6, e.variant === 'kid_cheer');

  // 玩家靠近时说话
  const p = world.player;
  const d = Math.hypot((p.x + p.w / 2) - x, (p.y + p.h / 2) - y);
  const near = d < 110 && !p.dead;
  e.bubble = near ? Math.min(1, (e.bubble || 0) + 0.12) : Math.max(0, (e.bubble || 0) - 0.1);
  if (e.bubble > 0.02 && e.lines) {
    drawSpeechBubble(ctx, x, y - 46, tr(e.lines), e.bubble);
  }
}

function drawPopups(ctx, world) {
  ctx.save();
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const f of world.popups) {
    const k = 1 - f.t / f.life;
    ctx.globalAlpha = Math.min(1, k * 1.7);
    const x = f.x - world.cam.x, y = f.y;
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(46,26,10,0.75)';
    ctx.strokeText(f.text, x, y);
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, x, y);
  }
  ctx.restore();
}


export { drawPlayer, drawWalker, drawFlyer, drawPeach, drawJade, drawHeartPickup, drawCrate, drawCheckpoint, drawSign, drawGoal, drawMover, drawNpc, drawPopups };

/* ---------- 妖术光波（术士型小妖放出的弹）与术士法珠 ---------- */
export function drawBolt(ctx, e, t, cam) {
  const cx = e.x + e.w / 2 - cam, cy = e.y + e.h / 2;
  const pulse = 0.8 + Math.sin(t * 14 + e.x * 0.05) * 0.2;
  const k = e.dead ? Math.max(0, 1 - e.deathT / 0.22) : 1;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  // 外晕（更大更亮，保证一眼看出是法术弹）
  const rr0 = 34 * pulse * k;
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr0);
  g.addColorStop(0, 'rgba(255,255,255,0.98)');
  g.addColorStop(0.28, 'rgba(214,170,255,0.92)');
  g.addColorStop(0.62, 'rgba(148,96,236,0.55)');
  g.addColorStop(1, 'rgba(96,54,190,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(cx, cy, rr0, 0, Math.PI * 2); ctx.fill();
  // 拖尾（往运动方向的反侧拉长，两层）
  ctx.globalAlpha = 0.62 * k;
  ctx.fillStyle = '#B69BFF';
  ctx.beginPath(); ctx.ellipse(cx - e.dir * 22, cy, 26, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 0.35 * k;
  ctx.beginPath(); ctx.ellipse(cx - e.dir * 38, cy, 24, 4.5, 0, 0, Math.PI * 2); ctx.fill();
  // 白芯 + 描边
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = k;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(cx, cy, 8.4 * pulse, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(64,28,120,0.85)';
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(cx, cy, 8.4 * pulse, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

export function drawCasterOrb(ctx, e, t, cam) {
  if (!e.ranged) return;
  const bx = e.x + e.w / 2 - cam;
  const by = e.y + e.h * 0.42;
  const pulse = 0.75 + Math.sin(t * 6 + e.x) * 0.25;
  ctx.save();
  // 身上的紫气光环：一眼看出「这只是会施法的」
  ctx.globalCompositeOperation = 'lighter';
  const g0 = ctx.createRadialGradient(bx, by, 2, bx, by, 34);
  g0.addColorStop(0, 'rgba(214,168,255,0.55)');
  g0.addColorStop(0.55, 'rgba(158,102,240,0.32)');
  g0.addColorStop(1, 'rgba(120,70,210,0)');
  ctx.fillStyle = g0;
  ctx.beginPath(); ctx.arc(bx, by, 34, 0, Math.PI * 2); ctx.fill();
  // 头顶法珠
  const ox = bx + e.dir * 8, oy = e.y - 13 + Math.sin(t * 3.2 + e.x) * 2.5;
  const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, 16 * pulse);
  g.addColorStop(0, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.42, 'rgba(198,150,255,0.85)');
  g.addColorStop(1, 'rgba(140,90,220,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(ox, oy, 16 * pulse, 0, Math.PI * 2); ctx.fill();
  // 环绕的小火星
  ctx.fillStyle = 'rgba(240,225,255,0.9)';
  for (let i = 0; i < 3; i++) {
    const a = t * 2.2 + i * 2.09;
    ctx.globalAlpha = 0.55 + 0.35 * Math.sin(a * 2);
    ctx.beginPath(); ctx.arc(ox + Math.cos(a) * 11, oy + Math.sin(a) * 5, 1.7, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
