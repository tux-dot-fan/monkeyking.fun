// ============================================================
//  levels/l60/art.js —— 53-1 · 子母河（theme: zimu，基于 l53 tongtian 派生）
//  第53回：唐僧八戒误饮子母河水怀胎；悟空赴解阳山破儿洞取落胎泉水
//  终点「落胎泉」（goalKind: spring）
//  两幕：误饮子母河水 / 落胎泉取水
// ============================================================
import { art as TT } from '../l53/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 如意真仙（红孩儿的叔父） ---------------- */
export function drawRuyi(ctx, x, y, t, s = 2.5) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.4) * 1.2);
  // 道袍（赤红 + 金纹）
  const rg = ctx.createLinearGradient(0, -50, 0, 0);
  rg.addColorStop(0, '#C84A3A'); rg.addColorStop(0.6, '#8E2A22'); rg.addColorStop(1, '#4A1410');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-19, -34, -8, -46);
  ctx.lineTo(8, -46); ctx.quadraticCurveTo(19, -34, 16, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 金纹
  ctx.strokeStyle = 'rgba(232,196,90,0.6)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-13, -14); ctx.quadraticCurveTo(0, -8, 13, -14); ctx.stroke();
  // 头 + 长须 + 火红发
  sph(ctx, 0, -56, 9.6, 10, '#F0C8A0', '#E0B088', '#C09068', INK, 1.4);
  ctx.fillStyle = '#B8342A';
  ctx.beginPath();
  ctx.moveTo(-10, -62); ctx.quadraticCurveTo(-12, -80, 0, -82);
  ctx.quadraticCurveTo(12, -80, 10, -62);
  ctx.quadraticCurveTo(0, -70, -10, -62); ctx.closePath(); ctx.fill();
  // 须（三绺）
  ctx.strokeStyle = '#DDD8CC'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (const sd of [-1, 0, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 3, -48);
    ctx.quadraticCurveTo(sd * 6, -34, sd * 2, -22);
    ctx.stroke();
  }
  // 凶眉 / 眼
  ctx.strokeStyle = '#3A2018'; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-7, -60); ctx.lineTo(-2, -57);
  ctx.moveTo(7, -60); ctx.lineTo(2, -57);
  ctx.stroke();
  ctx.fillStyle = '#2A1810';
  ctx.beginPath(); ctx.arc(-4, -55, 1.8, 0, TAU); ctx.arc(4, -55, 1.8, 0, TAU); ctx.fill();
  // 金冠
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-9, -68); ctx.lineTo(-9, -78); ctx.lineTo(-3, -72);
  ctx.lineTo(0, -82); ctx.lineTo(3, -72); ctx.lineTo(9, -78);
  ctx.lineTo(9, -68); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.1; ctx.stroke();
  // 如意金钩（兵器，弯钩）
  ctx.strokeStyle = '#C8D0D8'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(22, 2); ctx.lineTo(22, -46);
  ctx.quadraticCurveTo(22, -70, 34, -66);
  ctx.stroke();
  ctx.restore();
}

