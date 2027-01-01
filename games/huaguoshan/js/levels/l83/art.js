// ============================================================
//  levels/l83/art.js —— 77-1 · 如来收大鹏（theme: rulai，基于 l82 shituodong 派生）
//  第77回：悟空请来如来，文殊普贤收青狮白象，如来以金光收大鹏金翅雕
//  终点「灵山金光」（goalKind: dapeng）
//  两幕：诸佛降临 / 如来收大鹏
// ============================================================
import { art as SD, drawHair } from '../l82/art.js';
import { drawBlueLion, drawWhiteElephant, drawDapeng } from '../l81/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 如来（金身，螺髻，掌中金莲） ---------------- */
export function drawRulai(ctx, x, y, t, s = 2.4) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 佛光（三层圆轮）
  for (let i = 0; i < 3; i++) {
    const r = 96 - i * 22;
    const g = ctx.createRadialGradient(0, -150, r * 0.2, 0, -150, r);
    g.addColorStop(0, `rgba(255,246,190,${0.34 + Math.sin(t * 1.4 + i) * 0.08})`);
    g.addColorStop(1, 'rgba(255,230,150,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, -150, r, 0, TAU); ctx.fill();
  }
  // 千叶莲台
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI * 0.1 - i * (Math.PI * 0.8 / 8);
    ctx.fillStyle = i % 2 ? '#F6E4F0' : '#F2D8E8';
    ctx.beginPath();
    ctx.ellipse(Math.cos(a) * 48, -10 + Math.sin(a) * 14, 26, 12, a, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#C8A0B8'; ctx.lineWidth = 1.8; ctx.stroke();
  }
  // 佛身（金）
  const bg = ctx.createLinearGradient(0, -130, 0, -14);
  bg.addColorStop(0, '#FFE89A'); bg.addColorStop(0.5, '#F0C24A'); bg.addColorStop(1, '#B8821E');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-56, -14); ctx.quadraticCurveTo(-66, -94, -30, -128);
  ctx.lineTo(30, -128); ctx.quadraticCurveTo(66, -94, 56, -14);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 袈裟格纹（红金）
  ctx.strokeStyle = 'rgba(180,60,50,0.45)'; ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-52 + i * 6, -30 - i * 22);
    ctx.lineTo(52 - i * 6, -30 - i * 22);
    ctx.stroke();
  }
  // 头
  sph(ctx, 0, -164, 30, 32, '#FFEFC8', '#F6DCA8', '#D0AC72', INK, 2.4);
  // 螺髻（头顶颗粒）
  ctx.fillStyle = '#2A2018';
  for (let i = 0; i < 7; i++) {
    const a = Math.PI + i * (Math.PI / 6);
    ctx.beginPath(); ctx.arc(Math.cos(a) * 22, -178 + Math.sin(a) * 20, 6, 0, TAU); ctx.fill();
  }
  ctx.beginPath(); ctx.arc(0, -200, 12, 0, TAU); ctx.fill();
  // 白毫相光（眉间）
  ctx.fillStyle = `rgba(255,255,255,${0.85 + Math.sin(t * 3) * 0.15})`;
  ctx.beginPath(); ctx.arc(0, -168, 4.4, 0, TAU); ctx.fill();
  // 眼（垂目）
  ctx.strokeStyle = '#3A2A18'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(-11, -160, 7, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.arc(11, -160, 7, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  // 唇
  ctx.strokeStyle = '#C84A3A'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(0, -146, 8, 0.18 * Math.PI, 0.82 * Math.PI); ctx.stroke();
  // 耳（长）
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#FFE8BE';
    ctx.beginPath(); ctx.ellipse(sd * 30, -160, 6, 20, sd * 0.15, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  }
  // 右手（施无畏印，向前伸）
  ctx.save();
  ctx.translate(58, -96);
  ctx.rotate(-0.2 + Math.sin(t * 1.2) * 0.04);
  ctx.fillStyle = '#FFE8BE';
  ctx.beginPath(); ctx.ellipse(0, 0, 16, 22, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 7, -16); ctx.lineTo(i * 8, -34);
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

/* ---------------- 文殊 / 普贤（简笔菩萨，各骑狮象） ---------------- */
function drawBodhisattva(ctx, x, y, t, s = 1.6, hue = '#8AC0E8') {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 莲座
  ctx.fillStyle = '#F2E4F0';
  ctx.beginPath(); ctx.ellipse(0, -6, 34, 12, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#C8A0B8'; ctx.lineWidth = 2; ctx.stroke();
  // 衣
  ctx.fillStyle = hue;
  ctx.beginPath();
  ctx.moveTo(-20, -12); ctx.quadraticCurveTo(-26, -70, -12, -92);
  ctx.lineTo(12, -92); ctx.quadraticCurveTo(26, -70, 20, -12);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 头 + 宝冠
  sph(ctx, 0, -112, 16, 17, '#FFEADA', '#F6D2BC', '#D8AA94', INK, 2);
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-14, -126); ctx.quadraticCurveTo(0, -146, 14, -126);
  ctx.lineTo(9, -122); ctx.lineTo(-9, -122); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 眼 / 唇
  ctx.strokeStyle = '#2A2028'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-6, -114, 5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.arc(6, -114, 5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.strokeStyle = '#C85048'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(0, -104, 5, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  // 光背
  ctx.strokeStyle = `rgba(255,246,190,${0.4 + Math.sin(t * 1.6) * 0.08})`;
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, -112, 34, 0, TAU); ctx.stroke();
  ctx.restore();
}

/* ---------------- 终点：灵山金光（goalKind: dapeng） ---------------- */
function drawDapengGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 520 || x + w < -520) return;
  const cx = x + w / 2, by = y + h;

  // 灵山金光（万道金光）
  const gl = ctx.createRadialGradient(cx, by - 300, 40, cx, by - 300, 520);
  gl.addColorStop(0, `rgba(255,248,200,${0.34 + Math.sin(t * 1.7) * 0.09})`);
  gl.addColorStop(1, 'rgba(255,232,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 520, by - 720, 1040, 760);
  // 放射金光条
  for (let i = 0; i < 16; i++) {
    const a = i * (TAU / 16) + t * 0.12;
    ctx.strokeStyle = `rgba(255,242,180,${0.22 + Math.sin(t * 2 + i) * 0.1})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 120, by - 320 + Math.sin(a) * 120);
    ctx.lineTo(cx + Math.cos(a) * 420, by - 320 + Math.sin(a) * 420);
    ctx.stroke();
  }

  // 灵山（金色山顶）
  ctx.fillStyle = '#5A4A20';
  ctx.beginPath();
  ctx.moveTo(cx - 380, by); ctx.lineTo(cx - 200, by - 200);
  ctx.lineTo(cx - 60, by - 140); ctx.lineTo(cx + 120, by - 220);
  ctx.lineTo(cx + 380, by); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();

  // 如来（中，金身莲台）
  drawRulai(ctx, cx - 110, by - 4, t, 1.75);
  // 文殊（左，骑青狮）
  drawBlueLion(ctx, cx - 320, by - 4, t, 1.0);
  drawBodhisattva(ctx, cx - 320, by - 130, t, 1.1, '#8AC0E8');
  // 普贤（右，骑白象）
  drawWhiteElephant(ctx, cx + 300, by - 4, t, 1.0);
  drawBodhisattva(ctx, cx + 300, by - 130, t, 1.1, '#E8A8C8');
  // 大鹏（右上，被金光罩住收束）
  ctx.save();
  ctx.translate(cx + 120, by - 430 + Math.sin(t * 1.5) * 8);
  ctx.scale(0.9, 0.9);
  drawDapeng(ctx, 0, 0, t, 1.1);
  ctx.restore();
  // 收束光圈（罩住大鹏）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.8 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(255,246,190,${0.6 * (1 - ph)})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx + 120, by - 430, 90 + ph * 90, 0, TAU);
    ctx.stroke();
  }

  // 匾「灵山」
  oRR(ctx, cx - 200, by - 300, 150, 44, 6, 'rgba(24,18,8,0.72)', '#E8C45A', 2.4);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('灵 山', cx - 125, by - 277);

  for (let i = 0; i < 28; i++) {
    const ph = (t * 0.42 + i * 0.036) % 1;
    sparkle(ctx, cx - 300 + (i * 61) % 600, by - 30 - ph * 560, 2.8 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'dapeng') {
    SD.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  SD.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 520 || e.x > cam + W + 520) continue;
    drawDapengGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：诸佛降临 ---------------- */
function sceneBuddhas(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#141C34');
  g.addColorStop(0.36, '#2E4A72');
  g.addColorStop(0.72, '#C8BC8E');
  g.addColorStop(1, '#101018');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 祥云
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = `rgba(246,252,255,${0.16 + (i % 2) * 0.06})`;
    ctx.beginPath();
    ctx.ellipse(120 + i * 260, 250 + (i % 3) * 46 + Math.sin(t * 0.9 + i) * 8, 140, 32, 0, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#161418';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A3428';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 如来（中）
  drawRulai(ctx, 560, 470, t, 1.9);
  // 普贤 + 白象（右）
  drawWhiteElephant(ctx, 900, 470, t, 0.95);
  drawBodhisattva(ctx, 900, 470 - 128, t, 1.1, '#E8A8C8');
  // 悟空（左，合掌）
  ctx.save();
  ctx.translate(230, 470); ctx.scale(2.3, 2.3);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 如来话泡
  ctx.save();
  ctx.translate(560, 120);
  oRR(ctx, -160, -36, 320, 72, 14, 'rgba(255,252,236,0.95)', '#C8A040', 2.6);
  ctx.beginPath();
  ctx.moveTo(60, 32); ctx.lineTo(84, 54); ctx.lineTo(36, 32);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,236,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3410';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('那青狮是我文殊的坐骑，白象是普贤的', 0, -13);
  ctx.fillText('这大鹏，须我亲自收他', 0, 13);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(230, 170);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('请佛祖收这魔头！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 340, 2.4 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：如来收大鹏 ---------------- */
function sceneDapeng(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#161E36');
  g.addColorStop(0.36, '#324E78');
  g.addColorStop(0.72, '#D8C890');
  g.addColorStop(1, '#12101A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 万道金光
  const gl = ctx.createRadialGradient(430, 300, 40, 430, 300, 440);
  gl.addColorStop(0, `rgba(255,250,210,${0.34 + Math.sin(t * 1.7) * 0.09})`);
  gl.addColorStop(1, 'rgba(255,232,150,0)');
  ctx.fillStyle = gl;
  ctx.beginPath(); ctx.arc(430, 300, 440, 0, TAU); ctx.fill();
  for (let i = 0; i < 14; i++) {
    const a = i * (TAU / 14) + t * 0.14;
    ctx.strokeStyle = `rgba(255,244,190,${0.2 + Math.sin(t * 2 + i) * 0.09})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(430 + Math.cos(a) * 110, 300 + Math.sin(a) * 110);
    ctx.lineTo(430 + Math.cos(a) * 380, 300 + Math.sin(a) * 380);
    ctx.stroke();
  }
  ctx.fillStyle = '#161418';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A3428';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 如来（左中）
  drawRulai(ctx, 400, 470, t, 1.5);
  // 大鹏（右，被佛光收束，翅收垂首）
  ctx.save();
  ctx.translate(800, 420);
  ctx.rotate(0.16);
  drawDapeng(ctx, 0, 0, t, 1.7);
  ctx.restore();
  // 收束光圈（三道，向内缩）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.7 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(255,246,190,${0.62 * (1 - ph)})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(790, 330, 150 - ph * 100, 0, TAU);
    ctx.stroke();
  }
  // 文殊（左下，狮）与普贤（右下，象）
  drawBlueLion(ctx, 610, 470, t, 0.85);
  drawBodhisattva(ctx, 610, 470 - 116, t, 0.95, '#8AC0E8');
  drawWhiteElephant(ctx, 1010, 470, t, 0.82);
  drawBodhisattva(ctx, 1010, 470 - 110, t, 0.9, '#E8A8C8');

  // 如来话泡
  ctx.save();
  ctx.translate(180, 128);
  oRR(ctx, -160, -36, 320, 72, 14, 'rgba(255,252,236,0.95)', '#C8A040', 2.6);
  ctx.beginPath();
  ctx.moveTo(60, 32); ctx.lineTo(84, 54); ctx.lineTo(36, 32);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,236,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3410';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('大鹏，随我回去', 0, -13);
  ctx.fillText('我与你一个护法尊位', 0, 13);
  ctx.restore();
  // 大鹏话泡
  ctx.save();
  ctx.translate(850, 150);
  oRR(ctx, -150, -32, 300, 64, 14, 'rgba(255,246,224,0.95)', '#8A621E', 2.4);
  ctx.beginPath();
  ctx.moveTo(-50, 28); ctx.lineTo(-74, 50); ctx.lineTo(-26, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,246,224,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3210';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我皈依了……愿随佛祖', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.38 + i * 0.046) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 360, 2.4 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

export const art = {
  ...SD,
  name: 'rulai',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...SD.scenes,
    buddhas: sceneBuddhas,
    dapeng: sceneDapeng,
  },
};
