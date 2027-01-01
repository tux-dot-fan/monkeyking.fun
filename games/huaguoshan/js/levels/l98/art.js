// ============================================================
//  levels/l98/art.js —— 98-1 · 凌云渡（theme: lingyun，基于 l83 rulai 派生）
//  第98回：灵山脚下凌云渡，接引佛祖撑无底船，唐僧脱却凡胎（水上浮尸）；
//          登灵山雷音寺，拜见如来求经
//  终点「凌云渡·无底船」（goalKind: ferry）
//  两幕：无底船 / 雷音寺
// ============================================================
import { art as RL, drawRulai } from '../l83/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 接引佛祖（撑船老僧，现佛光） ---------------- */
export function drawJieyin(ctx, x, y, t, s = 2.3) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 佛光
  for (let i = 0; i < 2; i++) {
    ctx.strokeStyle = `rgba(255,246,190,${0.4 - i * 0.14 + Math.sin(t * 1.6 + i) * 0.08})`;
    ctx.lineWidth = 8 - i * 3;
    ctx.beginPath(); ctx.arc(0, -130, 52 + i * 20, 0, TAU); ctx.stroke();
  }
  // 僧袍（旧褐，袒右肩）
  const rg = ctx.createLinearGradient(0, -112, 0, -8);
  rg.addColorStop(0, '#C8A878'); rg.addColorStop(0.6, '#8A6A44'); rg.addColorStop(1, '#4A3420');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-28, -8); ctx.quadraticCurveTo(-36, -78, -16, -110);
  ctx.lineTo(16, -110); ctx.quadraticCurveTo(36, -78, 28, -8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 袈裟斜披（红金）
  ctx.fillStyle = 'rgba(180,70,50,0.85)';
  ctx.beginPath();
  ctx.moveTo(-26, -98); ctx.lineTo(20, -60); ctx.lineTo(22, -34); ctx.lineTo(-28, -76);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2; ctx.stroke();
  // 头（老僧，光头）
  sph(ctx, 0, -132, 18, 19, '#FFEEDA', '#F6DCC0', '#D0AE90', INK, 2);
  ctx.fillStyle = 'rgba(60,50,44,0.3)';
  for (let i = 0; i < 6; i++) {
    const a = Math.PI * 1.1 + i * 0.2;
    ctx.beginPath(); ctx.arc(Math.cos(a) * 14, -148 + Math.sin(a) * 10, 2, 0, TAU); ctx.fill();
  }
  // 白眉白须
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  for (const sd of [-3, 0, 3]) {
    ctx.beginPath();
    ctx.moveTo(sd, -124); ctx.quadraticCurveTo(sd * 1.6, -104, sd * 0.6, -84);
    ctx.stroke();
  }
  // 眼（慈笑）
  ctx.strokeStyle = '#2A2028'; ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(-8, -136, 5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.arc(8, -136, 5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  // 撑船篙
  ctx.strokeStyle = '#7A5A32'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-46, -110); ctx.lineTo(38, 6);
  ctx.stroke();
  ctx.restore();
}

/* ---------------- 无底船（船底通透，透光） ---------------- */
export function drawFerry(ctx, x, y, t, s = 1.5) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.4) * 3); ctx.scale(s, s);
  // 水波
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.6 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(220,246,255,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 22, 90 + ph * 60, 14 + ph * 10, 0, 0, TAU);
    ctx.stroke();
  }
  // 船身（两端翘起）
  ctx.fillStyle = '#8A6A42';
  ctx.beginPath();
  ctx.moveTo(-100, 0);
  ctx.quadraticCurveTo(-60, 26, 0, 26);
  ctx.quadraticCurveTo(60, 26, 100, 0);
  ctx.quadraticCurveTo(60, 10, 0, 12);
  ctx.quadraticCurveTo(-60, 10, -100, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // **无底**（船底敞口，透出金光/水光）
  const g = ctx.createLinearGradient(0, 12, 0, 44);
  g.addColorStop(0, `rgba(255,246,190,${0.5 + Math.sin(t * 2) * 0.14})`);
  g.addColorStop(1, 'rgba(200,236,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-70, 14); ctx.lineTo(70, 14); ctx.lineTo(96, 44); ctx.lineTo(-96, 44);
  ctx.closePath(); ctx.fill();
  // 船底框（虚线感）
  ctx.strokeStyle = 'rgba(138,106,66,0.7)'; ctx.lineWidth = 3;
  ctx.setLineDash([12, 10]);
  ctx.beginPath(); ctx.moveTo(-92, 40); ctx.lineTo(92, 40); ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

/* ---------------- 凡胎（水上漂浮的肉身） ---------------- */
export function drawOldBody(ctx, x, y, t, s = 1.1) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.8) * 4); ctx.scale(s, s);
  ctx.rotate(Math.sin(t * 1.2) * 0.06);
  // 袈裟（身）
  ctx.fillStyle = '#C84A3A';
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 15, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 双臂（垂在水面）
  ctx.strokeStyle = '#E8C27A'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-12, 4); ctx.lineTo(-2, 18); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(14, 4); ctx.lineTo(24, 18); ctx.stroke();
  // 双腿
  ctx.strokeStyle = '#D8B06A'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(52, 8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(30, 6); ctx.lineTo(50, 16); ctx.stroke();
  // 头（闭目）
  sph(ctx, -38, -2, 14, 14, '#FFEEDA', '#F6DCC0', '#D0AE90', INK, 1.8);
  ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-44, -4); ctx.lineTo(-38, -4);
  ctx.moveTo(-34, -4); ctx.lineTo(-28, -4);
  ctx.stroke();
  // 水波
  ctx.strokeStyle = 'rgba(220,246,255,0.8)'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.ellipse(0, 14, 46 + Math.sin(t * 2) * 4, 8, 0, 0, TAU); ctx.stroke();
  ctx.restore();
}

