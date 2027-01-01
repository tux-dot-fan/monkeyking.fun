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
function sceneExpose(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A2438');
  g.addColorStop(0.34, '#3A4E6C');
  g.addColorStop(0.68, '#A08A6E');
  g.addColorStop(1, '#141A14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 金殿柱
  for (const px of [70, 200, 900, 1000]) {
    ctx.fillStyle = '#A82E26';
    ctx.fillRect(px - 15, 60, 30, 410);
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px - 19, 50, 38, 13);
  }
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3E3024';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 御座台阶（表明谁是座上之王）
  ctx.fillStyle = '#8A6420';
  ctx.fillRect(430, 448, 190, 24);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(430, 448, 190, 24);
  ctx.fillStyle = '#B8C0C8';
  ctx.fillRect(452, 424, 146, 24);
  ctx.strokeStyle = INK; ctx.strokeRect(452, 424, 146, 24);

  // 假国王（中，露出妖光、惊慌）
  ctx.save();
  ctx.translate(520, 470); ctx.scale(2.5, 2.5);
  const pk = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pk.hero = { body: 'taizong' };
  pk.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pk, t);
  ctx.restore();
  // 假国王身上的青毛（妖气外泄）
  for (let i = 0; i < 11; i++) {
    const a = -Math.PI * 0.5 + (i - 5) * 0.26;
    ctx.strokeStyle = i % 2 ? `rgba(46,150,134,${0.6 + Math.sin(t * 3 + i) * 0.2})` : `rgba(120,220,196,${0.5 + Math.sin(t * 3 + i) * 0.2})`;
    ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(520 + Math.cos(a) * 38, 372 + Math.sin(a) * 38);
    ctx.lineTo(520 + Math.cos(a) * 96, 372 + Math.sin(a) * 96);
    ctx.stroke();
  }
  // 妖气光轮
  const ag = ctx.createRadialGradient(520, 372, 20, 520, 372, 150);
  ag.addColorStop(0, `rgba(60,170,150,${0.3 + Math.sin(t * 2.4) * 0.1})`);
  ag.addColorStop(1, 'rgba(60,170,150,0)');
  ctx.fillStyle = ag;
  ctx.beginPath(); ctx.arc(520, 372, 150, 0, TAU); ctx.fill();

  // 悟空（左，金箍棒指着）
  ctx.save();
  ctx.translate(240, 470); ctx.scale(2.6, 2.6);
  const pm = pose({ animT: t, onGround: true, attackT: 0.45, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 棒头所指的妖光
  const bg = ctx.createRadialGradient(340, 372, 4, 340, 372, 90);
  bg.addColorStop(0, `rgba(255,240,180,${0.5 + Math.sin(t * 5) * 0.18})`);
  bg.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.arc(340, 372, 90, 0, TAU); ctx.fill();

  // 真国王（右，指认）
  ctx.save();
  ctx.translate(830, 470); ctx.scale(2.4, 2.4);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'taizong' };
  pt.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 真国王身上的金光（真王）
  const kg = ctx.createRadialGradient(830, 360, 8, 830, 360, 170);
  kg.addColorStop(0, `rgba(255,246,200,${0.48 + Math.sin(t * 2) * 0.1})`);
  kg.addColorStop(1, 'rgba(255,224,140,0)');
  ctx.fillStyle = kg;
  ctx.beginPath(); ctx.arc(830, 360, 170, 0, TAU); ctx.fill();
  // 真王头后金轮
  ctx.strokeStyle = `rgba(255,238,170,${0.6 + Math.sin(t * 1.8) * 0.14})`;
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.arc(830, 356, 88, 0, TAU); ctx.stroke();

  // 悟空话泡
  ctx.save();
  ctx.translate(280, 168);
  oRR(ctx, -134, -34, 268, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(60, 30); ctx.lineTo(84, 52); ctx.lineTo(34, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('陛下请看——这御座上的', 0, -12);
  ctx.fillText('是个青毛狮子精！', 0, 12);
  ctx.restore();
  // 假国王话泡
  ctx.save();
  ctx.translate(540, 140);
  oRR(ctx, -92, -26, 184, 52, 13, 'rgba(255,246,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-30, 22); ctx.lineTo(-54, 44); ctx.lineTo(-8, 22);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,246,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#7A1A12';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('被你识破了！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 139) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#E4F8F0' : '#FFFFFF');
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
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A4A2C';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 文殊菩萨（中，骑狮，手持智慧剑）
  ctx.save();
  ctx.translate(600, 470);
  drawLion(ctx, 0, -40, t, 1.15);
  ctx.restore();
  // 云托
  ctx.fillStyle = 'rgba(255,252,244,0.94)';
  for (const [dx, r] of [[-100, 30], [-50, 40], [10, 44], [70, 34], [120, 26]]) {
    ctx.beginPath(); ctx.arc(600 + dx, 474, r, 0, TAU); ctx.fill();
  }
  // 文殊坐狮上（用老君造型改色作菩萨）
  ctx.save();
  ctx.globalAlpha = 1;
  drawLaojun(ctx, 600, 356, t, 2.0);
  ctx.restore();
  // 智慧剑（菩萨右手，剑身金光）
  ctx.save();
  ctx.translate(700, 300);
  ctx.rotate(-0.3);
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 40); ctx.lineTo(0, -60); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,250,200,0.9)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 36); ctx.lineTo(0, -56); ctx.stroke();
  ctx.restore();

  // 真国王（左，复位、躬身谢）
  ctx.save();
  ctx.translate(260, 470);
  ctx.rotate(0.2);
  ctx.scale(2.4, 2.4);
  const pk = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pk.hero = { body: 'taizong' };
  pk.noSword = true;
  drawHeroBody(ctx, pk, t);
  ctx.restore();

  // 文殊话泡
  ctx.save();
  ctx.translate(520, 150);
  oRR(ctx, -150, -36, 300, 70, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-60, 32); ctx.lineTo(-84, 54); ctx.lineTo(-34, 32);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这孽畜是我座下青毛狮子', 0, -12);
  ctx.fillText('三年前文殊度王，王不识，故有此难', 0, 12);
  ctx.restore();

  // 金光柱（收狮）
  const bg = ctx.createLinearGradient(0, 100, 0, 470);
  bg.addColorStop(0, `rgba(255,244,190,${0.3 + Math.sin(t * 2.4) * 0.1})`);
  bg.addColorStop(1, 'rgba(255,230,150,0)');
  ctx.fillStyle = bg;
  ctx.fillRect(520, 100, 180, 380);

  ctx.restore();

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 340, 2.6 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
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
