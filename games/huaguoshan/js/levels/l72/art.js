// ============================================================
//  levels/l72/art.js —— 64-1 · 木仙庵（theme: muxian，基于 l27 heisong 派生）
//  第64回：荆棘岭八戒开路，木仙庵四老（松柏桧竹）与杏仙同唐僧谈诗
//  终点「木仙庵诗会」（goalKind: poetry）
//  两幕：荆棘开路 / 庵中诗会
// ============================================================
import { art as HS } from '../l27/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 树精老者（松/柏/桧/竹 四老） ---------------- */
export function drawTreeElder(ctx, x, y, t, s = 2.1, kind = 'pine') {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3 + x * 0.01) * 1.2);
  // 袍（苔绿/褐，按种类）
  const cols = {
    pine: ['#4E7A52', '#2A4A32'],
    cypress: ['#5E6A4A', '#33402A'],
    juniper: ['#6A7A56', '#3A4630'],
    bamboo: ['#6A9A5E', '#356040'],
  };
  const c = cols[kind] || cols.pine;
  const rg = ctx.createLinearGradient(0, -50, 0, 0);
  rg.addColorStop(0, c[0]); rg.addColorStop(1, c[1]);
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-19, -36, -8, -48);
  ctx.lineTo(8, -48); ctx.quadraticCurveTo(19, -36, 16, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 树皮纹
  ctx.strokeStyle = 'rgba(30,44,26,0.5)'; ctx.lineWidth = 1.6;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 8, -40); ctx.lineTo(i * 8, -6);
    ctx.stroke();
  }
  // 头（老者面容，树皮色）
  sph(ctx, 0, -56, 9.4, 9.8, '#D8C6A4', '#C4AE8A', '#A08A68', INK, 1.4);
  // 白发/须（松针状或竹叶状）
  ctx.strokeStyle = kind === 'bamboo' ? '#7AB86A' : '#CFE0C4';
  ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 2.6, -64);
    ctx.lineTo(i * 4.4 + Math.sin(t * 2 + i) * 1.6, -76);
    ctx.stroke();
  }
  // 长须
  ctx.strokeStyle = '#E4E8DE'; ctx.lineWidth = 2.4;
  for (const sd of [-1, 0, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 3, -50);
    ctx.quadraticCurveTo(sd * 6, -34, sd * 2, -20);
    ctx.stroke();
  }
  // 眉 / 眼（笑）
  ctx.strokeStyle = '#3A3026'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-6, -60); ctx.lineTo(-2, -59);
  ctx.moveTo(6, -60); ctx.lineTo(2, -59);
  ctx.stroke();
  ctx.fillStyle = '#2A2018';
  ctx.beginPath(); ctx.arc(-3.4, -55, 1.7, 0, TAU); ctx.arc(3.4, -55, 1.7, 0, TAU); ctx.fill();
  // 冠（树冠小冠）
  ctx.fillStyle = kind === 'bamboo' ? '#4E8A5E' : '#3E6A44';
  ctx.beginPath();
  ctx.moveTo(-12, -66); ctx.quadraticCurveTo(0, -84, 12, -66);
  ctx.lineTo(8, -62); ctx.lineTo(-8, -62); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  // 手中诗卷/拂尘
  ctx.fillStyle = '#F2E8C8';
  ctx.fillRect(18, -34, 14, 22);
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 1.6;
  ctx.strokeRect(18, -34, 14, 22);
  ctx.restore();
}

