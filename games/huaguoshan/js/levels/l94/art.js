// ============================================================
//  levels/l94/art.js —— 92-1 · 玄英洞（theme: xuanying，基于 l93 jinping 派生）
//  第92回：青龙山玄英洞三犀，悟空败走；上天请来四木禽星（角木蛟/斗木獬/奎木狼/井木犴）
//          井木犴咬倒犀牛，三犀被擒
//  终点「四木禽星」（goalKind: star）
//  两幕：四木禽星 / 擒三犀
// ============================================================
import { art as JP, drawRhino, drawGoldenLamp } from '../l93/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 木禽星（四星：蛟/獬/狼/犴，按 kind 分貌） ---------------- */
export function drawStar(ctx, x, y, t, s = 2.0, kind = 'jiao') {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.4 + x * 0.01) * 1.6);
  // 星辉（一层）
  const gg = ctx.createRadialGradient(0, -80, 8, 0, -80, 82);
  gg.addColorStop(0, `rgba(220,246,255,${0.28 + Math.sin(t * 2 + x) * 0.08})`);
  gg.addColorStop(1, 'rgba(180,220,255,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(0, -80, 82, 0, TAU); ctx.fill();
  // 甲袍（青）
  const rg = ctx.createLinearGradient(0, -70, 0, -4);
  rg.addColorStop(0, '#6AA8C8'); rg.addColorStop(0.6, '#2E5A78'); rg.addColorStop(1, '#16303E');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-20, -4); ctx.quadraticCurveTo(-24, -44, -12, -66);
  ctx.lineTo(12, -66); ctx.quadraticCurveTo(24, -44, 20, -4);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 头（兽首，按 kind）
  if (kind === 'jiao') {
    // 蛟：长吻有角
    ctx.fillStyle = '#3E8AAE';
    ctx.beginPath(); ctx.ellipse(0, -78, 15, 13, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#F0E6C8';
    ctx.beginPath();
    ctx.moveTo(-6, -90); ctx.lineTo(-2, -108); ctx.lineTo(2, -90);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#FFE066';
    ctx.beginPath(); ctx.arc(-5, -80, 3, 0, TAU); ctx.arc(5, -80, 3, 0, TAU); ctx.fill();
  } else if (kind === 'xie') {
    // 獬豸：独角 + 方口
    ctx.fillStyle = '#7AA0B8';
    ctx.beginPath(); ctx.arc(0, -78, 14, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#F6E8B8';
    ctx.beginPath();
    ctx.moveTo(-4, -90); ctx.lineTo(0, -112); ctx.lineTo(4, -90);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#2A2018';
    ctx.fillRect(-8, -74, 16, 5);
  } else if (kind === 'lang') {
    // 狼：尖耳 + 长吻
    ctx.fillStyle = '#8A96A8';
    ctx.beginPath(); ctx.ellipse(0, -78, 14, 13, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sd * 8, -90); ctx.lineTo(sd * 14, -106); ctx.lineTo(sd * 2, -92);
      ctx.closePath(); ctx.fillStyle = '#8A96A8'; ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    }
    ctx.fillStyle = '#FFE066';
    ctx.beginPath(); ctx.arc(-5, -80, 2.8, 0, TAU); ctx.arc(5, -80, 2.8, 0, TAU); ctx.fill();
  } else {
    // 犴：犬状大兽
    ctx.fillStyle = '#C8A86A';
    ctx.beginPath(); ctx.ellipse(0, -78, 15, 14, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sd * 10, -90); ctx.lineTo(sd * 16, -104); ctx.lineTo(sd * 4, -92);
      ctx.closePath(); ctx.fillStyle = '#C8A86A'; ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    }
    ctx.fillStyle = '#FF6A4A';
    ctx.beginPath(); ctx.arc(-5, -80, 3.2, 0, TAU); ctx.arc(5, -80, 3.2, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFF6E0';
    ctx.beginPath();
    ctx.moveTo(-5, -70); ctx.lineTo(-3, -60); ctx.lineTo(-1, -70);
    ctx.moveTo(1, -70); ctx.lineTo(3, -60); ctx.lineTo(5, -70);
    ctx.closePath(); ctx.fill();
  }
  // 兵器（枪/斧）
  ctx.strokeStyle = '#8A7A5A'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(20, -6); ctx.lineTo(28, -70); ctx.stroke();
  ctx.fillStyle = '#E8EEF6';
  ctx.beginPath();
  ctx.moveTo(28, -70); ctx.lineTo(32, -88); ctx.lineTo(36, -70);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();
}

