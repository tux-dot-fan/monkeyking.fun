// ============================================================
//  levels/l78/art.js —— 72-1 · 盘丝洞（theme: pansi，基于 l62 pipa 派生）
//  第72回：盘丝洞七蜘蛛精，濯垢泉沐浴；悟空变鹰叼衣，八戒变鱼戏水，蛛丝缠身
//  终点「盘丝洞」（goalKind: web）
//  两幕：濯垢泉 / 蛛丝缠八戒
// ============================================================
import { art as PP } from '../l62/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 蜘蛛精（七女妖之一） ---------------- */
export function drawSpiderGirl(ctx, x, y, t, s = 2.0, i = 0) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.5 + i) * 1.4);
  const cols = ['#C85A8A', '#8A6AC8', '#C8784A', '#5A9AC8', '#B85A5A', '#6AA87A', '#A86AB0'];
  const c = cols[i % cols.length];
  // 妖裙
  const rg = ctx.createLinearGradient(0, -46, 0, 0);
  rg.addColorStop(0, c); rg.addColorStop(1, '#3A1E36');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-17, -32, -7, -44);
  ctx.lineTo(7, -44); ctx.quadraticCurveTo(17, -32, 14, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 头 + 长发
  ctx.fillStyle = '#241820';
  ctx.beginPath(); ctx.ellipse(0, -52, 10, 12, 0, 0, TAU); ctx.fill();
  sph(ctx, 0, -52, 8.4, 8.8, '#FFE4DA', '#F8D0C2', '#DCA89A', INK, 1.3);
  // 蛛网纹发饰
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 1.4;
  for (let k = 0; k < 3; k++) {
    ctx.beginPath();
    ctx.moveTo(8, -62 - k * 3); ctx.lineTo(18 - k * 3, -54 - k * 4);
    ctx.stroke();
  }
  // 眼（妖媚红瞳）
  ctx.fillStyle = '#B8305A';
  ctx.beginPath(); ctx.arc(-3, -53, 1.6, 0, TAU); ctx.arc(3, -53, 1.6, 0, TAU); ctx.fill();
  // 唇
  ctx.strokeStyle = '#C8405A'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, -47, 2.6, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  // 蛛腿（背后四对）
  ctx.strokeStyle = '#2A1E2A'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (let k = 0; k < 4; k++) {
    const sy = -40 + k * 8;
    ctx.beginPath();
    ctx.moveTo(0, sy);
    ctx.quadraticCurveTo(26 + k * 4, sy - 14 + Math.sin(t * 2 + k + i) * 4, 40 + k * 2, sy + 6);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, sy);
    ctx.quadraticCurveTo(-26 - k * 4, sy - 14 + Math.sin(t * 2 + k + i) * 4, -40 - k * 2, sy + 6);
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 蛛丝网 ---------------- */
export function drawWeb(ctx, cx, cy, r, t, alpha = 0.7) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = `rgba(240,246,255,${alpha})`;
  ctx.lineWidth = 1.6;
  const spokes = 12;
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * TAU + Math.sin(t * 0.4) * 0.04;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    ctx.stroke();
  }
  for (let ring = 1; ring <= 4; ring++) {
    const rr = (r * ring) / 4;
    ctx.beginPath();
    for (let i = 0; i <= spokes; i++) {
      const a = (i / spokes) * TAU;
      const x = Math.cos(a) * rr, y = Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 背景：盘丝洞（蛛网密布的山洞） ---------------- */
function drawPansiBg(ctx, t, camX) {
  PP.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(26,18,34,0.76)');
  g.addColorStop(0.5, 'rgba(44,30,54,0.6)');
  g.addColorStop(1, 'rgba(16,12,22,0.8)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 洞顶垂下的蛛丝团（视差 0.6）
  const ox = ((-camX * 0.6) % 420 + 420) % 420 - 60;
  for (let i = 0; i < 5; i++) {
    const wx = ox + i * 420;
    ctx.save();
    ctx.globalAlpha = 0.5;
    drawWeb(ctx, wx, 60 + (i % 2) * 30, 90 + (i % 3) * 26, t);
    ctx.restore();
  }
}

/* ---------------- 终点：盘丝洞（goalKind: web） ---------------- */
function drawWebGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  // 洞中紫光
  const gl = ctx.createRadialGradient(cx, by - 220, 40, cx, by - 220, 420);
  gl.addColorStop(0, `rgba(232,180,255,${0.24 + Math.sin(t * 1.7) * 0.07})`);
  gl.addColorStop(1, 'rgba(190,120,230,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 640, 920, 680);

  // 洞口（岩壁拱门）
  ctx.fillStyle = '#2A1C30';
  ctx.beginPath();
  ctx.moveTo(cx - 250, by);
  ctx.quadraticCurveTo(cx - 240, by - 330, cx, by - 350);
  ctx.quadraticCurveTo(cx + 240, by - 330, cx + 250, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#120C18';
  ctx.beginPath();
  ctx.moveTo(cx - 190, by);
  ctx.quadraticCurveTo(cx - 180, by - 280, cx, by - 296);
  ctx.quadraticCurveTo(cx + 180, by - 280, cx + 190, by);
  ctx.closePath(); ctx.fill();

  // 洞口蛛网
  drawWeb(ctx, cx, by - 190, 160, t, 0.6);
  // 匾「盘丝洞」
  oRR(ctx, cx - 96, by - 300, 192, 48, 6, '#1A1020', '#C8A0E8', 2.8);
  ctx.fillStyle = '#F0DCFF';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('盘 丝 洞', cx, by - 276);

  // 七蜘蛛精（洞口成排）
  for (let i = 0; i < 7; i++) {
    const gx = cx - 150 + i * 50;
    drawSpiderGirl(ctx, gx, by - 4, t, 1.5, i);
  }
  // 悬着的丝卵（丝囊）
  for (let i = 0; i < 3; i++) {
    const sx = cx - 170 + i * 170;
    const sy = by - 250 + Math.sin(t * 1.4 + i) * 8;
    ctx.strokeStyle = 'rgba(240,246,255,0.6)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sx, by - 330); ctx.lineTo(sx, sy); ctx.stroke();
    ctx.fillStyle = 'rgba(248,246,255,0.9)';
    ctx.beginPath(); ctx.ellipse(sx, sy + 18, 20, 26, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  }

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 250 + (i * 61) % 500, by - 30 - ph * 460, 2.8 + (i % 3), i % 2 ? '#F0D8FF' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'web') {
    PP.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  PP.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawWebGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：濯垢泉 ---------------- */
function sceneSpring(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E2A3A');
  g.addColorStop(0.34, '#2E5A6E');
  g.addColorStop(0.62, '#6EB8C8');
  g.addColorStop(0.72, '#2A4A3A');
  g.addColorStop(1, '#101820');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 泉（水面）
  ctx.fillStyle = 'rgba(120,220,235,0.85)';
  ctx.beginPath(); ctx.ellipse(640, 470, 460, 90, 0, 0, TAU); ctx.fill();
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.5 + i * 0.2) % 1;
    ctx.strokeStyle = `rgba(255,255,255,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(640, 470, 80 + ph * 320, 20 + ph * 70, 0, 0, TAU);
    ctx.stroke();
  }
  // 岸边石
  ctx.fillStyle = '#3A423C';
  ctx.beginPath();
  ctx.moveTo(0, 470); ctx.quadraticCurveTo(200, 400, 420, 470);
  ctx.lineTo(420, 500); ctx.lineTo(0, 500); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#181E22';
  ctx.fillRect(0, 478, W, H - 478);

  ctx.save();
  ctx.translate(0, -92);

  // 七蜘蛛精（泉中戏水，只露上半身）
  for (let i = 0; i < 7; i++) {
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, W, 470); ctx.clip();
    drawSpiderGirl(ctx, 400 + i * 80, 520 + (i % 3) * 12, t, 1.8, i);
    ctx.restore();
  }
  // 悟空（左岸，变鹰的想法）
  ctx.save();
  ctx.translate(190, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 变出的鹰（左上盘旋）
  ctx.save();
  ctx.translate(880, 230 + Math.sin(t * 2) * 10);
  ctx.fillStyle = '#6A4A2A';
  ctx.beginPath();
  ctx.moveTo(-44, 0); ctx.quadraticCurveTo(-18, -22, 0, -6);
  ctx.quadraticCurveTo(18, -22, 44, 0);
  ctx.quadraticCurveTo(16, -8 + Math.sin(t * 6) * 4, 0, 4);
  ctx.quadraticCurveTo(-16, -8, -44, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(210, 150);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('七个女妖在濯垢泉洗澡', 0, -12);
  ctx.fillText('老孙变只鹰，叼了她们衣裳！', 0, 12);
  ctx.restore();
  // 女妖话泡
  ctx.save();
  ctx.translate(780, 176);
  oRR(ctx, -120, -30, 240, 60, 13, 'rgba(255,240,250,0.95)', '#8A3A6A', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,240,250,0.95)'; ctx.fill();
  ctx.fillStyle = '#5A1E44';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('洗得真痛快啊！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#D8F6FF' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：蛛丝缠八戒 ---------------- */
function sceneWeb(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A1422');
  g.addColorStop(0.36, '#2E2238');
  g.addColorStop(0.72, '#5A4A62');
  g.addColorStop(1, '#100C14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#161018';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#40304A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 大蛛网（中，缠住八戒）
  drawWeb(ctx, 560, 380, 210, t, 0.85);
  // 八戒（被丝缠，倒吊）
  ctx.save();
  ctx.translate(560, 470);
  ctx.rotate(Math.sin(t * 1.2) * 0.06);
  ctx.scale(2.1, 2.1);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 缠丝（三圈）
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = 'rgba(246,250,255,0.9)'; ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(560, 400 + i * 26, 62 - i * 6, 13, 0.12, 0, TAU);
    ctx.stroke();
  }
  // 三只蜘蛛精（右侧吐丝）
  drawSpiderGirl(ctx, 830, 450, t, 1.8, 0);
  drawSpiderGirl(ctx, 900, 456, t + 0.4, 1.7, 1);
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = 'rgba(246,250,255,0.7)'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(810, 400 + i * 16);
    ctx.quadraticCurveTo(720, 380 + i * 18 + Math.sin(t * 2 + i) * 6, 620, 390 + i * 20);
    ctx.stroke();
  }
  // 悟空（左，举棒）
  ctx.save();
  ctx.translate(220, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 1.4) % 1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 八戒话泡
  ctx.save();
  ctx.translate(560, 150);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(46, 30); ctx.lineTo(70, 52); ctx.lineTo(22, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#7A4A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('大师兄！这丝越缠越紧', 0, -12);
  ctx.fillText('老猪动不了啦！', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(220, 176);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('看你老孙一条棒！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.34 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 300, 2.4 + (i % 3), i % 2 ? '#F0D8FF' : '#FFFFFF');
  }
}

export const art = {
  ...PP,
  name: 'pansi',
  staticTiles: true,
  drawBackground: drawPansiBg,
  drawEntities,
  scenes: {
    ...PP.scenes,
    spring: sceneSpring,
    web: sceneWeb,
  },
};
