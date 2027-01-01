// ============================================================
//  levels/l38/art.js —— 36-1 · 乌鸡国（theme: wuji，基于 town 派生）
//  第37回：乌鸡国王冤魂夜托梦给唐僧，诉说被推入井中三年
//  终点「御花园琉璃井」（goalKind: well）
//  两幕：鬼王托梦 / 梦醒
// ============================================================
import { art as TOWN } from '../l4/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 背景：雨夜城郊 ---------------- */
function drawWujiBg(ctx, t, camX) {
  TOWN.drawBackground(ctx, t, camX);
  // 夜色压暗 + 冷雨
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(18,26,46,0.86)');
  g.addColorStop(0.5, 'rgba(26,36,58,0.72)');
  g.addColorStop(1, 'rgba(10,14,22,0.86)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 宫墙剪影（视差 0.45）
  const ox = ((-camX * 0.45) % 1100 + 1100) % 1100 - 200;
  ctx.save();
  ctx.translate(ox, 0);
  ctx.fillStyle = 'rgba(26,32,44,0.92)';
  ctx.fillRect(0, 320, 640, 160);
  ctx.fillStyle = 'rgba(38,44,58,0.92)';
  ctx.fillRect(-20, 300, 680, 26);
  // 宫墙上的窗（两点幽光）
  ctx.fillStyle = `rgba(255,214,130,${0.5 + Math.sin(t * 2) * 0.14})`;
  for (const wx of [140, 420]) {
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(wx, 360, 42, 54, 6) : ctx.rect(wx, 360, 42, 54);
    ctx.fill();
  }
  // 城楼角
  ctx.fillStyle = 'rgba(30,36,50,0.95)';
  ctx.beginPath();
  ctx.moveTo(560, 300); ctx.lineTo(600, 240); ctx.lineTo(700, 240); ctx.lineTo(740, 300);
  ctx.closePath(); ctx.fill();
  ctx.restore();

  // 雨（斜线）
  for (let i = 0; i < 70; i++) {
    const rx = ((i * 79 - camX * 0.9 + t * 420) % (W + 80)) - 40;
    const ry = ((i * 137 + t * 900) % (H + 60)) - 30;
    ctx.strokeStyle = `rgba(190,214,246,${0.16 + (i % 3) * 0.05})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 9, ry + 26);
    ctx.stroke();
  }
  // 地面积水反光
  for (let i = 0; i < 10; i++) {
    const px = ((i * 173 - camX * 0.8) % (W + 120) + W + 120) % (W + 120) - 60;
    const ph = (t * 1.1 + i * 0.3) % 1;
    ctx.strokeStyle = `rgba(180,214,255,${0.18 * (1 - ph)})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(px, 470, 20 + ph * 40, 4 + ph * 9, 0, 0, TAU);
    ctx.stroke();
  }
}

/* ---------------- 终点：御花园琉璃井（goalKind: well） ---------------- */
function drawWellGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 320 || x + w < -320) return;
  const cx = x + w / 2, by = y + h;

  // 井口宝光（井里有宝贝发光 —— 原著井底有龙王与宝贝）
  const gl = ctx.createRadialGradient(cx, by - 40, 8, cx, by - 40, 210);
  gl.addColorStop(0, `rgba(190,240,255,${0.5 + Math.sin(t * 2.2) * 0.12})`);
  gl.addColorStop(0.5, 'rgba(140,210,250,0.16)');
  gl.addColorStop(1, 'rgba(120,190,240,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 230, by - 250, 460, 300);
  // 光柱上升
  const pg = ctx.createLinearGradient(0, by - 30, 0, by - 330);
  pg.addColorStop(0, `rgba(200,240,255,${0.34 + Math.sin(t * 2.6) * 0.1})`);
  pg.addColorStop(1, 'rgba(190,230,255,0)');
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.moveTo(cx - 46, by - 30); ctx.lineTo(cx + 46, by - 30);
  ctx.lineTo(cx + 90, by - 330); ctx.lineTo(cx - 90, by - 330);
  ctx.closePath(); ctx.fill();

  // 井台（八角石栏）
  ctx.fillStyle = '#3C444E';
  ctx.beginPath();
  ctx.ellipse(cx, by - 8, 118, 34, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  ctx.fillStyle = '#252C34';
  ctx.beginPath();
  ctx.ellipse(cx, by - 14, 84, 24, 0, 0, TAU); ctx.fill();
  // 井内幽蓝水光
  const wg = ctx.createRadialGradient(cx, by - 14, 4, cx, by - 14, 84);
  wg.addColorStop(0, `rgba(150,230,255,${0.7 + Math.sin(t * 3) * 0.14})`);
  wg.addColorStop(1, 'rgba(60,140,190,0.5)');
  ctx.fillStyle = wg;
  ctx.beginPath(); ctx.ellipse(cx, by - 14, 80, 22, 0, 0, TAU); ctx.fill();
  // 井栏柱四根
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#4A545E';
    ctx.fillRect(cx + sd * 108 - 9, by - 76, 18, 68);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.strokeRect(cx + sd * 108 - 9, by - 76, 18, 68);
    ctx.fillStyle = '#C8D2DC';
    ctx.beginPath(); ctx.arc(cx + sd * 108, by - 80, 11, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.stroke();
  }
  // 横栏 + 绳与辘轳
  ctx.strokeStyle = '#5A646E'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 108, by - 70); ctx.quadraticCurveTo(cx, by - 84, cx + 108, by - 70);
  ctx.stroke();
  // 井绳（垂下）
  ctx.strokeStyle = '#C8B488'; ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx + 60, by - 72);
  ctx.quadraticCurveTo(cx + 52 + Math.sin(t * 1.4) * 6, by - 40, cx + 58, by - 16);
  ctx.stroke();

  // 井边一株老梧桐（传说凤凰栖处，此乌鸡国御花园）
  ctx.strokeStyle = '#2A2218'; ctx.lineWidth = 18; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 190, by + 10); ctx.quadraticCurveTo(cx - 176, by - 150, cx - 140, by - 230);
  ctx.stroke();
  ctx.strokeStyle = '#22331E'; ctx.lineWidth = 12;
  for (const [dx, dy] of [[-190, -250], [-120, -270], [-60, -240]]) {
    ctx.beginPath();
    ctx.moveTo(cx - 140, by - 230);
    ctx.quadraticCurveTo(cx - 160, by + dy * 0.6, cx + dx, by + dy);
    ctx.stroke();
  }
  // 落叶
  for (let i = 0; i < 8; i++) {
    const ph = (t * 0.5 + i * 0.14) % 1;
    ctx.save();
    ctx.translate(cx - 120 + Math.sin(t * 1.6 + i) * 26, by - 240 + ph * 250);
    ctx.rotate(t * 2 + i);
    ctx.fillStyle = 'rgba(180,150,70,0.7)';
    ctx.beginPath(); ctx.ellipse(0, 0, 6, 3, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.4 + i * 0.056) % 1;
    sparkle(ctx, cx - 110 + (i * 43) % 220, by - 30 - ph * 300, 2.6 + (i % 3), i % 2 ? '#DFF6FF' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'well') {
    TOWN.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  TOWN.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 320 || e.x > cam + W + 320) continue;
    drawWellGoal(ctx, e, t, cam);
  }
}