/* ---------------- 背景：青龙山玄英洞（暗青洞窟 + 水潭） ---------------- */
function drawXuanyingBg(ctx, t, camX) {
  JP.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(10,22,26,0.78)');
  g.addColorStop(0.5, 'rgba(28,48,54,0.6)');
  g.addColorStop(1, 'rgba(8,16,18,0.8)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 洞壁青石（视差 0.55）
  const ox = ((-camX * 0.55) % 480 + 480) % 480 - 80;
  for (let i = 0; i < 4; i++) {
    const bx = ox + i * 480;
    ctx.fillStyle = 'rgba(24,42,48,0.9)';
    ctx.beginPath();
    ctx.moveTo(bx, 470); ctx.quadraticCurveTo(bx + 60, 260, bx + 20, 120);
    ctx.lineTo(bx + 150, 100); ctx.quadraticCurveTo(bx + 190, 300, bx + 160, 470);
    ctx.closePath(); ctx.fill();
  }
}

/* ---------------- 终点：四木禽星（goalKind: star） ---------------- */
function drawStarGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 480 || x + w < -480) return;
  const cx = x + w / 2, by = y + h;

  // 星辰光辉
  const gl = ctx.createRadialGradient(cx, by - 300, 40, cx, by - 300, 460);
  gl.addColorStop(0, `rgba(220,246,255,${0.26 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(170,216,255,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 700, 920, 720);
  // 星芒（四角）
  for (let i = 0; i < 4; i++) {
    const a = i * (TAU / 4) + t * 0.1;
    ctx.strokeStyle = `rgba(226,246,255,${0.3 + Math.sin(t * 2 + i) * 0.1})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 90, by - 320 + Math.sin(a) * 90);
    ctx.lineTo(cx + Math.cos(a) * 360, by - 320 + Math.sin(a) * 360);
    ctx.stroke();
  }

  // 青龙山
  ctx.fillStyle = '#1E3038';
  ctx.beginPath();
  ctx.moveTo(cx - 380, by); ctx.lineTo(cx - 250, by - 240);
  ctx.lineTo(cx - 80, by - 310); ctx.lineTo(cx + 80, by - 220);
  ctx.lineTo(cx + 240, by - 300); ctx.lineTo(cx + 380, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 洞门 + 匾「玄英洞」
  ctx.fillStyle = '#0A1418';
  ctx.beginPath();
  ctx.moveTo(cx - 120, by); ctx.quadraticCurveTo(cx - 110, by - 160, cx, by - 176);
  ctx.quadraticCurveTo(cx + 110, by - 160, cx + 120, by);
  ctx.closePath(); ctx.fill();
  oRR(ctx, cx - 100, by - 290, 200, 46, 6, '#0C161A', '#A8D8E8', 2.8);
  ctx.fillStyle = '#DCF2FA';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('玄 英 洞', cx, by - 267);

  // 四木禽星（上排四星）
  const kinds = ['jiao', 'xie', 'lang', 'han'];
  for (let i = 0; i < 4; i++) {
    drawStar(ctx, cx - 240 + i * 160, by - 300 + Math.sin(t * 1.2 + i) * 10, t, 0.78, kinds[i]);
  }
  // 三犀（下排，被擒）
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.translate(cx - 150 + i * 150, by - 4);
    ctx.rotate(0.14);
    drawRhino(ctx, 0, 0, t + i * 0.3, 0.75, i);
    ctx.restore();
  }
  // 金灯（残余）
  drawGoldenLamp(ctx, cx + 300, by - 20, t, 0.7, 0);

  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.42 + i * 0.04) % 1;
    sparkle(ctx, cx - 300 + (i * 61) % 600, by - 30 - ph * 560, 2.8 + (i % 3), i % 2 ? '#DCF2FF' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'star') {
    JP.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  JP.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 480 || e.x > cam + W + 480) continue;
    drawStarGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：四木禽星 ---------------- */
function sceneStars(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0E1A24');
  g.addColorStop(0.36, '#1E3446');
  g.addColorStop(0.72, '#5A7A8A');
  g.addColorStop(1, '#0A1218');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 星空
  for (let i = 0; i < 30; i++) {
    sparkle(ctx, (i * 137) % W, (i * 59) % 300, 1.8 + (i % 3), i % 2 ? '#DCF2FF' : '#FFFFFF');
  }
  ctx.fillStyle = '#0E1418';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2A3A44';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  const kinds = ['jiao', 'xie', 'lang', 'han'];
  for (let i = 0; i < 4; i++) {
    drawStar(ctx, 560 + i * 120, 470, t, 1.5, kinds[i]);
  }
  // 悟空（左）
  ctx.save();
  ctx.translate(190, 470); ctx.scale(2.3, 2.3);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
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
  ctx.fillText('那三头犀牛只怕四木禽星', 0, -12);
  ctx.fillText('特请四位星君下界相助！', 0, 12);
  ctx.restore();
  // 星君话泡
  ctx.save();
  ctx.translate(760, 120);
  oRR(ctx, -136, -32, 272, 64, 13, 'rgba(236,250,255,0.95)', '#3A6A88', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 28); ctx.lineTo(-64, 50); ctx.lineTo(-18, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(236,250,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#123246';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('角木蛟、斗木獬、奎木狼、井木犴在此！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#DCF2FF' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：擒三犀 ---------------- */
function sceneBound(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0E1A24');
  g.addColorStop(0.36, '#1E3446');
  g.addColorStop(0.72, '#5A7A8A');
  g.addColorStop(1, '#0A1218');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#0E1418';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2A3A44';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 三犀（中，被金光绳缚）
  for (let i = 0; i < 3; i++) {
    drawRhino(ctx, 380 + i * 140, 470, t + i * 0.3, 1.0, i);
  }
  // 缚索（三道金圈）
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = 'rgba(240,232,180,0.95)'; ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(380 + i * 140, 452, 56, 15, 0.1, 0, TAU);
    ctx.stroke();
  }
  // 井木犴（右，咬住犀角）
  drawStar(ctx, 830, 470, t, 1.7, 'han');
  // 悟空（左，举棒）
  ctx.save();
  ctx.translate(180, 470); ctx.scale(2.2, 2.2);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 1.3) % 1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(200, 140);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('井木犴一口咬住犀角', 0, -12);
  ctx.fillText('三犀全被擒了！', 0, 12);
  ctx.restore();
  // 星君话泡
  ctx.save();
  ctx.translate(800, 150);
  oRR(ctx, -120, -30, 240, 60, 13, 'rgba(236,250,255,0.95)', '#3A6A88', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(236,250,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#123246';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('三只犀怪，俱已伏法！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#DCF2FF' : '#FFFFFF');
  }
}

export const art = {
  ...JP,
  name: 'xuanying',
  staticTiles: true,
  drawBackground: drawXuanyingBg,
  drawEntities,
  scenes: {
    ...JP.scenes,
    stars: sceneStars,
    bound: sceneBound,
  },
};
