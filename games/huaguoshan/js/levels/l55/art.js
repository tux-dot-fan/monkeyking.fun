// ============================================================
//  levels/l55/art.js —— 48-2 · 水宅沉僧（theme: shuizhai，基于 l46 heifu 派生）
//  第48回：灵感大王把唐僧藏在水中宅院，鳜婆献计
//  终点「灵感大王水府」（goalKind: shuizhai）
//  两幕：鳜婆献计 / 水底大战
// ============================================================
import { art as HF, drawTuolong } from '../l46/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 鳜婆（鱼首人身谋士） ---------------- */
export function drawGuipo(ctx, x, y, t, s = 2.2) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.5) * 1.4);
  // 袍（青绿）
  const rg = ctx.createLinearGradient(0, -46, 0, 0);
  rg.addColorStop(0, '#5AB0A0'); rg.addColorStop(1, '#1E5A58');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-18, -32, -8, -44);
  ctx.lineTo(8, -44); ctx.quadraticCurveTo(18, -32, 15, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 鱼首
  sph(ctx, 0, -54, 9.6, 10, '#8AD0C0', '#62B0A0', '#3E8880', INK, 1.5);
  // 鱼嘴
  ctx.fillStyle = '#1E4A48';
  ctx.beginPath(); ctx.ellipse(-6, -50, 4.6, 3.2, 0.2, 0, TAU); ctx.fill();
  // 眼
  ctx.fillStyle = '#FFF2C0';
  ctx.beginPath(); ctx.arc(3, -58, 3, 0, TAU); ctx.fill();
  ctx.fillStyle = '#14322E';
  ctx.beginPath(); ctx.arc(3.4, -58, 1.4, 0, TAU); ctx.fill();
  // 鱼鳍（冠）
  ctx.fillStyle = '#C8E8D8';
  ctx.beginPath();
  ctx.moveTo(-8, -64); ctx.quadraticCurveTo(0, -80, 8, -64);
  ctx.quadraticCurveTo(0, -70, -8, -64); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  // 手（指画）
  ctx.strokeStyle = '#3E8880'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(14, -26);
  ctx.quadraticCurveTo(24 + Math.sin(t * 2) * 3, -34, 22, -46);
  ctx.stroke();
  ctx.restore();
}

/* ---------------- 灵感大王（鱼首妖王） ---------------- */
export function drawInspiration(ctx, x, y, t, s = 2.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 1.4);
  // 金甲王袍
  const rg = ctx.createLinearGradient(0, -52, 0, 0);
  rg.addColorStop(0, '#4E9EC8'); rg.addColorStop(0.6, '#28638C'); rg.addColorStop(1, '#123448');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-18, 0); ctx.quadraticCurveTo(-21, -38, -10, -50);
  ctx.lineTo(10, -50); ctx.quadraticCurveTo(21, -38, 18, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 甲鳞
  ctx.strokeStyle = 'rgba(210,240,255,0.4)'; ctx.lineWidth = 1.4;
  for (let i = 0; i < 3; i++) {
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.arc(-9 + k * 9 + (i % 2) * 4, -14 - i * 11, 4.6, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }
  }
  // 鱼首（大）
  sph(ctx, 0, -60, 11.4, 12, '#6AB0D0', '#4A90B4', '#2E6E92', INK, 1.6);
  // 大嘴（金牙）
  ctx.fillStyle = '#14324A';
  ctx.beginPath(); ctx.ellipse(-7, -55, 6.4, 4.2 + Math.sin(t * 3) * 1.2, 0.2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFF2C0';
  for (let i = 0; i < 3; i++) ctx.fillRect(-13 + i * 5, -60, 2.4, 3);
  // 眼（黄）
  ctx.fillStyle = '#FFDD55';
  ctx.beginPath(); ctx.arc(5, -64, 3.6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#12283A';
  ctx.beginPath(); ctx.arc(5.8, -64, 1.6, 0, TAU); ctx.fill();
  // 须
  ctx.strokeStyle = '#A8DEF0'; ctx.lineWidth = 2;
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 8, -54);
    ctx.quadraticCurveTo(sd * (22 + Math.sin(t * 2 + sd) * 5), -58, sd * 30, -46);
    ctx.stroke();
  }
  // 金冠（王）
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-12, -72); ctx.lineTo(-12, -82); ctx.lineTo(-5, -76);
  ctx.lineTo(0, -86); ctx.lineTo(5, -76); ctx.lineTo(12, -82);
  ctx.lineTo(12, -72); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
}

