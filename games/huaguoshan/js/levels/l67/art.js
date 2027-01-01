// ============================================================
//  levels/l67/art.js —— 60-1 · 一调芭蕉扇（theme: bajiao，基于 l66 huoyanshan 派生）
//  第60回：翠云山芭蕉洞，罗刹女（铁扇仙）；悟空变虫入腹，讨来一把假扇
//  终点「芭蕉扇」（goalKind: fan）
//  两幕：罗刹女一扇 / 变虫入腹
// ============================================================
import { art as HY } from '../l66/art.js';
import { drawFan } from '../l66/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';

/* ---------------- 罗刹女（铁扇公主） ---------------- */
export function drawLuocha(ctx, x, y, t, s = 2.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 1.0);
  // 战裙甲（青黑 + 金）
  const rg = ctx.createLinearGradient(0, -52, 0, 0);
  rg.addColorStop(0, '#4A6A5E'); rg.addColorStop(0.55, '#2A443E'); rg.addColorStop(1, '#12211E');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-17, 0); ctx.quadraticCurveTo(-20, -34, -9, -48);
  ctx.lineTo(9, -48); ctx.quadraticCurveTo(20, -34, 17, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 金甲纹
  ctx.strokeStyle = 'rgba(232,196,90,0.7)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-14, -16); ctx.quadraticCurveTo(0, -10, 14, -16); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-16, -32); ctx.quadraticCurveTo(0, -26, 16, -32); ctx.stroke();
  // 头 + 高髻（凤钗）
  ctx.fillStyle = '#1E1620';
  ctx.beginPath(); ctx.ellipse(0, -56, 12, 13, 0, 0, TAU); ctx.fill();
  sph(ctx, 0, -56, 9, 9.4, '#F6E0D2', '#EAC6B4', '#C89E8C', INK, 1.4);
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-12, -66); ctx.quadraticCurveTo(0, -80, 12, -66);
  ctx.lineTo(8, -62); ctx.lineTo(-8, -62); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#B83A2E'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(8, -68); ctx.lineTo(20, -74); ctx.stroke();
  // 眉（怒）/ 眼 / 唇（红）
  ctx.strokeStyle = '#2A1A22'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(-7, -60); ctx.lineTo(-2, -58); ctx.moveTo(7, -60); ctx.lineTo(2, -58); ctx.stroke();
  ctx.fillStyle = '#2A1A22';
  ctx.beginPath(); ctx.arc(-3.4, -56, 1.8, 0, TAU); ctx.arc(3.4, -56, 1.8, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#B8303C'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -48, 3.4, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  // 双剑
  for (const sd of [-1, 1]) {
    ctx.save();
    ctx.translate(sd * 20, -26);
    ctx.rotate(sd * 0.3);
    ctx.strokeStyle = '#C8D2D8'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, -44); ctx.stroke();
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(-5, -6, 10, 8);
    ctx.restore();
  }
  ctx.restore();
}

