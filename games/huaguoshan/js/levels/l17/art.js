// ============================================================
//  levels/l17/art.js —— 6-2 · 五行山（theme: palm，基于 heaven 派生）
//  背景叠加「如来五指」远柱 / 终点如来掌心（goalKind: palm）
//  两幕：掌中世界 · 五行山压顶
// ============================================================
import { art as HV } from '../l10/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawRulaiArt } from '../../art/people.js';

/* ---------------- 背景：天边五根肉红柱（如来五指） ---------------- */
function drawPalmBg(ctx, t, camX) {
  HV.drawBackground(ctx, t, camX);
  // 极远处五根柱子（视差极小，暗示 "天边五柱"）
  ctx.save();
  const off = -camX * 0.02;
  for (let i = 0; i < 5; i++) {
    const bx = 150 + i * 160 + off;
    const bxw = ((bx % 1400) + 1400) % 1400 - 100;
    const hgt = 150 + (i === 2 ? 40 : i === 1 || i === 3 ? 20 : 0);
    const g = ctx.createLinearGradient(0, 300 - hgt, 0, 330);
    g.addColorStop(0, 'rgba(240,170,150,0.42)');
    g.addColorStop(1, 'rgba(230,140,130,0.14)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(bxw - 34, 340);
    ctx.quadraticCurveTo(bxw - 32, 330 - hgt, bxw, 330 - hgt);
    ctx.quadraticCurveTo(bxw + 32, 330 - hgt, bxw + 34, 340);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 终点：如来掌心（goalKind: palm） ---------------- */
function drawPalmGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 320 || x + w < -320) return;
  const cx = x + w / 2, by = y + h;

  // 掌心（金色巨掌从云中伸出，五指张开朝上）
  ctx.save();
  // 云
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  for (let i = 0; i < 5; i++) ctx.beginPath(), ctx.arc(cx - 120 + i * 60, by + 10, 40, 0, TAU), ctx.fill();

  // 手掌（肉金渐变）
  const pg = ctx.createLinearGradient(cx - 130, by - 150, cx + 130, by);
  pg.addColorStop(0, '#FFE2C4');
  pg.addColorStop(0.5, '#F6C49A');
  pg.addColorStop(1, '#D89A70');
  // 掌根（手腕）
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.moveTo(cx - 70, by + 8);
  ctx.quadraticCurveTo(cx - 92, by - 60, cx - 100, by - 110);
  ctx.quadraticCurveTo(cx - 40, by - 140, cx + 40, by - 140);
  ctx.quadraticCurveTo(cx + 92, by - 110, cx + 70, by + 8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 五指（拇指 + 四指，扇形）
  const FINGERS = [
    { bx: -100, ang: -0.62, len: 92, wd: 24 },   // 拇指
    { bx: -74, ang: -0.14, len: 120, wd: 22 },
    { bx: -34, ang: -0.04, len: 140, wd: 23 },
    { bx: 8, ang: 0.04, len: 132, wd: 22 },
    { bx: 46, ang: 0.16, len: 108, wd: 20 },
  ];
  for (const f of FINGERS) {
    ctx.save();
    ctx.translate(cx + f.bx, by - 128);
    ctx.rotate(f.ang + Math.sin(t * 1.1 + f.bx) * 0.012);
    const fg = ctx.createLinearGradient(-f.wd, 0, f.wd, -f.len);
    fg.addColorStop(0, '#FFDDBE');
    fg.addColorStop(1, '#E8A878');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(-f.wd, 6);
    ctx.lineTo(-f.wd * 0.9, -f.len + f.wd);
    ctx.quadraticCurveTo(0, -f.len - 8, f.wd * 0.9, -f.len + f.wd);
    ctx.lineTo(f.wd, 6);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
    // 指节纹
    ctx.strokeStyle = 'rgba(160,100,70,0.45)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-f.wd + 4, -f.len * 0.42); ctx.lineTo(f.wd - 4, -f.len * 0.42); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-f.wd + 4, -f.len * 0.68); ctx.lineTo(f.wd - 4, -f.len * 0.68); ctx.stroke();
    ctx.restore();
  }
  // 掌心纹（「卍」+ 掌纹）
  ctx.strokeStyle = 'rgba(170,110,70,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 54, by - 100); ctx.quadraticCurveTo(cx, by - 66, cx + 54, by - 96);
  ctx.moveTo(cx - 40, by - 52); ctx.quadraticCurveTo(cx, by - 30, cx + 42, by - 54);
  ctx.stroke();
  ctx.fillStyle = 'rgba(200,60,50,0.85)';
  ctx.font = `800 34px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('卍', cx, by - 84);
  ctx.restore();

  // 佛光
  const gl = ctx.createRadialGradient(cx, by - 150, 10, cx, by - 150, 240);
  gl.addColorStop(0, `rgba(255,244,200,${0.45 + Math.sin(t * 2.2) * 0.1})`);
  gl.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 260, by - 400, 520, 420);
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.42 + i * 0.0625) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, cx - 120 + (i * 41) % 240, by - 20 - ph * 280, 2.4 + (i % 3), '#FFF2C8');
    ctx.restore();
  }
}

function drawEntities(ctx, world, t) {
  const palm = world.level && world.level.goalKind === 'palm';
  if (!palm) { HV.drawEntities(ctx, world, t); return; }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  HV.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 320 || e.x > cam + W + 320) continue;
    drawPalmGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：掌中世界 ---------------- */
function scenePalmWorld(ctx, t, prog) {
  // 云海天边
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#FFE6C8');
  g.addColorStop(0.45, '#FFD2A8');
  g.addColorStop(0.8, '#E8A882');
  g.addColorStop(1, '#7A4A3A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 云
  ctx.fillStyle = 'rgba(255,252,244,0.9)';
  for (let i = 0; i < 12; i++) {
    const cx = ((i * 133 + t * 6) % (W + 200)) - 100;
    ctx.beginPath();
    ctx.arc(cx, 452 + (i % 3) * 14, 52, 0, TAU);
    ctx.arc(cx + 52, 462 + (i % 3) * 14, 40, 0, TAU);
    ctx.fill();
  }

  // 远处的五根肉红大柱（如来五指）
  for (let i = 0; i < 5; i++) {
    const bx = 150 + i * 180;
    const hgt = 230 + (i === 2 ? 70 : (i === 1 || i === 3) ? 36 : 0);
    const fg = ctx.createLinearGradient(bx - 40, 0, bx + 40, 0);
    fg.addColorStop(0, '#E8A074');
    fg.addColorStop(0.5, '#FFD3AE');
    fg.addColorStop(1, '#D08A62');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(bx - 40, 440);
    ctx.quadraticCurveTo(bx - 38, 440 - hgt, bx, 440 - hgt);
    ctx.quadraticCurveTo(bx + 38, 440 - hgt, bx + 40, 440);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(120,70,50,0.55)'; ctx.lineWidth = 2; ctx.stroke();
    // 指节
    ctx.strokeStyle = 'rgba(150,90,64,0.5)'; ctx.lineWidth = 2;
    for (let k = 1; k <= 2; k++) {
      const yy = 440 - hgt * (0.35 + k * 0.22);
      ctx.beginPath(); ctx.moveTo(bx - 34, yy); ctx.quadraticCurveTo(bx, yy + 10, bx + 34, yy); ctx.stroke();
    }
  }

  // 悟空的筋斗云（飞行轨迹 + 云 + 悟空）
  const flyX = 300 + Math.sin(t * 0.9) * 120 + t * 20 % 60;
  const flyY = 260 + Math.sin(t * 1.6) * 26;
  // 云
  ctx.fillStyle = 'rgba(255,255,255,0.96)';
  ctx.beginPath();
  ctx.arc(flyX - 34, flyY + 34, 20, 0, TAU);
  ctx.arc(flyX, flyY + 26, 26, 0, TAU);
  ctx.arc(flyX + 36, flyY + 34, 20, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(150,170,200,0.6)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 拖尾
  ctx.strokeStyle = 'rgba(255,255,255,0.6)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(flyX - 60, flyY + 44);
  ctx.quadraticCurveTo(flyX - 150, flyY + 70 + Math.sin(t * 3) * 8, flyX - 230, flyY + 52);
  ctx.stroke();
  // 悟空
  ctx.save();
  ctx.translate(flyX, flyY + 26);
  ctx.scale(2.3, 2.3);
  ctx.translate(0, -22);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: false, attackT: -1, forceAng: -1, form: { armor: true, staff: true, cloud: true } }), t);
  ctx.restore();

  // 如来（右下，摊开手掌，微笑）
  ctx.save();
  ctx.translate(842, 420); ctx.scale(2.3, 2.3);
  drawRulaiArt(ctx, 0, 0, t, 0.4);
  ctx.restore();
  const hg = ctx.createRadialGradient(842, 300, 10, 842, 300, 200);
  hg.addColorStop(0, `rgba(255,244,190,${0.5 + Math.sin(t * 2) * 0.1})`);
  hg.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = hg;
  ctx.fillRect(640, 100, 400, 400);

  // 金屑
  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.3 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, 40 + ((i * 149) % (W - 80)) + Math.sin(t + i) * 12, 20 + ph * 340, 2.2 + (i % 3), '#FFF2C0');
    ctx.restore();
  }
}

/* ---------------- 结局幕：五行山压顶 ---------------- */
function sceneFiveMounts(ctx, t, prog) {
  // 山峦暮色
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#3A4A7A');
  g.addColorStop(0.4, '#7A6A9A');
  g.addColorStop(0.75, '#D89A7A');
  g.addColorStop(1, '#3A2A24');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 云（左上如来手 + 佛光）
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.ellipse(190 + i * 26, 178 + Math.sin(t * 1.3 + i) * 4, 48, 22, 0, 0, TAU);
    ctx.fill();
  }
  ctx.save();
  ctx.translate(200, 176); ctx.scale(1.15, 1.15);
  drawRulaiArt(ctx, 0, 0, t, 0.3);
  ctx.restore();
  const hg = ctx.createRadialGradient(200, 90, 10, 200, 90, 220);
  hg.addColorStop(0, `rgba(255,244,190,${0.42 + Math.sin(t * 2) * 0.1})`);
  hg.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = hg;
  ctx.fillRect(0, 0, 440, 420);
  // 掌影：自天而降押住山顶的大手轮廓（极淡）
  ctx.save();
  ctx.globalAlpha = 0.28;
  ctx.fillStyle = '#FFE2C4';
  for (let i = 0; i < 5; i++) {
    const fx = 470 + i * 72;
    const hh = i === 2 ? 150 : i === 1 || i === 3 ? 132 : 112;
    ctx.beginPath();
    ctx.moveTo(fx - 24, 150);
    ctx.quadraticCurveTo(fx - 22, 150 - hh, fx, 150 - hh);
    ctx.quadraticCurveTo(fx + 22, 150 - hh, fx + 24, 150);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#FFE2C4';
  ctx.beginPath(); ctx.ellipse(614, 150, 150, 46, 0, 0, TAU); ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(0, -80);

  // 五行山（五座山峰连成一体，青灰带苔）
  const bg = ctx.createLinearGradient(0, 120, 0, 470);
  bg.addColorStop(0, '#5A6A72');
  bg.addColorStop(0.6, '#3A4A52');
  bg.addColorStop(1, '#26323A');
  ctx.fillStyle = bg;
  const PEAKS = [[180, 250], [390, 300], [600, 330], [816, 288], [980, 240]];
  ctx.beginPath();
  ctx.moveTo(40, 470);
  for (const [px, ph] of PEAKS) {
    ctx.quadraticCurveTo(px - 120, 470 - ph * 0.35, px, 470 - ph);
    ctx.quadraticCurveTo(px + 120, 470 - ph * 0.35, px + 110, 470);
  }
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 山纹 + 苔
  ctx.strokeStyle = 'rgba(180,200,200,0.35)'; ctx.lineWidth = 2;
  for (const [px, ph] of PEAKS) {
    ctx.beginPath(); ctx.moveTo(px - 40, 470 - ph * 0.5); ctx.quadraticCurveTo(px, 470 - ph * 0.72, px + 44, 470 - ph * 0.46); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(110,170,110,0.5)';
  for (const [px, ph] of PEAKS) {
    ctx.beginPath(); ctx.ellipse(px + 18, 470 - ph + 16, 30, 10, 0.1, 0, TAU); ctx.fill();
  }

  // 六字真言金帖（贴在山顶，金光）
  const sx2 = 600, sy2 = 176;
  ctx.save();
  ctx.translate(sx2, sy2);
  ctx.rotate(-0.06 + Math.sin(t * 1.4) * 0.02);
  // 贴帖的两道朱砂印边（说明是贴在石上的）
  ctx.strokeStyle = 'rgba(200,60,50,0.55)'; ctx.lineWidth = 3;
  ctx.strokeRect(-86, -26, 172, 52);
  oRR(ctx, -78, -22, 156, 44, 5, '#FFE9A8', '#B8742E', 2.4);
  ctx.fillStyle = '#B3322C';
  ctx.font = `800 20px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('唵 嘛 呢 叭 咪 吽', 0, 2);
  ctx.restore();
  const sg = ctx.createRadialGradient(sx2, sy2, 6, sx2, sy2, 180);
  sg.addColorStop(0, `rgba(255,240,180,${0.55 + Math.sin(t * 3) * 0.15})`);
  sg.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(sx2 - 190, sy2 - 190, 380, 380);

  // 悟空（山脚石缝里只露个头 + 一只手，金光眼 → 不服）
  const wx = 600, wy = 402;
  ctx.save();
  ctx.translate(wx, wy);
  // 石缝洞口（黑）
  ctx.fillStyle = 'rgba(12,16,20,0.95)';
  ctx.beginPath(); ctx.ellipse(0, -32, 46, 44, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#5E6A72'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, -32, 46, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.translate(wx, wy);
  ctx.scale(1.9, 1.9);
  sph(ctx, 0, -18, 15, 14, '#FFE0BE', '#E8BC92', '#B8875E', INK, 1.6);
  // 头箍
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, -26, 15, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
  // 眼（金光）
  ctx.fillStyle = '#FFF2B0';
  ctx.beginPath(); ctx.arc(-5.4, -18, 3.4, 0, TAU); ctx.arc(5.4, -18, 3.4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.arc(-5.4, -18, 1.7, 0, TAU); ctx.arc(5.4, -18, 1.7, 0, TAU); ctx.fill();
  // 嘴（咬牙）
  ctx.strokeStyle = '#8A3A2A'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-5, -8); ctx.quadraticCurveTo(0, -10, 5, -8); ctx.stroke();
  // 伸出的手
  ctx.fillStyle = '#FFE0BE';
  ctx.beginPath(); ctx.ellipse(24, -4, 7, 5.4, -0.3, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.restore();
  // 眼金光
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const sd of [-1, 1]) {
    const rg = ctx.createLinearGradient(wx + sd * 10, 366, wx + sd * 70, 362);
    rg.addColorStop(0, `rgba(255,244,180,${0.85})`);
    rg.addColorStop(1, 'rgba(255,210,90,0)');
    ctx.strokeStyle = rg; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(wx + sd * 10, 366); ctx.lineTo(wx + sd * 70, 362); ctx.stroke();
  }
  ctx.restore();

  // 山脚碎石 + 草
  ctx.fillStyle = '#26323A';
  ctx.fillRect(0, 468, W, H - 468);
  ctx.fillStyle = 'rgba(110,170,110,0.6)';
  for (let i = 0; i < 12; i++) {
    const gx = 30 + i * 88;
    ctx.beginPath(); ctx.ellipse(gx, 470, 18, 6, 0, 0, TAU); ctx.fill();
  }

  ctx.restore();   // 上移结束

  // 落尘
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.4 + i * 0.1) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.5;
    ctx.fillStyle = '#D8C8B8';
    ctx.beginPath();
    ctx.arc(60 + ((i * 149) % (W - 120)), 240 + ph * 220, 3 + (i % 3), 0, TAU);
    ctx.fill();
    ctx.restore();
  }
}

export const art = {
  ...HV,
  name: 'palm',
  staticTiles: true,
  drawBackground: drawPalmBg,
  drawEntities,
  scenes: {
    ...HV.scenes,
    palmWorld: scenePalmWorld,
    fiveMounts: sceneFiveMounts,
  },
};
