// ============================================================
//  levels/l46/art.js —— 44-1 · 黑水河府（theme: heifu，基于 l45 heishui 派生）
//  第43回：沙僧下水寻师，与鼍龙赌斗，鼍龙闭门不出
//  终点「黑水河府」（goalKind: waterpalace）
//  两幕：水府囚僧 / 沙僧赌斗
// ============================================================
import { art as HS } from '../l45/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 鼍龙（人形，黑鳞甲） ---------------- */
export function drawTuolong(ctx, x, y, t, s = 2.6, defeated = false) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  if (!defeated) ctx.translate(0, Math.sin(t * 1.5) * 1.2);
  if (defeated) ctx.rotate(-1.3);
  // 黑鳞甲
  const rg = ctx.createLinearGradient(-16, -46, 16, 0);
  rg.addColorStop(0, '#4A8A7A'); rg.addColorStop(0.55, '#2E6258'); rg.addColorStop(1, '#173B34');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-19, -34, -8, -44);
  ctx.lineTo(8, -44); ctx.quadraticCurveTo(19, -34, 16, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 甲片
  ctx.strokeStyle = 'rgba(200,240,230,0.35)'; ctx.lineWidth = 1.4;
  for (let i = 0; i < 3; i++) {
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.arc(-9 + k * 9 + (i % 2) * 4, -10 - i * 11, 4.6, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }
  }
  // 头（鳄首，长吻）
  ctx.fillStyle = '#3A7A6A';
  ctx.beginPath();
  ctx.moveTo(-12, -56); ctx.quadraticCurveTo(-8, -72, 4, -70);
  ctx.quadraticCurveTo(26, -66, 34, -56);
  ctx.quadraticCurveTo(24, -46, 4, -46);
  ctx.quadraticCurveTo(-8, -46, -12, -56);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 牙
  ctx.fillStyle = '#FFFCF0';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(6 + i * 7, -52); ctx.lineTo(9 + i * 7, -44); ctx.lineTo(12 + i * 7, -52);
    ctx.closePath(); ctx.fill();
  }
  // 眼（金）
  ctx.fillStyle = '#FFD84A';
  ctx.beginPath(); ctx.ellipse(12, -62, 4.6, 3.6, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#7A1A12';
  ctx.beginPath(); ctx.ellipse(12, -62, 1.4, 3, 0, 0, TAU); ctx.fill();
  // 背棘
  ctx.fillStyle = '#1E4E44';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-2 - i * 3, -46); ctx.lineTo(-8 - i * 3, -58 - i * 2); ctx.lineTo(4 - i * 3, -48);
    ctx.closePath(); ctx.fill();
  }
  // 兵器（钢刀 / 铁锤）
  if (!defeated) {
    ctx.save();
    ctx.translate(18, -28);
    ctx.rotate(0.2 + Math.sin(t * 1.6) * 0.06);
    ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, -46); ctx.stroke();
    ctx.fillStyle = '#B8C4D2';
    ctx.beginPath();
    ctx.moveTo(-2, -46); ctx.lineTo(10, -54); ctx.lineTo(6, -30); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

