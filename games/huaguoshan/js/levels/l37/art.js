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
import { getLang } from '../../i18n.js';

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
/* 名牌 / 气泡 */
function namePlate37(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(14,20,20,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble37(ctx, x, y, lines2, tailX, fs) {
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
  ctx.fillStyle = 'rgba(252,250,238,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(120,100,70,0.75)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = 'rgba(252,250,238,0.94)'; ctx.fill();
  ctx.fillStyle = '#2A2418';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 莲花洞前底景（洞门 + 莲花岩） */
function lotusCaveBg37(ctx, t, sky) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  if (sky) {
    g.addColorStop(0, '#20304A'); g.addColorStop(0.34, '#4E6A8E');
    g.addColorStop(0.68, '#F0DCB0'); g.addColorStop(1, '#1A2218');
  } else {
    g.addColorStop(0, '#101A22'); g.addColorStop(0.36, '#2A3A44');
    g.addColorStop(0.68, '#586660'); g.addColorStop(1, '#0C1210');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 山体
  ctx.fillStyle = sky ? 'rgba(60,80,70,0.85)' : 'rgba(18,28,28,0.9)';
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.quadraticCurveTo(240, 246, 480, 332);
  ctx.quadraticCurveTo(720, 250, W, 336);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  // 洞门
  ctx.fillStyle = '#0A1010';
  ctx.beginPath();
  ctx.moveTo(742, 424); ctx.quadraticCurveTo(752, 316, 828, 292);
  ctx.quadraticCurveTo(908, 316, 918, 424);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(70,88,80,0.9)'; ctx.lineWidth = 4; ctx.stroke();
  // 洞口旁莲花石刻
  drawLotus(ctx, 708, 396, t, 0.8, '#F2A8C0');
  drawLotus(ctx, 962, 400, t + 0.6, 0.7, '#F2C0A0');
  // 地面
  ctx.fillStyle = sky ? '#26301E' : '#141C1A';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = sky ? '#3A4A2C' : '#28342E';
  ctx.fillRect(0, 424, W, 5);
}

/* ---------------- 序幕：变名骗宝 ---------------- */
function sceneSwitch(ctx, t, prog) {
  lotusCaveBg37(ctx, t, false);
  namePlate37(ctx, 830, 268, '莲花洞', 'LOTUS CAVE', 11);

  /* ---- 银角（右，持葫芦） ---- */
  drawSilverHorn(ctx, 690, 424, t, 1.9);
  namePlate37(ctx, 690, 258, '银角大王 · 持葫芦来装', 'SILVER-HORN WITH THE GOURD', 11);
  // 葫芦红光 + 吸力线
  const gx = 690 + 24 * 1.9, gy = 424 - 32 * 1.9;
  const glow = ctx.createRadialGradient(gx, gy, 4, gx, gy, 110);
  glow.addColorStop(0, `rgba(255,150,110,${0.52 + Math.sin(t * 4) * 0.18})`);
  glow.addColorStop(1, 'rgba(220,80,60,0)');
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(gx, gy, 110, 0, TAU); ctx.fill();
  for (let i = 0; i < 5; i++) {
    const ph = (t * 1.15 + i * 0.2) % 1;
    ctx.strokeStyle = `rgba(255,170,120,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(560 + ph * 0, 372 - i * 12 + Math.sin(t * 4 + i) * 6);
    ctx.lineTo(640 - ph * 40, 358 - i * 8);
    ctx.stroke();
  }
  bubble37(ctx, 744, 214, getLang() === 'zh'
    ? ['既是孙行者之弟，也拿！']
    : ['The brother of Sun Xingzhe — take him too!'], 690, 11);

  /* ---- 悟空（左，冒充「者行孙」） ---- */
  ctx.save();
  ctx.translate(300, 424);
  ctx.scale(1.76, 1.76);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate37(ctx, 300, 258, '孙悟空 · 假冒「者行孙」', 'WUKONG AS “ZHEXINGSUN”', 12);
  // 假名牌（他自己报的名号）
  ctx.save();
  ctx.translate(196, 358);
  ctx.rotate(-0.12);
  oRR(ctx, -46, -20, 92, 40, 6, 'rgba(250,240,206,0.96)', '#8A6A3A', 2);
  ctx.fillStyle = '#3A2A14';
  ctx.font = `800 18px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '者行孙' : 'ZHEXING', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  bubble37(ctx, 246, 214, getLang() === 'zh'
    ? ['俺乃孙行者的兄弟，者行孙！']
    : ['I am Sun Xingzhe’s brother — Zhexingsun!'], 300, 11);

  /* ---- 真葫芦（早被换到悟空手里） ---- */
  treasureIcon37(ctx, 'gourd', 428, 344, 1.8, 1);
  const ggl = ctx.createRadialGradient(428, 344, 4, 428, 344, 90);
  ggl.addColorStop(0, `rgba(255,180,140,${0.45 + Math.sin(t * 3.4) * 0.14})`);
  ggl.addColorStop(1, 'rgba(220,80,60,0)');
  ctx.fillStyle = ggl;
  ctx.beginPath(); ctx.arc(428, 344, 90, 0, TAU); ctx.fill();
  namePlate37(ctx, 428, 286, '真葫芦 · 早换到手里', 'THE REAL GOURD, SWAPPED OUT', 11);
  // 银角那只 → 加「假货」标注（虚线外圈）
  ctx.save();
  ctx.setLineDash([7, 6]);
  ctx.strokeStyle = 'rgba(255,214,170,0.85)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(gx, gy, 46, 0, TAU); ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  namePlate37(ctx, gx, gy - 62, '银角所持 · 毫毛变的假货', 'HIS GOURD IS NOW FAKE', 11);

  /* ---- 题板 ---- */
  ctx.save();
  ctx.translate(470, 192);
  oRR(ctx, -190, -15, 380, 30, 5, 'rgba(12,18,18,0.86)', '#E8C45A', 1.6);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh'
    ? '假名骗宝 — 真葫芦早被悟空换走了'
    : 'A false name for true treasure — the real gourd is already gone', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 141) % (W - 80), 190 + ph * 220, 2.4 + (i % 3), i % 2 ? '#FFE2D0' : '#FFFFFF');
  }
}

/* ---- 四件宝贝的小图标（飞向老君） ---- */
function treasureIcon37(ctx, kind, x, y, s, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.scale(s, s);
  if (kind === 'gourd') {
    const gg = ctx.createLinearGradient(-10, -20, 10, 20);
    gg.addColorStop(0, '#E04A38'); gg.addColorStop(1, '#5E1512');
    ctx.fillStyle = gg;
    ctx.beginPath(); ctx.ellipse(0, -9, 9, 11, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, 10, 13, 15, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.stroke();
  } else if (kind === 'vase') {
    const vg = ctx.createLinearGradient(-12, -20, 12, 20);
    vg.addColorStop(0, '#FFFFFF'); vg.addColorStop(1, '#9CC0BC');
    ctx.fillStyle = vg;
    ctx.beginPath();
    ctx.moveTo(-6, -18); ctx.quadraticCurveTo(-14, 2, -9, 14);
    ctx.quadraticCurveTo(0, 22, 9, 14);
    ctx.quadraticCurveTo(14, 2, 6, -18);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  } else if (kind === 'cord') {
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.ellipse(0, -8 + i * 8, 13, 6, 0.1, 0, TAU); ctx.stroke();
    }
  } else {
    // 芭蕉扇（柄 + 宽叶扇面 + 扇骨 + 缺刻）
    ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(0, 0); ctx.stroke();
    const lg2 = ctx.createLinearGradient(0, -30, 0, 4);
    lg2.addColorStop(0, '#9EDC74'); lg2.addColorStop(1, '#3E8A3A');
    ctx.fillStyle = lg2;
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.quadraticCurveTo(-20, -10, -17, -26);
    ctx.quadraticCurveTo(-12, -22, -8, -30);
    ctx.quadraticCurveTo(-3, -24, 0, -32);
    ctx.quadraticCurveTo(4, -24, 9, -30);
    ctx.quadraticCurveTo(13, -22, 18, -26);
    ctx.quadraticCurveTo(22, -10, 0, 2);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#2A5A22'; ctx.lineWidth = 1.4; ctx.stroke();
    // 扇骨
    ctx.strokeStyle = 'rgba(30,70,26,0.55)'; ctx.lineWidth = 1.1;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(i * 6, -28); ctx.stroke();
    }
  }
  ctx.restore();
}

