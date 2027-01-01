// ============================================================
//  levels/l92/art.js —— 90-1 · 太乙收元圣（theme: taiyi，基于 l91 zhujie 派生）
//  第90回：太乙救苦天尊降临，一声喝破，九灵元圣现出九头狮子原形，
//          由狮奴牵着回妙岩宫；黄狮精被打死
//  终点「妙岩宫」（goalKind: taiyi）
//  两幕：天尊降临 / 收九灵元圣
// ============================================================
import { art as ZJ, drawNinelion } from '../l91/art.js';
import { drawYellowLion } from '../l90/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 太乙救苦天尊（道装仙真，九色莲台，掌中宝珠） ---------------- */
export function drawTaiyi(ctx, x, y, t, s = 2.3) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 仙光（青金）
  for (let i = 0; i < 3; i++) {
    const r = 92 - i * 20;
    const g = ctx.createRadialGradient(0, -140, r * 0.2, 0, -140, r);
    g.addColorStop(0, `rgba(180,246,255,${0.3 + Math.sin(t * 1.5 + i) * 0.08})`);
    g.addColorStop(1, 'rgba(140,220,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, -140, r, 0, TAU); ctx.fill();
  }
  // 莲台
  ctx.fillStyle = '#F2E8F6';
  ctx.beginPath(); ctx.ellipse(0, -8, 46, 16, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#B89AC8'; ctx.lineWidth = 2; ctx.stroke();
  // 道袍（青金）
  const bg = ctx.createLinearGradient(0, -120, 0, -12);
  bg.addColorStop(0, '#9AE4F2'); bg.addColorStop(0.5, '#4A90B8'); bg.addColorStop(1, '#1E4664');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-30, -12); ctx.quadraticCurveTo(-38, -86, -18, -118);
  ctx.lineTo(18, -118); ctx.quadraticCurveTo(38, -86, 30, -12);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 云纹
  ctx.strokeStyle = 'rgba(240,250,255,0.6)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(0, -60, 14, 0.2 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  // 头 + 道冠
  sph(ctx, 0, -142, 20, 21, '#FFEEDA', '#F6D8BE', '#D2AE92', INK, 2);
  ctx.fillStyle = '#2A2630';
  ctx.beginPath(); ctx.arc(0, -158, 16, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-14, -160); ctx.lineTo(-6, -180); ctx.lineTo(0, -166);
  ctx.lineTo(6, -180); ctx.lineTo(14, -160); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 眼（慈而威）
  ctx.strokeStyle = '#2A2028'; ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(-9, -146, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.arc(9, -146, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  // 唇
  ctx.strokeStyle = '#C8504A'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(0, -130, 6, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  // 长须（黑，三缕）
  ctx.strokeStyle = '#2A2622'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  for (const sd of [-5, 0, 5]) {
    ctx.beginPath();
    ctx.moveTo(sd, -124); ctx.quadraticCurveTo(sd * 1.6, -100, sd * 0.6, -78);
    ctx.stroke();
  }
  // 掌中宝珠（放光）
  ctx.save();
  ctx.translate(46, -92);
  const gg = ctx.createRadialGradient(0, 0, 3, 0, 0, 40);
  gg.addColorStop(0, `rgba(255,252,220,${0.85 + Math.sin(t * 3) * 0.14})`);
  gg.addColorStop(1, 'rgba(255,236,150,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(0, 0, 40, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFF6C8';
  ctx.beginPath(); ctx.arc(0, 0, 11, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#C8A040'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  // 手中拂尘（左）
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-40, -70); ctx.lineTo(-56, -108); ctx.stroke();
  ctx.strokeStyle = '#F6F6F0'; ctx.lineWidth = 2.4;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(-56, -108);
    ctx.quadraticCurveTo(-62 + i * 4, -124, -56 + i * 7, -140);
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 狮奴（牵狮童子） ---------------- */
export function drawLionBoy(ctx, x, y, t, s = 2.0) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.5) * 1.2);
  // 短褂
  ctx.fillStyle = '#C85A3A';
  ctx.beginPath();
  ctx.moveTo(-13, 0); ctx.quadraticCurveTo(-16, -30, -7, -42);
  ctx.lineTo(7, -42); ctx.quadraticCurveTo(16, -30, 13, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 头 + 双髻
  sph(ctx, 0, -50, 8.4, 8.8, '#FFE6CE', '#F6D2B6', '#D2A88C', INK, 1.4);
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#2A1E18';
    ctx.beginPath(); ctx.arc(sd * 8, -58, 4.4, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = '#2A1E18';
  ctx.beginPath(); ctx.arc(-3, -51, 1.5, 0, TAU); ctx.arc(3, -51, 1.5, 0, TAU); ctx.fill();
  // 牵绳（金索）
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(14, -26);
  ctx.quadraticCurveTo(44, -16 + Math.sin(t * 2.4) * 8, 74, -30);
  ctx.stroke();
  ctx.restore();
}

/* ---------------- 背景：妙岩宫（云宫，青金） ---------------- */
function drawTaiyiBg(ctx, t, camX) {
  ZJ.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(30,50,72,0.56)');
  g.addColorStop(0.5, 'rgba(70,110,140,0.4)');
  g.addColorStop(1, 'rgba(18,30,44,0.62)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 祥云（视差 0.6，慢飘）
  for (let i = 0; i < 5; i++) {
    const fx = ((i * 300 - camX * 0.6 + t * 18) % (W + 400) + W + 400) % (W + 400) - 200;
    ctx.fillStyle = `rgba(226,246,255,${0.2 + (i % 2) * 0.08})`;
    ctx.beginPath();
    ctx.ellipse(fx, 300 + (i % 3) * 44, 170, 40, 0, 0, TAU);
    ctx.fill();
  }
}

/* ---------------- 终点：妙岩宫（goalKind: taiyi） ---------------- */
function drawTaiyiGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 480 || x + w < -480) return;
  const cx = x + w / 2, by = y + h;

  // 万道仙光
  const gl = ctx.createRadialGradient(cx, by - 300, 40, cx, by - 300, 470);
  gl.addColorStop(0, `rgba(210,250,255,${0.3 + Math.sin(t * 1.7) * 0.09})`);
  gl.addColorStop(1, 'rgba(160,220,255,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 470, by - 720, 940, 740);
  for (let i = 0; i < 14; i++) {
    const a = i * (TAU / 14) + t * 0.12;
    ctx.strokeStyle = `rgba(236,252,255,${0.2 + Math.sin(t * 2 + i) * 0.09})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 110, by - 320 + Math.sin(a) * 110);
    ctx.lineTo(cx + Math.cos(a) * 380, by - 320 + Math.sin(a) * 380);
    ctx.stroke();
  }
  // 妙岩宫（云台 + 门）
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = 'rgba(238,250,255,0.92)';
    ctx.beginPath();
    ctx.ellipse(cx - 240 + i * 120, by - 26, 74, 24, 0, 0, TAU);
    ctx.fill();
  }
  oRR(ctx, cx - 118, by - 300, 236, 50, 6, '#0E2432', '#A8E0F4', 2.8);
  ctx.fillStyle = '#DCF4FF';
  ctx.font = `800 23px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('妙 岩 宫', cx, by - 274);

  // 太乙天尊（中左）
  drawTaiyi(ctx, cx - 150, by - 26, t, 1.7);
  // 九灵元圣（中右，被牵回的九头狮子）
  drawNinelion(ctx, cx + 170, by - 26, t, 0.95);
  // 狮奴（右，牵金索）
  drawLionBoy(ctx, cx + 330, by - 26, t, 1.5);

  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.42 + i * 0.04) % 1;
    sparkle(ctx, cx - 300 + (i * 61) % 600, by - 30 - ph * 520, 2.8 + (i % 3), i % 2 ? '#DCF6FF' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'taiyi') {
    ZJ.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  ZJ.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 480 || e.x > cam + W + 480) continue;
    drawTaiyiGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：天尊降临 ---------------- */
function sceneTianzun(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#16283A');
  g.addColorStop(0.36, '#2E5074');
  g.addColorStop(0.72, '#A8C8DC');
  g.addColorStop(1, '#101C28');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = `rgba(240,252,255,${0.18 + (i % 2) * 0.07})`;
    ctx.beginPath();
    ctx.ellipse(120 + i * 250, 240 + (i % 3) * 44 + Math.sin(t * 0.9 + i) * 8, 150, 34, 0, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#121A24';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A4A58';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 太乙天尊（中）
  drawTaiyi(ctx, 470, 470, t, 2.3);
  // 九灵元圣（右，低头）
  drawNinelion(ctx, 760, 470, t, 0.9);
  // 狮奴（左下）
  drawLionBoy(ctx, 250, 470, t, 1.9);
  // 悟空（左，合十）
  ctx.save();
  ctx.translate(170, 470); ctx.scale(2.2, 2.2);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 天尊话泡
  ctx.save();
  ctx.translate(470, 120);
  oRR(ctx, -160, -36, 320, 72, 14, 'rgba(240,252,255,0.95)', '#4A8AB0', 2.6);
  ctx.beginPath();
  ctx.moveTo(60, 32); ctx.lineTo(84, 54); ctx.lineTo(36, 32);
  ctx.closePath(); ctx.fillStyle = 'rgba(240,252,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#123246';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这九灵元圣是我坐骑九头狮子', 0, -13);
  ctx.fillText('叫它一声，它便回去了', 0, 13);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(170, 176);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('求天尊收他！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 340, 2.4 + (i % 3), i % 2 ? '#DCF6FF' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：收九灵元圣 ---------------- */
function sceneEnd(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#16283A');
  g.addColorStop(0.36, '#2E5074');
  g.addColorStop(0.72, '#A8C8DC');
  g.addColorStop(1, '#101C28');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#121A24';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A4A58';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 太乙天尊（左，指喝）
  drawTaiyi(ctx, 300, 470, t, 2.0);
  // 九灵元圣（中，伏地现原形九头狮）
  ctx.save();
  ctx.translate(620, 470);
  ctx.rotate(0.06);
  drawNinelion(ctx, 0, 0, t, 1.05);
  ctx.restore();
  // 狮奴（右，金索）
  drawLionBoy(ctx, 860, 470, t, 1.9);
  // 黄狮精（右下，倒地）
  ctx.save();
  ctx.translate(370, 470);
  ctx.rotate(1.32);
  drawYellowLion(ctx, 0, 0, t, 0.74);
  ctx.restore();

  // 天尊话泡
  ctx.save();
  ctx.translate(300, 130);
  oRR(ctx, -150, -34, 300, 68, 14, 'rgba(240,252,255,0.95)', '#4A8AB0', 2.6);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(240,252,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#123246';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('元圣，休得无礼，随我回去！', 0, -12);
  ctx.fillText('这黄狮精，就由你们处置', 0, 12);
  ctx.restore();
  // 狮奴话泡
  ctx.save();
  ctx.translate(860, 168);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('九灵元圣，走罢！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 151) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#DCF6FF' : '#FFFFFF');
  }
}

export const art = {
  ...ZJ,
  name: 'taiyi',
  staticTiles: true,
  drawBackground: drawTaiyiBg,
  drawEntities,
  scenes: {
    ...ZJ.scenes,
    tianzun: sceneTianzun,
    end: sceneEnd,
  },
};
