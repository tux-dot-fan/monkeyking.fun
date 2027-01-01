// ============================================================
//  levels/l64/art.js —— 57-1 · 六耳猕猴（theme: liuer，基于 l63 caokou 派生）
//  第57回：假猴王打伤唐僧、抢去行李，在水帘洞念关文
//  终点「真假对峙」（goalKind: twin）
//  两幕：真假对峙 / 假猴王念关文
// ============================================================
import { art as CK } from '../l63/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 假猴王（六耳猕猴）：画法与悟空几乎一样，但两耳异色 + 眼神更凶 ---------------- */
export function drawSixEar(ctx, x, y, t, s = 2.5, flip = false) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  if (flip) ctx.scale(-1, 1);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 1.5) % 1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  // 六耳：两侧各三只耳（可视化差异）
  ctx.fillStyle = '#C89A6A';
  for (const sd of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(sd * (13 + i * 2), -46 + i * 5, 3.4, 4.6, sd * 0.3, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
    }
  }
  ctx.restore();
}

/* ---------------- 真假裂缝（画面中间的分界） ---------------- */
function drawRift(ctx, x, y0, y1, t) {
  ctx.save();
  const k = 0.5 + Math.abs(Math.sin(t * 2.4)) * 0.5;
  // 裂缝光带
  const g = ctx.createLinearGradient(x - 30, 0, x + 30, 0);
  g.addColorStop(0, 'rgba(255,240,170,0)');
  g.addColorStop(0.5, `rgba(255,246,196,${0.34 * k})`);
  g.addColorStop(1, 'rgba(255,240,170,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - 34, y0, 68, y1 - y0);
  // 锯齿裂线
  ctx.strokeStyle = `rgba(255,250,214,${0.7 * k})`;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x, y0);
  for (let yy = y0; yy <= y1; yy += 34) {
    ctx.lineTo(x + ((yy / 34) % 2 ? 16 : -16), yy);
  }
  ctx.stroke();
  // 星屑
  for (let i = 0; i < 10; i++) {
    const ph = (t * 0.6 + i * 0.1) % 1;
    sparkle(ctx, x + Math.sin(i * 2.1 + t * 2) * 40, y0 + ph * (y1 - y0), 2.6 + (i % 3), '#FFF6D0');
  }
  ctx.restore();
}

