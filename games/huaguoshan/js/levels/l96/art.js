// ============================================================
//  levels/l96/art.js —— 94-1 · 布金禅寺（theme: bujin，基于 l95 tianzhu 派生）
//  第93-95回：天竺国真公主被风吹到给孤独园布金禅寺，装疯避害；
//             唐僧月下遇见真公主，国王迎回，假公主（玉兔）被收
//  终点「布金禅寺」（goalKind: garden）
//  两幕：月下真公主 / 迎回真公主
// ============================================================
import { art as TZ, drawJadePrincess, drawJadeRabbit } from '../l95/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 真公主（布衣素服，面带泪痕） ---------------- */
export function drawTruePrincess(ctx, x, y, t, s = 2.3) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 1.0);
  // 素裙（月白灰，无华饰）
  const rg = ctx.createLinearGradient(0, -50, 0, 0);
  rg.addColorStop(0, '#F4F2EC'); rg.addColorStop(0.6, '#D8D4C8'); rg.addColorStop(1, '#8E8A7E');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-18, -34, -8, -46);
  ctx.lineTo(8, -46); ctx.quadraticCurveTo(18, -34, 15, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 头 + 乱发
  ctx.fillStyle = '#241E22';
  ctx.beginPath(); ctx.ellipse(0, -54, 10, 11, 0, 0, TAU); ctx.fill();
  sph(ctx, 0, -54, 8.6, 9, '#FFEDE4', '#F8D8CC', '#D8AEA2', INK, 1.4);
  // 散发（几缕垂落）
  ctx.strokeStyle = '#241E22'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 8, -58);
    ctx.quadraticCurveTo(sd * 13, -46, sd * 9, -34);
    ctx.stroke();
  }
  // 眼（含泪）+ 泪痕
  ctx.fillStyle = '#2A1E22';
  ctx.beginPath(); ctx.arc(-3.2, -55, 1.7, 0, TAU); ctx.arc(3.2, -55, 1.7, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(120,180,230,0.95)'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(-3.4, -52); ctx.lineTo(-4.2, -42); ctx.stroke();
  // 唇（颤）
  ctx.strokeStyle = '#C07070'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, -48, 2.6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // 手中破碗（装疯乞食）
  ctx.fillStyle = '#8A7A66';
  ctx.beginPath(); ctx.ellipse(18, -14, 9, 6, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.restore();
}

/* ---------------- 给孤独园 · 布金禅寺（寺门 + 黄金铺地） ---------------- */
function drawBujinBg(ctx, t, camX) {
  TZ.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(54,40,18,0.6)');
  g.addColorStop(0.5, 'rgba(140,110,50,0.4)');
  g.addColorStop(1, 'rgba(28,22,10,0.68)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // **黄金铺地**（视差 0.55 的金砖地面）
  const ox = ((-camX * 0.55) % 200 + 200) % 200 - 40;
  ctx.save();
  ctx.translate(ox, 0);
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = `rgba(232,196,90,${0.3 + (i % 2) * 0.1})`;
    ctx.fillRect(i * 150, 430, 140, 40);
    ctx.strokeStyle = 'rgba(150,110,30,0.5)'; ctx.lineWidth = 2;
    ctx.strokeRect(i * 150, 430, 140, 40);
  }
  ctx.restore();
}

/* ---------------- 终点：布金禅寺（goalKind: garden） ---------------- */
function drawGardenGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  const gl = ctx.createRadialGradient(cx, by - 250, 40, cx, by - 250, 430);
  gl.addColorStop(0, `rgba(255,244,190,${0.26 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,226,130,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 440, by - 640, 880, 680);

  // 寺门（金顶，匾「布金禅寺」）
  ctx.fillStyle = '#7A5A2E';
  for (const px of [-210, 210]) {
    ctx.fillRect(cx + px - 22, by - 280, 44, 280);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(cx + px - 22, by - 280, 44, 280);
  }
  ctx.fillStyle = '#3E2A12';
  ctx.beginPath();
  ctx.moveTo(cx - 260, by - 280); ctx.quadraticCurveTo(cx, by - 370, cx + 260, by - 280);
  ctx.lineTo(cx + 220, by - 252); ctx.lineTo(cx - 220, by - 252);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 4; ctx.stroke();
  oRR(ctx, cx - 118, by - 340, 236, 46, 6, '#1A1206', '#E8C45A', 2.8);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('布 金 禅 寺', cx, by - 317);

  // 金砖地面（门前，三块）
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = 'rgba(232,196,90,0.85)';
    ctx.fillRect(cx - 150 + i * 100, by - 22, 88, 22);
    ctx.strokeStyle = 'rgba(150,110,30,0.8)'; ctx.lineWidth = 2;
    ctx.strokeRect(cx - 150 + i * 100, by - 22, 88, 22);
  }
  // 真公主（中）
  drawTruePrincess(ctx, cx - 40, by - 6, t, 1.9);
  // 假公主（右，已被收去，只余兔耳虚影）
  ctx.save();
  ctx.globalAlpha = 0.5;
  drawJadePrincess(ctx, cx + 200, by - 6, t, 1.4);
  ctx.restore();
  // 玉兔（右下）
  drawJadeRabbit(ctx, cx + 310, by - 40, t, 0.8);

  // 月光
  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 280 + (i * 61) % 560, by - 30 - ph * 460, 2.8 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'garden') {
    TZ.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  TZ.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawGardenGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：月下真公主 ---------------- */
function sceneMoon(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#12182E');
  g.addColorStop(0.36, '#26324E');
  g.addColorStop(0.72, '#8A8A9E');
  g.addColorStop(1, '#0E1018');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 大月
  const mx = 840, my = 130;
  const mg = ctx.createRadialGradient(mx, my, 20, mx, my, 190);
  mg.addColorStop(0, `rgba(250,252,255,${0.5 + Math.sin(t * 1.3) * 0.1})`);
  mg.addColorStop(1, 'rgba(220,236,255,0)');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(mx, my, 190, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(252,253,255,0.95)';
  ctx.beginPath(); ctx.arc(mx, my, 60, 0, TAU); ctx.fill();
  // 寺墙
  ctx.fillStyle = '#3A3226';
  ctx.fillRect(0, 280, W, 190);
  ctx.fillStyle = '#8A7444';
  ctx.beginPath();
  ctx.moveTo(0, 280); ctx.lineTo(W, 280); ctx.lineTo(W, 262); ctx.lineTo(0, 262);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#12100C';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A3020';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 真公主（中，被锁在月下）
  drawTruePrincess(ctx, 560, 470, t, 2.2);
  // 铁锁（脚边）
  ctx.strokeStyle = '#8A8A94'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(600, 452, 16, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(616, 452); ctx.lineTo(650, 462); ctx.stroke();
  // 唐僧（左，问）
  ctx.save();
  ctx.translate(260, 470); ctx.scale(2.3, 2.3);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 真公主话泡
  ctx.save();
  ctx.translate(580, 130);
  oRR(ctx, -160, -34, 320, 68, 14, 'rgba(255,250,246,0.95)', '#8A7A6A', 2.4);
  ctx.beginPath();
  ctx.moveTo(-50, 30); ctx.lineTo(-74, 52); ctx.lineTo(-26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,246,0.95)'; ctx.fill();
  ctx.fillStyle = '#3A2E22';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我是天竺国的真公主', 0, -12);
  ctx.fillText('被那妖风吹到此地，只得装疯避害', 0, 12);
  ctx.restore();
  // 唐僧话泡
  ctx.save();
  ctx.translate(260, 170);
  oRR(ctx, -120, -30, 240, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('贫僧记下了，必来相救', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#E8ECFF' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：迎回真公主 ---------------- */
function sceneBack(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A182E');
  g.addColorStop(0.36, '#3A3652');
  g.addColorStop(0.72, '#C8B07A');
  g.addColorStop(1, '#12101A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#1B1610';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#5A4A2E';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 真公主（中）
  drawTruePrincess(ctx, 480, 470, t, 2.2);
  // 国王（右，扶女）
  ctx.save();
  ctx.translate(760, 470); ctx.scale(2.2, 2.2);
  ctx.fillStyle = '#C8A02E';
  ctx.beginPath();
  ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-18, -34, -9, -46);
  ctx.lineTo(9, -46); ctx.quadraticCurveTo(18, -34, 15, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  sph(ctx, 0, -54, 8.6, 9, '#F0D8B8', '#E0C6A4', '#C0A286', INK, 1.4);
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(-12, -66, 24, 7);
  ctx.fillStyle = '#E8C45A';
  for (let i = -2; i <= 2; i++) ctx.fillRect(i * 5 - 1, -66, 2.2, 11);
  ctx.restore();
  // 悟空（左）
  ctx.save();
  ctx.translate(230, 470); ctx.scale(2.3, 2.3);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 国王话泡
  ctx.save();
  ctx.translate(760, 140);
  oRR(ctx, -150, -34, 300, 68, 14, 'rgba(255,250,236,0.95)', '#8A6A1E', 2.4);
  ctx.beginPath();
  ctx.moveTo(-50, 30); ctx.lineTo(-74, 52); ctx.lineTo(-26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,236,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3410';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我的女儿！是父王错认了妖孽', 0, -12);
  ctx.fillText('今日才得父女重逢', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(230, 176);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('公主请起，妖已收去', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

export const art = {
  ...TZ,
  name: 'bujin',
  staticTiles: true,
  drawBackground: drawBujinBg,
  drawEntities,
  scenes: {
    ...TZ.scenes,
    moon: sceneMoon,
    back: sceneBack,
  },
};
