// ============================================================
//  levels/l70/art.js —— 62-2 · 碧波潭（theme: bibo，基于 l55 shuizhai 派生）
//  第62-63回：乱石山碧波潭万圣龙王与九头虫盗取舍利，悟空八戒下水开战
//  终点「九头虫」（goalKind: jiutou）
//  两幕：九头妖现 / 水底大战
// ============================================================
import { art as SZ } from '../l55/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 九头虫（九个头 + 一身） ---------------- */
export function drawJiutou(ctx, x, y, t, s = 2.2) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.2) * 2);
  // 身（紫黑妖躯）
  const rg = ctx.createLinearGradient(0, -70, 0, 0);
  rg.addColorStop(0, '#5A3A6E'); rg.addColorStop(0.6, '#34203F'); rg.addColorStop(1, '#180E20');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-30, 0); ctx.quadraticCurveTo(-38, -60, -20, -80);
  ctx.lineTo(20, -80); ctx.quadraticCurveTo(38, -60, 30, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 鳞纹
  ctx.strokeStyle = 'rgba(200,160,230,0.35)'; ctx.lineWidth = 1.6;
  for (let r = 0; r < 4; r++) {
    for (let c = -2; c <= 2; c++) {
      ctx.beginPath();
      ctx.arc(c * 11 + (r % 2 ? 5 : 0), -12 - r * 15, 6, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }
  }
  // 九个头（扇形排开，各带长颈）
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI * 0.92 + (i / 8) * Math.PI * 0.84;
    const sway = Math.sin(t * 1.8 + i * 0.7) * 10;
    const hx = Math.cos(a) * 92 + sway;
    const hy = -96 + Math.sin(a) * 78;
    // 颈
    ctx.strokeStyle = '#4A2E5C'; ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -80);
    ctx.quadraticCurveTo(hx * 0.5, hy * 0.4 - 20, hx, hy);
    ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    // 头
    const col = i % 3 === 0 ? '#6E4488' : i % 3 === 1 ? '#4E4E92' : '#5E3A72';
    sph(ctx, hx, hy, 15, 15, col, '#432A55', '#2A1832', INK, 1.8);
    // 眼（黄）
    ctx.fillStyle = '#FFE066';
    ctx.beginPath();
    ctx.arc(hx - 5, hy - 4, 3.6, 0, TAU);
    ctx.arc(hx + 5, hy - 4, 3.6, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#1E1226';
    ctx.beginPath();
    ctx.arc(hx - 5, hy - 4, 1.6, 0, TAU);
    ctx.arc(hx + 5, hy - 4, 1.6, 0, TAU);
    ctx.fill();
    // 口（獠牙）
    ctx.fillStyle = '#1A1020';
    ctx.beginPath(); ctx.ellipse(hx, hy + 7, 6, 3.6, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFF2C0';
    ctx.fillRect(hx - 4, hy + 6, 2, 4);
    ctx.fillRect(hx + 2, hy + 6, 2, 4);
  }
  ctx.restore();
}

/* ---------------- 万圣龙王 ---------------- */
export function drawWansheng(ctx, x, y, t, s = 2.4) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 1.4);
  // 龙王袍（深青 + 金）
  const rg = ctx.createLinearGradient(0, -50, 0, 0);
  rg.addColorStop(0, '#2E6E86'); rg.addColorStop(0.6, '#1A4458'); rg.addColorStop(1, '#0C2028');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-17, 0); ctx.quadraticCurveTo(-20, -36, -9, -48);
  ctx.lineTo(9, -48); ctx.quadraticCurveTo(20, -36, 17, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 鳞纹
  ctx.strokeStyle = 'rgba(200,240,250,0.35)'; ctx.lineWidth = 1.4;
  for (let i = 0; i < 3; i++) {
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.arc(-9 + k * 9 + (i % 2) * 4, -12 - i * 11, 4.6, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }
  }
  // 龙首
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
  // 王冠
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-12, -70); ctx.lineTo(-12, -80); ctx.lineTo(-6, -74);
  ctx.lineTo(0, -84); ctx.lineTo(6, -74); ctx.lineTo(12, -80);
  ctx.lineTo(12, -70); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
}

