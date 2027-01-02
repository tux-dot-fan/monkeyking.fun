// ============================================================
//  levels/l45/art.js —— 43-1 · 衡阳峪黑水河（theme: heishui，基于 l21 liusha 派生）
//  第43回：师徒行到黑水河，河上无船，忽见一叶渔舟
//  终点「黑水河渡口」（goalKind: boat）
//  两幕：黑水河拦路 / 河心翻船
// ============================================================
import { art as LS } from '../l21/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 背景：黑水河（墨黑河水 + 荒岸） ---------------- */
function drawHeishuiBg(ctx, t, camX) {
  LS.drawBackground(ctx, t, camX);
  // 墨黑压色
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(12,18,26,0.82)');
  g.addColorStop(0.45, 'rgba(18,28,36,0.7)');
  g.addColorStop(1, 'rgba(6,10,14,0.86)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 黑水波（墨绿墨黑相间，宽浪）
  for (let i = 0; i < 5; i++) {
    const yy = 392 + i * 22;
    ctx.strokeStyle = i % 2 ? 'rgba(20,40,44,0.9)' : 'rgba(12,26,30,0.9)';
    ctx.lineWidth = 18;
    ctx.beginPath();
    for (let x = -40; x <= W + 40; x += 32) {
      const w2 = Math.sin((x + camX * 0.6) * 0.02 + t * 1.4 + i) * 7;
      if (x === -40) ctx.moveTo(x, yy + w2);
      else ctx.lineTo(x, yy + w2);
    }
    ctx.stroke();
  }
  // 水面反光条
  for (let i = 0; i < 14; i++) {
    const px = ((i * 149 - camX * 0.7 + Math.sin(t * 1.2 + i) * 40) % (W + 80) + W + 80) % (W + 80) - 40;
    const py = 420 + (i % 5) * 20;
    ctx.strokeStyle = `rgba(120,180,190,${0.1 + (i % 3) * 0.05})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(px, py); ctx.lineTo(px + 46, py);
    ctx.stroke();
  }
  // 岸上枯苇
  for (let i = 0; i < 26; i++) {
    const px = ((i * 97 - camX * 0.85) % (W + 100) + W + 100) % (W + 100) - 50;
    const sway = Math.sin(t * 1.5 + i) * 8;
    ctx.strokeStyle = i % 2 ? 'rgba(96,88,60,0.8)' : 'rgba(74,70,48,0.8)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(px, 470);
    ctx.quadraticCurveTo(px + sway * 0.5, 430, px + sway, 398);
    ctx.stroke();
  }
  // 冷雾
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = `rgba(140,170,180,${0.08 + Math.sin(t * 0.9 + i) * 0.03})`;
    ctx.fillRect(0, 340 + i * 40, W, 26);
  }
  // 萤点
  for (let i = 0; i < 14; i++) {
    const px = ((i * 173 - camX * 0.8 + Math.sin(t * 1.1 + i) * 30) % (W + 60) + W + 60) % (W + 60) - 30;
    const py = 260 + (i * 47) % 180 + Math.sin(t * 2 + i) * 8;
    ctx.fillStyle = `rgba(150,220,200,${0.25 + (i % 3) * 0.12})`;
    ctx.beginPath(); ctx.arc(px, py, 2 + (i % 2), 0, TAU); ctx.fill();
  }
}

/* ---------------- 小舟（渔舟 / 妖船） ---------------- */
export function drawBoat(ctx, x, y, t, s = 1.0, dark = false) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.6) * 4);
  ctx.rotate(Math.sin(t * 1.3) * 0.04);
  ctx.scale(s, s);
  // 船身
  const bg = ctx.createLinearGradient(0, -20, 0, 20);
  if (dark) { bg.addColorStop(0, '#3A2A20'); bg.addColorStop(1, '#1A120C'); }
  else { bg.addColorStop(0, '#A87A44'); bg.addColorStop(1, '#5E3E20'); }
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-76, -12);
  ctx.quadraticCurveTo(0, 8, 76, -12);
  ctx.quadraticCurveTo(58, 22, 0, 22);
  ctx.quadraticCurveTo(-58, 22, -76, -12);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 船舷
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-74, -10); ctx.quadraticCurveTo(0, 8, 74, -10); ctx.stroke();
  // 船篷（乌篷）
  ctx.fillStyle = dark ? '#221810' : '#4A4438';
  ctx.beginPath();
  ctx.moveTo(-24, -12);
  ctx.quadraticCurveTo(0, -52, 24, -12);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 船夫 / 艄公（若 dark 则是鼍龙变的）
  ctx.fillStyle = dark ? '#2A4A46' : '#C8A86A';
  ctx.beginPath(); ctx.arc(46, -34, 9, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 蓑衣
  ctx.fillStyle = dark ? '#1E3A38' : '#8A7040';
  ctx.beginPath();
  ctx.moveTo(36, -14); ctx.quadraticCurveTo(40, -30, 46, -30);
  ctx.quadraticCurveTo(54, -30, 56, -14);
  ctx.closePath(); ctx.fill();
  // 篙
  ctx.strokeStyle = '#6A5A34'; ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(60, -46); ctx.lineTo(70, 20 + Math.sin(t * 2) * 6);
  ctx.stroke();
  ctx.restore();
}

/* ---------------- 终点：黑水河渡口（goalKind: boat） ---------------- */
function drawBoatGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 380 || x + w < -380) return;
  const cx = x + w / 2, by = y + h;

  // 渡口木桩 + 破旗
  ctx.strokeStyle = '#4A3A26'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx - 190, by + 10); ctx.lineTo(cx - 190, by - 110); ctx.stroke();
  ctx.fillStyle = '#7A2A22';
  ctx.beginPath();
  ctx.moveTo(cx - 188, by - 106);
  ctx.quadraticCurveTo(cx - 140 + Math.sin(t * 1.6) * 10, by - 92, cx - 148, by - 74);
  ctx.quadraticCurveTo(cx - 168, by - 84, cx - 188, by - 78);
  ctx.closePath(); ctx.fill();
  // 木栈桥
  ctx.fillStyle = '#5A4228';
  ctx.fillRect(cx - 260, by - 6, 250, 12);
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.strokeRect(cx - 260, by - 6, 250, 12);
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(cx - 250 + i * 42, by - 6, 6, 12);
  }
  // 黑水河面（近景）
  ctx.fillStyle = 'rgba(10,20,24,0.92)';
  ctx.beginPath();
  ctx.ellipse(cx, by + 26, 300, 34, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = `rgba(120,180,190,${0.3 + Math.sin(t * 2) * 0.1})`;
  ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(cx + Math.sin(t * 1.4 + i) * 10, by + 26, 90 + i * 60, 8 + i * 4, 0, 0, TAU);
    ctx.stroke();
  }
  // 小舟（渔舟靠岸）
  drawBoat(ctx, cx + 40, by + 4, t, 1.5, false);
  // 舟上灯火
  const lg = ctx.createRadialGradient(cx + 90, by - 50, 4, cx + 90, by - 50, 110);
  lg.addColorStop(0, `rgba(255,214,130,${0.5 + Math.sin(t * 3) * 0.14})`);
  lg.addColorStop(1, 'rgba(255,180,80,0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.arc(cx + 90, by - 50, 110, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFD070';
  ctx.beginPath(); ctx.ellipse(cx + 90, by - 50, 8, 11, 0, 0, TAU); ctx.fill();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.4 + i * 0.0625) % 1;
    sparkle(ctx, cx - 180 + (i * 53) % 360, by - 30 - ph * 300, 2.6 + (i % 3), i % 2 ? '#CFE8F0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'boat') {
    LS.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  LS.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 380 || e.x > cam + W + 380) continue;
    drawBoatGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：黑水河拦路 ---------------- */
/* 名牌 / 气泡 / 题板 */
function namePlate45(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(10,18,20,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble45(ctx, x, y, lines2, tailX, fs, col, stroke) {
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
  ctx.fillStyle = col || 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.strokeStyle = stroke || 'rgba(80,96,90,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = col || 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#20302C';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function caption45(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(8,14,16,0.86)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* ---------------- 鼍龙（黑水河怪：鳄首 + 龙角 + 龙须 + 鳞甲颈） ---------------- */
export function drawTuolong45(ctx, x, y, t, s = 1.6) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.5) * 5);
  ctx.scale(s, s);
  // 颈 / 上身（鳞甲，从水中探出）
  const ng = ctx.createLinearGradient(0, -10, 0, 60);
  ng.addColorStop(0, '#3A7A6A'); ng.addColorStop(0.6, '#245450'); ng.addColorStop(1, '#122E2C');
  ctx.fillStyle = ng;
  ctx.beginPath();
  ctx.moveTo(-34, 56); ctx.quadraticCurveTo(-40, 6, -20, -8);
  ctx.lineTo(26, -4); ctx.quadraticCurveTo(44, 14, 36, 56);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 鳞片（半圆 3 排）
  ctx.strokeStyle = 'rgba(150,230,210,0.45)'; ctx.lineWidth = 2;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      ctx.beginPath();
      ctx.arc(-16 + c * 20 + (r % 2) * 8, 12 + r * 15, 9, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    }
  }
  // 前爪（抓向唐僧方向）
  ctx.fillStyle = '#2E6458';
  ctx.beginPath();
  ctx.moveTo(-30, 26); ctx.quadraticCurveTo(-64, 30, -74, 44);
  ctx.quadraticCurveTo(-58, 46, -40, 42); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 爪尖 3 枚
  ctx.fillStyle = '#F2EFDC';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-74 + i * 4, 42 + i * 2); ctx.lineTo(-84 + i * 5, 50 + i * 3); ctx.lineTo(-72 + i * 5, 46 + i * 2);
    ctx.closePath(); ctx.fill();
  }
  // 头（长吻鳄首）
  const hg = ctx.createLinearGradient(-70, -40, 50, 10);
  hg.addColorStop(0, '#4A8E7C'); hg.addColorStop(0.6, '#2E6458'); hg.addColorStop(1, '#173C3A');
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.moveTo(-76, -6); ctx.quadraticCurveTo(-40, -40, 20, -30);
  ctx.quadraticCurveTo(58, -22, 62, -4);
  ctx.quadraticCurveTo(30, 16, -14, 12);
  ctx.quadraticCurveTo(-56, 10, -76, -6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 龙角（两支，金褐）
  ctx.strokeStyle = '#E8C06A'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(-4 + sd * 8, -30);
    ctx.quadraticCurveTo(sd * 18, -54, sd * 8, -76);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sd * 12 - 4, -52); ctx.lineTo(sd * 28 - 4, -60);
    ctx.stroke();
  }
  // 龙须（长须两条，金褐，摆）
  ctx.strokeStyle = '#C8A45A'; ctx.lineWidth = 2.4;
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(-52, -6);
    ctx.quadraticCurveTo(-92, -4 + Math.sin(t * 2 + sd) * 6, -116, 14);
    ctx.stroke();
  }
  // 眼（金竖瞳）
  ctx.fillStyle = '#FFD84A';
  ctx.beginPath(); ctx.ellipse(10, -14, 11, 9, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#7A1A12';
  ctx.beginPath(); ctx.ellipse(10, -14, 3, 8, 0, 0, TAU); ctx.fill();
  // 背棘（4 枚）
  ctx.fillStyle = '#1E4A44';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-26 + i * 15, -24 - i * 2); ctx.lineTo(-20 + i * 15, -46 - i * 2); ctx.lineTo(-14 + i * 15, -24 - i * 2);
    ctx.closePath(); ctx.fill();
  }
  // 口（半张，牙）
  ctx.strokeStyle = '#14332F'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(-20, 10, 34, 0); ctx.stroke();
  ctx.fillStyle = '#FFFCF0';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(-52 + i * 14, 4); ctx.lineTo(-48 + i * 14, 15); ctx.lineTo(-44 + i * 14, 5);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 序幕：黑水河拦路 ---------------- */
function sceneRiver(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0A1218');
  g.addColorStop(0.34, '#16262E');
  g.addColorStop(0.68, '#2E3E40');
  g.addColorStop(1, '#080E10');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远山
  ctx.fillStyle = 'rgba(18,26,30,0.92)';
  ctx.beginPath();
  ctx.moveTo(0, 320);
  ctx.quadraticCurveTo(260, 226, 520, 316);
  ctx.quadraticCurveTo(780, 230, W, 320);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  // 黑水
  const wg = ctx.createLinearGradient(0, 380, 0, 600);
  wg.addColorStop(0, 'rgba(20,36,40,0.95)');
  wg.addColorStop(1, 'rgba(4,8,10,0.98)');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 386, W, H - 386);
  // 墨色水光（"如墨，鹅毛也沉底"）
  ctx.strokeStyle = 'rgba(120,180,190,0.22)'; ctx.lineWidth = 5;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 24) {
      const yy = 404 + i * 28 + Math.sin(x * 0.03 + t * 1.6 + i) * 8;
      if (x === -20) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // 墨色水纹（浓淡墨涡）
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.25 + i * 0.2) % 1;
    ctx.strokeStyle = `rgba(10,14,18,${0.5 * (1 - ph * 0.5)})`;
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.ellipse(520 + i * 96, 424 + (i % 2) * 34, 60 + ph * 90, 12 + ph * 18, 0, 0, TAU);
    ctx.stroke();
  }
  // 鹅毛：漂在水面 → 被吸沉下去（放大 + 下沉箭头 + 涟漪）
  const fp = ((t * 0.4) % 1);
  const fsink = Math.min(1, fp * 1.6);
  const fxy = 430 + fsink * 44;
  ctx.save();
  ctx.translate(486, 396 + fsink * 30);
  ctx.rotate(0.42 + fsink * 0.7);
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(28, -9); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.beginPath(); ctx.ellipse(30, -9, 15, 5.6, 0.25, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(150,170,178,0.9)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(20, -6); ctx.lineTo(42, -13); ctx.stroke();
  ctx.restore();
  // 涟漪（羽毛入水处）
  ctx.strokeStyle = `rgba(190,230,238,${0.5 * (1 - fp * 0.6)})`; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(500, 412, 22 + fp * 30, 6 + fp * 8, 0, 0, TAU); ctx.stroke();
  // 下沉箭头
  ctx.strokeStyle = `rgba(255,236,150,${0.75 + Math.sin(t * 4) * 0.18})`; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(506, 418); ctx.lineTo(506, 462); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(506, 470); ctx.lineTo(498, 456); ctx.lineTo(514, 456); ctx.closePath();
  ctx.fillStyle = '#FFE89A'; ctx.fill();
  namePlate45(ctx, 574, 448, '鹅毛也沉底', 'EVEN A FEATHER SINKS', 10);

  // 河岸（土岸：更亮 + 岸沿高光 + 草丛 + 岸石）
  ctx.fillStyle = '#3C3A2A';
  ctx.beginPath();
  ctx.moveTo(0, 388); ctx.quadraticCurveTo(200, 372, 384, 428);
  ctx.quadraticCurveTo(404, 452, 396, H);
  ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  // 岸沿（亮线，明确"岸"与"水"分界）
  ctx.strokeStyle = '#7A7450'; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 388); ctx.quadraticCurveTo(200, 372, 384, 428); ctx.stroke();
  // 草丛
  ctx.strokeStyle = '#5E7A3A'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const gx = 20 + i * 30;
    const gy = 386 - Math.sin(i * 0.6) * 8 - (i > 6 ? (i - 6) * 3 : 0);
    ctx.beginPath();
    ctx.moveTo(gx, gy + 8); ctx.lineTo(gx + Math.sin(t * 1.4 + i) * 3, gy - 12);
    ctx.stroke();
  }
  // 岸石
  ctx.fillStyle = '#4E4A3C';
  for (const [rx, ry, rr] of [[352, 420, 20], [372, 436, 14], [30, 400, 18]]) {
    ctx.beginPath(); ctx.ellipse(rx, ry, rr, rr * 0.6, 0, 0, TAU); ctx.fill();
  }
  namePlate45(ctx, 92, 388, '衡阳峪 · 黑水河', 'THE BLACK WATER RIVER', 11);

  // 接地阴影（让三人明确站在岸上）
  ctx.fillStyle = 'rgba(8,12,10,0.5)';
  for (const [sx, sw] of [[170, 42], [330, 40], [486, 44]]) {
    ctx.beginPath(); ctx.ellipse(sx, 412, sw, 9, 0, 0, TAU); ctx.fill();
  }
  /* ---- 唐僧（左，望河） ---- */
  ctx.save();
  ctx.translate(170, 412);
  ctx.scale(1.5, 1.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate45(ctx, 170, 290, '唐僧 · 望河无渡', 'TANG MONK FACES THE RIVER', 11);
  bubble45(ctx, 190, 210, getLang() === 'zh'
    ? ['河宽无渡，如何得过？']
    : ['No boat, and no ford — how do we cross?'], 170, 11);

  /* ---- 八戒（中左，大喜） ---- */
  ctx.save();
  ctx.translate(330, 416);
  ctx.scale(1.38, 1.38);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate45(ctx, 330, 316, '猪八戒 · 大喜', 'BAJIE, DELIGHTED', 11);
  bubble45(ctx, 330, 268, getLang() === 'zh'
    ? ['师父有福！船自己来了！']
    : ['Lucky master — a boat comes of itself!'], 330, 10);

  /* ---- 悟空（中右，眯眼细看） ---- */
  ctx.save();
  ctx.translate(486, 420);
  ctx.scale(1.56, 1.56);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate45(ctx, 486, 286, '孙悟空 · 眯眼细看', 'WUKONG SQUINTS AT THE BOAT', 11);
  bubble45(ctx, 530, 214, getLang() === 'zh'
    ? ['看那船……来得蹊跷。']
    : ['That boat — it comes too easily.'], 486, 11);

  /* ---- 河上小舟（右，缓缓摇近） ---- */
  drawBoat(ctx, 800, 404 + Math.sin(t * 1.2) * 5, t, 1.22, false);
  const lg = ctx.createRadialGradient(838, 366, 4, 838, 366, 106);
  lg.addColorStop(0, `rgba(255,214,130,${0.5 + Math.sin(t * 3) * 0.14})`);
  lg.addColorStop(1, 'rgba(255,180,80,0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.arc(838, 366, 106, 0, TAU); ctx.fill();
  // 舟上艄公的一双青目（暗示是妖）
  ctx.fillStyle = `rgba(120,240,210,${0.7 + Math.sin(t * 4) * 0.2})`;
  ctx.beginPath(); ctx.arc(848, 352, 3.6, 0, TAU); ctx.arc(858, 352, 3.6, 0, TAU); ctx.fill();
  namePlate45(ctx, 800, 292, '艄公 · 一叶小舟', 'THE FERRYMAN', 11);  // 艄公（放大重画：斗笠 + 蓑衣 + 撑篙 + 一双青目）
  ctx.save();
  ctx.translate(852, 366 + Math.sin(t * 1.6) * 3);
  // 撑篙
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-30, -56); ctx.lineTo(26, 54); ctx.stroke();
  ctx.strokeStyle = 'rgba(60,42,20,0.6)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-28, -56); ctx.lineTo(28, 54); ctx.stroke();
  // 蓑衣（草层）
  ctx.fillStyle = '#8A7040';
  ctx.beginPath();
  ctx.moveTo(-24, 42); ctx.quadraticCurveTo(-26, -6, -12, -16);
  ctx.lineTo(12, -16); ctx.quadraticCurveTo(26, -6, 24, 42);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4A3A1C'; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.strokeStyle = 'rgba(60,46,22,0.65)'; ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(-20 + i * 8, 40); ctx.lineTo(-18 + i * 8, -12);
    ctx.stroke();
  }
  // 脸（暗，看不清）
  ctx.fillStyle = '#2A3A34';
  ctx.beginPath(); ctx.arc(0, -26, 15, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 一双青目（妖气）
  ctx.fillStyle = `rgba(120,244,214,${0.75 + Math.sin(t * 4) * 0.22})`;
  ctx.beginPath(); ctx.arc(-5, -28, 3.6, 0, TAU); ctx.arc(6, -28, 3.6, 0, TAU); ctx.fill();
  // 斗笠
  ctx.fillStyle = '#C8A45A';
  ctx.beginPath();
  ctx.moveTo(-30, -34); ctx.lineTo(0, -58); ctx.lineTo(30, -34);
  ctx.quadraticCurveTo(0, -28, -30, -34); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#6A5220'; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = 'rgba(110,84,32,0.7)'; ctx.lineWidth = 1.4;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(i * 11, -36); ctx.lineTo(0, -56); ctx.stroke();
  }
  ctx.restore();


  caption45(ctx, 500, '衡阳峪 · 黑水河如墨，鹅毛也沉底 — 忽来一叶小舟', 'Black as ink, it swallows even a feather — then a small boat appears');

  for (let i = 0; i < 14; i++) {
    const px = ((i * 151 + t * 30) % (W + 60)) - 30;
    const py = 190 + ((i * 71 + t * 40) % 210);
    ctx.fillStyle = `rgba(150,220,200,${0.2 + (i % 3) * 0.1})`;
    ctx.beginPath(); ctx.arc(px, py, 2 + (i % 2), 0, TAU); ctx.fill();
  }
}

/* ---------------- 结局幕：河心翻船 ---------------- */
function sceneBoat(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0A1218');
  g.addColorStop(0.34, '#182A32');
  g.addColorStop(0.68, '#2A3C40');
  g.addColorStop(1, '#060C0E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 翻涌黑水
  const wg = ctx.createLinearGradient(0, 300, 0, 600);
  wg.addColorStop(0, 'rgba(26,46,50,0.92)');
  wg.addColorStop(1, 'rgba(4,8,10,0.98)');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 336, W, H - 336);
  // 大浪
  for (let i = 0; i < 4; i++) {
    const yy = 340 + i * 30;
    ctx.strokeStyle = `rgba(140,200,210,${0.24 + (i % 2) * 0.1})`;
    ctx.lineWidth = 10;
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 26) {
      const y2 = yy + Math.sin(x * 0.028 + t * 2.2 + i) * 12;
      if (x === -20) ctx.moveTo(x, y2); else ctx.lineTo(x, y2);
    }
    ctx.stroke();
  }

  /* ---- 翻倒的小舟（中，倾斜半沉） ---- */
  ctx.save();
  ctx.translate(540, 380);
  ctx.rotate(0.9 + Math.sin(t * 2) * 0.06);
  drawBoat(ctx, 0, 0, t, 1.16, true);
  // 船内肋骨（空腔 → 读得出是翻转的船）
  ctx.strokeStyle = 'rgba(120,86,52,0.9)'; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-56 + i * 28, -8);
    ctx.quadraticCurveTo(-48 + i * 28, 12, -56 + i * 28, 20);
    ctx.stroke();
  }
  ctx.restore();
  // 断桨 + 漂着的斗笠
  ctx.save();
  ctx.translate(646, 396);
  ctx.rotate(-0.5 + Math.sin(t * 1.6) * 0.08);
  ctx.strokeStyle = '#7A5A32'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(56, -18); ctx.stroke();
  ctx.fillStyle = '#9A7A46';
  ctx.beginPath(); ctx.ellipse(62, -20, 15, 9, -0.3, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#C8A86A';
  ctx.beginPath(); ctx.ellipse(452, 392, 22, 8, 0.1, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(430, 392); ctx.quadraticCurveTo(452, 380, 474, 392); ctx.stroke();
  // 水花（船翻处）
  for (let i = 0; i < 16; i++) {
    const ph = (t * 1.1 + i * 0.0625) % 1;
    ctx.fillStyle = `rgba(200,236,240,${0.5 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(500 + (i % 8) * 32, 384 - ph * 110, 6 - ph * 4, 12 - ph * 7, 0.4, 0, TAU);
    ctx.fill();
  }
  namePlate45(ctx, 540, 292, '河心 · 小舟翻了个底', 'THE BOAT TURNS OVER', 11);

  /* ---- 唐僧（落水，只露头手） ---- */
  ctx.save();
  ctx.translate(300, 412);
  ctx.rotate(0.16 + Math.sin(t * 3) * 0.05);
  ctx.scale(1.34, 1.34);
  const pt = pose({ animT: t, onGround: false, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 水面（盖住胸以下 = 半身入水）
  const wsurf = ctx.createLinearGradient(0, 360, 0, 420);
  wsurf.addColorStop(0, 'rgba(30,60,66,0.94)');
  wsurf.addColorStop(1, 'rgba(6,14,18,0.98)');
  ctx.fillStyle = wsurf;
  ctx.beginPath();
  ctx.moveTo(206, 372); ctx.quadraticCurveTo(300, 358 + Math.sin(t * 5) * 4, 396, 372);
  ctx.quadraticCurveTo(300, 432, 206, 372); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(200,236,242,0.85)'; ctx.lineWidth = 2.8; ctx.stroke();
  // 挣扎的水圈（两圈）
  ctx.strokeStyle = `rgba(200,236,242,${0.5 + Math.sin(t * 4) * 0.15})`; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(300, 378, 76, 14, 0, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(300, 380, 104, 20, 0, 0, TAU); ctx.stroke();
  // 举起的手（求救）
  ctx.strokeStyle = '#F6DCC0'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(262, 366); ctx.lineTo(240, 330 - Math.abs(Math.sin(t * 3)) * 14);
  ctx.stroke();
  // 落水的水花
  for (let i = 0; i < 8; i++) {
    const ph = (t * 1.3 + i * 0.125) % 1;
    ctx.fillStyle = `rgba(206,238,244,${0.7 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(250 + i * 14, 380 - ph * 54, 4 - ph * 2, 8 - ph * 4, 0, 0, TAU);
    ctx.fill();
  }
  namePlate45(ctx, 300, 250, '唐僧 · 落水呼救', 'TANG MONK IN THE WATER', 11);
  bubble45(ctx, 286, 208, getLang() === 'zh'
    ? ['徒弟救我！水底下有人拽我！']
    : ['Help! Something under the water drags me down!'], 300, 11);

  /* ---- 鼍龙（右，现原身，拽唐僧） ---- */
  // 水线：鼍龙爪 → 唐僧
  ctx.strokeStyle = `rgba(150,230,210,${0.55 + Math.sin(t * 4) * 0.18})`;
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.moveTo(700, 400); ctx.quadraticCurveTo(520, 420, 372, 396);
  ctx.stroke();
  ctx.setLineDash([]);
  drawTuolong45(ctx, 792, 372, t, 1.36);
  namePlate45(ctx, 792, 232, '鼍龙 · 黑水河怪', 'THE TUOLONG OF BLACK WATER', 12);
  bubble45(ctx, 832, 268, getLang() === 'zh'
    ? ['哪是什么艄公！', '请长老到水府一叙！']
    : ['No ferryman am I!', 'Come down to my water palace!'], 792, 11, 'rgba(226,250,246,0.95)', 'rgba(46,108,96,0.85)');

  /* ---- 悟空 / 八戒（岸边赶来，来不及） ---- */
  ctx.save();
  ctx.translate(104, 396);
  ctx.scale(1.32, 1.32);
  const pm = pose({ animT: t, onGround: true, attackT: 0.3, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate45(ctx, 104, 300, '孙悟空 · 迟了一步', 'WUKONG, ONE STEP LATE', 10);
  ctx.save();
  ctx.translate(190, 400);
  ctx.scale(1.2, 1.2);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate45(ctx, 190, 330, '猪八戒 · 扑腾上岸', 'BAJIE CLAMBERS ASHORE', 10);

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.6 + i * 0.0625) % 1;
    sparkle(ctx, 220 + (i * 59) % 560, 380 - ph * 190, 2.6 + (i % 3), i % 2 ? '#CFE8F0' : '#FFFFFF');
  }
}

export const art = {
  ...LS,
  name: 'heishui',
  staticTiles: true,
  drawBackground: drawHeishuiBg,
  drawEntities,
  scenes: {
    ...LS.scenes,
    river: sceneRiver,
    boat: sceneBoat,
  },
};
