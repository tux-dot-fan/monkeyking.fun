// ============================================================
//  levels/l18/art.js —— 7-1 · 两界山（theme: liangjie，基于 huaguo 派生）
//  秋色（枫叶/暖雾）/ 终点「压帖的石山」（goalKind: sealrock）
//  两幕：唐僧西行 · 揭帖出山（石裂猴出）
// ============================================================
import { art as HG } from '../l8/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 秋色滤镜（在 huaguo 背景上叠暖色 + 落叶） ---------------- */
function drawAutumnBg(ctx, t, camX) {
  HG.drawBackground(ctx, t, camX);
  // 秋色覆盖：暖橙 + 轻微紫灰（把春天的绿压成金秋）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(255,178,84,0.34)');
  g.addColorStop(0.5, 'rgba(255,150,60,0.26)');
  g.addColorStop(1, 'rgba(120,70,40,0.34)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远处金色雾带
  const mg = ctx.createLinearGradient(0, 300, 0, 470);
  mg.addColorStop(0, 'rgba(255,214,150,0)');
  mg.addColorStop(0.6, 'rgba(255,208,140,0.28)');
  mg.addColorStop(1, 'rgba(255,190,120,0)');
  ctx.fillStyle = mg;
  ctx.fillRect(0, 300, W, 170);
  // 飘落的枫叶（视差）
  for (let i = 0; i < 26; i++) {
    const seed = i * 137.5;
    const x = ((seed * 7.3 - camX * 0.35 + Math.sin(t * 0.9 + i) * 30) % (W + 80) + W + 80) % (W + 80) - 40;
    const y = ((seed * 3.1 + t * (26 + (i % 5) * 9)) % (H + 40)) - 20;
    const a = t * 1.6 + i;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.sin(a) * 0.9 + i);
    ctx.globalAlpha = 0.55 + (i % 3) * 0.15;
    ctx.fillStyle = i % 3 === 0 ? '#E8642E' : i % 3 === 1 ? '#F2A03A' : '#C8362E';
    ctx.beginPath();
    ctx.ellipse(0, 0, 5.4, 2.6, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 终点：压帖的石山（五行山残形 + 金帖） ---------------- */
function drawSealRockGoal(ctx, e, t, cam, world) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 340 || x + w < -340) return;
  const cx = x + w / 2, by = y + h;
  // 是否已揭帖（玩家到达 → 帖飞走）
  const lifted = world.level && world.level.id === 'l18' && world.cleared ? 1 : 0;

  // 石山（一小座五峰山，被压在此）
  const sg = ctx.createLinearGradient(0, by - 220, 0, by);
  sg.addColorStop(0, '#8A7A6A');
  sg.addColorStop(0.6, '#5E5448');
  sg.addColorStop(1, '#3A342C');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.moveTo(cx - 150, by);
  ctx.quadraticCurveTo(cx - 130, by - 120, cx - 70, by - 150);
  ctx.quadraticCurveTo(cx - 40, by - 200, cx, by - 208);
  ctx.quadraticCurveTo(cx + 42, by - 196, cx + 68, by - 148);
  ctx.quadraticCurveTo(cx + 130, by - 118, cx + 150, by);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 苔 / 枫树小枝
  ctx.fillStyle = 'rgba(120,160,90,0.5)';
  ctx.beginPath(); ctx.ellipse(cx - 70, by - 150, 34, 10, 0.1, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx + 74, by - 142, 30, 9, -0.1, 0, TAU); ctx.fill();
  // 石缝（悟空被压处，金光透出）
  const crackA = lifted ? 1 : 0.55;
  ctx.strokeStyle = `rgba(255,224,150,${crackA})`;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx - 6, by - 120); ctx.lineTo(cx + 8, by - 96); ctx.lineTo(cx - 4, by - 74);
  ctx.lineTo(cx + 10, by - 52); ctx.lineTo(cx - 2, by - 30);
  ctx.stroke();
  const cg = ctx.createRadialGradient(cx, by - 80, 4, cx, by - 80, 90);
  cg.addColorStop(0, `rgba(255,236,170,${(0.3 + Math.sin(t * 3) * 0.1) * (lifted ? 1.4 : 0.7)})`);
  cg.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = cg;
  ctx.fillRect(cx - 100, by - 180, 200, 200);

  // 六字金帖（贴在石上，揭帖后飞起旋转）
  const up = lifted ? Math.min(1, (world.relicT || 0)) : 0;
  ctx.save();
  ctx.translate(cx, by - 150 - up * 86);
  ctx.rotate(-0.04 - up * 1.4 + Math.sin(t * 1.3) * 0.02);
  if (up > 0) ctx.globalAlpha = Math.max(0, 1 - up * 0.85);
  oRR(ctx, -80, -24, 160, 48, 5, '#FFE9A8', '#B8742E', 2.6);
  ctx.fillStyle = '#B3322C';
  ctx.font = `800 21px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('唵 嘛 呢 叭 咪 吽', 0, 2);
  ctx.restore();

  // 佛光
  const gl = ctx.createRadialGradient(cx, by - 170, 10, cx, by - 170, 230);
  gl.addColorStop(0, `rgba(255,240,180,${0.3 + Math.sin(t * 2.4) * 0.09})`);
  gl.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 250, by - 400, 500, 420);

  // 揭帖瞬间的光柱
  if (lifted) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const pk = clamp01((world.relicT || 0) / 0.9);
    ctx.globalAlpha = Math.max(0, 1 - pk) * 0.9;
    const bw = 120 * (0.4 + pk * 0.6);
    const bg2 = ctx.createLinearGradient(0, by - 420, 0, by);
    bg2.addColorStop(0, 'rgba(255,246,200,0)');
    bg2.addColorStop(0.4, 'rgba(255,240,170,0.85)');
    bg2.addColorStop(1, 'rgba(255,230,150,0.55)');
    ctx.fillStyle = bg2;
    ctx.beginPath();
    ctx.moveTo(cx - bw, by);
    ctx.lineTo(cx - bw * 0.4, by - 420);
    ctx.lineTo(cx + bw * 0.4, by - 420);
    ctx.lineTo(cx + bw, by);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
}
function clamp01(v) { return Math.max(0, Math.min(1, v)); }

function drawEntities(ctx, world, t) {
  const cam = world.cam.x;
  const seal = world.level && world.level.goalKind === 'sealrock';
  const w0 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: seal ? world.entities.filter((e) => e.kind !== 'goal') : world.entities,
  });
  HG.drawEntities(ctx, w0, t);
  if (!seal) return;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 340 || e.x > cam + W + 340) continue;
    drawSealRockGoal(ctx, e, t, cam, world);
  }
}

/* ---------------- 序幕：唐僧西行 ---------------- */
function sceneWestward(ctx, t, prog) {
  // 长安 → 秋山古道（黄昏）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A3A5E');
  g.addColorStop(0.35, '#7A5A6A');
  g.addColorStop(0.68, '#E8A05A');
  g.addColorStop(1, '#3A281C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 落日
  const sx = 810, sy = 250;
  const sg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 150);
  sg.addColorStop(0, 'rgba(255,236,180,0.95)');
  sg.addColorStop(0.4, 'rgba(255,196,110,0.6)');
  sg.addColorStop(1, 'rgba(255,150,70,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(sx - 170, sy - 170, 340, 340);

  // 远山（层叠）
  const hills = [[0, 430, 520, 120, 'rgba(70,70,100,0.55)'], [300, 450, 420, 150, 'rgba(90,76,96,0.7)'], [700, 460, 460, 130, 'rgba(60,54,78,0.8)']];
  for (const [hx, hy, hw, hh, col] of hills) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(hx - 80, hy + 60);
    ctx.quadraticCurveTo(hx + hw * 0.25, hy - hh, hx + hw * 0.5, hy - hh * 0.6);
    ctx.quadraticCurveTo(hx + hw * 0.8, hy - hh * 0.2, hx + hw + 80, hy + 60);
    ctx.closePath(); ctx.fill();
  }
  // 地面
  ctx.fillStyle = '#3A2A1E';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#503824';
  ctx.fillRect(0, 470, W, 6);

  // 古道（透视石板）
  ctx.fillStyle = 'rgba(200,170,130,0.35)';
  ctx.beginPath();
  ctx.moveTo(380, 470); ctx.lineTo(700, 470); ctx.lineTo(560, 486); ctx.lineTo(500, 486);
  ctx.closePath(); ctx.fill();

  // 枫树（两株）
  for (const [tx2, sc] of [[140, 1.0], [900, 0.86]]) {
    ctx.save();
    ctx.translate(tx2, 470);
    ctx.scale(sc, sc);
    ctx.strokeStyle = '#3A2A1E'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-6, -60, 4, -110); ctx.stroke();
    for (const [dx, dy, r, col] of [[-44, -128, 44, '#C8362E'], [40, -140, 48, '#E8642E'], [0, -168, 52, '#F2A03A'], [-30, -104, 34, '#D8542E'], [30, -104, 32, '#E87A32']]) {
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(dx, dy, r, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  // 唐僧（中左，持锡杖西行，风动袈裟）
  const wx = 470, wy = 470;
  ctx.save();
  ctx.translate(wx, wy);
  ctx.scale(2.9, 2.9);
  const pr = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, runPhase: t * 5, vx: 80 });
  pr.hero = { body: 'tangseng' };
  pr.blink = 0;
  ctx.translate(0, -Math.abs(Math.sin(t * 5)) * 1.2);
  drawHeroBody(ctx, pr, t);
  ctx.restore();

  // 远处：两个小徒弟剪影？—— 此时唐僧孤身（未收徒），只画一只远鸟/云
  // 云带（暖）
  for (let i = 0; i < 4; i++) {
    const cxk = ((i * 300 + t * 8) % (W + 240)) - 120;
    ctx.fillStyle = 'rgba(255,206,150,0.28)';
    ctx.beginPath();
    ctx.ellipse(cxk, 210 + (i % 2) * 34, 120, 18, 0, 0, TAU);
    ctx.fill();
  }

  // 落叶
  for (let i = 0; i < 22; i++) {
    const x = (i * 61 + t * (30 + (i % 4) * 14)) % (W + 60) - 30;
    const y = (i * 97 + t * (40 + (i % 3) * 18)) % (H + 40) - 20;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(t * 2 + i);
    ctx.globalAlpha = 0.75;
    ctx.fillStyle = i % 3 === 0 ? '#E8642E' : i % 3 === 1 ? '#F2A03A' : '#C8362E';
    ctx.beginPath(); ctx.ellipse(0, 0, 6, 3, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 结局幕：揭帖出山 ---------------- */
function sceneUnseal(ctx, t, prog) {
  // 山前（秋色）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A3550');
  g.addColorStop(0.4, '#5A4A5E');
  g.addColorStop(0.72, '#EDB070');
  g.addColorStop(1, '#33261C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 落日
  const sg = ctx.createRadialGradient(300, 300, 10, 300, 300, 190);
  sg.addColorStop(0, 'rgba(255,238,190,0.9)');
  sg.addColorStop(0.45, 'rgba(255,196,110,0.45)');
  sg.addColorStop(1, 'rgba(255,150,70,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(110, 110, 380, 380);

  // 主体整体上移，避开底部文字条
  ctx.save();
  ctx.translate(0, -96);

  // 五行山（五峰，裂开 → 中峰崩开）
  const split = clamp01((t - 0.4) / 1.6);
  const PEAKS = [[200, 230], [390, 270], [600, 300], [812, 262], [980, 220]];
  for (const [i, [px, ph]] of PEAKS.entries()) {
    const isMid = i === 2;
    ctx.save();
    if (isMid) {
      const off = split * 46;
      ctx.translate(px, 470);
      ctx.translate(-off * 0.6, 0);
      ctx.translate(-px, -470);
      ctx.rotate(-split * 0.16);
    }
    const bg = ctx.createLinearGradient(0, 470 - ph, 0, 470);
    bg.addColorStop(0, '#6E6260'); bg.addColorStop(0.6, '#474040'); bg.addColorStop(1, '#2C2624');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(px - 150, 470);
    ctx.quadraticCurveTo(px - 110, 470 - ph * 0.5, px, 470 - ph);
    ctx.quadraticCurveTo(px + 110, 470 - ph * 0.5, px + 150, 470);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    // 山纹
    ctx.strokeStyle = 'rgba(220,210,200,0.25)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(px - 44, 470 - ph * 0.42); ctx.quadraticCurveTo(px, 470 - ph * 0.7, px + 48, 470 - ph * 0.38); ctx.stroke();
    ctx.restore();
  }
  // 中峰裂缝金光（揭帖后爆开）+ 锯齿裂边 + 飞溅碎石
  if (split > 0.02) {
    const wd = 26 + split * 76;
    // 锯齿形裂隙（暗边 + 亮芯）
    const zig = (side) => {
      const pts = [];
      for (let i = 0; i <= 6; i++) {
        const u = i / 6;
        const y0 = 470 - u * 288;
        const x = 600 + side * (wd * (0.3 + u * 0.7)) * (1 - u * 0.55) + Math.sin(i * 2.7 + side) * 12 * (1 - u * 0.4);
        pts.push([x, y0]);
      }
      return pts;
    };
    const L = zig(-1), R = zig(1);
    // 裂口内亮光
    const cg = ctx.createLinearGradient(0, 182, 0, 470);
    cg.addColorStop(0, 'rgba(255,248,210,0.95)');
    cg.addColorStop(0.4, 'rgba(255,226,130,0.92)');
    cg.addColorStop(1, 'rgba(255,196,90,0.75)');
    ctx.fillStyle = cg;
    ctx.globalAlpha = Math.min(1, split * 1.5);
    ctx.beginPath();
    ctx.moveTo(L[0][0], L[0][1]);
    for (const [x, y] of L) ctx.lineTo(x, y);
    for (const [x, y] of R.reverse()) ctx.lineTo(x, y);
    ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;
    // 裂边暗线（让裂口读得出是石头裂开）
    ctx.strokeStyle = 'rgba(24,18,14,0.85)'; ctx.lineWidth = 4;
    for (const side of [L, R]) {
      ctx.beginPath();
      ctx.moveTo(side[0][0], side[0][1]);
      for (const [x, y] of side) ctx.lineTo(x, y);
      ctx.stroke();
    }
    // 飞溅碎石
    for (let i = 0; i < 12; i++) {
      const ph = (t * 0.85 + i * 0.083) % 1;
      const sx2 = 600 + (i % 2 ? 1 : -1) * (30 + (i * 37) % 140) * (0.4 + ph);
      const sy2 = 300 - Math.sin(ph * Math.PI) * (120 + (i % 4) * 40) + ph * 120;
      ctx.save();
      ctx.globalAlpha = (1 - ph) * 0.95;
      ctx.translate(sx2, sy2);
      ctx.rotate(t * 5 + i);
      ctx.fillStyle = '#5E5448';
      ctx.fillRect(-5, -4, 10, 8);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.strokeRect(-5, -4, 10, 8);
      ctx.restore();
    }
  }

  // 金帖（飞上天，旋转）
  const upk = clamp01((t - 0.1) / 1.3);
  ctx.save();
  ctx.translate(600 + upk * 70, 300 - upk * 150);
  ctx.rotate(upk * 0.5 - 0.06 + Math.sin(t * 3) * 0.02);
  ctx.globalAlpha = 1 - upk * 0.3;
  const gl2 = ctx.createRadialGradient(0, 0, 4, 0, 0, 78);
  gl2.addColorStop(0, 'rgba(255,246,190,0.85)');
  gl2.addColorStop(1, 'rgba(255,220,120,0)');
  ctx.fillStyle = gl2;
  ctx.fillRect(-80, -80, 160, 160);
  oRR(ctx, -54, -16, 108, 32, 4, '#FFE9A8', '#B8742E', 2);
  ctx.fillStyle = '#B3322C';
  ctx.font = `800 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('唵嘛呢叭咪吽', 0, 1);
  ctx.restore();
  // 揭帖时帖上一道光（飞升轨迹）
  if (upk > 0.02) {
    ctx.save();
    ctx.globalAlpha = (1 - upk) * 0.7;
    ctx.strokeStyle = '#FFF0B8'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(600, 300); ctx.lineTo(600 + upk * 70, 300 - upk * 150); ctx.stroke();
    ctx.globalAlpha = (1 - upk) * 0.5;
    ctx.strokeStyle = '#FFFDF0'; ctx.lineWidth = 13;
    ctx.beginPath(); ctx.moveTo(600, 300); ctx.lineTo(600 + upk * 70, 300 - upk * 150); ctx.stroke();
    ctx.restore();
  }

  // 唐僧（左，立，仰望）
  ctx.save();
  ctx.translate(236, 470);
  ctx.scale(2.7, 2.7);
  const pr = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pr.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pr, t);
  ctx.restore();

  // 悟空（从裂缝跃出，单膝跪拜，金甲）
  const jk = clamp01((t - 0.9) / 1.1);
  if (jk > 0) {
    const wx = 600, wy = 470;
    ctx.save();
    ctx.translate(wx, wy - 20 - (1 - jk) * 150);
    ctx.scale(2.9, 2.9);
    const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, vx: 0 });
    pm.form = { armor: true, staff: true, cloud: true };
    pm.facing = -1;
    ctx.scale(-1, 1);
    drawMonkeyBody(ctx, pm, t);
    ctx.restore();
    // 落地尘土
    if (jk > 0.86) {
      for (let i = 0; i < 3; i++) {
        const ph = clamp01((t - 1.7) / 0.5);
        ctx.globalAlpha = (1 - ph) * 0.5;
        ctx.strokeStyle = '#E8D8C0';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(wx, wy - 2, 24 + ph * 70 + i * 18, Math.PI, 0); ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
  }

  ctx.restore();   // 上移结束

  // 前景金屑 + 落叶
  for (let i = 0; i < 30; i++) {
    const x = (i * 71 + t * (24 + (i % 4) * 12)) % (W + 60) - 30;
    const y = (i * 103 + t * (36 + (i % 3) * 16)) % (H + 40) - 20;
    ctx.save();
    ctx.globalAlpha = 0.8;
    if (i % 4 === 0) sparkle(ctx, x, y, 3.4, '#FFF2C0');
    else {
      ctx.rotate(t * 2 + i);
      ctx.fillStyle = i % 3 === 0 ? '#E8642E' : i % 3 === 1 ? '#F2A03A' : '#C8362E';
      ctx.beginPath(); ctx.ellipse(x, y, 5.5, 2.8, 0, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
}

export const art = {
  ...HG,
  name: 'liangjie',
  staticTiles: true,
  drawBackground: drawAutumnBg,
  drawEntities,
  scenes: {
    ...HG.scenes,
    westward: sceneWestward,
    unseal: sceneUnseal,
  },
};
