// ============================================================
//  levels/l97/art.js —— 96-1 · 寇员外（theme: kou，基于 l90 yuhua 派生）
//  第96-97回：铜台府地灵县寇员外斋僧一万，圆满送行；夜遭强盗踢死，
//             悟空下地府求地藏王，寇员外还魂增寿
//  终点「万僧斋会」（goalKind: table）
//  两幕：斋僧圆满 / 地府还魂
// ============================================================
import { art as YH } from '../l90/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 寇员外（富态善人，员外巾 + 长袍） ---------------- */
export function drawKou(ctx, x, y, t, s = 2.4, alive = true) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.2) * 1.0);
  // 员外袍（藏青，福纹）
  const rg = ctx.createLinearGradient(0, -52, 0, 0);
  rg.addColorStop(0, '#3E5A7A'); rg.addColorStop(0.6, '#26384E'); rg.addColorStop(1, '#101C28');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-18, 0); ctx.quadraticCurveTo(-22, -36, -11, -50);
  ctx.lineTo(11, -50); ctx.quadraticCurveTo(22, -36, 18, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 团寿纹
  ctx.strokeStyle = 'rgba(232,196,90,0.75)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -28, 8, 0, TAU); ctx.stroke();
  // 圆脸
  sph(ctx, 0, -58, 10.5, 10, '#FFE8D2', '#F6D4B8', '#D2A98A', INK, 1.5);
  // 员外巾（方形帽）
  ctx.fillStyle = '#1E2A38';
  ctx.beginPath();
  ctx.moveTo(-13, -66); ctx.lineTo(-10, -78); ctx.lineTo(10, -78); ctx.lineTo(13, -66);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#C8A040';
  ctx.fillRect(-13, -67, 26, 3.4);
  // 八字须 + 眼
  ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-6, -58); ctx.quadraticCurveTo(-3, -55, -0.6, -58);
  ctx.moveTo(6, -58); ctx.quadraticCurveTo(3, -55, 0.6, -58);
  ctx.stroke();
  if (alive) {
    ctx.fillStyle = '#2A2018';
    ctx.beginPath(); ctx.arc(-3.6, -60, 1.7, 0, TAU); ctx.arc(3.6, -60, 1.7, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#B8503A'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, -51, 4, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  } else {
    // 亡故/还魂：闭目
    ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-6, -60); ctx.lineTo(-2, -60);
    ctx.moveTo(2, -60); ctx.lineTo(6, -60);
    ctx.stroke();
    // 魂气（淡青）
    for (let i = 0; i < 3; i++) {
      const ph = (t * 0.6 + i * 0.33) % 1;
      ctx.fillStyle = `rgba(180,230,255,${0.4 * (1 - ph)})`;
      ctx.beginPath(); ctx.arc(-8 + i * 8, -88 - ph * 34, 6 + ph * 8, 0, TAU); ctx.fill();
    }
  }
  ctx.restore();
}

