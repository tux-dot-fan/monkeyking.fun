// ============================================================
//  levels/l47/art.js —— 45-1 · 西海缚鼍龙（theme: xihei，基于 l46 heifu 派生）
//  第43回末：悟空赴西海请龙王，摩昂太子来收鼍龙
//  终点「摩昂缚鼍龙」（goalKind: bind）
//  两幕：西海请兵 / 捆缚鼍龙
// ============================================================
import { art as HF, drawTuolong } from '../l46/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 西海龙王 / 摩昂太子 ---------------- */
function drawSeaDragon(ctx, x, y, t, s = 2.6, royal = true) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 1.2);
  // 龙袍（海蓝 + 金纹）
  const rg = ctx.createLinearGradient(0, -50, 0, 0);
  rg.addColorStop(0, royal ? '#4A9AD8' : '#6AB8C8');
  rg.addColorStop(0.6, royal ? '#2A62A0' : '#3E8898');
  rg.addColorStop(1, royal ? '#12305A' : '#1E4A56');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-17, 0); ctx.quadraticCurveTo(-20, -36, -9, -48);
  ctx.lineTo(9, -48); ctx.quadraticCurveTo(20, -36, 17, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 龙鳞纹
  ctx.strokeStyle = 'rgba(210,240,255,0.4)'; ctx.lineWidth = 1.4;
  for (let i = 0; i < 3; i++) {
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.arc(-9 + k * 9 + (i % 2) * 4, -12 - i * 11, 4.6, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }
  }
  // 头（龙首）
  sph(ctx, 0, -58, 10.6, 11, '#8ED0E8', '#6AB4D0', '#4A90AC', INK, 1.5);
  // 双角
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#EAF6FF';
    ctx.beginPath();
    ctx.moveTo(sd * 6, -68); ctx.quadraticCurveTo(sd * 14, -84, sd * 8, -92);
    ctx.quadraticCurveTo(sd * 4, -82, sd * 2, -68);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  }
  // 长须
  ctx.strokeStyle = '#8ED0E8'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 8, -60);
    ctx.quadraticCurveTo(sd * (22 + Math.sin(t * 1.8 + sd) * 6), -68, sd * (34 + Math.sin(t * 1.8 + sd) * 8), -54);
    ctx.stroke();
  }
  // 眼
  ctx.fillStyle = '#FFF6C0';
  ctx.beginPath(); ctx.ellipse(-4.4, -60, 2.8, 2.2, 0, 0, TAU); ctx.ellipse(4.4, -60, 2.8, 2.2, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#123A4E';
  ctx.beginPath(); ctx.arc(-4.4, -60, 1.2, 0, TAU); ctx.arc(4.4, -60, 1.2, 0, TAU); ctx.fill();
  // 王冠（龙王）/ 束发金冠（太子）
  if (royal) {
    ctx.fillStyle = '#E8C45A';
    ctx.beginPath();
    ctx.moveTo(-12, -70); ctx.lineTo(-12, -80); ctx.lineTo(-6, -74);
    ctx.lineTo(0, -84); ctx.lineTo(6, -74); ctx.lineTo(12, -80);
    ctx.lineTo(12, -70); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.2; ctx.stroke();
  } else {
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, -69, 11, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#E8C45A';
    ctx.beginPath(); ctx.arc(0, -82, 4, 0, TAU); ctx.fill();
  }
  // 兵器（摩昂：三棱锏 / 龙王：玉圭）
  if (!royal) {
    ctx.save();
    ctx.translate(20, -26);
    ctx.rotate(0.16 + Math.sin(t * 1.5) * 0.05);
    ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, -40); ctx.stroke();
    ctx.strokeStyle = '#C8D8E8'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(0, -38); ctx.stroke();
    ctx.restore();
  } else {
    ctx.save();
    ctx.translate(18, -24);
    ctx.rotate(-0.2);
    ctx.fillStyle = '#EAF6F2';
    ctx.fillRect(-4, -30, 8, 32);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.strokeRect(-4, -30, 8, 32);
    ctx.restore();
  }
  ctx.restore();
}

