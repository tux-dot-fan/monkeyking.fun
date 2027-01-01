// ============================================================
//  levels/l91/art.js —— 89-1 · 竹节山（theme: zhujie，基于 l90 yuhua 派生）
//  第89-90回：竹节山九曲盘桓洞 九灵元圣（九头狮子）一口衔了师徒六人；
//             悟空逃出，往东极妙岩宫请太乙救苦天尊
//  终点「九灵元圣」（goalKind: ninelion）
//  两幕：九头狮子 / 一口衔师徒
// ============================================================
import { art as YH, drawYellowLion } from '../l90/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 九灵元圣（九头狮子） ---------------- */
export function drawNinelion(ctx, x, y, t, s = 2.2) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.1) * 2);
  // 兽身（暗金，坐姿大狮）
  const g = ctx.createLinearGradient(0, -120, 0, -10);
  g.addColorStop(0, '#F2C854'); g.addColorStop(0.5, '#C88E20'); g.addColorStop(1, '#6A460E');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-58, -8); ctx.quadraticCurveTo(-66, -80, -44, -118);
  ctx.lineTo(44, -118); ctx.quadraticCurveTo(66, -80, 58, -8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.8; ctx.stroke();
  // 前爪（一对，粗）
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#D8A030';
    ctx.beginPath(); ctx.ellipse(sd * 32, -8, 22, 13, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
    // 爪甲
    for (let k = -1; k <= 1; k++) {
      ctx.fillStyle = '#FFF6E0';
      ctx.beginPath();
      ctx.moveTo(sd * 32 + k * 9 - 3, 2); ctx.lineTo(sd * 32 + k * 9, 14); ctx.lineTo(sd * 32 + k * 9 + 3, 2);
      ctx.closePath(); ctx.fill();
    }
  }
  // 九个头（三排 × 三列，各有金鬃 + 红眼 + 獠牙）
  const heads = [];
  for (let row = 0; row < 3; row++) {
    for (let col = -1; col <= 1; col++) {
      const hx = col * 56 + (row === 1 ? 0 : Math.sin(t * 1.4 + row) * 6);
      const hy = -168 - row * 56 + Math.sin(t * 1.6 + row * 1.3 + col) * 4;
      heads.push([hx, hy, row]);
    }
  }
  //  necks（颈，从身顶到各头）
  ctx.strokeStyle = '#D8A030'; ctx.lineWidth = 20; ctx.lineCap = 'round';
  for (const [hx, hy] of heads) {
    ctx.beginPath();
    ctx.moveTo(hx * 0.3, -112);
    ctx.quadraticCurveTo(hx * 0.8, hy + 30, hx, hy + 16);
    ctx.stroke();
  }
  for (const [hx, hy] of heads) {
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
  }
  // 头（各 26 半径）
  for (const [hx, hy, row] of heads) {
    // 鬃
    ctx.strokeStyle = '#FFE68A'; ctx.lineWidth = 5;
    for (let i = 0; i < 8; i++) {
      const a = Math.PI * 0.95 + i * (Math.PI * 1.1 / 7);
      ctx.beginPath();
      ctx.moveTo(hx + Math.cos(a) * 18, hy + Math.sin(a) * 18);
      ctx.lineTo(hx + Math.cos(a) * 30, hy + Math.sin(a) * 30);
      ctx.stroke();
    }
    // 脸
    ctx.fillStyle = '#F2C854';
    ctx.beginPath(); ctx.arc(hx, hy, 24, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
    // 眼
    ctx.fillStyle = row === 0 ? '#FF5A3A' : '#FFE066';
    ctx.beginPath();
    ctx.arc(hx - 8, hy - 4, 4.6, 0, TAU); ctx.arc(hx + 8, hy - 4, 4.6, 0, TAU); ctx.fill();
    ctx.fillStyle = '#1A1010';
    ctx.beginPath();
    ctx.arc(hx - 8, hy - 4, 2, 0, TAU); ctx.arc(hx + 8, hy - 4, 2, 0, TAU); ctx.fill();
    // 口（张开）
    ctx.fillStyle = '#5A1A1A';
    ctx.beginPath(); ctx.ellipse(hx, hy + 12, 12, 7, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFF6E0';
    ctx.beginPath();
    ctx.moveTo(hx - 6, hy + 6); ctx.lineTo(hx - 3, hy + 15); ctx.lineTo(hx, hy + 6);
    ctx.moveTo(hx, hy + 6); ctx.lineTo(hx + 3, hy + 15); ctx.lineTo(hx + 6, hy + 6);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/* ---------------- 背景：竹节山（竹林 + 九曲洞） ---------------- */
function drawZhujieBg(ctx, t, camX) {
  YH.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(22,32,26,0.64)');
  g.addColorStop(0.5, 'rgba(52,72,54,0.46)');
  g.addColorStop(1, 'rgba(14,22,16,0.68)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 竹（视差 0.62）
  const ox = ((-camX * 0.62) % 380 + 380) % 380 - 70;
  for (let i = 0; i < 4; i++) {
    const bx = ox + i * 380;
    for (let k = 0; k < 3; k++) {
      const px = bx + k * 48;
      ctx.strokeStyle = 'rgba(120,168,110,0.8)'; ctx.lineWidth = 10; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(px, 470); ctx.quadraticCurveTo(px + 10, 300, px + 2, 160); ctx.stroke();
      // 竹节
      ctx.strokeStyle = 'rgba(70,110,70,0.9)'; ctx.lineWidth = 3;
      for (let j = 0; j < 5; j++) {
        ctx.beginPath();
        ctx.moveTo(px - 6, 200 + j * 56); ctx.lineTo(px + 8, 200 + j * 56);
        ctx.stroke();
      }
      // 竹叶
      ctx.fillStyle = 'rgba(140,190,110,0.75)';
      for (let j = 0; j < 4; j++) {
        const a = -0.6 + j * 0.4;
        ctx.beginPath();
        ctx.ellipse(px + 18 + Math.cos(a) * 20, 190 + j * 40 + Math.sin(t * 1.2 + j) * 4, 16, 5, a, 0, TAU);
        ctx.fill();
      }
    }
  }
}

/* ---------------- 终点：九灵元圣（goalKind: ninelion） ---------------- */
function drawNinelionGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 480 || x + w < -480) return;
  const cx = x + w / 2, by = y + h;

  // 妖气（暗金）
  const gl = ctx.createRadialGradient(cx, by - 300, 40, cx, by - 300, 460);
  gl.addColorStop(0, `rgba(255,214,120,${0.26 + Math.sin(t * 1.6) * 0.08})`);
  gl.addColorStop(1, 'rgba(200,150,50,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 700, 920, 720);

  // 竹节山（三峰，竹绿）
  ctx.fillStyle = '#2E4430';
  ctx.beginPath();
  ctx.moveTo(cx - 360, by); ctx.lineTo(cx - 250, by - 250);
  ctx.lineTo(cx - 90, by - 320); ctx.lineTo(cx + 60, by - 220);
  ctx.lineTo(cx + 210, by - 310); ctx.lineTo(cx + 360, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 洞门
  ctx.fillStyle = '#0E1410';
  ctx.beginPath();
  ctx.moveTo(cx - 150, by); ctx.quadraticCurveTo(cx - 138, by - 170, cx - 60, by - 186);
  ctx.lineTo(cx + 60, by - 186); ctx.quadraticCurveTo(cx + 138, by - 170, cx + 150, by);
  ctx.closePath(); ctx.fill();
  // 匾「九曲盘桓洞」
  oRR(ctx, cx - 130, by - 300, 260, 46, 6, '#101A12', '#B8E0A8', 2.8);
  ctx.fillStyle = '#E4F6DC';
  ctx.font = `800 21px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('九曲盘桓洞', cx, by - 277);

  // 九灵元圣（中，放大九头）
  drawNinelion(ctx, cx, by - 6, t, 1.35);
  // 黄狮精（左，随侍）
  drawYellowLion(ctx, cx - 300, by - 6, t, 1.1);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 290 + (i * 61) % 580, by - 30 - ph * 500, 2.8 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'ninelion') {
    YH.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  YH.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 480 || e.x > cam + W + 480) continue;
    drawNinelionGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：九头狮子 ---------------- */
function sceneNinelion(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#16241A');
  g.addColorStop(0.36, '#2E4630');
  g.addColorStop(0.72, '#8AA46A');
  g.addColorStop(1, '#101A12');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 竹林
  for (let i = 0; i < 6; i++) {
    const px = 60 + i * 170;
    ctx.strokeStyle = '#5A8A50'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(px, 470); ctx.quadraticCurveTo(px + 10, 300, px + 2, 150); ctx.stroke();
    ctx.strokeStyle = '#3A6A3A'; ctx.lineWidth = 3;
    for (let j = 0; j < 4; j++) {
      ctx.beginPath(); ctx.moveTo(px - 7, 220 + j * 64); ctx.lineTo(px + 9, 220 + j * 64); ctx.stroke();
    }
  }
  ctx.fillStyle = '#12190F';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#33452C';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 九灵元圣（右，九头）
  drawNinelion(ctx, 760, 470, t, 0.98);
  // 悟空（左，举棒）
  ctx.save();
  ctx.translate(230, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 1.3) % 1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 九灵元圣话泡
  ctx.save();
  ctx.translate(380, 132);
  oRR(ctx, -150, -34, 300, 68, 14, 'rgba(255,250,232,0.95)', '#8A621E', 2.4);
  ctx.beginPath();
  ctx.moveTo(-50, 30); ctx.lineTo(-74, 52); ctx.lineTo(-26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,232,0.95)'; ctx.fill();
  ctx.fillStyle = '#3A2808';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('九个头，九张口', 0, -12);
  ctx.fillText('一口一个，衔了你们师徒！', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(230, 176);
  oRR(ctx, -126, -30, 252, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#7A2010';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('这妖法厉害，得请天尊！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#DCF4C8' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：一口衔师徒 ---------------- */
function sceneTaken(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#16241A');
  g.addColorStop(0.36, '#2E4630');
  g.addColorStop(0.72, '#8AA46A');
  g.addColorStop(1, '#101A12');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#12190F';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#33452C';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 九灵元圣（中，张口衔走）
  drawNinelion(ctx, 430, 470, t, 1.55);
  // 被衔的师徒（唐僧/八戒/沙僧 小影，卡在口中）
  const captives = [['tangseng', 470, 300], ['bajie', 530, 306], ['shaseng', 588, 300]];
  for (const [body, px, py] of captives) {
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(1.05, 1.05);
    const p = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
    p.hero = { body };
    p.noSword = true;
    ctx.rotate(0.3);
    drawHeroBody(ctx, p, t);
    ctx.restore();
  }
  // 悟空（左，逃出，回望）
  ctx.save();
  ctx.translate(180, 470); ctx.scale(2.3, 2.3);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 筋斗云（悟空脚下）+ 云路往东
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.5 + i * 0.33) % 1;
    ctx.fillStyle = `rgba(240,250,255,${0.7 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(320 + ph * 120, 380 - ph * 120, 30, 12, 0, 0, TAU);
    ctx.fill();
  }

  // 悟空话泡
  ctx.save();
  ctx.translate(200, 150);
  oRR(ctx, -150, -34, 300, 68, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('师父被他衔去了！', 0, -12);
  ctx.fillText('我往东极妙岩宫请太乙天尊', 0, 12);
  ctx.restore();
  // 九灵话泡
  ctx.save();
  ctx.translate(700, 168);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(255,250,232,0.95)', '#8A621E', 2.2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,232,0.95)'; ctx.fill();
  ctx.fillStyle = '#3A2808';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('这一口，够了！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

export const art = {
  ...YH,
  name: 'zhujie',
  staticTiles: true,
  drawBackground: drawZhujieBg,
  drawEntities,
  scenes: {
    ...YH.scenes,
    ninelion: sceneNinelion,
    taken: sceneTaken,
  },
};
