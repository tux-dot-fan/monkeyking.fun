// ============================================================
//  levels/l73/art.js —— 65-1 · 小雷音寺（theme: xiaoleiyin，基于 l65 zhenjia 派生）
//  第65回：黄眉假设小雷音寺，假如来端坐；悟空被金铙扣住，亢金龙以角救出
//  终点「金铙」（goalKind: golden）
//  两幕：假冒小雷音 / 金铙扣悟空
// ============================================================
import { art as ZJ } from '../l65/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 黄眉大王（假佛相） ---------------- */
export function drawHuangmei(ctx, x, y, t, s = 2.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 假金袈裟
  const rg = ctx.createLinearGradient(0, -110, 0, -10);
  rg.addColorStop(0, '#F0C86A'); rg.addColorStop(0.5, '#C8963A'); rg.addColorStop(1, '#7A5A1A');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-38, -12); ctx.quadraticCurveTo(-46, -84, -22, -108);
  ctx.lineTo(22, -108); ctx.quadraticCurveTo(46, -84, 38, -12);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 袈裟格纹（红）
  ctx.strokeStyle = 'rgba(160,50,40,0.5)'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-32 + i * 4, -28 - i * 22);
    ctx.lineTo(32 - i * 4, -28 - i * 22);
    ctx.stroke();
  }
  // 头（黄眉：两眉金黄），非佛相
  sph(ctx, 0, -128, 24, 26, '#F6D8A8', '#E8C086', '#C89A64', INK, 2.2);
  // 头巾/发
  ctx.fillStyle = '#3A2A1E';
  ctx.beginPath(); ctx.arc(0, -150, 17, Math.PI, 0); ctx.fill();
  // 金黄眉（标志）
  ctx.strokeStyle = '#E8B02A'; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-16, -136); ctx.lineTo(-4, -132);
  ctx.moveTo(16, -136); ctx.lineTo(4, -132);
  ctx.stroke();
  // 眼（凶，红瞳）
  ctx.fillStyle = '#FFF6D0';
  ctx.beginPath(); ctx.arc(-8, -128, 5, 0, TAU); ctx.arc(8, -128, 5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#B8302A';
  ctx.beginPath(); ctx.arc(-8, -128, 2.4, 0, TAU); ctx.arc(8, -128, 2.4, 0, TAU); ctx.fill();
  // 嘴（狞笑，露齿）
  ctx.fillStyle = '#2A1810';
  ctx.beginPath(); ctx.ellipse(0, -112, 9, 5, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFF6E0';
  ctx.fillRect(-6, -115, 3, 5); ctx.fillRect(3, -115, 3, 5);
  // 假光背（歪，红边）
  for (let i = 0; i < 2; i++) {
    ctx.strokeStyle = `rgba(255,${150 + i * 40},90,${0.4 - i * 0.12 + Math.sin(t * 1.8) * 0.08})`;
    ctx.lineWidth = 8 - i * 3;
    ctx.beginPath(); ctx.arc(0, -128, 50 + i * 20, 0, TAU); ctx.stroke();
  }
  // 狼牙棒（黄眉兵器）
  ctx.save();
  ctx.translate(40, -50);
  ctx.rotate(0.12 + Math.sin(t * 1.4) * 0.05);
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(0, -44); ctx.stroke();
  ctx.fillStyle = '#8A7A5A';
  ctx.beginPath(); ctx.ellipse(0, -56, 18, 24, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 狼牙钉
  for (let i = 0; i < 8; i++) {
    const a = i * (TAU / 8);
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 16, -56 + Math.sin(a) * 22);
    ctx.lineTo(Math.cos(a) * 26, -56 + Math.sin(a) * 32);
    ctx.strokeStyle = '#D8DCE0'; ctx.lineWidth = 3; ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

/* ---------------- 金铙（扣住悟空的金铙） ---------------- */
export function drawJinnao(ctx, x, y, t, s = 1.3) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 金光
  const g = ctx.createRadialGradient(0, -40, 20, 0, -40, 200);
  g.addColorStop(0, `rgba(255,244,180,${0.42 + Math.sin(t * 2.2) * 0.1})`);
  g.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, -40, 200, 0, TAU); ctx.fill();
  // 铙身（金，圆钵形）
  const bg = ctx.createLinearGradient(-110, -140, 110, 10);
  bg.addColorStop(0, '#F8DE86'); bg.addColorStop(0.5, '#D8A83A'); bg.addColorStop(1, '#8A6218');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-112, 0);
  ctx.quadraticCurveTo(-106, -140, 0, -150);
  ctx.quadraticCurveTo(106, -140, 112, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3.4; ctx.stroke();
  // 铙口沿
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.ellipse(0, 0, 114, 18, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 铙上的花纹（双龙纹）
  ctx.strokeStyle = 'rgba(140,96,20,0.6)'; ctx.lineWidth = 4;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.arc(i * 46, -70, 30, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
  }
  // 铙顶钮
  ctx.fillStyle = '#F2D060';
  ctx.beginPath(); ctx.ellipse(0, -150, 18, 10, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.restore();
}

/* ---------------- 亢金龙（龙角钻铙） ---------------- */
export function drawKangjin(ctx, x, y, t, s = 2.0) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 龙首（金身青鬃）+ 长角
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.ellipse(0, -30, 30, 22, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 长鼻
  ctx.beginPath();
  ctx.moveTo(-26, -30); ctx.quadraticCurveTo(-52, -24, -56, -8);
  ctx.quadraticCurveTo(-40, 0, -22, -14);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // 独角（钻入）
  ctx.strokeStyle = '#F6F0DC'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-30, -46);
  ctx.quadraticCurveTo(-74, -66, -100, -44);
  ctx.stroke();
  // 眼
  ctx.fillStyle = '#FFF6C0';
  ctx.beginPath(); ctx.arc(-4, -38, 6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1E2A16';
  ctx.beginPath(); ctx.arc(-5, -38, 2.6, 0, TAU); ctx.fill();
  // 鬃须
  ctx.strokeStyle = '#3E8A6E'; ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(20, -40 + i * 8);
    ctx.quadraticCurveTo(46, -46 + i * 10, 62, -60 + i * 12);
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 终点：金铙（goalKind: golden） ---------------- */
function drawGoldenGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  // 寺中金光
  const gl = ctx.createRadialGradient(cx - 90, by - 200, 30, cx - 90, by - 200, 420);
  gl.addColorStop(0, `rgba(255,240,170,${0.3 + Math.sin(t * 1.8) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,206,110,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 640, 920, 680);

  // 金铙（扣在地上）
  drawJinnao(ctx, cx - 90, by - 6, t, 1.15);
  // 铙缝里透出的金光 + 悟空的声音
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.9 + i * 0.2) % 1;
    ctx.strokeStyle = `rgba(255,246,190,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx - 90, by - 20, 90 + ph * 120, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();
  }
  // 亢金龙（右，以角钻铙）
  drawKangjin(ctx, cx + 190, by - 90, t, 1.6);
  // 黄眉（左，得意）
  drawHuangmei(ctx, cx - 260, by - 14, t, 1.7);

  // 名牌
  oRR(ctx, cx - 176, by - 250, 172, 40, 6, 'rgba(20,14,10,0.72)', '#E8C45A', 2.2);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 20px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('金铙', cx - 90, by - 229);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 250 + (i * 61) % 500, by - 30 - ph * 460, 2.8 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'golden') {
    ZJ.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  ZJ.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawGoldenGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：假冒小雷音 ---------------- */
function sceneFakeTemple(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1E36');
  g.addColorStop(0.36, '#4A3A54');
  g.addColorStop(0.72, '#C8A070');
  g.addColorStop(1, '#181018');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 殿柱
  for (const px of [70, 200, 920, 1030]) {
    ctx.fillStyle = '#7A2A3A';
    ctx.fillRect(px - 18, 40, 36, 430);
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px - 24, 30, 48, 16);
  }
  // 假佛光
  const bg = ctx.createRadialGradient(560, 300, 40, 560, 300, 300);
  bg.addColorStop(0, `rgba(255,206,120,${0.3 + Math.sin(t * 1.6) * 0.08})`);
  bg.addColorStop(1, 'rgba(255,170,80,0)');
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.arc(560, 300, 300, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2A1A22';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#C8A050';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 假佛（黄眉坐高台）
  ctx.fillStyle = '#5A3A44';
  ctx.fillRect(480, 380, 200, 90);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(480, 380, 200, 90);
  drawHuangmei(ctx, 580, 400, t, 2.2);
  // 匾「小雷音寺」
  oRR(ctx, 470, 60, 220, 48, 6, '#1A1014', '#E8C45A', 2.8);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('小 雷 音 寺', 580, 84);

  // 唐僧（左，合掌下拜）
  ctx.save();
  ctx.translate(250, 470); ctx.scale(2.4, 2.4);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 悟空（右，扯着师父）
  ctx.save();
  ctx.translate(860, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(860, 176);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-50, 30); ctx.lineTo(-74, 52); ctx.lineTo(-26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#7A2010';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('师父！这佛是假的', 0, -12);
  ctx.fillText('小雷音寺是个骗局！', 0, 12);
  ctx.restore();
  // 黄眉话泡
  ctx.save();
  ctx.translate(320, 176);
  oRR(ctx, -132, -32, 264, 62, 14, 'rgba(255,244,224,0.95)', '#8A5A1E', 2.4);
  ctx.beginPath();
  ctx.moveTo(60, 28); ctx.lineTo(84, 50); ctx.lineTo(36, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,244,224,0.95)'; ctx.fill();
  ctx.fillStyle = '#5A3A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('既入我门，何不下拜？', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：金铙扣悟空 ---------------- */
function sceneBell(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1E36');
  g.addColorStop(0.36, '#463454');
  g.addColorStop(0.72, '#B8905E');
  g.addColorStop(1, '#161018');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#241820';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#4A3A44';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 金铙（中，扣住悟空）
  drawJinnao(ctx, 520, 470, t, 1.3);
  // 铙缝透光
  for (let i = 0; i < 5; i++) {
    const ph = (t * 1.0 + i * 0.2) % 1;
    ctx.strokeStyle = `rgba(255,244,180,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(520, 456, 130 + ph * 140, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();
  }
  // 亢金龙（右，角钻铙壁）
  drawKangjin(ctx, 830, 380, t, 2.0);
  // 黄眉（左，抱臂大笑）
  drawHuangmei(ctx, 210, 470, t, 2.2);

  // 黄眉话泡
  ctx.save();
  ctx.translate(230, 150);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,244,224,0.95)', '#8A5A1E', 2.4);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,244,224,0.95)'; ctx.fill();
  ctx.fillStyle = '#5A3A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我这金铙一合，', 0, -12);
  ctx.fillText('任你天大本事也化为一滩血水！', 0, 12);
  ctx.restore();
  // 亢金龙话泡
  ctx.save();
  ctx.translate(830, 186);
  oRR(ctx, -120, -30, 240, 60, 13, 'rgba(240,250,240,0.95)', '#2E5A3E', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(240,250,240,0.95)'; ctx.fill();
  ctx.fillStyle = '#1E3A24';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('大圣莫慌，我钻角救你出来', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

export const art = {
  ...ZJ,
  name: 'xiaoleiyin',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...ZJ.scenes,
    faketemple: sceneFakeTemple,
    bell: sceneBell,
  },
};
