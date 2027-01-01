// ============================================================
//  levels/l80/art.js —— 73-2 · 毗蓝婆收蜈蚣（theme: pilan，基于 l79 huanghua 派生）
//  第73回：黎山老母指点，悟空请来紫云山千花洞毗蓝婆，绣花针破金光，多目怪现出蜈蚣原形
//  终点「绣花针」（goalKind: needle）
//  两幕：千花洞 / 一针破光
// ============================================================
import { art as HH, drawDuomu } from '../l79/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 毗蓝婆（老母，道婆装，持绣花针） ---------------- */
export function drawPilanpo(ctx, x, y, t, s = 2.3) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.2) * 1.0);
  // 道袍（青灰，破裟）
  const rg = ctx.createLinearGradient(0, -104, 0, -6);
  rg.addColorStop(0, '#8AA0A8'); rg.addColorStop(0.5, '#5A7078'); rg.addColorStop(1, '#2E4048');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-26, -6); ctx.quadraticCurveTo(-32, -74, -16, -100);
  ctx.lineTo(16, -100); ctx.quadraticCurveTo(32, -74, 26, -6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 补丁
  ctx.fillStyle = 'rgba(200,160,120,0.6)';
  ctx.fillRect(-14, -60, 14, 14); ctx.fillRect(4, -40, 12, 12);
  // 头（老妇，白发髻）
  sph(ctx, 0, -114, 17, 18, '#F0DCC0', '#E2C6A6', '#C2A282', INK, 2);
  // 白发
  ctx.fillStyle = '#E8E8E2';
  ctx.beginPath(); ctx.arc(0, -128, 16, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -146, 9, 0, TAU); ctx.fill();
  // 皱纹眉 / 眼（慈和带威）
  ctx.strokeStyle = '#4A3A2A'; ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-11, -120); ctx.lineTo(-4, -118);
  ctx.moveTo(11, -120); ctx.lineTo(4, -118);
  ctx.stroke();
  ctx.fillStyle = '#2A2018';
  ctx.beginPath(); ctx.arc(-5.4, -113, 2.2, 0, TAU); ctx.arc(5.4, -113, 2.2, 0, TAU); ctx.fill();
  // 嘴
  ctx.strokeStyle = '#8A5A4A'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -106, 4, 0.18 * Math.PI, 0.82 * Math.PI); ctx.stroke();
  // 绣花针（在手，金光小针）
  ctx.save();
  ctx.translate(34, -74);
  ctx.rotate(-0.5 + Math.sin(t * 2) * 0.08);
  ctx.fillStyle = '#FFF2B0';
  ctx.beginPath();
  ctx.moveTo(-34, 0); ctx.lineTo(0, -4); ctx.lineTo(4, 0); ctx.lineTo(0, 4);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#C8A040'; ctx.lineWidth = 1.6; ctx.stroke();
  const gg = ctx.createRadialGradient(0, 0, 2, 0, 0, 34);
  gg.addColorStop(0, `rgba(255,240,160,${0.5 + Math.sin(t * 4) * 0.16})`);
  gg.addColorStop(1, 'rgba(255,220,110,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(0, 0, 34, 0, TAU); ctx.fill();
  ctx.restore();
  // 祥光
  for (let i = 0; i < 2; i++) {
    ctx.strokeStyle = `rgba(220,246,255,${0.34 - i * 0.12 + Math.sin(t * 1.5 + i) * 0.06})`;
    ctx.lineWidth = 6 - i * 2;
    ctx.beginPath(); ctx.arc(0, -114, 40 + i * 18, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 蜈蚣原形（多目怪现形） ---------------- */
export function drawCentipede(ctx, x, y, t, s = 1.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 长身（节节）
  for (let i = 0; i < 9; i++) {
    const bx = -90 + i * 24;
    const by = Math.sin(t * 2.2 + i * 0.6) * 14;
    ctx.fillStyle = i % 2 ? '#8A5A2A' : '#B8762A';
    ctx.beginPath(); ctx.ellipse(bx, by - 14, 16, 13, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  }
  // 百足（每节两只）
  ctx.strokeStyle = '#5A3A16'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const bx = -90 + i * 24;
    const by = Math.sin(t * 2.2 + i * 0.6) * 14;
    const sw = Math.sin(t * 5 + i) * 6;
    ctx.beginPath();
    ctx.moveTo(bx, by - 4); ctx.lineTo(bx - 8 + sw, by + 16);
    ctx.moveTo(bx, by - 4); ctx.lineTo(bx + 8 - sw, by + 16);
    ctx.stroke();
  }
  // 头（触角 + 大颚）
  const hx = 132, hy = Math.sin(t * 2.2 + 5) * 12 - 16;
  ctx.fillStyle = '#C8862A';
  ctx.beginPath(); ctx.ellipse(hx, hy, 22, 16, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 触角
  ctx.strokeStyle = '#6A4A20'; ctx.lineWidth = 3;
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(hx + 12, hy - 6);
    ctx.quadraticCurveTo(hx + 34, hy - 30 + sd * 6, hx + 26 + sd * 8, hy - 44);
    ctx.stroke();
  }
  // 颚
  ctx.strokeStyle = '#2A1A10'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(hx + 18, hy + 2); ctx.lineTo(hx + 34, hy + 8);
  ctx.moveTo(hx + 18, hy + 8); ctx.lineTo(hx + 32, hy + 18);
  ctx.stroke();
  // 眼（凶红）
  ctx.fillStyle = '#FF6A3A';
  ctx.beginPath(); ctx.arc(hx + 4, hy - 4, 3.4, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 背景：千花洞（紫云山，满地花） ---------------- */
function drawPilanBg(ctx, t, camX) {
  HH.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(26,30,52,0.5)');
  g.addColorStop(0.5, 'rgba(58,64,96,0.36)');
  g.addColorStop(1, 'rgba(18,20,32,0.6)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 千花（紫/粉/白，视差 0.7）
  for (let i = 0; i < 22; i++) {
    const fx = ((i * 97 - camX * 0.7) % (W + 80) + W + 80) % (W + 80) - 40;
    const fy = 300 + (i % 5) * 34 + Math.sin(t * 1.1 + i) * 5;
    const col = i % 3 === 0 ? '#D8A8F0' : i % 3 === 1 ? '#F0A8C8' : '#F6F0FF';
    ctx.fillStyle = col;
    for (let k = 0; k < 5; k++) {
      const a = k * (TAU / 5) + i;
      ctx.beginPath();
      ctx.ellipse(fx + Math.cos(a) * 5, fy + Math.sin(a) * 5, 4, 2.6, a, 0, TAU);
      ctx.fill();
    }
    ctx.fillStyle = '#FFE066';
    ctx.beginPath(); ctx.arc(fx, fy, 2.2, 0, TAU); ctx.fill();
  }
}

/* ---------------- 终点：绣花针（goalKind: needle） ---------------- */
function drawNeedleGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  // 金光（针光破空）
  const gl = ctx.createRadialGradient(cx, by - 280, 30, cx, by - 280, 460);
  gl.addColorStop(0, `rgba(255,250,210,${0.34 + Math.sin(t * 1.9) * 0.09})`);
  gl.addColorStop(1, 'rgba(255,236,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 680, 920, 720);

  // 紫云山 + 千花洞（简笔）
  ctx.fillStyle = '#3A3050';
  ctx.beginPath();
  ctx.moveTo(cx - 330, by); ctx.lineTo(cx - 230, by - 240);
  ctx.lineTo(cx - 60, by - 300); ctx.lineTo(cx + 90, by - 200);
  ctx.lineTo(cx + 230, by - 280); ctx.lineTo(cx + 330, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 洞口
  ctx.fillStyle = '#120E1A';
  ctx.beginPath();
  ctx.moveTo(cx - 110, by); ctx.quadraticCurveTo(cx - 100, by - 150, cx, by - 164);
  ctx.quadraticCurveTo(cx + 100, by - 150, cx + 110, by);
  ctx.closePath(); ctx.fill();
  // 匾「千花洞」
  oRR(ctx, cx - 88, by - 214, 176, 44, 6, '#1A1428', '#C8B0F0', 2.6);
  ctx.fillStyle = '#F0E6FF';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('千 花 洞', cx, by - 192);

  // 毗蓝婆（中左）
  drawPilanpo(ctx, cx - 150, by - 6, t, 2.0);
  // 绣花针（悬空，放大，斜刺）
  ctx.save();
  ctx.translate(cx, by - 270);
  ctx.rotate(-0.5 + Math.sin(t * 1.6) * 0.06);
  ctx.fillStyle = '#FFF6C8';
  ctx.beginPath();
  ctx.moveTo(-90, 0); ctx.lineTo(60, -12); ctx.lineTo(74, 0); ctx.lineTo(60, 12);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#C8A040'; ctx.lineWidth = 2.6; ctx.stroke();
  const ng = ctx.createRadialGradient(0, 0, 6, 0, 0, 120);
  ng.addColorStop(0, `rgba(255,244,170,${0.6 + Math.sin(t * 4) * 0.16})`);
  ng.addColorStop(1, 'rgba(255,220,110,0)');
  ctx.fillStyle = ng;
  ctx.beginPath(); ctx.arc(0, 0, 120, 0, TAU); ctx.fill();
  ctx.restore();
  // 光芒四射
  for (let i = 0; i < 12; i++) {
    const a = i * (TAU / 12) + t * 0.4;
    ctx.strokeStyle = `rgba(255,240,180,${0.3 + Math.sin(t * 3 + i) * 0.14})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 44, by - 270 + Math.sin(a) * 44);
    ctx.lineTo(cx + Math.cos(a) * 100, by - 270 + Math.sin(a) * 100);
    ctx.stroke();
  }
  // 蜈蚣原形（右，被破金光后现形）
  drawCentipede(ctx, cx + 230, by - 20, t, 1.25);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 250 + (i * 61) % 500, by - 30 - ph * 520, 2.8 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'needle') {
    HH.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  HH.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawNeedleGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：千花洞 ---------------- */
function scenePilan(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E2238');
  g.addColorStop(0.36, '#3A3E64');
  g.addColorStop(0.72, '#A8A0D0');
  g.addColorStop(1, '#14121E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 花田
  ctx.fillStyle = '#3A4A32';
  ctx.fillRect(0, 420, W, 60);
  for (let i = 0; i < 24; i++) {
    const fx = 30 + i * 54;
    const fy = 424 + (i % 3) * 14;
    const col = i % 3 === 0 ? '#D8A8F0' : i % 3 === 1 ? '#F0A8C8' : '#F6F0FF';
    ctx.fillStyle = col;
    for (let k = 0; k < 5; k++) {
      const a = k * (TAU / 5) + i;
      ctx.beginPath();
      ctx.ellipse(fx + Math.cos(a) * 6, fy + Math.sin(a) * 6, 4.4, 2.8, a, 0, TAU);
      ctx.fill();
    }
    ctx.fillStyle = '#FFE066';
    ctx.beginPath(); ctx.arc(fx, fy, 2.4, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = '#141A16';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A4A32';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 毗蓝婆（中，举针）
  drawPilanpo(ctx, 560, 470, t, 2.6);
  // 悟空（右，躬身请教）
  ctx.save();
  ctx.translate(860, 470); ctx.scale(2.3, 2.3);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 黎山老母（左，指点 → 简化老妇）
  ctx.save();
  ctx.translate(240, 470); ctx.scale(2.1, 2.1);
  ctx.fillStyle = '#C8B8A0';
  ctx.beginPath();
  ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-20, -40, -9, -52);
  ctx.lineTo(9, -52); ctx.quadraticCurveTo(20, -40, 16, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  sph(ctx, 0, -62, 9, 9.4, '#F0DCC0', '#E2C6A6', '#C2A282', INK, 1.5);
  ctx.fillStyle = '#E8E8E2';
  ctx.beginPath(); ctx.arc(0, -70, 9, Math.PI, 0); ctx.fill();
  ctx.restore();

  // 毗蓝婆话泡
  ctx.save();
  ctx.translate(560, 140);
  oRR(ctx, -150, -34, 300, 68, 14, 'rgba(246,252,255,0.95)', '#6A8A9A', 2.4);
  ctx.beginPath();
  ctx.moveTo(60, 30); ctx.lineTo(84, 52); ctx.lineTo(36, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(246,252,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#1E3A44';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我这绣花针，是在昴日星官日眼里', 0, -13);
  ctx.fillText('炼成的，最破他金光', 0, 13);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(860, 176);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('求菩萨降那多目怪！', 0, -1);
  ctx.restore();

  ctx.restore();

  // 花瓣
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.22 + i * 0.05) % 1;
    const fx = 40 + (i * 113) % (W - 80);
    const fy = 40 + ph * 420;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(216,168,240,0.7)' : i % 3 === 1 ? 'rgba(240,168,200,0.7)' : 'rgba(246,240,255,0.7)';
    ctx.beginPath(); ctx.ellipse(fx + Math.sin(t * 2 + i) * 12, fy, 5, 3, t + i, 0, TAU); ctx.fill();
  }
}

/* ---------------- 结局幕：一针破光 ---------------- */
function sceneCentipede(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#241C24');
  g.addColorStop(0.36, '#42303C');
  g.addColorStop(0.72, '#C8A45E');
  g.addColorStop(1, '#14100E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#1C1614';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#5A4526';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 碎裂的金光（被针破的残余）
  for (let i = 0; i < 8; i++) {
    const ph = (t * 0.7 + i * 0.12) % 1;
    ctx.strokeStyle = `rgba(255,238,160,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(360 + i * 40, 380, 40 + ph * 130, Math.PI * 0.1, Math.PI * 0.9);
    ctx.stroke();
  }

  // 毗蓝婆（左中，持针）
  drawPilanpo(ctx, 300, 470, t, 2.2);
  // 绣花针（中间飞刺，放大）
  ctx.save();
  ctx.translate(520, 340 + Math.sin(t * 3) * 8);
  ctx.rotate(-0.42);
  ctx.fillStyle = '#FFF6C8';
  ctx.beginPath();
  ctx.moveTo(-70, 0); ctx.lineTo(56, -11); ctx.lineTo(70, 0); ctx.lineTo(56, 11);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#C8A040'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.restore();

  // 多目怪倒地现形（右：道士半身 + 蜈蚣身）
  drawDuomu(ctx, 880, 470, t, 1.15, 0);
  drawCentipede(ctx, 690, 448, t, 1.6);

  // 毗蓝婆话泡
  ctx.save();
  ctx.translate(300, 130);
  oRR(ctx, -150, -36, 300, 72, 14, 'rgba(246,252,255,0.95)', '#6A8A9A', 2.4);
  ctx.beginPath();
  ctx.moveTo(60, 32); ctx.lineTo(84, 54); ctx.lineTo(36, 32);
  ctx.closePath(); ctx.fillStyle = 'rgba(246,252,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#1E3A44';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这孽畜是个蜈蚣成精', 0, -13);
  ctx.fillText('我收他去，留他看门罢', 0, 13);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(690, 120);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('一针就破了！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

export const art = {
  ...HH,
  name: 'pilan',
  staticTiles: true,
  drawBackground: drawPilanBg,
  drawEntities,
  scenes: {
    ...HH.scenes,
    pilan: scenePilan,
    centipede: sceneCentipede,
  },
};