/* ---------------- 落胎泉（井/泉眼） ---------------- */
export function drawSpringWell(ctx, cx, by, t, s = 1) {
  ctx.save();
  ctx.translate(cx, by); ctx.scale(s, s);
  // 石井栏
  ctx.fillStyle = '#6A7472';
  ctx.beginPath(); ctx.ellipse(0, -30, 120, 40, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 井口（清泉）+ 井壁
  ctx.fillStyle = '#0E3A48';
  ctx.beginPath(); ctx.ellipse(0, -34, 86, 26, 0, 0, TAU); ctx.fill();
  // 泉水（亮青，冒泡）
  const wg = ctx.createRadialGradient(0, -42, 8, 0, -42, 90);
  wg.addColorStop(0, '#8AF0E8'); wg.addColorStop(1, 'rgba(60,180,190,0.7)');
  ctx.fillStyle = wg;
  ctx.beginPath(); ctx.ellipse(0, -40, 74, 20, 0, 0, TAU); ctx.fill();
  for (let i = 0; i < 8; i++) {
    const ph = (t * 1.2 + i * 0.125) % 1;
    ctx.strokeStyle = `rgba(210,250,248,${0.6 * (1 - ph)})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(-64 + (i * 31) % 128, -40, 4 + ph * 12, 0, TAU);
    ctx.stroke();
  }
  // 井半石座
  ctx.fillStyle = '#545E5C';
  ctx.fillRect(-130, -34, 260, 34);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
  ctx.strokeRect(-130, -34, 260, 34);
  ctx.restore();
}

/* ---------------- 终点：落胎泉（goalKind: spring） ---------------- */
function drawSpringGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 泉上清光（青白，向上冲）
  const gl = ctx.createLinearGradient(0, by - 560, 0, by);
  gl.addColorStop(0, 'rgba(150,240,240,0)');
  gl.addColorStop(0.6, `rgba(130,230,235,${0.2 + Math.sin(t * 1.9) * 0.07})`);
  gl.addColorStop(1, 'rgba(180,250,248,0.32)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 260, by - 560, 520, 560);

  drawSpringWell(ctx, cx, by, t, 1.5);
  // 泉眼冲起的水柱
  for (let i = 0; i < 5; i++) {
    const ph = (t * 1.1 + i * 0.2) % 1;
    ctx.fillStyle = `rgba(200,250,250,${0.5 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(cx - 40 + i * 20, by - 60 - ph * 240, 6 - ph * 3, 20 - ph * 10, 0, 0, TAU);
    ctx.fill();
  }
  // 泉边石头刻字
  oRR(ctx, cx - 150, by - 96, 108, 34, 5, '#3E4A48', '#A8DCD8', 2);
  ctx.fillStyle = '#C8F2EE';
  ctx.font = `800 17px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('落胎泉', cx - 96, by - 79);

  // 如意真仙（守在泉边）
  drawRuyi(ctx, cx + 190, by - 6, t, 2.1);

  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.42 + i * 0.045) % 1;
    sparkle(ctx, cx - 200 + (i * 61) % 400, by - 30 - ph * 460, 2.6 + (i % 3), i % 2 ? '#B8F4F0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'spring') {
    TT.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  TT.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawSpringGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：误饮子母河水 ---------------- */
function sceneRiver(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E3A48');
  g.addColorStop(0.36, '#3E6A78');
  g.addColorStop(0.72, '#A8C8C0');
  g.addColorStop(1, '#10201E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 河面
  const wg = ctx.createLinearGradient(0, 420, 0, H);
  wg.addColorStop(0, 'rgba(120,214,214,0.95)');
  wg.addColorStop(1, 'rgba(40,110,116,0.96)');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 420, W, H - 420);
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = `rgba(220,244,244,${0.2 + i * 0.06})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 30) {
      const yy = 448 + i * 32 + Math.sin(x * 0.028 + t * 1.5 + i) * 8;
      if (x === -20) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // 芦苇
  for (let i = 0; i < 9; i++) {
    const rx = 60 + i * 130;
    ctx.strokeStyle = '#4A6A4A'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(rx, 424);
    ctx.quadraticCurveTo(rx + Math.sin(t * 1.4 + i) * 14, 360, rx + Math.sin(t * 1.4 + i) * 22, 300);
    ctx.stroke();
  }
  // 岸（左）
  ctx.fillStyle = '#3A4A3E';
  ctx.beginPath();
  ctx.moveTo(0, 424); ctx.lineTo(360, 424); ctx.lineTo(300, 470); ctx.lineTo(0, 470);
  ctx.closePath(); ctx.fill();

  ctx.save();
  ctx.translate(0, -92);

  // 唐僧（左，捧碗饮水腹痛）
  ctx.save();
  ctx.translate(240, 436); ctx.scale(2.3, 2.3);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 唐僧手里的钵（盛着河水）
  ctx.save();
  ctx.translate(300, 404);
  ctx.fillStyle = '#8A7A5A';
  ctx.beginPath();
  ctx.moveTo(-20, -12); ctx.quadraticCurveTo(0, 14, 20, -12); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.fillStyle = '#8AF0E8';
  ctx.beginPath(); ctx.ellipse(0, -12, 18, 6, 0, 0, TAU); ctx.fill();
  ctx.restore();
  // 八戒（中，捂着肚子）
  ctx.save();
  ctx.translate(450, 440); ctx.scale(2.4, 2.4);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 八戒双手捂肚
  ctx.fillStyle = '#FFC8C0';
  for (const dx of [-24, 24]) {
    ctx.beginPath(); ctx.ellipse(450 + dx, 406 + Math.sin(t * 3 + dx) * 2, 13, 10, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  }
  // 悟空（右，指着河水大笑）
  ctx.save();
  ctx.translate(700, 436); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 河名石
  ctx.fillStyle = '#4A5450';
  ctx.fillRect(846, 404, 136, 68);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.strokeRect(846, 404, 136, 68);
  ctx.fillStyle = '#3A443E';
  ctx.fillRect(830, 466, 168, 16);
  ctx.strokeRect(830, 466, 168, 16);
  ctx.fillStyle = '#D8F2EE';
  ctx.font = `800 30px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('子母河', 914, 438);

  // 八戒话泡
  ctx.save();
  ctx.translate(440, 176);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 30); ctx.lineTo(64, 52); ctx.lineTo(16, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textBaseline = 'middle';
  ctx.fillText('喝了这河水，肚子怎么疼起来了？', 0, -12);
  ctx.fillText('还鼓起来了！', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(740, 180);
  oRR(ctx, -120, -30, 240, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('哈哈！这是子母河，喝了会怀胎！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#DCF4F0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：落胎泉取水 ---------------- */
function sceneSpring(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#16262E');
  g.addColorStop(0.36, '#2A4450');
  g.addColorStop(0.72, '#5A7A76');
  g.addColorStop(1, '#0C1418');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 山壁
  ctx.fillStyle = '#22303A';
  ctx.beginPath();
  ctx.moveTo(0, 470); ctx.lineTo(0, 140); ctx.lineTo(240, 90);
  ctx.lineTo(520, 180); ctx.lineTo(820, 100); ctx.lineTo(W, 190);
  ctx.lineTo(W, 470); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1A242C';
  ctx.fillRect(0, 470, W, H - 470);

  ctx.save();
  ctx.translate(0, -74);

  // 落胎泉（中）
  drawSpringWell(ctx, 520, 470, t, 1.35);
  // 泉上清光
  const gl = ctx.createLinearGradient(0, 180, 0, 470);
  gl.addColorStop(0, 'rgba(150,240,240,0)');
  gl.addColorStop(1, `rgba(160,246,244,${0.28 + Math.sin(t * 1.9) * 0.08})`);
  ctx.fillStyle = gl;
  ctx.fillRect(360, 180, 320, 290);

  // 如意真仙（右，被赶走/拦着）
  drawRuyi(ctx, 860, 470, t, 2.3);

  // 悟空（左，捧钵舀水）
  ctx.save();
  ctx.translate(220, 470); ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 手中的钵（盛着泉水）
  ctx.save();
  ctx.translate(292, 400);
  ctx.fillStyle = '#8A7A5A';
  ctx.beginPath();
  ctx.moveTo(-26, -16); ctx.quadraticCurveTo(0, 16, 26, -16); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.fillStyle = '#8AF0E8';
  ctx.beginPath(); ctx.ellipse(0, -16, 24, 8, 0, 0, TAU); ctx.fill();
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(230, 168);
  oRR(ctx, -120, -30, 240, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('落胎泉水舀来了，一口就好！', 0, -1);
  ctx.restore();
  // 真仙话泡
  ctx.save();
  ctx.translate(800, 190);
  oRR(ctx, -130, -32, 260, 62, 13, 'rgba(255,240,232,0.95)', '#8A2A20', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 28); ctx.lineTo(-64, 50); ctx.lineTo(-18, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,240,232,0.95)'; ctx.fill();
  ctx.fillStyle = '#7A1E18';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('你救了红孩儿，还想取我的水？', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#B8F4F0' : '#FFFFFF');
  }
}

export const art = {
  ...TT,
  name: 'zimu',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...TT.scenes,
    river: sceneRiver,
    spring: sceneSpring,
  },
};
