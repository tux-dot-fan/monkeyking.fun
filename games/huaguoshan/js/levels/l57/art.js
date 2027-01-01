// ============================================================
//  levels/l57/art.js —— 50-1 · 金兜山（theme: jindou，基于 l33 pingding 派生）
//  第50回：八戒沙僧穿纳锦背心被绑，独角兕大王擒三人
//  终点「金兜洞」（goalKind: cave）
//  两幕：纳锦背心 / 三僧被擒
// ============================================================
import { art as PD } from '../l33/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 独角兕大王（青牛精） ---------------- */
export function drawDujiao(ctx, x, y, t, s = 2.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.4) * 1.2);
  // 妖袍（墨青 + 金边）
  const rg = ctx.createLinearGradient(0, -50, 0, 0);
  rg.addColorStop(0, '#3E5A66'); rg.addColorStop(0.6, '#24404C'); rg.addColorStop(1, '#12232A');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-17, 0); ctx.quadraticCurveTo(-20, -36, -9, -48);
  ctx.lineTo(9, -48); ctx.quadraticCurveTo(20, -36, 17, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 金边纹
  ctx.strokeStyle = 'rgba(232,196,90,0.65)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-14, -14); ctx.quadraticCurveTo(0, -8, 14, -14); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-16, -30); ctx.quadraticCurveTo(0, -24, 16, -30); ctx.stroke();
  // 牛首
  sph(ctx, 0, -58, 10.6, 11, '#6E8E8A', '#4E706C', '#34504E', INK, 1.5);
  // 鼻口（牛鼻）
  ctx.fillStyle = '#C8D8D0';
  ctx.beginPath(); ctx.ellipse(0, -50, 7.6, 5, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#3A4A48'; ctx.lineWidth = 1.2; ctx.stroke();
  // 鼻孔
  ctx.fillStyle = '#2A3836';
  ctx.beginPath(); ctx.arc(-2.6, -50, 1.4, 0, TAU); ctx.arc(2.6, -50, 1.4, 0, TAU); ctx.fill();
  // 独（单）角：额上一根金角
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-3.4, -68); ctx.quadraticCurveTo(0, -96, 5.4, -70);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.4; ctx.stroke();
  // 双耳
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#4E706C';
    ctx.beginPath(); ctx.ellipse(sd * 12, -64, 5.4, 3.4, sd * 0.5, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  }
  // 眼（黄，凶）
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.ellipse(-4.4, -60, 3.4, 2.6, 0, 0, TAU); ctx.ellipse(4.4, -60, 3.4, 2.6, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1E2A28';
  ctx.beginPath(); ctx.arc(-4.4, -60, 1.4, 0, TAU); ctx.arc(4.4, -60, 1.4, 0, TAU); ctx.fill();
  // 手里兵器（一根点钢枪）
  ctx.strokeStyle = '#8AA8A0'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(22, 4); ctx.lineTo(22, -66); ctx.stroke();
  ctx.fillStyle = '#D8E8E0';
  ctx.beginPath(); ctx.moveTo(18, -66); ctx.lineTo(22, -80); ctx.lineTo(26, -66); ctx.closePath(); ctx.fill();
  ctx.restore();
}

/* ---------------- 纳锦背心 ---------------- */
export function drawVest(ctx, x, y, t, s = 1.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.6) * 2);
  // 背心（锦缎：红底金纹）
  const g = ctx.createLinearGradient(0, -40, 0, 20);
  g.addColorStop(0, '#D8494E'); g.addColorStop(1, '#7A1E24');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-20, -34); ctx.lineTo(-8, -40); ctx.lineTo(-4, -28);
  ctx.lineTo(4, -28); ctx.lineTo(8, -40); ctx.lineTo(20, -34);
  ctx.quadraticCurveTo(24, 0, 16, 18);
  ctx.lineTo(-16, 18); ctx.quadraticCurveTo(-24, 0, -20, -34);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 金纹（云纹）
  ctx.strokeStyle = 'rgba(240,208,110,0.85)'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(0, -20 + i * 13, 8, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
  // 光（诱人）
  const lg = ctx.createRadialGradient(0, -10, 4, 0, -10, 52);
  lg.addColorStop(0, `rgba(255,236,170,${0.36 + Math.sin(t * 2.4) * 0.1})`);
  lg.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.arc(0, -10, 52, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 终点：金兜洞（goalKind: cave） ---------------- */
function drawCaveGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 洞口幽光
  const gl = ctx.createRadialGradient(cx, by - 190, 30, cx, by - 190, 400);
  gl.addColorStop(0, `rgba(80,150,170,${0.28 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(60,120,140,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 420, by - 600, 840, 640);

  // 山崖（洞口所在）
  ctx.fillStyle = '#2A3A40';
  ctx.beginPath();
  ctx.moveTo(cx - 300, by); ctx.lineTo(cx - 250, by - 300);
  ctx.quadraticCurveTo(cx - 40, by - 420, cx + 60, by - 330);
  ctx.lineTo(cx + 210, by - 120); ctx.lineTo(cx + 260, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 洞口（黑）
  ctx.fillStyle = '#0A1216';
  ctx.beginPath();
  ctx.moveTo(cx - 110, by); ctx.lineTo(cx - 100, by - 170);
  ctx.quadraticCurveTo(cx, by - 250, cx + 100, by - 170);
  ctx.lineTo(cx + 110, by); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4A6068'; ctx.lineWidth = 6; ctx.stroke();
  // 石匾「金兜洞」
  oRR(ctx, cx - 96, by - 300, 192, 46, 6, '#131A16', '#C8B882', 2.8);
  ctx.fillStyle = '#EDE0B0';
  ctx.font = `800 23px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('金 兜 洞', cx, by - 276);

  // 洞内石桌 + 挂着的纳锦背心
  drawVest(ctx, cx - 46, by - 150, t, 1.5);
  drawVest(ctx, cx + 46, by - 150, t + 0.4, 1.5);
  // 被绑的八戒沙僧（吊在洞侧）
  for (const [dx, who] of [[-210, 'bajie'], [210, 'sha']]) {
    ctx.save();
    ctx.translate(cx + dx, by - 150 + Math.sin(t * 1.6 + dx) * 3);
    ctx.scale(1.5, 1.5);
    ctx.rotate(dx < 0 ? 0.12 : -0.12);
    const p = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
    p.hero = { body: who };
    p.noSword = true;
    drawHeroBody(ctx, p, t);
    ctx.restore();
    // 绳子
    ctx.strokeStyle = '#B08A50'; ctx.lineWidth = 5;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(cx + dx, by - 130 + i * 16, 32, 12, 0.1, 0, TAU);
      ctx.stroke();
    }
  }

  // 独角兕大王（洞口）
  drawDujiao(ctx, cx + 150, by - 6, t, 2.2);

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.4 + i * 0.05) % 1;
    sparkle(ctx, cx - 220 + (i * 61) % 440, by - 30 - ph * 420, 2.6 + (i % 3), i % 2 ? '#C8E8F0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'cave') {
    PD.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  PD.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawCaveGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：纳锦背心 ---------------- */
function sceneVest(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#101C24');
  g.addColorStop(0.34, '#1E3642');
  g.addColorStop(0.68, '#4A5E5A');
  g.addColorStop(1, '#0A1014');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 山崖剪影
  ctx.fillStyle = 'rgba(18,30,36,0.92)';
  ctx.beginPath();
  ctx.moveTo(0, 470); ctx.lineTo(0, 250); ctx.lineTo(180, 180);
  ctx.lineTo(360, 300); ctx.lineTo(560, 210); ctx.lineTo(800, 300);
  ctx.lineTo(1000, 200); ctx.lineTo(W, 280); ctx.lineTo(W, 470);
  ctx.closePath(); ctx.fill();
  // 地面
  ctx.fillStyle = '#1E2A2C';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#32424A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 石桌（中，摆着两件背心）
  ctx.fillStyle = '#4A5A5E';
  ctx.fillRect(420, 430, 260, 40);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(420, 430, 260, 40);
  drawVest(ctx, 500, 400, t, 1.4);
  drawVest(ctx, 600, 400, t + 0.4, 1.4);

  // 八戒（左，抱着背心要穿）
  ctx.save();
  ctx.translate(230, 470); ctx.scale(2.6, 2.6);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 沙僧（右，也拿起背心）
  ctx.save();
  ctx.translate(830, 470); ctx.scale(2.5, 2.5);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' };
  ps.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, ps, t);
  ctx.restore();

  // 八戒话泡
  ctx.save();
  ctx.translate(240, 180);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('好锦缎背心！我先穿一件！', 0, -1);
  ctx.restore();
  // 沙僧话泡
  ctx.save();
  ctx.translate(820, 186);
  oRR(ctx, -104, -28, 208, 54, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 24); ctx.lineTo(-64, 46); ctx.lineTo(-18, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我也穿一件！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 320, 2.4 + (i % 3), i % 2 ? '#C8E8F0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：三僧被擒 ---------------- */
function sceneCapture(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0E1A20');
  g.addColorStop(0.34, '#1C3440');
  g.addColorStop(0.68, '#42585A');
  g.addColorStop(1, '#080E12');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#1A262A';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2E4048';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 洞壁
  ctx.fillStyle = '#16242A';
  ctx.beginPath();
  ctx.moveTo(0, 470); ctx.lineTo(0, 120);
  ctx.quadraticCurveTo(300, 40, 620, 140);
  ctx.quadraticCurveTo(900, 60, W, 160);
  ctx.lineTo(W, 470); ctx.closePath(); ctx.fill();

  // 独角兕大王（中，持枪）
  drawDujiao(ctx, 520, 470, t, 2.7);

  // 三人被绑在石柱上
  const captives = [[200, 'tangseng'], [330, 'bajie'], [820, 'sha']];
  for (const [cx0, who] of captives) {
    // 石柱
    ctx.fillStyle = '#3A464A';
    ctx.fillRect(cx0 - 28, 190, 56, 280);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.strokeRect(cx0 - 28, 190, 56, 280);
    // 人
    ctx.save();
    ctx.translate(cx0, 470); ctx.scale(2.2, 2.2);
    const p = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
    if (who === 'sha') { p.hero = { body: 'sha' }; p.noSword = true; }
    else { p.hero = { body: who }; p.noSword = true; }
    drawHeroBody(ctx, p, t);
    ctx.restore();
    // 绳索（三圈）
    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = '#B08A50'; ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.ellipse(cx0, 300 + i * 30, 44, 15, 0.08, 0, TAU);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(90,64,28,0.6)'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(cx0, 300 + i * 30, 44, 15, 0.08, 0, TAU);
      ctx.stroke();
    }
  }
  // 地上散落的纳锦背心
  drawVest(ctx, 660, 452, t, 1.3);
  drawVest(ctx, 760, 460, t + 0.5, 1.2);

  // 妖王话泡
  ctx.save();
  ctx.translate(520, 156);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(226,244,246,0.95)', '#2E4A50', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 30); ctx.lineTo(-64, 52); ctx.lineTo(-18, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(226,244,246,0.95)'; ctx.fill();
  ctx.fillStyle = '#0E2A2E';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('穿了纳锦背心，便是我的人！', 0, -12);
  ctx.fillText('都吊起来，等那猴头来！', 0, 12);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#C8E8F0' : '#FFFFFF');
  }
}

export const art = {
  ...PD,
  name: 'jindou',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...PD.scenes,
    vest: sceneVest,
    capture: sceneCapture,
  },
};
