// ============================================================
//  levels/l34/art.js —— 32-2 · 莲花洞（theme: lianhua，基于 l27 heisong 派生）
//  第33回：银角大王持紫金红葫芦，叫名吸人；终点「紫金红葫芦」（goalKind: gourd）
//  两幕：银角叫名 / 悟空被收·变虫脱身
// ============================================================
import { art as HS } from '../l27/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 银角大王 ---------------- */
export function drawSilverHorn(ctx, x, y, t, s = 2.8, noGourd = false) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.5) * 1.1);
  // 银甲（冷银 + 青缘）
  const rg = ctx.createLinearGradient(-16, -52, 16, 0);
  rg.addColorStop(0, '#E4ECF4'); rg.addColorStop(0.5, '#A8B8C8'); rg.addColorStop(1, '#5E6E80');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-18, 0); ctx.quadraticCurveTo(-21, -38, -9, -52);
  ctx.lineTo(9, -52); ctx.quadraticCurveTo(21, -38, 18, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 胸镜 + 腰带
  ctx.fillStyle = '#8AE0F0';
  ctx.beginPath(); ctx.arc(0, -30, 8, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#2A5A6A'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#2E7A8A';
  ctx.fillRect(-19, -18, 38, 6);
  // 头（白面 + 青纹）
  sph(ctx, 0, -62, 11, 11.4, '#EAF2F8', '#D2E0EC', '#AEBECC', INK, 1.6);
  // 银角（一对，短而粗 —— 银角大王）
  for (const sd of [-1, 1]) {
    const g = ctx.createLinearGradient(sd * 6, -74, sd * 16, -96);
    g.addColorStop(0, '#F4FAFF'); g.addColorStop(1, '#9AB0C4');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(sd * 7, -72);
    ctx.quadraticCurveTo(sd * 14, -88, sd * 10, -98);
    ctx.quadraticCurveTo(sd * 4, -88, sd * 1, -72);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5A6A7A'; ctx.lineWidth = 1.3; ctx.stroke();
  }
  // 尖耳
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#D2E0EC';
    ctx.beginPath();
    ctx.moveTo(sd * 10, -64); ctx.lineTo(sd * 22, -72); ctx.lineTo(sd * 11, -56);
    ctx.closePath(); ctx.fill();
  }
  // 青纹（额上）
  ctx.strokeStyle = '#3A8A9A'; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-6, -70); ctx.quadraticCurveTo(0, -64, 6, -70);
  ctx.stroke();
  // 眼（冷青）
  ctx.fillStyle = '#5AD8F0';
  ctx.beginPath(); ctx.ellipse(-4.4, -64, 2.8, 2.2, 0, 0, TAU); ctx.ellipse(4.4, -64, 2.8, 2.2, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#18404A';
  ctx.beginPath(); ctx.arc(-4.4, -64, 1.2, 0, TAU); ctx.arc(4.4, -64, 1.2, 0, TAU); ctx.fill();
  // 紫金红葫芦（标志宝贝）
  if (!noGourd) {
  ctx.save();
  ctx.translate(24, -32);
  ctx.rotate(0.2 + Math.sin(t * 1.4) * 0.06);
  const gg = ctx.createLinearGradient(-12, -30, 12, 30);
  gg.addColorStop(0, '#C8382E'); gg.addColorStop(0.55, '#8E2420'); gg.addColorStop(1, '#5A1614');
  ctx.fillStyle = gg;
  ctx.beginPath();
  ctx.ellipse(0, -12, 10, 12, 0, 0, TAU); ctx.fill();   // 上球
  ctx.beginPath();
  ctx.ellipse(0, 12, 15, 17, 0, 0, TAU); ctx.fill();    // 下球
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 金箍 + 葫芦口
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(-9, -1); ctx.lineTo(9, -1); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-4, -28, 8, 6);
  // 高光
  ctx.fillStyle = 'rgba(255,220,190,0.5)';
  ctx.beginPath(); ctx.ellipse(-5, 8, 3.4, 6, -0.4, 0, TAU); ctx.fill();
  ctx.restore();
  }
  ctx.restore();
}