/* ---------------- 终点：黑水河府（goalKind: waterpalace） ---------------- */
function drawWaterPalaceGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 水府幽光（青黑）
  const gl = ctx.createLinearGradient(0, by - 460, 0, by);
  gl.addColorStop(0, `rgba(60,140,140,${0.16 + Math.sin(t * 2) * 0.05})`);
  gl.addColorStop(1, 'rgba(30,90,96,0.34)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 360, by - 460, 720, 460);

  // 水府殿宇（黑石 + 青瓦）
  const pg = ctx.createLinearGradient(0, by - 330, 0, by);
  pg.addColorStop(0, '#2E4A48'); pg.addColorStop(0.6, '#1E3230'); pg.addColorStop(1, '#101C1C');
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.moveTo(cx - 220, by);
  ctx.lineTo(cx - 220, by - 200);
  ctx.lineTo(cx - 40, by - 300);
  ctx.lineTo(cx + 60, by - 300);
  ctx.lineTo(cx + 220, by - 200);
  ctx.lineTo(cx + 220, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#7AB0A8'; ctx.lineWidth = 2.4; ctx.stroke();
  // 门（洞口，幽深）
  ctx.fillStyle = '#050A0A';
  ctx.beginPath();
  ctx.moveTo(cx - 66, by); ctx.lineTo(cx - 66, by - 130);
  ctx.quadraticCurveTo(cx, by - 210, cx + 66, by - 130);
  ctx.lineTo(cx + 66, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4E8880'; ctx.lineWidth = 6; ctx.stroke();
  // 匾「黑水河府」
  oRR(ctx, cx - 96, by - 352, 192, 46, 6, '#0A1614', '#8AD0C6', 2.8);
  ctx.fillStyle = '#CFF6F0';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('黑水河府', cx, by - 328);

  // 两盏水府灯（青色）
  for (const sd of [-1, 1]) {
    const lx = cx + sd * 170, ly = by - 150;
    const lg = ctx.createRadialGradient(lx, ly, 4, lx, ly, 80);
    lg.addColorStop(0, `rgba(140,240,230,${0.6 + Math.sin(t * 3 + sd) * 0.14})`);
    lg.addColorStop(1, 'rgba(70,180,170,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(lx, ly, 80, 0, TAU); ctx.fill();
    ctx.fillStyle = '#7AD8CC';
    ctx.beginPath(); ctx.ellipse(lx, ly, 11, 15, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#2E6C64'; ctx.lineWidth = 2; ctx.stroke();
  }

  // 被囚的唐僧（石匣里探出头）
  ctx.save();
  ctx.translate(cx, by - 12);
  // 石匣
  ctx.fillStyle = '#5A6460';
  ctx.fillRect(-56, -74, 112, 76);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(-56, -74, 112, 76);
  ctx.fillStyle = '#3E4844';
  ctx.fillRect(-56, -78, 112, 12);
  ctx.strokeStyle = INK; ctx.strokeRect(-56, -78, 112, 12);
  // 匣缝透出的光（唐僧在里面）
  const cg = ctx.createLinearGradient(0, -78, 0, 2);
  cg.addColorStop(0, `rgba(255,240,190,${0.4 + Math.sin(t * 2.4) * 0.12})`);
  cg.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = cg;
  ctx.fillRect(-52, -76, 104, 78);
  ctx.restore();

  // 蟹将虾兵（两侧剪影）
  for (const sd of [-1, 1]) {
    const dx = cx + sd * 260;
    ctx.fillStyle = '#2A4A46';
    ctx.beginPath(); ctx.ellipse(dx, by - 40, 20, 26, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(dx, by - 70, 15, 0, TAU); ctx.fill();
    ctx.fillStyle = '#8AE0D6';
    ctx.beginPath(); ctx.arc(dx - 5, by - 72, 3, 0, TAU); ctx.arc(dx + 5, by - 72, 3, 0, TAU); ctx.fill();
    // 钳
    ctx.strokeStyle = '#2A4A46'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(dx + sd * 14, by - 50); ctx.lineTo(dx + sd * 34, by - 70); ctx.stroke();
  }

  // 上升气泡 + 光屑
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.4 + i * 0.05) % 1;
    const bx = cx - 240 + (i * 61) % 480;
    ctx.strokeStyle = `rgba(220,250,250,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(bx, by - ph * 420, 4 + (i % 4) * 2, 0, TAU); ctx.stroke();
  }
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.4 + i * 0.0625) % 1;
    sparkle(ctx, cx - 180 + (i * 53) % 360, by - 40 - ph * 380, 2.6 + (i % 3), i % 2 ? '#CFF6F0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'waterpalace') {
    HS.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  HS.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawWaterPalaceGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：水府囚僧 ---------------- */
function scenePalace(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#08181A');
  g.addColorStop(0.4, '#103034');
  g.addColorStop(0.75, '#1A4A48');
  g.addColorStop(1, '#050E10');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 水下光纹
  for (let i = 0; i < 7; i++) {
    ctx.strokeStyle = `rgba(150,230,225,${0.08 + Math.sin(t * 1.1 + i) * 0.03})`;
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(-40, 40 + i * 58);
    ctx.bezierCurveTo(260 + Math.sin(t + i) * 40, 20 + i * 58, 640 - Math.sin(t + i) * 40, 60 + i * 58, W + 40, 40 + i * 58);
    ctx.stroke();
  }
  ctx.fillStyle = '#0A1A1C';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#1A3A38';
  ctx.fillRect(0, 470, W, 6);

  ctx.save();
  ctx.translate(0, -92);

  // 石匣中的唐僧（中）
  ctx.fillStyle = '#5A6460';
  ctx.fillRect(430, 396, 130, 80);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(430, 396, 130, 80);
  ctx.fillStyle = '#3E4844';
  ctx.fillRect(430, 388, 130, 12);
  ctx.strokeStyle = INK; ctx.strokeRect(430, 388, 130, 12);
  // 匣中透出的僧光
  const cg = ctx.createRadialGradient(495, 430, 6, 495, 430, 90);
  cg.addColorStop(0, `rgba(255,240,190,${0.34 + Math.sin(t * 2.2) * 0.1})`);
  cg.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = cg;
  ctx.beginPath(); ctx.arc(495, 430, 90, 0, TAU); ctx.fill();

  // 鼍龙（中右，得意）
  drawTuolong(ctx, 700, 470, t, 2.8);
  // 鼍龙话泡
  ctx.save();
  ctx.translate(690, 180);
  oRR(ctx, -122, -32, 244, 64, 13, 'rgba(226,250,246,0.95)', '#2E6C60', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 28); ctx.lineTo(-64, 50); ctx.lineTo(-18, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(226,250,246,0.95)'; ctx.fill();
  ctx.fillStyle = '#0E3A32';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('唐僧已困石匣，待我请舅爷', 0, -12);
  ctx.fillText('同吃长生！', 0, 12);
  ctx.restore();

  // 沙僧（左，赶来救师）
  ctx.save();
  ctx.translate(280, 470); ctx.scale(2.6, 2.6);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' };
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  // 沙僧话泡
  ctx.save();
  ctx.translate(270, 210);
  oRR(ctx, -104, -28, 208, 54, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 24); ctx.lineTo(64, 46); ctx.lineTo(20, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('快放我师父出来！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.5 + i * 0.05) % 1;
    const bx = 60 + (i * 97) % (W - 120);
    ctx.strokeStyle = `rgba(220,250,250,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(bx, H - 60 - ph * 420, 4 + (i % 4) * 2, 0, TAU); ctx.stroke();
  }
}

/* ---------------- 结局幕：沙僧赌斗 ---------------- */
function sceneDuel(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0A1A1E');
  g.addColorStop(0.36, '#143438');
  g.addColorStop(0.72, '#1E4E4A');
  g.addColorStop(1, '#06100E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 水下沙地
  ctx.fillStyle = '#101E18';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#23443A';
  ctx.fillRect(0, 470, W, 6);
  // 石块 / 水草
  for (let i = 0; i < 10; i++) {
    const px = 60 + i * 120;
    ctx.fillStyle = 'rgba(30,70,60,0.9)';
    ctx.beginPath();
    ctx.ellipse(px, 486, 34, 14, 0, 0, TAU);
    ctx.fill();
  }

  ctx.save();
  ctx.translate(0, -92);

  // 沙僧（左，月牙铲猛打）
  ctx.save();
  ctx.translate(320, 470); ctx.scale(2.7, 2.7);
  const ps = pose({ animT: t, onGround: true, attackT: 0.6, forceAng: -1 });
  ps.hero = { body: 'sha' };
  drawHeroBody(ctx, ps, t);
  ctx.restore();

  // 鼍龙（右，招架）
  drawTuolong(ctx, 700, 470, t, 2.8);

  // 兵器交击火花
  const sx = 520, sy = 372;
  const fl = ctx.createRadialGradient(sx, sy, 4, sx, sy, 110);
  fl.addColorStop(0, 'rgba(255,252,230,1)');
  fl.addColorStop(0.4, 'rgba(200,240,230,0.6)');
  fl.addColorStop(1, 'rgba(120,220,200,0)');
  ctx.fillStyle = fl;
  ctx.beginPath(); ctx.arc(sx, sy, 110, 0, TAU); ctx.fill();
  ctx.save();
  ctx.globalAlpha = 0.85 + Math.sin(t * 11) * 0.15;
  ctx.strokeStyle = '#FFFDF0'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  const cr = 44 + Math.sin(t * 11) * 10;
  ctx.beginPath();
  ctx.moveTo(sx - cr, sy); ctx.lineTo(sx + cr, sy);
  ctx.moveTo(sx, sy - cr * 0.8); ctx.lineTo(sx, sy + cr * 0.8);
  ctx.stroke();
  ctx.restore();

  // 沙僧话泡
  ctx.save();
  ctx.translate(300, 190);
  oRR(ctx, -110, -28, 220, 56, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 24); ctx.lineTo(64, 46); ctx.lineTo(20, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('认不认输！放我师父出来！', 0, -1);
  ctx.restore();
  // 鼍龙话泡
  ctx.save();
  ctx.translate(700, 180);
  oRR(ctx, -104, -28, 208, 54, 13, 'rgba(226,250,246,0.95)', '#2E6C60', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 24); ctx.lineTo(-64, 46); ctx.lineTo(-18, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(226,250,246,0.95)'; ctx.fill();
  ctx.fillStyle = '#0E3A32';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('且住！明日再战！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.5 + i * 0.045) % 1;
    const bx = 60 + (i * 89) % (W - 120);
    ctx.strokeStyle = `rgba(210,246,246,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(bx, H - 40 - ph * 440, 4 + (i % 4) * 2, 0, TAU); ctx.stroke();
  }
}

export const art = {
  ...HS,
  name: 'heifu',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...HS.scenes,
    palace: scenePalace,
    duel: sceneDuel,
  },
};
