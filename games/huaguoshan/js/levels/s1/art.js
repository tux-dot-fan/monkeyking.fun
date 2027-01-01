// ============================================================
//  levels/s1/art.js —— 支线 1 · 观音寻人（theme: changan，基于 town 派生）
//  长安城：城楼匾额 / 市集灯笼 / 终点「袈裟锡杖摊」（goalKind: market）
//  两幕：如来造经·观音领旨 / 长安卖宝
// ============================================================
import { art as TOWN } from '../l4/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { drawRulaiArt } from '../../art/people.js';

/* ---------------- 背景：长安城（城楼 + 灯笼 + 市集旗幡） ---------------- */
function drawChanganBg(ctx, t, camX) {
  TOWN.drawBackground(ctx, t, camX);
  // 暖金滤镜（盛唐长安，白日带金光）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(255,206,130,0.28)');
  g.addColorStop(0.5, 'rgba(255,190,110,0.14)');
  g.addColorStop(1, 'rgba(120,70,30,0.22)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 远景城楼（视差 0.25）
  const bx = ((-camX * 0.25) % 900 + 900) % 900 - 200;
  ctx.save();
  ctx.translate(bx, 0);
  // 城墙
  ctx.fillStyle = '#8A8478';
  ctx.fillRect(0, 300, 520, 170);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(0, 300, 520, 170);
  // 垛口
  for (let i = 0; i < 13; i++) ctx.fillRect(6 + i * 40, 284, 26, 18);
  // 城楼
  ctx.fillStyle = '#C8362E';
  ctx.fillRect(196, 226, 130, 58);
  ctx.fillStyle = '#3A6A5A';
  ctx.beginPath();
  ctx.moveTo(160, 232); ctx.quadraticCurveTo(261, 178, 362, 232);
  ctx.lineTo(346, 244); ctx.lineTo(176, 244); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6A2A'; ctx.lineWidth = 2; ctx.stroke();
  oRR(ctx, 216, 244, 90, 26, 4, '#1E2A4A', '#E8C45A', 2);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('长 安', 261, 258);
  ctx.restore();

  // 灯笼串（前景，暖红）
  for (let i = 0; i < 8; i++) {
    const lx = ((i * 168 - camX * 0.75) % (W + 260) + W + 260) % (W + 260) - 130;
    const ly = 96 + Math.sin(t * 1.8 + i) * 5;
    ctx.strokeStyle = 'rgba(120,60,30,0.6)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, ly - 12); ctx.stroke();
    const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, 30);
    lg.addColorStop(0, 'rgba(255,220,150,0.95)');
    lg.addColorStop(0.5, 'rgba(255,120,70,0.85)');
    lg.addColorStop(1, 'rgba(200,60,40,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(lx, ly, 28, 0, TAU); ctx.fill();
    ctx.fillStyle = '#D8342C';
    ctx.beginPath(); ctx.ellipse(lx, ly, 11, 14, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = '#F2CE6E';
    ctx.fillRect(lx - 5, ly - 16, 10, 4);
    ctx.fillRect(lx - 5, ly + 12, 10, 4);
  }
}

/* ---------------- 终点：袈裟锡杖摊（goalKind: market） ---------------- */
function drawMarketGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 320 || x + w < -320) return;
  const cx = x + w / 2, by = y + h;

  // 摊棚（红白布棚 + 木柱）
  ctx.fillStyle = '#8A6A3A';
  ctx.fillRect(cx - 96, by - 150, 10, 150);
  ctx.fillRect(cx + 86, by - 150, 10, 150);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
  ctx.strokeRect(cx - 96, by - 150, 10, 150);
  ctx.strokeRect(cx + 86, by - 150, 10, 150);
  // 布棚条纹
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? '#F6EEDC' : '#C8362E';
    ctx.beginPath();
    ctx.moveTo(cx - 112 + i * 28, by - 150);
    ctx.lineTo(cx - 98 + i * 28, by - 188);
    ctx.lineTo(cx - 70 + i * 28, by - 188);
    ctx.lineTo(cx - 84 + i * 28, by - 150);
    ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(cx - 112, by - 150); ctx.lineTo(cx + 112, by - 150); ctx.stroke();
  // 摊桌
  ctx.fillStyle = '#9A7444';
  ctx.fillRect(cx - 88, by - 46, 176, 46);
  ctx.strokeRect(cx - 88, by - 46, 176, 46);
  ctx.fillStyle = '#B08652';
  ctx.fillRect(cx - 94, by - 52, 188, 10);
  ctx.strokeRect(cx - 94, by - 52, 188, 10);

  // 锦襕袈裟（摊上展开，红底金格 + 佛光）
  ctx.save();
  ctx.translate(cx - 34, by - 56);
  ctx.beginPath();
  ctx.moveTo(-40, 0); ctx.quadraticCurveTo(-46, -46, -20, -60);
  ctx.lineTo(20, -60); ctx.quadraticCurveTo(46, -46, 40, 0);
  ctx.closePath();
  const kg = ctx.createLinearGradient(-40, -60, 40, 0);
  kg.addColorStop(0, '#E04A34'); kg.addColorStop(1, '#9E2620');
  ctx.fillStyle = kg; ctx.fill();
  ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = 'rgba(242,206,110,0.95)'; ctx.lineWidth = 1.8;
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-50, -52 + i * 11); ctx.lineTo(50, -52 + i * 11); ctx.stroke(); }
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-40 + i * 16, -64); ctx.lineTo(-40 + i * 16, 4); ctx.stroke(); }
  ctx.restore();
  ctx.restore();

  // 九环锡杖（倚在摊前，环轻晃）
  ctx.save();
  ctx.translate(cx + 46, by - 56);
  ctx.rotate(0.1);
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -78); ctx.lineTo(0, 4); ctx.stroke();
  ctx.strokeStyle = '#B8872A'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -76); ctx.lineTo(0, 3); ctx.stroke();
  for (const [dx, ph] of [[-8, 0], [0, 0.6], [8, 1.2]]) {
    ctx.save();
    ctx.translate(dx, -80);
    ctx.rotate(Math.sin(t * 4 + ph) * 0.25);
    ctx.strokeStyle = INK; ctx.lineWidth = 3.6;
    ctx.beginPath(); ctx.ellipse(0, 6, 4.4, 6.6, 0, 0, TAU); ctx.stroke();
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(0, 6, 4.4, 6.6, 0, 0, TAU); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // 佛光 + 星屑
  const gl = ctx.createRadialGradient(cx, by - 96, 10, cx, by - 96, 220);
  gl.addColorStop(0, `rgba(255,244,200,${0.36 + Math.sin(t * 2.4) * 0.1})`);
  gl.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 240, by - 320, 480, 360);
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.5 + i * 0.0625) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.9;
    sparkle(ctx, cx - 100 + (i * 41) % 200, by - 40 - ph * 200, 2.4 + (i % 3), '#FFF2C8');
    ctx.restore();
  }
  // 招牌「錦襴袈裟」
  oRR(ctx, cx - 62, by - 216, 124, 30, 4, '#1E2A4A', '#E8C45A', 2);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('锦 襕 袈 裟', cx, by - 200);
}

