// ============================================================
//  levels/l32/art.js —— 31-1 · 请回悟空（theme: qingyuan，基于 l8 huaguo 派生）
//  花果山：终点「水帘洞」（goalKind: waterfall）
//  两幕：八戒跪请 / 悟空出山
// ============================================================
import { art as HG } from '../l8/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 背景：花果山（桃红 + 金光） ---------------- */
function drawQingyuanBg(ctx, t, camX) {
  HG.drawBackground(ctx, t, camX);
  // 晨光套色
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(255,220,150,0.26)');
  g.addColorStop(0.5, 'rgba(255,200,140,0.12)');
  g.addColorStop(1, 'rgba(70,60,30,0.26)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远瀑（视差 0.4）
  const wx = ((-camX * 0.4) % 1000 + 1000) % 1000 - 200;
  ctx.save();
  ctx.translate(wx, 0);
  const fg = ctx.createLinearGradient(0, 60, 0, 420);
  fg.addColorStop(0, 'rgba(240,250,255,0.8)');
  fg.addColorStop(1, 'rgba(200,232,250,0.4)');
  ctx.fillStyle = fg;
  ctx.fillRect(340, 40, 150, 380);
  ctx.fillRect(370, 0, 90, 60);
  // 水帘纹理
  for (let i = 0; i < 22; i++) {
    const lx = 348 + (i * 13) % 138;
    const off = (t * 260 + i * 37) % 420;
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(lx, 40 + off - 60);
    ctx.lineTo(lx + 2, 40 + off + 30);
    ctx.stroke();
  }
  ctx.restore();
  // 仙桃树（近景，挂桃）
  for (let i = 0; i < 5; i++) {
    const px = ((i * 331 - camX * 0.8) % (W + 260) + W + 260) % (W + 260) - 130;
    ctx.strokeStyle = '#4A3422'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(px, 470); ctx.quadraticCurveTo(px - 12, 380, px + 6, 320); ctx.stroke();
    for (const [dx, dy, r, col] of [[-40, 312, 40, '#C87A2A'], [36, 298, 44, '#E0A03A'], [0, 268, 46, '#D88A2E']]) {
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(px + dx, dy, r, 0, TAU); ctx.fill();
    }
    for (let k = 0; k < 5; k++) {
      const fx = px - 40 + k * 20, fy = 300 + (k % 2) * 22;
      ctx.fillStyle = '#FF7A8A';
      ctx.beginPath(); ctx.arc(fx, fy, 8, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#B03048'; ctx.lineWidth = 1.4; ctx.stroke();
    }
  }
  // 花瓣 + 水珠
  for (let i = 0; i < 18; i++) {
    const px = ((i * 149 - camX * 0.7 + Math.sin(t * 0.9 + i) * 24) % (W + 70) + W + 70) % (W + 70) - 35;
    const py = ((i * 89 + t * (22 + (i % 4) * 9)) % (H + 20)) - 10;
    ctx.save();
    ctx.translate(px, py); ctx.rotate(t * 1.6 + i);
    ctx.globalAlpha = 0.6;
    ctx.fillStyle = ['#FFB4C2', '#FFD8E0', '#FFE2A0'][i % 3];
    ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 终点：水帘洞（goalKind: waterfall） ---------------- */
function drawWaterfallGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 岩壁
  const rg = ctx.createLinearGradient(0, by - 430, 0, by);
  rg.addColorStop(0, '#6E7A6A'); rg.addColorStop(0.55, '#48544A'); rg.addColorStop(1, '#242C26');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(cx - 280, by);
  ctx.quadraticCurveTo(cx - 220, by - 300, cx - 40, by - 420);
  ctx.quadraticCurveTo(cx + 160, by - 300, cx + 270, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();

  // 水帘（活的瀑布）
  ctx.save();
  ctx.beginPath();
  ctx.rect(cx - 96, by - 400, 192, 400);
  ctx.clip();
  const fg = ctx.createLinearGradient(0, by - 400, 0, by);
  fg.addColorStop(0, 'rgba(246,252,255,0.95)');
  fg.addColorStop(0.6, 'rgba(214,240,252,0.85)');
  fg.addColorStop(1, 'rgba(190,228,246,0.9)');
  ctx.fillStyle = fg;
  ctx.fillRect(cx - 96, by - 400, 192, 400);
  for (let i = 0; i < 26; i++) {
    const lx = cx - 92 + (i * 7.4) % 184;
    const off = (t * 300 + i * 47) % 400;
    ctx.strokeStyle = `rgba(255,255,255,${0.5 + (i % 3) * 0.14})`;
    ctx.lineWidth = 3 + (i % 2);
    ctx.beginPath();
    ctx.moveTo(lx, by - 400 + off);
    ctx.lineTo(lx + 2, by - 400 + off + 42);
    ctx.stroke();
  }
  ctx.restore();
  // 洞口（水帘后面，黑洞 —— 悟空就住在里面）
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = '#0A0F12';
  ctx.beginPath();
  ctx.ellipse(cx, by - 90, 52, 66, 0, 0, TAU);
  ctx.fill();
  ctx.restore();

  // 石碣「花果山福地 水帘洞洞天」（原文）
  oRR(ctx, cx - 132, by - 470, 264, 44, 5, '#12160F', '#C6C2A6', 2.6);
  ctx.fillStyle = '#EDE8D0';
  ctx.font = `700 17px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('花果山福地 水帘洞洞天', cx, by - 448);

  // 水雾 + 彩虹弧
  ctx.save();
  ctx.globalAlpha = 0.28 + Math.sin(t * 1.6) * 0.08;
  for (let k = 0; k < 4; k++) {
    ctx.strokeStyle = ['#FF9A9A', '#FFD86A', '#A8E6A0', '#9AD8FF'][k];
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx - 160, by, 210 + k * 7, -Math.PI * 0.34, -Math.PI * 0.02);
    ctx.stroke();
  }
  ctx.restore();
  // 水潭
  ctx.fillStyle = 'rgba(120,200,230,0.9)';
  ctx.beginPath(); ctx.ellipse(cx, by - 6, 130, 22, 0, 0, TAU); ctx.fill();
  for (let i = 0; i < 8; i++) {
    const ph = (t * 0.7 + i * 0.125) % 1;
    ctx.strokeStyle = `rgba(255,255,255,${0.42 * (1 - ph)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(cx, by - 6, 30 + ph * 110, 6 + ph * 16, 0, 0, TAU);
    ctx.stroke();
  }
  // 金光
  const gl = ctx.createRadialGradient(cx, by - 260, 20, cx, by - 260, 340);
  gl.addColorStop(0, `rgba(255,244,200,${0.26 + Math.sin(t * 2) * 0.07})`);
  gl.addColorStop(1, 'rgba(255,224,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 360, by - 600, 720, 640);
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.4 + i * 0.055) % 1;
    sparkle(ctx, cx - 150 + (i * 59) % 300, by - 40 - ph * 340, 2.6 + (i % 3), i % 2 ? '#FFF8D0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'waterfall') {
    HG.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  HG.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawWaterfallGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：八戒跪请 ---------------- */
/* 名牌 / 气泡 */
function namePlate32(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(18,26,20,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble32(ctx, x, y, lines2, tailX, fs) {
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
  ctx.strokeStyle = 'rgba(110,90,40,0.75)'; ctx.lineWidth = 2; ctx.stroke();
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

/* 花果山底景（山岩 + 水帘洞瀑布） */
function huaguoBg32(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E3454');
  g.addColorStop(0.34, '#4A7CA0');
  g.addColorStop(0.68, '#C8DCB0');
  g.addColorStop(1, '#22301E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 山岩
  ctx.fillStyle = 'rgba(38,52,42,0.9)';
  ctx.beginPath();
  ctx.moveTo(0, 360);
  ctx.quadraticCurveTo(240, 240, 500, 350);
  ctx.quadraticCurveTo(740, 250, W, 356);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  // 瀑布（水帘洞）
  const fg = ctx.createLinearGradient(0, 0, 0, 424);
  fg.addColorStop(0, 'rgba(246,252,255,0.95)');
  fg.addColorStop(1, 'rgba(200,232,250,0.6)');
  ctx.fillStyle = fg;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(806, 0); ctx.lineTo(996, 0); ctx.lineTo(996, 424); ctx.lineTo(806, 424);
  ctx.closePath(); ctx.clip();
  ctx.fillRect(806, 0, 190, 424);
  for (let i = 0; i < 24; i++) {
    const lx = 812 + (i * 8) % 178;
    const off = (t * 320 + i * 41) % 424;
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(lx, off); ctx.lineTo(lx + 2, off + 40); ctx.stroke();
  }
  ctx.restore();
  // 洞口暗处（瀑布后的水帘洞）
  ctx.fillStyle = 'rgba(18,30,26,0.75)';
  ctx.beginPath();
  ctx.moveTo(838, 424); ctx.quadraticCurveTo(846, 300, 900, 288);
  ctx.quadraticCurveTo(956, 300, 964, 424);
  ctx.closePath(); ctx.fill();
  // 地面
  ctx.fillStyle = '#2A3824';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#3C5030';
  ctx.fillRect(0, 424, W, 5);
  // 桃核 / 落花
  for (let i = 0; i < 14; i++) {
    const px = (i * 79 + t * (26 + (i % 4) * 10)) % W;
    const py = 190 + ((i * 97 + t * (24 + (i % 3) * 12)) % 220);
    ctx.fillStyle = 'rgba(255,200,210,0.55)';
    ctx.beginPath(); ctx.ellipse(px, py, 4, 2, t + i, 0, TAU); ctx.fill();
  }
}

/* ---------------- 序幕：花果山求援 ---------------- */
function sceneAsk(ctx, t, prog) {
  huaguoBg32(ctx, t);
  namePlate32(ctx, 900, 210, '花果山 · 水帘洞', 'WATER-CURTAIN CAVE', 12);

  /* ---- 悟空（中，背身坐着啃桃，只作不见） ---- */
  ctx.save();
  ctx.translate(486, 424);
  ctx.rotate(0.16);
  ctx.scale(1.86, 1.78);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  pm.blink = 0.15;                 // 半闭眼：装看不见
  drawMonkeyBody(ctx, pm, t);
  // 手里的桃（画在悟空本地坐标里 → 一定握在手上）
  {
    const px = 14, py = -28 + Math.sin(t * 2.2) * 0.8;
    // 双臂（自肩到桃，明确「抱住/捧着」）
    ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 4.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-11, -38); ctx.quadraticCurveTo(2, -34, px - 5, py - 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(12, -38); ctx.quadraticCurveTo(18, -32, px + 5, py - 3); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(-11, -40); ctx.quadraticCurveTo(2, -36, px - 5, py - 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(12, -40); ctx.quadraticCurveTo(18, -34, px + 5, py - 5); ctx.stroke();
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(0.18);
    // 桃身
    ctx.fillStyle = '#FF8A98';
    ctx.beginPath(); ctx.arc(0, 0, 9.4, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#B03048'; ctx.lineWidth = 1.2; ctx.stroke();
    // 大缺口（啃掉一大块：露果肉 + 完整果核）
    ctx.save();
    ctx.beginPath(); ctx.arc(0, 0, 9.4, 0, TAU); ctx.clip();
    ctx.fillStyle = '#FFF2E6';
    ctx.beginPath(); ctx.arc(6.4, -4.4, 8.4, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#7A4A26';
    ctx.beginPath(); ctx.ellipse(5, -1.4, 2.6, 3.6, 0.3, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(40,24,8,0.95)'; ctx.lineWidth = 0.7; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,236,210,0.75)'; ctx.lineWidth = 0.5;
    ctx.beginPath(); ctx.moveTo(4.2, -3); ctx.quadraticCurveTo(6, -1.4, 4.2, 0.4); ctx.stroke();
    // 叶
    ctx.fillStyle = '#4AA35E';
    ctx.beginPath(); ctx.ellipse(-3.4, -8, 5.6, 2.8, 0.4, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(20,60,30,0.8)'; ctx.lineWidth = 0.6; ctx.stroke();
    // 三根手指压在桃面（明确握持）
    ctx.fillStyle = '#F0D8A8';
    ctx.strokeStyle = 'rgba(90,60,26,0.9)'; ctx.lineWidth = 0.7;
    for (const [fx2, fy2, fr] of [[-6.6, -3.4, -0.3], [-7.2, 1.4, -0.1], [-5.4, 5.8, 0.2]]) {
      ctx.beginPath();
      ctx.ellipse(fx2, fy2, 2.8, 1.8, fr, 0, TAU);
      ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    // 掉下的果渣（同样在本地坐标）
    for (let i = 0; i < 3; i++) {
      const ph = (t * 1.6 + i * 0.33) % 1;
      ctx.save();
      ctx.globalAlpha = (1 - ph) * 0.9;
      ctx.fillStyle = '#FFF2E6';
      ctx.beginPath(); ctx.arc(px + 4 + i * 2.4, py + 8 + ph * 16, 1.3, 0, TAU); ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
  // 悟空仰头闭目（只作不见）
  ctx.save();
  ctx.translate(524, 322);
  ctx.rotate(0.5);
  ctx.strokeStyle = '#3A2A1E'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-7, 0); ctx.quadraticCurveTo(0, 3.4, 7, 0); ctx.stroke();
  ctx.restore();
  // 地上的一堆桃核（吃了不少）
  for (const [kx, ky, kr] of [[596, 412, 0.3], [628, 417, -0.4], [660, 412, 0.8], [692, 416, -0.2]]) {
    ctx.save();
    ctx.translate(kx, ky); ctx.rotate(kr);
    ctx.fillStyle = '#8A6A3E';
    ctx.beginPath(); ctx.ellipse(0, 0, 10, 6, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(40,26,10,0.85)'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,240,220,0.6)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(-5, 0); ctx.quadraticCurveTo(0, -3, 5, 0); ctx.stroke();
    ctx.restore();
  }
  namePlate32(ctx, 654, 392, '一堆桃核', 'A PILE OF PITS', 11);
  // 斜靠在旁的金箍棒
  ctx.save();
  ctx.translate(520, 418);
  ctx.rotate(-0.14);
  ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-64, 0); ctx.lineTo(64, 0); ctx.stroke();
  ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 4.8;
  ctx.beginPath(); ctx.moveTo(-62, 0); ctx.lineTo(62, 0); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-70, -6, 11, 12); ctx.fillRect(58, -6, 11, 12);
  ctx.restore();
  namePlate32(ctx, 486, 298, '孙悟空 · 只作不见', 'WUKONG, PRETENDING NOT TO NOTICE', 12);
  bubble32(ctx, 520, 226, getLang() === 'zh'
    ? ['我那时在你师父跟前也是个妖怪；', '如今他做了虎，又来寻我做什么？']
    : ['I was a demon to your master then;', 'now he is a tiger — what do you want of me?'], 520, 12);

  /* ---- 八戒（左，跪求） ---- */
  ctx.save();
  ctx.translate(268, 424);
  ctx.rotate(0.34);
  ctx.scale(1.78, 1.62);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' }; pb.noSword = true; pb.blink = 0;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.24)';
  ctx.beginPath(); ctx.ellipse(286, 420, 46, 9, 0, 0, TAU); ctx.fill();
  ctx.restore();
  namePlate32(ctx, 258, 296, '猪八戒 · 跪求', 'BAJIE, ON HIS KNEES', 12);
  bubble32(ctx, 224, 214, getLang() === 'zh'
    ? ['师兄！师父出事了，', '求你回去！']
    : ['Brother! Something has happened', 'to the master — please come back!'], 258, 12);
  // 八戒汗珠（求不动）
  for (let i = 0; i < 2; i++) {
    const ph = (t * 1.1 + i * 0.5) % 1;
    ctx.fillStyle = `rgba(190,232,255,${0.9 * (1 - ph * 0.5)})`;
    ctx.beginPath();
    ctx.ellipse(214 + i * 12, 350 + ph * 16, 3, 5, 0.3, 0, TAU);
    ctx.fill();
  }

  /* ---- 小猴们（围观） ---- */
  for (const [mx, ms] of [[700, 1.24], [752, 1.1], [800, 1.16]]) {
    ctx.save();
    ctx.translate(mx, 424);
    ctx.scale(ms, ms);
    const mk = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
    mk.form = { armor: false, staff: false, cloud: false };
    ctx.scale(-1, 1);
    drawMonkeyBody(ctx, mk, t);
    ctx.restore();
  }
  namePlate32(ctx, 752, 340, '小猴们 · 看热闹', 'THE LITTLE MONKEYS', 11);

  /* ---- 题板 ---- */

  /* ---- 咔嚓（啃桃音效） ---- */
  ctx.save();
  ctx.globalAlpha = 0.75 + Math.sin(t * 6) * 0.25;
  ctx.fillStyle = '#FFF3C4';
  ctx.font = `800 16px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(getLang() === 'zh' ? '咔 嚓 !' : 'CRUNCH!', 620, 320);
  ctx.strokeStyle = '#FFF3C4'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(586, 314); ctx.lineTo(574, 308);
  ctx.moveTo(588, 326); ctx.lineTo(576, 330);
  ctx.moveTo(654, 314); ctx.lineTo(666, 308);
  ctx.stroke();
  ctx.restore();
  ctx.textAlign = 'left';

  /* ---- 水雾 ---- */
  const mg = ctx.createLinearGradient(0, 300, 0, H);
  mg.addColorStop(0, 'rgba(220,240,250,0)');
  mg.addColorStop(1, `rgba(210,236,248,${0.22 + Math.sin(t * 1.2) * 0.05})`);
  ctx.fillStyle = mg;
  ctx.fillRect(760, 300, 280, H - 300);
}

/* ---------------- 结局幕：猴王出山 ---------------- */
function sceneReturn(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A2C4E');
  g.addColorStop(0.34, '#4E7EB0');
  g.addColorStop(0.66, '#F0D8A8');
  g.addColorStop(1, '#22301E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远山
  ctx.fillStyle = 'rgba(36,52,56,0.8)';
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.quadraticCurveTo(240, 250, 480, 334);
  ctx.quadraticCurveTo(720, 254, W, 338);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#243022';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#36462E';
  ctx.fillRect(0, 424, W, 6);

  /* ---- 花果山（留在身后，远） ---- */
  ctx.save();
  // 山体（两叠 + 山脊）
  ctx.fillStyle = 'rgba(52,84,58,0.9)';
  ctx.beginPath();
  ctx.moveTo(40, 424);
  ctx.quadraticCurveTo(120, 318, 232, 300);
  ctx.quadraticCurveTo(320, 316, 392, 424);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(40,70,48,0.95)';
  ctx.beginPath();
  ctx.moveTo(120, 424);
  ctx.quadraticCurveTo(180, 350, 250, 344);
  ctx.quadraticCurveTo(310, 352, 344, 424);
  ctx.closePath(); ctx.fill();
  // 瀑布（水帘）
  const wf = ctx.createLinearGradient(0, 300, 0, 424);
  wf.addColorStop(0, 'rgba(246,252,255,0.95)');
  wf.addColorStop(1, 'rgba(200,232,250,0.7)');
  ctx.fillStyle = wf;
  ctx.beginPath();
  ctx.moveTo(232, 322); ctx.lineTo(262, 322); ctx.lineTo(266, 424); ctx.lineTo(228, 424);
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < 5; i++) {
    const off = (t * 90 + i * 22) % 100;
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(238 + i * 5, 326 + off); ctx.lineTo(240 + i * 5, 348 + off); ctx.stroke();
  }
  // 洞口
  ctx.fillStyle = '#16241C';
  ctx.beginPath();
  ctx.moveTo(224, 424); ctx.quadraticCurveTo(228, 366, 247, 360);
  ctx.quadraticCurveTo(268, 366, 272, 424);
  ctx.closePath(); ctx.fill();
  // 桃树 2 棵
  for (const [tx, ts] of [[132, 1.0], [340, 0.86]]) {
    ctx.save();
    ctx.translate(tx, 424); ctx.scale(ts, ts);
    ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -52); ctx.stroke();
    ctx.fillStyle = 'rgba(96,150,86,0.95)';
    ctx.beginPath(); ctx.arc(0, -64, 22, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(-16, -52, 14, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(16, -54, 13, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FF8A98';
    for (const [px2, py2] of [[-8, -60], [8, -54], [2, -72]]) {
      ctx.beginPath(); ctx.arc(px2, py2, 4, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
  namePlate32(ctx, 214, 286, '花果山', 'MT. FLOWER-FRUIT', 12);

  /* ---- 筋斗云（悟空 + 八戒同乘） ---- */
  const cy = 292 + Math.sin(t * 1.6) * 8;
  ctx.save();
  ctx.translate(520, cy);
  // 云
  ctx.fillStyle = 'rgba(255,255,255,0.96)';
  for (const [dx, r] of [[-140, 30], [-84, 42], [-14, 48], [62, 40], [128, 30], [184, 22]]) {
    ctx.beginPath(); ctx.arc(dx, 54, r, 0, TAU); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(150,170,210,0.45)'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.ellipse(-14, 54, 60, 44, 0, 0, TAU); ctx.stroke();
  // 云尾（速度线）
  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = `rgba(255,255,255,${0.5 - i * 0.1})`;
    ctx.lineWidth = 6 - i;
    ctx.beginPath();
    ctx.moveTo(-190 - i * 44, 62 + i * 8);
    ctx.lineTo(-70 - i * 34, 62 + i * 8);
    ctx.stroke();
  }
  // 悟空（左，驾云、金箍棒在手）
  ctx.save();
  ctx.translate(-52, 8);
  ctx.scale(1.86, 1.86);
  const pm = pose({ animT: t, onGround: true, attackT: 0.2, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 八戒（右，抓着云）
  ctx.save();
  ctx.translate(58, 12);
  ctx.scale(1.72, 1.72);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' }; pb.noSword = true; pb.blink = 0;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  ctx.restore();

  /* ---- 名牌与气泡 ---- */
  namePlate32(ctx, 470, 196, '孙悟空 · 出山', 'WUKONG SETS OUT', 13);
  namePlate32(ctx, 596, 208, '猪八戒', 'BAJIE', 12);
  bubble32(ctx, 700, 258, getLang() === 'zh'
    ? ['小的们，看顾好山洞！', '待我去拿那妖怪！']
    : ['Little ones — mind the cave!', 'I will go fetch that fiend!'], 470, 12);

  /* ---- 小猴们（挥手） ---- */
  for (const [mx, ms] of [[330, 1.16], [386, 1.06], [438, 1.1]]) {
    ctx.save();
    ctx.translate(mx, 424);
    ctx.scale(ms, ms);
    const mk = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
    mk.form = { armor: false, staff: false, cloud: false };
    ctx.scale(-1, 1);
    drawMonkeyBody(ctx, mk, t);
    ctx.restore();
    // 挥起的手臂（举高左右摆）
    const sw = Math.sin(t * 6 + mx) * 0.5;
    ctx.save();
    ctx.translate(mx + 14, 418);
    ctx.rotate(-1.1 + sw);
    ctx.strokeStyle = '#8A5A32'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -26); ctx.stroke();
    ctx.fillStyle = '#E8C9A0';
    ctx.beginPath(); ctx.arc(0, -28, 5, 0, TAU); ctx.fill();
    ctx.restore();
    // 挥手弧线
    const ph = (t * 1.4 + mx * 0.01) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.85;
    ctx.strokeStyle = '#FFE9A8'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(mx + 26, 378, 14 + ph * 12, -1.5, 0.2);
    ctx.stroke();
    ctx.restore();
  }
  namePlate32(ctx, 386, 342, '小的们', 'THE LITTLE MONKEYS', 11);

  /* ---- 八戒嘀咕（激将的伏笔） ---- */
  bubble32(ctx, 880, 300, getLang() === 'zh'
    ? ['那妖怪好生厉害，', '连我老猪也打不过他…']
    : ['That fiend was too strong —', 'even I could not beat him…'], 610, 11);

  /* ---- 题板 ---- */
  ctx.save();
  ctx.translate(430, 400);
  oRR(ctx, -150, -14, 300, 28, 5, 'rgba(12,20,16,0.84)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh'
    ? '一筋斗云 · 载着八戒 · 径向宝象国'
    : 'A somersault cloud, with Bajie aboard, bound for Baoxiang', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 花瓣 + 星屑 ---- */
  for (let i = 0; i < 22; i++) {
    const px = ((i * 71 + t * 60) % (W + 80)) - 40;
    const py = 190 + ((i * 53 + t * 30) % 230);
    ctx.save();
    ctx.translate(px, py); ctx.rotate(t * 2 + i);
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = ['#FFB4C2', '#FFD8E0', '#FFE2A0'][i % 3];
    ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 190 + ph * 220, 2.2 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

export const art = {
  ...HG,
  name: 'qingyuan',
  staticTiles: true,
  drawBackground: drawQingyuanBg,
  drawEntities,
  scenes: {
    ...HG.scenes,
    ask: sceneAsk,
    return: sceneReturn,
  },
};
