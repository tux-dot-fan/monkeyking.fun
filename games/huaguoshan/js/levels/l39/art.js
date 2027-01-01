// ============================================================
//  levels/l39/art.js —— 37-1 · 井底捞尸（theme: jingdi，基于 l38 wuji 派生）
//  第38回：八戒下井，井龙王守着国王尸首（含定颜珠不坏）
//  终点「井底水晶宫」（goalKind: dragonpalace）
//  两幕：井底见龙王 / 八戒背书
// ============================================================
import { art as WJ } from '../l38/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 井龙王 ---------------- */
export function drawWellDragon(ctx, x, y, t, s = 2.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 1.4);
  // 龙须（两根长须飘动）
  ctx.strokeStyle = '#8AE0F0'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 8, -64);
    ctx.quadraticCurveTo(sd * (26 + Math.sin(t * 1.8 + sd) * 8), -74, sd * (40 + Math.sin(t * 1.8 + sd) * 10), -58);
    ctx.stroke();
  }
  // 袍（青碧水色 + 鳞纹）
  const rg = ctx.createLinearGradient(0, -52, 0, 0);
  rg.addColorStop(0, '#5ED2C8'); rg.addColorStop(0.55, '#2E9E9C'); rg.addColorStop(1, '#14585C');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-18, 0); ctx.quadraticCurveTo(-22, -36, -10, -50);
  ctx.lineTo(10, -50); ctx.quadraticCurveTo(22, -36, 18, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 鳞纹
  ctx.strokeStyle = 'rgba(200,250,250,0.45)'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 4; i++) {
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.arc(-10 + k * 10 + (i % 2) * 5, -14 - i * 9, 5, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }
  }
  // 龙首（青绿 + 双角 + 圆眼 + 吻）
  sph(ctx, 0, -62, 11.4, 11.8, '#7EE0D4', '#5EC4BA', '#3A9A94', INK, 1.6);
  // 角
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#E8F6F2';
    ctx.beginPath();
    ctx.moveTo(sd * 6, -72); ctx.quadraticCurveTo(sd * 14, -88, sd * 8, -96);
    ctx.quadraticCurveTo(sd * 4, -86, sd * 2, -72);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  }
  // 吻 + 牙
  ctx.fillStyle = '#8EE8DC';
  ctx.beginPath(); ctx.ellipse(0, -56, 8, 5, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-4, -56); ctx.lineTo(-3, -60); ctx.lineTo(-1.6, -56); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(1.6, -56); ctx.lineTo(3, -60); ctx.lineTo(4, -56); ctx.closePath(); ctx.fill();
  // 眼
  ctx.fillStyle = '#FFF6C0';
  ctx.beginPath(); ctx.arc(-4.6, -66, 2.4, 0, TAU); ctx.arc(4.6, -66, 2.4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#123A3E';
  ctx.beginPath(); ctx.arc(-4.6, -66, 1.1, 0, TAU); ctx.arc(4.6, -66, 1.1, 0, TAU); ctx.fill();
  // 手中定颜珠
  ctx.save();
  ctx.translate(18, -28);
  const bg = ctx.createRadialGradient(0, 0, 2, 0, 0, 22);
  bg.addColorStop(0, 'rgba(255,255,255,1)');
  bg.addColorStop(0.5, 'rgba(180,240,255,0.9)');
  bg.addColorStop(1, 'rgba(120,220,255,0)');
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.arc(0, 0, 22, 0, TAU); ctx.fill();
  ctx.fillStyle = '#EAFBFF';
  ctx.beginPath(); ctx.arc(0, 0, 6, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#7EC8E0'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.restore();
  ctx.restore();
}

/* ---------------- 国王尸首（含定颜珠，面色如生） ---------------- */
export function drawKingCorpse(ctx, x, y, t, s = 2.4, rot = 0) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  // 尸床/玉棺
  ctx.restore();
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  // 王袍
  const rg = ctx.createLinearGradient(0, -40, 0, 0);
  rg.addColorStop(0, '#F2D874'); rg.addColorStop(0.6, '#C89A30'); rg.addColorStop(1, '#8A6218');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-15, -32, -7, -42);
  ctx.lineTo(7, -42); ctx.quadraticCurveTo(15, -32, 12, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 头（面色如生 —— 红润）
  sph(ctx, 0, -52, 9, 9.4, '#FFE8D4', '#F6D0B2', '#E0B492', 'rgba(40,30,24,0.8)', 1.3);
  // 冕旒
  ctx.fillStyle = '#D8B23A';
  ctx.fillRect(-18, -68, 36, 6);
  ctx.strokeStyle = 'rgba(230,200,120,0.95)'; ctx.lineWidth = 1.4;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(-14 + i * 5.6, -62);
    ctx.lineTo(-14 + i * 5.6, -54);
    ctx.stroke();
  }
  // 闭目（睡着）
  ctx.strokeStyle = '#4A3A30'; ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-6, -52); ctx.lineTo(-2, -52);
  ctx.moveTo(2, -52); ctx.lineTo(6, -52);
  ctx.stroke();
  // 定颜珠（胸口一点蓝光）
  const bg = ctx.createRadialGradient(0, -30, 1, 0, -30, 16);
  bg.addColorStop(0, `rgba(220,250,255,${0.9 + Math.sin(t * 2.4) * 0.1})`);
  bg.addColorStop(1, 'rgba(140,220,255,0)');
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.arc(0, -30, 16, 0, TAU); ctx.fill();
  ctx.fillStyle = '#EAFBFF';
  ctx.beginPath(); ctx.arc(0, -30, 3.4, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 终点：井底水晶宫（goalKind: dragonpalace） ---------------- */
function drawDragonPalaceGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 400 || x + w < -400) return;
  const cx = x + w / 2, by = y + h;

  // 井底水光（蓝绿）
  const gl = ctx.createLinearGradient(0, by - 460, 0, by);
  gl.addColorStop(0, `rgba(120,220,240,${0.2 + Math.sin(t * 2) * 0.06})`);
  gl.addColorStop(1, 'rgba(60,170,200,0.34)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 340, by - 460, 680, 460);
  // 水晶宫：冰蓝殿阁
  const pg = ctx.createLinearGradient(0, by - 340, 0, by);
  pg.addColorStop(0, '#9AE8F2'); pg.addColorStop(0.6, '#5CC4D8'); pg.addColorStop(1, '#2E8CA0');
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.moveTo(cx - 210, by);
  ctx.lineTo(cx - 210, by - 200);
  ctx.lineTo(cx - 60, by - 300);
  ctx.lineTo(cx + 90, by - 300);
  ctx.lineTo(cx + 210, by - 200);
  ctx.lineTo(cx + 210, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(220,250,255,0.8)'; ctx.lineWidth = 2.4; ctx.stroke();
  // 水晶柱
  for (const sd of [-1, 1]) {
    ctx.fillStyle = 'rgba(230,252,255,0.9)';
    ctx.fillRect(cx + sd * 150 - 12, by - 200, 24, 200);
    ctx.strokeStyle = 'rgba(120,200,220,0.9)'; ctx.lineWidth = 1.6;
    ctx.strokeRect(cx + sd * 150 - 12, by - 200, 24, 200);
  }
  // 匾「水晶宫」
  oRR(ctx, cx - 84, by - 336, 168, 44, 6, '#0E3A46', '#CFF6FF', 2.6);
  ctx.fillStyle = '#E8FBFF';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('水 晶 宫', cx, by - 313);

  // 龙王 + 尸首
  drawWellDragon(ctx, cx - 96, by - 6, t, 2.6);
  // 玉床
  ctx.fillStyle = '#BEEAF2';
  ctx.fillRect(cx + 8, by - 34, 180, 16);
  ctx.strokeStyle = '#6CC0D2'; ctx.lineWidth = 2; ctx.strokeRect(cx + 8, by - 34, 180, 16);
  drawKingCorpse(ctx, cx + 72, by - 34, t, 2.2, -1.5);

  // 上升气泡 + 星屑
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.4 + i * 0.0625) % 1;
    const bx = cx - 220 + (i * 61) % 440;
    ctx.strokeStyle = `rgba(230,252,255,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bx, by - ph * 420, 4 + (i % 4) * 2, 0, TAU);
    ctx.stroke();
  }
  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.4 + i * 0.071) % 1;
    sparkle(ctx, cx - 150 + (i * 53) % 300, by - 40 - ph * 340, 2.6 + (i % 3), i % 2 ? '#DFF8FF' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'dragonpalace') {
    WJ.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  WJ.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 400 || e.x > cam + W + 400) continue;
    drawDragonPalaceGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：井底见龙王 ---------------- */
function sceneBottom(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0A2630');
  g.addColorStop(0.4, '#12424E');
  g.addColorStop(0.75, '#1E6470');
  g.addColorStop(1, '#07181E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 水波光网（焦散）
  for (let i = 0; i < 8; i++) {
    ctx.strokeStyle = `rgba(190,246,255,${0.1 + Math.sin(t * 1.2 + i) * 0.04})`;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-40, 60 + i * 54);
    ctx.bezierCurveTo(240 + Math.sin(t + i) * 40, 40 + i * 54, 620 - Math.sin(t + i) * 40, 80 + i * 54, W + 40, 60 + i * 54);
    ctx.stroke();
  }
  // 井底地面
  ctx.fillStyle = '#0A2228';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#17414A';
  ctx.fillRect(0, 470, W, 6);

  ctx.save();
  ctx.translate(0, -92);

  // 龙王（左，捧定颜珠）
  drawWellDragon(ctx, 300, 470, t, 2.9);
  // 玉床 + 国王尸首（中）
  ctx.fillStyle = '#BEEAF2';
  ctx.fillRect(400, 436, 220, 18);
  ctx.strokeStyle = '#6CC0D2'; ctx.lineWidth = 2.4; ctx.strokeRect(400, 436, 220, 18);
  drawKingCorpse(ctx, 500, 436, t, 2.6, -1.52);
  // 尸首周身的定颜珠光
  const bg = ctx.createRadialGradient(500, 400, 6, 500, 400, 120);
  bg.addColorStop(0, `rgba(200,246,255,${0.3 + Math.sin(t * 2.4) * 0.08})`);
  bg.addColorStop(1, 'rgba(160,230,255,0)');
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.arc(500, 400, 120, 0, TAU); ctx.fill();

  // 八戒（右，探头看）
  ctx.save();
  ctx.translate(790, 470); ctx.scale(2.5, 2.5);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();

  // 龙王的话泡
  ctx.save();
  ctx.translate(250, 160);
  oRR(ctx, -150, -40, 300, 76, 14, 'rgba(226,250,255,0.92)', '#2E6C7A', 2.2);
  ctx.beginPath();
  ctx.moveTo(90, 32); ctx.lineTo(114, 54); ctx.lineTo(64, 32);
  ctx.closePath(); ctx.fillStyle = 'rgba(226,250,255,0.92)'; ctx.fill();
  ctx.fillStyle = '#0E3A46';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我乃井龙王。三年前这国王落井，', 0, -18);
  ctx.fillText('我用定颜珠护住尸身，至今不坏', 0, 6);
  ctx.fillText('你快背他上去，寻个救活之法', 0, 30);
  ctx.restore();

  ctx.restore();

  // 上升气泡
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.5 + i * 0.05) % 1;
    const bx = 60 + (i * 97) % (W - 120);
    ctx.strokeStyle = `rgba(230,252,255,${0.45 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bx, H - 60 - ph * 420, 4 + (i % 4) * 2, 0, TAU);
    ctx.stroke();
  }
}

