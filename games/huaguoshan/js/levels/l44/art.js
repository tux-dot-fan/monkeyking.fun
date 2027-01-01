// ============================================================
//  levels/l44/art.js —— 42-1 · 观音收圣婴（theme: shancai，基于 l43 huoyan 派生）
//  第42回：观音以天罡刀莲台化现，红孩儿受金箍，皈依为善财童子
//  终点「莲台与善财童子」（goalKind: shancai）
//  两幕：莲台受缚 / 皈依善财
// ============================================================
import { art as HY, drawFlame } from '../l43/art.js';
import { drawRedBoy } from '../l42/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';

/* ---------------- 观音菩萨 ---------------- */
export function drawGuanyin(ctx, x, y, t, s = 2.8) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.2) * 1.0);
  // 圆光（背光）
  const hg = ctx.createRadialGradient(0, -60, 10, 0, -60, 92);
  hg.addColorStop(0, `rgba(255,250,220,${0.55 + Math.sin(t * 1.8) * 0.1})`);
  hg.addColorStop(0.6, 'rgba(255,240,190,0.24)');
  hg.addColorStop(1, 'rgba(255,236,170,0)');
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.arc(0, -60, 92, 0, TAU); ctx.fill();
  ctx.strokeStyle = `rgba(255,238,170,${0.7 + Math.sin(t * 1.8) * 0.14})`;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, -60, 68, 0, TAU); ctx.stroke();
  // 白衣（天衣）
  const rg = ctx.createLinearGradient(-20, -52, 20, 0);
  rg.addColorStop(0, '#FFFFFF'); rg.addColorStop(0.5, '#F2F6FA'); rg.addColorStop(1, '#CBD8E4');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-20, 0); ctx.quadraticCurveTo(-23, -38, -11, -52);
  ctx.lineTo(11, -52); ctx.quadraticCurveTo(23, -38, 20, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 披帛（飘带）
  ctx.strokeStyle = 'rgba(160,210,240,0.9)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 14, -44);
    ctx.quadraticCurveTo(sd * (40 + Math.sin(t * 1.4 + sd) * 8), -20, sd * (34 + Math.sin(t * 1.6 + sd) * 10), 16);
    ctx.stroke();
  }
  // 头（慈悲面）
  sph(ctx, 0, -60, 9.6, 10, '#FFF4E8', '#F6DEC8', '#DCC0A6', INK, 1.5);
  // 发/宝冠
  ctx.fillStyle = '#22406A';
  ctx.beginPath(); ctx.arc(0, -66, 10, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-10, -70); ctx.quadraticCurveTo(0, -86, 10, -70);
  ctx.lineTo(7, -66); ctx.lineTo(-7, -66); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.2; ctx.stroke();
  // 白纱垂帘（只垂在脸两侧，不遮面）
  ctx.strokeStyle = 'rgba(244,250,255,0.95)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 12, -68);
    ctx.quadraticCurveTo(sd * 15, -50, sd * 12, -34);
    ctx.stroke();
  }
  // 眼（低垂慈悲）+ 眉间白毫
  ctx.strokeStyle = '#3A3A46'; ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-5.4, -60); ctx.quadraticCurveTo(-3.4, -58.4, -1.4, -60);
  ctx.moveTo(5.4, -60); ctx.quadraticCurveTo(3.4, -58.4, 1.4, -60);
  ctx.stroke();
  ctx.fillStyle = '#FFF8E0';
  ctx.beginPath(); ctx.arc(0, -63, 1.6, 0, TAU); ctx.fill();
  // 朱唇
  ctx.fillStyle = '#C8464A';
  ctx.beginPath(); ctx.ellipse(0, -52, 2.4, 1.4, 0, 0, TAU); ctx.fill();
  // 净瓶 + 柳枝（右手）
  ctx.save();
  ctx.translate(20, -26);
  const vg = ctx.createLinearGradient(-8, -16, 8, 16);
  vg.addColorStop(0, '#FFFFFF'); vg.addColorStop(1, '#B8CCD8');
  ctx.fillStyle = vg;
  ctx.beginPath();
  ctx.moveTo(-6, -12); ctx.quadraticCurveTo(-11, 4, -7, 14);
  ctx.quadraticCurveTo(0, 18, 7, 14);
  ctx.quadraticCurveTo(11, 4, 6, -12);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  // 柳枝
  ctx.strokeStyle = '#4A8A52'; ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(0, -12); ctx.quadraticCurveTo(6, -34, 20, -40); ctx.stroke();
  ctx.fillStyle = '#6AB86A';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(8 + i * 5, -28 - i * 5, 5, 2.4, -0.6, 0, TAU); ctx.fill();
  }
  ctx.restore();
  ctx.restore();
}