/* ---------------- 结局幕：老君收宝 ---------------- */
function sceneMaster(ctx, t, prog) {
  lotusCaveBg37(ctx, t, true);
  // 祥云（层层）
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = `rgba(255,252,244,${0.18 + (i % 3) * 0.06})`;
    ctx.beginPath();
    ctx.ellipse(120 + i * 190, 300 + (i % 3) * 30 + Math.sin(t * 0.8 + i) * 6, 130, 24, 0, 0, TAU);
    ctx.fill();
  }

  /* ---- 太上老君（右侧，乘云而下） ---- */
  drawLaojun(ctx, 836, 404, t, 1.32);
  ctx.fillStyle = 'rgba(255,252,244,0.95)';
  for (const [dx, r] of [[-48, 17], [-22, 22], [12, 24], [44, 19], [72, 14]]) {
    ctx.beginPath(); ctx.arc(836 + dx, 408, r, 0, TAU); ctx.fill();
  }
  namePlate37(ctx, 836, 252, '太上老君 · 自天而降', 'THE SUPREME SIRE DESCENDS', 12);
  bubble37(ctx, 836, 210, getLang() === 'zh'
    ? ['这两个是我看金炉银炉的童子，私自下界；',
       '宝贝是我的 — 看我面上，饶了他们罢。']
    : ['These two are my furnace boys, down here in secret;',
       'the treasures are mine — spare them, for my sake.'], 836, 11);

  /* ---- 金角 / 银角（中，伏地磕头） ---- */
  // 落地阴影（把「伏地」贴到地上）
  ctx.fillStyle = 'rgba(10,16,12,0.55)';
  ctx.beginPath(); ctx.ellipse(536, 424, 54, 10, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(700, 424, 54, 10, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(160,168,150,0.35)';
  ctx.beginPath(); ctx.ellipse(536, 420, 40, 6, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(700, 420, 40, 6, 0, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(540, 412);
  ctx.rotate(0.6);
  drawGoldHorn(ctx, 0, 0, t, 1.06, true);
  ctx.restore();
  namePlate37(ctx, 536, 330, '金角 · 伏地', 'GOLD-HORN, BOWED', 11);
  ctx.save();
  ctx.translate(694, 412);
  ctx.rotate(-0.6);
  drawSilverHorn(ctx, 0, 0, t, 1.06, true);
  ctx.restore();
  namePlate37(ctx, 700, 330, '银角 · 伏地', 'SILVER-HORN, BOWED', 11);
  for (const [cx2, dir] of [[512, 1], [724, -1]]) {
    for (let i = 0; i < 2; i++) {
      const ph = (t * 1.4 + i * 0.5) % 1;
      ctx.strokeStyle = `rgba(255,236,180,${0.5 * (1 - ph)})`;
      ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx2 + dir * 26, 400, 12 + ph * 14, dir > 0 ? -1.2 : Math.PI - 0.4, dir > 0 ? -0.4 : Math.PI + 0.4);
      ctx.stroke();
    }
  }

  /* ---- 四件宝贝（左侧 2×2：图标 + 名牌，一一对应，不再乱飞） ---- */
  ctx.save();
  ctx.translate(228, 244);
  oRR(ctx, -172, -14, 344, 28, 5, 'rgba(12,16,12,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '四件宝贝 · 尽数交还老君' : 'FOUR TREASURES, ALL RETURNED', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  const items = [
    ['gourd', 104, 300, '紫金红葫芦', 'GOURD'],
    ['vase', 252, 300, '羊脂玉净瓶', 'JADE VASE'],
    ['cord', 104, 358, '幌金绳', 'GOLDEN CORD'],
    ['fan', 252, 358, '芭蕉扇', 'BANANA FAN'],
  ];
  items.forEach(([kind, ix, iy, zh, en], k) => {
    // 宝贝本体悬在名牌上方（对应关系明确）
    treasureIcon37(ctx, kind, ix, iy + Math.sin(t * 1.6 + k) * 3, 1.0, 1);
    namePlate37(ctx, ix + 50, iy + 20, zh, en, 10);
    // 流光：原地微光（不再画长弧线干扰人物）
    const ph = (t * 0.8 + k * 0.25) % 1;
    ctx.strokeStyle = `rgba(255,240,180,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(ix, iy, 22 + ph * 14, 0, TAU);
    ctx.stroke();
  });

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 139) % (W - 80), 190 + ph * 210, 2.6 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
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