/* ---------------- 背景：凌云渡（金云 + 灵山在望） ---------------- */
function drawLingyunBg(ctx, t, camX) {
  RL.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(40,54,84,0.5)');
  g.addColorStop(0.5, 'rgba(110,130,170,0.34)');
  g.addColorStop(1, 'rgba(26,36,54,0.58)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 祥云带（视差 0.6，慢飘）
  for (let i = 0; i < 5; i++) {
    const fx = ((i * 300 - camX * 0.6 + t * 16) % (W + 400) + W + 400) % (W + 400) - 200;
    ctx.fillStyle = `rgba(246,250,255,${0.18 + (i % 2) * 0.08})`;
    ctx.beginPath();
    ctx.ellipse(fx, 250 + (i % 3) * 44, 170, 38, 0, 0, TAU);
    ctx.fill();
  }
  // 灵山金顶（远，视差 0.4）
  const ox = ((-camX * 0.4) % 900 + 900) % 900 - 180;
  ctx.save();
  ctx.translate(ox, 0);
  ctx.fillStyle = 'rgba(180,150,70,0.5)';
  ctx.beginPath();
  ctx.moveTo(0, 470); ctx.lineTo(180, 240); ctx.lineTo(360, 200);
  ctx.lineTo(540, 250); ctx.lineTo(720, 470);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

/* ---------------- 终点：凌云渡·无底船（goalKind: ferry） ---------------- */
function drawFerryGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  const gl = ctx.createRadialGradient(cx, by - 260, 40, cx, by - 260, 440);
  gl.addColorStop(0, `rgba(255,248,210,${0.28 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,236,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 640, 920, 700);

  // 灵山
  ctx.fillStyle = '#4A3C1C';
  ctx.beginPath();
  ctx.moveTo(cx - 340, by); ctx.lineTo(cx - 200, by - 240);
  ctx.lineTo(cx - 40, by - 320); ctx.lineTo(cx + 120, by - 250);
  ctx.lineTo(cx + 340, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 江面
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.5 + i * 0.25) % 1;
    ctx.strokeStyle = `rgba(200,240,255,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 300 + i * 60, by - 10 - i * 6);
    ctx.quadraticCurveTo(cx - 150 + i * 60, by - 20 - i * 6, cx + i * 60, by - 10 - i * 6);
    ctx.stroke();
  }
  // 无底船（中）
  drawFerry(ctx, cx - 40, by - 40, t, 1.35);
  // 接引佛祖（左，撑篙）
  drawJieyin(ctx, cx - 180, by - 40, t, 1.5);
  // 凡胎（水上浮，右）
  drawOldBody(ctx, cx + 220, by - 30, t, 1.1);
  // 匾「凌云渡」
  oRR(ctx, cx - 110, by - 380, 220, 48, 6, '#141C2A', '#A8D8F0', 2.8);
  ctx.fillStyle = '#E4F4FF';
  ctx.font = `800 23px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('凌 云 渡', cx, by - 356);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 280 + (i * 61) % 560, by - 30 - ph * 480, 2.8 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'ferry') {
    RL.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  RL.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawFerryGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：无底船 ---------------- */
function sceneFerry(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E2E48');
  g.addColorStop(0.36, '#3A5478');
  g.addColorStop(0.6, '#7AB0CC');
  g.addColorStop(0.82, '#3A5A70');
  g.addColorStop(1, '#12202A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 江面
  ctx.fillStyle = 'rgba(70,130,160,0.9)';
  ctx.fillRect(0, 400, W, 90);
  for (let i = 0; i < 6; i++) {
    const ph = (t * 0.5 + i * 0.17) % 1;
    ctx.strokeStyle = `rgba(230,248,255,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(40 + i * 160, 430 + (i % 3) * 14);
    ctx.quadraticCurveTo(120 + i * 160, 420 + (i % 3) * 14, 200 + i * 160, 430 + (i % 3) * 14);
    ctx.stroke();
  }
  ctx.fillStyle = '#10202A';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2E4A5A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 接引佛祖（中左，撑篙）
  drawJieyin(ctx, 380, 470, t, 1.75);
  // 唐僧（站在船中，先画后画船，使船帮遮住腿脚）
  ctx.save();
  ctx.translate(600, 468); ctx.scale(1.6, 1.6);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 无底船（中，罩住唐僧脚下）
  drawFerry(ctx, 560, 448, t, 1.25);
  // 凡胎（水上浮，右）
  drawOldBody(ctx, 880, 444, t, 1.15);
  // 悟空（左，推师父上船）
  ctx.save();
  ctx.translate(170, 440); ctx.scale(1.9, 1.9);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 接引佛祖话泡
  ctx.save();
  ctx.translate(400, 116);
  oRR(ctx, -160, -34, 320, 68, 14, 'rgba(255,250,232,0.95)', '#8A6A2A', 2.4);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,232,0.95)'; ctx.fill();
  ctx.fillStyle = '#3E2C08';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我这船无底，专渡有缘人', 0, -12);
  ctx.fillText('长老站稳了，莫回头', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(150, 216);
  oRR(ctx, -126, -30, 252, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('师父，快上船！灵山就在眼前', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：雷音寺 ---------------- */
function sceneLeiyin(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#241E38');
  g.addColorStop(0.36, '#4A3A5C');
  g.addColorStop(0.72, '#D8B878');
  g.addColorStop(1, '#141018');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 万道金光
  const gl = ctx.createRadialGradient(500, 300, 40, 500, 300, 420);
  gl.addColorStop(0, `rgba(255,250,210,${0.34 + Math.sin(t * 1.7) * 0.09})`);
  gl.addColorStop(1, 'rgba(255,232,150,0)');
  ctx.fillStyle = gl;
  ctx.beginPath(); ctx.arc(500, 300, 420, 0, TAU); ctx.fill();
  for (let i = 0; i < 14; i++) {
    const a = i * (TAU / 14) + t * 0.12;
    ctx.strokeStyle = `rgba(255,244,190,${0.2 + Math.sin(t * 2 + i) * 0.08})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(500 + Math.cos(a) * 100, 300 + Math.sin(a) * 100);
    ctx.lineTo(500 + Math.cos(a) * 360, 300 + Math.sin(a) * 360);
    ctx.stroke();
  }
  ctx.fillStyle = '#161418';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A3428';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 雷音寺匾
  oRR(ctx, 500 - 130, 130, 260, 50, 6, 'rgba(20,14,8,0.8)', '#E8C45A', 2.8);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('大 雷 音 寺', 500, 155);

  // 如来（中）
  drawRulai(ctx, 500, 470, t, 1.45);
  // 唐僧师徒（左，合十跪拜）
  ctx.save();
  ctx.translate(200, 470); ctx.scale(1.9, 1.9);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 悟空（右下）
  ctx.save();
  ctx.translate(820, 470); ctx.scale(1.9, 1.9);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 如来的话泡
  ctx.save();
  ctx.translate(180, 140);
  oRR(ctx, -150, -32, 300, 64, 13, 'rgba(255,252,236,0.95)', '#C8A040', 2.4);
  ctx.beginPath();
  ctx.moveTo(40, 28); ctx.lineTo(64, 50); ctx.lineTo(20, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,236,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3410';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('你等远来，功德将满，随阿傩去取经', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.38 + i * 0.046) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 340, 2.4 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

export const art = {
  ...RL,
  name: 'lingyun',
  staticTiles: true,
  drawBackground: drawLingyunBg,
  drawEntities,
  scenes: {
    ...RL.scenes,
    ferry: sceneFerry,
    leiyin: sceneLeiyin,
  },
};