/* ---------------- 终点：灵感大王水府（goalKind: shuizhai） ---------------- */
function drawShuizhaiGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 水底青光
  const gl = ctx.createRadialGradient(cx, by - 180, 30, cx, by - 180, 400);
  gl.addColorStop(0, `rgba(120,210,225,${0.26 + Math.sin(t * 1.7) * 0.07})`);
  gl.addColorStop(1, 'rgba(90,180,200,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 420, by - 580, 840, 620);

  // 水府殿宇（青石 + 珊瑚顶）
  ctx.fillStyle = '#1E4A58';
  ctx.fillRect(cx - 220, by - 320, 440, 320);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.8;
  ctx.strokeRect(cx - 220, by - 320, 440, 320);
  // 珊瑚飞檐
  ctx.fillStyle = '#B84A50';
  ctx.beginPath();
  ctx.moveTo(cx - 250, by - 320);
  ctx.quadraticCurveTo(cx, by - 390, cx + 250, by - 320);
  ctx.lineTo(cx + 210, by - 300); ctx.lineTo(cx - 210, by - 300);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 匾「水府」
  oRR(ctx, cx - 76, by - 376, 152, 40, 5, '#0E2230', '#8AD8E0', 2.4);
  ctx.fillStyle = '#C8F2F8';
  ctx.font = `800 21px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('水 府', cx, by - 355);

  // 殿门 + 殿内青灯
  ctx.fillStyle = '#0C1E28';
  ctx.beginPath();
  ctx.moveTo(cx - 60, by); ctx.lineTo(cx - 60, by - 150);
  ctx.quadraticCurveTo(cx, by - 210, cx + 60, by - 150);
  ctx.lineTo(cx + 60, by); ctx.closePath(); ctx.fill();
  for (const dx of [-150, 150]) {
    const lg = ctx.createRadialGradient(cx + dx, by - 210, 4, cx + dx, by - 210, 80);
    lg.addColorStop(0, `rgba(150,230,240,${0.6 + Math.sin(t * 2.4) * 0.14})`);
    lg.addColorStop(1, 'rgba(110,200,220,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(cx + dx, by - 210, 80, 0, TAU); ctx.fill();
    ctx.fillStyle = '#8AD8E0';
    ctx.beginPath(); ctx.ellipse(cx + dx, by - 210, 12, 18, 0, 0, TAU); ctx.fill();
  }
  // 石匣（囚唐僧，透一线僧光）
  ctx.fillStyle = '#5A6460';
  ctx.fillRect(cx - 40, by - 80, 80, 80);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.strokeRect(cx - 40, by - 80, 80, 80);
  ctx.fillStyle = `rgba(255,246,200,${0.4 + Math.sin(t * 2) * 0.12})`;
  ctx.fillRect(cx - 12, by - 80, 24, 6);
  ctx.fillStyle = 'rgba(255,246,200,0.5)';
  ctx.font = `700 22px ${FONT}`;
  ctx.fillText('僧', cx, by - 40);

  // 灵感大王（坐在殿门前）
  drawInspiration(ctx, cx + 140, by - 10, t, 2.2);
  // 鳜婆（持计策）
  drawGuipo(ctx, cx - 150, by - 6, t + 0.4, 2.0);

  // 水泡
  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.4 + i * 0.045) % 1;
    ctx.strokeStyle = `rgba(200,240,250,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx - 240 + (i * 67) % 480, by - 30 - ph * 420, 5 + (i % 3) * 2, 0, TAU);
    ctx.stroke();
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'shuizhai') {
    HF.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  HF.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawShuizhaiGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：鳜婆献计 ---------------- */
function sceneCouncil(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#081A22');
  g.addColorStop(0.4, '#123A48');
  g.addColorStop(0.76, '#1E5A66');
  g.addColorStop(1, '#061218');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 水底（珊瑚 + 光柱）
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = `rgba(150,220,240,${0.08 + (i % 2) * 0.04})`;
    ctx.beginPath();
    ctx.moveTo(120 + i * 260, 0); ctx.lineTo(190 + i * 260, 0);
    ctx.lineTo(280 + i * 260, 470); ctx.lineTo(60 + i * 260, 470);
    ctx.closePath(); ctx.fill();
  }
  // 珊瑚丛
  for (const [cx0, col] of [[100, '#B84A58'], [920, '#B87A38'], [340, '#8A4AA0']]) {
    ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.lineCap = 'round';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(cx0, 470);
      ctx.quadraticCurveTo(cx0 + i * 22, 400, cx0 + i * 34, 340 + Math.abs(i) * 26);
      ctx.stroke();
    }
  }
  ctx.fillStyle = '#1A3A40';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2A5A60';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 灵感大王（右，坐着）
  drawInspiration(ctx, 640, 470, t, 2.7);
  // 鳜婆（左，进言）
  drawGuipo(ctx, 300, 470, t, 2.4);
  // 石匣（中，唐僧被囚）
  ctx.fillStyle = '#5A6460';
  ctx.fillRect(452, 390, 62, 80);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.strokeRect(452, 390, 62, 80);
  ctx.fillStyle = `rgba(255,246,200,${0.4 + Math.sin(t * 2) * 0.12})`;
  ctx.fillRect(474, 390, 18, 5);

  // 鳜婆话泡
  ctx.save();
  ctx.translate(300, 168);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(220,246,246,0.95)', '#1E4A48', 2.2);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(220,246,246,0.95)'; ctx.fill();
  ctx.fillStyle = '#0E2E2E';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('大王莫急吃他，先藏在水府', 0, -12);
  ctx.fillText('等那猴头寻不着！', 0, 12);
  ctx.restore();
  // 灵感大王话泡
  ctx.save();
  ctx.translate(760, 176);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(200,240,250,0.95)', '#2E5E84', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(200,240,250,0.95)'; ctx.fill();
  ctx.fillStyle = '#0E2E46';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('好计！就照你说的办', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    ctx.strokeStyle = `rgba(210,240,250,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(40 + (i * 97) % (W - 80), H - ph * 460, 4 + (i % 3) * 2, 0, TAU);
    ctx.stroke();
  }
}

/* ---------------- 结局幕：水底大战 ---------------- */
function sceneFight(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#081A22');
  g.addColorStop(0.4, '#123A48');
  g.addColorStop(0.76, '#1E5A66');
  g.addColorStop(1, '#061218');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#1A3A40';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2A5A60';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 八戒（左，舞钉耙）
  ctx.save();
  ctx.translate(300, 470); ctx.scale(2.6, 2.6);
  const pb = pose({ animT: t, onGround: true, attackT: (t * 2) % 1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 沙僧（右，舞月牙铲）
  ctx.save();
  ctx.translate(800, 470); ctx.scale(2.5, 2.5);
  const ps = pose({ animT: t, onGround: true, attackT: (t * 2 + 0.5) % 1, forceAng: -1 });
  ps.hero = { body: 'sha' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  // 灵感大王（中，举兵器）
  drawInspiration(ctx, 560, 470, t, 2.6);
  // 交击星爆
  ctx.save();
  ctx.translate(450, 380);
  const k = 0.6 + Math.abs(Math.sin(t * 6)) * 0.6;
  ctx.strokeStyle = `rgba(255,246,190,${0.7 * k})`;
  ctx.lineWidth = 6;
  for (let i = 0; i < 6; i++) {
    const a = i * (Math.PI / 3) + t;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 16, Math.sin(a) * 16);
    ctx.lineTo(Math.cos(a) * 54 * k, Math.sin(a) * 54 * k);
    ctx.stroke();
  }
  const sg = ctx.createRadialGradient(0, 0, 4, 0, 0, 78);
  sg.addColorStop(0, `rgba(255,246,200,${0.6 * k})`);
  sg.addColorStop(1, 'rgba(255,230,150,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.arc(0, 0, 78, 0, TAU); ctx.fill();
  ctx.restore();

  // 八戒话泡
  ctx.save();
  ctx.translate(300, 170);
  oRR(ctx, -120, -32, 240, 62, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 28); ctx.lineTo(74, 50); ctx.lineTo(28, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('还我师父来！吃老猪一耙！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.42 + i * 0.05) % 1;
    ctx.strokeStyle = `rgba(210,240,250,${0.42 * (1 - ph)})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(40 + (i * 89) % (W - 80), H - ph * 440, 5 + (i % 3) * 2, 0, TAU);
    ctx.stroke();
  }
}

export const art = {
  ...HF,
  name: 'shuizhai',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...HF.scenes,
    council: sceneCouncil,
    fight: sceneFight,
  },
};