/* ---------------- 斋僧筵（长桌 + 饭食 + 万僧牌） ---------------- */
export function drawFeast(ctx, x, y, t, s = 1.5) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 长桌
  ctx.fillStyle = '#7A5630';
  ctx.fillRect(-120, -46, 240, 16);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(-120, -46, 240, 16);
  for (const lx of [-104, 88]) {
    ctx.fillStyle = '#5A3E20';
    ctx.fillRect(lx, -30, 16, 32);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(lx, -30, 16, 32);
  }
  // 桌上供饭（碗、馒头、果）
  for (let i = 0; i < 5; i++) {
    const bx = -86 + i * 42;
    ctx.fillStyle = '#F2EEE2';
    ctx.beginPath(); ctx.ellipse(bx, -52, 14, 6, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    // 馒头
    ctx.fillStyle = '#FFFDF6';
    ctx.beginPath(); ctx.arc(bx, -62, 8, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(150,120,80,0.7)'; ctx.lineWidth = 1.2; ctx.stroke();
    // 热气
    const ph = (t * 0.7 + i * 0.2) % 1;
    ctx.strokeStyle = `rgba(255,250,230,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(bx, -70);
    ctx.quadraticCurveTo(bx + Math.sin(t * 3 + i) * 6, -84 - ph * 14, bx, -96 - ph * 24);
    ctx.stroke();
  }
  // 「万僧斋」牌（桌后）
  oRR(ctx, -70, -140, 140, 38, 5, 'rgba(24,16,10,0.8)', '#E8C45A', 2.2);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 20px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('万僧斋', 0, -121);
  ctx.restore();
}

/* ---------------- 地府判官笔 / 生死簿 ---------------- */
export function drawLedger(ctx, x, y, t, s = 1.6) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.6) * 3); ctx.scale(s, s);
  // 阴光
  const g = ctx.createRadialGradient(0, 0, 6, 0, 0, 80);
  g.addColorStop(0, `rgba(150,220,255,${0.32 + Math.sin(t * 2.2) * 0.1})`);
  g.addColorStop(1, 'rgba(120,200,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, 80, 0, TAU); ctx.fill();
  // 簿（摊开）
  ctx.fillStyle = '#E8E0C8';
  ctx.beginPath();
  ctx.moveTo(-42, -26); ctx.lineTo(0, -34); ctx.lineTo(42, -26);
  ctx.lineTo(42, 24); ctx.lineTo(0, 30); ctx.lineTo(-42, 24);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, 30); ctx.stroke();
  // 行字
  ctx.strokeStyle = 'rgba(60,50,40,0.6)'; ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-34, -16 + i * 10); ctx.lineTo(-8, -18 + i * 10);
    ctx.moveTo(8, -18 + i * 10); ctx.lineTo(34, -16 + i * 10);
    ctx.stroke();
  }
  // 朱笔（批注）
  ctx.save();
  ctx.translate(30, -12); ctx.rotate(-0.6);
  ctx.strokeStyle = '#C8302A'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(30, -18); ctx.stroke();
  ctx.restore();
  ctx.restore();
}

/* ---------------- 背景：铜台府（城墙 + 夜色） ---------------- */
function drawKouBg(ctx, t, camX) {
  YH.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(34,28,44,0.56)');
  g.addColorStop(0.5, 'rgba(84,70,96,0.4)');
  g.addColorStop(1, 'rgba(22,18,26,0.66)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 铜色城台（视差 0.55）
  const ox = ((-camX * 0.55) % 760 + 760) % 760 - 120;
  ctx.save();
  ctx.translate(ox, 0);
  ctx.fillStyle = 'rgba(150,116,72,0.92)';
  ctx.fillRect(0, 250, 760, 220);
  ctx.fillStyle = 'rgba(96,72,40,0.94)';
  ctx.fillRect(0, 232, 760, 22);
  for (let i = 0; i < 14; i++) ctx.fillRect(10 + i * 54, 216, 30, 18);
  // 门额「铜台府」
  ctx.fillStyle = 'rgba(24,16,10,0.85)';
  ctx.fillRect(310, 290, 130, 46);
  ctx.fillStyle = '#E8C45A';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('铜台府', 375, 314);
  ctx.restore();
}

/* ---------------- 终点：万僧斋会（goalKind: table） ---------------- */
function drawTableGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  const gl = ctx.createRadialGradient(cx, by - 260, 40, cx, by - 260, 430);
  gl.addColorStop(0, `rgba(255,246,200,${0.26 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,232,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 440, by - 640, 880, 680);

  // 寇家大门
  ctx.fillStyle = '#6A4A28';
  for (const px of [-190, 190]) {
    ctx.fillRect(cx + px - 20, by - 250, 40, 250);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(cx + px - 20, by - 250, 40, 250);
  }
  ctx.fillStyle = '#3A2814';
  ctx.beginPath();
  ctx.moveTo(cx - 240, by - 250); ctx.quadraticCurveTo(cx, by - 330, cx + 240, by - 250);
  ctx.lineTo(cx + 200, by - 224); ctx.lineTo(cx - 200, by - 224);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 4; ctx.stroke();
  oRR(ctx, cx - 88, by - 300, 176, 44, 6, '#1A1208', '#E8C45A', 2.6);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 21px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('寇 员 外 府', cx, by - 278);

  // 斋僧筵（中）
  drawFeast(ctx, cx, by - 6, t, 1.25);
  // 寇员外（左）
  drawKou(ctx, cx - 250, by - 6, t, 1.9, true);
  // 唐僧（右，合十）
  ctx.save();
  ctx.translate(cx + 220, by - 6); ctx.scale(1.9, 1.9);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 280 + (i * 61) % 560, by - 30 - ph * 460, 2.8 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'table') {
    YH.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  YH.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawTableGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：斋僧圆满 ---------------- */
function sceneFeast(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#221A2A');
  g.addColorStop(0.36, '#3E3044');
  g.addColorStop(0.72, '#B08E5E');
  g.addColorStop(1, '#150F14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#1A1216';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#4A3822';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 斋僧筵（中）
  drawFeast(ctx, 520, 470, t, 1.35);
  // 寇员外（左，合十）
  drawKou(ctx, 250, 470, t, 2.2, true);
  // 唐僧（右）
  ctx.save();
  ctx.translate(820, 470); ctx.scale(2.2, 2.2);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 寇员外话泡
  ctx.save();
  ctx.translate(250, 130);
  oRR(ctx, -160, -34, 320, 68, 14, 'rgba(255,252,238,0.95)', '#8A6A2A', 2.4);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#3E2C08';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('弟子斋僧一万，今日圆满', 0, -12);
  ctx.fillText('送长老西行，了却心愿', 0, 12);
  ctx.restore();
  // 唐僧话泡
  ctx.save();
  ctx.translate(820, 170);
  oRR(ctx, -126, -30, 252, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('员外厚德，必有善报', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#FFF0C0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：地府还魂 ---------------- */
function sceneLedger(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0E1A24');
  g.addColorStop(0.36, '#1E3242');
  g.addColorStop(0.72, '#4A6470');
  g.addColorStop(1, '#0A1016');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 阴光云
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = `rgba(120,190,230,${0.12 + (i % 2) * 0.05})`;
    ctx.beginPath();
    ctx.ellipse(140 + i * 240, 260 + (i % 3) * 44 + Math.sin(t * 0.9 + i) * 8, 140, 32, 0, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#0E1418';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2A3A44';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 生死簿（中上，放大）
  drawLedger(ctx, 520, 300, t, 1.5);
  // 寇员外（右，还魂苏醒，坐起）
  ctx.save();
  ctx.translate(760, 462);
  ctx.rotate(-0.08);
  drawKou(ctx, 0, 0, t, 2.0, true);
  ctx.restore();
  // 悟空（左，举棒打通地府）
  ctx.save();
  ctx.translate(230, 470); ctx.scale(2.3, 2.3);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 1.2) % 1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(230, 140);
  oRR(ctx, -160, -34, 320, 68, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('地藏王，借你生死簿一观！', 0, -12);
  ctx.fillText('寇员外是善人，该还他阳寿', 0, 12);
  ctx.restore();
  // 地府话泡
  ctx.save();
  ctx.translate(700, 150);
  oRR(ctx, -126, -30, 252, 60, 13, 'rgba(220,244,255,0.95)', '#3A6A88', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(220,244,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#123246';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('增寿一纪，放他还魂', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#DCF2FF' : '#FFFFFF');
  }
}

export const art = {
  ...YH,
  name: 'kou',
  staticTiles: true,
  drawBackground: drawKouBg,
  drawEntities,
  scenes: {
    ...YH.scenes,
    feast: sceneFeast,
    ledger: sceneLedger,
  },
};
