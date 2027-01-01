// ============================================================
//  levels/l34/art.js —— 32-2 · 莲花洞（theme: lianhua，基于 l27 heisong 派生）
//  第33回：银角大王持紫金红葫芦，叫名吸人；终点「紫金红葫芦」（goalKind: gourd）
//  两幕：银角叫名 / 悟空被收·变虫脱身
// ============================================================
import { art as HS } from '../l27/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 银角大王 ---------------- */
export function drawSilverHorn(ctx, x, y, t, s = 2.8) {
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
  ctx.restore();
}

/* ---------------- 金角大王（l35 复用） ---------------- */
export function drawGoldHorn(ctx, x, y, t, s = 2.8) {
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
function sceneCall(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#141C2C');
  g.addColorStop(0.36, '#2E3E52');
  g.addColorStop(0.68, '#5A6470');
  g.addColorStop(1, '#10161A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 山影 + 妖云
  ctx.fillStyle = 'rgba(20,28,38,0.9)';
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.quadraticCurveTo(240, 236, 480, 332);
  ctx.quadraticCurveTo(720, 244, W, 336);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#161E22';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2A343A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 银角大王（右，举葫芦叫名）
  drawSilverHorn(ctx, 700, 470, t, 2.9);
  // 葫芦放光（对着悟空）
  const bg = ctx.createRadialGradient(660, 380, 8, 660, 380, 150);
  bg.addColorStop(0, `rgba(255,150,110,${0.5 + Math.sin(t * 4) * 0.2})`);
  bg.addColorStop(1, 'rgba(220,80,60,0)');
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.arc(660, 380, 150, 0, TAU); ctx.fill();

  // 悟空（左，被吸得前倾、脚下悬空）
  ctx.save();
  ctx.translate(360 + Math.sin(t * 3) * 12, 452);
  ctx.rotate(0.18);
  ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: false, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 吸力线（从悟空到葫芦）
  for (let i = 0; i < 5; i++) {
    const ph = (t * 1.2 + i * 0.2) % 1;
    ctx.strokeStyle = `rgba(255,170,120,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(430 + ph * 190, 400 - i * 12 + Math.sin(t * 4 + i) * 8);
    ctx.quadraticCurveTo(520 + ph * 130, 386, 600, 388);
    ctx.stroke();
  }
  // 悟空的金箍棒脱手
  ctx.save();
  ctx.translate(250, 424);
  ctx.rotate(-0.5);
  ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-56, 0); ctx.lineTo(56, 0); ctx.stroke();
  ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 5.4;
  ctx.beginPath(); ctx.moveTo(-54, 0); ctx.lineTo(54, 0); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-62, -7, 12, 14); ctx.fillRect(50, -7, 12, 14);
  ctx.restore();

  // 银角的话（大字飘出，表示叫名）
  ctx.save();
  ctx.translate(660, 210);
  oRR(ctx, -118, -34, 236, 66, 14, 'rgba(255,246,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 30); ctx.lineTo(-64, 52); ctx.lineTo(-18, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,246,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#7A1A12';
  ctx.font = `800 26px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('孙行者！', 0, -2);
  ctx.restore();
  ctx.save();
  ctx.translate(470, 250);
  ctx.fillStyle = 'rgba(255,220,190,0.6)';
  ctx.font = `700 22px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('应一声 就进去了', 0, 0);
  ctx.restore();

  ctx.restore();

  // 妖云絮 + 星
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 141) % (W - 80), 40 + ph * 340, 2.4 + (i % 3), i % 2 ? '#FFE2D0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：装进葫芦 · 变虫脱身 ---------------- */
function sceneSwallow(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#101822');
  g.addColorStop(0.36, '#283648');
  g.addColorStop(0.68, '#4A5662');
  g.addColorStop(1, '#0E1418');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#141C20';
  ctx.fillRect(0, 330, W, H - 330);
  ctx.fillStyle = '#28323A';
  ctx.fillRect(0, 330, W, 6);

  ctx.save();
  ctx.translate(0, -74);

  // 银角（左，贴符封口）
  drawSilverHorn(ctx, 260, 470, t, 2.4);
  // 举着的葫芦（已封）
  ctx.save();
  ctx.translate(430, 360);
  ctx.rotate(0.1 + Math.sin(t * 1.6) * 0.05);
  const gg = ctx.createLinearGradient(-30, -40, 30, 44);
  gg.addColorStop(0, '#E04A38'); gg.addColorStop(0.5, '#A82A24'); gg.addColorStop(1, '#5E1512');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.ellipse(0, -24, 26, 30, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 26, 38, 40, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-24, 0); ctx.quadraticCurveTo(0, 6, 24, 0); ctx.stroke();
  // 封口符纸
  ctx.save();
  ctx.translate(0, -62);
  ctx.rotate(-0.1);
  oRR(ctx, -16, -24, 32, 46, 3, '#F6E6B0', '#B8742E', 1.8);
  ctx.fillStyle = '#8A2A20';
  ctx.font = `700 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('镇', 0, -8);
  ctx.fillText('封', 0, 8);
  ctx.restore();
  // 葫芦内透出的光（悟空在里面挣扎）
  const ig = ctx.createRadialGradient(0, 26, 4, 0, 26, 40);
  ig.addColorStop(0, `rgba(255,220,140,${0.4 + Math.sin(t * 5) * 0.2})`);
  ig.addColorStop(1, 'rgba(255,180,80,0)');
  ctx.fillStyle = ig;
  ctx.beginPath(); ctx.arc(0, 26, 40, 0, TAU); ctx.fill();
  ctx.restore();

  // 悟空（右，已变作一只小虫，从葫芦缝里钻出来）
  ctx.save();
  ctx.translate(700, 300);
  ctx.fillStyle = '#3A5A8A';
  ctx.beginPath(); ctx.ellipse(0, 0, 14, 9, 0.3, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(220,240,255,0.75)';
  ctx.beginPath(); ctx.ellipse(-5, -12, 12, 6, -0.6, 0, TAU); ctx.fill();
  ctx.restore();
  // 虚线：悟空 → 虫
  ctx.save();
  ctx.setLineDash([8, 8]);
  ctx.strokeStyle = 'rgba(200,230,255,0.5)'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(480, 380);
  ctx.quadraticCurveTo(600, 300, 688, 300);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  // 悟空（半透明原形，在右边现身）
  ctx.save();
  ctx.globalAlpha = 0.6;
  ctx.translate(830, 470);
  ctx.scale(2.1, 2.1);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 悟空的话泡
  ctx.save();
  ctx.translate(680, 170);
  oRR(ctx, -118, -30, 236, 58, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-46, 26); ctx.lineTo(-70, 48); ctx.lineTo(-22, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('哼，我老孙变个虫儿先出去！', 0, -2);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.4 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFE2C0' : '#FFFFFF');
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