/* ---------------- 终点：莲台与善财（goalKind: shancai） ---------------- */
function drawShancaiGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 大圆光
  const gl = ctx.createRadialGradient(cx, by - 220, 30, cx, by - 220, 380);
  gl.addColorStop(0, `rgba(255,248,210,${0.34 + Math.sin(t * 1.8) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,236,170,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 400, by - 600, 800, 640);

  // 祥云托
  ctx.fillStyle = 'rgba(255,252,244,0.94)';
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.arc(cx - 240 + i * 80, by - 30 + Math.sin(t * 0.9 + i) * 8, 56 - Math.abs(i - 3) * 5, 0, TAU);
    ctx.fill();
  }
  // 莲台（大莲花，两层）
  const LAYERS = [[9, 130, 0.32, '#FBD2DE'], [7, 96, 0.44, '#F2A8C0']];
  for (const [n, len, step, col] of LAYERS) {
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i - (n - 1) / 2) * step;
      ctx.save();
      ctx.translate(cx, by - 70);
      ctx.rotate(a + Math.PI / 2);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-30, -len * 0.6, 0, -len);
      ctx.quadraticCurveTo(30, -len * 0.6, 0, 0);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(190,110,140,0.5)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
    }
  }
  // 莲台金光
  const lg = ctx.createRadialGradient(cx, by - 150, 20, cx, by - 150, 260);
  lg.addColorStop(0, `rgba(255,240,170,${0.4 + Math.sin(t * 2.2) * 0.1})`);
  lg.addColorStop(1, 'rgba(255,224,140,0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.arc(cx, by - 150, 260, 0, TAU); ctx.fill();

  // 善财童子（红孩儿皈依：合十立于莲台，金箍儿）
  ctx.save();
  ctx.translate(cx, by - 150);
  drawRedBoy(ctx, 0, 0, t, 2.6, false);
  // 头顶金箍儿
  ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(0, -128, 30, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  ctx.fillStyle = '#F2CE6E';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(-22 + i * 22, -150 - Math.abs(i - 1) * 6, 6, 0, TAU); ctx.fill();
  }
  ctx.restore();

  // 天罡刀（莲台四周的刀尖，只余虚影）
  ctx.save();
  ctx.globalAlpha = 0.28 + Math.sin(t * 2) * 0.08;
  ctx.fillStyle = '#DCE8F2';
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI + i * (Math.PI * 2 / 8);
    const px = cx + Math.cos(a) * 200, py = by - 100 + Math.sin(a) * 60;
    ctx.save();
    ctx.translate(px, py); ctx.rotate(a);
    ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(0, -38); ctx.lineTo(8, 0); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // 星屑
  for (let i = 0; i < 28; i++) {
    const ph = (t * 0.4 + i * 0.036) % 1;
    sparkle(ctx, cx - 220 + (i * 67) % 440, by - 40 - ph * 440, 2.8 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'shancai') {
    HY.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  HY.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawShancaiGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：莲台受缚 ---------------- */
function sceneLotus(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A2440');
  g.addColorStop(0.36, '#3E5A7E');
  g.addColorStop(0.68, '#E0C48C');
  g.addColorStop(1, '#141A18');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 祥云层
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = `rgba(255,252,244,${0.18 + (i % 3) * 0.06})`;
    ctx.beginPath();
    ctx.ellipse(140 + i * 190, 300 + (i % 3) * 30 + Math.sin(t * 0.8 + i) * 6, 136, 26, 0, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#26301E';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A4A2C';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 观音（左，立云端，持净瓶柳枝）
  drawGuanyin(ctx, 320, 450, t, 3.0);
  // 观音脚下的祥云
  ctx.fillStyle = 'rgba(255,252,244,0.95)';
  for (const [dx, r] of [[-90, 30], [-40, 42], [20, 46], [80, 36], [130, 26]]) {
    ctx.beginPath(); ctx.arc(320 + dx, 456, r, 0, TAU); ctx.fill();
  }

  // 莲台（右，空着等红孩儿坐）
  const LAY = [[8, 108, 0.34, '#FBD2DE'], [6, 80, 0.46, '#F2A8C0']];
  for (const [n, len, step, col] of LAY) {
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i - (n - 1) / 2) * step;
      ctx.save();
      ctx.translate(720, 470);
      ctx.rotate(a + Math.PI / 2);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-26, -len * 0.6, 0, -len);
      ctx.quadraticCurveTo(26, -len * 0.6, 0, 0);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(190,110,140,0.5)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
    }
  }
  // 红孩儿（莲台上，被天罡刀困住）
  ctx.save();
  ctx.translate(720, 396);
  drawRedBoy(ctx, 0, 0, t, 2.5, false);
  ctx.restore();
  // 天罡刀（一圈刀尖，向上穿出）
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI + i * (Math.PI * 2 / 10);
    const px = 720 + Math.cos(a) * 120, py = 470 + Math.sin(a) * 26;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(a * 0.4 + Math.PI * 0.5 * (i % 2 ? 1 : -1) * 0.1);
    ctx.fillStyle = `rgba(226,238,248,${0.85 + Math.sin(t * 5 + i) * 0.1})`;
    ctx.beginPath();
    ctx.moveTo(-9, 0); ctx.lineTo(0, -66); ctx.lineTo(9, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8AA0B4'; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
  }
  // 观音话泡
  ctx.save();
  ctx.translate(300, 160);
  oRR(ctx, -136, -34, 272, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(60, 30); ctx.lineTo(84, 52); ctx.lineTo(34, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#22384A';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('你这孽畜，连我宝座也敢坐？', 0, -12);
  ctx.fillText('且看这天罡刀！', 0, 12);
  ctx.restore();
  // 红孩儿话泡
  ctx.save();
  ctx.translate(700, 176);
  oRR(ctx, -92, -26, 184, 52, 13, 'rgba(255,240,230,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-30, 22); ctx.lineTo(-54, 44); ctx.lineTo(-8, 22);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,240,230,0.95)'; ctx.fill();
  ctx.fillStyle = '#8A1C1A';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我坐坐又如何！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 30 + ph * 340, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：皈依善财 ---------------- */
function sceneTame(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E3050');
  g.addColorStop(0.32, '#4E7EA6');
  g.addColorStop(0.66, '#F2DEB0');
  g.addColorStop(1, '#161E18');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 紫竹林（背景）
  for (let i = 0; i < 10; i++) {
    const px = 40 + i * 130;
    ctx.strokeStyle = i % 2 ? '#2E5A3E' : '#3A6A48';
    ctx.lineWidth = 16; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(px, 470);
    ctx.quadraticCurveTo(px + Math.sin(t * 0.7 + i) * 16, 300, px + 10, 150);
    ctx.stroke();
    // 竹叶
    for (let k = 0; k < 4; k++) {
      ctx.fillStyle = 'rgba(60,120,80,0.9)';
      ctx.beginPath();
      ctx.ellipse(px + 10 + (k % 2 ? 26 : -2), 180 + k * 40, 26, 8, k % 2 ? 0.4 : -0.4, 0, TAU);
      ctx.fill();
    }
  }
  ctx.fillStyle = '#26301E';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A4A2C';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 观音（中，立莲台）
  drawGuanyin(ctx, 620, 452, t, 3.0);
  ctx.fillStyle = 'rgba(255,252,244,0.95)';
  for (const [dx, r] of [[-90, 30], [-40, 42], [20, 46], [80, 36], [130, 26]]) {
    ctx.beginPath(); ctx.arc(620 + dx, 458, r, 0, TAU); ctx.fill();
  }
  // 红孩儿（右，合十叩拜，头顶金箍）
  ctx.save();
  ctx.translate(790, 470);
  ctx.rotate(-0.24);
  drawRedBoy(ctx, 0, 0, t, 2.5, false);
  ctx.restore();
  ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(780, 348, 30, Math.PI * 1.06, Math.PI * 1.94); ctx.stroke();
  ctx.fillStyle = '#F2CE6E';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(758 + i * 22, 326 - Math.abs(i - 1) * 6, 6, 0, TAU); ctx.fill();
  }

  // 悟空（左，收棒拱手）
  ctx.save();
  ctx.translate(300, 470); ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 金箍儿飞来的金光
  const kg = ctx.createRadialGradient(780, 348, 6, 780, 348, 120);
  kg.addColorStop(0, `rgba(255,240,170,${0.4 + Math.sin(t * 2.6) * 0.12})`);
  kg.addColorStop(1, 'rgba(255,224,140,0)');
  ctx.fillStyle = kg;
  ctx.beginPath(); ctx.arc(780, 348, 120, 0, TAU); ctx.fill();

  // 观音话泡
  ctx.save();
  ctx.translate(600, 150);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 30); ctx.lineTo(64, 52); ctx.lineTo(18, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#22384A';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('你今皈依我佛，做个善财童子', 0, -12);
  ctx.fillText('随我回南海去罢', 0, 12);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.34 + i * 0.045) % 1;
    sparkle(ctx, 40 + (i * 151) % (W - 80), 30 + ph * 340, 2.6 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

export const art = {
  ...HY,
  name: 'shancai',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...HY.scenes,
    lotus: sceneLotus,
    tame: sceneTame,
  },
};
