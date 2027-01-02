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
import { getLang } from '../../i18n.js';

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
  // 冕板（黑底金边）+ 前后旒珠（更粗、更多）
  ctx.fillStyle = '#1E2A34';
  ctx.fillRect(-24, -74, 48, 9);
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 1.6;
  ctx.strokeRect(-24, -74, 48, 9);
  for (let i = 0; i < 9; i++) {
    const sx2 = -21 + i * 5.2;
    const sw = Math.sin(t * 2 + i) * 1.6;
    ctx.strokeStyle = 'rgba(200,232,250,0.95)'; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(sx2, -65); ctx.lineTo(sx2 + sw, -52);
    ctx.stroke();
    ctx.fillStyle = '#DCEFFA';
    ctx.beginPath(); ctx.arc(sx2 + sw, -51, 1.7, 0, TAU); ctx.fill();
  }
  // 龙袍团龙纹（胸前金圈）
  ctx.strokeStyle = 'rgba(232,196,90,0.85)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -38, 6.4, 0, TAU); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-4, -38); ctx.quadraticCurveTo(0, -43, 4, -38); ctx.stroke();
  // 袍角水渍（滴水）
  ctx.fillStyle = 'rgba(120,180,220,0.45)';
  ctx.beginPath();
  ctx.ellipse(-6, 2, 9, 5, 0.2, 0, TAU); ctx.fill();
  ctx.beginPath();
  ctx.ellipse(7, 0, 7, 4, -0.2, 0, TAU); ctx.fill();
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