/* ---------------- 金角大王（l35 复用） ---------------- */
export function drawGoldHorn(ctx, x, y, t, s = 2.8, noFan = false) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.5) * 1.1);
  const rg = ctx.createLinearGradient(-18, -54, 18, 0);
  rg.addColorStop(0, '#F2D874'); rg.addColorStop(0.5, '#C89A30'); rg.addColorStop(1, '#7E5A14');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-19, 0); ctx.quadraticCurveTo(-22, -40, -10, -54);
  ctx.lineTo(10, -54); ctx.quadraticCurveTo(22, -40, 19, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 红带 + 胸镜
  ctx.fillStyle = '#C8362E';
  ctx.fillRect(-20, -18, 40, 6);
  ctx.fillStyle = '#F4E2A0';
  ctx.beginPath(); ctx.arc(0, -32, 8, 0, TAU); ctx.fill();
  // 头
  sph(ctx, 0, -64, 11.4, 11.8, '#E4BE8A', '#CE9E64', '#A87C46', INK, 1.6);
  // 金角（一对，长而弯）
  for (const sd of [-1, 1]) {
    const g = ctx.createLinearGradient(sd * 6, -76, sd * 20, -104);
    g.addColorStop(0, '#FFF2C0'); g.addColorStop(1, '#C89A20');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(sd * 7, -74);
    ctx.quadraticCurveTo(sd * 18, -92, sd * 12, -106);
    ctx.quadraticCurveTo(sd * 4, -92, sd * 1, -74);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.3; ctx.stroke();
  }
  // 红须
  ctx.fillStyle = '#B83028';
  ctx.beginPath();
  ctx.moveTo(-9, -56); ctx.quadraticCurveTo(-11, -30, 0, -22);
  ctx.quadraticCurveTo(11, -30, 9, -56);
  ctx.quadraticCurveTo(0, -52, -9, -56);
  ctx.closePath(); ctx.fill();
  // 眼（金）
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.ellipse(-4.4, -66, 2.8, 2.2, 0, 0, TAU); ctx.ellipse(4.4, -66, 2.8, 2.2, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#5A3A10';
  ctx.beginPath(); ctx.arc(-4.4, -66, 1.2, 0, TAU); ctx.arc(4.4, -66, 1.2, 0, TAU); ctx.fill();
  // 芭蕉扇（扛在肩上，l36 也会用到）
  if (!noFan) {
  ctx.save();
  ctx.translate(28, -34);
  ctx.rotate(-0.3 + Math.sin(t * 1.2) * 0.05);
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 24); ctx.lineTo(0, -6); ctx.stroke();
  const lg = ctx.createRadialGradient(0, -34, 4, 0, -34, 34);
  lg.addColorStop(0, '#8ED46A'); lg.addColorStop(1, '#3E8A3A');
  ctx.fillStyle = lg;
  ctx.beginPath();
  ctx.ellipse(0, -32, 22, 26, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#2A5A22'; ctx.lineWidth = 1.6; ctx.stroke();
  // 扇骨
  ctx.strokeStyle = 'rgba(30,70,26,0.6)'; ctx.lineWidth = 1.4;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(i * 9, -54); ctx.stroke();
  }
  ctx.restore();
  }
  ctx.restore();
}

