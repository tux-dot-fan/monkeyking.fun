// ============================================================
//  levels/l41/art.js —— 39-1 · 乌鸡国除妖（theme: qingshi，基于 l38 wuji 派生）
//  第39回：假国王原是文殊坐骑青毛狮子；文殊收之，真王复位
//  终点「青毛狮子现形」（goalKind: lion）
//  两幕：指认妖道 / 文殊收狮
// ============================================================
import { art as WJ } from '../l38/art.js';
import { drawHeroBody } from '../../art/heroes.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawLaojun } from '../l37/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { getLang } from '../../i18n.js';

/* ---------------- 青毛狮子 ---------------- */
export function drawLion(ctx, x, y, t, s = 1.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.4) * 3);
  // 鬃毛（青绿火焰状，一圈）
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * TAU + Math.sin(t * 1.2 + i) * 0.06;
    const r = 128 + Math.sin(t * 2 + i) * 10;
    ctx.fillStyle = i % 2 ? '#1E5A54' : '#2A7268';
    ctx.beginPath();
    ctx.moveTo(Math.cos(a - 0.12) * 96, Math.sin(a - 0.12) * 96 - 20);
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r - 20);
    ctx.lineTo(Math.cos(a + 0.12) * 96, Math.sin(a + 0.12) * 96 - 20);
    ctx.closePath(); ctx.fill();
  }
  // 头（青）
  const hg = ctx.createRadialGradient(-20, -60, 20, 0, -20, 130);
  hg.addColorStop(0, '#4E9E90'); hg.addColorStop(0.6, '#2E7468'); hg.addColorStop(1, '#14443E');
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.arc(0, -20, 100, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
  // 耳
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#2E7468';
    ctx.beginPath(); ctx.arc(sd * 86, -104, 26, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 3.4; ctx.stroke();
  }
  // 眼（凶金）
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#FFE066';
    ctx.beginPath(); ctx.ellipse(sd * 44, -40, 22, 16, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#7A1A12';
    ctx.beginPath(); ctx.arc(sd * 44, -40, 7, 0, TAU); ctx.fill();
  }
  // 鼻 + 口
  ctx.fillStyle = '#1E5A54';
  ctx.beginPath(); ctx.ellipse(0, 4, 34, 24, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#0E2E2A';
  ctx.beginPath(); ctx.ellipse(-12, 4, 7, 5, 0, 0, TAU); ctx.ellipse(12, 4, 7, 5, 0, 0, TAU); ctx.fill();
  // 口（张开，獠牙）
  ctx.fillStyle = '#7A1A14';
  ctx.beginPath(); ctx.ellipse(0, 40, 44, 22, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFFCF0';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 24, 30); ctx.lineTo(sd * 30, 54); ctx.lineTo(sd * 36, 30);
    ctx.closePath(); ctx.fill();
  }
  // 额上金印（文殊坐骑）
  ctx.fillStyle = `rgba(255,230,120,${0.6 + Math.sin(t * 2.6) * 0.2})`;
  ctx.beginPath(); ctx.arc(0, -96, 14, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
}

/* ---------------- 终点：青毛狮子现形（goalKind: lion） ---------------- */
function drawLionGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 妖云（青光）
  const gl = ctx.createRadialGradient(cx, by - 190, 30, cx, by - 190, 380);
  gl.addColorStop(0, `rgba(90,200,180,${0.3 + Math.sin(t * 2) * 0.08})`);
  gl.addColorStop(1, 'rgba(60,170,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 400, by - 560, 800, 600);

  // 祥云托（文殊的云）
  ctx.fillStyle = 'rgba(255,252,244,0.92)';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(cx - 200 + i * 80, by - 20 + Math.sin(t * 0.9 + i) * 8, 52 - i * 4, 0, TAU);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(160,180,200,0.5)'; ctx.lineWidth = 2; ctx.stroke();

  // 巨大的青毛狮子头（半身）
  ctx.save();
  ctx.translate(cx, by - 150);
  drawLion(ctx, 0, 0, t, 1.9);
  ctx.restore();

  // 金光柱（收伏之光）
  const bg = ctx.createLinearGradient(0, by - 470, 0, by - 100);
  bg.addColorStop(0, 'rgba(255,240,180,0)');
  bg.addColorStop(1, `rgba(255,230,150,${0.3 + Math.sin(t * 2.6) * 0.1})`);
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(cx - 150, by - 60); ctx.lineTo(cx - 60, by - 460);
  ctx.lineTo(cx + 60, by - 460); ctx.lineTo(cx + 150, by - 60);
  ctx.closePath(); ctx.fill();

  // 落地的妖道道袍（现形后留下）
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = '#8A6A3A';
  ctx.beginPath();
  ctx.ellipse(cx + 230, by - 10, 46, 18, 0, 0, TAU); ctx.fill();
  ctx.restore();

  // 星屑
  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.4 + i * 0.038) % 1;
    sparkle(ctx, cx - 200 + (i * 71) % 400, by - 40 - ph * 420, 2.6 + (i % 3), i % 2 ? '#FFF4C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'lion') {
    WJ.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  WJ.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawLionGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：指认妖道 ---------------- */
/* ---------------- 文殊菩萨（骑狮 · 持智慧剑） ---------------- */
export function drawManjusri(ctx, x, y, t, s = 1.6) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 1.2);
  // 头后圆光
  ctx.strokeStyle = `rgba(255,238,170,${0.62 + Math.sin(t * 1.8) * 0.12})`;
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(0, -78, 30, 0, TAU); ctx.stroke();
  const hg = ctx.createRadialGradient(0, -78, 6, 0, -78, 30);
  hg.addColorStop(0, 'rgba(255,246,200,0.5)');
  hg.addColorStop(1, 'rgba(255,230,150,0)');
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.arc(0, -78, 30, 0, TAU); ctx.fill();
  // 天衣（白青 + 披帛）
  const rg = ctx.createLinearGradient(0, -58, 0, 0);
  rg.addColorStop(0, '#FBFBF2'); rg.addColorStop(0.6, '#DCE8EC'); rg.addColorStop(1, '#AEBDC8');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-17, 0); ctx.quadraticCurveTo(-21, -40, -9, -56);
  ctx.lineTo(9, -56); ctx.quadraticCurveTo(21, -40, 17, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 披帛（两条飘带）
  for (const sd of [-1, 1]) {
    ctx.strokeStyle = '#F6F0E0'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sd * 14, -40);
    ctx.quadraticCurveTo(sd * (40 + Math.sin(t * 1.4 + sd) * 8), -18, sd * (36 + Math.sin(t * 1.4 + sd) * 12), 16);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(180,196,210,0.8)'; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(sd * 14, -40);
    ctx.quadraticCurveTo(sd * (40 + Math.sin(t * 1.4 + sd) * 8), -18, sd * (36 + Math.sin(t * 1.4 + sd) * 12), 16);
    ctx.stroke();
  }
  // 衣襟金纹（袈裟条）
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-4, -56); ctx.lineTo(-8, 0); ctx.stroke();
  // 莲花座（小腿下的承托）
  ctx.fillStyle = '#F2C6D8';
  for (const [dx, rr] of [[-16, 9], [-6, 11], [6, 11], [16, 9]]) {
    ctx.beginPath(); ctx.ellipse(dx, -2, rr, 6, 0, 0, TAU); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(180,120,150,0.7)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.ellipse(0, -2, 26, 7, 0, 0, TAU); ctx.stroke();
  // 头（白面）
  sph(ctx, 0, -70, 10, 10.4, '#FDF3E6', '#F4E2CE', '#D9C4AE', INK, 1.5);
  // 宝冠（五叶金冠）
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-12, -78);
  for (const [i, hgt] of [[-2, 6], [-1, 10], [0, 13], [1, 10], [2, 6]]) {
    ctx.lineTo(i * 5 - 2.5, -78 - hgt);
    ctx.lineTo(i * 5 + 2.5, -78);
  }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#A87E22'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.arc(0, -84, 2.2, 0, TAU); ctx.fill();
  // 眼（垂目慈和）+ 眉间白毫
  ctx.strokeStyle = '#3A3026'; ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(-4.4, -70, 3.4, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.moveTo(4.4 + 3.4, -70);
  ctx.arc(4.4, -70, 3.4, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(0, -76, 1.4, 0, TAU); ctx.fill();
  // 右手·智慧剑（金焰）
  ctx.save();
  ctx.translate(26, -34);
  ctx.rotate(-0.22 + Math.sin(t * 1.6) * 0.05);
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 16); ctx.lineTo(0, -2); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.moveTo(-5, -2); ctx.lineTo(5, -2); ctx.lineTo(0, 4); ctx.closePath(); ctx.fill();
  const sg = ctx.createLinearGradient(0, -2, 0, -58);
  sg.addColorStop(0, '#FFF6C0'); sg.addColorStop(1, '#E8B43A');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.moveTo(0, -58); ctx.lineTo(5, -40); ctx.lineTo(3, -2); ctx.lineTo(-3, -2); ctx.lineTo(-5, -40);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#A87E22'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
  // 左手·青莲（托经卷）
  ctx.save();
  ctx.translate(-26, -30);
  ctx.strokeStyle = '#3E8A3A'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, 0); ctx.stroke();
  ctx.fillStyle = '#8ED46A';
  for (const [dx, rot] of [[-6, -0.6], [6, 0.6], [0, 0]]) {
    ctx.save(); ctx.translate(dx, -4); ctx.rotate(rot);
    ctx.beginPath(); ctx.ellipse(0, 0, 5, 10, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#F6E8C0';
  ctx.fillRect(-6, -18, 12, 9);
  ctx.strokeStyle = '#B8A06A'; ctx.lineWidth = 1; ctx.strokeRect(-6, -18, 12, 9);
  ctx.restore();
  ctx.restore();
}

/* 名牌 / 气泡 / 题板 */
function namePlate41(ctx, x, y, zh, en, fs) {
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
function bubble41(ctx, x, y, lines2, tailX, fs) {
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
  ctx.fillStyle = 'rgba(255,252,240,0.95)'; ctx.fill();
  ctx.strokeStyle = 'rgba(120,96,48,0.8)'; ctx.lineWidth = 2; ctx.stroke();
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
function caption41(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(12,14,12,0.84)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* ---------------- 序幕：指认妖道 ---------------- */
function sceneExpose(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A2438');
  g.addColorStop(0.34, '#3A4E6C');
  g.addColorStop(0.68, '#A08A6E');
  g.addColorStop(1, '#141A14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 金殿朱柱
  for (const px of [46, 152, 912, 985]) {
    const w = px > 900 ? 12 : 15;
    ctx.fillStyle = '#A82E26';
    ctx.fillRect(px - w, 60, w * 2, 364);
    ctx.strokeStyle = 'rgba(60,10,8,0.6)'; ctx.lineWidth = 1.6;
    ctx.strokeRect(px - w, 60, w * 2, 364);
    // 柱头（金）+ 柱础（石）
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px - w - 5, 50, w * 2 + 10, 14);
    ctx.fillStyle = '#6A6E74';
    ctx.fillRect(px - w - 4, 424, w * 2 + 8, 12);
  }
  // 地面
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#3E3024';
  ctx.fillRect(0, 424, W, 5);

  /* ---- 御座靠背（人物坐在其前） ---- */
  ctx.fillStyle = '#8A2E26';
  ctx.beginPath();
  ctx.moveTo(470, 424); ctx.lineTo(470, 300);
  ctx.quadraticCurveTo(538, 280, 606, 300);
  ctx.lineTo(606, 424); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2.4; ctx.stroke();
  // 靠背云纹
  ctx.strokeStyle = 'rgba(232,196,90,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(538, 318, 16, 0, TAU); ctx.stroke();
  namePlate41(ctx, 540, 286, '御座', 'THE THRONE', 10);

  /* ---- 假国王（中，座上，妖气外泄） ---- */
  ctx.save();
  ctx.translate(534, 392);
  ctx.scale(1.42, 1.42);
  const pk = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pk.hero = { body: 'taizong' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pk, t);
  ctx.restore();
  // 座面挡板（画在假王之前 → 遮住腿 = 坐着）
  ctx.fillStyle = '#B8C0C8';
  ctx.fillRect(452, 392, 172, 20);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(452, 392, 172, 20);
  ctx.fillStyle = '#8A6420';
  ctx.fillRect(436, 412, 204, 14);
  ctx.strokeStyle = INK; ctx.strokeRect(436, 412, 204, 14);
  // 扶手
  for (const ax of [452, 604]) {
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(ax, 360, 20, 34);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.strokeRect(ax, 360, 20, 34);
  }
  // 假国王身上的青毛（妖气外泄）
  for (let i = 0; i < 13; i++) {
    const a = -Math.PI * 0.5 + (i - 6) * 0.24;
    ctx.strokeStyle = i % 2
      ? `rgba(46,150,134,${0.66 + Math.sin(t * 3 + i) * 0.2})`
      : `rgba(120,220,196,${0.5 + Math.sin(t * 3 + i) * 0.18})`;
    ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(534 + Math.cos(a) * 30, 320 + Math.sin(a) * 30);
    ctx.lineTo(534 + Math.cos(a) * 78, 320 + Math.sin(a) * 78);
    ctx.stroke();
  }
  const ag = ctx.createRadialGradient(534, 320, 16, 534, 320, 128);
  ag.addColorStop(0, `rgba(60,170,150,${0.34 + Math.sin(t * 2.4) * 0.1})`);
  ag.addColorStop(1, 'rgba(60,170,150,0)');
  ctx.fillStyle = ag;
  ctx.beginPath(); ctx.arc(534, 320, 128, 0, TAU); ctx.fill();
  namePlate41(ctx, 534, 228, '假国王 · 实是青毛狮子精', 'THE FALSE KING: A QINGMAO LION', 11);
  bubble41(ctx, 636, 196, getLang() === 'zh'
    ? ['被你识破了！']
    : ['I am found out!'], 534, 11);

  /* ---- 悟空（左，金箍棒指着） ---- */
  ctx.save();
  ctx.translate(262, 424);
  ctx.scale(1.9, 1.9);
  const pm = pose({ animT: t, onGround: true, attackT: 0.5, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 棒头金光 + 明确指向假王的箭头（虚线 + 箭头）
  const bg = ctx.createRadialGradient(356, 322, 4, 356, 322, 78);
  bg.addColorStop(0, `rgba(255,240,180,${0.5 + Math.sin(t * 5) * 0.18})`);
  bg.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.arc(356, 322, 78, 0, TAU); ctx.fill();
  ctx.save();
  ctx.strokeStyle = `rgba(255,232,150,${0.75 + Math.sin(t * 6) * 0.2})`;
  ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.setLineDash([12, 9]);
  ctx.beginPath();
  ctx.moveTo(370, 318 + Math.sin(t * 4) * 3);
  ctx.lineTo(452, 300);
  ctx.stroke();
  ctx.setLineDash([]);
  // 箭头
  const ang = Math.atan2(300 - 318, 452 - 370);
  ctx.beginPath();
  ctx.moveTo(452, 300);
  ctx.lineTo(452 - 22 * Math.cos(ang - 0.4), 300 - 22 * Math.sin(ang - 0.4));
  ctx.lineTo(452 - 22 * Math.cos(ang + 0.4), 300 - 22 * Math.sin(ang + 0.4));
  ctx.closePath();
  ctx.fillStyle = '#FFE89A'; ctx.fill();
  ctx.restore();
  namePlate41(ctx, 262, 250, '孙悟空 · 指认妖道', 'WUKONG POINTS HIM OUT', 12);
  bubble41(ctx, 268, 196, getLang() === 'zh'
    ? ['陛下请看 —— 这御座上的，', '是个青毛狮子精！']
    : ['Look, Your Majesty — the one on the throne', 'is a blue-maned lion fiend!'], 238, 11);

  /* ---- 真国王（右，复位，指认） ---- */
  ctx.save();
  ctx.translate(806, 424);
  ctx.scale(1.66, 1.66);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'taizong' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 真王头后金轮 + 金光
  const kg = ctx.createRadialGradient(816, 320, 8, 816, 320, 150);
  kg.addColorStop(0, `rgba(255,246,200,${0.44 + Math.sin(t * 2) * 0.1})`);
  kg.addColorStop(1, 'rgba(255,224,140,0)');
  ctx.fillStyle = kg;
  ctx.beginPath(); ctx.arc(816, 320, 150, 0, TAU); ctx.fill();
  ctx.strokeStyle = `rgba(255,238,170,${0.6 + Math.sin(t * 1.8) * 0.14})`;
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(816, 318, 62, 0, TAU); ctx.stroke();
  namePlate41(ctx, 816, 250, '真国王 · 复位指认', 'THE TRUE KING RESTORED', 12);

  caption41(ctx, 500, '金殿 · 御座上的假王被当场指认', 'The golden hall — the false king is exposed');

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 139) % (W - 80), 190 + ph * 220, 2.4 + (i % 3), i % 2 ? '#E4F8F0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：文殊收狮 ---------------- */
function sceneManke(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#243A58');
  g.addColorStop(0.34, '#54809E');
  g.addColorStop(0.68, '#F2DEB4');
  g.addColorStop(1, '#1A2218');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 祥云层
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = `rgba(255,252,244,${0.2 + (i % 3) * 0.06})`;
    ctx.beginPath();
    ctx.ellipse(140 + i * 190, 300 + (i % 3) * 32 + Math.sin(t * 0.8 + i) * 6, 130, 26, 0, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#26301E';
  ctx.fillRect(0, 400, W, H - 400);
  ctx.fillStyle = '#3A4A2C';
  ctx.fillRect(0, 400, W, 5);

  /* ---- 文殊菩萨 + 青毛狮子（中，乘云而下） ---- */
  const bobY = Math.sin(t * 1.2) * 4;
  // 云托
  ctx.fillStyle = 'rgba(255,252,244,0.94)';
  for (const [dx, rr] of [[-84, 20], [-40, 26], [6, 30], [56, 24], [96, 17]]) {
    ctx.beginPath(); ctx.arc(470 + dx, 372 + bobY, rr, 0, TAU); ctx.fill();
  }
  // 青毛狮子（坐骑）
  drawLion(ctx, 470, 338 + bobY, t, 0.62);
  // 文殊菩萨（骑在狮背上）
  drawManjusri(ctx, 470, 306 + bobY, t, 0.84);
  namePlate41(ctx, 470, 190, '文殊菩萨 · 骑青毛狮子而来', 'MANJUSRI ON HIS LION', 12);
  bubble41(ctx, 700, 268, getLang() === 'zh'
    ? ['大圣且住。这孽畜是我座下青毛狮子 —',
       '三年前文殊度王，王不识，故有此难。']
    : ['Hold, Great Sage — this beast is my lion.',
       'I came to save this king once; he did not know me.'], 470, 11);

  /* ---- 真国王（左，躬身谢） ---- */
  ctx.save();
  ctx.translate(150, 396);
  ctx.rotate(0.34);
  ctx.scale(1.5, 1.5);
  const pk = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pk.hero = { body: 'taizong' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pk, t);
  ctx.restore();
  namePlate41(ctx, 156, 306, '真国王 · 复位谢恩', 'THE KING, RESTORED', 11);

  /* ---- 悟空（右，收起金箍棒） ---- */
  ctx.save();
  ctx.translate(864, 396);
  ctx.scale(1.4, 1.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate41(ctx, 864, 300, '孙悟空 · 收了棒', 'WUKONG PUTS HIS STAFF AWAY', 11);
  bubble41(ctx, 868, 206, getLang() === 'zh'
    ? ['原来有这段前因，', '也罢，也罢！']
    : ['So that is how it was.', 'So be it, then.'], 864, 11);

  // 收狮的金光柱（温和）
  const bg = ctx.createLinearGradient(0, 200, 0, 400);
  bg.addColorStop(0, `rgba(255,244,190,${0.24 + Math.sin(t * 2.4) * 0.08})`);
  bg.addColorStop(1, 'rgba(255,230,150,0)');
  ctx.fillStyle = bg;
  ctx.fillRect(392, 220, 150, 140);

  caption41(ctx, 380, '文殊收狮 · 乌鸡国一案，至此雪清', 'Manjusri takes his lion — the case of Wuji is closed');

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 190 + ph * 190, 2.6 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

export const art = {
  ...WJ,
  name: 'qingshi',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...WJ.scenes,
    expose: sceneExpose,
    manke: sceneManke,
  },
};
