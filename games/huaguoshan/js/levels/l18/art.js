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
import { getLang } from '../../i18n.js';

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
/* 名牌 / 气泡 / 牌子 */
function namePlate18(ctx, x, y, zh, en, fs) {
  const size = fs || 14;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(54, ctx.measureText(txt).width + 24);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -13, w, 26, 5, 'rgba(28,20,16,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble18(ctx, x, y, lines2, tailX) {
  ctx.save();
  ctx.font = `700 14px ${FONT}`;
  let w = 0;
  for (const l of lines2) w = Math.max(w, ctx.measureText(l).width);
  w += 30;
  const h = lines2.length * 19 + 20;
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(-w / 2 + 11, -h / 2);
  ctx.lineTo(w / 2 - 11, -h / 2);
  ctx.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + 11);
  ctx.lineTo(w / 2, h / 2 - 11);
  ctx.quadraticCurveTo(w / 2, h / 2, w / 2 - 11, h / 2);
  ctx.lineTo(-w / 2 + 11, h / 2);
  ctx.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - 11);
  ctx.lineTo(-w / 2, -h / 2 + 11);
  ctx.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + 11, -h / 2);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,251,240,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(130,80,40,0.75)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 6, h / 2 + 24); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,251,240,0.94)'; ctx.fill();
  ctx.fillStyle = '#5A2E10';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 16 + i * 19));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