/* ---------------- 终点：真假对峙（goalKind: twin） ---------------- */
function drawTwinGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  // 对峙金光
  const gl = ctx.createRadialGradient(cx, by - 220, 30, cx, by - 220, 440);
  gl.addColorStop(0, `rgba(255,232,190,${0.28 + Math.sin(t * 1.8) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,200,140,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 640, 920, 680);

  drawRift(ctx, cx, by - 400, by, t);

  // 真悟空（左，朝右）
  ctx.save();
  ctx.translate(cx - 130, by);
  ctx.scale(2.6, 2.6);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 1.5) % 1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 假猴王（右，朝左）
  drawSixEar(ctx, cx + 130, by, t + 0.25, 2.6, true);

  // 交击火花
  ctx.save();
  ctx.translate(cx, by - 250);
  const k = 0.6 + Math.abs(Math.sin(t * 5)) * 0.5;
  ctx.strokeStyle = `rgba(255,246,190,${0.7 * k})`;
  ctx.lineWidth = 7;
  for (let i = 0; i < 6; i++) {
    const a = i * (Math.PI / 3) + t * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 18, Math.sin(a) * 18);
    ctx.lineTo(Math.cos(a) * (54 * k), Math.sin(a) * (54 * k));
    ctx.stroke();
  }
  const sg = ctx.createRadialGradient(0, 0, 4, 0, 0, 90);
  sg.addColorStop(0, `rgba(255,250,210,${0.6 * k})`);
  sg.addColorStop(1, 'rgba(255,230,150,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.arc(0, 0, 90, 0, TAU); ctx.fill();
  ctx.restore();

  // 「真」「假」小牌（一眼看出两侧是谁）
  for (const [tx, label, col] of [[cx - 190, '真', '#8AD8F0'], [cx + 190, '假', '#F0A08A']]) {
    oRR(ctx, tx - 26, by - 430, 52, 44, 8, 'rgba(20,14,10,0.7)', col, 2.4);
    ctx.fillStyle = col;
    ctx.font = `800 26px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(label, tx, by - 407);
  }

  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.42 + i * 0.045) % 1;
    sparkle(ctx, cx - 200 + (i * 61) % 400, by - 30 - ph * 460, 2.6 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'twin') {
    CK.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  CK.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawTwinGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：真假对峙 ---------------- */
function sceneTwin(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A2434');
  g.addColorStop(0.36, '#2E4458');
  g.addColorStop(0.72, '#9CB0B8');
  g.addColorStop(1, '#101820');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 云与山
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = `rgba(236,246,252,${0.14 + (i % 2) * 0.06})`;
    ctx.beginPath();
    ctx.ellipse(120 + i * 240, 190 + (i % 3) * 36 + Math.sin(t * 0.9 + i) * 8, 130, 28, 0, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#2A3640';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3E4C56';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  drawRift(ctx, 640, 230, 470, t);

  // 真悟空（左）
  ctx.save();
  ctx.translate(556, 470); ctx.scale(2.9, 2.9);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 1.5) % 1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 假猴王（右）
  drawSixEar(ctx, 724, 470, t + 0.25, 2.9, true);

  // 交叉的两条金箍棒（在火花处相交）
  for (const sd of [-1, 1]) {
    ctx.save();
    ctx.translate(640, 306);
    ctx.rotate(sd * 0.62);
    ctx.strokeStyle = '#B83A2A'; ctx.lineWidth = 15; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, -120); ctx.lineTo(0, 120); ctx.stroke();
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 17;
    ctx.beginPath(); ctx.moveTo(0, -120); ctx.lineTo(0, -86); ctx.moveTo(0, 120); ctx.lineTo(0, 86); ctx.stroke();
    ctx.restore();
  }
  // 中间火花
  ctx.save();
  ctx.translate(640, 300);
  const k = 0.6 + Math.abs(Math.sin(t * 5)) * 0.5;
  ctx.strokeStyle = `rgba(255,246,190,${0.7 * k})`;
  ctx.lineWidth = 8;
  for (let i = 0; i < 8; i++) {
    const a = i * (Math.PI / 4) + t * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 22, Math.sin(a) * 22);
    ctx.lineTo(Math.cos(a) * (60 * k + 20), Math.sin(a) * (60 * k + 20));
    ctx.stroke();
  }
  const sg = ctx.createRadialGradient(0, 0, 4, 0, 0, 96);
  sg.addColorStop(0, `rgba(255,250,214,${0.7 * k})`);
  sg.addColorStop(1, 'rgba(255,228,150,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.arc(0, 0, 96, 0, TAU); ctx.fill();
  ctx.restore();


  // 「真」「假」标牌
  for (const [tx, label, col] of [[556, '真', '#8AD8F0'], [724, '假', '#F0A08A']]) {
    oRR(ctx, tx - 26, 268, 52, 44, 8, 'rgba(20,14,10,0.7)', col, 2.4);
    ctx.fillStyle = col;
    ctx.font = `800 26px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(label, tx, 291);
  }

  // 真悟空话泡
  ctx.save();
  ctx.translate(300, 196);
  oRR(ctx, -120, -30, 240, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('你是哪来的妖精，敢变我模样！', 0, -1);
  ctx.restore();
  // 假猴王话泡
  ctx.save();
  ctx.translate(930, 196);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,244,236,0.95)', '#8A3A2A', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,244,236,0.95)'; ctx.fill();
  ctx.fillStyle = '#6A2418';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('我才是真悟空！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：假猴王念关文 ---------------- */
function sceneLiuer(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#12202A');
  g.addColorStop(0.36, '#1E3A48');
  g.addColorStop(0.72, '#4A6A70');
  g.addColorStop(1, '#0A1418');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 水帘（瀑布幕）
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = `rgba(210,240,250,${0.12 + (i % 2) * 0.06})`;
    ctx.fillRect(120 + i * 260, 60, 90, 410);
  }
  // 水帘的流线
  ctx.strokeStyle = 'rgba(230,246,252,0.3)'; ctx.lineWidth = 3;
  for (let i = 0; i < 16; i++) {
    const lx = 80 + i * 74;
    const off = (t * 120 + i * 30) % 60;
    ctx.beginPath();
    ctx.moveTo(lx, 60 + off);
    ctx.lineTo(lx, 240 + off);
    ctx.stroke();
  }
  ctx.fillStyle = '#1A2C34';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2E4650';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 石座（宝座）
  ctx.fillStyle = '#4A5A60';
  ctx.fillRect(470, 350, 300, 120);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.strokeRect(470, 350, 300, 120);
  ctx.fillStyle = '#5E7078';
  ctx.fillRect(440, 336, 360, 22);
  ctx.strokeRect(440, 336, 360, 22);

  // 假猴王（坐石座，念关文）
  ctx.save();
  ctx.translate(620, 344);
  ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 六耳标记
  ctx.save();
  ctx.translate(620, 344); ctx.scale(2.5, 2.5);
  ctx.fillStyle = '#C89A6A';
  for (const sd of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(sd * (13 + i * 2), -46 + i * 5, 3.4, 4.6, sd * 0.3, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
    }
  }
  ctx.restore();

  // 手中的关文（长卷）
  ctx.save();
  ctx.translate(700, 330);
  ctx.rotate(-0.12);
  ctx.fillStyle = '#F2E6C0';
  ctx.fillRect(0, -30, 150, 72);
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 3; ctx.strokeRect(0, -30, 150, 72);
  ctx.strokeStyle = 'rgba(90,70,40,0.6)'; ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(14 + i * 26, -20); ctx.lineTo(14 + i * 26, 32); ctx.stroke();
  }
  ctx.restore();

  // 抢来的行李（包袱，散在地上）
  for (const [bx, col] of [[330, '#B8642A'], [400, '#8A6A3A']]) {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(bx, 452, 44, 26, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  }

  // 假猴王话泡
  ctx.save();
  ctx.translate(320, 168);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,244,236,0.95)', '#8A3A2A', 2.4);
  ctx.beginPath();
  ctx.moveTo(60, 30); ctx.lineTo(84, 52); ctx.lineTo(36, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,244,236,0.95)'; ctx.fill();
  ctx.fillStyle = '#6A2418';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('关文在此，我自去西天取经！', 0, -12);
  ctx.fillText('谁耐烦伺候那唐僧！', 0, 12);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#DCF0FF' : '#FFFFFF');
  }
}

export const art = {
  ...CK,
  name: 'liuer',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...CK.scenes,
    twin: sceneTwin,
    liuer: sceneLiuer,
  },
};
