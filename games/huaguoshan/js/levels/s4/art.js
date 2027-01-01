// ============================================================
//  levels/s4/art.js —— 支线 4 · 水陆大会（theme: shuilu，基于 changan 派生）
//  长安城内建水陆道场：佛幡/香炉/经幢；终点「三层法坛」（goalKind: altar）
//  两幕：玄奘登坛说法 / 观音赠宝·御弟三藏
// ============================================================
import { art as CH } from '../s1/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 背景：道场佛幡 + 香火气 ---------------- */
function drawShuiluBg(ctx, t, camX) {
  CH.drawBackground(ctx, t, camX);
  // 佛光暖调（法会祥光）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(255,236,186,0.34)');
  g.addColorStop(0.5, 'rgba(255,222,150,0.16)');
  g.addColorStop(1, 'rgba(140,90,40,0.2)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 竖幡（五色幢幡，随风，视差 0.7）
  const FLAGS = ['#D8342C', '#E8A028', '#3E8A6A', '#3A6AA8', '#8A4EA8'];
  for (let i = 0; i < 9; i++) {
    const fx = ((i * 142 - camX * 0.7) % (W + 200) + W + 200) % (W + 200) - 100;
    const sway = Math.sin(t * 1.3 + i * 0.9) * 10;
    ctx.save();
    ctx.translate(fx, 0);
    // 幡杆
    ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 120); ctx.stroke();
    // 幡身（长条）
    ctx.beginPath();
    ctx.moveTo(-16, 110);
    ctx.quadraticCurveTo(-10 + sway, 190, -14 + sway * 1.4, 268);
    ctx.quadraticCurveTo(0 + sway * 1.5, 300, 14 + sway * 1.4, 268);
    ctx.quadraticCurveTo(10 + sway, 190, 16, 110);
    ctx.closePath();
    ctx.fillStyle = FLAGS[i % FLAGS.length];
    ctx.globalAlpha = 0.86;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 2; ctx.stroke();
    // 幡上金字（轮/莲 simplified）
    ctx.fillStyle = 'rgba(255,240,190,0.9)';
    ctx.beginPath(); ctx.arc(sway * 0.6, 170, 8, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(sway * 1.1, 220, 6, 0, TAU); ctx.fill();
    ctx.restore();
  }

  // 香烟（细长上升的烟柱）
  for (let i = 0; i < 6; i++) {
    const px = ((i * 233 - camX * 0.5) % (W + 160) + W + 160) % (W + 160) - 80;
    ctx.strokeStyle = `rgba(226,230,240,${0.16 + Math.sin(t * 1.2 + i) * 0.05})`;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(px, 430);
    ctx.bezierCurveTo(px + Math.sin(t * 0.9 + i) * 26, 340, px - Math.sin(t * 0.9 + i) * 26, 250, px + Math.sin(t + i) * 18, 150);
    ctx.stroke();
  }
}

/* ---------------- 终点：三层法坛（goalKind: altar） ---------------- */
function drawAltarGoal(ctx, e, t, cam, world) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 360 || x + w < -360) return;
  const cx = x + w / 2, by = y + h;

  // 三层坛台
  const TIERS = [[150, 40], [110, 40], [74, 38]];
  let ty = by;
  for (const [hw, th] of TIERS) {
    ctx.fillStyle = '#E4DAC4';
    ctx.fillRect(cx - hw, ty - th, hw * 2, th);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.strokeRect(cx - hw, ty - th, hw * 2, th);
    ctx.fillStyle = '#C8A050';
    ctx.fillRect(cx - hw, ty - th - 6, hw * 2, 6);
    ctx.strokeRect(cx - hw, ty - th - 6, hw * 2, 6);
    // 栏
    for (let i = 0; i <= 8; i++) {
      const px = cx - hw + (i * hw * 2) / 8;
      ctx.strokeStyle = '#B09660'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(px, ty - th - 6); ctx.lineTo(px, ty - th - 22); ctx.stroke();
    }
    ctx.strokeStyle = '#C8A050'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - hw, ty - th - 24); ctx.lineTo(cx + hw, ty - th - 24); ctx.stroke();
    ty -= th + 6;
  }
  const topY = ty;

  // 坛顶：莲花台 + 经案 + 香炉
  ctx.save();
  ctx.translate(cx, topY);
  // 莲台
  ctx.fillStyle = '#F6C0CE';
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 14, 0);
    ctx.quadraticCurveTo(i * 14 - 6, -18, i * 14 + 8 * Math.sign(i || 1), -22);
    ctx.quadraticCurveTo(i * 14 + 12, -9, i * 14, 0);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(150,80,110,0.55)'; ctx.lineWidth = 1.2; ctx.stroke();
  // 经案
  ctx.fillStyle = '#8A4A2A';
  ctx.fillRect(-46, -52, 92, 12);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
  ctx.strokeRect(-46, -52, 92, 12);
  // 经卷（摊开）
  oRR(ctx, -22, -64, 20, 14, 2, '#FBF3DA', '#8A6A3A', 1.4);
  oRR(ctx, 2, -64, 20, 14, 2, '#FBF3DA', '#8A6A3A', 1.4);
  // 香炉（三炷香 + 烟）
  ctx.fillStyle = '#7A5A2A';
  ctx.beginPath();
  ctx.moveTo(-56, -8); ctx.quadraticCurveTo(-64, -34, -46, -40);
  ctx.lineTo(-24, -40); ctx.quadraticCurveTo(-6, -34, -14, -8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  for (const dx of [-44, -36, -28]) {
    ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(dx, -40); ctx.lineTo(dx, -62); ctx.stroke();
    ctx.fillStyle = '#FFD166';
    ctx.beginPath(); ctx.arc(dx, -63, 2.4, 0, TAU); ctx.fill();
    // 烟
    ctx.strokeStyle = 'rgba(230,234,244,0.35)'; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(dx, -66);
    ctx.bezierCurveTo(dx + Math.sin(t * 1.5 + dx) * 14, -110, dx - Math.sin(t * 1.5 + dx) * 14, -150, dx + Math.sin(t + dx) * 10, -190);
    ctx.stroke();
  }
  ctx.restore();

  // 背后大佛光 + 佛幢
  const gl = ctx.createRadialGradient(cx, topY - 120, 10, cx, topY - 120, 250);
  gl.addColorStop(0, `rgba(255,246,200,${0.42 + Math.sin(t * 2) * 0.1})`);
  gl.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 270, topY - 380, 540, 440);
  // 匾「水陆大会」
  oRR(ctx, cx - 84, topY - 250, 168, 40, 5, '#1E2A4A', '#E8C45A', 2.6);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('水 陆 大 会', cx, topY - 230);
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.4 + i * 0.0555) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.9;
    sparkle(ctx, cx - 120 + (i * 43) % 240, topY - 30 - ph * 220, 2.4 + (i % 3), i % 2 ? '#FFF2C8' : '#FFE8A0');
    ctx.restore();
  }
}

