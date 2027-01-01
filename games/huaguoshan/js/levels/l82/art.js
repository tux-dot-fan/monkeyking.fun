// ============================================================
//  levels/l82/art.js —— 75-1 · 狮驼洞（theme: shituodong，基于 l81 shituo 派生）
//  第75回：悟空被青狮吞入腹中，折腾得它服软；第77回被装进阴阳二气瓶，以三根救命毫毛钻破
//  终点「阴阳二气瓶」（goalKind: bottle）
//  两幕：青狮吞悟空 / 阴阳二气瓶
// ============================================================
import { art as ST, drawBlueLion, drawWhiteElephant, drawDapeng } from '../l81/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 阴阳二气瓶 ---------------- */
export function drawYinyangBottle(ctx, x, y, t, s = 1.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 瓶光（阴蓝阳金）
  const g = ctx.createRadialGradient(0, -90, 20, 0, -90, 200);
  g.addColorStop(0, `rgba(150,206,255,${0.32 + Math.sin(t * 2) * 0.1})`);
  g.addColorStop(0.55, 'rgba(255,226,140,0.18)');
  g.addColorStop(1, 'rgba(160,200,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, -90, 200, 0, TAU); ctx.fill();

  // 瓶身（青玉，上下二分阴阳色）
  const bg = ctx.createLinearGradient(-70, -180, 70, 0);
  bg.addColorStop(0, '#9AD0F0'); bg.addColorStop(0.5, '#D8E8F8'); bg.addColorStop(1, '#F0D68A');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-46, 0);
  ctx.quadraticCurveTo(-74, -60, -50, -120);
  ctx.quadraticCurveTo(-40, -156, -20, -166);
  ctx.lineTo(-20, -180); ctx.lineTo(20, -180); ctx.lineTo(20, -166);
  ctx.quadraticCurveTo(40, -156, 50, -120);
  ctx.quadraticCurveTo(74, -60, 46, 0);
  ctx.quadraticCurveTo(0, 10, -46, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 阴阳鱼纹（瓶腹）
  ctx.save();
  ctx.translate(0, -80);
  ctx.strokeStyle = '#2A3E6A'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(0, 0, 34, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -17, 17, 0, Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 17, 17, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = '#2A3E6A';
  ctx.beginPath(); ctx.arc(0, -17, 4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#F2F6FC';
  ctx.beginPath(); ctx.arc(0, 17, 4, 0, TAU); ctx.fill();
  ctx.restore();
  // 瓶口（金盖 + 光芒线）
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-28, -196, 56, 18);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(-28, -196, 56, 18);
  ctx.fillStyle = '#F6E2A0';
  ctx.beginPath(); ctx.ellipse(0, -200, 26, 8, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 瓶上钻出的孔（三个小孔 + 金光)
  for (let i = 0; i < 3; i++) {
    const hx = -14 + i * 14, hy = -60 + i * 12;
    ctx.fillStyle = `rgba(255,246,180,${0.6 + Math.sin(t * 4 + i) * 0.2})`;
    ctx.beginPath(); ctx.arc(hx, hy, 5, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 救命毫毛（三根，金） ---------------- */
export function drawHair(ctx, x, y, t, s = 1.4) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 2) * 2);
  for (let i = -1; i <= 1; i++) {
    ctx.strokeStyle = '#FFE98A'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(i * 12, 20);
    ctx.quadraticCurveTo(i * 20 + Math.sin(t * 3 + i) * 8, -10, i * 10, -40);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(i * 12, 18);
    ctx.quadraticCurveTo(i * 20 + Math.sin(t * 3 + i) * 8, -10, i * 10, -38);
    ctx.stroke();
  }
  const gg = ctx.createRadialGradient(0, 0, 6, 0, 0, 70);
  gg.addColorStop(0, `rgba(255,246,180,${0.4 + Math.sin(t * 3.4) * 0.12})`);
  gg.addColorStop(1, 'rgba(255,230,140,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(0, 0, 70, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 背景：狮驼洞（洞窟 + 骸骨） ---------------- */
function drawDongBg(ctx, t, camX) {
  ST.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(18,14,28,0.82)');
  g.addColorStop(0.5, 'rgba(40,28,56,0.64)');
  g.addColorStop(1, 'rgba(12,10,18,0.84)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 洞顶钟乳 + 挂着的骸骨（视差 0.6）
  const ox = ((-camX * 0.6) % 520 + 520) % 520 - 80;
  for (let i = 0; i < 4; i++) {
    const sx = ox + i * 520;
    ctx.fillStyle = 'rgba(46,38,66,0.9)';
    ctx.beginPath();
    ctx.moveTo(sx - 60, 0); ctx.lineTo(sx, 140); ctx.lineTo(sx + 60, 0);
    ctx.closePath(); ctx.fill();
    // 悬挂的白骨
    ctx.strokeStyle = 'rgba(200,196,180,0.55)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(sx + 130, 0); ctx.lineTo(sx + 130, 90 + Math.sin(t * 1.2 + i) * 6); ctx.stroke();
    ctx.fillStyle = 'rgba(210,206,190,0.8)';
    ctx.beginPath(); ctx.arc(sx + 130, 104 + Math.sin(t * 1.2 + i) * 6, 12, 0, TAU); ctx.fill();
  }
}

/* ---------------- 终点：阴阳二气瓶（goalKind: bottle） ---------------- */
function drawBottleGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  const gl = ctx.createRadialGradient(cx, by - 240, 40, cx, by - 240, 440);
  gl.addColorStop(0, `rgba(170,214,255,${0.28 + Math.sin(t * 1.8) * 0.08})`);
  gl.addColorStop(1, 'rgba(150,200,255,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 640, 920, 700);

  // 洞窟背景（岩壁）
  ctx.fillStyle = '#221A34';
  ctx.beginPath();
  ctx.moveTo(cx - 300, by);
  ctx.quadraticCurveTo(cx - 290, by - 380, cx, by - 420);
  ctx.quadraticCurveTo(cx + 290, by - 380, cx + 300, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();

  // 阴阳二气瓶（中，放大）
  drawYinyangBottle(ctx, cx - 60, by - 10, t, 1.63);
  // 三个安全孔喷出的金光/悟空逃出的小影
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.9 + i * 0.3) % 1;
    ctx.strokeStyle = `rgba(255,246,180,${0.7 * (1 - ph)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 82 + i * 23, by - 108);
    ctx.lineTo(cx - 82 + i * 23 - 34 * ph, by - 108 - 70 * ph);
    ctx.stroke();
  }
  // 三根救命毫毛（右，悬空发光）
  drawHair(ctx, cx + 200, by - 190, t, 1.5);
  // 青狮（左，被折腾得捂着肚子）
  ctx.save();
  ctx.translate(cx - 300, by - 6);
  ctx.rotate(-0.1);
  drawBlueLion(ctx, 0, 0, t, 1.15);
  ctx.restore();
  // 名牌
  oRR(ctx, cx - 168, by - 300, 216, 42, 6, 'rgba(14,12,22,0.72)', '#9AD0F0', 2.2);
  ctx.fillStyle = '#D8ECFF';
  ctx.font = `800 20px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('阴阳二气瓶', cx - 60, by - 278);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 250 + (i * 61) % 500, by - 30 - ph * 500, 2.8 + (i % 3), i % 2 ? '#D8ECFF' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'bottle') {
    ST.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  ST.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawBottleGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：青狮吞悟空 ---------------- */
function sceneSwallow(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#161022');
  g.addColorStop(0.36, '#2A1E3E');
  g.addColorStop(0.72, '#4A3A5E');
  g.addColorStop(1, '#0E0A14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#191320';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#302842';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 青狮（右，张大嘴）
  ctx.save();
  ctx.translate(700, 470);
  drawBlueLion(ctx, 0, 0, t, 2.6);
  ctx.restore();
  // 大口（张开，黑洞）
  ctx.fillStyle = '#1A0A10';
  ctx.beginPath();
  ctx.ellipse(672, 470 - 120 * 2.6 * 0.52, 96, 62, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = '#FFF6E0'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.ellipse(672, 470 - 120 * 2.6 * 0.52, 96, 62, 0, 0, TAU); ctx.stroke();
  // 口中金光（悟空被吸进去）
  const sg = ctx.createRadialGradient(672, 470 - 160, 10, 672, 470 - 160, 90);
  sg.addColorStop(0, `rgba(255,240,150,${0.7 + Math.sin(t * 4) * 0.16})`);
  sg.addColorStop(1, 'rgba(255,220,110,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.arc(672, 470 - 160, 90, 0, TAU); ctx.fill();

  // 悟空（左，被吸得飞起）
  ctx.save();
  ctx.translate(390 + Math.sin(t * 3) * 10, 360 + Math.cos(t * 2) * 12);
  ctx.rotate(0.5);
  ctx.scale(2.2, 2.2);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 吸力弧
  for (let i = 0; i < 4; i++) {
    const ph = (t * 1.4 + i * 0.25) % 1;
    ctx.strokeStyle = `rgba(255,240,180,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(560, 380, 60 + ph * 140, -0.5, 0.5);
    ctx.stroke();
  }

  // 青狮话泡
  ctx.save();
  ctx.translate(700, 130);
  oRR(ctx, -136, -34, 272, 66, 14, 'rgba(240,248,255,0.95)', '#2E5C82', 2.4);
  ctx.beginPath();
  ctx.moveTo(-50, 30); ctx.lineTo(-74, 52); ctx.lineTo(-26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(240,248,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#123048';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这泼猴，一口吞了！', 0, -12);
  ctx.fillText('在我肚里看你往哪跑', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(240, 170);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('老子自己钻进去！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#D8ECFF' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：阴阳二气瓶 ---------------- */
function sceneBottle(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#161022');
  g.addColorStop(0.36, '#2A1E3E');
  g.addColorStop(0.72, '#6A5A7A');
  g.addColorStop(1, '#100C16');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#14101C';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2C2840';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 阴阳二气瓶（中）
  drawYinyangBottle(ctx, 500, 470, t, 2.0);
  // 瓶孔喷金光
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.9 + i * 0.3) % 1;
    ctx.strokeStyle = `rgba(255,246,180,${0.7 * (1 - ph)})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(472 + i * 28, 470 - 120 * 2.0 * 0.62);
    ctx.lineTo(472 + i * 28 - 46 * ph, 470 - 120 * 2.0 * 0.62 - 90 * ph);
    ctx.stroke();
  }
  // 三根救命毫毛（右，变出金光）
  drawHair(ctx, 820, 330, t, 1.9);
  // 悟空（小，从孔里钻出一个头）
  ctx.save();
  ctx.translate(508, 336);
  ctx.scale(0.9, 0.9);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(230, 140);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('菩萨给我的三根救命毫毛', 0, -12);
  ctx.fillText('变作金刚钻，钻它个孔！', 0, 12);
  ctx.restore();
  // 瓶的话泡（瓶外妖魔惊呼）
  ctx.save();
  ctx.translate(820, 150);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(240,248,255,0.95)', '#2E5C82', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(240,248,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#123048';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('瓶底被钻破了！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

export const art = {
  ...ST,
  name: 'shituodong',
  staticTiles: true,
  drawBackground: drawDongBg,
  drawEntities,
  scenes: {
    ...ST.scenes,
    swallow: sceneSwallow,
    bottle: sceneBottle,
  },
};