function drawEntities(ctx, world, t) {
  const market = world.level && world.level.goalKind === 'market';
  if (!market) { TOWN.drawEntities(ctx, world, t); return; }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  TOWN.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 320 || e.x > cam + W + 320) continue;
    drawMarketGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：如来造经 · 观音领旨 ---------------- */
function sceneEdict(ctx, t, prog) {
  // 雷音寺（金碧佛国）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A2A5E');
  g.addColorStop(0.35, '#5A4A8E');
  g.addColorStop(0.7, '#E8C87A');
  g.addColorStop(1, '#3A2A2E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 佛光普照
  const bg = ctx.createRadialGradient(400, 250, 20, 400, 250, 380);
  bg.addColorStop(0, `rgba(255,246,200,${0.55 + Math.sin(t * 1.6) * 0.1})`);
  bg.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 800, 620);

  ctx.save();
  ctx.translate(0, -96);

  // 莲花宝座 + 如来（放大）
  ctx.save();
  ctx.translate(320, 460);
  ctx.scale(3.0, 3.0);
  drawRulaiArt(ctx, 0, 0, t, 0.2);
  ctx.restore();

  // 经卷（光中浮着，五宝之一）
  for (const [kx, ky, rot] of [[620, 240, 0.16], [700, 320, -0.1]]) {
    ctx.save();
    ctx.translate(kx, ky + Math.sin(t * 1.4 + kx) * 6);
    ctx.rotate(rot);
    oRR(ctx, -44, -18, 88, 36, 4, '#FBF3DA', '#B8742E', 2.4);
    oRR(ctx, -54, -20, 12, 40, 3, '#C8A050', INK, 1.2);
    oRR(ctx, 42, -20, 12, 40, 3, '#C8A050', INK, 1.2);
    ctx.fillStyle = '#8A2E28';
    ctx.font = `700 15px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('经 卷', 0, 0);
    ctx.restore();
  }

  // 观音（右侧，合掌领旨，白衣莲台）
  ctx.save();
  ctx.translate(770, 452);
  ctx.scale(2.9, 2.9);
  const pg = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pg.hero = { body: 'guanyin' };
  drawHeroBody(ctx, pg, t);
  ctx.restore();

  // 五宝之光（袈裟 / 锡杖 / 三个箍儿的光点）
  for (let i = 0; i < 5; i++) {
    const a = -0.9 + i * 0.42;
    const rr2 = 150 + Math.sin(t * 2 + i) * 12;
    const px = 770 + Math.cos(a) * rr2, py = 300 + Math.sin(a) * rr2 * 0.5;
    sparkle(ctx, px, py, 5 + (i % 3), i % 2 ? '#FFF2C0' : '#FFE066');
  }

  ctx.restore();

  // 天花
  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.3 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, 30 + ((i * 149) % (W - 60)) + Math.sin(t + i) * 12, 16 + ph * 330, 2.2 + (i % 3), i % 2 ? '#FFF2C8' : '#FFE8A0');
    ctx.restore();
  }
}

/* ---------------- 结局幕：长安卖宝 ---------------- */
function sceneSell(ctx, t, prog) {
  // 长安暮色街市
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A2A56');
  g.addColorStop(0.4, '#6A4A6E');
  g.addColorStop(0.72, '#E8A860');
  g.addColorStop(1, '#33241C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 城楼剪影
  ctx.fillStyle = 'rgba(28,24,44,0.85)';
  ctx.fillRect(0, 300, W, 170);
  for (let i = 0; i < 26; i++) ctx.fillRect(i * 42, 284, 26, 18);
  ctx.fillStyle = 'rgba(28,24,44,0.95)';
  ctx.fillRect(380, 200, 280, 90);
  ctx.beginPath();
  ctx.moveTo(340, 206); ctx.quadraticCurveTo(520, 130, 700, 206);
  ctx.lineTo(680, 222); ctx.lineTo(360, 222); ctx.closePath(); ctx.fill();

  // 地面（石板）
  ctx.fillStyle = '#3A2A22';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#4E3A2C';
  ctx.fillRect(0, 470, W, 5);

  // 街市灯笼（暖光）
  for (let i = 0; i < 6; i++) {
    const lx = 90 + i * 170;
    const ly = 150 + Math.sin(t * 1.6 + i) * 4;
    const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, 46);
    lg.addColorStop(0, `rgba(255,224,150,${0.85})`);
    lg.addColorStop(0.4, 'rgba(255,130,70,0.5)');
    lg.addColorStop(1, 'rgba(200,60,40,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(lx, ly, 46, 0, TAU); ctx.fill();
    ctx.fillStyle = '#D8342C';
    ctx.beginPath(); ctx.ellipse(lx, ly, 12, 15, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 1.4; ctx.stroke();
  }

  ctx.save();
  ctx.translate(0, -92);

  // 观音（中，游僧/白衣，手持锦襕袈裟与锡杖）
  ctx.save();
  ctx.translate(520, 462);
  ctx.scale(3.1, 3.1);
  const pg = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pg.hero = { body: 'guanyin' };
  drawHeroBody(ctx, pg, t);
  ctx.restore();
  // 手中锦襕袈裟（佛光）
  ctx.save();
  ctx.translate(600, 356);
  ctx.rotate(0.12);
  ctx.beginPath();
  ctx.moveTo(-40, 0); ctx.quadraticCurveTo(-46, -46, -20, -60);
  ctx.lineTo(20, -60); ctx.quadraticCurveTo(46, -46, 40, 0);
  ctx.closePath();
  const kg = ctx.createLinearGradient(-40, -60, 40, 0);
  kg.addColorStop(0, '#E04A34'); kg.addColorStop(1, '#9E2620');
  ctx.fillStyle = kg; ctx.fill();
  ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = 'rgba(242,206,110,0.95)'; ctx.lineWidth = 1.8;
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-50, -52 + i * 11); ctx.lineTo(50, -52 + i * 11); ctx.stroke(); }
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-40 + i * 16, -64); ctx.lineTo(-40 + i * 16, 4); ctx.stroke(); }
  ctx.restore();
  ctx.restore();

  // 长安百姓剪影（两侧，仰看）
  for (const [bx, sc] of [[150, 1.0], [230, 0.86], [330, 0.94], [790, 1.0], [880, 0.88]]) {
    ctx.save();
    ctx.translate(bx, 470);
    ctx.scale(sc, sc);
    ctx.fillStyle = 'rgba(22,18,30,0.9)';
    ctx.beginPath(); ctx.ellipse(0, -28, 11, 15, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -50, 9, 0, TAU); ctx.fill();
    ctx.restore();
  }

  // 佛光
  const bg2 = ctx.createRadialGradient(520, 340, 20, 520, 340, 240);
  bg2.addColorStop(0, `rgba(255,246,200,${0.42 + Math.sin(t * 2) * 0.1})`);
  bg2.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = bg2;
  ctx.fillRect(280, 100, 480, 480);

  ctx.restore();

  // 金屑
  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.32 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, 30 + ((i * 149) % (W - 60)), 16 + ph * 330, 2.2 + (i % 3), '#FFE8A0');
    ctx.restore();
  }
}

export const art = {
  ...TOWN,
  name: 'changan',
  staticTiles: true,
  drawBackground: drawChanganBg,
  drawEntities,
  scenes: {
    ...TOWN.scenes,
    edict: sceneEdict,
    sell: sceneSell,
  },
};
