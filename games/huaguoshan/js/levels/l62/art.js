// ============================================================
//  levels/l62/art.js —— 55-1 · 琵琶洞（theme: pipa，基于 l61 nvguo 派生）
//  第55回：蝎子精摄唐僧入琵琶洞，悟空八戒被倒马毒桩所伤，昴日星官収妖
//  终点「琵琶洞」（goalKind: scorpion）
//  两幕：蝎精掳僧 / 昴日鸡啼
// ============================================================
import { art as NG } from '../l61/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 蝎子精 ---------------- */
export function drawScorpion(ctx, x, y, t, s = 2.5, revealed = false) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.4) * 1.2);
  if (!revealed) {
    // 女妖身（紫黑 + 血纹红）
    const rg = ctx.createLinearGradient(0, -50, 0, 0);
    rg.addColorStop(0, '#6A3A72'); rg.addColorStop(0.55, '#43224C'); rg.addColorStop(1, '#1E1024');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-19, -34, -8, -46);
    ctx.lineTo(8, -46); ctx.quadraticCurveTo(19, -34, 16, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
    // 红纹
    ctx.strokeStyle = 'rgba(216,60,72,0.7)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-12, -16); ctx.quadraticCurveTo(0, -10, 12, -16); ctx.stroke();
    // 头 + 高髻
    ctx.fillStyle = '#1E1424';
    ctx.beginPath(); ctx.ellipse(0, -54, 11, 12, 0, 0, TAU); ctx.fill();
    sph(ctx, 0, -56, 9, 9.4, '#F2DCE8', '#E4C4D6', '#C09CB0', INK, 1.4);
    // 金钗（两根蝎尾状）
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 3;
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sd * 5, -64);
      ctx.quadraticCurveTo(sd * 14, -78, sd * 8, -90);
      ctx.stroke();
    }
    // 眼 / 唇（红）
    ctx.fillStyle = '#2A1622';
    ctx.beginPath(); ctx.arc(-3.2, -57, 1.8, 0, TAU); ctx.arc(3.2, -57, 1.8, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#C8323C'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, -50, 3.2, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
    // 蝎尾（从背后翘起，倒马毒桩）
    ctx.strokeStyle = '#43224C'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-14, -18);
    ctx.quadraticCurveTo(-46, -30, -44, -62);
    ctx.stroke();
    ctx.fillStyle = '#E8C45A';
    ctx.beginPath();
    ctx.moveTo(-44, -62); ctx.lineTo(-36, -80); ctx.lineTo(-30, -60);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.2; ctx.stroke();
  } else {
    // 现原形：大蝎子伏地（紫黑节肢 + 翘尾毒针）
    ctx.fillStyle = '#3A2040';
    // 身（三节）
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(-30 + i * 30, -14, 20, 16, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
    }
    // 螯
    for (const sd of [-1, 1]) {
      ctx.strokeStyle = '#43224C'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(30, -14);
      ctx.quadraticCurveTo(56, -14 + sd * 16, 70, -6 + sd * 22);
      ctx.stroke();
      ctx.fillStyle = '#5A2E62';
      ctx.beginPath(); ctx.arc(72, -4 + sd * 24, 9, 0, TAU); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    }
    // 四对步足
    ctx.strokeStyle = '#43224C'; ctx.lineWidth = 5;
    for (let i = 0; i < 4; i++) {
      for (const sd of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(-50 + i * 22, -8);
        ctx.lineTo(-58 + i * 22, 16);
        ctx.lineTo(-44 + i * 22, 30);
        ctx.stroke();
      }
    }
    // 尾（翘起节尾 + 毒针）
    ctx.strokeStyle = '#43224C'; ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(-58, -18);
    ctx.quadraticCurveTo(-92, -34, -82, -76);
    ctx.stroke();
    ctx.fillStyle = '#E8C45A';
    ctx.beginPath();
    ctx.moveTo(-82, -76); ctx.lineTo(-68, -98); ctx.lineTo(-62, -72);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.4; ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 昴日星官（大公鸡） ---------------- */
export function drawRoosterGod(ctx, x, y, t, s = 2.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 云托
  ctx.fillStyle = 'rgba(244,250,255,0.92)';
  ctx.beginPath(); ctx.ellipse(0, 6, 40, 15, 0, 0, TAU); ctx.fill();
  // 神袍（金黄 + 红）
  const rg = ctx.createLinearGradient(0, -46, 0, 0);
  rg.addColorStop(0, '#F2C24A'); rg.addColorStop(1, '#B8641E');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-19, -34, -9, -46);
  ctx.lineTo(9, -46); ctx.quadraticCurveTo(19, -34, 16, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 鸡首
  sph(ctx, 0, -56, 9.6, 10, '#FFF2E0', '#F2DEC8', '#D2BAA0', INK, 1.5);
  // 冠（红肉冠，三片）
  ctx.fillStyle = '#D8323A';
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.ellipse(i * 6, -68 - (i === 0 ? 4 : 0), 4.4, 7, 0, 0, TAU);
    ctx.fill();
  }
  // 喙（金）
  ctx.fillStyle = '#E8A62A';
  ctx.beginPath();
  ctx.moveTo(8, -56); ctx.lineTo(20, -52); ctx.lineTo(8, -48);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.2; ctx.stroke();
  // 目（威）
  ctx.fillStyle = '#2A1A10';
  ctx.beginPath(); ctx.arc(-1, -58, 2.2, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#B8342A'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-8, -64); ctx.lineTo(-2, -62); ctx.stroke();
  // 翎（两根长尾翎）
  ctx.strokeStyle = '#2E7A6A'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(-10, -30);
    ctx.quadraticCurveTo(-44 + sd * 8, -60, -30 + sd * 20, -92);
    ctx.stroke();
  }
  // 啼叫声波（每 2 秒一次）
  const cry = (t * 0.5) % 1;
  if (cry < 0.55) {
    ctx.strokeStyle = `rgba(255,232,150,${0.8 * (1 - cry / 0.55)})`;
    ctx.lineWidth = 4;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(24, -52, 16 + i * 18 + cry * 40, -0.5, 0.5);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/* ---------------- 琵琶 ---------------- */
function drawPipa(ctx, x, y, t, s = 1.4) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(-0.3 + Math.sin(t * 1.4) * 0.05); ctx.scale(s, s);
  // 梨形音箱
  ctx.fillStyle = '#8A5A32';
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 44, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 颈
  ctx.fillStyle = '#6A4424';
  ctx.fillRect(-8, -92, 16, 54);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(-8, -92, 16, 54);
  // 四弦
  ctx.strokeStyle = 'rgba(240,232,208,0.8)'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(-6 + i * 4, -90); ctx.lineTo(-6 + i * 4, 40); ctx.stroke();
  }
  // 弦轴
  ctx.fillStyle = '#E8C45A';
  for (let i = 0; i < 4; i++) ctx.fillRect(6, -88 + i * 11, 12, 4);
  // 音孔
  ctx.fillStyle = '#3A2412';
  ctx.beginPath(); ctx.arc(0, 6, 9, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 终点：琵琶洞（goalKind: scorpion） ---------------- */
function drawScorpionGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 440 || x + w < -440) return;
  const cx = x + w / 2, by = y + h;

  // 洞中紫红妖光
  const gl = ctx.createRadialGradient(cx, by - 200, 30, cx, by - 200, 420);
  gl.addColorStop(0, `rgba(190,90,150,${0.28 + Math.sin(t * 1.8) * 0.08})`);
  gl.addColorStop(1, 'rgba(150,60,120,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 440, by - 620, 880, 660);

  // 山崖 + 洞口
  ctx.fillStyle = '#2A2038';
  ctx.beginPath();
  ctx.moveTo(cx - 320, by); ctx.lineTo(cx - 250, by - 320);
  ctx.quadraticCurveTo(cx - 40, by - 430, cx + 80, by - 340);
  ctx.lineTo(cx + 240, by - 140); ctx.lineTo(cx + 290, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#0C0812';
  ctx.beginPath();
  ctx.moveTo(cx - 120, by); ctx.lineTo(cx - 108, by - 180);
  ctx.quadraticCurveTo(cx, by - 260, cx + 108, by - 180);
  ctx.lineTo(cx + 120, by); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#5A3A66'; ctx.lineWidth = 6; ctx.stroke();
  // 石匾「琵琶洞」
  oRR(ctx, cx - 104, by - 372, 208, 48, 6, '#150E20', '#C8A8D8', 2.8);
  ctx.fillStyle = '#E8D4F2';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('琵 琶 洞', cx, by - 347);

  // 蝎子精（洞前，现原形伏地）
  drawScorpion(ctx, cx + 200, by - 30, t, 2.0, true);
  // 洞里出现的女妖
  drawScorpion(ctx, cx - 60, by - 40, t + 0.6, 1.9, false);
  // 琵琶（悬在洞口）
  drawPipa(ctx, cx + 60, by - 190, t, 1.5);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 240 + (i * 61) % 480, by - 30 - ph * 500, 2.8 + (i % 3), i % 2 ? '#F2C8F4' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'scorpion') {
    NG.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  NG.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 440 || e.x > cam + W + 440) continue;
    drawScorpionGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：蝎精掳僧 ---------------- */
function sceneScorpion(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#22102E');
  g.addColorStop(0.36, '#3E1E4A');
  g.addColorStop(0.72, '#6A3A6A');
  g.addColorStop(1, '#12081A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 洞壁 + 蛛网
  ctx.fillStyle = '#1A1024';
  ctx.beginPath();
  ctx.moveTo(0, 470); ctx.lineTo(0, 60);
  ctx.quadraticCurveTo(320, 120, 640, 60);
  ctx.quadraticCurveTo(900, 110, W, 80);
  ctx.lineTo(W, 470); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#140C1C';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2E2038';
  ctx.fillRect(0, 470, W, 5);
  // 妖风旋
  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = `rgba(200,120,200,${0.2 + Math.sin(t * 2 + i) * 0.06})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(820, 300, 60 + i * 40 + (t * 30) % 40, 0, TAU);
    ctx.stroke();
  }

  ctx.save();
  ctx.translate(0, -92);

  // 蝎子精（中，抱琵琶）
  drawScorpion(ctx, 620, 470, t, 2.6, false);
  drawPipa(ctx, 720, 330, t, 1.5);

  // 唐僧（左，被妖风裹住）
  ctx.save();
  ctx.translate(300, 452); ctx.scale(2.4, 2.4);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 悟空（右，抱头被扎）
  ctx.save();
  ctx.translate(900, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 妖女话泡
  ctx.save();
  ctx.translate(620, 160);
  oRR(ctx, -132, -32, 264, 62, 14, 'rgba(250,232,250,0.95)', '#6A2E72', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 28); ctx.lineTo(-64, 50); ctx.lineTo(-18, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(250,232,250,0.95)'; ctx.fill();
  ctx.fillStyle = '#3E1846';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('圣僧，随我到琵琶洞快活去！', 0, -1);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(880, 190);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('哎哟！她尾巴上有毒桩！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#F2C8F4' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：昴日鸡啼 ---------------- */
function sceneRooster(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A2444');
  g.addColorStop(0.36, '#5A4A6C');
  g.addColorStop(0.72, '#D8B07A');
  g.addColorStop(1, '#1A1020');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 晨光（旭日）
  const sg = ctx.createRadialGradient(860, 300, 20, 860, 300, 260);
  sg.addColorStop(0, 'rgba(255,236,160,0.7)');
  sg.addColorStop(1, 'rgba(255,200,110,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.arc(860, 300, 260, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2A2030';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#4A3A48';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 昴日星官（右，朝左啼叫）
  ctx.save();
  ctx.translate(830, 430); ctx.scale(-1, 1);
  drawRoosterGod(ctx, 0, 0, t, 2.8);
  ctx.restore();
  // 啼叫声波（大）
  const cry = (t * 0.5) % 1;
  if (cry < 0.6) {
    ctx.strokeStyle = `rgba(255,236,150,${0.7 * (1 - cry / 0.6)})`;
    ctx.lineWidth = 7;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(800, 260, 70 + i * 46 + cry * 70, -0.6, 0.6);
      ctx.stroke();
    }
  }

  // 蝎子精（中，现原形伏地）
  ctx.save();
  ctx.translate(560, 448); ctx.scale(-1, 1);
  drawScorpion(ctx, 0, 0, t, 1.35, true);
  ctx.restore();
  // 观音菩萨/毗蓝婆？此处只用昴日星官；旁站悟空
  ctx.save();
  ctx.translate(250, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 昴日星官话泡
  ctx.save();
  ctx.translate(790, 150);
  oRR(ctx, -126, -32, 252, 62, 14, 'rgba(255,248,224,0.95)', '#8A5A1E', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 28); ctx.lineTo(-64, 50); ctx.lineTo(-18, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,248,224,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3210';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('昴日星官在此，孽畜还不现形！', 0, -1);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(250, 176);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('原来是只蝎子精！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 300, 2.4 + (i % 3), i % 2 ? '#FFF2C0' : '#FFFFFF');
  }
}

export const art = {
  ...NG,
  name: 'pipa',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...NG.scenes,
    scorpion: sceneScorpion,
    rooster: sceneRooster,
  },
};
