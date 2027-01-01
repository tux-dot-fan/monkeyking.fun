// ============================================================
//  levels/l74/art.js —— 66-1 · 弥勒收黄眉（theme: mile，基于 l73 xiaoleiyin 派生）
//  第66回：弥勒佛化瓜农，悟空变西瓜被黄眉吃下；后天袋收黄眉
//  终点「人种袋」（goalKind: bag）
//  两幕：瓜田设局 / 弥勒收黄眉
// ============================================================
import { art as XL, drawHuangmei } from '../l73/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 弥勒佛（笑口布袋和尚） ---------------- */
export function drawMile(ctx, x, y, t, s = 2.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 大肚（袒腹，金黄僧衣）
  const rg = ctx.createLinearGradient(0, -110, 0, -6);
  rg.addColorStop(0, '#F6D67A'); rg.addColorStop(0.5, '#E0A83A'); rg.addColorStop(1, '#A87420');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-46, -10); ctx.quadraticCurveTo(-58, -70, -24, -100);
  ctx.lineTo(24, -100); ctx.quadraticCurveTo(58, -70, 46, -10);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 袒腹（露肚皮）
  ctx.fillStyle = '#FFE8C8';
  ctx.beginPath(); ctx.ellipse(0, -40, 26, 24, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = 'rgba(180,140,90,0.7)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, -46, 12, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  // 头（圆脸笑）
  sph(ctx, 0, -118, 22, 22, '#FFEADA', '#F8D6BE', '#DAAE94', INK, 2.2);
  // 光头 + 螺髻（小）
  ctx.fillStyle = '#3A2A20';
  ctx.beginPath(); ctx.arc(0, -136, 14, Math.PI, 0); ctx.fill();
  // 笑眼（弯月）
  ctx.strokeStyle = '#2A1A14'; ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(-9, -120, 6, 1.15 * Math.PI, 1.85 * Math.PI);
  ctx.arc(9, -120, 6, 1.15 * Math.PI, 1.85 * Math.PI);
  ctx.stroke();
  // 笑口（大）
  ctx.strokeStyle = '#B8443A'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, -110, 10, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
  // 长耳
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#FFE0C4';
    ctx.beginPath(); ctx.ellipse(sd * 22, -116, 5, 16, sd * 0.2, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  }
  // 布袋（人种袋）挎在肩
  ctx.fillStyle = '#7A5A3A';
  ctx.beginPath();
  ctx.moveTo(44, -60); ctx.quadraticCurveTo(80, -40, 70, -6);
  ctx.quadraticCurveTo(52, 10, 34, -14);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.strokeStyle = '#C8A050'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(40, -66); ctx.lineTo(20, -96); ctx.stroke();
  // 光背（祥和金圈）
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = `rgba(255,240,170,${0.4 - i * 0.1 + Math.sin(t * 1.6 + i) * 0.08})`;
    ctx.lineWidth = 8 - i * 2;
    ctx.beginPath(); ctx.arc(0, -118, 44 + i * 20, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 西瓜 ---------------- */
export function drawMelon(ctx, x, y, t, s = 1.4) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.8) * 2);
  // 瓜身（绿条纹）
  const g = ctx.createRadialGradient(-10, -10, 4, 0, 0, 40);
  g.addColorStop(0, '#8ED874'); g.addColorStop(1, '#2E7A3A');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 26, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 纹
  ctx.strokeStyle = 'rgba(20,60,24,0.6)'; ctx.lineWidth = 3;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.ellipse(i * 11, 0, 5, 24, 0, 0, TAU);
    ctx.stroke();
  }
  // 瓜蒂
  ctx.strokeStyle = '#4A7A2A'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(6 + Math.sin(t * 2) * 3, -40); ctx.stroke();
  // 悟空神光（他是变的）
  const gg = ctx.createRadialGradient(0, 0, 6, 0, 0, 60);
  gg.addColorStop(0, `rgba(255,246,190,${0.3 + Math.sin(t * 3) * 0.1})`);
  gg.addColorStop(1, 'rgba(255,230,140,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(0, 0, 60, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 人种袋（后天袋，张开吸物） ---------------- */
export function drawBag(ctx, x, y, t, s = 1.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 吸力光
  const g = ctx.createRadialGradient(0, -70, 10, 0, -70, 150);
  g.addColorStop(0, `rgba(255,240,180,${0.4 + Math.sin(t * 2.4) * 0.12})`);
  g.addColorStop(1, 'rgba(255,220,120,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, -70, 150, 0, TAU); ctx.fill();
  // 袋身
  ctx.fillStyle = '#7A5A3A';
  ctx.beginPath();
  ctx.moveTo(-56, -8);
  ctx.quadraticCurveTo(-70, -80, -34, -104);
  ctx.quadraticCurveTo(0, -120, 34, -104);
  ctx.quadraticCurveTo(70, -80, 56, -8);
  ctx.quadraticCurveTo(0, 12, -56, -8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 袋口（张开 + 金绳）
  ctx.fillStyle = '#4A3420';
  ctx.beginPath();
  ctx.ellipse(0, -106, 40, 16, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#C8A050'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(0, -106, 40, 16, 0, 0, TAU); ctx.stroke();
  // 袋上太极/金纹
  ctx.strokeStyle = 'rgba(232,196,90,0.6)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, -56, 22, 0, TAU); ctx.stroke();
  // 吸入的气流
  for (let i = 0; i < 6; i++) {
    const ph = (t * 1.2 + i * 0.17) % 1;
    ctx.strokeStyle = `rgba(255,244,190,${0.6 * (1 - ph)})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-90 - ph * 40, -120 + i * 14);
    ctx.quadraticCurveTo(-40, -108, -8, -104);
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 终点：人种袋（goalKind: bag） ---------------- */
function drawBagGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  // 金光（弥勒祥光）
  const gl = ctx.createRadialGradient(cx, by - 240, 30, cx, by - 240, 440);
  gl.addColorStop(0, `rgba(255,250,210,${0.3 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,236,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 660, 920, 700);

  // 弥勒佛（中）
  ctx.save();
  ctx.translate(cx, by - 6);
  drawMile(ctx, 0, 0, t, 2.3);
  ctx.restore();
  // 人种袋（右，正吸着黄眉）
  drawBag(ctx, cx + 230, by - 60, t, 1.35);
  // 被吸进去的黄眉（缩小、倾斜，半身入袋）
  ctx.save();
  ctx.translate(cx + 210, by - 130);
  ctx.rotate(0.5);
  ctx.scale(0.72, 0.72);
  drawHuangmei(ctx, 0, 0, t, 1.5);
  ctx.restore();
  // 名牌
  oRR(ctx, cx + 152, by - 300, 156, 40, 6, 'rgba(20,14,10,0.72)', '#E8C45A', 2.2);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 20px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('人种袋', cx + 230, by - 279);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 250 + (i * 61) % 500, by - 30 - ph * 480, 2.8 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'bag') {
    XL.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  XL.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawBagGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：瓜田设局 ---------------- */
function sceneMelon(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E3A2E');
  g.addColorStop(0.36, '#2E5A44');
  g.addColorStop(0.72, '#8AB47A');
  g.addColorStop(1, '#10201A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 瓜田（绿浪 + 藤）
  ctx.fillStyle = '#2E5E38';
  ctx.fillRect(0, 420, W, 60);
  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = '#3A7444';
    ctx.beginPath(); ctx.ellipse(40 + i * 66, 440 + (i % 2) * 14, 40, 18, 0, 0, TAU); ctx.fill();
  }
  // 藤
  ctx.strokeStyle = '#4E8A4A'; ctx.lineWidth = 4;
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.moveTo(60 + i * 130, 450);
    ctx.quadraticCurveTo(100 + i * 130, 424, 150 + i * 130, 442);
    ctx.stroke();
  }
  // 瓜
  for (const mx of [160, 340, 700, 880]) drawMelon(ctx, mx, 452, t, 1.1);
  // 草棚
  ctx.fillStyle = '#5A4A2E';
  ctx.fillRect(820, 300, 10, 170); ctx.fillRect(980, 300, 10, 170);
  ctx.fillStyle = '#7A6A3A';
  ctx.beginPath();
  ctx.moveTo(800, 300); ctx.lineTo(900, 250); ctx.lineTo(1010, 300); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.fillStyle = '#1E2A1E';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A4A2E';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 弥勒（左，化瓜农，拄杖）
  drawMile(ctx, 300, 470, t, 2.3);
  // 悟空的西瓜（中，带神光）
  drawMelon(ctx, 540, 430, t, 1.5);
  // 黄眉（右，来买瓜）
  drawHuangmei(ctx, 810, 470, t, 2.1);

  // 弥勒话泡
  ctx.save();
  ctx.translate(300, 150);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,250,226,0.95)', '#B08A2A', 2.4);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,226,0.95)'; ctx.fill();
  ctx.fillStyle = '#3A2A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('大圣，我化作瓜农', 0, -12);
  ctx.fillText('你变作一个大西瓜，引他吃下', 0, 12);
  ctx.restore();
  // 黄眉话泡
  ctx.save();
  ctx.translate(820, 186);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,244,224,0.95)', '#8A5A1E', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,244,224,0.95)'; ctx.fill();
  ctx.fillStyle = '#5A3A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('渴杀了！买个西瓜吃！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：弥勒收黄眉 ---------------- */
function sceneBag(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E2842');
  g.addColorStop(0.36, '#33456A');
  g.addColorStop(0.72, '#C8A870');
  g.addColorStop(1, '#141018');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#221C1C';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#453A34';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 弥勒（中，举袋）
  drawMile(ctx, 480, 470, t, 2.5);
  // 人种袋（右，吸黄眉）
  drawBag(ctx, 720, 400, t, 1.3);
  ctx.save();
  ctx.translate(700, 336);
  ctx.rotate(0.52);
  ctx.scale(0.7, 0.7);
  drawHuangmei(ctx, 0, 0, t, 1.5);
  ctx.restore();

  // 悟空（左，抹汗笑）
  ctx.save();
  ctx.translate(210, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 弥勒话泡
  ctx.save();
  ctx.translate(300, 120);
  oRR(ctx, -150, -36, 300, 72, 14, 'rgba(255,250,226,0.95)', '#B08A2A', 2.4);
  ctx.beginPath();
  ctx.moveTo(60, 32); ctx.lineTo(84, 54); ctx.lineTo(36, 32);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,226,0.95)'; ctx.fill();
  ctx.fillStyle = '#3A2A10';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这孽畜原是我座下司磬的黄眉童儿', 0, -13);
  ctx.fillText('如今收在袋中，随我回去', 0, 13);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(210, 186);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('多谢佛祖！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

export const art = {
  ...XL,
  name: 'mile',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...XL.scenes,
    melon: sceneMelon,
    bag: sceneBag,
  },
};
