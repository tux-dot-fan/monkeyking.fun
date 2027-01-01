// ============================================================
//  levels/l89/art.js —— 87-1 · 凤仙郡（theme: fengxian，基于 l33 pingding 派生）
//  第87回：凤仙郡三年大旱，郡侯推倒斋天供桌，玉帝立米山、面山、金锁；
//          凤仙郡改过敬天，悟空请来龙王降雨
//  终点「米山面山金锁」（goalKind: rain）
//  两幕：米山面山 / 甘霖普降
// ============================================================
import { art as PD } from '../l33/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 米山 / 面山 / 金锁（天宫刑罚意象） ---------------- */
export function drawRiceMountain(ctx, x, y, t, s = 1.6, kind = 'rice') {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 山堆
  ctx.beginPath();
  ctx.moveTo(-90, 0); ctx.quadraticCurveTo(-40, -120, 0, -132);
  ctx.quadraticCurveTo(40, -120, 90, 0);
  ctx.closePath();
  ctx.fillStyle = kind === 'rice' ? '#F2EAD6' : '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 颗粒（米/面粒）
  ctx.fillStyle = kind === 'rice' ? '#D8C8A0' : '#E4E8F0';
  for (let i = 0; i < 26; i++) {
    const px = -70 + (i * 37) % 140;
    const py = -20 - ((i * 53) % 90);
    ctx.beginPath();
    ctx.ellipse(px, py, 3.4, 2, i * 0.5, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

export function drawGoldenLock(ctx, x, y, t, s = 1.6) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.6) * 3); ctx.scale(s, s);
  // 锁光
  const gg = ctx.createRadialGradient(0, 0, 6, 0, 0, 90);
  gg.addColorStop(0, `rgba(255,240,160,${0.4 + Math.sin(t * 2.4) * 0.12})`);
  gg.addColorStop(1, 'rgba(255,220,110,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(0, 0, 90, 0, TAU); ctx.fill();
  // 锁环
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 12;
  ctx.beginPath(); ctx.arc(0, -34, 26, Math.PI, 0); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, -34, 32, Math.PI, 0); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -34, 20, Math.PI, 0); ctx.stroke();
  // 锁身
  const bg = ctx.createLinearGradient(-40, -14, 40, 34);
  bg.addColorStop(0, '#FFE89A'); bg.addColorStop(0.5, '#E0B44A'); bg.addColorStop(1, '#8A6218');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-38, -10); ctx.lineTo(38, -10);
  ctx.quadraticCurveTo(44, -10, 44, 0);
  ctx.lineTo(44, 24); ctx.quadraticCurveTo(44, 34, 34, 34);
  ctx.lineTo(-34, 34); ctx.quadraticCurveTo(-44, 34, -44, 24);
  ctx.lineTo(-44, 0); ctx.quadraticCurveTo(-44, -10, -38, -10);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 锁孔
  ctx.fillStyle = '#3A2808';
  ctx.beginPath(); ctx.arc(0, 8, 7, 0, TAU); ctx.fill();
  ctx.fillRect(-3, 12, 6, 12);
  ctx.restore();
}

/* ---------------- 背景：凤仙郡（旱地枯树 + 烈日） ---------------- */
function drawFengxianBg(ctx, t, camX) {
  PD.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(120,70,26,0.56)');
  g.addColorStop(0.5, 'rgba(190,130,60,0.44)');
  g.addColorStop(1, 'rgba(70,40,18,0.66)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 烈日（固定右上，微微脉动）
  const sx = 860, sy = 96;
  const sg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 150);
  sg.addColorStop(0, `rgba(255,246,190,${0.75 + Math.sin(t * 1.4) * 0.12})`);
  sg.addColorStop(0.35, 'rgba(255,214,120,0.35)');
  sg.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.arc(sx, sy, 150, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,236,160,0.9)';
  ctx.beginPath(); ctx.arc(sx, sy, 34, 0, TAU); ctx.fill();
  // 龟裂大地 + 枯树（视差 0.6）
  const ox = ((-camX * 0.6) % 520 + 520) % 520 - 80;
  for (let i = 0; i < 4; i++) {
    const tx = ox + i * 520;
    ctx.strokeStyle = 'rgba(86,60,34,0.86)'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(tx, 470); ctx.lineTo(tx + 4, 330); ctx.stroke();
    for (let k = 0; k < 3; k++) {
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(tx + 4, 360 + k * 20);
      ctx.lineTo(tx - 40 - k * 10, 300 - k * 12);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(tx + 4, 356 + k * 20);
      ctx.lineTo(tx + 44 + k * 8, 296 - k * 12);
      ctx.stroke();
    }
  }
}

