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

/* ---------------- 序幕：樵夫报信 ---------------- */
function sceneWoodcutter(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#26364A');
  g.addColorStop(0.34, '#4E6A80');
  g.addColorStop(0.68, '#A8A48C');
  g.addColorStop(1, '#1E2418');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 平顶山远影（平顶！）
  ctx.fillStyle = 'rgba(52,66,80,0.9)';
  ctx.beginPath();
  ctx.moveTo(40, 420); ctx.lineTo(190, 210); ctx.lineTo(560, 210); ctx.lineTo(700, 420);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(240,244,250,0.5)';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.ellipse(220 + i * 80, 204 + Math.sin(t * 0.7 + i) * 4, 60, 14, 0, 0, TAU); ctx.fill();
  }
  // 地面
  ctx.fillStyle = '#2E2E20';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#44442E';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 樵夫（左，指路）
  drawWoodcutter(ctx, 250, 470, t, 2.6);
  // 樵夫的话泡
  ctx.save();
  ctx.translate(300, 200);
  oRR(ctx, -152, -40, 304, 74, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-80, 28); ctx.lineTo(-104, 50); ctx.lineTo(-56, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('此山名平顶山，山中莲花洞有妖', 0, -14);
  ctx.fillText('画了长老的影神图，要拿你吃哩！', 0, 12);
  ctx.restore();

  // 唐僧（中，惊讶）
  ctx.save();
  ctx.translate(500, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 悟空（右，伸手问路）
  ctx.save();
  ctx.translate(700, 470); ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  ctx.restore();

  // 枯叶飞沙
  for (let i = 0; i < 18; i++) {
    const px = ((i * 131 + t * 76) % (W + 60)) - 30;
    const py = 140 + ((i * 61 + t * 24) % 300);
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
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A3A50');
  g.addColorStop(0.34, '#56708A');
  g.addColorStop(0.68, '#B0AC90');
  g.addColorStop(1, '#1E2418');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(54,68,84,0.88)';
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.quadraticCurveTo(240, 240, 480, 328);
  ctx.quadraticCurveTo(720, 244, W, 332);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2E2E20';
  ctx.fillRect(0, 330, W, H - 330);
  ctx.fillStyle = '#44442E';
  ctx.fillRect(0, 330, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 一块青石（八戒睡着的地方）
  ctx.fillStyle = '#4A5258';
  ctx.beginPath();
  ctx.ellipse(340, 330, 118, 32, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();

  // 八戒（躺石上睡，钉耙垫在头下）
  ctx.save();
  ctx.translate(330, 322);
  ctx.rotate(-1.4);
  ctx.scale(2.3, 2.3);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // Zzz
  ctx.fillStyle = 'rgba(230,244,255,0.9)';
  ctx.font = `700 22px ${FONT}`;
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.6 + i * 0.33) % 1;
    ctx.globalAlpha = 0.9 * (1 - ph);
    ctx.fillText('z', 400 + i * 16, 190 - ph * 46 - i * 12);
  }
  ctx.globalAlpha = 1;
  // 钉耙横在石上
  ctx.save();
  ctx.translate(250, 316);
  ctx.rotate(0.06);
  ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-64, 0); ctx.lineTo(64, 0); ctx.stroke();
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-62, 0); ctx.lineTo(62, 0); ctx.stroke();
  ctx.restore();

  // 悟空（右，变作小虫停在草叶上偷听 —— 用一只小虫 + 悟空半影）
  ctx.save();
  ctx.translate(700, 330);
  ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 变的小虫（虚线 + 蜂形）
  ctx.save();
  ctx.translate(560, 250);
  ctx.fillStyle = '#3A5A8A';
  ctx.beginPath(); ctx.ellipse(0, 0, 12, 8, 0.3, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(220,240,255,0.7)';
  ctx.beginPath(); ctx.ellipse(-4, -10, 10, 5, -0.6, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#22344E'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-14, -2); ctx.lineTo(-24, -6); ctx.stroke();
  ctx.restore();
  // 悟空的窃笑话泡
  ctx.save();
  ctx.translate(700, 180);
  oRR(ctx, -108, -28, 216, 54, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-52, 24); ctx.lineTo(-76, 46); ctx.lineTo(-28, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这呆子又偷懒！我且听他说啥', 0, -2);
  ctx.restore();

  // 八戒的谎话泡泡（梦里/心里编的）
  ctx.save();
  ctx.globalAlpha = 0.85;
  ctx.translate(150, 180);
  oRR(ctx, -120, -26, 240, 50, 13, 'rgba(230,236,246,0.6)', '#6A7A90', 2);
  ctx.fillStyle = '#3A4454';
  ctx.font = `600 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('「师父，我巡了山，无事无事」', 0, -2);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const px = ((i * 137 + t * 80) % (W + 60)) - 30;
    const py = 130 + ((i * 57 + t * 22) % 280);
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