function sceneWestward(ctx, t, prog) {
  /* ---- 黄昏天幕 + 落日 ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A345E');
  g.addColorStop(0.34, '#7A566A');
  g.addColorStop(0.68, '#E8A05A');
  g.addColorStop(1, '#3A281C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const sx = 690, sy = 268;
  const sg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 150);
  sg.addColorStop(0, 'rgba(255,238,186,0.95)');
  sg.addColorStop(0.4, 'rgba(255,196,110,0.55)');
  sg.addColorStop(1, 'rgba(255,150,70,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(sx - 170, sy - 170, 340, 340);

  /* ---- 远山 ---- */
  const hills = [[-60, 470, 460, 150, 'rgba(96,84,116,0.55)'], [330, 486, 400, 190, 'rgba(74,62,94,0.75)'], [700, 486, 420, 140, 'rgba(86,66,84,0.6)']];
  for (const [hx, hy, hw, hh, col] of hills) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(hx - 80, hy + 40);
    ctx.quadraticCurveTo(hx + hw * 0.28, hy - hh, hx + hw * 0.5, hy - hh * 0.62);
    ctx.quadraticCurveTo(hx + hw * 0.8, hy - hh * 0.2, hx + hw + 80, hy + 40);
    ctx.closePath(); ctx.fill();
  }

  /* ---- 地面 / 古道 ---- */
  ctx.fillStyle = '#3A2A1E';
  ctx.fillRect(0, 444, W, H - 444);
  ctx.fillStyle = '#503824';
  ctx.fillRect(0, 444, W, 6);
  ctx.fillStyle = 'rgba(214,186,146,0.4)';
  ctx.beginPath();
  ctx.moveTo(230, 470); ctx.lineTo(430, 470); ctx.lineTo(400, 500); ctx.lineTo(190, 500);
  ctx.closePath(); ctx.fill();

  /* ---- 长安城（左，城楼 + 大雁塔） ---- */
  ctx.save();
  // 城墙
  ctx.fillStyle = '#5E4A52';
  ctx.fillRect(0, 356, 190, 90);
  ctx.fillStyle = '#7A6270';
  for (let i = 0; i < 8; i++) ctx.fillRect(4 + i * 24, 346, 14, 12);
  // 城门
  ctx.fillStyle = '#2A1C22';
  ctx.beginPath();
  ctx.moveTo(70, 446); ctx.lineTo(70, 404); ctx.quadraticCurveTo(100, 380, 130, 404); ctx.lineTo(130, 446);
  ctx.closePath(); ctx.fill();
  // 城楼
  ctx.fillStyle = '#8A2E28';
  ctx.fillRect(46, 314, 108, 34);
  ctx.beginPath();
  ctx.moveTo(24, 314); ctx.quadraticCurveTo(100, 274, 176, 314); ctx.closePath();
  ctx.fillStyle = '#B8872A'; ctx.fill();
  ctx.strokeStyle = 'rgba(70,44,14,0.8)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 塔（大雁塔，远景）
  ctx.fillStyle = '#6A5666';
  for (let i = 0; i < 4; i++) {
    const w2 = 30 - i * 5;
    ctx.fillRect(196 - w2 / 2, 446 - 40 - i * 34, w2, 34);
  }
  ctx.fillStyle = '#C8A050';
  ctx.beginPath(); ctx.moveTo(176, 446 - 176); ctx.lineTo(196, 446 - 196); ctx.lineTo(216, 446 - 176); ctx.closePath(); ctx.fill();
  // 城内屋宇剪影
  ctx.fillStyle = '#4A3A46';
  for (const [bx2, bw, bh] of [[6, 30, 26], [40, 26, 20], [146, 28, 24]]) {
    ctx.fillRect(bx2, 350 - bh, bw, bh);
    ctx.beginPath(); ctx.moveTo(bx2 - 5, 350 - bh); ctx.lineTo(bx2 + bw / 2, 350 - bh - 12); ctx.lineTo(bx2 + bw + 5, 350 - bh); ctx.closePath();
    ctx.fillStyle = '#6A4A44'; ctx.fill();
    ctx.fillStyle = '#4A3A46';
  }
  ctx.restore();
  namePlate18(ctx, 96, 300, '长安', "CHANG'AN", 14);

  /* ---- 观音（左上云端，奉旨寻取经人） ---- */
  ctx.save();
  ctx.fillStyle = 'rgba(255,250,244,0.94)';
  ctx.beginPath();
  ctx.arc(120, 262, 20, 0, TAU); ctx.arc(158, 254, 26, 0, TAU); ctx.arc(196, 262, 20, 0, TAU); ctx.fill();
  ctx.restore();
  const gg = ctx.createRadialGradient(158, 250, 10, 158, 250, 110);
  gg.addColorStop(0, `rgba(200,240,255,${0.4 + Math.sin(t * 2) * 0.1})`);
  gg.addColorStop(1, 'rgba(180,220,255,0)');
  ctx.fillStyle = gg;
  ctx.fillRect(48, 140, 220, 220);
  ctx.save();
  ctx.translate(158, 262 + Math.sin(t * 1.4) * 3);
  ctx.scale(1.28, 1.28);
  const pg2 = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pg2.hero = { body: 'guanyin' };
  pg2.blink = 0;
  drawHeroBody(ctx, pg2, t);
  ctx.restore();
  namePlate18(ctx, 250, 210, '观音菩萨', 'GUANYIN', 13);

  /* ---- 唐僧（中，骑白马西行） ---- */
  const wx = 430, GY = 466;
  // 白马（hero 'dragon' 体）
  ctx.save();
  ctx.translate(330, GY);
  ctx.scale(2.05, 2.05);
  const ph = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, runPhase: t * 5, vx: 90 });
  ph.hero = { body: 'dragon' };
  ph.blink = 0;
  ph.face = 1;
  drawHeroBody(ctx, ph, t);
  ctx.restore();
  namePlate18(ctx, 250, 430, '白龙马', 'WHITE HORSE', 12);
  // 唐僧（骑在马上）
  ctx.save();
  ctx.translate(wx - 62, GY - 56);
  ctx.scale(2.15, 2.15);
  const pr = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pr.hero = { body: 'tangseng' };
  pr.blink = 0;
  drawHeroBody(ctx, pr, t);
  ctx.restore();
  namePlate18(ctx, wx - 30, 300, '唐僧 · 玄奘', 'TANG MONK', 13);
  // 九环锡杖（斜举）
  ctx.save();
  ctx.translate(wx + 6, GY - 66);
  ctx.rotate(0.36 + Math.sin(t * 1.6) * 0.03);
  ctx.strokeStyle = '#C8A050'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 30); ctx.lineTo(0, -92); ctx.stroke();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.ellipse(0, -104, 17, 15, 0, 0, TAU); ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI * 0.9 + i * (Math.PI * 0.6 / 5);
    ctx.beginPath();
    ctx.arc(17 * Math.cos(a) * 0.98, -104 + 15 * Math.sin(a), 4, 0, TAU);
    ctx.strokeStyle = '#FFF0B8'; ctx.lineWidth = 2.2; ctx.stroke();
  }
  ctx.restore();
  namePlate18(ctx, wx + 96, 330, '九环锡杖', 'NINE-RING STAFF', 12);

  /* ---- 一路向西（虚线箭头） ---- */
  ctx.save();
  ctx.strokeStyle = 'rgba(255,246,214,0.9)';
  ctx.lineWidth = 6; ctx.setLineDash([13, 12]); ctx.lineDashOffset = -t * 26; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(486, 392);
  ctx.quadraticCurveTo(600, 348, 700, 392);
  ctx.stroke();
  ctx.setLineDash([]);
  // 箭头
  ctx.beginPath();
  ctx.moveTo(716, 396); ctx.lineTo(674, 372); ctx.lineTo(686, 402); ctx.closePath();
  ctx.fillStyle = 'rgba(255,246,214,0.92)'; ctx.fill();
  ctx.restore();
  namePlate18(ctx, 600, 330, '一路向西', 'WESTWARD', 13);

  /* ---- 两界山 · 五行山（右，石山下金光） ---- */
  ctx.save();
  ctx.translate(886, 444);
  const mg = ctx.createLinearGradient(0, -190, 0, 0);
  mg.addColorStop(0, '#6E7A80'); mg.addColorStop(1, '#333E46');
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.moveTo(-132, 0);
  ctx.quadraticCurveTo(-96, -132, -6, -182);
  ctx.quadraticCurveTo(84, -150, 120, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 山纹
  ctx.strokeStyle = 'rgba(20,26,32,0.25)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-76, -70); ctx.quadraticCurveTo(-6, -96, 62, -64); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-50, -124); ctx.quadraticCurveTo(-4, -140, 40, -120); ctx.stroke();
  // 石缝（金光从缝里透出来）
  ctx.fillStyle = '#141C20';
  ctx.beginPath();
  ctx.moveTo(-28, 0); ctx.quadraticCurveTo(-22, -46, 4, -52); ctx.quadraticCurveTo(30, -46, 36, 0);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  // 金光（从石缝透出）
  const lg = ctx.createLinearGradient(0, 340, 0, 444);
  lg.addColorStop(0, `rgba(255,232,140,${0.1 + Math.sin(t * 3) * 0.06})`);
  lg.addColorStop(1, `rgba(255,236,160,${0.6 + Math.sin(t * 3) * 0.12})`);
  ctx.fillStyle = lg;
  ctx.beginPath();
  ctx.moveTo(846, 444); ctx.lineTo(868, 362); ctx.lineTo(902, 362); ctx.lineTo(926, 444);
  ctx.closePath(); ctx.fill();
  // 石缝里的悟空（只露头 + 手）
  ctx.save();
  ctx.translate(886, 392);
  ctx.scale(1.85, 1.85);
  sph(ctx, 0, -18, 15, 14, '#FFE0BE', '#E8BC92', '#B8875E', INK, 1.5);
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, -26, 15, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
  ctx.fillStyle = '#FFF2B0';
  ctx.beginPath(); ctx.arc(-5.4, -18, 3.2, 0, TAU); ctx.arc(5.4, -18, 3.2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.arc(-5.4, -18, 1.6, 0, TAU); ctx.arc(5.4, -18, 1.6, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#8A3A2A'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(-5, -8); ctx.quadraticCurveTo(0, -10, 5, -8); ctx.stroke();
  ctx.restore();
  namePlate18(ctx, 886, 268, '两界山 · 五行山下', "TWO-WORLDS MOUNT", 13);
  bubble18(ctx, 806, 206, getLang() === 'zh'
    ? ['师父，你怎么', '此时才来！']
    : ['Master! Why are you', 'only here now?'], 872);

  /* ---- 秋树（两株） ---- */
  for (const [tx2, sc] of [[252, 0.8], [1042, 0.72]]) {
    ctx.save();
    ctx.translate(tx2, 470);
    ctx.scale(sc, sc);
    ctx.strokeStyle = '#3A2A1E'; ctx.lineWidth = 13; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-6, -54, 4, -98); ctx.stroke();
    for (const [dx, dy, r, col] of [[-40, -114, 40, '#C8362E'], [38, -124, 44, '#E8642E'], [0, -150, 46, '#F2A03A'], [-28, -92, 30, '#D8542A'], [30, -96, 30, '#E8902A']]) {
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(dx, dy, r, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  /* ---- 云带 ---- */
  for (let i = 0; i < 4; i++) {
    const cxk = ((i * 300 + t * 8) % (W + 240)) - 120;
    ctx.fillStyle = 'rgba(255,206,150,0.22)';
    ctx.beginPath(); ctx.ellipse(cxk, 190 + (i % 2) * 30, 110, 16, 0, 0, TAU); ctx.fill();
  }
  /* ---- 落叶 ---- */
  for (let i = 0; i < 22; i++) {
    const x = (i * 61 + t * (30 + (i % 4) * 14)) % (W + 60) - 30;
    const y = (i * 97 + t * (40 + (i % 3) * 18)) % (H + 40) - 20;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(t * 2 + i);
    ctx.globalAlpha = 0.7;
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
  namePlate18(ctx, 236, 262, '唐僧', 'TANG MONK', 14);

  // 揭下的金帖残片（唐僧手里还拎着）
  ctx.save();
  ctx.translate(300, 356);
  ctx.rotate(-0.16 + Math.sin(t * 1.8) * 0.04);
  oRR(ctx, -40, -14, 80, 28, 4, '#FFE9A8', '#B8742E', 2);
  ctx.fillStyle = '#B3322C';
  ctx.font = `800 12px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('唵嘛呢叭咪吽', 0, 1);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  namePlate18(ctx, 344, 396, '揭下的金帖', 'THE LIFTED SEAL', 12);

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
    // 名牌 + 拜师气泡
    if (jk > 0.5) {
      namePlate18(ctx, 660, 286, '孙悟空', 'SUN WUKONG', 15);
      bubble18(ctx, 782, 250, getLang() === 'zh'
        ? ['师父，弟子有缘，', '今日才得师父到此。']
        : ['Master — by fate', 'you are here at last!'], 706);
      // 「收为徒弟 · 取名孙悟空 · 混名行者」
      namePlate18(ctx, 660, 336, '收为徒弟 · 混名行者', 'NAMED: THE WALKER', 12);
    }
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