/* ---------------- 终点：米山面山金锁（goalKind: rain） ---------------- */
function drawRainGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  // 云端天光
  const gl = ctx.createRadialGradient(cx, by - 330, 40, cx, by - 330, 440);
  gl.addColorStop(0, `rgba(255,244,190,${0.26 + Math.sin(t * 1.7) * 0.07})`);
  gl.addColorStop(1, 'rgba(255,226,130,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 440, by - 700, 880, 720);

  // 云台
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = 'rgba(246,250,255,0.9)';
    ctx.beginPath();
    ctx.ellipse(cx - 240 + i * 120, by - 250, 60, 26, 0, 0, TAU);
    ctx.fill();
  }
  // 米山（左）/ 面山（右）
  drawRiceMountain(ctx, cx - 180, by - 268, t, 1.25, 'rice');
  drawRiceMountain(ctx, cx + 180, by - 268, t + 0.5, 1.25, 'flour');
  // 金锁（中上）
  drawGoldenLock(ctx, cx, by - 430, t, 1.5);
  // 名牌
  oRR(ctx, cx - 130, by - 560, 260, 44, 6, 'rgba(24,16,8,0.72)', '#E8C45A', 2.4);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 21px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('米山 · 面山 · 金锁', cx, by - 537);
  // 鸡啄米 / 狗舔面（小，在两侧）
  ctx.fillStyle = '#E8DCC0';
  ctx.beginPath(); ctx.ellipse(cx - 280, by - 230, 14, 10, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#C8A46A';
  ctx.beginPath(); ctx.ellipse(cx + 284, by - 226, 16, 9, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 260 + (i * 61) % 520, by - 30 - ph * 500, 2.8 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'rain') {
    PD.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  PD.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawRainGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：米山面山 ---------------- */
function sceneRice(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#8A4E14');
  g.addColorStop(0.36, '#C88238');
  g.addColorStop(0.72, '#E8C070');
  g.addColorStop(1, '#3A2410');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 烈日
  ctx.fillStyle = `rgba(255,240,160,${0.8 + Math.sin(t * 1.4) * 0.12})`;
  ctx.beginPath(); ctx.arc(860, 110, 62, 0, TAU); ctx.fill();
  // 龟裂地
  ctx.fillStyle = '#8A5E28';
  ctx.fillRect(0, 380, W, 92);
  ctx.strokeStyle = 'rgba(70,44,16,0.7)'; ctx.lineWidth = 3;
  for (let i = 0; i < 12; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 90, 384); ctx.lineTo(i * 90 + 40, 470);
    ctx.stroke();
  }
  ctx.fillStyle = '#2E1E0E';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#5A3C18';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 云台上的米山面山
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = 'rgba(246,250,255,0.9)';
    ctx.beginPath(); ctx.ellipse(340 + i * 60, 250, 50, 22, 0, 0, TAU); ctx.fill();
  }
  drawRiceMountain(ctx, 380, 256, t, 0.9, 'rice');
  drawRiceMountain(ctx, 560, 256, t + 0.4, 0.9, 'flour');
  drawGoldenLock(ctx, 470, 150, t, 0.95);

  // 悟空（左，指天）
  ctx.save();
  ctx.translate(180, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 郡侯（右，跪拜）
  ctx.save();
  ctx.translate(820, 500); ctx.scale(2.0, 2.0);
  ctx.fillStyle = '#5A4A6A';
  ctx.beginPath();
  ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-18, -32, -9, -44);
  ctx.lineTo(9, -44); ctx.quadraticCurveTo(18, -32, 15, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  sph(ctx, 0, -52, 8.4, 8.8, '#E8D2B4', '#D8BE9E', '#B89C7C', INK, 1.4);
  // 官帽
  ctx.fillStyle = '#2A2430';
  ctx.fillRect(-11, -64, 22, 8);
  ctx.restore();
  // 灰烬/香炉（郡侯曾经推倒供桌）
  ctx.fillStyle = '#5A5048';
  ctx.beginPath(); ctx.ellipse(700, 452, 34, 12, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();

  // 悟空话泡
  ctx.save();
  ctx.translate(200, 150);
  oRR(ctx, -150, -36, 300, 72, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 32); ctx.lineTo(74, 54); ctx.lineTo(26, 32);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('你要等鸡啄尽米山、狗舔尽面山', 0, -13);
  ctx.fillText('灯焰烧断金锁，才得下雨！', 0, 13);
  ctx.restore();
  // 郡侯话泡
  ctx.save();
  ctx.translate(840, 176);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,250,236,0.95)', '#8A5E1E', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,236,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3010';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('是本侯的罪过……', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：甘霖普降 ---------------- */
function sceneRain(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#28384E');
  g.addColorStop(0.36, '#3E5A74');
  g.addColorStop(0.72, '#7A9E6A');
  g.addColorStop(1, '#16211A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 雨云
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = `rgba(90,110,134,${0.82 - i * 0.06})`;
    ctx.beginPath();
    ctx.ellipse(120 + i * 190, 70 + (i % 2) * 26, 120, 44, 0, 0, TAU);
    ctx.fill();
  }
  // **雨丝**
  for (let i = 0; i < 60; i++) {
    const ph = (t * 1.1 + i * 0.017) % 1;
    const rx = (i * 53) % W;
    const ry = ph * 420;
    ctx.strokeStyle = `rgba(200,232,255,${0.5 * (1 - ph * 0.4)})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 8, ry + 22);
    ctx.stroke();
  }
  // 地面绿意
  ctx.fillStyle = '#3E6A3A';
  ctx.fillRect(0, 400, W, 74);
  ctx.fillStyle = '#2A4A2E';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#4E7A3E';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 郡侯（左，仰头接雨）
  ctx.save();
  ctx.translate(240, 470); ctx.scale(2.2, 2.2);
  ctx.fillStyle = '#5A4A6A';
  ctx.beginPath();
  ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-18, -32, -9, -44);
  ctx.lineTo(9, -44); ctx.quadraticCurveTo(18, -32, 15, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  sph(ctx, 0, -52, 8.4, 8.8, '#E8D2B4', '#D8BE9E', '#B89C7C', INK, 1.4);
  ctx.fillStyle = '#2A2430';
  ctx.fillRect(-11, -64, 22, 8);
  ctx.restore();
  // 悟空（中，抖抖棒）
  ctx.save();
  ctx.translate(470, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 唐僧（右，合十仰望）
  ctx.save();
  ctx.translate(700, 470); ctx.scale(2.3, 2.3);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 郡侯话泡
  ctx.save();
  ctx.translate(240, 150);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,252,238,0.95)', '#8A5E1E', 2.4);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3010';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('下雨了！下雨了！', 0, -12);
  ctx.fillText('三年大旱，今日得解！', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(470, 176);
  oRR(ctx, -130, -30, 260, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('龙王，快降甘霖！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#D8F0FF' : '#FFFFFF');
  }
}

export const art = {
  ...PD,
  name: 'fengxian',
  staticTiles: true,
  drawBackground: drawFengxianBg,
  drawEntities,
  scenes: {
    ...PD.scenes,
    rice: sceneRice,
    rain: sceneRain,
  },
};
