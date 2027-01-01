// ============================================================
//  levels/l88/art.js —— 85-1 · 隐雾山（theme: yinwu，基于 l81 shituo 派生）
//  第85-86回：隐雾山折岳连环洞 艾叶花皮豹子精（南山大王）用「分瓣梅花计」
//            以假人头骗八戒；悟空夜探，火烧连环洞
//  终点「隐雾山」（goalKind: leopard）
//  两幕：豹子精 / 假人头
// ============================================================
import { art as ST } from '../l81/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 艾叶花皮豹子精（南山大王） ---------------- */
export function drawLeopard(ctx, x, y, t, s = 2.4) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 1.2);
  // 兽身（黄花豹皮）
  const g = ctx.createLinearGradient(0, -110, 0, -30);
  g.addColorStop(0, '#F0C24A'); g.addColorStop(0.6, '#D89A2A'); g.addColorStop(1, '#8A5E16');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-40, -34); ctx.quadraticCurveTo(-46, -80, -36, -106);
  ctx.lineTo(36, -106); ctx.quadraticCurveTo(46, -80, 40, -34);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // **艾叶斑纹**（环状花斑）
  ctx.fillStyle = 'rgba(60,36,10,0.75)';
  for (let i = 0; i < 8; i++) {
    const bx = -26 + (i % 4) * 18;
    const by = -92 + Math.floor(i / 4) * 26;
    ctx.beginPath();
    ctx.ellipse(bx, by, 6.4, 5, 0.4, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#E8B63A';
    ctx.beginPath(); ctx.ellipse(bx, by, 2.6, 2, 0.4, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(60,36,10,0.75)';
  }
  // 爪
  for (const cx of [-30, 30]) {
    ctx.fillStyle = '#C08A24';
    ctx.beginPath(); ctx.ellipse(cx, -34, 13, 9, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
    // 爪尖
    for (let k = -1; k <= 1; k++) {
      ctx.strokeStyle = '#FFF6E0'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(cx + k * 6, -28); ctx.lineTo(cx + k * 6, -22); ctx.stroke();
    }
  }
  // 尾（长，卷）
  ctx.strokeStyle = '#D89A2A'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(40, -60);
  ctx.quadraticCurveTo(86, -70 + Math.sin(t * 2.6) * 10, 82, -112);
  ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 头（豹面）
  ctx.fillStyle = '#E8B43A';
  ctx.beginPath(); ctx.arc(0, -124, 28, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 圆耳
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#D89A2A';
    ctx.beginPath(); ctx.arc(sd * 22, -146, 10, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  }
  // 脸斑
  ctx.fillStyle = 'rgba(60,36,10,0.6)';
  for (const [sx, sy] of [[-12, -134], [12, -134], [-6, -116], [6, -116]]) {
    ctx.beginPath(); ctx.arc(sx, sy, 3.2, 0, TAU); ctx.fill();
  }
  // 眼（绿黄，凶）
  ctx.fillStyle = '#D8F04A';
  ctx.beginPath(); ctx.arc(-10, -126, 6.4, 0, TAU); ctx.arc(10, -126, 6.4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1A1408';
  ctx.beginPath(); ctx.arc(-10, -126, 2.8, 0, TAU); ctx.arc(10, -126, 2.8, 0, TAU); ctx.fill();
  // 鼻 / 口 / 獠牙
  ctx.fillStyle = '#C05A4A';
  ctx.beginPath(); ctx.ellipse(0, -116, 6, 4, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#2A1A10'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(0, -110, 10, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.fillStyle = '#FFF6E0';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 8, -108); ctx.lineTo(sd * 10, -96); ctx.lineTo(sd * 13, -108);
    ctx.closePath(); ctx.fill();
  }
  // 须
  ctx.strokeStyle = 'rgba(255,250,230,0.8)'; ctx.lineWidth = 1.6;
  for (const sd of [-1, 1]) {
    for (let k = 0; k < 2; k++) {
      ctx.beginPath();
      ctx.moveTo(sd * 16, -114 + k * 4);
      ctx.lineTo(sd * 32, -118 + k * 8);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/* ---------------- 假人头（柳树根刻的假人头） ---------------- */
export function drawFakeHead(ctx, x, y, t, s = 1.8) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 2) * 3); ctx.scale(s, s);
  // 木纹头
  const g = ctx.createRadialGradient(-8, -8, 4, 0, 0, 42);
  g.addColorStop(0, '#E0C088'); g.addColorStop(1, '#8A6A3A');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(0, -26, 30, 34, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 木纹
  ctx.strokeStyle = 'rgba(90,64,30,0.5)'; ctx.lineWidth = 2;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.ellipse(i * 12, -26, 8, 26, 0.2, 0, TAU);
    ctx.stroke();
  }
  // 血污（假）
  ctx.fillStyle = `rgba(190,40,40,${0.75})`;
  ctx.beginPath();
  ctx.ellipse(0, 6, 16, 8, 0, 0, TAU);
  ctx.fill();
  // 眼（空洞）
  ctx.fillStyle = '#3A2A18';
  ctx.beginPath(); ctx.ellipse(-11, -32, 6, 4, 0, 0, TAU); ctx.ellipse(11, -32, 6, 4, 0, 0, TAU); ctx.fill();
  // 嘴（刻的）
  ctx.strokeStyle = '#3A2A18'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, -16, 10, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();
}

/* ---------------- 背景：隐雾山（浓雾 + 连环洞） ---------------- */
function drawYinwuBg(ctx, t, camX) {
  ST.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(30,34,44,0.62)');
  g.addColorStop(0.5, 'rgba(70,74,86,0.5)');
  g.addColorStop(1, 'rgba(18,20,26,0.68)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 浓雾带（视差 0.6 慢飘）
  for (let i = 0; i < 4; i++) {
    const fx = ((i * 420 - camX * 0.6 + t * 22) % (W + 600) + W + 600) % (W + 600) - 300;
    ctx.fillStyle = `rgba(214,220,232,${0.1 + (i % 2) * 0.05})`;
    ctx.beginPath();
    ctx.ellipse(fx, 330 + (i % 3) * 46, 320, 54, 0, 0, TAU);
    ctx.fill();
  }
}

/* ---------------- 终点：隐雾山（goalKind: leopard） ---------------- */
function drawLeopardGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  // 妖雾（灰白）
  const gl = ctx.createRadialGradient(cx, by - 240, 40, cx, by - 240, 440);
  gl.addColorStop(0, `rgba(210,220,240,${0.24 + Math.sin(t * 1.6) * 0.07})`);
  gl.addColorStop(1, 'rgba(190,200,220,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 640, 920, 680);

  // 山（雾中三峰）
  ctx.fillStyle = '#2A3040';
  ctx.beginPath();
  ctx.moveTo(cx - 330, by); ctx.lineTo(cx - 230, by - 240);
  ctx.lineTo(cx - 80, by - 310); ctx.lineTo(cx + 60, by - 210);
  ctx.lineTo(cx + 200, by - 300); ctx.lineTo(cx + 330, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 连环洞（三层洞门）
  ctx.fillStyle = '#0E1018';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(cx - 90 + i * 100, by);
    ctx.quadraticCurveTo(cx - 70 + i * 100, by - 150, cx - 40 + i * 100, by - 160);
    ctx.quadraticCurveTo(cx - 10 + i * 100, by - 150, cx + 10 + i * 100, by);
    ctx.closePath(); ctx.fill();
  }
  // 匾「隐雾山」
  oRR(ctx, cx - 104, by - 262, 208, 50, 6, '#141820', '#B8C8E0', 2.8);
  ctx.fillStyle = '#E4ECFA';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('隐 雾 山', cx, by - 236);

  // 豹子精（中）
  drawLeopard(ctx, cx, by - 6, t, 1.6);
  // 假人头（悬在旁边）
  drawFakeHead(ctx, cx + 220, by - 60, t, 1.2);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 260 + (i * 61) % 520, by - 30 - ph * 480, 2.8 + (i % 3), i % 2 ? '#DCE6F4' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'leopard') {
    ST.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  ST.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawLeopardGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：豹子精 ---------------- */
function sceneLeopard(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A1E2A');
  g.addColorStop(0.36, '#333A4C');
  g.addColorStop(0.72, '#8A8E9E');
  g.addColorStop(1, '#12141C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 云雾
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = `rgba(214,220,232,${0.14 + (i % 2) * 0.06})`;
    ctx.beginPath();
    ctx.ellipse(120 + i * 240, 250 + (i % 3) * 50 + Math.sin(t * 0.9 + i) * 8, 150, 34, 0, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#141822';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#343A48';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 豹子精（右）
  drawLeopard(ctx, 700, 470, t, 1.9);
  // 悟空（左）
  ctx.save();
  ctx.translate(230, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 八戒（中左，哭）
  ctx.save();
  ctx.translate(430, 470); ctx.scale(2.1, 2.1);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pb, t);
  ctx.restore();

  // 豹子精话泡
  ctx.save();
  ctx.translate(700, 140);
  oRR(ctx, -150, -34, 300, 68, 14, 'rgba(250,252,255,0.95)', '#6A5A18', 2.4);
  ctx.beginPath();
  ctx.moveTo(-50, 30); ctx.lineTo(-74, 52); ctx.lineTo(-26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(250,252,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#3A3008';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我南山大王有「分瓣梅花计」', 0, -12);
  ctx.fillText('送他个假人头，看他死心', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(230, 176);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('这豹子，老孙夜间摸他洞去！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#DCE6F4' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：假人头 ---------------- */
function sceneHead(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A1E2A');
  g.addColorStop(0.36, '#333A4C');
  g.addColorStop(0.72, '#8A8E9E');
  g.addColorStop(1, '#12141C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#141822';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#343A48';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 假人头（中，放大了举着）
  drawFakeHead(ctx, 520, 380, t, 2.4);
  // 八戒（左，捧着哭）
  ctx.save();
  ctx.translate(250, 470); ctx.scale(2.2, 2.2);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 悟空（右，看破，笑）
  ctx.save();
  ctx.translate(780, 470); ctx.scale(2.3, 2.3);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 火光（准备火烧连环洞）
  for (let i = 0; i < 8; i++) {
    const ph = (t * 1.1 + i * 0.12) % 1;
    ctx.fillStyle = `rgba(255,${140 + (i % 2) * 60},50,${0.7 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(900 + (i * 47) % 90, 420 - ph * 180, 6 + ph * 12, 0, TAU);
    ctx.fill();
  }

  // 八戒话泡
  ctx.save();
  ctx.translate(250, 150);
  oRR(ctx, -120, -32, 240, 62, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 28); ctx.lineTo(64, 50); ctx.lineTo(20, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#7A4A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('师父啊！你死得好苦！', 0, -1);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(780, 160);
  oRR(ctx, -140, -32, 280, 64, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 28); ctx.lineTo(-64, 50); ctx.lineTo(-18, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#7A2010';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('呆子！这是柳树根刻的假人头', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#DCE6F4' : '#FFFFFF');
  }
}

export const art = {
  ...ST,
  name: 'yinwu',
  staticTiles: true,
  drawBackground: drawYinwuBg,
  drawEntities,
  scenes: {
    ...ST.scenes,
    leopard: sceneLeopard,
    head: sceneHead,
  },
};