/* ---------------- 终点：摩昂缚鼍龙（goalKind: bind） ---------------- */
function drawBindGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 金光（收妖）
  const gl = ctx.createRadialGradient(cx, by - 200, 30, cx, by - 200, 380);
  gl.addColorStop(0, `rgba(210,240,255,${0.28 + Math.sin(t * 1.8) * 0.08})`);
  gl.addColorStop(1, 'rgba(180,220,255,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 400, by - 580, 800, 620);

  // 水面（半在水中）
  ctx.fillStyle = 'rgba(20,44,50,0.9)';
  ctx.beginPath(); ctx.ellipse(cx, by + 4, 300, 34, 0, 0, TAU); ctx.fill();
  // 浪花
  for (let i = 0; i < 10; i++) {
    const ph = (t * 1.2 + i * 0.1) % 1;
    ctx.fillStyle = `rgba(200,240,250,${0.4 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(cx - 260 + i * 58, by - ph * 40, 12 - ph * 6, 16 - ph * 8, 0.4, 0, TAU);
    ctx.fill();
  }

  // 捆缚的鼍龙（倒地，被金绳缠住）
  ctx.save();
  ctx.translate(cx + 60, by - 26);
  drawTuolong(ctx, 0, 0, t, 2.4, true);
  ctx.restore();
  // 捆妖金绳（三圈）
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.ellipse(cx + 20 + i * 6, by - 40 - i * 14 + Math.sin(t * 2 + i) * 3, 118 - i * 12, 26, -0.2, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(120,90,30,0.5)'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx + 20 + i * 6, by - 36 - i * 14 + Math.sin(t * 2 + i) * 3, 118 - i * 12, 26, -0.2, 0, TAU);
    ctx.stroke();
  }

  // 摩昂太子（立云端，持锏）
  ctx.save();
  ctx.translate(cx - 130, by - 60);
  ctx.scale(1.1, 1.1);
  drawSeaDragon(ctx, 0, 0, t, 2.2, false);
  ctx.restore();
  // 祥云托（摩昂脚下）
  ctx.fillStyle = 'rgba(240,250,255,0.94)';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(cx - 240 + i * 56, by - 56 + Math.sin(t * 0.9 + i) * 6, 38 - Math.abs(i - 2) * 6, 0, TAU);
    ctx.fill();
  }

  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.4 + i * 0.045) % 1;
    sparkle(ctx, cx - 220 + (i * 67) % 440, by - 30 - ph * 400, 2.8 + (i % 3), i % 2 ? '#DFF6FF' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'bind') {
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
    drawBindGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：西海请兵 ---------------- */
function sceneWestSea(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0A1826');
  g.addColorStop(0.36, '#153A56');
  g.addColorStop(0.7, '#2A6A86');
  g.addColorStop(1, '#06101A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 海浪
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = `rgba(180,226,246,${0.14 + (i % 2) * 0.06})`;
    ctx.lineWidth = 10;
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 26) {
      const yy = 380 + i * 34 + Math.sin(x * 0.026 + t * 1.6 + i) * 12;
      if (x === -20) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // 水晶宫（远处）
  ctx.fillStyle = 'rgba(120,200,224,0.6)';
  ctx.beginPath();
  ctx.moveTo(560, 380); ctx.lineTo(560, 300); ctx.lineTo(660, 240);
  ctx.lineTo(760, 300); ctx.lineTo(760, 380); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(210,246,255,0.8)';
  ctx.fillRect(610, 320, 24, 60); ctx.fillRect(700, 320, 24, 60);

  ctx.save();
  ctx.translate(0, -92);

  // 龙王（左，捧玉圭）
  drawSeaDragon(ctx, 260, 470, t, 2.7, true);
  // 摩昂太子（中，抱锏）
  drawSeaDragon(ctx, 520, 470, t, 2.5, false);

  // 悟空（右，拱手）
  ctx.save();
  ctx.translate(790, 470); ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(760, 176);
  oRR(ctx, -128, -32, 256, 62, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 28); ctx.lineTo(-64, 50); ctx.lineTo(-18, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('你外甥鼍龙在黑水河摄了我师父！', 0, -1);
  ctx.restore();
  // 龙王话泡
  ctx.save();
  ctx.translate(230, 190);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(226,246,255,0.95)', '#2E5A7A', 2.2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(226,246,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#0E2E46';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('摩昂，快去缚了这孽畜！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 30 + ph * 340, 2.4 + (i % 3), i % 2 ? '#DFF6FF' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：捆缚鼍龙 ---------------- */
function sceneBound(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0E1E2A');
  g.addColorStop(0.34, '#1E4050');
  g.addColorStop(0.68, '#3E7A84');
  g.addColorStop(1, '#060E12');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 河面
  ctx.fillStyle = 'rgba(16,34,40,0.94)';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = 'rgba(120,190,200,0.4)';
  ctx.fillRect(0, 470, W, 6);

  ctx.save();
  ctx.translate(0, -92);

  // 摩昂太子（左，押着鼍龙）
  drawSeaDragon(ctx, 300, 470, t, 2.7, false);
  // 金绳另一头
  ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(340, 420);
  ctx.quadraticCurveTo(460, 452, 560, 424);
  ctx.stroke();

  // 鼍龙（中右，被捆、垂头）
  ctx.save();
  ctx.translate(640, 470);
  ctx.rotate(0.1);
  drawTuolong(ctx, 0, 0, t, 2.5, false);
  ctx.restore();
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.ellipse(636, 392 + i * 22, 54 - i * 5, 15, 0.1, 0, TAU);
    ctx.stroke();
  }

  // 唐僧（左，从石匣中出来，合掌谢）
  ctx.save();
  ctx.translate(140, 470); ctx.scale(2.4, 2.4);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 破开的石匣（碎片）
  ctx.fillStyle = '#5A6460';
  for (const [dx, dy, r] of [[70, 462, 0.2], [96, 468, -0.4], [40, 470, 0.6]]) {
    ctx.save(); ctx.translate(dx, dy); ctx.rotate(r);
    ctx.fillRect(-16, -10, 32, 18);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(-16, -10, 32, 18);
    ctx.restore();
  }

  // 摩昂话泡
  ctx.save();
  ctx.translate(300, 176);
  oRR(ctx, -126, -32, 252, 62, 13, 'rgba(230,248,255,0.95)', '#2E5A7A', 2.2);
  ctx.beginPath();
  ctx.moveTo(50, 28); ctx.lineTo(74, 50); ctx.lineTo(28, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(230,248,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#0E2E46';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('孽畜，随我回西海领罪去！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 340, 2.6 + (i % 3), i % 2 ? '#DFF6FF' : '#FFFFFF');
  }
}

export const art = {
  ...HF,
  name: 'xihei',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...HF.scenes,
    westsea: sceneWestSea,
    bound: sceneBound,
  },
};
