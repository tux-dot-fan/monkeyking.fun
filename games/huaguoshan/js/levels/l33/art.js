// ============================================================
//  levels/l33/art.js —— 32-1 · 平顶山（theme: pingding，基于 mountain 派生）
//  第32回：平顶山莲花洞，樵夫报信，八戒巡山
//  终点「山崖·平顶山碑」（goalKind: cliff）
//  两幕：樵夫报信 / 八戒巡山说谎
// ============================================================
import { art as MT } from '../l1/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 背景：平顶山（荒岭枯草） ---------------- */
function drawPingdingBg(ctx, t, camX) {
  MT.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(120,130,150,0.34)');
  g.addColorStop(0.5, 'rgba(160,150,120,0.22)');
  g.addColorStop(1, 'rgba(60,56,40,0.4)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 平顶山：山顶是平的！（远山，视差 0.4）
  const ox = ((-camX * 0.4) % 1100 + 1100) % 1100 - 200;
  ctx.save();
  ctx.translate(ox, 0);
  ctx.fillStyle = 'rgba(70,84,96,0.8)';
  ctx.beginPath();
  ctx.moveTo(-60, 470);
  ctx.lineTo(140, 250);
  ctx.lineTo(520, 250);        // 平顶
  ctx.lineTo(720, 470);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(30,40,50,0.7)'; ctx.lineWidth = 2; ctx.stroke();
  // 山顶云（一条平云盘在山顶）
  ctx.fillStyle = 'rgba(240,244,250,0.55)';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.ellipse(170 + i * 78, 244 + Math.sin(t * 0.6 + i) * 4, 62, 16, 0, 0, TAU);
    ctx.fill();
  }
  // 莲花洞（远，一点黑 + 妖气）
  ctx.fillStyle = '#14181C';
  ctx.beginPath(); ctx.ellipse(430, 300, 34, 44, 0, 0, TAU); ctx.fill();
  ctx.restore();

  // 枯草（近景）
  for (let i = 0; i < 30; i++) {
    const gx = ((i * 71 - camX * 0.85) % (W + 90) + W + 90) % (W + 90) - 45;
    const hh = 16 + (i % 4) * 7;
    const sway = Math.sin(t * 1.6 + i) * 5;
    ctx.strokeStyle = i % 3 ? 'rgba(126,108,64,0.8)' : 'rgba(96,84,52,0.8)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(gx, 470);
    ctx.quadraticCurveTo(gx + sway * 0.4, 470 - hh * 0.6, gx + sway, 470 - hh);
    ctx.stroke();
  }
  // 飞沙
  for (let i = 0; i < 16; i++) {
    const px = ((i * 121 - camX * 0.9 + t * 90) % (W + 60) + W + 60) % (W + 60) - 30;
    const py = 200 + (i * 37) % 240;
    ctx.fillStyle = `rgba(210,200,170,${0.18 + (i % 3) * 0.06})`;
    ctx.beginPath(); ctx.arc(px, py, 2 + (i % 3), 0, TAU); ctx.fill();
  }
}

