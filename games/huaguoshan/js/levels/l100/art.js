// ============================================================
//  levels/l100/art.js —— 99-1 · 老鼋翻经（theme: laoyuan，基于 l55 shuizhai 派生）
//  第99回：老鼋驮师徒过通天河，问佛祖寿数未答，将身一幌沉入水中，
//          经包尽湿；晒经石上揭经，佛本行经粘破
//  终点「晒经石」（goalKind: stone）
//  两幕：老鼋问寿 / 晒经石
// ============================================================
import { art as SZ } from '../l55/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 老鼋（通天河大白鼋，背甲如岛） ---------------- */
export function drawYuan(ctx, x, y, t, s = 1.6, sinking = false) {
  ctx.save();
  ctx.translate(x, y + (sinking ? Math.abs(Math.sin(t * 1.4)) * 10 : Math.sin(t * 1.1) * 3));
  ctx.scale(s, s);
  // 水波
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.6 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(220,244,255,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 26, 120 + ph * 70, 18 + ph * 12, 0, 0, TAU);
    ctx.stroke();
  }
  // 背甲（大椭圆 + 甲纹）
  const g = ctx.createLinearGradient(0, -46, 0, 26);
  g.addColorStop(0, '#7A8A64'); g.addColorStop(0.5, '#55653E'); g.addColorStop(1, '#2E3A20');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, -8, 110, 44, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 甲纹（六边格）
  ctx.strokeStyle = 'rgba(20,26,14,0.5)'; ctx.lineWidth = 2.4;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 34, -44); ctx.lineTo(i * 34, 30);
    ctx.stroke();
  }
  for (let r = -1; r <= 1; r++) {
    ctx.beginPath();
    ctx.moveTo(-96, -8 + r * 16); ctx.lineTo(96, -8 + r * 16);
    ctx.stroke();
  }
  // 头颈（前伸）
  ctx.fillStyle = '#6A7A50';
  ctx.beginPath();
  ctx.moveTo(-96, -14);
  ctx.quadraticCurveTo(-140, -30, -156, -56);
  ctx.quadraticCurveTo(-136, -50, -96, -30);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 头
  ctx.beginPath(); ctx.ellipse(-164, -62, 22, 16, -0.3, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 眼（亮点，恳求）
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.arc(-170, -66, 5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1A1410';
  ctx.beginPath(); ctx.arc(-171, -66, 2.4, 0, TAU); ctx.fill();
  // 口
  ctx.strokeStyle = '#2A2418'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(-176, -54, 10, 0.1 * Math.PI, 0.75 * Math.PI); ctx.stroke();
  // 四足（半露）
  for (const lx of [-70, -20, 40, 84]) {
    ctx.fillStyle = '#4E5C38';
    ctx.beginPath(); ctx.ellipse(lx, 30, 22, 12, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  }
  // 尾
  ctx.strokeStyle = '#4E5C38'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(104, -6); ctx.lineTo(132, -18 + Math.sin(t * 2) * 5); ctx.stroke();
  ctx.restore();
}

/* ---------------- 晒经石（大青石 + 摊开的经卷） ---------------- */
export function drawDryingStone(ctx, x, y, t, s = 1.5) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 青石
  ctx.fillStyle = '#8A8E96';
  ctx.beginPath();
  ctx.moveTo(-150, 0); ctx.quadraticCurveTo(-140, -70, -60, -84);
  ctx.quadraticCurveTo(60, -92, 130, -70);
  ctx.quadraticCurveTo(158, -34, 150, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 石纹
  ctx.strokeStyle = 'rgba(60,66,74,0.4)'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(-90, -66); ctx.quadraticCurveTo(-30, -40, -90, -18); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(60, -72); ctx.quadraticCurveTo(110, -42, 70, -14); ctx.stroke();
  // 经卷（摊晒，几张）
  for (let i = 0; i < 3; i++) {
    const px = -96 + i * 68;
    ctx.save();
    ctx.translate(px, -76);
    ctx.rotate(-0.06 + i * 0.05);
    ctx.fillStyle = '#F2EEDC';
    ctx.fillRect(-30, -16, 60, 34);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.strokeRect(-30, -16, 60, 34);
    ctx.strokeStyle = 'rgba(80,70,50,0.5)'; ctx.lineWidth = 1.6;
    for (let r = 0; r < 3; r++) {
      ctx.beginPath(); ctx.moveTo(-22, -8 + r * 10); ctx.lineTo(22, -8 + r * 10); ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

/* ---------------- 背景：通天河（水阔云天） ---------------- */
function drawYuanBg(ctx, t, camX) {
  SZ.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(26,52,80,0.5)');
  g.addColorStop(0.5, 'rgba(70,116,150,0.34)');
  g.addColorStop(1, 'rgba(16,36,52,0.6)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远河对岸（视差 0.5）
  const ox = ((-camX * 0.5) % 760 + 760) % 760 - 100;
  ctx.save();
  ctx.translate(ox, 0);
  ctx.fillStyle = 'rgba(70,96,110,0.55)';
  ctx.beginPath();
  ctx.moveTo(0, 470); ctx.quadraticCurveTo(120, 330, 300, 356);
  ctx.quadraticCurveTo(520, 386, 760, 470);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  // 水波横带（慢移）
  for (let i = 0; i < 4; i++) {
    const fy = 300 + i * 42;
    const off = ((t * 18 + i * 60) % 200);
    ctx.strokeStyle = `rgba(220,244,255,${0.12 + (i % 2) * 0.06})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-200 + off, fy);
    ctx.quadraticCurveTo(W / 2, fy - 14, W + 200 + off, fy);
    ctx.stroke();
  }
}

/* ---------------- 终点：晒经石（goalKind: stone） ---------------- */
function drawStoneGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  const gl = ctx.createRadialGradient(cx, by - 220, 40, cx, by - 220, 420);
  gl.addColorStop(0, `rgba(230,248,255,${0.24 + Math.sin(t * 1.7) * 0.07})`);
  gl.addColorStop(1, 'rgba(190,230,255,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 440, by - 640, 880, 700);

  // 河面
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.5 + i * 0.25) % 1;
    ctx.strokeStyle = `rgba(210,242,255,${0.45 * (1 - ph)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 320 + i * 50, by - 24 - i * 8);
    ctx.quadraticCurveTo(cx - 120 + i * 50, by - 34 - i * 8, cx + 100 + i * 50, by - 24 - i * 8);
    ctx.stroke();
  }
  // 晒经石（中）
  drawDryingStone(ctx, cx, by - 6, t, 1.25);
  // 老鼋（左水中，露头）
  drawYuan(ctx, cx - 300, by - 20, t, 0.72);
  // 唐僧（右，晾经）
  ctx.save();
  ctx.translate(cx + 250, by - 6); ctx.scale(1.8, 1.8);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 匾「晒经石」
  oRR(ctx, cx - 96, by - 250, 192, 44, 6, '#16202A', '#A8D8F0', 2.6);
  ctx.fillStyle = '#E4F4FF';
  ctx.font = `800 21px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('晒 经 石', cx, by - 228);

  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.4 + i * 0.046) % 1;
    sparkle(ctx, cx - 280 + (i * 61) % 560, by - 30 - ph * 440, 2.6 + (i % 3), i % 2 ? '#DCF2FF' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'stone') {
    SZ.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  SZ.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawStoneGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：老鼋问寿 ---------------- */
function sceneYuan(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#122A44');
  g.addColorStop(0.34, '#265072');
  g.addColorStop(0.62, '#7AB4D0');
  g.addColorStop(0.84, '#2E5A70');
  g.addColorStop(1, '#0E2029');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 水
  ctx.fillStyle = 'rgba(56,110,140,0.92)';
  ctx.fillRect(0, 380, W, 100);
  for (let i = 0; i < 6; i++) {
    const ph = (t * 0.5 + i * 0.17) % 1;
    ctx.strokeStyle = `rgba(230,248,255,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(30 + i * 160, 414 + (i % 3) * 16);
    ctx.quadraticCurveTo(110 + i * 160, 404 + (i % 3) * 16, 190 + i * 160, 414 + (i % 3) * 16);
    ctx.stroke();
  }
  ctx.fillStyle = '#0E2029';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2A4A5A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 老鼋（中，驮着人）
  drawYuan(ctx, 560, 400, t, 1.25);
  // 唐僧（鼋背上）
  ctx.save();
  ctx.translate(520, 356); ctx.scale(1.5, 1.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 悟空（左上踏云）
  ctx.save();
  ctx.translate(200, 360); ctx.scale(1.8, 1.8);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 老鼋话泡
  ctx.save();
  ctx.translate(585, 192);
  oRR(ctx, -170, -34, 340, 68, 14, 'rgba(240,250,240,0.95)', '#4A6A38', 2.4);
  ctx.beginPath();
  ctx.moveTo(-50, 30); ctx.lineTo(-74, 52); ctx.lineTo(-26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(240,250,240,0.95)'; ctx.fill();
  ctx.fillStyle = '#22341A';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我驮你过河，曾托你问佛祖：', 0, -12);
  ctx.fillText('我何时得脱此壳、得个人身？', 0, 12);
  ctx.restore();
  // 唐僧话泡
  ctx.save();
  ctx.translate(230, 210);
  oRR(ctx, -140, -30, 280, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('哎呀，贫僧……忘问了！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.2 + (i % 3), i % 2 ? '#DCF2FF' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：晒经石 ---------------- */
function sceneDrying(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A3448');
  g.addColorStop(0.36, '#2E5A72');
  g.addColorStop(0.72, '#9CC8D8');
  g.addColorStop(1, '#12222A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 河面
  ctx.fillStyle = 'rgba(58,112,140,0.9)';
  ctx.fillRect(0, 420, W, 50);
  ctx.fillStyle = '#101E24';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2C4A56';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 晒经石（中）
  drawDryingStone(ctx, 500, 470, t, 1.15);
  // 唐僧（左，揭经）
  ctx.save();
  ctx.translate(230, 470); ctx.scale(2.1, 2.1);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 老鼋（右下水中，露头）
  drawYuan(ctx, 900, 452, t, 0.6);
  // 破经（空中飘一张残卷）
  ctx.save();
  ctx.translate(660 + Math.sin(t * 1.6) * 12, 300 + Math.cos(t * 1.3) * 8);
  ctx.rotate(Math.sin(t * 1.1) * 0.2);
  ctx.fillStyle = '#F2EEDC';
  ctx.fillRect(-26, -18, 52, 36);
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.strokeRect(-26, -18, 52, 36);
  ctx.strokeStyle = 'rgba(180,60,50,0.8)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-8, -18); ctx.lineTo(-4, 18); ctx.stroke();
  ctx.restore();

  // 唐僧话泡
  ctx.save();
  ctx.translate(240, 140);
  oRR(ctx, -160, -34, 320, 68, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('经卷粘在石上，揭破了几页', 0, -12);
  ctx.fillText('这也是应了八十一难之数', 0, 12);
  ctx.restore();
  // 老鼋话泡
  ctx.save();
  ctx.translate(850, 172);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(240,250,240,0.95)', '#4A6A38', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(240,250,240,0.95)'; ctx.fill();
  ctx.fillStyle = '#22341A';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('却也应了那一难', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.32 + i * 0.055) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#DCF2FF' : '#FFFFFF');
  }
}

export const art = {
  ...SZ,
  name: 'laoyuan',
  staticTiles: true,
  drawBackground: drawYuanBg,
  drawEntities,
  scenes: {
    ...SZ.scenes,
    yuan: sceneYuan,
    drying: sceneDrying,
  },
};
