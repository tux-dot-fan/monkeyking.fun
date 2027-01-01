// ============================================================
//  levels/l69/art.js —— 62-1 · 金光寺（theme: jinjing，基于 l48 sanqing 派生）
//  第62回：祭赛国金光寺众僧蒙冤，唐僧扫塔，塔顶舍利被盗
//  终点「金光寺宝塔」（goalKind: pagoda）
//  两幕：众僧蒙冤 / 扫塔
// ============================================================
import { art as SQ } from '../l48/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 戴枷的僧人 ---------------- */
export function drawBondMonk(ctx, x, y, t, s = 2.0, bound = true) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.4 + x) * 1.0);
  // 灰僧衣
  ctx.fillStyle = '#8A8474';
  ctx.beginPath();
  ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-15, -30, -7, -40);
  ctx.lineTo(7, -40); ctx.quadraticCurveTo(15, -30, 12, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 头（剃度）
  sph(ctx, 0, -48, 8.4, 9, '#E8C8A8', '#D8B490', '#B89470', INK, 1.3);
  ctx.fillStyle = '#2A2018';
  ctx.beginPath(); ctx.arc(0, -54, 8.2, Math.PI, 0); ctx.fill();
  // 眼 / 悲苦眉
  ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-6, -52); ctx.lineTo(-2, -50);
  ctx.moveTo(6, -52); ctx.lineTo(2, -50);
  ctx.stroke();
  ctx.fillStyle = '#2A2018';
  ctx.beginPath(); ctx.arc(-3.4, -47, 1.6, 0, TAU); ctx.arc(3.4, -47, 1.6, 0, TAU); ctx.fill();
  // 枷（木枷套颈）
  if (bound) {
    ctx.fillStyle = '#7A5A32';
    ctx.fillRect(-16, -44, 32, 12);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(-16, -44, 32, 12);
    // 枷上的锁
    ctx.fillStyle = '#B8BCC0';
    ctx.beginPath(); ctx.arc(0, -32, 4.6, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#5A5E62'; ctx.lineWidth = 1.6; ctx.stroke();
    // 铁链
    ctx.strokeStyle = '#8A8E92'; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-16, -38); ctx.quadraticCurveTo(-30, -20, -24, 2);
    ctx.moveTo(16, -38); ctx.quadraticCurveTo(30, -20, 24, 2);
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 十三层宝塔 ---------------- */
export function drawPagoda(ctx, cx, by, t, s = 1, floors = 5) {
  ctx.save();
  ctx.translate(cx, by); ctx.scale(s, s);
  // 塔基
  ctx.fillStyle = '#5A4A36';
  ctx.fillRect(-130, -34, 260, 34);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(-130, -34, 260, 34);
  // 逐层
  let y = -34;
  for (let i = 0; i < floors; i++) {
    const w = 108 - i * 16;
    const hh = 62 - i * 4;
    // 塔身
    ctx.fillStyle = i % 2 ? '#7A6A52' : '#8A7A5E';
    ctx.fillRect(-w / 2, y - hh, w, hh);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.strokeRect(-w / 2, y - hh, w, hh);
    // 门窗（拱形）
    ctx.fillStyle = '#22303A';
    ctx.beginPath();
    ctx.moveTo(-10, y - 4); ctx.lineTo(-10, y - hh + 16);
    ctx.quadraticCurveTo(0, y - hh + 4, 10, y - hh + 16);
    ctx.lineTo(10, y - 4); ctx.closePath(); ctx.fill();
    // 檐（红棕，翘角）
    ctx.fillStyle = '#7A2E24';
    ctx.beginPath();
    ctx.moveTo(-w / 2 - 26, y - hh);
    ctx.quadraticCurveTo(0, y - hh - 22, w / 2 + 26, y - hh);
    ctx.lineTo(w / 2 + 10, y - hh + 10); ctx.lineTo(-w / 2 - 10, y - hh + 10);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    // 金铃
    ctx.fillStyle = '#E8C45A';
    for (const sd of [-1, 1]) {
      ctx.beginPath(); ctx.arc(sd * (w / 2 + 22), y - hh + 14, 4, 0, TAU); ctx.fill();
    }
    y -= hh + 14;
  }
  // 塔刹（金顶）
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-16, y + 10); ctx.quadraticCurveTo(0, y - 44, 16, y + 10);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 塔顶宝光（舍利在此，如今光华黯淡）
  const bg = ctx.createRadialGradient(0, y - 18, 6, 0, y - 18, 110);
  bg.addColorStop(0, `rgba(255,238,170,${0.34 + Math.sin(t * 1.8) * 0.1})`);
  bg.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.arc(0, y - 18, 110, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 背景：祭赛国寺（夜色） ---------------- */
function drawJinjingBg(ctx, t, camX) {
  SQ.drawBackground(ctx, t, camX);
  // 夜色
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(12,18,32,0.82)');
  g.addColorStop(0.5, 'rgba(24,32,48,0.68)');
  g.addColorStop(1, 'rgba(10,14,20,0.88)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 寺院围墙（视差 0.5）
  const ox = ((-camX * 0.5) % 1000 + 1000) % 1000 - 200;
  ctx.save();
  ctx.translate(ox, 0);
  ctx.fillStyle = 'rgba(150,64,42,0.9)';
  ctx.fillRect(0, 220, 1000, 250);
  ctx.fillStyle = 'rgba(70,40,30,0.9)';
  ctx.fillRect(0, 206, 1000, 20);
  // 院墙门洞
  ctx.fillStyle = 'rgba(20,26,34,0.9)';
  ctx.beginPath();
  ctx.moveTo(420, 470); ctx.lineTo(420, 340);
  ctx.quadraticCurveTo(500, 280, 580, 340);
  ctx.lineTo(580, 470); ctx.closePath(); ctx.fill();
  ctx.restore();
  // 长明灯（几盏，昏黄）
  for (let i = 0; i < 4; i++) {
    const px = ((i * 280 - camX * 0.6) % (W + 300) + W + 300) % (W + 300) - 150;
    const lg = ctx.createRadialGradient(px, 250, 4, px, 250, 100);
    lg.addColorStop(0, `rgba(255,206,120,${0.34 + Math.sin(t * 2 + i) * 0.1})`);
    lg.addColorStop(1, 'rgba(255,180,80,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(px, 250, 100, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFD45A';
    ctx.beginPath(); ctx.ellipse(px, 250, 6, 10, 0, 0, TAU); ctx.fill();
  }
}

/* ---------------- 终点：金光寺宝塔（goalKind: pagoda） ---------------- */
function drawPagodaGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  // 塔身金光（淡淡的，宝光已失）
  const gl = ctx.createRadialGradient(cx, by - 300, 40, cx, by - 300, 420);
  gl.addColorStop(0, `rgba(255,240,190,${0.24 + Math.sin(t * 1.7) * 0.07})`);
  gl.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 440, by - 660, 880, 700);

  drawPagoda(ctx, cx, by, t, 1.0, 5);
  // 塔顶空空的舍利座（宝光已失：一圈空光）
  ctx.strokeStyle = `rgba(255,240,180,${0.4 + Math.sin(t * 2) * 0.14})`;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(cx, by - 402, 34, 0, TAU); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,240,180,0.4)';
  ctx.setLineDash([8, 10]);
  ctx.beginPath(); ctx.arc(cx, by - 402, 56, t * 0.6, t * 0.6 + TAU); ctx.stroke();
  ctx.setLineDash([]);
  // 匾「金光寺」
  oRR(ctx, cx - 110, by - 470, 220, 48, 6, '#141210', '#E8C45A', 2.8);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('金 光 寺', cx, by - 445);

  // 蒙冤的僧人（塔脚两侧）
  drawBondMonk(ctx, cx - 190, by - 4, t, 1.8, true);
  drawBondMonk(ctx, cx + 190, by - 4, t + 0.4, 1.8, true);

  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.4 + i * 0.045) % 1;
    sparkle(ctx, cx - 220 + (i * 61) % 440, by - 30 - ph * 460, 2.6 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'pagoda') {
    SQ.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  SQ.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawPagodaGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：众僧蒙冤 ---------------- */
function sceneMonks(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#101828');
  g.addColorStop(0.36, '#1C283C');
  g.addColorStop(0.72, '#463228');
  g.addColorStop(1, '#0A0E14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 寺墙
  ctx.fillStyle = '#5A3A2C';
  ctx.fillRect(0, 240, W, 230);
  ctx.fillStyle = '#3A2620';
  ctx.fillRect(0, 226, W, 20);
  // 塔（后景）
  drawPagoda(ctx, 880, 300, t, 0.62, 5);
  ctx.fillStyle = '#1C1612';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A2A1E';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 三位戴枷僧人（左）
  drawBondMonk(ctx, 180, 470, t, 2.0, true);
  drawBondMonk(ctx, 330, 470, t + 0.3, 2.0, true);
  drawBondMonk(ctx, 470, 470, t + 0.6, 1.9, true);

  // 唐僧（中右，合掌垂泪）
  ctx.save();
  ctx.translate(700, 470); ctx.scale(2.4, 2.4);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 僧人话泡
  ctx.save();
  ctx.translate(320, 176);
  oRR(ctx, -156, -38, 312, 76, 14, 'rgba(255,250,236,0.95)', INK, 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 34); ctx.lineTo(-64, 56); ctx.lineTo(-18, 34);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,236,0.95)'; ctx.fill();
  ctx.fillStyle = '#3A2A18';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('长老，塔顶舍利子被偷了', 0, -22);
  ctx.fillText('国王却说是我们僧人盗的', 0, 0);
  ctx.fillText('徒弟们都要被打死了……', 0, 22);
  ctx.restore();
  // 唐僧话泡
  ctx.save();
  ctx.translate(700, 186);
  oRR(ctx, -120, -30, 240, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('贫僧今夜扫塔，定查个明白', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：扫塔 ---------------- */
function sceneSweep(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#121A2A');
  g.addColorStop(0.36, '#22304A');
  g.addColorStop(0.72, '#4A3A2E');
  g.addColorStop(1, '#0A0E14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#1A1410';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#362820';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 塔（中，近景）
  drawPagoda(ctx, 560, 470, t, 1.15, 5);

  // 唐僧（塔前，持扫帚扫地）
  ctx.save();
  ctx.translate(300, 470); ctx.scale(2.4, 2.4);
  const pt = pose({ animT: t, onGround: true, attackT: (t * 0.9) % 1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 扫帚
  ctx.save();
  ctx.translate(250, 440);
  ctx.rotate(0.5 + Math.sin(t * 2.2) * 0.16);
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -50); ctx.lineTo(0, 6); ctx.stroke();
  ctx.fillStyle = '#C8A860';
  ctx.beginPath();
  ctx.moveTo(-16, 6); ctx.lineTo(16, 6); ctx.lineTo(22, 34); ctx.lineTo(-22, 34);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  // 灰尘（一扫而起）
  for (let i = 0; i < 8; i++) {
    const ph = (t * 0.8 + i * 0.125) % 1;
    ctx.fillStyle = `rgba(220,210,190,${0.4 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(210 + i * 8, 450 - ph * 60, 6 + ph * 8, 0, TAU);
    ctx.fill();
  }

  // 悟空（右，指着塔顶）
  ctx.save();
  ctx.translate(880, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 唐僧话泡
  ctx.save();
  ctx.translate(280, 168);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('贫僧自下而上，一层层扫上去', 0, -12);
  ctx.fillText('扫到塔顶，看是谁在作怪', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(870, 176);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('师父扫塔，徒弟守塔顶！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

export const art = {
  ...SQ,
  name: 'jinjing',
  staticTiles: true,
  drawBackground: drawJinjingBg,
  drawEntities,
  scenes: {
    ...SQ.scenes,
    monks: sceneMonks,
    sweep: sceneSweep,
  },
};