/* ---------------- 终点：山崖 · 平顶山碑（goalKind: cliff） ---------------- */
function drawCliffGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 380 || x + w < -380) return;
  const cx = x + w / 2, by = y + h;

  // 崖壁（右侧陡起）
  const rg = ctx.createLinearGradient(cx - 20, by - 420, cx, by);
  rg.addColorStop(0, '#7A8698'); rg.addColorStop(0.5, '#4E5A68'); rg.addColorStop(1, '#232A32');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(cx - 200, by);
  ctx.lineTo(cx - 180, by - 150);
  ctx.lineTo(cx - 60, by - 190);
  ctx.lineTo(cx - 40, by - 430);
  ctx.lineTo(cx + 230, by - 430);
  ctx.lineTo(cx + 230, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 岩纹
  ctx.strokeStyle = 'rgba(20,26,32,0.35)'; ctx.lineWidth = 2.6;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(cx - 20 + i * 36, by - 400 + i * 62);
    ctx.lineTo(cx + 20 + i * 36, by - 370 + i * 62);
    ctx.stroke();
  }
  // 碑「平顶山」
  oRR(ctx, cx - 118, by - 330, 176, 66, 6, '#2A2E30', '#B8C2CE', 3);
  ctx.fillStyle = '#EAF2FA';
  ctx.font = `800 30px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('平顶山', cx - 30, by - 296);
  // 碑座
  ctx.fillStyle = '#3A4048';
  ctx.fillRect(cx - 130, by - 264, 200, 16);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(cx - 130, by - 264, 200, 16);
  // 崖顶妖气（一缕青紫）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.4 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(150,120,210,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(cx + 120, by - 430);
    ctx.quadraticCurveTo(cx + 150 + ph * 30, by - 470 - ph * 40, cx + 100 + ph * 60, by - 510 - ph * 40);
    ctx.stroke();
  }
  // 两盏妖灯
  for (const lx of [cx + 60, cx + 150]) {
    const lg = ctx.createRadialGradient(lx, by - 250, 3, lx, by - 250, 60);
    lg.addColorStop(0, `rgba(180,140,255,${0.6 + Math.sin(t * 3 + lx) * 0.14})`);
    lg.addColorStop(1, 'rgba(140,100,230,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(lx, by - 250, 60, 0, TAU); ctx.fill();
    ctx.fillStyle = '#8A5AE0';
    ctx.beginPath(); ctx.ellipse(lx, by - 250, 9, 13, 0, 0, TAU); ctx.fill();
  }
  // 冷雾
  ctx.fillStyle = 'rgba(210,220,232,0.18)';
  ctx.fillRect(cx - 240, by - 30, 500, 34);
  for (let i = 0; i < 12; i++) {
    const ph = (t * 0.36 + i * 0.083) % 1;
    sparkle(ctx, cx - 180 + (i * 53) % 360, by - 40 - ph * 320, 2.4 + (i % 3), i % 2 ? '#E8F4FF' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'cliff') {
    MT.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  MT.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 380 || e.x > cam + W + 380) continue;
    drawCliffGoal(ctx, e, t, cam);
  }
}

/* ---------------- 配角：樵夫 ---------------- */
export function drawWoodcutter(ctx, x, y, t, s = 2.3) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 短褐（麻布）
  ctx.fillStyle = '#B29A6E';
  ctx.beginPath();
  ctx.moveTo(-11, 0); ctx.quadraticCurveTo(-14, -30, -6, -42);
  ctx.lineTo(6, -42); ctx.quadraticCurveTo(14, -30, 11, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 腰带
  ctx.strokeStyle = '#5A4630'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-11, -22); ctx.lineTo(11, -22); ctx.stroke();
  // 头 + 斗笠
  sph(ctx, 0, -52, 8.6, 9, '#E8C09A', '#D8A87E', '#B8875E', INK, 1.3);
  ctx.fillStyle = '#C8A96A';
  ctx.beginPath();
  ctx.moveTo(-22, -56); ctx.quadraticCurveTo(0, -80, 22, -56);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 1.6; ctx.stroke();
  // 五官
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-3.4, -50, 1.4, 0, TAU); ctx.arc(3.4, -50, 1.4, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#6A4A3A'; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.arc(0, -45, 2.4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // 肩上柴捆 + 斧
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-26, -54); ctx.lineTo(24, -60); ctx.stroke();
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(-22 + i * 10, -58); ctx.lineTo(-18 + i * 10, -34); ctx.stroke();
  }
  // 斧头（右手）
  ctx.strokeStyle = '#7A5A34'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(16, -34); ctx.lineTo(22, -70); ctx.stroke();
  ctx.fillStyle = '#B8C2CE';
  ctx.beginPath();
  ctx.moveTo(20, -72); ctx.lineTo(36, -66); ctx.lineTo(34, -52); ctx.lineTo(18, -60);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
}

/* 名牌 / 气泡 */
function namePlate33(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(18,24,20,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble33(ctx, x, y, lines2, tailX, fs) {
  ctx.save();
  ctx.font = `700 ${fs || 13}px ${FONT}`;
  let w = 0;
  for (const l of lines2) w = Math.max(w, ctx.measureText(l).width);
  w += 26;
  const h = lines2.length * 18 + 18;
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(-w / 2 + 10, -h / 2);
  ctx.lineTo(w / 2 - 10, -h / 2);
  ctx.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + 10);
  ctx.lineTo(w / 2, h / 2 - 10);
  ctx.quadraticCurveTo(w / 2, h / 2, w / 2 - 10, h / 2);
  ctx.lineTo(-w / 2 + 10, h / 2);
  ctx.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - 10);
  ctx.lineTo(-w / 2, -h / 2 + 10);
  ctx.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + 10, -h / 2);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,252,240,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(130,100,44,0.75)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,240,0.94)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 平顶山底景（苍山 · 顶尖平 · 莲花洞） */
function pingdingBg33(ctx, t, dawn) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  if (dawn) {
    g.addColorStop(0, '#2A3A50');
    g.addColorStop(0.34, '#56708A');
    g.addColorStop(0.68, '#B0AC90');
    g.addColorStop(1, '#1E2418');
  } else {
    g.addColorStop(0, '#26364A');
    g.addColorStop(0.34, '#4E6A80');
    g.addColorStop(0.68, '#A8A48C');
    g.addColorStop(1, '#1E2418');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 平顶山（顶峰平直 —— 原著「山色苍苍，顶却平平」）
  ctx.fillStyle = 'rgba(72,88,96,0.9)';
  ctx.beginPath();
  ctx.moveTo(40, 424); ctx.lineTo(196, 216); ctx.lineTo(560, 216); ctx.lineTo(716, 424);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(56,72,80,0.95)';
  ctx.beginPath();
  ctx.moveTo(120, 424); ctx.lineTo(250, 268); ctx.lineTo(500, 268); ctx.lineTo(640, 424);
  ctx.closePath(); ctx.fill();
  // 平顶上的一线云雾
  ctx.fillStyle = 'rgba(238,244,250,0.55)';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.ellipse(226 + i * 84, 210 + Math.sin(t * 0.7 + i) * 4, 58, 13, 0, 0, TAU);
    ctx.fill();
  }
  // 山腰一处洞门（莲花洞），带妖气
  ctx.fillStyle = '#121A18';
  ctx.beginPath();
  ctx.moveTo(432, 424); ctx.quadraticCurveTo(438, 330, 470, 316);
  ctx.quadraticCurveTo(504, 330, 510, 424);
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.4 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(160,230,180,${0.22 * (1 - ph)})`;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(468 + ph * 10, 360 - ph * 60);
    ctx.quadraticCurveTo(440 - ph * 20, 330 - ph * 80, 420 - ph * 30, 300 - ph * 90);
    ctx.stroke();
  }
  // 松树 / 岩
  for (const [px, pc] of [[90, 0.9], [700, 0.8], [1180, 0.9]]) {
    ctx.fillStyle = 'rgba(30,48,40,0.9)';
    ctx.beginPath();
    ctx.moveTo(px, 424);
    ctx.quadraticCurveTo(px + 14, 380, px + 4, 340);
    ctx.quadraticCurveTo(px - 10, 380, px, 424);
    ctx.closePath(); ctx.fill();
  }
  // 地面
  ctx.fillStyle = '#2E2E20';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#44442E';
  ctx.fillRect(0, 424, W, 5);
  ctx.strokeStyle = 'rgba(120,120,88,0.5)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 18; i++) {
    const gx = 20 + i * 62 + (i % 3) * 10;
    ctx.beginPath();
    ctx.moveTo(gx, 428);
    ctx.quadraticCurveTo(gx + 3, 418, gx + (i % 2 ? 8 : -6), 410 + (i % 3) * 3);
    ctx.stroke();
  }
}