/* ---------------- 结局幕：八戒背尸出井 ---------------- */
function sceneCarry(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A2A44');
  g.addColorStop(0.34, '#3A5474');
  g.addColorStop(0.66, '#8FA6B8');
  g.addColorStop(1, '#0E1418');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 夜色花墙（御花园）
  ctx.fillStyle = 'rgba(30,40,44,0.9)';
  ctx.fillRect(0, 320, W, 180);
  ctx.fillStyle = '#1A2226';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2E3A3E';
  ctx.fillRect(0, 470, W, 6);

  ctx.save();
  ctx.translate(0, -92);

  // 井口（右）
  ctx.fillStyle = '#3C444E';
  ctx.beginPath(); ctx.ellipse(820, 470, 110, 30, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  ctx.fillStyle = '#0E1A22';
  ctx.beginPath(); ctx.ellipse(820, 464, 80, 20, 0, 0, TAU); ctx.fill();
  // 井绳（垂上来的）
  ctx.strokeStyle = '#C8B488'; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(760, 470);
  ctx.quadraticCurveTo(700, 380, 620, 420);
  ctx.stroke();

  // 八戒（中，背着尸首，气喘）
  ctx.save();
  ctx.translate(420, 470);
  ctx.scale(2.6, 2.6);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 背上的国王尸首
  drawKingCorpse(ctx, 392, 336, t, 2.0, -0.35);
  // 八戒的汗
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.9 + i * 0.33) % 1;
    ctx.fillStyle = `rgba(200,232,255,${0.8 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(452 + i * 12, 300 + ph * 30, 3, 5, 0.3, 0, TAU);
    ctx.fill();
  }

  // 悟空（左，拉绳，笑）
  ctx.save();
  ctx.translate(160, 470); ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: 0.2, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 悟空手里的井绳
  ctx.strokeStyle = '#C8B488'; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(210, 388);
  ctx.quadraticCurveTo(320, 460, 430, 430);
  ctx.stroke();

  // 八戒话泡
  ctx.save();
  ctx.translate(430, 172);
  oRR(ctx, -118, -30, 236, 58, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('累死老猪了！背的什么人？', 0, -2);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(180, 236);
  oRR(ctx, -104, -28, 208, 54, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(44, 24); ctx.lineTo(68, 46); ctx.lineTo(20, 24);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('呆子，这是你师父的恩人！', 0, -2);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#E4F6FF' : '#FFFFFF');
  }
}

export const art = {
  ...WJ,
  name: 'jingdi',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...WJ.scenes,
    bottom: sceneBottom,
    carry: sceneCarry,
  },
};
