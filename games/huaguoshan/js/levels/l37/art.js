// ============================================================
//  levels/l37/art.js —— 35-1 · 莲花洞降妖（theme: lianhua2，基于 l36 yalong 派生）
//  第35回：悟空变「者行孙」骗宝贝，反用幌金绳捆银角、葫芦装银角；老君现形收宝
//  终点「莲花洞」（goalKind: lotus）
//  两幕：变名骗宝 / 老君收宝
// ============================================================
import { art as YL, drawOldFox } from '../l36/art.js';
import { drawSilverHorn, drawGoldHorn } from '../l34/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';

/* ---------------- 太上老君 ---------------- */
export function drawLaojun(ctx, x, y, t, s = 2.8) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 1.0);
  // 八卦道袍（白 + 灰蓝 + 太极图）
  const rg = ctx.createLinearGradient(-18, -50, 18, 0);
  rg.addColorStop(0, '#F6F6F0'); rg.addColorStop(0.55, '#D6DCE0'); rg.addColorStop(1, '#9AA6AE');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-19, 0); ctx.quadraticCurveTo(-22, -38, -10, -50);
  ctx.lineTo(10, -50); ctx.quadraticCurveTo(22, -38, 19, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 太极
  ctx.fillStyle = '#2E3440';
  ctx.beginPath(); ctx.arc(0, -28, 8, 0, TAU); ctx.fill();
  ctx.fillStyle = '#F6F6F0';
  ctx.beginPath(); ctx.arc(0, -28, 8, -Math.PI / 2, Math.PI / 2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -32, 2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2E3440';
  ctx.beginPath(); ctx.arc(0, -24, 2, 0, TAU); ctx.fill();
  // 头（长寿白面）
  sph(ctx, 0, -62, 10.4, 10.8, '#FBF2E4', '#EEDCC4', '#CFB89E', INK, 1.5);
  // 白眉 + 白须（长）
  ctx.strokeStyle = '#F4F4F0'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-8, -68); ctx.quadraticCurveTo(-4, -72, -1, -68);
  ctx.moveTo(8, -68); ctx.quadraticCurveTo(4, -72, 1, -68);
  ctx.stroke();
  ctx.fillStyle = '#F4F4F0';
  ctx.beginPath();
  ctx.moveTo(-9, -56); ctx.quadraticCurveTo(-10, -34, 0, -22);
  ctx.quadraticCurveTo(10, -34, 9, -56);
  ctx.quadraticCurveTo(0, -52, -9, -56);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(190,190,180,0.7)'; ctx.lineWidth = 1.1; ctx.stroke();
  // 眼（慈和）
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-4, -63, 1.5, 0, TAU); ctx.arc(4, -63, 1.5, 0, TAU); ctx.fill();
  // 道冠 + 金簪
  ctx.fillStyle = '#4A5A7A';
  ctx.beginPath();
  ctx.moveTo(-11, -74); ctx.quadraticCurveTo(0, -92, 11, -74);
  ctx.lineTo(9, -70); ctx.lineTo(-9, -70); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(-13, -76); ctx.lineTo(13, -76); ctx.stroke();
  // 手中拂尘 + 宝（扇）
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(18, -18); ctx.lineTo(26, -56); ctx.stroke();
  ctx.strokeStyle = '#F6F6F0'; ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(26, -56);
    ctx.quadraticCurveTo(30 + i * 3, -40, 22 + i * 4, -30);
    ctx.stroke();
  }
  // 金光（老君周身）
  const gl = ctx.createRadialGradient(0, -50, 6, 0, -50, 86);
  gl.addColorStop(0, `rgba(255,244,200,${0.3 + Math.sin(t * 1.8) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,230,160,0)');
  ctx.fillStyle = gl;
  ctx.beginPath(); ctx.arc(0, -50, 86, 0, TAU); ctx.fill();
  ctx.restore();
}

/* 莲花（洞名所本） */
export function drawLotus(ctx, x, y, t, s = 1, col = '#F2A8C0') {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  for (let ring = 0; ring < 2; ring++) {
    const n = ring ? 6 : 8;
    const len = ring ? 40 : 58;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI * 0.5 + (i - (n - 1) / 2) * (ring ? 0.42 : 0.36) + Math.sin(t * 1.2 + i) * 0.03;
      ctx.save();
      ctx.rotate(a + Math.PI * 0.5);
      ctx.fillStyle = ring ? col : '#FBD2DE';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-13, -len * 0.6, 0, -len);
      ctx.quadraticCurveTo(13, -len * 0.6, 0, 0);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(190,110,140,0.55)'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.restore();
    }
  }
  // 莲蓬
  ctx.fillStyle = '#F2D26A';
  ctx.beginPath(); ctx.ellipse(0, -4, 15, 7, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#C8A02A';
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath(); ctx.arc(i * 8, -4, 2.2, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 终点：莲花洞（goalKind: lotus） ---------------- */
function drawLotusGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 400 || x + w < -400) return;
  const cx = x + w / 2, by = y + h;

  // 洞（莲花洞）
  ctx.fillStyle = '#0A1012';
  ctx.beginPath(); ctx.ellipse(cx, by - 130, 120, 140, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#3A4A4A'; ctx.lineWidth = 10; ctx.stroke();
  // 洞内的金光（宝贝都在里面）
  const ig = ctx.createRadialGradient(cx, by - 110, 10, cx, by - 110, 150);
  ig.addColorStop(0, `rgba(255,230,150,${0.34 + Math.sin(t * 2) * 0.1})`);
  ig.addColorStop(1, 'rgba(255,200,90,0)');
  ctx.fillStyle = ig;
  ctx.beginPath(); ctx.ellipse(cx, by - 110, 116, 136, 0, 0, TAU); ctx.fill();

  // 匾「莲花洞」
  oRR(ctx, cx - 84, by - 320, 168, 48, 6, '#12160F', '#E8C45A', 3);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 26px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('莲 花 洞', cx, by - 296);

  // 洞前大莲花（开在洞口两侧）
  drawLotus(ctx, cx - 190, by, t, 1.5, '#E88AA8');
  drawLotus(ctx, cx + 190, by, t, 1.5, '#E88AA8');
  drawLotus(ctx, cx, by, t, 1.1, '#F2A8C0');

  // 洞顶飘出的妖气（散了）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.4 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(180,210,220,${0.34 * (1 - ph)})`;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(cx - 40 + i * 40, by - 280);
    ctx.quadraticCurveTo(cx - 20 + i * 40, by - 330 - ph * 40, cx - 60 + i * 40, by - 370 - ph * 40);
    ctx.stroke();
  }
  // 水中莲叶
  ctx.fillStyle = 'rgba(80,150,96,0.9)';
  for (const [dx, rx] of [[-260, 52], [250, 48], [-120, 40], [140, 42]]) {
    ctx.beginPath(); ctx.ellipse(cx + dx, by + 10, rx, 12, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(40,90,50,0.7)'; ctx.lineWidth = 1.6; ctx.stroke();
  }
  // 星屑
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.4 + i * 0.05) % 1;
    sparkle(ctx, cx - 180 + (i * 53) % 360, by - 60 - ph * 340, 2.6 + (i % 3), i % 2 ? '#FFF0C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'lotus') {
    YL.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  YL.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 400 || e.x > cam + W + 400) continue;
    drawLotusGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：变名骗宝 ---------------- */