/* ---------------- 终点：紫金红葫芦（goalKind: gourd） ---------------- */
function drawGourdGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 340 || x + w < -340) return;
  const cx = x + w / 2, by = y + h;

  // 妖气光柱（紫金）
  const gl = ctx.createLinearGradient(0, by - 380, 0, by);
  gl.addColorStop(0, 'rgba(200,60,60,0)');
  gl.addColorStop(0.6, `rgba(220,90,60,${0.26 + Math.sin(t * 2.6) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,180,90,0.42)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 110, by - 380, 220, 380);

  // 巨大葫芦（悬空，缓缓转）
  const bob = Math.sin(t * 1.5) * 8;
  ctx.save();
  ctx.translate(cx, by - 190 + bob);
  ctx.rotate(Math.sin(t * 0.9) * 0.08);
  const gg = ctx.createLinearGradient(-60, -84, 60, 90);
  gg.addColorStop(0, '#E04A38'); gg.addColorStop(0.45, '#A82A24'); gg.addColorStop(1, '#5E1512');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.ellipse(0, -46, 52, 60, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 46, 74, 78, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 金箍
  ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(-46, 0); ctx.quadraticCurveTo(0, 12, 46, 0); ctx.stroke();
  // 葫芦口 + 塞
  ctx.fillStyle = '#F2CE6E';
  ctx.fillRect(-18, -116, 36, 16);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.strokeRect(-18, -116, 36, 16);
  ctx.fillStyle = '#6A4A2A';
  ctx.beginPath(); ctx.ellipse(0, -124, 14, 8, 0, 0, TAU); ctx.fill();
  // 表面金字「紫金红葫芦」
  ctx.fillStyle = 'rgba(255,238,190,0.95)';
  ctx.font = `800 26px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('紫金', 0, 26);
  ctx.fillText('红葫芦', 0, 56);
  // 高光
  ctx.fillStyle = 'rgba(255,220,190,0.42)';
  ctx.beginPath(); ctx.ellipse(-30, 30, 14, 26, -0.4, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-20, -56, 9, 16, -0.4, 0, TAU); ctx.fill();
  ctx.restore();

  // 吸气漩涡（旋转的线）
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.9 + i * 0.25) % 1;
    ctx.strokeStyle = `rgba(255,190,140,${0.45 * (1 - ph)})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(cx, by - 130, 40 + ph * 130, 16 + ph * 52, 0, 0, Math.PI * 1.6);
    ctx.stroke();
  }
  // 被吸进去的身影（虚影）
  ctx.save();
  ctx.globalAlpha = 0.34 + Math.sin(t * 3) * 0.1;
  ctx.translate(cx, by - 70 - Math.sin(t * 2) * 10);
  ctx.scale(1.6, 1.6);
  const pm = pose({ animT: t, onGround: false, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 星屑
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.4 + i * 0.0625) % 1;
    sparkle(ctx, cx - 100 + (i * 37) % 200, by - 30 - ph * 300, 2.6 + (i % 3), i % 2 ? '#FFE2C0' : '#FFC080');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'gourd') {
    HS.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  HS.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 340 || e.x > cam + W + 340) continue;
    drawGourdGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：银角叫名 ---------------- */
/* 名牌 / 气泡 */
function namePlate34(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(16,22,26,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble34(ctx, x, y, lines2, tailX, fs) {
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
  ctx.fillStyle = 'rgba(255,248,240,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(130,80,50,0.75)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,248,240,0.94)'; ctx.fill();
  ctx.fillStyle = '#3A1A12';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 莲花洞前底景 */
function caveFront34(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#141C2C');
  g.addColorStop(0.36, '#2E3E52');
  g.addColorStop(0.68, '#5A6470');
  g.addColorStop(1, '#10161A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 山影
  ctx.fillStyle = 'rgba(20,28,38,0.92)';
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.quadraticCurveTo(240, 236, 480, 332);
  ctx.quadraticCurveTo(720, 244, W, 336);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  // 洞口（莲花洞）
  ctx.fillStyle = '#0C1216';
  ctx.beginPath();
  ctx.moveTo(760, 424); ctx.quadraticCurveTo(772, 300, 856, 276);
  ctx.quadraticCurveTo(944, 300, 956, 424);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(60,74,86,0.9)'; ctx.lineWidth = 4; ctx.stroke();
  // 地面
  ctx.fillStyle = '#161E22';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#2A343A';
  ctx.fillRect(0, 424, W, 5);
  ctx.strokeStyle = 'rgba(90,104,96,0.5)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 18; i++) {
    const gx = 20 + i * 56 + (i % 3) * 8;
    ctx.beginPath();
    ctx.moveTo(gx, 428);
    ctx.quadraticCurveTo(gx + 3, 418, gx + (i % 2 ? 8 : -6), 410 + (i % 3) * 3);
    ctx.stroke();
  }
}

/* ---------------- 序幕：银角叫名 · 悟空应声 ---------------- */
function sceneCall(ctx, t, prog) {
  caveFront34(ctx, t);
  namePlate34(ctx, 856, 250, '莲花洞', 'LOTUS CAVE', 11);

  /* ---- 银角大王（右，捧葫芦叫名） ---- */
  drawSilverHorn(ctx, 620, 424, t, 1.98);
  namePlate34(ctx, 620, 236, '银角大王 · 捧紫金红葫芦', 'SILVER-HORN FIEND', 12);
  // 葫芦口的红光（紫金红葫芦）
  const gx = 620 + 24 * 1.98, gy = 424 - 32 * 1.98;
  const glow = ctx.createRadialGradient(gx, gy, 4, gx, gy, 110);
  glow.addColorStop(0, `rgba(255,150,110,${0.55 + Math.sin(t * 4) * 0.18})`);
  glow.addColorStop(1, 'rgba(220,80,60,0)');
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(gx, gy, 110, 0, TAU); ctx.fill();

  /* ---- 吸力流线（葫芦口 → 悟空） ---- */
  for (let i = 0; i < 6; i++) {
    const ph = (t * 1.1 + i * 0.18) % 1;
    ctx.strokeStyle = `rgba(255,170,120,${0.55 * (1 - ph)})`;
    ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(520 + ph * 0, 380 - i * 12 + Math.sin(t * 4 + i) * 6);
    ctx.lineTo(600 - ph * 60, 372 - i * 8);
    ctx.stroke();
  }
  // 吸力弧线（自悟空向葫芦收）
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.9 + i * 0.25) % 1;
    ctx.strokeStyle = `rgba(255,190,140,${0.45 * (1 - ph)})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(560, 350, 90 - ph * 40, Math.PI * 0.72, Math.PI * 1.24);
    ctx.stroke();
  }

  /* ---- 悟空（左，被吸得前倾、脚离地） ---- */
  ctx.save();
  ctx.translate(300 + Math.sin(t * 3) * 10, 404 - Math.abs(Math.sin(t * 2.2)) * 10);
  ctx.rotate(0.24);
  ctx.scale(1.74, 1.74);
  const pm = pose({ animT: t, onGround: false, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  pm.blink = 0;
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate34(ctx, 282, 250, '孙悟空 · 被吸住', 'WUKONG, PULLED IN', 12);
  // 脱手的金箍棒
  ctx.save();
  ctx.translate(180, 412);
  ctx.rotate(-0.5);
  ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-56, 0); ctx.lineTo(56, 0); ctx.stroke();
  ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 4.8;
  ctx.beginPath(); ctx.moveTo(-54, 0); ctx.lineTo(54, 0); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-62, -7, 12, 14); ctx.fillRect(50, -7, 12, 14);
  ctx.restore();

  /* ---- 银角的叫名（大字）+ 悟空应声 ---- */
  ctx.save();
  ctx.translate(636, 320);
  ctx.rotate(-0.04);
  ctx.fillStyle = 'rgba(255,240,225,0.96)';
  ctx.font = `800 30px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.strokeStyle = 'rgba(120,30,20,0.9)'; ctx.lineWidth = 5;
  ctx.strokeText(getLang() === 'zh' ? '孙行者！' : 'SUN XINGZHE!', 0, 0);
  ctx.fillText(getLang() === 'zh' ? '孙行者！' : 'SUN XINGZHE!', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  bubble34(ctx, 170, 196, getLang() === 'zh'
    ? ['应了一声 —', '「我老孙在此！」']
    : ['He answers —', '“Here I am!”'], 282, 11);
  // 应声波纹（自悟空口边）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.3 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(255,232,180,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.arc(320, 330, 16 + ph * 46, -0.8, 0.8);
    ctx.stroke();
  }

  /* ---- 题板 ---- */
  ctx.save();
  ctx.translate(430, 188);
  oRR(ctx, -186, -15, 372, 30, 5, 'rgba(14,18,22,0.86)', '#E8C45A', 1.6);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh'
    ? '「孙行者！」—「应声者入！」一叫一应，便被收去'
    : '“SUN XINGZHE!” — answer once, and in you go', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 妖云絮 + 星 ---- */
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 141) % (W - 80), 190 + ph * 220, 2.4 + (i % 3), i % 2 ? '#FFE2D0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：贴符封口 · 变虫脱身 ---------------- */
function sceneSwallow(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#101822');
  g.addColorStop(0.36, '#283648');
  g.addColorStop(0.68, '#4A5662');
  g.addColorStop(1, '#0E1418');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远处洞口
  ctx.fillStyle = '#0A1014';
  ctx.beginPath();
  ctx.moveTo(790, 400); ctx.quadraticCurveTo(802, 296, 872, 276);
  ctx.quadraticCurveTo(944, 296, 954, 400);
  ctx.closePath(); ctx.fill();
  // 地面
  ctx.fillStyle = '#141C20';
  ctx.fillRect(0, 400, W, H - 400);
  ctx.fillStyle = '#28323A';
  ctx.fillRect(0, 400, W, 6);

  /* ---- 银角（左，捧葫芦庆功） ---- */
  drawSilverHorn(ctx, 214, 400, t, 1.84);
  namePlate34(ctx, 214, 262, '银角大王 · 只当得手', 'SILVER-HORN, WELL PLEASED', 12);
  // 他那只葫芦上贴的符 + 封口红光
  const gx = 214 + 24 * 1.84, gy = 400 - 34 * 1.84;
  ctx.save();
  ctx.translate(gx, gy - 26);
  ctx.rotate(-0.1);
  oRR(ctx, -11, -18, 22, 34, 3, '#F6E6B0', '#B8742E', 1.8);
  ctx.fillStyle = '#8A2A20';
  ctx.font = `700 12px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '镇' : 'SEAL', 0, -7);
  if (getLang() === 'zh') ctx.fillText('封', 0, 8);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  const glow = ctx.createRadialGradient(gx, gy, 4, gx, gy, 90);
  glow.addColorStop(0, `rgba(255,140,100,${0.5 + Math.sin(t * 4) * 0.16})`);
  glow.addColorStop(1, 'rgba(220,80,60,0)');
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(gx, gy, 90, 0, TAU); ctx.fill();
  bubble34(ctx, 268, 200, getLang() === 'zh'
    ? ['这遭拿住了！', '回洞庆功去！']
    : ['Got him at last!', 'Back to the cave to celebrate!'], 214, 12);

  /* ---- 葫芦（放大示意：口沿缝隙 + 悟空变小虫爬出） ---- */
  ctx.save();
  ctx.translate(500, 286);
  ctx.rotate(0.08 + Math.sin(t * 1.4) * 0.03);
  const gg = ctx.createLinearGradient(-30, -40, 30, 44);
  gg.addColorStop(0, '#E04A38'); gg.addColorStop(0.5, '#A82A24'); gg.addColorStop(1, '#5E1512');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.ellipse(0, -26, 26, 30, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 24, 38, 40, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 金箍
  ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-24, 0); ctx.quadraticCurveTo(0, 6, 24, 0); ctx.stroke();
  // 口沿（留一线缝）
  ctx.fillStyle = '#F2CE6E';
  ctx.fillRect(-13, -58, 26, 7);
  ctx.fillStyle = 'rgba(255,236,170,0.95)';
  ctx.fillRect(-13, -51, 26, 3);
  // 内部透光（悟空在里面挣扎）
  const ig = ctx.createRadialGradient(0, 22, 4, 0, 22, 42);
  ig.addColorStop(0, `rgba(255,220,140,${0.45 + Math.sin(t * 5) * 0.18})`);
  ig.addColorStop(1, 'rgba(255,180,80,0)');
  ctx.fillStyle = ig;
  ctx.beginPath(); ctx.arc(0, 22, 42, 0, TAU); ctx.fill();
  ctx.restore();

  /* ---- 悟空变的小虫（自口沿缝隙爬出） ---- */
  const bx = 500 + Math.cos(0.08) * 22 + Math.sin(t * 1.6) * 3;
  const by = 286 - 54;
  ctx.save();
  ctx.translate(bx, by);
  ctx.rotate(-0.3 + Math.sin(t * 2) * 0.1);
  const fl = Math.sin(t * 18) * 0.3;
  ctx.fillStyle = 'rgba(226,242,255,0.8)';
  ctx.beginPath(); ctx.ellipse(-2, -11, 12, 5.4, -0.6 + fl, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(6, -11, 12, 5.4, 0.6 - fl, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2E4A6E';
  ctx.beginPath(); ctx.ellipse(0, 0, 12, 8, 0.18, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#3A5A82';
  ctx.beginPath(); ctx.arc(12, -2, 6, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#FFF2C0';
  ctx.beginPath(); ctx.arc(14, -3, 2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1A1A20';
  ctx.beginPath(); ctx.arc(14.4, -3, 1, 0, TAU); ctx.fill();
  ctx.restore();
  namePlate34(ctx, 520, 196, '孙悟空 · 变作小虫爬出来', 'WUKONG SLIPS OUT AS A BUG', 11);
  // 爬出的虚线轨迹（口沿 → 草里）
  ctx.save();
  ctx.setLineDash([7, 7]);
  ctx.strokeStyle = 'rgba(200,230,255,0.65)'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(524, 232);
  ctx.quadraticCurveTo(620, 250, 700, 372);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  /* ---- 草丛（悟空落处） ---- */
  for (let i = 0; i < 14; i++) {
    const cxp = 640 + i * 26;
    const hh = 44 + Math.sin(i * 1.6) * 16;
    ctx.fillStyle = i % 2 ? '#22381E' : '#2C4426';
    ctx.beginPath();
    ctx.moveTo(cxp, 400);
    ctx.quadraticCurveTo(cxp + 10, 400 - hh * 0.6, cxp + 5 + Math.sin(t * 2 + i) * 4, 400 - hh);
    ctx.quadraticCurveTo(cxp + 18, 400 - hh * 0.5, cxp + 24, 400);
    ctx.closePath(); ctx.fill();
  }
  namePlate34(ctx, 780, 360, '草丛里', 'IN THE GRASS', 11);

  /* ---- 悟空原形（现身草间，带得意） ---- */
  ctx.save();
  ctx.translate(884, 400);
  ctx.scale(1.6, 1.6);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  bubble34(ctx, 860, 262, getLang() === 'zh'
    ? ['我先出去，', '慢慢与你算这笔账！']
    : ['I will slip out first —', 'and settle scores later!'], 884, 12);

  /* ---- 题板 ---- */
  ctx.save();
  ctx.translate(470, 380);
  oRR(ctx, -172, -14, 344, 28, 5, 'rgba(10,14,18,0.84)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh'
    ? '贴符封口 · 红光大盛 · 变虫顺缝脱身'
    : 'Sealed with a talisman — he slips out as a bug', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 星屑 ---- */
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.4 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 190 + ph * 200, 2.4 + (i % 3), i % 2 ? '#FFE2C0' : '#FFFFFF');
  }
}

export const art = {
  ...HS,
  name: 'lianhua',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...HS.scenes,
    call: sceneCall,
    swallow: sceneSwallow,
  },
};