/* ---------------- 杏仙 ---------------- */
export function drawXingxian(ctx, x, y, t, s = 2.2) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.4) * 1.2);
  // 粉裙
  const rg = ctx.createLinearGradient(0, -48, 0, 0);
  rg.addColorStop(0, '#F6B8C8'); rg.addColorStop(0.6, '#E08AA4'); rg.addColorStop(1, '#9A4A66');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-18, -34, -8, -46);
  ctx.lineTo(8, -46); ctx.quadraticCurveTo(18, -34, 15, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 花瓣纹
  ctx.fillStyle = 'rgba(255,238,244,0.7)';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(-8 + i * 8, -22, 5, 8, 0.4, 0, TAU);
    ctx.fill();
  }
  // 头 + 花钿
  ctx.fillStyle = '#3A2A2E';
  ctx.beginPath(); ctx.ellipse(0, -54, 10, 11, 0, 0, TAU); ctx.fill();
  sph(ctx, 0, -54, 8.6, 9, '#FFE8DE', '#F8D4C6', '#DCAE9E', INK, 1.3);
  // 杏花簪
  ctx.fillStyle = '#FFD0DC';
  for (let i = 0; i < 5; i++) {
    const a = i * (TAU / 5) + t * 0.4;
    ctx.beginPath();
    ctx.ellipse(12 + Math.cos(a) * 5, -64 + Math.sin(a) * 5, 3.4, 2.4, a, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.arc(12, -64, 2.4, 0, TAU); ctx.fill();
  // 眼 / 唇
  ctx.fillStyle = '#2A1E22';
  ctx.beginPath(); ctx.arc(-3.2, -55, 1.7, 0, TAU); ctx.arc(3.2, -55, 1.7, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#C84A66'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(0, -48, 3, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  ctx.restore();
}

/* ---------------- 背景：荆棘岭（密荆 + 古树） ---------------- */
function drawMuxianBg(ctx, t, camX) {
  HS.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(16,30,20,0.7)');
  g.addColorStop(0.5, 'rgba(30,52,34,0.55)');
  g.addColorStop(1, 'rgba(12,20,14,0.78)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 荆棘丛（前景，带刺）
  for (let i = 0; i < 12; i++) {
    const bx = ((i * 160 - camX * 0.8) % (W + 300) + W + 300) % (W + 300) - 150;
    ctx.strokeStyle = 'rgba(60,44,26,0.95)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx, 470);
    ctx.quadraticCurveTo(bx + 30, 400, bx - 10, 330 + Math.sin(t * 1.2 + i) * 6);
    ctx.stroke();
    // 刺
    ctx.strokeStyle = 'rgba(120,96,60,0.9)'; ctx.lineWidth = 3;
    for (let k = 0; k < 4; k++) {
      ctx.beginPath();
      ctx.moveTo(bx + k * 6 - 4, 420 - k * 22);
      ctx.lineTo(bx + k * 6 + 14, 414 - k * 22);
      ctx.stroke();
    }
  }
}

/* ---------------- 终点：木仙庵诗会（goalKind: poetry） ---------------- */
function drawPoetryGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 480 || x + w < -480) return;
  const cx = x + w / 2, by = y + h;

  // 庵中幽绿光
  const gl = ctx.createRadialGradient(cx, by - 220, 30, cx, by - 220, 430);
  gl.addColorStop(0, `rgba(180,240,190,${0.26 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(150,220,160,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 640, 920, 680);

  // 木仙庵（古庵：茅檐 + 木柱 + 匾）
  ctx.fillStyle = '#4E3A26';
  ctx.fillRect(cx - 190, by - 250, 380, 250);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
  ctx.strokeRect(cx - 190, by - 250, 380, 250);
  // 茅草顶
  ctx.fillStyle = '#7A6A3A';
  ctx.beginPath();
  ctx.moveTo(cx - 220, by - 250);
  ctx.quadraticCurveTo(cx, by - 340, cx + 220, by - 250);
  ctx.lineTo(cx + 196, by - 226); ctx.lineTo(cx - 196, by - 226);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 匾「木仙庵」
  oRR(ctx, cx - 92, by - 300, 184, 44, 6, '#141E12', '#A8DCA8', 2.6);
  ctx.fillStyle = '#DCF0DC';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('木 仙 庵', cx, by - 278);
  // 门窗
  ctx.fillStyle = '#16301E';
  ctx.beginPath();
  ctx.moveTo(cx - 44, by); ctx.lineTo(cx - 44, by - 130);
  ctx.quadraticCurveTo(cx, by - 176, cx + 44, by - 130);
  ctx.lineTo(cx + 44, by); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 4; ctx.stroke();

  // 石桌 + 诗卷 + 茶
  ctx.fillStyle = '#5E6660';
  ctx.fillRect(cx - 90, by - 60, 180, 18);
  ctx.fillRect(cx - 70, by - 42, 12, 42);
  ctx.fillRect(cx + 58, by - 42, 12, 42);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(cx - 90, by - 60, 180, 18);
  // 诗卷
  ctx.fillStyle = '#F2E8C8';
  ctx.fillRect(cx - 56, by - 76, 56, 16);
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 1.6; ctx.strokeRect(cx - 56, by - 76, 56, 16);
  // 茶壶
  ctx.fillStyle = '#C8D8C0';
  ctx.beginPath(); ctx.ellipse(cx + 48, by - 70, 14, 12, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();

  // 四老 + 杏仙（围坐）
  drawTreeElder(ctx, cx - 230, by - 6, t, 1.9, 'pine');
  drawTreeElder(ctx, cx - 150, by - 6, t + 0.3, 1.8, 'cypress');
  drawTreeElder(ctx, cx + 150, by - 6, t + 0.6, 1.8, 'juniper');
  drawTreeElder(ctx, cx + 230, by - 6, t + 0.9, 1.8, 'bamboo');
  drawXingxian(ctx, cx + 92, by - 6, t, 1.9);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 250 + (i * 61) % 500, by - 30 - ph * 460, 2.8 + (i % 3), i % 2 ? '#C8F4C8' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'poetry') {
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
    if (e.x + e.w < cam - 480 || e.x > cam + W + 480) continue;
    drawPoetryGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：荆棘开路 ---------------- */
function sceneThorns(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#16261A');
  g.addColorStop(0.36, '#2A4230');
  g.addColorStop(0.72, '#5A7A56');
  g.addColorStop(1, '#0C1810');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远处古树
  for (let i = 0; i < 5; i++) {
    const bx = 90 + i * 230;
    ctx.fillStyle = '#2A3A26';
    ctx.fillRect(bx - 14, 200, 28, 270);
    ctx.fillStyle = '#33502E';
    ctx.beginPath(); ctx.arc(bx, 190, 76, 0, TAU); ctx.fill();
  }
  // 密荆棘（横贯，八戒劈开一条缝）
  for (let i = 0; i < 16; i++) {
    const bx = 20 + i * 66;
    if (bx > 380 && bx < 700) continue;   // 中间开口
    ctx.strokeStyle = '#5A4226'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx, 470);
    ctx.quadraticCurveTo(bx + 24, 380, bx - 12, 280 + Math.sin(t * 1.4 + i) * 8);
    ctx.stroke();
    ctx.strokeStyle = '#7A6034'; ctx.lineWidth = 3;
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      ctx.moveTo(bx + k * 5 - 6, 440 - k * 32);
      ctx.lineTo(bx + k * 5 + 15, 434 - k * 32);
      ctx.stroke();
    }
  }
  ctx.fillStyle = '#141E14';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2A3A26';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 八戒（中，挥耙开路）
  ctx.save();
  ctx.translate(500, 470); ctx.scale(2.6, 2.6);
  const pb = pose({ animT: t, onGround: true, attackT: (t * 1.6) % 1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 断落的荆棘
  for (let i = 0; i < 6; i++) {
    const ph = (t * 1.2 + i * 0.17) % 1;
    ctx.strokeStyle = `rgba(120,96,54,${0.8 * (1 - ph)})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    const sx = 420 + i * 40;
    ctx.moveTo(sx, 300 + ph * 120);
    ctx.lineTo(sx + 30, 250 + ph * 150);
    ctx.stroke();
  }

  // 唐僧（左，牵马后望）
  ctx.save();
  ctx.translate(220, 470); ctx.scale(2.3, 2.3);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 悟空（右，举棒）
  ctx.save();
  ctx.translate(830, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 八戒话泡
  ctx.save();
  ctx.translate(500, 160);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这八百里荆棘，全靠老猪一耙', 0, -12);
  ctx.fillText('一耙筑出来！', 0, 12);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#C8F4C8' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：庵中诗会 ---------------- */
function scenePoetry(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A2A1E');
  g.addColorStop(0.36, '#2E4A32');
  g.addColorStop(0.72, '#6A8A60');
  g.addColorStop(1, '#0E1810');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#14201A';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2C4230';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 石桌（中）
  ctx.fillStyle = '#5E6660';
  ctx.fillRect(360, 400, 300, 20);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(360, 400, 300, 20);
  ctx.fillRect(380, 420, 14, 50); ctx.fillRect(626, 420, 14, 50);
  // 诗卷
  ctx.fillStyle = '#F2E8C8';
  ctx.fillRect(430, 380, 74, 20);
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 1.6; ctx.strokeRect(430, 380, 74, 20);

  // 四老（左右各二，围桌）
  drawTreeElder(ctx, 130, 470, t, 1.9, 'pine');
  drawTreeElder(ctx, 245, 470, t + 0.3, 1.85, 'cypress');
  drawTreeElder(ctx, 660, 470, t + 0.6, 1.85, 'juniper');
  drawTreeElder(ctx, 765, 470, t + 0.9, 1.85, 'bamboo');

  // 唐僧（中，合掌谈诗）
  ctx.save();
  ctx.translate(510, 470); ctx.scale(2.4, 2.4);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 杏仙（右，捧茶）
  drawXingxian(ctx, 900, 470, t, 2.2);
  // 茶杯
  ctx.fillStyle = '#E8E0C8';
  ctx.beginPath(); ctx.ellipse(862, 392, 14, 8, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();

  // 杏仙话泡
  ctx.save();
  ctx.translate(880, 150);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,240,244,0.95)', '#A84A68', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 30); ctx.lineTo(-64, 52); ctx.lineTo(-18, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,240,244,0.95)'; ctx.fill();
  ctx.fillStyle = '#6A2438';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('长老，妾身奉茶一盏', 0, -12);
  ctx.fillText('愿听长老谈诗论道', 0, 12);
  ctx.restore();
  // 树老话泡
  ctx.save();
  ctx.translate(215, 176);
  oRR(ctx, -132, -32, 264, 62, 13, 'rgba(240,252,240,0.95)', '#2E5A3E', 2.2);
  ctx.beginPath();
  ctx.moveTo(40, 28); ctx.lineTo(64, 50); ctx.lineTo(20, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(240,252,240,0.95)'; ctx.fill();
  ctx.fillStyle = '#1E3A24';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('十八公、孤直公、凌空子、拂云叟', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#C8F4C8' : '#FFFFFF');
  }
}

export const art = {
  ...HS,
  name: 'muxian',
  staticTiles: true,
  drawBackground: drawMuxianBg,
  drawEntities,
  scenes: {
    ...HS.scenes,
    thorns: sceneThorns,
    poetry: scenePoetry,
  },
};
