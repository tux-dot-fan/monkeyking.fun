// ============================================================
//  levels/l52/art.js —— 46-3 · 油锅（theme: youguo，基于 l51 caimei 派生）
//  第46回：砍头、剖腹、下油锅——三仙现原形（黄毛虎 / 白毛鹿 / 羚羊）
//  终点「滚油大锅」（goalKind: cauldron）
//  两幕：悟空下油锅 / 三兽现原形
// ============================================================
import { art as CM, drawCabinet } from '../l51/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { drawTaoist } from '../l48/art.js';

/* ---------------- 滚油大锅（可复用） ---------------- */
export function drawCauldron(ctx, x, y, t, s = 1, boiling = true) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 灶台（砖砌）
  ctx.fillStyle = '#4A4038';
  ctx.fillRect(-170, -70, 340, 70);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.strokeRect(-170, -70, 340, 70);
  // 砖缝
  ctx.strokeStyle = 'rgba(20,16,14,0.5)'; ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(-170, -52 + i * 16); ctx.lineTo(170, -52 + i * 16); ctx.stroke();
  }
  for (let i = 0; i < 7; i++) {
    ctx.beginPath(); ctx.moveTo(-150 + i * 50, -70); ctx.lineTo(-150 + i * 50, 0); ctx.stroke();
  }
  // 灶门 + 火
  ctx.fillStyle = '#1A0E08';
  ctx.beginPath();
  ctx.moveTo(-44, -6); ctx.quadraticCurveTo(-44, -44, 0, -44);
  ctx.quadraticCurveTo(44, -44, 44, -6);
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < 5; i++) {
    const hh = 34 + Math.sin(t * 7 + i * 1.3) * 12;
    ctx.fillStyle = i % 2 ? 'rgba(255,150,50,0.9)' : 'rgba(255,214,110,0.9)';
    ctx.beginPath();
    ctx.moveTo(-34 + i * 16, -8);
    ctx.quadraticCurveTo(-28 + i * 16, -8 - hh * 0.6, -22 + i * 16, -8 - hh);
    ctx.quadraticCurveTo(-14 + i * 16, -8 - hh * 0.5, -8 + i * 16, -8);
    ctx.closePath(); ctx.fill();
  }
  // 大锅（铁锅，锅口朝上）
  const pg = ctx.createLinearGradient(-150, -180, 150, -60);
  pg.addColorStop(0, '#5A5A62'); pg.addColorStop(0.5, '#33333A'); pg.addColorStop(1, '#17171C');
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.moveTo(-150, -150);
  ctx.quadraticCurveTo(-140, -64, 0, -64);
  ctx.quadraticCurveTo(140, -64, 150, -150);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 锅沿
  ctx.fillStyle = '#4A4A52';
  ctx.beginPath();
  ctx.ellipse(0, -150, 152, 26, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 滚油（金黄，油面冒泡）
  const og = ctx.createLinearGradient(0, -160, 0, -130);
  og.addColorStop(0, '#FFE08A'); og.addColorStop(1, '#D89A2A');
  ctx.fillStyle = og;
  ctx.beginPath();
  ctx.ellipse(0, -148, 138, 20, 0, 0, TAU); ctx.fill();
  // 油泡
  if (boiling) {
    for (let i = 0; i < 10; i++) {
      const ph = (t * 1.4 + i * 0.1) % 1;
      const bx = -110 + (i * 47) % 220;
      ctx.strokeStyle = `rgba(255,250,200,${0.6 * (1 - ph)})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(bx, -148, 4 + ph * 14, 0, TAU);
      ctx.stroke();
      // 气泡破
      if (ph > 0.8) {
        ctx.fillStyle = `rgba(255,246,190,${(1 - ph) * 2})`;
        ctx.beginPath(); ctx.arc(bx, -164 - ph * 18, 3, 0, TAU); ctx.fill();
      }
    }
  }
  // 锅边火焰 + 油烟
  for (let i = 0; i < 6; i++) {
    const hh = 44 + Math.sin(t * 6 + i) * 14;
    ctx.fillStyle = `rgba(255,${150 + (i % 2) * 50},70,0.5)`;
    ctx.beginPath();
    ctx.moveTo(-140 + i * 56, -154);
    ctx.quadraticCurveTo(-132 + i * 56, -154 - hh * 0.6, -126 + i * 56, -154 - hh);
    ctx.quadraticCurveTo(-118 + i * 56, -154 - hh * 0.4, -112 + i * 56, -154);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 三兽原形 ---------------- */
export function drawBeast(ctx, x, y, t, s = 1.8, kind = 'tiger', down = true) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  if (down) ctx.rotate(0.05);   // 躺平：动物横卧，四条腿朝下
  // 身
  const col = kind === 'tiger' ? '#F0C070' : kind === 'deer' ? '#E8E0D0' : '#D8C8A8';
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.ellipse(0, -18, 54, 28, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 头
  ctx.beginPath(); ctx.arc(50, -34, 22, 0, TAU); ctx.fill(); ctx.stroke();
  // 腿（四只，僵直）
  for (const lx of [-34, -14, 16, 36]) {
    ctx.fillStyle = col;
    ctx.fillRect(lx - 7, -6, 14, 26);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(lx - 7, -6, 14, 26);
  }
  // 尾
  ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-52, -24); ctx.quadraticCurveTo(-74, -30, -70, -54);
  ctx.stroke();
  // 斑纹 / 角 / 须
  if (kind === 'tiger') {
    ctx.strokeStyle = '#2E2A26'; ctx.lineWidth = 4;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(i * 16, -42); ctx.lineTo(i * 16, -8); ctx.stroke();
    }
    // 虎耳
    for (const sd of [-1, 1]) {
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(50 + sd * 16, -52, 7, 0, TAU); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    }
  } else if (kind === 'deer') {
    // 鹿角
    ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 4;
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(46 + sd * 6, -52); ctx.lineTo(44 + sd * 12, -76);
      ctx.moveTo(46 + sd * 8, -66); ctx.lineTo(46 + sd * 20, -70);
      ctx.stroke();
    }
  } else {
    // 羚羊角（弯）
    ctx.strokeStyle = '#8A7A5A'; ctx.lineWidth = 5;
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(50 + sd * 6, -50);
      ctx.quadraticCurveTo(50 + sd * 24, -64, 50 + sd * 16, -80);
      ctx.stroke();
    }
  }
  // 眼（闭，死了）
  ctx.strokeStyle = '#2E2220'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(44, -36); ctx.lineTo(52, -36); ctx.stroke();
  ctx.restore();
}

/* ---------------- 终点：滚油大锅（goalKind: cauldron） ---------------- */
function drawCauldronGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 400 || x + w < -400) return;
  const cx = x + w / 2, by = y + h;

  // 火光冲天
  const gl = ctx.createLinearGradient(0, by - 520, 0, by);
  gl.addColorStop(0, 'rgba(255,160,60,0)');
  gl.addColorStop(0.6, `rgba(255,140,50,${0.2 + Math.sin(t * 2.4) * 0.06})`);
  gl.addColorStop(1, 'rgba(255,190,90,0.34)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 320, by - 520, 640, 520);

  drawCauldron(ctx, cx, by, t, 1.5, true);
  // 锅中翻腾的悟空（只有头露出油面）
  ctx.save();
  ctx.translate(cx, by - 150 * 1.5 + 12);
  ctx.scale(1.5, 1.5);
  // 头
  const hg = ctx.createRadialGradient(0, -6, 3, 0, 0, 26);
  hg.addColorStop(0, '#FFE0C0'); hg.addColorStop(1, '#C89A6A');
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.arc(0, 0, 22, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 猴耳
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.arc(sd * 22, 0, 8, 0, TAU); ctx.fill(); ctx.stroke();
  }
  // 金箍
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, -6, 22, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  // 眼笑
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-7, -4, 2.6, 0, TAU); ctx.arc(7, -4, 2.6, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#8A4A3A'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(0, 4, 7, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();
  // 油花
  for (let i = 0; i < 14; i++) {
    const ph = (t * 1.6 + i * 0.07) % 1;
    ctx.fillStyle = `rgba(255,226,140,${0.6 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(cx - 120 + (i * 37) % 240, by - 232 - ph * 90, 4 - ph * 2, 0, TAU);
    ctx.fill();
  }
  // 三兽（远处，已成原形倒地）
  drawBeast(ctx, cx - 300, by - 12, t, 1.1, 'tiger', true);
  drawBeast(ctx, cx + 300, by - 12, t, 1.05, 'deer', true);

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.5 + i * 0.05) % 1;
    sparkle(ctx, cx - 220 + (i * 61) % 440, by - 40 - ph * 440, 2.8 + (i % 3), i % 2 ? '#FFD080' : '#FFF6D0');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'cauldron') {
    CM.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  CM.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 400 || e.x > cam + W + 400) continue;
    drawCauldronGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：悟空下油锅 ---------------- */
function sceneOil(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1620');
  g.addColorStop(0.36, '#5A2A28');
  g.addColorStop(0.7, '#B8742E');
  g.addColorStop(1, '#1A0E08');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 殿柱
  for (const px of [70, 210, 900, 1020]) {
    ctx.fillStyle = '#8E2620';
    ctx.fillRect(px - 18, 30, 36, 440);
  }
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#C8A050';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 滚油大锅（中）
  drawCauldron(ctx, 560, 470, t, 1.35, true);
  // 悟空（锅中只露头，笑眯眯）
  ctx.save();
  ctx.translate(560, 268);
  ctx.scale(1.4, 1.4);
  ctx.fillStyle = '#FFE0C0';
  ctx.beginPath(); ctx.arc(0, 0, 22, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.arc(sd * 22, 0, 8, 0, TAU); ctx.fill(); ctx.stroke();
  }
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, -6, 22, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-7, -4, 2.6, 0, TAU); ctx.arc(7, -4, 2.6, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#8A4A3A'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(0, 4, 7, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();

  // 虎力大仙（左，作法）
  ctx.save();
  ctx.translate(260, 470); ctx.scale(2.4, 2.4);
  ctx.restore();
  drawTaoist(ctx, 260, 470, t, 2.4, 'tiger');
  // 羊力（右，惊恐看锅）
  drawTaoist(ctx, 850, 470, t + 0.4, 2.2, 'sheep');

  // 虎力话泡
  ctx.save();
  ctx.translate(250, 168);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(255,250,232,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,232,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3A20';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('滚油锅侍候！看他熬不熬得住！', 0, -1);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(560, 120);
  oRR(ctx, -104, -28, 208, 54, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 24); ctx.lineTo(-64, 46); ctx.lineTo(-18, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这澡洗得舒服！再热些！', 0, -1);
  ctx.restore();

  ctx.restore();

  // 火星
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.7 + i * 0.05) % 1;
    ctx.fillStyle = `rgba(255,${170 + (i % 3) * 30},80,${0.5 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(60 + (i * 97) % (W - 120), H - ph * 460, 3 + (i % 3), 0, TAU);
    ctx.fill();
  }
}

/* ---------------- 结局幕：三兽现原形 ---------------- */
function sceneBeasts(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1C2E');
  g.addColorStop(0.36, '#5A3438');
  g.addColorStop(0.7, '#C09A66');
  g.addColorStop(1, '#1A1210');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  for (const px of [80, 220, 900]) {
    ctx.fillStyle = '#8E2620';
    ctx.fillRect(px - 18, 30, 36, 440);
  }
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#C8A050';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 三兽原形（横陈在地）
  drawBeast(ctx, 260, 436, t, 1.6, 'tiger', true);
  drawBeast(ctx, 520, 442, t, 1.5, 'deer', true);
  drawBeast(ctx, 760, 446, t, 1.4, 'sheep', true);
  // 标识（一眼看出哪只是虎/鹿/羊）
  ctx.save();
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const [tx, label, col] of [[260, '黄毛虎', '#F0C070'], [520, '白毛鹿', '#EDE6D6'], [760, '羚羊', '#D8C8A8']]) {
    oRR(ctx, tx - 52, 336, 104, 32, 6, 'rgba(20,14,10,0.7)', col, 2.2);
    ctx.fillStyle = col;
    ctx.fillText(label, tx, 353);
  }
  ctx.restore();
  // 地上残留的道冠 / 道袍（现原形后留下的）
  for (const [dx, col] of [[190, '#5F6B7C'], [450, '#5F6B7C'], [690, '#5F6B7C']]) {
    ctx.save();
    ctx.globalAlpha = 0.6;
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(dx, 468, 36, 12, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // 金光（现原形时）
  const og = ctx.createRadialGradient(520, 380, 20, 520, 380, 360);
  og.addColorStop(0, `rgba(255,240,180,${0.3 + Math.sin(t * 2) * 0.08})`);
  og.addColorStop(1, 'rgba(255,220,130,0)');
  ctx.fillStyle = og;
  ctx.beginPath(); ctx.arc(520, 380, 360, 0, TAU); ctx.fill();

  // 悟空（右，合掌笑）
  ctx.save();
  ctx.translate(940, 470); ctx.scale(2.3, 2.3);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 悟空话泡
  ctx.save();
  ctx.translate(860, 160);
  oRR(ctx, -128, -32, 256, 62, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 28); ctx.lineTo(-64, 50); ctx.lineTo(-18, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('原来三个妖怪：黄毛虎、白毛鹿、羚羊！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

export const art = {
  ...CM,
  name: 'youguo',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...CM.scenes,
    oil: sceneOil,
    beasts: sceneBeasts,
  },
};