/* ---------------- 芭蕉洞（翠云山） ---------------- */
export function drawBajiaoCave(ctx, cx, by, t, s = 1) {
  ctx.save();
  ctx.translate(cx, by); ctx.scale(s, s);
  // 山崖（青绿）
  ctx.fillStyle = '#24463A';
  ctx.beginPath();
  ctx.moveTo(-300, 0); ctx.lineTo(-260, -300);
  ctx.quadraticCurveTo(-40, -420, 80, -330);
  ctx.lineTo(230, -130); ctx.lineTo(280, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 洞口
  ctx.fillStyle = '#0C1A14';
  ctx.beginPath();
  ctx.moveTo(-110, 0); ctx.lineTo(-100, -180);
  ctx.quadraticCurveTo(0, -260, 100, -180);
  ctx.lineTo(110, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4A7A62'; ctx.lineWidth = 6; ctx.stroke();
  // 匾「芭蕉洞」
  oRR(ctx, -104, -370, 208, 48, 6, '#12201A', '#E8C45A', 2.8);
  ctx.fillStyle = '#F2E0A0';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('芭 蕉 洞', 0, -345);
  // 洞口两侧大芭蕉叶
  for (const sd of [-1, 1]) {
    ctx.save();
    ctx.translate(sd * 170, -10);
    ctx.rotate(sd * 0.3);
    ctx.fillStyle = '#3E8A54';
    for (let i = 0; i < 4; i++) {
      const a = -0.5 + i * 0.34;
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(0, -110, 34, 110, 0, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = 'rgba(20,60,34,0.6)'; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -210); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }
  ctx.restore();
}

/* ---------------- 终点：芭蕉扇（goalKind: fan） ---------------- */
function drawFanGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  // 扇风清气（绿光）
  const gl = ctx.createRadialGradient(cx, by - 240, 30, cx, by - 240, 420);
  gl.addColorStop(0, `rgba(160,240,180,${0.26 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(120,220,160,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 440, by - 660, 880, 700);

  drawBajiaoCave(ctx, cx, by, t, 1.0);

  // 巨大的芭蕉扇（悬在洞前）
  ctx.save();
  ctx.translate(cx + 30, by - 120);
  drawFan(ctx, 0, 0, t, 2.6, false);
  ctx.restore();

  // 罗刹女（洞前持扇）
  drawLuocha(ctx, cx - 200, by - 6, t, 2.0);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 240 + (i * 61) % 480, by - 30 - ph * 480, 2.8 + (i % 3), i % 2 ? '#C8F4D0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'fan') {
    HY.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  HY.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawFanGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：罗刹女一扇 ---------------- */
function sceneLuocha(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#14261E');
  g.addColorStop(0.36, '#24483A');
  g.addColorStop(0.72, '#6A9A78');
  g.addColorStop(1, '#0C1812');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远处火焰山余火（一线）
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = `rgba(255,${140 + (i % 2) * 40},60,${0.5})`;
    ctx.beginPath();
    ctx.ellipse(60 + i * 190, 462, 54, 20 + Math.sin(t * 2 + i) * 6, 0, 0, TAU);
    ctx.fill();
  }
  // 芭蕉叶（前景大叶）
  for (let i = 0; i < 4; i++) {
    const bx = 80 + i * 300;
    ctx.save();
    ctx.translate(bx, 470);
    ctx.rotate(-0.18 + i * 0.1 + Math.sin(t * 1.1 + i) * 0.03);
    ctx.fillStyle = '#2E6E44';
    ctx.beginPath(); ctx.ellipse(0, -190, 60, 200, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(16,50,28,0.6)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -380); ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = '#16261E';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2E4A3A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 罗刹女（中，举扇）
  drawLuocha(ctx, 560, 470, t, 2.6);
  drawFan(ctx, 620, 340, t, 1.7, false);
  // 扇出的狂风（弧线，把悟空吹得后退）
  for (let i = 0; i < 5; i++) {
    const ph = (t * 1.3 + i * 0.2) % 1;
    ctx.strokeStyle = `rgba(220,250,230,${0.55 * (1 - ph)})`;
    ctx.lineWidth = 9 - i;
    ctx.beginPath();
    ctx.arc(600, 300, 100 + ph * 280, Math.PI * 0.72, Math.PI * 1.1);
    ctx.stroke();
  }

  // 悟空（左，被吹得直往后退）
  ctx.save();
  ctx.translate(250, 460 + Math.sin(t * 3) * 4);
  ctx.scale(2.4, 2.4);
  ctx.rotate(-0.22);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 罗刹女话泡
  ctx.save();
  ctx.translate(540, 150);
  oRR(ctx, -150, -36, 300, 72, 14, 'rgba(240,252,240,0.95)', '#2E5A3E', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 32); ctx.lineTo(-64, 54); ctx.lineTo(-18, 32);
  ctx.closePath(); ctx.fillStyle = 'rgba(240,252,240,0.95)'; ctx.fill();
  ctx.fillStyle = '#1E3A24';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('泼猴！你害我孩儿红孩儿', 0, -13);
  ctx.fillText('还想借扇？吃我一扇！', 0, 13);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(240, 186);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('这风好大！站不住脚！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.32 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#C8F4D0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：变虫入腹 ---------------- */
function sceneTummy(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#16281F');
  g.addColorStop(0.36, '#2A4C3C');
  g.addColorStop(0.72, '#78A886');
  g.addColorStop(1, '#0C1812');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#18281F';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#32503C';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 罗刹女（中，捂着肚子弯身）
  ctx.save();
  ctx.translate(520, 470);
  ctx.rotate(0.16);
  drawLuocha(ctx, 0, 0, t, 2.7);
  ctx.restore();
  // 腹中悟空（半透明小虫，标在肚子上）
  ctx.save();
  ctx.translate(520, 388);
  ctx.fillStyle = 'rgba(255,246,190,0.9)';
  ctx.beginPath(); ctx.ellipse(0, 0, 16, 10, 0.3, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 2; ctx.stroke();
  // 痛感放射线
  const k = 0.5 + Math.abs(Math.sin(t * 4)) * 0.5;
  for (let i = 0; i < 8; i++) {
    const a = i * (Math.PI / 4) + t;
    ctx.strokeStyle = `rgba(255,220,140,${0.7 * k})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 26, Math.sin(a) * 26);
    ctx.lineTo(Math.cos(a) * (44 + k * 18), Math.sin(a) * (44 + k * 18));
    ctx.stroke();
  }
  ctx.restore();

  // 掉在地上的假扇
  ctx.save();
  ctx.translate(300, 452);
  ctx.rotate(0.2);
  drawFan(ctx, 0, 0, t, 1.3, true);
  ctx.restore();

  // 罗刹女话泡
  ctx.save();
  ctx.translate(520, 140);
  oRR(ctx, -150, -36, 300, 72, 14, 'rgba(240,252,240,0.95)', '#2E5A3E', 2.2);
  ctx.beginPath();
  ctx.moveTo(60, 32); ctx.lineTo(84, 54); ctx.lineTo(36, 32);
  ctx.closePath(); ctx.fillStyle = 'rgba(240,252,240,0.95)'; ctx.fill();
  ctx.fillStyle = '#1E3A24';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('大圣饶命！扇子给你便是！', 0, -13);
  ctx.fillText('（她把一把假扇递了出去）', 0, 13);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(250, 200);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('借扇不借？我出来！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#C8F4D0' : '#FFFFFF');
  }
}

export const art = {
  ...HY,
  name: 'bajiao',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...HY.scenes,
    luocha: sceneLuocha,
    tummy: sceneTummy,
  },
};