/* 名牌 / 气泡 / 题板 */
function namePlate38(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(18,22,26,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble38(ctx, x, y, lines2, tailX, fs, col) {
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
  ctx.fillStyle = col || 'rgba(226,242,255,0.94)'; ctx.fill();
  ctx.strokeStyle = 'rgba(70,110,140,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = col || 'rgba(226,242,255,0.94)'; ctx.fill();
  ctx.fillStyle = '#12304A';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function caption38(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(10,14,20,0.84)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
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
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#262E3A';
  ctx.fillRect(0, 424, W, 5);

  /* ---- 乌鸡国王冤魂（中左，立在灯前） ---- */
  drawGhostKing(ctx, 336, 412, t, 1.86);
  namePlate38(ctx, 336, 258, '乌鸡国王冤魂 · 浑身水湿', 'THE DROWNED KING’S GHOST', 11);
  bubble38(ctx, 320, 206, getLang() === 'zh'
    ? ['长老，我乃乌鸡国王。三年前天旱，我请来一个全真道人求雨；',
       '那妖道把我推入御花园琉璃井中，占了江山，至今三年！',
       '求长老与我做主，雪此沉冤！']
    : ['Monk — I was the king of Wuji. Three years ago a Taoist came to',
       'make rain, and pushed me into the garden well; he rules in my stead.',
       'I beg you — right this wrong for me!'], 336, 11);
  // 冤气（从井中升起的怨气柱）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.5 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(140,196,240,${0.22 * (1 - ph)})`;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(300 + i * 26, 424 - ph * 40);
    ctx.quadraticCurveTo(288 + i * 26, 380 - ph * 60, 302 + i * 26, 340 - ph * 80);
    ctx.stroke();
  }

  // 唐僧本体（坐起、惊）
  ctx.save();
  ctx.translate(700, 400);
  ctx.scale(1.5, 1.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  /* ---- 唐僧（右，披衣惊醒坐在床上） ---- */
  // 床榻 + 被褥
  ctx.fillStyle = '#3A2A22';
  ctx.fillRect(600, 396, 300, 34);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(600, 396, 300, 34);
  ctx.fillStyle = '#6A5A48';
  ctx.fillRect(600, 384, 300, 14);
  // 被褥（掀开）
  ctx.fillStyle = '#8A6A4A';
  ctx.beginPath();
  ctx.moveTo(752, 392); ctx.quadraticCurveTo(790, 356, 860, 362);
  ctx.quadraticCurveTo(900, 368, 900, 392);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(50,34,22,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  namePlate38(ctx, 700, 264, '唐僧 · 梦中惊醒', 'TANG MONK WAKES IN A DREAM', 11);
  bubble38(ctx, 706, 212, getLang() === 'zh'
    ? ['你是何人？为何浑身是水？']
    : ['Who are you? Why are you drenched?'], 700, 11, 'rgba(255,252,238,0.94)');
  // 惊醒的汗珠 + 「!」
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.1 + i * 0.33) % 1;
    ctx.fillStyle = `rgba(200,232,255,${0.85 * (1 - ph * 0.6)})`;
    ctx.beginPath();
    ctx.ellipse(676 + i * 14, 322 + ph * 20, 3, 5, 0.3, 0, TAU);
    ctx.fill();
  }
  ctx.save();
  ctx.globalAlpha = 0.7 + Math.sin(t * 4) * 0.25;
  ctx.fillStyle = '#FFD86A';
  ctx.font = `800 20px ${FONT}`;
  ctx.fillText('!', 742, 318);
  ctx.restore();

  /* ---- 佛前灯：佛龛 + 供桌 + 香炉 + 长明灯 ---- */
  const cx = 520;
  // 佛龛（小阁）
  ctx.fillStyle = '#2A1E18';
  ctx.beginPath();
  ctx.moveTo(cx - 56, 372); ctx.lineTo(cx - 56, 300);
  ctx.quadraticCurveTo(cx, 276, cx + 56, 300);
  ctx.lineTo(cx + 56, 372); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#C8A050'; ctx.lineWidth = 2.4; ctx.stroke();
  // 龛中佛像（简影 + 背光）
  const hg = ctx.createRadialGradient(cx, 330, 4, cx, 330, 52);
  hg.addColorStop(0, `rgba(255,226,150,${0.5 + Math.sin(t * 2) * 0.1})`);
  hg.addColorStop(1, 'rgba(255,200,110,0)');
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.arc(cx, 330, 52, 0, TAU); ctx.fill();
  ctx.fillStyle = '#F4DC9A';
  ctx.beginPath(); ctx.arc(cx, 324, 11, 0, TAU); ctx.fill();       // 头
  ctx.beginPath();
  ctx.moveTo(cx - 14, 356); ctx.quadraticCurveTo(cx, 332, cx + 14, 356);
  ctx.closePath(); ctx.fill();                                     // 身
  ctx.strokeStyle = 'rgba(120,90,30,0.8)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(cx, 324, 11, 0, TAU); ctx.stroke();
  // 供桌
  ctx.fillStyle = '#4A3222';
  ctx.fillRect(cx - 70, 372, 140, 14);
  ctx.fillStyle = '#3A2620';
  ctx.fillRect(cx - 56, 386, 12, 34);
  ctx.fillRect(cx + 44, 386, 12, 34);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
  ctx.strokeRect(cx - 70, 372, 140, 14);
  // 香炉（三炷香 + 烟）
  ctx.fillStyle = '#8A6A3A';
  ctx.beginPath();
  ctx.moveTo(cx - 14, 372); ctx.lineTo(cx + 14, 372);
  ctx.quadraticCurveTo(cx + 10, 356, cx, 354); ctx.quadraticCurveTo(cx - 10, 356, cx - 14, 372);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 1.4;
  for (const dx of [-6, 0, 6]) {
    ctx.beginPath(); ctx.moveTo(cx + dx, 354); ctx.lineTo(cx + dx * 1.4, 338); ctx.stroke();
  }
  // 长明灯（暖光 + 焰）
  ctx.strokeStyle = '#3A3026'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx - 48, 372); ctx.lineTo(cx - 48, 350); ctx.stroke();
  ctx.fillStyle = '#E8D8B0';
  ctx.fillRect(cx - 55, 344, 14, 8);
  const fg = ctx.createRadialGradient(cx - 48, 336, 4, cx - 48, 336, 96);
  fg.addColorStop(0, `rgba(255,214,130,${0.6 + Math.sin(t * 6 + cx) * 0.16})`);
  fg.addColorStop(1, 'rgba(255,170,70,0)');
  ctx.fillStyle = fg;
  ctx.beginPath(); ctx.arc(cx - 48, 336, 96, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFC24A';
  const hh = 22 + Math.sin(t * 7 + cx) * 6;
  ctx.beginPath();
  ctx.moveTo(cx - 54, 344); ctx.quadraticCurveTo(cx - 48, 344 - hh, cx - 42, 344);
  ctx.closePath(); ctx.fill();

  caption38(ctx, 498, '宝林寺夜半 · 鬼王托梦诉沉冤', 'Bao Lin Temple at midnight — the ghost king pleads his case');

  // 冷雾 + 水珠
  for (let i = 0; i < 22; i++) {
    const px = ((i * 137 + t * 40) % (W + 60)) - 30;
    const py = 180 + ((i * 71 + t * 60) % 260);
    ctx.fillStyle = `rgba(190,226,255,${0.2 + (i % 3) * 0.06})`;
    ctx.beginPath(); ctx.ellipse(px, py, 2.4, 5, 0.3, 0, TAU); ctx.fill();
  }
}

/* ---------------- 结局幕：梦醒 · 宝林寺晨 ---------------- */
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
  const sg = ctx.createRadialGradient(880, 360, 10, 880, 360, 240);
  sg.addColorStop(0, `rgba(255,224,150,${0.8 + Math.sin(t * 1.6) * 0.06})`);
  sg.addColorStop(1, 'rgba(255,200,120,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.arc(880, 360, 240, 0, TAU); ctx.fill();
  // 寺墙 + 屋檐（左）
  ctx.fillStyle = '#5A4A3A';
  ctx.fillRect(0, 300, 360, 100);
  ctx.fillStyle = '#3A3A46';
  ctx.beginPath();
  ctx.moveTo(-40, 300); ctx.lineTo(14, 250); ctx.lineTo(346, 250); ctx.lineTo(400, 300);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 寺门
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(96, 316, 116, 90);
  ctx.strokeStyle = '#C8A050'; ctx.lineWidth = 3; ctx.strokeRect(96, 316, 116, 90);
  // 匾「宝林寺」
  oRR(ctx, 84, 276, 140, 30, 4, '#181410', '#E8C45A', 2);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '宝林寺' : 'BAOLIN TEMPLE', 154, 292);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  // 地面
  ctx.fillStyle = '#2A2A20';
  ctx.fillRect(0, 400, W, H - 400);
  ctx.fillStyle = '#44442E';
  ctx.fillRect(0, 400, W, 5);

  /* ---- 唐僧（中，披衣惊起，额头汗） ---- */
  ctx.save();
  ctx.translate(410, 400);
  ctx.scale(1.56, 1.56);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate38(ctx, 410, 268, '唐僧', 'TANG MONK', 12);
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.9 + i * 0.25) % 1;
    ctx.fillStyle = `rgba(200,238,255,${0.9 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(382 + i * 13, 296 + ph * 26, 3.6, 6.4, 0.3, 0, TAU);
    ctx.fill();
  }
  // 惊颤线 + 「!」
  ctx.save();
  ctx.globalAlpha = 0.7 + Math.sin(t * 8) * 0.3;
  ctx.strokeStyle = '#FFE9A8'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  for (const [dx, dy] of [[-46, -34], [-52, -14], [-44, 6]]) {
    ctx.beginPath();
    ctx.moveTo(410 + dx, 330 + dy); ctx.lineTo(410 + dx - 8, 330 + dy - 4);
    ctx.stroke();
  }
  ctx.fillStyle = '#FFD86A';
  ctx.font = `800 22px ${FONT}`;
  ctx.fillText('!', 462, 322);
  ctx.restore();
  bubble38(ctx, 410, 214, getLang() === 'zh'
    ? ['徒弟们，师父昨夜梦见乌鸡国王',
       '满身是水，说他有沉冤未雪！']
    : ['Disciples — I dreamt of the king of Wuji,',
       'drenched, begging me to right a wrong!'], 410, 11, 'rgba(255,252,238,0.94)');

  /* ---- 悟空（左，笑答） ---- */
  ctx.save();
  ctx.translate(238, 400);
  ctx.scale(1.6, 1.6);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate38(ctx, 238, 268, '孙悟空', 'WUKONG', 12);
  bubble38(ctx, 232, 214, getLang() === 'zh'
    ? ['师父梦里有鬼，这有何难？', '我去御花园那口井里看看！']
    : ['A ghost in a dream? No trouble —', 'I will go and look in that garden well!'], 238, 11, 'rgba(255,252,238,0.94)');

  /* ---- 八戒 / 沙僧（右，听呆了） ---- */
  ctx.save();
  ctx.translate(640, 400);
  ctx.scale(1.42, 1.42);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' }; pb.blink = 0;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate38(ctx, 640, 280, '猪八戒', 'BAJIE', 12);
  ctx.save();
  ctx.translate(800, 400);
  ctx.scale(1.4, 1.4);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' }; ps.blink = 0;
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  namePlate38(ctx, 800, 282, '沙僧', 'SHA MONK', 12);

  /* ---- 晨光香烟（寺内早课） ---- */
  for (let i = 0; i < 3; i++) {
    const px = 520 + i * 44;
    ctx.strokeStyle = `rgba(240,236,224,${0.16 + Math.sin(t + i) * 0.05})`;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(px, 402);
    ctx.bezierCurveTo(px + Math.sin(t * 0.8 + i) * 24, 340, px - Math.sin(t * 0.8 + i) * 24, 280, px + Math.sin(t + i) * 18, 230);
    ctx.stroke();
  }

  // 晨光粒子
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 151) % (W - 80), 190 + ph * 190, 2.4 + (i % 3), i % 2 ? '#FFF2D0' : '#FFFFFF');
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
