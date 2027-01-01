// ============================================================
//  levels/l75/art.js —— 67-1 · 七绝山（theme: qijue，基于 l33 pingding 派生）
//  第67回：驼罗庄红鳞大蟒，悟空八戒斗蟒蛇精；八戒拱开稀柿衕
//  终点「七绝山」（goalKind: python）
//  两幕：红鳞大蟒 / 八戒拱路
// ============================================================
import { art as PD } from '../l33/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 红鳞大蟒 ---------------- */
export function drawPython(ctx, x, y, t, s = 2.0) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 蛇身（盘绕，三圈）
  for (let i = 0; i < 3; i++) {
    const rx = 130 - i * 22;
    const ry = 76 - i * 14;
    const yy = -30 - i * 46;
    const g = ctx.createLinearGradient(-rx, yy, rx, yy);
    g.addColorStop(0, '#7A2A22'); g.addColorStop(0.4, '#C8443A'); g.addColorStop(0.75, '#E88A4A'); g.addColorStop(1, '#8A2E24');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(Math.sin(t * 0.8 + i) * 10, yy, rx, ry, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    // 鳞纹
    ctx.strokeStyle = 'rgba(255,220,160,0.35)'; ctx.lineWidth = 2.4;
    for (let k = -3; k <= 3; k++) {
      ctx.beginPath();
      ctx.arc(k * 30 + Math.sin(t * 0.8 + i) * 10, yy, 12, 1.15 * Math.PI, 1.85 * Math.PI);
      ctx.stroke();
    }
  }
  // 颈 + 头（抬起，肉冠）
  const hx = 70 + Math.sin(t * 1.4) * 16;
  const hy = -190 + Math.sin(t * 1.1) * 12;
  ctx.strokeStyle = '#C8443A'; ctx.lineWidth = 34; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(20, -110);
  ctx.quadraticCurveTo(90, -150, hx, hy);
  ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 头（大口）
  ctx.fillStyle = '#B83A30';
  ctx.beginPath(); ctx.ellipse(hx, hy - 6, 44, 30, 0.1, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 上颚（张开）
  ctx.save();
  ctx.translate(hx - 6, hy - 20);
  ctx.rotate(-0.42 + Math.sin(t * 2.4) * 0.08);
  ctx.fillStyle = '#C8443A';
  ctx.beginPath(); ctx.ellipse(0, 0, 46, 20, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 牙
  ctx.fillStyle = '#FFF6E0';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 14, 8); ctx.lineTo(i * 14 + 5, 26); ctx.lineTo(i * 14 + 10, 8);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  // 眼（黄，凶）
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.arc(hx + 18, hy - 14, 8, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2A1410';
  ctx.beginPath(); ctx.arc(hx + 19, hy - 14, 3.4, 0, TAU); ctx.fill();
  // 舌（分叉）
  ctx.strokeStyle = '#E85A6A'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(hx - 30, hy + 2);
  ctx.quadraticCurveTo(hx - 70, hy + 22 + Math.sin(t * 5) * 10, hx - 96, hy + 8);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(hx - 96, hy + 8); ctx.lineTo(hx - 116, hy - 4);
  ctx.moveTo(hx - 96, hy + 8); ctx.lineTo(hx - 114, hy + 22);
  ctx.stroke();
  ctx.restore();
}

/* ---------------- 稀柿衕（烂柿子堆成的污秽山沟） ---------------- */
export function drawRottenGully(ctx, cx, by, t, s = 1) {
  ctx.save();
  ctx.translate(cx, by); ctx.scale(s, s);
  // 沟（黑褐堆）
  ctx.fillStyle = '#4A3418';
  ctx.beginPath();
  ctx.moveTo(-320, 0); ctx.quadraticCurveTo(-160, -140, 0, -170);
  ctx.quadraticCurveTo(180, -130, 320, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 烂柿子（橘黄小圆点，密密麻麻）
  for (let i = 0; i < 40; i++) {
    const a = (i * 37) % 360;
    const px = Math.cos(a * Math.PI / 180) * (60 + (i % 6) * 36);
    const py = -30 - Math.abs(Math.sin(a * Math.PI / 180)) * (80 + (i % 4) * 22);
    ctx.fillStyle = i % 3 === 0 ? '#E8912A' : i % 3 === 1 ? '#C86A1E' : '#8A5A22';
    ctx.beginPath(); ctx.arc(px, py, 8 + (i % 3), 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(50,30,10,0.6)'; ctx.lineWidth = 1.4; ctx.stroke();
  }
  // 臭气（上升波浪）
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.4 + i * 0.2) % 1;
    ctx.strokeStyle = `rgba(150,160,90,${0.3 * (1 - ph)})`;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-200 + i * 100, -120);
    ctx.quadraticCurveTo(-190 + i * 100 + Math.sin(t * 2 + i) * 24, -190 - ph * 60, -200 + i * 100, -250 - ph * 80);
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 终点：七绝山（goalKind: python） ---------------- */
function drawPythonGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 480 || x + w < -480) return;
  const cx = x + w / 2, by = y + h;

  // 山中妖气（红褐）
  const gl = ctx.createLinearGradient(0, by - 520, 0, by);
  gl.addColorStop(0, 'rgba(160,50,40,0)');
  gl.addColorStop(0.6, `rgba(160,60,44,${0.16 + Math.sin(t * 1.8) * 0.06})`);
  gl.addColorStop(1, 'rgba(180,70,50,0.28)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 340, by - 520, 680, 520);

  // 山（三峰，暗绿）
  ctx.fillStyle = '#22331E';
  ctx.beginPath();
  ctx.moveTo(cx - 330, by); ctx.lineTo(cx - 230, by - 250);
  ctx.lineTo(cx - 90, by - 300); ctx.lineTo(cx + 30, by - 180);
  ctx.lineTo(cx + 150, by - 320); ctx.lineTo(cx + 260, by - 200);
  ctx.lineTo(cx + 330, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 山名碑
  oRR(ctx, cx - 100, by - 200, 200, 52, 6, '#16240F', '#A8D890', 2.8);
  ctx.fillStyle = '#E4F6D0';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('七 绝 山', cx, by - 173);

  // 大蟒（盘在山前）
  drawPython(ctx, cx + 60, by - 10, t, 1.65);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 250 + (i * 61) % 500, by - 30 - ph * 480, 2.8 + (i % 3), i % 2 ? '#FFD8B0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'python') {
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
    if (e.x + e.w < cam - 480 || e.x > cam + W + 480) continue;
    drawPythonGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：红鳞大蟒 ---------------- */
function scenePython(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A1420');
  g.addColorStop(0.36, '#2E2434');
  g.addColorStop(0.72, '#6A5A3E');
  g.addColorStop(1, '#100E12');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 山
  ctx.fillStyle = 'rgba(30,40,26,0.92)';
  ctx.beginPath();
  ctx.moveTo(0, 470); ctx.lineTo(0, 240); ctx.lineTo(220, 170);
  ctx.lineTo(440, 280); ctx.lineTo(700, 190); ctx.lineTo(980, 290);
  ctx.lineTo(W, 230); ctx.lineTo(W, 470);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#181410';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2E2820';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 大蟒（右，抬头吐信）
  drawPython(ctx, 740, 470, t, 1.75);

  // 悟空（中左，举棒）
  ctx.save();
  ctx.translate(250, 470); ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 1.4) % 1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 八戒（左，举耙）
  ctx.save();
  ctx.translate(430, 470); ctx.scale(2.2, 2.2);
  const pb = pose({ animT: t, onGround: true, attackT: (t * 1.4 + 0.5) % 1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();

  // 大蟒话泡
  ctx.save();
  ctx.translate(700, 150);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,238,224,0.95)', '#8A2E20', 2.4);
  ctx.beginPath();
  ctx.moveTo(-50, 30); ctx.lineTo(-74, 52); ctx.lineTo(-26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,238,224,0.95)'; ctx.fill();
  ctx.fillStyle = '#5A1A12';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('驼罗庄的童男童女，都被我吃了', 0, -12);
  ctx.fillText('你两个和尚也留下罢！', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(250, 176);
  oRR(ctx, -120, -30, 240, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('八戒，钻他肚子里去！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#FFD8B0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：八戒拱路 ---------------- */
function scenePave(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#241C14');
  g.addColorStop(0.36, '#3E3220');
  g.addColorStop(0.72, '#8A7442');
  g.addColorStop(1, '#140E08');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#20180E';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#463A1E';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 稀柿衕（右侧烂柿山）
  drawRottenGully(ctx, 760, 470, t, 1.0);

  // 八戒（中，变大猪拱路）
  ctx.save();
  ctx.translate(430, 470); ctx.scale(2.7, 2.7);
  const pb = pose({ animT: t, onGround: true, attackT: (t * 1.6) % 1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 被拱飞的烂柿子
  for (let i = 0; i < 10; i++) {
    const ph = (t * 1.3 + i * 0.1) % 1;
    ctx.fillStyle = i % 2 ? '#E8912A' : '#C86A1E';
    ctx.beginPath();
    ctx.arc(540 + ph * 130 + i * 6, 430 - Math.sin(ph * Math.PI) * 90, 7, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(50,30,10,0.6)'; ctx.lineWidth = 1.4; ctx.stroke();
  }

  // 唐僧（左，掩鼻）
  ctx.save();
  ctx.translate(200, 470); ctx.scale(2.3, 2.3);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 八戒话泡
  ctx.save();
  ctx.translate(420, 150);
  oRR(ctx, -150, -36, 300, 72, 14, 'rgba(255,252,238,0.95)', INK, 2.2);
  ctx.beginPath();
  ctx.moveTo(50, 32); ctx.lineTo(74, 54); ctx.lineTo(26, 32);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#7A4A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('老头子，把饭做饱些！', 0, -13);
  ctx.fillText('老猪变个大猪，拱开这条稀柿衕！', 0, 13);
  ctx.restore();
  // 唐僧话泡
  ctx.save();
  ctx.translate(200, 186);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('这气味……阿弥陀佛', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.34 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 300, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

export const art = {
  ...PD,
  name: 'qijue',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...PD.scenes,
    python: scenePython,
    pave: scenePave,
  },
};
