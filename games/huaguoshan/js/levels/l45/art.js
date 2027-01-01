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
  // 黑水（下半）
  const wg = ctx.createLinearGradient(0, 380, 0, 600);
  wg.addColorStop(0, 'rgba(24,40,44,0.95)');
  wg.addColorStop(1, 'rgba(6,12,14,0.98)');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 380, W, H - 380);
  // 浪线
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = `rgba(90,150,160,${0.18 + (i % 2) * 0.08})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 24) {
      const yy = 400 + i * 30 + Math.sin(x * 0.03 + t * 1.6 + i) * 8;
      if (x === -20) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // 河岸
  ctx.fillStyle = '#1A2018';
  ctx.beginPath();
  ctx.moveTo(0, 400); ctx.quadraticCurveTo(160, 386, 300, 452);
  ctx.lineTo(300, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

  ctx.save();
  ctx.translate(0, -92);

  // 唐僧（左岸，望着河）
  ctx.save();
  ctx.translate(240, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 悟空（中，抬头张望）
  ctx.save();
  ctx.translate(420, 470); ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 河上小舟（右，缓缓摇近）
  drawBoat(ctx, 720, 430 + Math.sin(t * 1.2) * 6, t, 1.5, false);
  // 舟上灯火
  const lg = ctx.createRadialGradient(766, 386, 4, 766, 386, 120);
  lg.addColorStop(0, `rgba(255,214,130,${0.5 + Math.sin(t * 3) * 0.14})`);
  lg.addColorStop(1, 'rgba(255,180,80,0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.arc(766, 386, 120, 0, TAU); ctx.fill();

  // 唐僧话泡
  ctx.save();
  ctx.translate(240, 200);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('河宽无渡，如何得过？', 0, -1);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(420, 176);
  oRR(ctx, -104, -28, 208, 54, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 24); ctx.lineTo(-64, 46); ctx.lineTo(-18, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('看那船……来得蹊跷', 0, -1);
  ctx.restore();

  ctx.restore();

  // 冷雾 + 萤点
  for (let i = 0; i < 14; i++) {
    const px = ((i * 151 + t * 30) % (W + 60)) - 30;
    const py = 200 + ((i * 71 + t * 40) % 240);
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
  wg.addColorStop(0, 'rgba(30,52,56,0.9)');
  wg.addColorStop(1, 'rgba(4,10,12,0.98)');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 300, W, H - 300);
  // 浪头（大浪翻船）
  for (let i = 0; i < 4; i++) {
    const yy = 340 + i * 36;
    ctx.strokeStyle = `rgba(140,200,210,${0.22 + (i % 2) * 0.1})`;
    ctx.lineWidth = 12;
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 26) {
      const y2 = yy + Math.sin(x * 0.028 + t * 2.2 + i) * 14;
      if (x === -20) ctx.moveTo(x, y2); else ctx.lineTo(x, y2);
    }
    ctx.stroke();
  }

  ctx.save();
  ctx.translate(0, -74);

  // 翻倒的小舟（倾斜，半沉）
  ctx.save();
  ctx.translate(520, 372);
  ctx.rotate(0.86 + Math.sin(t * 2) * 0.06);
  drawBoat(ctx, 0, 0, t, 1.5, true);
  ctx.restore();
  // 水花（船翻处）
  for (let i = 0; i < 16; i++) {
    const ph = (t * 1.1 + i * 0.0625) % 1;
    ctx.fillStyle = `rgba(200,236,240,${0.5 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(470 + (i % 8) * 34, 380 - ph * 120, 6 - ph * 4, 12 - ph * 7, 0.4, 0, TAU);
    ctx.fill();
  }

  // 唐僧（被拖入水，只露头手）
  ctx.save();
  ctx.translate(300, 420 + Math.sin(t * 2) * 8);
  ctx.scale(2.1, 2.1);
  const pt = pose({ animT: t, onGround: false, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  ctx.fillStyle = 'rgba(10,22,26,0.9)';
  ctx.beginPath(); ctx.ellipse(300, 452, 90, 26, 0, 0, TAU); ctx.fill();
  // 唐僧呼救
  ctx.save();
  ctx.translate(230, 210);
  oRR(ctx, -96, -26, 192, 52, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 22); ctx.lineTo(64, 44); ctx.lineTo(20, 22);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('徒弟救我！水底下有人拽我！', 0, -1);
  ctx.restore();

  // 鼍龙（水中露头，青黑鳄首）
  ctx.save();
  ctx.translate(700, 400 + Math.sin(t * 1.8) * 8);
  ctx.scale(2.0, 2.0);
  // 头（长吻）
  ctx.fillStyle = '#2E5A50';
  ctx.beginPath();
  ctx.moveTo(-50, 0); ctx.quadraticCurveTo(-10, -30, 40, -18);
  ctx.quadraticCurveTo(80, -10, 84, 4);
  ctx.quadraticCurveTo(40, 20, -10, 16);
  ctx.quadraticCurveTo(-40, 12, -50, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 眼（金色竖瞳）
  ctx.fillStyle = '#FFD84A';
  ctx.beginPath(); ctx.ellipse(34, -8, 9, 7, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#7A1A12';
  ctx.beginPath(); ctx.ellipse(34, -8, 2.6, 6, 0, 0, TAU); ctx.fill();
  // 牙
  ctx.fillStyle = '#FFFCF0';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(40 + i * 9, 6); ctx.lineTo(44 + i * 9, 16); ctx.lineTo(48 + i * 9, 6);
    ctx.closePath(); ctx.fill();
  }
  // 背棘
  ctx.fillStyle = '#22534A';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-30 + i * 16, -20); ctx.lineTo(-24 + i * 16, -40); ctx.lineTo(-18 + i * 16, -20);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  // 鼍龙话泡
  ctx.save();
  ctx.translate(690, 190);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(226,250,246,0.95)', '#2E6C60', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(226,250,246,0.95)'; ctx.fill();
  ctx.fillStyle = '#0E3A32';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我是黑水河神，请长老到水府一叙', 0, -1);
  ctx.restore();

  // 悟空、八戒（岸边/水中，来不及）
  ctx.save();
  ctx.translate(120, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  ctx.restore();

  // 水雾
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.6 + i * 0.0625) % 1;
    sparkle(ctx, 220 + (i * 59) % 620, 380 - ph * 300, 2.6 + (i % 3), i % 2 ? '#CFE8F0' : '#FFFFFF');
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