/* ---------------- 乌鸡国王冤魂（浑身水湿） ---------------- */
function drawGhostKing(ctx, x, y, t, s = 2.7) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.4) * 8);   // 魂魄浮动
  ctx.scale(s, s);
  // 半透明鬼气光
  const gl = ctx.createRadialGradient(0, -30, 8, 0, -30, 76);
  gl.addColorStop(0, `rgba(150,220,255,${0.3 + Math.sin(t * 2.4) * 0.1})`);
  gl.addColorStop(1, 'rgba(140,210,255,0)');
  ctx.fillStyle = gl;
  ctx.beginPath(); ctx.arc(0, -30, 76, 0, TAU); ctx.fill();
  // 袍（王袍 ghost 化：半透明青灰 + 水渍）
  ctx.globalAlpha = 0.86;
  const rg = ctx.createLinearGradient(0, -46, 0, 4);
  rg.addColorStop(0, '#C8DCE8'); rg.addColorStop(0.6, '#8AA8C0'); rg.addColorStop(1, 'rgba(110,140,170,0.2)');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-12, 4); ctx.quadraticCurveTo(-16, -32, -7, -44);
  ctx.lineTo(7, -44); ctx.quadraticCurveTo(16, -32, 12, 4);
  ctx.quadraticCurveTo(0, 12, -12, 4);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(40,70,100,0.6)'; ctx.lineWidth = 1.4; ctx.stroke();
  // 腰带
  ctx.strokeStyle = 'rgba(180,140,60,0.8)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-12, -22); ctx.lineTo(12, -22); ctx.stroke();
  // 头（白面 + 冕旒 + 愁眉）
  sph(ctx, 0, -54, 9, 9.4, '#DCF0FA', '#B8DCEA', '#8CC0D8', 'rgba(40,70,100,0.7)', 1.3);
  // 冕板 + 旒珠
  ctx.fillStyle = '#8FA6B8';
  ctx.fillRect(-20, -70, 40, 7);
  ctx.strokeStyle = 'rgba(160,200,220,0.9)'; ctx.lineWidth = 1.4;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(-17 + i * 5.6, -63);
    ctx.lineTo(-17 + i * 5.6, -54 + Math.sin(t * 2 + i) * 1.4);
    ctx.stroke();
  }
  // 眼（含泪）
  ctx.fillStyle = '#2E4A5A';
  ctx.beginPath(); ctx.arc(-3.6, -55, 1.5, 0, TAU); ctx.arc(3.6, -55, 1.5, 0, TAU); ctx.fill();
  // 水珠从脸/身滴落
  for (let i = 0; i < 6; i++) {
    const ph = (t * 0.7 + i * 0.17) % 1;
    ctx.fillStyle = `rgba(180,230,255,${0.7 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(-10 + i * 5, -46 + ph * 52, 2.2, 4, 0, 0, TAU);
    ctx.fill();
  }
  // 双手前伸（诉冤）
  ctx.strokeStyle = '#CFE8F4'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-10, -30); ctx.quadraticCurveTo(-22, -22, -26, -10);
  ctx.moveTo(10, -30); ctx.quadraticCurveTo(22, -22, 26, -10);
  ctx.stroke();
  ctx.restore();
}

/* ---------------- 序幕：鬼王托梦 ---------------- */
function sceneDream(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0C1424');
  g.addColorStop(0.36, '#1E2E48');
  g.addColorStop(0.68, '#3A4A62');
  g.addColorStop(1, '#080C12');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 梦境雾环
  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = `rgba(150,200,240,${0.14 + Math.sin(t * 0.9 + i) * 0.05})`;
    ctx.lineWidth = 24;
    ctx.beginPath();
    ctx.ellipse(W / 2, 240, 300 + i * 130, 90 + i * 62, 0, 0, TAU);
    ctx.stroke();
  }
  // 地面
  ctx.fillStyle = '#10161E';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#262E3A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 乌鸡国王冤魂（中，立在烛光前）
  drawGhostKing(ctx, 520, 470, t, 3.0);

  // 唐僧（右，披衣惊醒坐起）
  ctx.save();
  ctx.translate(770, 470);
  ctx.scale(2.4, 2.4);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 冤魂的话泡
  ctx.save();
  ctx.translate(360, 150);
  oRR(ctx, -170, -46, 340, 84, 15, 'rgba(226,242,255,0.92)', '#3A6484', 2.2);
  ctx.beginPath();
  ctx.moveTo(110, 36); ctx.lineTo(140, 62); ctx.lineTo(80, 36);
  ctx.closePath(); ctx.fillStyle = 'rgba(226,242,255,0.92)'; ctx.fill();
  ctx.fillStyle = '#12344C';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('长老，我乃乌鸡国王。三年前', 0, -22);
  ctx.fillText('被妖道推入御花园琉璃井中！', 0, 2);
  ctx.fillText('求长老与我做主，雪此沉冤', 0, 26);
  ctx.restore();

  // 烛台（梦中的一点暖光，对照冷）
  for (const cx of [200, 870]) {
    ctx.strokeStyle = '#3A3026'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, 470); ctx.lineTo(cx, 410); ctx.stroke();
    ctx.fillStyle = '#E8D8B0';
    ctx.fillRect(cx - 7, 388, 14, 24);
    const fg = ctx.createRadialGradient(cx, 380, 4, cx, 380, 110);
    fg.addColorStop(0, `rgba(255,214,130,${0.6 + Math.sin(t * 6 + cx) * 0.16})`);
    fg.addColorStop(1, 'rgba(255,170,70,0)');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.arc(cx, 380, 110, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFC24A';
    const hh = 26 + Math.sin(t * 7 + cx) * 7;
    ctx.beginPath();
    ctx.moveTo(cx - 6, 388); ctx.quadraticCurveTo(cx, 388 - hh, cx + 6, 388);
    ctx.closePath(); ctx.fill();
  }

  ctx.restore();

  // 冷雾 + 水珠
  for (let i = 0; i < 22; i++) {
    const px = ((i * 137 + t * 40) % (W + 60)) - 30;
    const py = 120 + ((i * 71 + t * 60) % 320);
    ctx.fillStyle = `rgba(190,226,255,${0.2 + (i % 3) * 0.06})`;
    ctx.beginPath(); ctx.ellipse(px, py, 2.4, 5, 0.3, 0, TAU); ctx.fill();
  }
}

/* ---------------- 结局幕：梦醒 · 祥云寺 ---------------- */
function sceneDawn(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A2440');
  g.addColorStop(0.3, '#3E4E72');
  g.addColorStop(0.58, '#C08A6A');
  g.addColorStop(0.78, '#E8C48A');
  g.addColorStop(1, '#141C16');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 晨阳
  const sg = ctx.createRadialGradient(880, 420, 10, 880, 420, 240);
  sg.addColorStop(0, `rgba(255,224,150,${0.8 + Math.sin(t * 1.6) * 0.06})`);
  sg.addColorStop(1, 'rgba(255,200,120,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.arc(880, 420, 240, 0, TAU); ctx.fill();
  // 寺墙 + 屋檐
  ctx.fillStyle = '#5A4A3A';
  ctx.fillRect(0, 340, 560, 130);
  ctx.fillStyle = '#3A3A46';
  ctx.beginPath();
  ctx.moveTo(-40, 340); ctx.lineTo(20, 286); ctx.lineTo(540, 286); ctx.lineTo(600, 340);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 寺门
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(220, 360, 130, 110);
  ctx.strokeStyle = '#C8A050'; ctx.lineWidth = 3; ctx.strokeRect(220, 360, 130, 110);
  // 扁「敕建宝林寺」
  oRR(ctx, 216, 320, 138, 30, 4, '#181410', '#E8C45A', 2);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('宝林寺', 285, 336);
  // 地面
  ctx.fillStyle = '#2A2A20';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#44442E';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 唐僧（中，披衣惊起，额头汗）
  ctx.save();
  ctx.translate(430, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 汗珠
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.9 + i * 0.3) % 1;
    ctx.fillStyle = `rgba(200,232,255,${0.8 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(462 + i * 10, 296 + ph * 26, 3, 5, 0.3, 0, TAU);
    ctx.fill();
  }

  // 悟空（左，蹲坐）与八戒（右，伸懒腰）
  ctx.save();
  ctx.translate(230, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  ctx.save();
  ctx.translate(640, 470); ctx.scale(2.4, 2.4);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();

  // 唐僧的话泡
  ctx.save();
  ctx.translate(410, 180);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 30); ctx.lineTo(64, 52); ctx.lineTo(18, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('徒弟们，师父昨夜梦见乌鸡国王', 0, -12);
  ctx.fillText('满身是水，说他有沉冤未雪！', 0, 12);
  ctx.restore();

  // 晨光中的香烟（寺内早课）
  for (let i = 0; i < 3; i++) {
    const px = 700 + i * 40;
    ctx.strokeStyle = `rgba(240,236,224,${0.16 + Math.sin(t + i) * 0.05})`;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(px, 470);
    ctx.bezierCurveTo(px + Math.sin(t * 0.8 + i) * 26, 400, px - Math.sin(t * 0.8 + i) * 26, 330, px + Math.sin(t + i) * 18, 270);
    ctx.stroke();
  }

  ctx.restore();

  // 晨光粒子
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 151) % (W - 80), 30 + ph * 340, 2.4 + (i % 3), i % 2 ? '#FFF2D0' : '#FFFFFF');
  }
}

export const art = {
  ...TOWN,
  name: 'wuji',
  staticTiles: true,
  drawBackground: drawWujiBg,
  drawEntities,
  scenes: {
    ...TOWN.scenes,
    dream: sceneDream,
    dawn: sceneDawn,
  },
};
