// ============================================================
//  levels/l101/art.js —— 100-1 · 五圣成真（theme: wucheng，基于 l83 rulai 派生）
//  第100回：八十一难簿上难数已满（通天河补足一难），
//           灵山受封——唐僧旃檀功德佛、悟空斗战胜佛、八戒净坛使者、
//           沙僧金身罗汉、白龙马八部天龙马，五圣成真
//  终点「灵山法台」（goalKind: throne）
//  两幕：八十一难 / 五圣成真
// ============================================================
import { art as RL, drawRulai } from '../l83/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 难册（八十一难一册，金页） ---------------- */
export function drawTribulationScroll(ctx, x, y, t, s = 1.5) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.5) * 4); ctx.scale(s, s);
  const gl = ctx.createRadialGradient(0, 0, 8, 0, 0, 110);
  gl.addColorStop(0, `rgba(255,246,190,${0.36 + Math.sin(t * 2) * 0.1})`);
  gl.addColorStop(1, 'rgba(255,226,130,0)');
  ctx.fillStyle = gl;
  ctx.beginPath(); ctx.arc(0, 0, 110, 0, TAU); ctx.fill();
  // 卷册（对开）
  ctx.fillStyle = '#F4E8C0';
  ctx.beginPath();
  ctx.moveTo(-58, -40); ctx.lineTo(0, -50); ctx.lineTo(58, -40);
  ctx.lineTo(58, 40); ctx.lineTo(0, 50); ctx.lineTo(-58, 40);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -50); ctx.lineTo(0, 50); ctx.stroke();
  // 九行小字（九九八十一难）
  ctx.strokeStyle = 'rgba(70,56,30,0.65)'; ctx.lineWidth = 2.2;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(-48, -30 + i * 12); ctx.lineTo(-8, -32 + i * 12);
    ctx.moveTo(8, -32 + i * 12); ctx.lineTo(48, -30 + i * 12);
    ctx.stroke();
  }
  // 朱封条
  ctx.fillStyle = 'rgba(200,48,42,0.88)';
  ctx.fillRect(-58, -8, 116, 14);
  ctx.fillStyle = '#FFF6E0';
  ctx.font = `800 11px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('八十一难', 0, -1);
  // 两端轴
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#8A5A2E';
    ctx.beginPath(); ctx.ellipse(sd * 62, 0, 7, 44, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 白龙马（八部天龙马，化龙升空） ---------------- */
export function drawDragonHorse(ctx, x, y, t, s = 1.7) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.6) * 6); ctx.scale(s, s);
  // 龙光
  const g = ctx.createRadialGradient(0, -40, 10, 0, -40, 110);
  g.addColorStop(0, `rgba(220,246,255,${0.34 + Math.sin(t * 2) * 0.1})`);
  g.addColorStop(1, 'rgba(180,226,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, -40, 110, 0, TAU); ctx.fill();
  // 身（白马，长颈）
  ctx.fillStyle = '#F6F8FC';
  ctx.beginPath();
  ctx.moveTo(-52, 0);
  ctx.quadraticCurveTo(-60, -52, -26, -74);
  ctx.lineTo(10, -78);
  ctx.quadraticCurveTo(56, -66, 62, -22);
  ctx.quadraticCurveTo(60, 2, 40, 4);
  ctx.lineTo(-34, 4);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 四腿（腾空）
  ctx.strokeStyle = '#F2F5FA'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  for (const [lx, ly] of [[-34, 4], [-6, 6], [30, 6], [50, 2]]) {
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(lx + (lx < 0 ? -14 : 12), ly + 30 + (lx % 2 ? 6 : 0));
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(42,48,60,0.7)'; ctx.lineWidth = 2;
  // 颈（长，龙形）
  ctx.fillStyle = '#F6F8FC';
  ctx.beginPath();
  ctx.moveTo(-26, -70); ctx.quadraticCurveTo(-56, -104, -78, -116);
  ctx.quadraticCurveTo(-60, -80, -14, -56);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 头（龙首，吻长）
  ctx.beginPath();
  ctx.moveTo(-78, -116); ctx.quadraticCurveTo(-108, -128, -122, -114);
  ctx.quadraticCurveTo(-112, -98, -76, -100);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 鬃（龙鬃飘）
  ctx.strokeStyle = '#A8D8F0'; ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-46 - i * 10, -96 - i * 6);
    ctx.quadraticCurveTo(-72 - i * 10, -86 - i * 8, -88 - i * 8, -100 - i * 10);
    ctx.stroke();
  }
  // 眼
  ctx.fillStyle = '#FFD24A';
  ctx.beginPath(); ctx.arc(-84, -110, 4.4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.beginPath(); ctx.arc(-85, -110, 2, 0, TAU); ctx.fill();
  // 角
  ctx.strokeStyle = '#E8D8A8'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-78, -118); ctx.lineTo(-70, -138); ctx.stroke();
  // 尾（飘）
  ctx.strokeStyle = '#A8D8F0'; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(60, -30); ctx.quadraticCurveTo(96, -40 + Math.sin(t * 2) * 8, 110, -8);
  ctx.stroke();
  ctx.restore();
}

/* ---------------- 背景：灵山法台（万道金光 + 莲台） ---------------- */
function drawWuchengBg(ctx, t, camX) {
  RL.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(46,32,18,0.42)');
  g.addColorStop(0.5, 'rgba(130,100,44,0.3)');
  g.addColorStop(1, 'rgba(28,18,10,0.54)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 金云（视差 0.55，慢飘）
  for (let i = 0; i < 5; i++) {
    const fx = ((i * 320 - camX * 0.55 + t * 14) % (W + 460) + W + 460) % (W + 460) - 230;
    ctx.fillStyle = `rgba(255,246,206,${0.16 + (i % 2) * 0.07})`;
    ctx.beginPath();
    ctx.ellipse(fx, 230 + (i % 3) * 46, 180, 40, 0, 0, TAU);
    ctx.fill();
  }
}

/* ---------------- 终点：灵山法台（goalKind: throne） ---------------- */
function drawThroneGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  const gl = ctx.createRadialGradient(cx, by - 280, 40, cx, by - 280, 470);
  gl.addColorStop(0, `rgba(255,250,210,${0.34 + Math.sin(t * 1.7) * 0.09})`);
  gl.addColorStop(1, 'rgba(255,232,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 470, by - 700, 940, 740);
  // 万道瑞光
  for (let i = 0; i < 12; i++) {
    const a = i * (TAU / 12) + t * 0.1;
    ctx.strokeStyle = `rgba(255,244,190,${0.18 + Math.sin(t * 2 + i) * 0.07})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 90, by - 300 + Math.sin(a) * 90);
    ctx.lineTo(cx + Math.cos(a) * 360, by - 300 + Math.sin(a) * 360);
    ctx.stroke();
  }
  // 莲台（三层）
  for (let i = 0; i < 3; i++) {
    const rw = 240 - i * 50;
    ctx.fillStyle = ['#C88A3A', '#E8B45A', '#F6D48A'][i];
    ctx.beginPath();
    ctx.ellipse(cx, by - 6 - i * 22, rw * 0.5, 20, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  }
  // 匾「大雷音寺」
  oRR(ctx, cx - 130, by - 470, 260, 50, 6, '#140E06', '#E8C45A', 3);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('五 聖 成 真', cx, by - 445);

  // 如来（中上，说法）
  drawRulai(ctx, cx, by - 44, t, 1.05);
  // 白龙马（右，化龙升空）
  drawDragonHorse(ctx, cx + 280, by - 210 + Math.sin(t * 1.4) * 12, t, 0.9);
  // 唐僧、悟空（台前左右）
  ctx.save();
  ctx.translate(cx - 230, by - 24); ctx.scale(1.55, 1.55);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  ctx.save();
  ctx.translate(cx + 20, by - 20); ctx.scale(1.5, 1.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.42 + i * 0.04) % 1;
    sparkle(ctx, cx - 300 + (i * 61) % 600, by - 30 - ph * 520, 2.8 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'throne') {
    RL.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  RL.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawThroneGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：八十一难 ---------------- */
function sceneEightyOne(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1E12');
  g.addColorStop(0.36, '#523C1E');
  g.addColorStop(0.72, '#C8A464');
  g.addColorStop(1, '#150F09');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#161008';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#4A3A20';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 难册（中上）
  drawTribulationScroll(ctx, 520, 300, t, 1.25);
  // 如来（右）
  drawRulai(ctx, 830, 470, t, 1.3);
  // 唐僧（左，合十）
  ctx.save();
  ctx.translate(230, 470); ctx.scale(2.2, 2.2);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 如来话泡
  ctx.save();
  ctx.translate(810, 140);
  oRR(ctx, -166, -34, 332, 68, 14, 'rgba(255,250,232,0.95)', '#8A6A2A', 2.4);
  ctx.beginPath();
  ctx.moveTo(-50, 30); ctx.lineTo(-74, 52); ctx.lineTo(-26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,232,0.95)'; ctx.fill();
  ctx.fillStyle = '#3E2C08';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('圣僧，你这一路九九八十一难', 0, -12);
  ctx.fillText('今已满数，功德圆成', 0, 12);
  ctx.restore();
  // 唐僧话泡
  ctx.save();
  ctx.translate(230, 226);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('弟子何德，敢当此数', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.32 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：五圣成真 ---------------- */
function sceneEnd(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2C1E10');
  g.addColorStop(0.34, '#5A3E1C');
  g.addColorStop(0.68, '#D8B060');
  g.addColorStop(1, '#140E08');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const gl = ctx.createRadialGradient(500, 300, 40, 500, 300, 440);
  gl.addColorStop(0, `rgba(255,250,206,${0.38 + Math.sin(t * 1.7) * 0.1})`);
  gl.addColorStop(1, 'rgba(255,232,150,0)');
  ctx.fillStyle = gl;
  ctx.beginPath(); ctx.arc(500, 300, 440, 0, TAU); ctx.fill();
  for (let i = 0; i < 16; i++) {
    const a = i * (TAU / 16) + t * 0.14;
    ctx.strokeStyle = `rgba(255,246,196,${0.2 + Math.sin(t * 2 + i) * 0.08})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(500 + Math.cos(a) * 110, 300 + Math.sin(a) * 110);
    ctx.lineTo(500 + Math.cos(a) * 400, 300 + Math.sin(a) * 400);
    ctx.stroke();
  }
  ctx.fillStyle = '#141008';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#4A3A1E';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 莲台 + 如来（中，说法）
  for (let i = 0; i < 2; i++) {
    ctx.fillStyle = ['#C88A3A', '#F6D48A'][i];
    ctx.beginPath();
    ctx.ellipse(500, 392 - i * 20, 150 - i * 34, 20, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  }
  drawRulai(ctx, 500, 392, t, 1.05);
  // 五圣：唐僧、悟空（中）、八戒、沙僧 + 白龙马化龙
  ctx.save();
  ctx.translate(215, 470); ctx.scale(1.7, 1.7);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  ctx.save();
  ctx.translate(380, 470); ctx.scale(1.7, 1.7);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 八戒、沙僧（简笔，同台）
  for (const [hx, hcol] of [[620, '#5A5A66'], [760, '#8A6A44']]) {
    ctx.save();
    ctx.translate(hx, 470); ctx.scale(1.5, 1.5);
    ctx.fillStyle = hcol;
    ctx.beginPath();
    ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-19, -34, -9, -46);
    ctx.lineTo(9, -46); ctx.quadraticCurveTo(19, -34, 15, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    sph(ctx, 0, -54, 9, 9, '#F6E4CE', '#EACFB4', '#C8A88A', INK, 1.5);
    ctx.fillStyle = '#2A2018';
    ctx.beginPath(); ctx.arc(-3.4, -56, 1.7, 0, TAU); ctx.arc(3.4, -56, 1.7, 0, TAU); ctx.fill();
    if (hcol === '#5A5A66') {
      // 八戒：大耳 + 猪鼻
      ctx.fillStyle = '#7A5E50';
      for (const sd of [-1, 1]) {
        ctx.beginPath(); ctx.ellipse(sd * 10, -58, 4.6, 7, sd * 0.4, 0, TAU); ctx.fill();
      }
      ctx.fillStyle = '#E0A8A0';
      ctx.beginPath(); ctx.ellipse(0, -50, 5, 3.4, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
    } else {
      // 沙僧：络腮须 + 项珠
      ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 2;
      for (let k = 0; k < 5; k++) {
        ctx.beginPath(); ctx.moveTo(-6 + k * 3, -48); ctx.lineTo(-6 + k * 3, -40); ctx.stroke();
      }
      ctx.fillStyle = '#E8C45A';
      for (let k = 0; k < 4; k++) {
        ctx.beginPath(); ctx.arc(-6 + k * 4, -36, 1.8, 0, TAU); ctx.fill();
      }
    }
    ctx.restore();
  }
  // 白龙马化龙（右上）
  drawDragonHorse(ctx, 900, 250 + Math.sin(t * 1.4) * 10, t, 0.92);

  // 匾「五圣成真」
  oRR(ctx, 500 - 140, 120, 280, 52, 6, 'rgba(20,14,6,0.86)', '#E8C45A', 3);
  ctx.fillStyle = '#F6E2A8';
  ctx.font = `800 25px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('五 聖 成 真', 500, 146);

  // 唐僧话泡
  ctx.save();
  ctx.translate(230, 196);
  oRR(ctx, -150, -32, 300, 64, 13, 'rgba(255,252,238,0.95)', '#8A6A2A', 2.4);
  ctx.beginPath();
  ctx.moveTo(40, 28); ctx.lineTo(64, 50); ctx.lineTo(20, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#3E2C08';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('旃檀功德佛 · 斗战胜佛 · 净坛使者', 0, -9);
  ctx.fillText('金身罗汉 · 八部天龙马', 0, 12);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.36 + i * 0.04) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 360, 2.6 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

export const art = {
  ...RL,
  name: 'wucheng',
  staticTiles: true,
  drawBackground: drawWuchengBg,
  drawEntities,
  scenes: {
    ...RL.scenes,
    eightyone: sceneEightyOne,
    end: sceneEnd,
  },
};