function drawEntities(ctx, world, t) {
  const altar = world.level && world.level.goalKind === 'altar';
  if (!altar) { CH.drawEntities(ctx, world, t); return; }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  CH.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 360 || e.x > cam + W + 360) continue;
    drawAltarGoal(ctx, e, t, cam, world);
  }
}

/* ---------------- 配角小像（scene 用） ---------------- */
function drawDisciple(ctx, x, y, t, s = 1.6, robe = '#C8A050', pray = true) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.8 + x * 0.02) * 0.7);
  ctx.fillStyle = robe;
  ctx.beginPath();
  ctx.moveTo(-9, 0); ctx.quadraticCurveTo(-11, -30, -5, -38);
  ctx.lineTo(5, -38); ctx.quadraticCurveTo(11, -30, 9, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  // 袈裟斜披
  ctx.fillStyle = 'rgba(200,54,46,0.9)';
  ctx.beginPath();
  ctx.moveTo(-5, -38); ctx.lineTo(9, 0); ctx.lineTo(3, 0); ctx.lineTo(-7, -32);
  ctx.closePath(); ctx.fill();
  if (pray) {
    // 合十双手
    ctx.fillStyle = '#FFE9D2';
    ctx.beginPath(); ctx.ellipse(0, -26, 4.2, 6.6, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
  } else {
    // 手捧经卷
    oRR(ctx, -9, -26, 18, 7, 2, '#FBF3DA', '#8A6A3A', 1.2);
  }
  sph(ctx, 0, -46, 8.4, 8.6, '#FFE9D2', '#F4CFB0', '#D0A184', INK, 1.3);
  ctx.fillStyle = '#8A4A2A';
  ctx.beginPath();
  ctx.moveTo(-8.6, -50); ctx.quadraticCurveTo(0, -60, 8.6, -50);
  ctx.lineTo(7, -47); ctx.lineTo(-7, -47); ctx.closePath(); ctx.fill();
  // 诵经张口（微动）
  ctx.fillStyle = '#3A2420';
  ctx.beginPath();
  ctx.ellipse(0, -41, 1.8, 1.2 + Math.abs(Math.sin(t * 5 + x)) * 0.8, 0, 0, TAU);
  ctx.fill();
  ctx.restore();
}

/* ---------------- 序幕：水陆大会 · 玄奘登坛 ---------------- */
function sceneAssembly(ctx, t, prog) {
  // 道场（金红肃穆）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E2A4E');
  g.addColorStop(0.36, '#4A4266');
  g.addColorStop(0.68, '#C89A5E');
  g.addColorStop(1, '#2A1E18');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 远景大殿檐
  ctx.fillStyle = 'rgba(30,26,50,0.9)';
  ctx.fillRect(0, 300, W, 180);
  ctx.beginPath();
  ctx.moveTo(-40, 306); ctx.quadraticCurveTo(W / 2, 232, W + 40, 306);
  ctx.lineTo(W + 10, 326); ctx.lineTo(-10, 326); ctx.closePath(); ctx.fill();

  // 地面
  ctx.fillStyle = '#3A2A20';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#523A2A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 法坛（三层，简化）
  const cx = 512;
  const TIERS = [[190, 40], [140, 40], [96, 38]];
  let ty = 470;
  for (const [hw, th] of TIERS) {
    ctx.fillStyle = '#E4DAC4';
    ctx.fillRect(cx - hw, ty - th, hw * 2, th);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.strokeRect(cx - hw, ty - th, hw * 2, th);
    ctx.fillStyle = '#C8A050';
    ctx.fillRect(cx - hw, ty - th - 5, hw * 2, 5);
    ty -= th + 5;
  }
  const topY = ty;
  // 坛上莲座 + 玄奘（放大，披锦襕袈裟执锡杖）
  ctx.save();
  ctx.translate(cx, topY + 2);
  ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(0.9, 0.9);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 玄奘身后大佛光
  const bg = ctx.createRadialGradient(cx, topY - 70, 10, cx, topY - 70, 190);
  bg.addColorStop(0, `rgba(255,246,200,${0.5 + Math.sin(t * 1.8) * 0.1})`);
  bg.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = bg;
  ctx.fillRect(cx - 200, topY - 260, 400, 320);

  // 坛侧香炉（香烟的源头，摆在第二层坛上，不被玄奘遮住）
  ctx.save();
  ctx.translate(cx - 150, 470 - 40 - 5 + 2);
  ctx.fillStyle = '#7A5A2A';
  ctx.beginPath();
  ctx.moveTo(-30, 0); ctx.quadraticCurveTo(-36, -20, -22, -26);
  ctx.lineTo(22, -26); ctx.quadraticCurveTo(36, -20, 30, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  for (const dx of [-14, 0, 14]) {
    ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(dx, -26); ctx.lineTo(dx, -44); ctx.stroke();
    ctx.fillStyle = '#FFD166';
    ctx.beginPath(); ctx.arc(dx, -45, 2.2, 0, TAU); ctx.fill();
  }
  ctx.restore();

  // 僧众：三排（远排小、近排大），合十/捧卷诵经
  for (let row = 0; row < 3; row++) {
    const sc = 1.9 + row * 0.36;
    const yy = 436 + row * 20;
    const step = 66 + row * 10;
    const n = 8;
    for (let i = 0; i < n; i++) {
      const leftX = cx - 232 - row * 40 - i * step;
      const rightX = cx + 232 + row * 40 + i * step;
      const robe = (i + row) % 2 ? '#C8A050' : '#B4703A';
      if (leftX > 20) drawDisciple(ctx, leftX, yy, t, sc, robe, (i + row) % 3 !== 0);
      if (rightX < W - 20) drawDisciple(ctx, rightX, yy, t, sc, robe, (i + row) % 3 !== 0);
    }
  }

  // 幡（左右各两幅，带旗杆）
  for (const [fx, col] of [[74, '#D8342C'], [950, '#3A6AA8']]) {
    const sway = Math.sin(t * 1.4 + fx) * 8;
    // 旗杆
    ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(fx, 60); ctx.lineTo(fx, 470); ctx.stroke();
    ctx.fillStyle = '#C8A050';
    ctx.beginPath(); ctx.arc(fx, 56, 6, 0, TAU); ctx.fill();
    // 幡身
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(fx - 22, 150);
    ctx.quadraticCurveTo(fx - 30 + sway, 250, fx - 26 + sway * 1.3, 336);
    ctx.quadraticCurveTo(fx - 8 + sway * 1.4, 360, fx + 6 + sway * 1.3, 336);
    ctx.quadraticCurveTo(fx + 4 + sway, 250, fx + 22, 150);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 2.4; ctx.stroke();
    // 幡上经文（竖排小字）
    ctx.fillStyle = 'rgba(255,240,190,0.9)';
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.arc(fx - 4 + sway * 0.4, 176 + i * 34, 5, 0, TAU);
      ctx.fill();
    }
  }
  // 香烟（自坛顶香炉升起）
  for (const sx of [cx - 162, cx - 150, cx - 138]) {
    ctx.strokeStyle = 'rgba(232,238,248,0.4)'; ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(sx, 470 - 66);
    ctx.bezierCurveTo(sx + Math.sin(t * 1.4 + sx) * 22, 470 - 150, sx - Math.sin(t * 1.4 + sx) * 22, 470 - 230, sx + Math.sin(t + sx) * 14, 470 - 290);
    ctx.stroke();
  }

  ctx.restore();

  // 天花乱坠
  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.34 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    if (i % 3 === 0) {
      // 花瓣
      ctx.translate(30 + ((i * 149) % (W - 60)), 20 + ph * 320);
      ctx.rotate(t * 2 + i);
      ctx.fillStyle = '#FFD8E2';
      ctx.beginPath(); ctx.ellipse(0, 0, 6, 3, 0, 0, TAU); ctx.fill();
    } else {
      sparkle(ctx, 30 + ((i * 149) % (W - 60)), 20 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF2C8' : '#FFE8A0');
    }
    ctx.restore();
  }
}

/* ---------------- 结局幕：观音赠宝 · 御弟三藏 ---------------- */
function sceneGiving(ctx, t, prog) {
  // 长安城 + 佛光天降
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A2A5E');
  g.addColorStop(0.34, '#5E4A88');
  g.addColorStop(0.66, '#E8C07A');
  g.addColorStop(1, '#2E2018');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 天光柱（自云端降在玄奘身上）
  ctx.save();
  const lg = ctx.createLinearGradient(0, 0, 0, 470);
  lg.addColorStop(0, 'rgba(255,248,214,0)');
  lg.addColorStop(0.35, `rgba(255,246,200,${0.42 + Math.sin(t * 1.6) * 0.1})`);
  lg.addColorStop(1, 'rgba(255,232,170,0.5)');
  ctx.fillStyle = lg;
  ctx.beginPath();
  ctx.moveTo(420, 0); ctx.lineTo(600, 0); ctx.lineTo(660, 470); ctx.lineTo(360, 470);
  ctx.closePath(); ctx.fill();
  ctx.restore();

  // 地面
  ctx.fillStyle = '#34261E';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#4C382A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 云（观音脚下）
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  for (const [dx, r] of [[-70, 30], [0, 40], [70, 30]]) {
    ctx.beginPath(); ctx.arc(770 + dx, 236, r, 0, TAU); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(150,160,200,0.5)'; ctx.lineWidth = 1.6; ctx.stroke();

  // 观音（云上，手持锦襕袈裟与锡杖，佛光）
  const bg2 = ctx.createRadialGradient(770, 180, 16, 770, 180, 210);
  bg2.addColorStop(0, `rgba(255,248,208,${0.55 + Math.sin(t * 2) * 0.12})`);
  bg2.addColorStop(1, 'rgba(255,224,150,0)');
  ctx.fillStyle = bg2;
  ctx.fillRect(560, -30, 420, 420);
  ctx.save();
  ctx.translate(770, 214);
  ctx.scale(2.7, 2.7);
  const pg = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pg.hero = { body: 'guanyin' };
  drawHeroBody(ctx, pg, t);
  ctx.restore();
  // 锦襕袈裟（悬在玄奘上方，红光）
  ctx.save();
  ctx.translate(626, 300);
  ctx.rotate(0.1 + Math.sin(t * 1.4) * 0.04);
  ctx.beginPath();
  ctx.moveTo(-34, 0); ctx.quadraticCurveTo(-40, -40, -17, -52);
  ctx.lineTo(17, -52); ctx.quadraticCurveTo(40, -40, 34, 0);
  ctx.closePath();
  const kg = ctx.createLinearGradient(-34, -52, 34, 0);
  kg.addColorStop(0, '#E04A34'); kg.addColorStop(1, '#9E2620');
  ctx.fillStyle = kg; ctx.fill();
  ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = 'rgba(242,206,110,0.95)'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-44, -44 + i * 10); ctx.lineTo(44, -44 + i * 10); ctx.stroke(); }
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-32 + i * 14, -56); ctx.lineTo(-32 + i * 14, 4); ctx.stroke(); }
  ctx.restore();
  ctx.restore();

  // 玄奘（中，披袈裟，仰接）
  ctx.save();
  ctx.translate(512, 470);
  ctx.scale(2.7, 2.7);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 唐王（左，拱手相送，御弟）
  ctx.save();
  ctx.translate(250, 470);
  ctx.scale(2.5, 2.5);
  const pi = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pi.hero = { body: 'taizong' };
  pi.noSword = true;
  drawHeroBody(ctx, pi, t);
  ctx.restore();
  // 圣旨（「御弟三藏」）
  ctx.save();
  ctx.translate(310, 300);
  ctx.rotate(-0.08);
  oRR(ctx, -68, -20, 136, 40, 4, '#FBF3DA', '#B8742E', 2.2);
  oRR(ctx, -78, -22, 12, 44, 3, '#C8A050', INK, 1.2);
  oRR(ctx, 66, -22, 12, 44, 3, '#C8A050', INK, 1.2);
  ctx.fillStyle = '#8A2E28';
  ctx.font = `700 17px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('御弟三藏', 0, 0);
  ctx.restore();

  // 百官剪影 + 幡
  for (const bx of [120, 170, 890, 940]) {
    ctx.save();
    ctx.translate(bx, 470);
    ctx.fillStyle = 'rgba(20,18,32,0.85)';
    ctx.beginPath(); ctx.ellipse(0, -30, 11, 16, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -52, 9, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(20,18,32,0.85)';
    ctx.fillRect(-10, -56, 20, 4);
    ctx.restore();
  }

  ctx.restore();

  // 金屑 + 花瓣
  for (let i = 0; i < 28; i++) {
    const ph = (t * 0.34 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    if (i % 3 === 0) {
      ctx.translate(30 + ((i * 149) % (W - 60)), 16 + ph * 320);
      ctx.rotate(t * 2 + i);
      ctx.fillStyle = '#FFD8E2';
      ctx.beginPath(); ctx.ellipse(0, 0, 6, 3, 0, 0, TAU); ctx.fill();
    } else {
      sparkle(ctx, 30 + ((i * 149) % (W - 60)), 16 + ph * 330, 2.4 + (i % 3), i % 2 ? '#FFF2C8' : '#FFE8A0');
    }
    ctx.restore();
  }
}

export const art = {
  ...CH,
  name: 'shuilu',
  staticTiles: true,
  drawBackground: drawShuiluBg,
  drawEntities,
  scenes: {
    ...CH.scenes,
    assembly: sceneAssembly,
    giving: sceneGiving,
  },
};