/* 影神图（妖王画的唐僧画像 —— 四处描画拿他） */
function drawShadowPortrait(ctx, x, y, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.sin(t * 0.9) * 0.04);
  const bob = Math.sin(t * 1.5) * 3;
  ctx.translate(0, bob);
  // 妖气托着
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.5 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(150,230,180,${0.3 * (1 - ph)})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-16 + i * 16, 62);
    ctx.quadraticCurveTo(-24 + i * 16, 80 + ph * 20, -6 + i * 16, 96 + ph * 24);
    ctx.stroke();
  }
  // 纸
  ctx.fillStyle = '#F6EBD2';
  ctx.beginPath();
  ctx.moveTo(-40, -54); ctx.lineTo(40, -54); ctx.lineTo(40, 52); ctx.lineTo(-40, 52);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(120,90,40,0.9)'; ctx.lineWidth = 2.4; ctx.stroke();
  // 画中僧（半身：袈裟 + 五佛冠 + 脸 + 合掌）
  ctx.save();
  ctx.translate(0, 6);
  ctx.scale(1.16, 1.16);
  // 袈裟
  ctx.fillStyle = '#C8362E';
  ctx.beginPath();
  ctx.moveTo(-22, 44); ctx.quadraticCurveTo(-18, 14, -8, 6);
  ctx.lineTo(8, 6); ctx.quadraticCurveTo(18, 14, 22, 44);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(70,20,14,0.9)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-14, 26); ctx.lineTo(14, 26); ctx.stroke();
  // 脸
  ctx.fillStyle = '#F2D3C0';
  ctx.beginPath(); ctx.arc(0, -6, 14, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(70,40,26,0.9)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 五佛冠（红底 + 金瓣 5 片）
  ctx.fillStyle = '#B8322A';
  ctx.beginPath();
  ctx.moveTo(-22, -18); ctx.quadraticCurveTo(0, -46, 22, -18);
  ctx.lineTo(16, -14); ctx.lineTo(-16, -14); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.arc(i * 7, -28 - Math.abs(i) * 2.4, 3, 0, TAU);
    ctx.fill();
  }
  // 眼 + 口
  ctx.fillStyle = '#2A1E18';
  ctx.beginPath(); ctx.arc(-5, -7, 1.9, 0, TAU); ctx.arc(5, -7, 1.9, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#5A2A22'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, 0, 4, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  // 合掌的双手
  ctx.fillStyle = '#F2D3C0';
  ctx.beginPath(); ctx.ellipse(0, 20, 5, 7, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(70,40,26,0.85)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.restore();
  // 朱笔圈 + 叉（拿他）
  ctx.strokeStyle = 'rgba(200,54,46,0.85)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, -4, 27, 0.2, Math.PI * 1.7); ctx.stroke();
  // 顶端钉子
  ctx.fillStyle = '#8A6A3A';
  ctx.beginPath(); ctx.arc(0, -54, 5, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 序幕：樵夫报信 ---------------- */
function sceneWoodcutter(ctx, t, prog) {
  pingdingBg33(ctx, t, false);
  namePlate33(ctx, 470, 192, '平顶山 · 莲花洞（山腰洞口）', 'FLAT-TOP MT. · LOTUS CAVE', 11);

  /* ---- 樵夫（左，立在坡前报信） ---- */
  drawWoodcutter(ctx, 168, 424, t, 1.62);
  namePlate33(ctx, 168, 250, '樵夫 · 立在坡前', 'THE WOODCUTTER', 11);
  bubble33(ctx, 214, 196, getLang() === 'zh'
    ? ['长老，此山名平顶山，山中有个莲花洞；',
       '洞里金角、银角二魔，画了你的影神图拿你！']
    : ['This is Flat-Top Mountain — in Lotus Cave two',
       'fiends hunt you by a drawn likeness!'], 180, 11);

  /* ---- 唐僧（中，唬得魂飞魄散） ---- */
  ctx.save();
  ctx.translate(432, 424);
  ctx.scale(1.56, 1.56);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate33(ctx, 432, 250, '唐僧 · 唬得魂飞魄散', 'TANG MONK, TERRIFIED', 11);
  bubble33(ctx, 432, 196, getLang() === 'zh'
    ? ['唬杀我也！快回去罢！']
    : ['I am frightened out of my wits!'], 432, 11);
  // 惊汗 + 感叹号 + 发抖线
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.2 + i * 0.33) % 1;
    ctx.fillStyle = `rgba(190,232,255,${0.9 * (1 - ph * 0.5)})`;
    ctx.beginPath();
    ctx.ellipse(398 + i * 15, 300 + ph * 12, 3, 5, 0.3, 0, TAU);
    ctx.fill();
  }
  ctx.save();
  ctx.globalAlpha = 0.7 + Math.sin(t * 4) * 0.25;
  ctx.fillStyle = '#FFD86A';
  ctx.font = `800 20px ${FONT}`;
  ctx.fillText('!', 476, 296);
  ctx.globalAlpha = 0.35;
  ctx.strokeStyle = '#FFE9A8'; ctx.lineWidth = 2;
  for (const [dx, dy] of [[-24, 0], [-26, -14], [-22, 14]]) {
    ctx.beginPath();
    ctx.moveTo(432 + dx, 372 + dy); ctx.lineTo(432 + dx - 6, 372 + dy + 4);
    ctx.stroke();
  }
  ctx.restore();

  /* ---- 悟空（中右，上前问路） ---- */
  ctx.save();
  ctx.translate(596, 424);
  ctx.scale(1.6, 1.6);
  const pm = pose({ animT: t, onGround: true, attackT: 0.3, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate33(ctx, 596, 250, '孙悟空 · 上前问路', 'WUKONG ASKS THE WAY', 11);
  bubble33(ctx, 640, 196, getLang() === 'zh'
    ? ['樵哥，那怪有多少兵马？']
    : ['Woodman — how many foes?'], 596, 11);

  /* ---- 八戒 / 沙僧（右侧，惊） ---- */
  ctx.save();
  ctx.translate(716, 424);
  ctx.scale(1.42, 1.42);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' }; pb.noSword = true; pb.blink = 0;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate33(ctx, 716, 274, '猪八戒', 'BAJIE', 11);
  ctx.save();
  ctx.translate(800, 424);
  ctx.scale(1.38, 1.38);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' }; ps.blink = 0;
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  namePlate33(ctx, 800, 278, '沙僧', 'SHA MONK', 11);

  /* ---- 影神图（妖王四处描画拿他） ---- */
  drawShadowPortrait(ctx, 920, 328, t);
  namePlate33(ctx, 920, 404, '影神图 · 到处拿你', 'THE HUNTED LIKENESS', 11);

  /* ---- 枯叶飞沙 ---- */
  for (let i = 0; i < 18; i++) {
    const px = ((i * 131 + t * 76) % (W + 60)) - 30;
    const py = 190 + ((i * 61 + t * 24) % 220);
    ctx.save();
    ctx.translate(px, py); ctx.rotate(t * 2 + i);
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = i % 2 ? '#C0A468' : '#A8905A';
    ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 结局幕：八戒巡山 · 说谎 ---------------- */
function scenePatrol(ctx, t, prog) {
  pingdingBg33(ctx, t, true);

  /* ---- 草坡 + 青石 ---- */
  ctx.fillStyle = 'rgba(64,88,52,0.92)';
  ctx.beginPath();
  ctx.moveTo(0, 424);
  ctx.quadraticCurveTo(220, 372, 470, 410);
  ctx.quadraticCurveTo(720, 372, W, 424);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3A4A2E';
  ctx.fillRect(0, 424, W, H - 424);
  // 草
  for (let i = 0; i < 26; i++) {
    const gx = 16 + i * 48;
    ctx.fillStyle = i % 2 ? '#2E4424' : '#38522A';
    ctx.beginPath();
    ctx.moveTo(gx, 424);
    ctx.quadraticCurveTo(gx + 6, 400, gx + 12 + Math.sin(t * 2 + i) * 4, 384);
    ctx.quadraticCurveTo(gx + 16, 404, gx + 22, 424);
    ctx.closePath(); ctx.fill();
  }
  // 青石（八戒睡处，提亮加大）
  ctx.fillStyle = '#7E8890';
  ctx.beginPath();
  ctx.moveTo(196, 424); ctx.quadraticCurveTo(210, 388, 300, 380);
  ctx.quadraticCurveTo(410, 374, 470, 392);
  ctx.quadraticCurveTo(506, 404, 510, 424);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(16,20,22,0.95)'; ctx.lineWidth = 2.6; ctx.stroke();
  ctx.fillStyle = 'rgba(196,206,214,0.55)';
  ctx.beginPath();
  ctx.ellipse(340, 392, 96, 12, -0.05, 0, TAU); ctx.fill();

  /* ---- 八戒（青石上横躺睡，枕耙） ---- */
  ctx.save();
  ctx.translate(332, 396);
  ctx.rotate(-1.46);
  ctx.scale(1.3, 1.3);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' }; pb.noSword = true; pb.blink = 0.05;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // Zzz
  ctx.save();
  ctx.fillStyle = 'rgba(236,246,255,0.95)';
  ctx.font = `700 20px ${FONT}`;
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.6 + i * 0.33) % 1;
    ctx.globalAlpha = 0.95 * (1 - ph);
    ctx.fillText('z', 424 + i * 15, 344 - ph * 38 - i * 10);
  }
  ctx.restore();
  namePlate33(ctx, 340, 330, '猪八戒 · 青石上横耙便睡', 'BAJIE NAPS ON THE STONE', 12);
  namePlate33(ctx, 236, 404, '青石', 'STONE', 10);

  /* ---- 八戒编的谎话（梦话泡，指向八戒） ---- */
  ctx.save();
  ctx.globalAlpha = 0.94;
  ctx.translate(200, 250);
  ctx.setLineDash([8, 6]);
  oRR(ctx, -166, -34, 332, 68, 12, 'rgba(238,242,250,0.82)', '#6A7A8E', 2);
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(64, 34); ctx.lineTo(118, 70); ctx.lineTo(96, 34);
  ctx.closePath(); ctx.fillStyle = 'rgba(238,242,250,0.86)'; ctx.fill();
  ctx.fillStyle = '#39404E';
  ctx.font = `700 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '「师父问起，只说巡了山，' : '“If the master asks — I patrolled,', 0, -12);
  ctx.fillText(getLang() === 'zh' ? '无事无事。」' : 'nothing amiss.”', 0, 10);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 悟空变的小虫（草叶上偷听） ---- */
  // 草叶
  ctx.save();
  ctx.strokeStyle = '#4E8A4A'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(700, 424);
  ctx.quadraticCurveTo(706, 380, 692 + Math.sin(t * 1.6) * 5, 350);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(140,200,120,0.7)'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(700, 424);
  ctx.quadraticCurveTo(706, 380, 692 + Math.sin(t * 1.6) * 5, 350);
  ctx.stroke();
  ctx.restore();
  // 小虫（青翅 + 长须 + 眼）
  ctx.save();
  ctx.translate(692 + Math.sin(t * 1.6) * 5, 340);
  ctx.rotate(Math.sin(t * 2.4) * 0.12);
  // 翅（扇动）
  const fl = Math.sin(t * 18) * 0.35;
  ctx.fillStyle = 'rgba(226,242,255,0.75)';
  ctx.beginPath(); ctx.ellipse(-4, -12, 13, 6, -0.6 + fl, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(6, -12, 13, 6, 0.6 - fl, 0, TAU); ctx.fill();
  // 身
  ctx.fillStyle = '#2E4A6E';
  ctx.beginPath(); ctx.ellipse(0, 0, 12, 8, 0.18, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 头 + 眼
  ctx.fillStyle = '#3A5A82';
  ctx.beginPath(); ctx.arc(12, -2, 6, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#FFF2C0';
  ctx.beginPath(); ctx.arc(14, -3, 2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1A1A20';
  ctx.beginPath(); ctx.arc(14.4, -3, 1, 0, TAU); ctx.fill();
  // 触须
  ctx.strokeStyle = '#22344E'; ctx.lineWidth = 1.4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(16, -6); ctx.quadraticCurveTo(24, -14, 26, -6);
  ctx.moveTo(16, -5); ctx.quadraticCurveTo(26, -10, 28, -2);
  ctx.stroke();
  ctx.restore();
  namePlate33(ctx, 700, 300, '孙悟空 · 变作小虫', 'WUKONG, NOW A TINY INSECT', 12);

  /* ---- 悟空的窃笑 ---- */
  bubble33(ctx, 928, 262, getLang() === 'zh'
    ? ['这呆子又偷懒！', '我且听他说啥…']
    : ['The fool is slacking again!', 'Let me hear what he says…'], 700, 12);
  // 窃笑弧线
  ctx.save();
  ctx.globalAlpha = 0.6 + Math.sin(t * 5) * 0.2;
  ctx.strokeStyle = '#FFE9A8'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(760, 330, 22, -1.1, 0.3); ctx.stroke();
  ctx.restore();

  /* ---- 飞沙 ---- */
  for (let i = 0; i < 16; i++) {
    const px = ((i * 137 + t * 80) % (W + 60)) - 30;
    const py = 190 + ((i * 57 + t * 22) % 220);
    ctx.fillStyle = `rgba(206,196,164,${0.14 + (i % 3) * 0.05})`;
    ctx.beginPath(); ctx.arc(px, py, 2 + (i % 3), 0, TAU); ctx.fill();
  }
}

export const art = {
  ...MT,
  name: 'pingding',
  staticTiles: true,
  drawBackground: drawPingdingBg,
  drawEntities,
  scenes: {
    ...MT.scenes,
    woodcutter: sceneWoodcutter,
    patrol: scenePatrol,
  },
};
