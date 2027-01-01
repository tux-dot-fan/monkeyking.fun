// ============================================================
//  levels/l61/art.js —— 54-1 · 西梁女国（theme: nvguo，基于 l29 baoxiang 派生）
//  第54回：西梁女国女王欲招唐僧为王，悟空定计假意应亲、倒换关文脱身
//  终点「女王金殿」（goalKind: queenpalace）
//  两幕：女王招亲 / 假亲脱网
// ============================================================
import { art as BX } from '../l29/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 西梁女王 ---------------- */
export function drawQueen(ctx, x, y, t, s = 2.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 1.0);
  // 凤袍（朱红 + 金绣）
  const rg = ctx.createLinearGradient(0, -54, 0, 0);
  rg.addColorStop(0, '#E8687A'); rg.addColorStop(0.55, '#B8304A'); rg.addColorStop(1, '#6A1626');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-18, 0); ctx.quadraticCurveTo(-22, -34, -9, -48);
  ctx.lineTo(9, -48); ctx.quadraticCurveTo(22, -34, 18, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 金绣凤纹
  ctx.strokeStyle = 'rgba(248,214,120,0.85)'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(-6 + i * 6, -22, 8, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
  // 头 + 长发
  ctx.fillStyle = '#1E1A22';
  ctx.beginPath();
  ctx.ellipse(0, -56, 12, 13, 0, 0, TAU); ctx.fill();
  sph(ctx, 0, -56, 9.2, 9.6, '#FFE8DA', '#F8D2C0', '#DCAE9A', INK, 1.4);
  // 凤冠（金，垂珠）
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-14, -66); ctx.quadraticCurveTo(0, -88, 14, -66);
  ctx.lineTo(10, -62); ctx.lineTo(-10, -62); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.2; ctx.stroke();
  // 冠上凤首
  ctx.fillStyle = '#F2D060';
  ctx.beginPath(); ctx.arc(0, -82, 4.4, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#B8342A'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-4, -84); ctx.lineTo(-11, -88); ctx.stroke();
  // 垂珠（两侧）
  ctx.fillStyle = '#F2E0A0';
  for (const sd of [-1, 1]) {
    for (let i = 0; i < 3; i++) ctx.fillRect(sd * 14 - 1.4, -64 + i * 7, 2.8, 5);
  }
  // 眼 / 唇
  ctx.fillStyle = '#2A1E26';
  ctx.beginPath(); ctx.arc(-3.4, -56, 1.9, 0, TAU); ctx.arc(3.4, -56, 1.9, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#B8304A'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(0, -48, 3.2, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  // 腮红
  ctx.fillStyle = 'rgba(232,104,122,0.4)';
  ctx.beginPath(); ctx.arc(-6, -51, 3, 0, TAU); ctx.arc(6, -51, 3, 0, TAU); ctx.fill();
  // 手（捧关文）
  ctx.fillStyle = '#F6E8C8';
  ctx.fillRect(14, -30, 20, 14);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.strokeRect(14, -30, 20, 14);
  ctx.restore();
}

/* ---------------- 女官 / 女兵（简化） ---------------- */
function drawHandmaid(ctx, x, y, t, col = '#C85A78', s = 2.0) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.6 + x) * 1.2);
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-15, -30, -7, -40);
  ctx.lineTo(7, -40); ctx.quadraticCurveTo(15, -30, 12, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#1E1A22';
  ctx.beginPath(); ctx.ellipse(0, -48, 10, 11, 0, 0, TAU); ctx.fill();
  sph(ctx, 0, -48, 7.6, 8, '#FFE8DA', '#F8D2C0', '#DCAE9A', INK, 1.3);
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.arc(0, -56, 3.2, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 背景：女儿国宫城（粉墙 + 花树） ---------------- */
function drawNvguoBg(ctx, t, camX) {
  BX.drawBackground(ctx, t, camX);
  // 粉紫柔光压叠（女儿国）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(72,36,64,0.5)');
  g.addColorStop(0.5, 'rgba(120,64,96,0.34)');
  g.addColorStop(1, 'rgba(40,20,34,0.6)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 宫墙（粉，视差 0.5）
  const ox = ((-camX * 0.5) % 900 + 900) % 900 - 180;
  ctx.save();
  ctx.translate(ox, 0);
  ctx.fillStyle = 'rgba(226,178,190,0.9)';
  ctx.fillRect(0, 200, 900, 280);
  ctx.fillStyle = 'rgba(160,64,90,0.9)';
  ctx.fillRect(0, 180, 900, 26);
  // 墙头瓦
  for (let i = 0; i < 30; i++) {
    ctx.fillStyle = 'rgba(120,44,68,0.85)';
    ctx.beginPath(); ctx.arc(i * 32 + 10, 182, 12, Math.PI, 0); ctx.fill();
  }
  // 窗格
  for (let i = 0; i < 4; i++) {
    const wx = 90 + i * 220;
    ctx.fillStyle = 'rgba(96,44,62,0.7)';
    ctx.fillRect(wx, 250, 96, 120);
    ctx.strokeStyle = 'rgba(240,214,150,0.8)'; ctx.lineWidth = 4;
    ctx.strokeRect(wx, 250, 96, 120);
  }
  ctx.restore();
  // 桃花瓣（随风）
  for (let i = 0; i < 26; i++) {
    const px = ((i * 197 + t * 40) % (W + 100)) - 50;
    const py = ((i * 131 + t * 60) % (H + 80)) - 40;
    ctx.fillStyle = `rgba(255,190,210,${0.4 + (i % 3) * 0.16})`;
    ctx.beginPath();
    ctx.ellipse(px, py, 5, 3, i + t, 0, TAU);
    ctx.fill();
  }
}

/* ---------------- 终点：女王金殿（goalKind: queenpalace） ---------------- */
function drawQueenGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 440 || x + w < -440) return;
  const cx = x + w / 2, by = y + h;

  // 殿内暖红金光
  const gl = ctx.createRadialGradient(cx, by - 220, 30, cx, by - 220, 420);
  gl.addColorStop(0, `rgba(255,214,190,${0.3 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,180,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 440, by - 640, 880, 680);

  // 金殿（红柱 + 金匾）
  for (const dx of [-250, 250]) {
    ctx.fillStyle = '#8E2620';
    ctx.fillRect(cx + dx - 20, by - 330, 40, 330);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(cx + dx - 20, by - 330, 40, 330);
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(cx + dx - 26, by - 342, 52, 16);
  }
  // 檐（金脊）
  ctx.fillStyle = '#5A1A20';
  ctx.beginPath();
  ctx.moveTo(cx - 290, by - 330);
  ctx.quadraticCurveTo(cx, by - 410, cx + 290, by - 330);
  ctx.lineTo(cx + 250, by - 306); ctx.lineTo(cx - 250, by - 306);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 4; ctx.stroke();
  // 匾「西梁女国」
  oRR(ctx, cx - 110, by - 400, 220, 52, 6, '#1A1208', '#E8C45A', 3);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 25px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('西 梁 女 国', cx, by - 373);
  // 台阶
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = i % 2 ? '#D8B0A0' : '#E8C6B6';
    ctx.fillRect(cx - 200 + i * 24, by - 34 - i * 22, 400 - i * 48, 22);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(cx - 200 + i * 24, by - 34 - i * 22, 400 - i * 48, 22);
  }
  // 女王（中，坐凤座）
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(cx - 60, by - 160, 120, 80);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(cx - 60, by - 160, 120, 80);
  drawQueen(ctx, cx, by - 92, t, 2.3);
  // 两侧女官
  drawHandmaid(ctx, cx - 170, by - 12, t, '#C85A78', 1.9);
  drawHandmaid(ctx, cx + 170, by - 12, t, '#B84A8A', 1.9);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.4 + i * 0.042) % 1;
    sparkle(ctx, cx - 240 + (i * 61) % 480, by - 30 - ph * 460, 2.8 + (i % 3), i % 2 ? '#FFD8E4' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'queenpalace') {
    BX.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  BX.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 440 || e.x > cam + W + 440) continue;
    drawQueenGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：女王招亲 ---------------- */
function sceneQueen(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#3A1C34');
  g.addColorStop(0.36, '#6A3050');
  g.addColorStop(0.72, '#D8A898');
  g.addColorStop(1, '#22101C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 殿柱
  for (const px of [80, 200, 900, 1020]) {
    ctx.fillStyle = '#8E2620';
    ctx.fillRect(px - 18, 40, 36, 430);
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px - 24, 30, 48, 16);
  }
  ctx.fillStyle = '#2A1A22';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#C8A050';
  ctx.fillRect(0, 470, W, 5);
  // 帷幔
  for (const px of [340, 700]) {
    ctx.fillStyle = 'rgba(200,60,88,0.8)';
    ctx.beginPath();
    ctx.moveTo(px, 0); ctx.lineTo(px + 120, 0);
    ctx.quadraticCurveTo(px + 70, 90, px + 30, 150);
    ctx.quadraticCurveTo(px + 10, 90, px, 0);
    ctx.closePath(); ctx.fill();
  }

  ctx.save();
  ctx.translate(0, -92);

  // 凤座 + 女王（中偏右）
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(570, 360, 130, 90);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(570, 360, 130, 90);
  drawQueen(ctx, 635, 452, t, 2.4);

  // 唐僧（左，低头为难）
  ctx.save();
  ctx.translate(250, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 悟空（右，打手势定计）
  ctx.save();
  ctx.translate(880, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 女王话泡
  ctx.save();
  ctx.translate(620, 176);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,244,238,0.95)', '#A8364E', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 30); ctx.lineTo(-64, 52); ctx.lineTo(-18, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,244,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#7A1E36';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('寡人愿将一国之富，招你为王', 0, -12);
  ctx.fillText('我为王后，只在此国享福', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(880, 196);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('师父假装答应，我自有计！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFD8E4' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：假亲脱网 ---------------- */
function sceneTrick(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#3A1C34');
  g.addColorStop(0.36, '#7A3A56');
  g.addColorStop(0.72, '#E0B0A0');
  g.addColorStop(1, '#22101C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 城门（左）
  ctx.fillStyle = '#8E2620';
  ctx.fillRect(40, 200, 320, 270);
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(40, 190, 320, 18);
  ctx.fillStyle = '#2A1418';
  ctx.beginPath();
  ctx.moveTo(130, 470); ctx.lineTo(130, 320);
  ctx.quadraticCurveTo(200, 250, 270, 320);
  ctx.lineTo(270, 470); ctx.closePath(); ctx.fill();
  oRR(ctx, 84, 154, 232, 40, 5, '#1A1208', '#E8C45A', 2.4);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 20px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('西梁女国', 200, 175);
  ctx.fillStyle = '#2A1A22';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#C8A050';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 悟空（中，吹毫毛使定身法）
  ctx.save();
  ctx.translate(520, 470); ctx.scale(2.7, 2.7);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 定身法的光圈
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.7 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(255,240,170,${0.55 * (1 - ph)})`;
    ctx.lineWidth = 6 - i * 1.6;
    ctx.beginPath();
    ctx.arc(520, 380, 60 + ph * 260, 0, TAU);
    ctx.stroke();
  }

  // 被定住的迎亲女兵（右，僵立）
  for (const [dx, col] of [[760, '#C85A78'], [880, '#B84A8A'], [999, '#C85A78']]) {
    drawHandmaid(ctx, dx, 470, t, col, 2.1);
  }
  // 唐僧（骑白马在侧）
  ctx.save();
  ctx.translate(360, 470); ctx.scale(2.3, 2.3);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(520, 160);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 30); ctx.lineTo(64, 52); ctx.lineTo(16, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('关文已换，徒弟们使个定身法', 0, -12);
  ctx.fillText('且叫她们站一站！', 0, 12);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFD8E4' : '#FFFFFF');
  }
}

export const art = {
  ...BX,
  name: 'nvguo',
  staticTiles: true,
  drawBackground: drawNvguoBg,
  drawEntities,
  scenes: {
    ...BX.scenes,
    queen: sceneQueen,
    trick: sceneTrick,
  },
};
