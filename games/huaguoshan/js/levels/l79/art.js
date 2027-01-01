// ============================================================
//  levels/l79/art.js —— 73-1 · 黄花观（theme: huanghua，基于 l78 pansi 派生）
//  第73回：黄花观道士（百眼魔君/多目怪）以毒茶害唐僧师徒；千眼金光罩住悟空
//  终点「黄花观」（goalKind: goldweb）
//  两幕：毒茶 / 千眼金光
// ============================================================
import { art as PS, drawSpiderGirl, drawWeb } from '../l78/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 百眼魔君（黄袍道士，肋下千眼） ---------------- */
export function drawDuomu(ctx, x, y, t, s = 2.2, eyesOpen = 1) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 1.2);
  // 黄袍道衣
  const rg = ctx.createLinearGradient(0, -104, 0, -8);
  rg.addColorStop(0, '#F0D25A'); rg.addColorStop(0.5, '#C8A032'); rg.addColorStop(1, '#7A5A16');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-26, -8); ctx.quadraticCurveTo(-32, -76, -16, -102);
  ctx.lineTo(16, -102); ctx.quadraticCurveTo(32, -76, 26, -8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 八卦纹（胸前）
  ctx.strokeStyle = 'rgba(40,30,10,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -66, 14, 0, TAU); ctx.stroke();
  // 千眼（肋下两侧成排，黄光）
  for (let i = 0; i < 6; i++) {
    for (const sd of [-1, 1]) {
      const ex = sd * (24 + (i % 2) * 6);
      const ey = -92 + i * 11;
      if (eyesOpen > 0.5) {
        const gg = ctx.createRadialGradient(ex, ey, 1, ex, ey, 10);
        gg.addColorStop(0, `rgba(255,250,200,${0.9})`);
        gg.addColorStop(1, 'rgba(255,210,90,0)');
        ctx.fillStyle = gg;
        ctx.beginPath(); ctx.arc(ex, ey, 10, 0, TAU); ctx.fill();
        ctx.fillStyle = '#FFF6D0';
        ctx.beginPath(); ctx.arc(ex, ey, 4.4, 0, TAU); ctx.fill();
        ctx.fillStyle = '#3A2A10';
        ctx.beginPath(); ctx.arc(ex + sd * 1.2, ey, 1.9, 0, TAU); ctx.fill();
      } else {
        ctx.strokeStyle = 'rgba(120,96,40,0.7)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(ex - 4, ey); ctx.lineTo(ex + 4, ey); ctx.stroke();
      }
    }
  }
  // 头（道人，黄巾）
  sph(ctx, 0, -116, 18, 19, '#F2D8B4', '#E4C494', '#C4A272', INK, 2);
  // 道冠/黄巾
  ctx.fillStyle = '#C89A2A';
  ctx.beginPath();
  ctx.moveTo(-18, -126); ctx.quadraticCurveTo(0, -148, 18, -126);
  ctx.lineTo(12, -122); ctx.lineTo(-12, -122); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 眉 / 眼（阴毒）
  ctx.strokeStyle = '#3A2A10'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-12, -122); ctx.lineTo(-4, -118);
  ctx.moveTo(12, -122); ctx.lineTo(4, -118);
  ctx.stroke();
  ctx.fillStyle = '#2A1E10';
  ctx.beginPath(); ctx.arc(-6, -114, 2.6, 0, TAU); ctx.arc(6, -114, 2.6, 0, TAU); ctx.fill();
  // 嘴（冷笑）
  ctx.strokeStyle = '#8A4A2A'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(0, -106, 4.6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // 拂尘
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(24, -60); ctx.lineTo(44, -104); ctx.stroke();
  ctx.strokeStyle = '#F2EEE2'; ctx.lineWidth = 2.4;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(44, -104);
    ctx.quadraticCurveTo(52 + i * 4, -120, 46 + i * 8, -134);
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 毒茶 ---------------- */
export function drawPoisonTea(ctx, x, y, t, s = 1.4) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 碗
  ctx.fillStyle = '#E8E2D0';
  ctx.beginPath();
  ctx.moveTo(-22, -14); ctx.quadraticCurveTo(-18, 10, 0, 12);
  ctx.quadraticCurveTo(18, 10, 22, -14);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 毒茶汤（暗绿）
  ctx.fillStyle = '#4A8A3A';
  ctx.beginPath(); ctx.ellipse(0, -14, 21, 6, 0, 0, TAU); ctx.fill();
  // 毒气
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.7 + i * 0.33) % 1;
    ctx.fillStyle = `rgba(140,220,90,${0.5 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(-12 + i * 12, -22 - ph * 30, 5 + ph * 8, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 背景：黄花观（道观 + 黄花） ---------------- */
function drawHuanghuaBg(ctx, t, camX) {
  PS.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(52,38,14,0.5)');
  g.addColorStop(0.5, 'rgba(92,70,26,0.38)');
  g.addColorStop(1, 'rgba(26,20,10,0.68)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远处道观（黄瓦，视差 0.55）
  const ox = ((-camX * 0.55) % 720 + 720) % 720 - 120;
  ctx.save();
  ctx.translate(ox, 0);
  // 观墙
  ctx.fillStyle = 'rgba(200,168,86,0.9)';
  ctx.fillRect(0, 240, 720, 230);
  ctx.fillStyle = 'rgba(90,64,24,0.92)';
  ctx.beginPath();
  ctx.moveTo(-40, 240); ctx.lineTo(360, 176); ctx.lineTo(760, 240);
  ctx.lineTo(720, 262); ctx.lineTo(0, 262); ctx.closePath(); ctx.fill();
  // 门窗
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = 'rgba(52,34,14,0.9)';
    ctx.fillRect(80 + i * 220, 300, 120, 170);
  }
  ctx.restore();
  // 飘落的黄花
  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.2 + i * 0.07) % 1;
    const fx = ((i * 137 + ph * 90) % (W + 40)) - 20;
    const fy = 60 + ph * 380 + Math.sin(t * 2 + i) * 10;
    ctx.fillStyle = 'rgba(255,222,110,0.75)';
    for (let k = 0; k < 5; k++) {
      const a = k * (TAU / 5) + i;
      ctx.beginPath();
      ctx.ellipse(fx + Math.cos(a) * 5, fy + Math.sin(a) * 5, 3.4, 2.2, a, 0, TAU);
      ctx.fill();
    }
  }
}

/* ---------------- 终点：黄花观（goalKind: goldweb） ---------------- */
function drawGoldGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  // 金光大网（千眼金丝）
  const gl = ctx.createRadialGradient(cx, by - 220, 40, cx, by - 220, 460);
  gl.addColorStop(0, `rgba(255,240,150,${0.3 + Math.sin(t * 1.9) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,210,90,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 640, 920, 700);

  // 道观（黄花观）
  ctx.fillStyle = '#C8A050';
  ctx.fillRect(cx - 180, by - 240, 360, 240);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
  ctx.strokeRect(cx - 180, by - 240, 360, 240);
  ctx.fillStyle = '#7A5A1E';
  ctx.beginPath();
  ctx.moveTo(cx - 220, by - 240);
  ctx.quadraticCurveTo(cx, by - 326, cx + 220, by - 240);
  ctx.lineTo(cx + 190, by - 214); ctx.lineTo(cx - 190, by - 214);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  oRR(ctx, cx - 96, by - 296, 192, 46, 6, '#1A1408', '#E8C45A', 2.8);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('黄 花 观', cx, by - 273);
  // 观门 + 毒茶桌
  ctx.fillStyle = '#161008';
  ctx.beginPath();
  ctx.moveTo(cx - 40, by); ctx.lineTo(cx - 40, by - 120);
  ctx.quadraticCurveTo(cx, by - 160, cx + 40, by - 120);
  ctx.lineTo(cx + 40, by); ctx.closePath(); ctx.fill();

  // 百眼魔君（中，肋下千眼发光）
  drawDuomu(ctx, cx, by - 2, t, 1.9, 1);
  // 千眼金丝（从肋下射向四周）
  for (let i = 0; i < 14; i++) {
    const a = -Math.PI * 0.95 + i * (Math.PI * 1.9 / 13);
    const len = 180 + (i % 3) * 60 + Math.sin(t * 2 + i) * 16;
    ctx.strokeStyle = `rgba(255,232,140,${0.42 + Math.sin(t * 3 + i) * 0.16})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, by - 150);
    ctx.lineTo(cx + Math.cos(a) * len, by - 150 + Math.sin(a) * len);
    ctx.stroke();
  }
  // 蜘蛛精（观前侍立）
  drawSpiderGirl(ctx, cx - 210, by - 6, t, 1.7, 2);
  drawSpiderGirl(ctx, cx + 210, by - 6, t + 0.4, 1.7, 3);
  // 被金光罩住的悟空（右下缩在光罩里）
  ctx.save();
  ctx.translate(cx + 150, by - 30);
  ctx.strokeStyle = `rgba(255,238,160,${0.7})`; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, -30, 66, 0, TAU); ctx.stroke();
  ctx.save();
  ctx.scale(1.2, 1.2);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  ctx.restore();

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 250 + (i * 61) % 500, by - 30 - ph * 480, 2.8 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'goldweb') {
    PS.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  PS.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawGoldGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：毒茶 ---------------- */
function sceneTea(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1E0E');
  g.addColorStop(0.36, '#4E3A16');
  g.addColorStop(0.72, '#C8A44E');
  g.addColorStop(1, '#140E06');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 殿柱
  for (const px of [70, 200, 920, 1030]) {
    ctx.fillStyle = '#7A5A1E';
    ctx.fillRect(px - 18, 40, 36, 430);
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px - 24, 30, 48, 16);
  }
  ctx.fillStyle = '#1C1408';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#6A5020';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 八仙桌（中）
  ctx.fillStyle = '#6A4A20';
  ctx.fillRect(420, 380, 280, 18);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(420, 380, 280, 18);
  ctx.fillRect(440, 398, 14, 74); ctx.fillRect(666, 398, 14, 74);
  // 三杯毒茶
  drawPoisonTea(ctx, 500, 378, t, 1.1);
  drawPoisonTea(ctx, 560, 378, t + 0.3, 1.1);
  drawPoisonTea(ctx, 620, 378, t + 0.6, 1.1);

  // 道士（右）
  drawDuomu(ctx, 820, 470, t, 2.0, 0);
  // 唐僧（中，端杯）
  ctx.save();
  ctx.translate(560, 470); ctx.scale(2.3, 2.3);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 八戒（左，已经喝倒）
  ctx.save();
  ctx.translate(280, 470); ctx.rotate(-0.1);
  ctx.scale(2.1, 2.1);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 八戒倒在一边（毒气）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.6 + i * 0.33) % 1;
    ctx.fillStyle = `rgba(140,220,90,${0.4 * (1 - ph)})`;
    ctx.beginPath(); ctx.arc(300 + i * 14, 360 - ph * 70, 6 + ph * 10, 0, TAU); ctx.fill();
  }

  // 道士话泡
  ctx.save();
  ctx.translate(820, 160);
  oRR(ctx, -132, -32, 264, 62, 14, 'rgba(255,248,224,0.95)', '#8A621E', 2.4);
  ctx.beginPath();
  ctx.moveTo(-50, 28); ctx.lineTo(-74, 50); ctx.lineTo(-26, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,248,224,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3210';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('长老，喝我这盏茶再去', 0, -1);
  ctx.restore();
  // 唐僧话泡
  ctx.save();
  ctx.translate(560, 190);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('多谢观主好意', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：千眼金光 ---------------- */
function sceneGold(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A2008');
  g.addColorStop(0.36, '#4E3C10');
  g.addColorStop(0.72, '#E8C868');
  g.addColorStop(1, '#161006');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#1A1408';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#6A5020';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 百眼魔君（中，敞开千眼）
  drawDuomu(ctx, 430, 470, t, 2.3, 1);
  // 千道金光（从肋下放射）
  for (let i = 0; i < 18; i++) {
    const a = -Math.PI * 0.98 + i * (Math.PI * 1.96 / 17);
    const len = 260 + (i % 4) * 80 + Math.sin(t * 2.4 + i) * 24;
    ctx.strokeStyle = `rgba(255,234,140,${0.38 + Math.sin(t * 3.4 + i) * 0.16})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(430, 340);
    ctx.lineTo(430 + Math.cos(a) * len, 340 + Math.sin(a) * len);
    ctx.stroke();
  }
  // 金光罩（悟空被罩）
  const sh = ctx.createRadialGradient(780, 380, 30, 780, 380, 190);
  sh.addColorStop(0, `rgba(255,246,190,${0.4 + Math.sin(t * 3) * 0.1})`);
  sh.addColorStop(1, 'rgba(255,224,120,0)');
  ctx.fillStyle = sh;
  ctx.beginPath(); ctx.arc(780, 380, 190, 0, TAU); ctx.fill();
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = `rgba(255,238,160,${0.75 - i * 0.16})`;
    ctx.lineWidth = 5 - i;
    ctx.beginPath(); ctx.arc(780, 400, 120 + i * 22, 0, TAU); ctx.stroke();
  }
  // 悟空（罩内，撞不出去）
  ctx.save();
  ctx.translate(780, 470); ctx.scale(2.2, 2.2);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 2) % 1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 飞溅的金光点
  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.9 + i * 0.07) % 1;
    const a = i * (TAU / 14);
    sparkle(ctx, 780 + Math.cos(a) * (120 + ph * 60), 380 + Math.sin(a) * (110 + ph * 60), 3 + (i % 3), '#FFF6C0');
  }

  // 魔君话泡
  ctx.save();
  ctx.translate(330, 120);
  oRR(ctx, -140, -34, 280, 66, 14, 'rgba(255,248,224,0.95)', '#8A621E', 2.4);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,248,224,0.95)'; ctx.fill();
  ctx.fillStyle = '#4A3210';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我肋下千眼一齐放光', 0, -12);
  ctx.fillText('任你铜头铁臂也出不去！', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(800, 150);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#7A2010';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('这金光好厉害！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.4 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 340, 2.4 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

export const art = {
  ...PS,
  name: 'huanghua',
  staticTiles: true,
  drawBackground: drawHuanghuaBg,
  drawEntities,
  scenes: {
    ...PS.scenes,
    tea: sceneTea,
    gold: sceneGold,
  },
};