/* ---------------- 终点：九头虫（goalKind: jiutou） ---------------- */
function drawJiutouGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 480 || x + w < -480) return;
  const cx = x + w / 2, by = y + h;

  // 潭水幽光
  const gl = ctx.createRadialGradient(cx, by - 240, 30, cx, by - 240, 460);
  gl.addColorStop(0, `rgba(120,200,220,${0.26 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(90,170,190,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 660, 920, 700);

  // 水府门（后景）
  ctx.fillStyle = '#12303C';
  ctx.fillRect(cx - 260, by - 300, 520, 300);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
  ctx.strokeRect(cx - 260, by - 300, 520, 300);
  ctx.fillStyle = '#0A1E26';
  ctx.beginPath();
  ctx.moveTo(cx - 70, by); ctx.lineTo(cx - 70, by - 170);
  ctx.quadraticCurveTo(cx, by - 230, cx + 70, by - 170);
  ctx.lineTo(cx + 70, by); ctx.closePath(); ctx.fill();
  // 匾「碧波潭」
  oRR(ctx, cx - 110, by - 356, 220, 48, 6, '#0C2028', '#8AD8E0', 2.8);
  ctx.fillStyle = '#C8F2F8';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('碧 波 潭', cx, by - 331);

  // 九头虫（中，九头齐出）
  drawJiutou(ctx, cx + 30, by - 20, t, 1.7);
  // 万圣龙王（左）
  drawWansheng(ctx, cx - 210, by - 6, t, 1.9);

  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.5 + i * 0.038) % 1;
    ctx.fillStyle = `rgba(255,236,150,${0.5 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(cx - 250 + (i * 61) % 500, by - 20 - ph * 480, 2.4 + (i % 3), 0, TAU);
    ctx.fill();
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'jiutou') {
    SZ.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  SZ.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 480 || e.x > cam + W + 480) continue;
    drawJiutouGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：九头妖现 ---------------- */
function sceneJiutou(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#08181E');
  g.addColorStop(0.4, '#10333E');
  g.addColorStop(0.76, '#1E5560');
  g.addColorStop(1, '#04101A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 光柱（潭底）
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = `rgba(150,220,240,${0.08 + (i % 2) * 0.04})`;
    ctx.beginPath();
    ctx.moveTo(200 + i * 300, 0); ctx.lineTo(280 + i * 300, 0);
    ctx.lineTo(400 + i * 300, 470); ctx.lineTo(160 + i * 300, 470);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#12303A';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#234C56';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 九头虫（右，九头齐现）
  drawJiutou(ctx, 720, 470, t, 1.55);

  // 悟空（左，举棒）
  ctx.save();
  ctx.translate(220, 470); ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 1.4) % 1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 八戒（左中，举耙）
  ctx.save();
  ctx.translate(400, 470); ctx.scale(2.3, 2.3);
  const pb = pose({ animT: t, onGround: true, attackT: (t * 1.4 + 0.5) % 1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();

  // 九头虫话泡
  ctx.save();
  ctx.translate(452, 150);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(232,244,246,0.95)', '#2E4A66', 2.4);
  ctx.beginPath();
  ctx.moveTo(-50, 30); ctx.lineTo(-74, 52); ctx.lineTo(-26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(232,244,246,0.95)'; ctx.fill();
  ctx.fillStyle = '#12303C';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我九个头，九张口', 0, -12);
  ctx.fillText('你一颗脑袋够我吃么？', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(220, 186);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('九个妖怪头，一棒一个！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.4 + i * 0.056) % 1;
    ctx.strokeStyle = `rgba(210,240,250,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(40 + (i * 97) % (W - 80), H - ph * 460, 4 + (i % 3) * 2, 0, TAU);
    ctx.stroke();
  }
}

/* ---------------- 结局幕：水底大战 ---------------- */
function sceneBattle(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#08181E');
  g.addColorStop(0.4, '#12343E');
  g.addColorStop(0.76, '#215C66');
  g.addColorStop(1, '#04101A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#12303A';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#234C56';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 九头虫（中，九头分扑）
  drawJiutou(ctx, 620, 470, t, 2.0);
  // 悟空（左，举棒相迎）
  ctx.save();
  ctx.translate(280, 470); ctx.scale(2.6, 2.6);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 1.6) % 1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 八戒（右，耙）
  ctx.save();
  ctx.translate(940, 470); ctx.scale(2.3, 2.3);
  const pb = pose({ animT: t, onGround: true, attackT: (t * 1.6 + 0.5) % 1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 交击火花
  ctx.save();
  ctx.translate(470, 330);
  const k = 0.6 + Math.abs(Math.sin(t * 5)) * 0.5;
  ctx.strokeStyle = `rgba(255,246,190,${0.7 * k})`;
  ctx.lineWidth = 7;
  for (let i = 0; i < 6; i++) {
    const a = i * (Math.PI / 3) + t * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 16, Math.sin(a) * 16);
    ctx.lineTo(Math.cos(a) * (50 * k), Math.sin(a) * (50 * k));
    ctx.stroke();
  }
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(260, 168);
  oRR(ctx, -132, -32, 264, 62, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 28); ctx.lineTo(74, 50); ctx.lineTo(28, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('八戒，打他颈根！头多无用！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.44 + i * 0.05) % 1;
    ctx.strokeStyle = `rgba(210,240,250,${0.42 * (1 - ph)})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(40 + (i * 89) % (W - 80), H - ph * 440, 5 + (i % 3) * 2, 0, TAU);
    ctx.stroke();
  }
}

export const art = {
  ...SZ,
  name: 'bibo',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...SZ.scenes,
    jiutou: sceneJiutou,
    battle: sceneBattle,
  },
};