function sceneSwitch(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#101A22');
  g.addColorStop(0.36, '#2A3A44');
  g.addColorStop(0.68, '#586660');
  g.addColorStop(1, '#0C1210');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#141C1A';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#28342E';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 银角（右，举葫芦疑惑）
  drawSilverHorn(ctx, 720, 470, t, 2.8);
  // 悟空（左，抱手立着，装作外来的「者行孙」）
  ctx.save();
  ctx.translate(340, 470);
  ctx.scale(2.7, 2.7);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 悟空的假名话泡
  ctx.save();
  ctx.translate(310, 190);
  oRR(ctx, -122, -34, 244, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(60, 30); ctx.lineTo(84, 52); ctx.lineTo(34, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 17px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('俺乃孙行者的兄弟', 0, -12);
  ctx.fillText('者行孙！', 0, 14);
  ctx.restore();
  // 银角的回话
  ctx.save();
  ctx.translate(680, 176);
  oRR(ctx, -110, -28, 220, 56, 13, 'rgba(248,254,255,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 24); ctx.lineTo(-64, 46); ctx.lineTo(-18, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(248,254,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#1A4A5A';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('既是孙行者之弟，也拿！', 0, -2);
  ctx.restore();

  // 葫芦放光 + 吸力线
  const bg = ctx.createRadialGradient(672, 388, 8, 672, 388, 140);
  bg.addColorStop(0, `rgba(255,150,110,${0.46 + Math.sin(t * 4) * 0.18})`);
  bg.addColorStop(1, 'rgba(220,80,60,0)');
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.arc(672, 388, 140, 0, TAU); ctx.fill();
  for (let i = 0; i < 4; i++) {
    const ph = (t * 1.2 + i * 0.25) % 1;
    ctx.strokeStyle = `rgba(255,170,120,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(420 + ph * 160, 396 - i * 10 + Math.sin(t * 4 + i) * 8);
    ctx.quadraticCurveTo(520 + ph * 90, 384, 620, 388);
    ctx.stroke();
  }

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 141) % (W - 80), 40 + ph * 340, 2.4 + (i % 3), i % 2 ? '#FFE2D0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：老君收宝 ---------------- */
function sceneMaster(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#20304A');
  g.addColorStop(0.34, '#4E6A8E');
  g.addColorStop(0.68, '#F0DCB0');
  g.addColorStop(1, '#1A2218');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 祥云（层层）
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = `rgba(255,252,244,${0.2 + (i % 3) * 0.06})`;
    ctx.beginPath();
    ctx.ellipse(120 + i * 190, 300 + (i % 3) * 34 + Math.sin(t * 0.8 + i) * 6, 130, 26, 0, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#26301E';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A4A2C';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 太上老君（中，立云端，拂尘一扫）
  drawLaojun(ctx, 520, 470, t, 3.0);
  // 老君脚下的祥云托
  ctx.fillStyle = 'rgba(255,252,244,0.95)';
  for (const [dx, r] of [[-90, 30], [-40, 40], [20, 44], [80, 34], [130, 26]]) {
    ctx.beginPath(); ctx.arc(520 + dx, 474, r, 0, TAU); ctx.fill();
  }

  // 金角（左，跪地磕头）
  ctx.save();
  ctx.translate(250, 470); ctx.rotate(0.5); ctx.scale(2.2, 2.2);
  ctx.restore();
  ctx.save();
  ctx.translate(240, 486);
  ctx.rotate(0.46);
  drawGoldHorn(ctx, 0, 0, t, 2.2);
  ctx.restore();
  // 银角（右，跪地）
  ctx.save();
  ctx.translate(800, 486);
  ctx.rotate(-0.46);
  drawSilverHorn(ctx, 0, 0, t, 2.2);
  ctx.restore();

  // 老君的话泡
  ctx.save();
  ctx.translate(520, 180);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 30); ctx.lineTo(-64, 52); ctx.lineTo(-18, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#3A2A10';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这两个是我的看炉童子', 0, -12);
  ctx.fillText('大圣，看我面上饶了他们罢', 0, 12);
  ctx.restore();

  // 飞起的宝贝（葫芦、玉瓶、绳、扇，化作流光飞向老君）
  const items = [['葫芦', 200, 300, '#C8362E'], ['玉瓶', 320, 250, '#EAF6F2'], ['金绳', 660, 250, '#F2CE6E'], ['芭蕉扇', 780, 300, '#6EBE5A']];
  for (const [name, ix, iy, col] of items) {
    const ph = (t * 0.55) % 1;
    const fx = ix + (520 - ix) * ph;
    const fy = iy + (330 - iy) * ph - Math.sin(ph * Math.PI) * 40;
    ctx.save();
    ctx.globalAlpha = 0.85 * (1 - ph * 0.5);
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(fx, fy, 14, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 11px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(name.slice(0, 1), fx, fy);
    ctx.restore();
  }

  ctx.restore();

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 139) % (W - 80), 30 + ph * 340, 2.6 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

export const art = {
  ...YL,
  name: 'lianhua2',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...YL.scenes,
    switch: sceneSwitch,
    master: sceneMaster,
  },
};
