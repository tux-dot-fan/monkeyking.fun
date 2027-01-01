// ============================================================
//  levels/l63/art.js —— 56-1 · 荒山草寇（theme: caokou，基于 l33 pingding 派生）
//  第56回：荒山强盗拦路，悟空打死众盗，唐僧念紧箍咒逐他
//  终点「剪径山道」（goalKind: bandit）
//  两幕：草寇拦路 / 逐悟空
// ============================================================
import { art as PD } from '../l33/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 草寇（强盗，可复用） ---------------- */
export function drawBandit(ctx, x, y, t, s = 2.2, boss = false) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.5 + x * 0.01) * 1.2);
  // 破衣（灰褐）
  ctx.fillStyle = boss ? '#4A3A34' : '#5E5044';
  ctx.beginPath();
  ctx.moveTo(-13, 0); ctx.quadraticCurveTo(-16, -30, -7, -40);
  ctx.lineTo(7, -40); ctx.quadraticCurveTo(16, -30, 13, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 腰带（红）
  ctx.strokeStyle = '#B83A2E'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-12, -14); ctx.lineTo(12, -14); ctx.stroke();
  // 头 + 头巾
  sph(ctx, 0, -48, 8.6, 9, '#E8C8A8', '#D8B490', '#B89470', INK, 1.4);
  ctx.fillStyle = '#3A2E2A';
  ctx.beginPath();
  ctx.moveTo(-10, -54); ctx.quadraticCurveTo(0, -66, 10, -54);
  ctx.lineTo(7, -50); ctx.lineTo(-7, -50); ctx.closePath(); ctx.fill();
  // 头巾结
  ctx.strokeStyle = '#B83A2E'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(10, -54); ctx.lineTo(18, -50); ctx.stroke();
  // 眼（凶）
  ctx.fillStyle = '#2A1E1A';
  ctx.beginPath(); ctx.arc(-3.4, -48, 1.7, 0, TAU); ctx.arc(3.4, -48, 1.7, 0, TAU); ctx.fill();
  // 胡碴
  ctx.strokeStyle = 'rgba(40,30,26,0.7)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-5, -42); ctx.lineTo(5, -42); ctx.stroke();
  // 兵器（朴刀 / 长棍）
  if (boss) {
    // 虎皮围裙
    ctx.fillStyle = '#C89A4A';
    ctx.beginPath();
    ctx.moveTo(-10, -6); ctx.lineTo(10, -6); ctx.lineTo(8, 10); ctx.lineTo(-8, 10);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
    // 大朴刀
    ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(16, 6); ctx.lineTo(16, -34); ctx.stroke();
    ctx.fillStyle = '#D0D8DC';
    ctx.beginPath();
    ctx.moveTo(14, -34); ctx.quadraticCurveTo(28, -56, 20, -74);
    ctx.quadraticCurveTo(12, -58, 14, -34); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  } else {
    ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(16, 8); ctx.lineTo(20 + Math.sin(t * 3) * 6, -32); ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 紧箍（疼） ---------------- */
function drawTightBand(ctx, x, y, t) {
  const k = 0.4 + Math.abs(Math.sin(t * 4)) * 0.6;
  // 痛感闪光
  for (let i = 0; i < 6; i++) {
    const a = i * (Math.PI / 3) + t;
    ctx.strokeStyle = `rgba(255,${180 + (i % 2) * 60},90,${0.7 * k})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * 26, y + Math.sin(a) * 26);
    ctx.lineTo(x + Math.cos(a) * (40 + k * 14), y + Math.sin(a) * (40 + k * 14));
    ctx.stroke();
  }
  const g = ctx.createRadialGradient(x, y, 4, x, y, 62);
  g.addColorStop(0, `rgba(255,206,110,${0.4 * k})`);
  g.addColorStop(1, 'rgba(255,180,80,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, 62, 0, TAU); ctx.fill();
}

/* ---------------- 背景：荒山野岭（更枯肃） ---------------- */
function drawCaokouBg(ctx, t, camX) {
  PD.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(30,22,18,0.62)');
  g.addColorStop(0.5, 'rgba(70,52,40,0.46)');
  g.addColorStop(1, 'rgba(20,14,10,0.7)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 枯树枝（前景）
  for (let i = 0; i < 4; i++) {
    const bx = ((i * 340 - camX * 0.75) % (W + 500) + W + 500) % (W + 500) - 250;
    ctx.strokeStyle = 'rgba(34,26,20,0.9)'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx, 470);
    ctx.quadraticCurveTo(bx - 30, 320, bx + 20, 200);
    ctx.stroke();
    ctx.lineWidth = 9;
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.moveTo(bx + (k - 1) * 6, 300 - k * 40);
      ctx.quadraticCurveTo(bx + 40 + k * 20, 280 - k * 40, bx + 70 + k * 14, 250 - k * 46);
      ctx.stroke();
    }
  }
}

/* ---------------- 终点：剪径山道（goalKind: bandit） ---------------- */
function drawBanditGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 山口杀气（暗红）
  const gl = ctx.createLinearGradient(0, by - 520, 0, by);
  gl.addColorStop(0, 'rgba(140,50,40,0)');
  gl.addColorStop(0.7, `rgba(150,60,44,${0.16 + Math.sin(t * 1.8) * 0.06})`);
  gl.addColorStop(1, 'rgba(170,70,50,0.26)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 300, by - 520, 600, 520);

  // 横在路中的大木（拦路） + 警示牌
  ctx.save();
  ctx.translate(cx, by - 44);
  ctx.rotate(-0.06);
  ctx.fillStyle = '#5A4028';
  ctx.fillRect(-210, -16, 420, 34);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.strokeRect(-210, -16, 420, 34);
  ctx.restore();
  oRR(ctx, cx - 118, by - 190, 236, 56, 6, '#2A1E14', '#C8A050', 2.6);
  ctx.fillStyle = '#F2DCA0';
  ctx.font = `800 26px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('此 山 是 我 开', cx, by - 162);

  // 强盗头目 + 3 名小盗
  drawBandit(ctx, cx + 120, by - 6, t, 2.5, true);
  drawBandit(ctx, cx - 140, by - 6, t + 0.4, 2.1, false);
  drawBandit(ctx, cx + 30, by - 6, t + 0.8, 2.1, false);
  // 地上被打倒的（横躺）
  ctx.save();
  ctx.translate(cx - 40, by - 20);
  ctx.rotate(1.42);
  drawBandit(ctx, 0, 0, t, 1.5, false);
  ctx.restore();

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.42 + i * 0.05) % 1;
    sparkle(ctx, cx - 220 + (i * 61) % 440, by - 30 - ph * 420, 2.6 + (i % 3), i % 2 ? '#F2C8A8' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'bandit') {
    PD.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  PD.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawBanditGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：草寇拦路 ---------------- */
function sceneRobbers(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1E18');
  g.addColorStop(0.36, '#4A382A');
  g.addColorStop(0.7, '#8A6A48');
  g.addColorStop(1, '#1A120E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 山坡剪影
  ctx.fillStyle = 'rgba(40,30,22,0.9)';
  ctx.beginPath();
  ctx.moveTo(0, 470); ctx.lineTo(0, 200);
  ctx.lineTo(200, 140); ctx.lineTo(420, 240); ctx.lineTo(700, 160);
  ctx.lineTo(980, 260); ctx.lineTo(W, 200); ctx.lineTo(W, 470);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#241A14';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3E2E20';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 唐僧（左，怒责）
  ctx.save();
  ctx.translate(230, 470); ctx.scale(2.4, 2.4);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 悟空（中，抱棒而立）
  ctx.save();
  ctx.translate(560, 470); ctx.scale(2.6, 2.6);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 强盗头目 + 小盗（右）
  drawBandit(ctx, 800, 470, t, 2.3, true);
  drawBandit(ctx, 920, 470, t + 0.5, 2.0, false);

  // 强盗话泡
  ctx.save();
  ctx.translate(760, 176);
  oRR(ctx, -132, -32, 264, 62, 14, 'rgba(255,240,224,0.95)', '#5A2E1E', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 28); ctx.lineTo(-64, 50); ctx.lineTo(-18, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,240,224,0.95)'; ctx.fill();
  ctx.fillStyle = '#3A1E12';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('留下买路钱来！不给便杀！', 0, -1);
  ctx.restore();
  // 唐僧话泡
  ctx.save();
  ctx.translate(250, 176);
  oRR(ctx, -120, -30, 240, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('悟空，莫要伤人性命！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#F2C8A8' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：逐悟空 ---------------- */
function sceneBanish(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#22182A');
  g.addColorStop(0.36, '#3A2C3E');
  g.addColorStop(0.7, '#7A5E4A');
  g.addColorStop(1, '#140E1C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#22181A';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A2A26';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 唐僧（左，合掌念咒）
  ctx.save();
  ctx.translate(280, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 悟空（中，抱头跪地，紧箍发金光）
  ctx.save();
  ctx.translate(640, 470); ctx.scale(2.6, 2.6);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };
  ctx.rotate(0.18);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  drawTightBand(ctx, 640, 322, t);
  // 落在一边的金箍棒
  ctx.save();
  ctx.translate(820, 452);
  ctx.rotate(0.16);
  ctx.strokeStyle = '#B83A2A'; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(70, 0); ctx.stroke();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 16;
  ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(-44, 0); ctx.moveTo(70, 0); ctx.lineTo(44, 0); ctx.stroke();
  ctx.restore();

  // 唐僧话泡
  ctx.save();
  ctx.translate(280, 168);
  oRR(ctx, -136, -34, 272, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('你连伤数命，我不要你做徒弟了', 0, -12);
  ctx.fillText('去罢！', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(660, 176);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('师父，莫念！莫念！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFD8C0' : '#FFFFFF');
  }
}

export const art = {
  ...PD,
  name: 'caokou',
  staticTiles: true,
  drawBackground: drawCaokouBg,
  drawEntities,
  scenes: {
    ...PD.scenes,
    robbers: sceneRobbers,
    banish: sceneBanish,
  },
};
