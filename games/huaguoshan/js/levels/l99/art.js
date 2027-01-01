// ============================================================
//  levels/l99/art.js —— 98-2 · 无字真经（theme: wuzi，基于 l98 lingyun 派生）
//  第98回：阿傩迦叶索要人事不得，只传无字真经；燃灯遣白雄尊者抖散经包，
//          发现尽是白纸，回头换取有字之经
//  终点「藏经阁」（goalKind: scroll）
//  两幕：白纸无字 / 换有字经
// ============================================================
import { art as LY, drawJieyin } from '../l98/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 阿傩、迦叶（二弟子，青衣合十） ---------------- */
export function drawAnanda(ctx, x, y, t, s = 2.2, i = 0) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.3 + i) * 1.2); ctx.scale(s, s);
  // 僧衣（青/赭）
  const cols = [['#6A88A8', '#3E5A78', '#1E3048'], ['#A88A5A', '#785E34', '#3E2C18']];
  const c = cols[i % 2];
  const rg = ctx.createLinearGradient(0, -112, 0, -8);
  rg.addColorStop(0, c[0]); rg.addColorStop(0.6, c[1]); rg.addColorStop(1, c[2]);
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-26, -8); ctx.quadraticCurveTo(-34, -78, -16, -110);
  ctx.lineTo(16, -110); ctx.quadraticCurveTo(34, -78, 26, -8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 袈裟斜搭
  ctx.fillStyle = 'rgba(200,80,60,0.75)';
  ctx.beginPath();
  ctx.moveTo(-24, -98); ctx.lineTo(18, -58); ctx.lineTo(20, -30); ctx.lineTo(-26, -74);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2; ctx.stroke();
  // 光头
  sph(ctx, 0, -132, 17, 18, '#FFEEDA', '#F6DCC0', '#D0AE90', INK, 2);
  // 眼（垂目）
  ctx.strokeStyle = '#2A2028'; ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(-7, -134, 4.6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.arc(7, -134, 4.6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  // 合十双手
  ctx.fillStyle = '#FFEEDA';
  ctx.beginPath(); ctx.ellipse(0, -76, 8, 13, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.restore();
}

/* ---------------- 经卷（有字 / 无字，blank 参数） ---------------- */
export function drawSutraBundle(ctx, x, y, t, s = 1.6, blank = false) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.6) * 3); ctx.scale(s, s);
  // 光（有字金，无字白）
  const gl = ctx.createRadialGradient(0, 0, 6, 0, 0, 80);
  gl.addColorStop(0, blank ? `rgba(255,255,255,${0.3 + Math.sin(t * 2) * 0.08})`
    : `rgba(255,240,180,${0.4 + Math.sin(t * 2) * 0.1})`);
  gl.addColorStop(1, blank ? 'rgba(230,236,255,0)' : 'rgba(255,220,120,0)');
  ctx.fillStyle = gl;
  ctx.beginPath(); ctx.arc(0, 0, 80, 0, TAU); ctx.fill();
  // 卷身（竹黄卷轴）
  ctx.fillStyle = blank ? '#E8E4D8' : '#E8DCB0';
  ctx.beginPath();
  ctx.moveTo(-40, -22); ctx.lineTo(40, -22); ctx.lineTo(40, 22); ctx.lineTo(-40, 22);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 卷轴两端
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#8A5A2E';
    ctx.beginPath(); ctx.ellipse(sd * 42, 0, 6, 24, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  }
  // 字 / 空白
  if (blank) {
    ctx.strokeStyle = 'rgba(140,150,170,0.5)'; ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(-30, -12 + i * 12); ctx.lineTo(30, -12 + i * 12); ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#3A2A18';
    ctx.font = `700 13px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let i = 0; i < 3; i++) ctx.fillText('經文經文經文', 0, -12 + i * 12);
  }
  // 系带
  ctx.strokeStyle = '#C84A3A'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-6, -22); ctx.lineTo(-6, 22); ctx.stroke();
  ctx.restore();
}

/* ---------------- 白雄尊者（燃灯座下，白翼神） ---------------- */
export function drawBaixiong(ctx, x, y, t, s = 2.0) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.5) * 4); ctx.scale(s, s);
  // 白翼
  for (const sd of [-1, 1]) {
    ctx.fillStyle = 'rgba(250,252,255,0.95)';
    ctx.beginPath();
    ctx.moveTo(sd * 12, -70);
    ctx.quadraticCurveTo(sd * 78, -104, sd * 86, -46);
    ctx.quadraticCurveTo(sd * 50, -52, sd * 18, -34);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  }
  // 衣（素白）
  ctx.fillStyle = '#F4F6FA';
  ctx.beginPath();
  ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-20, -50, -10, -66);
  ctx.lineTo(10, -66); ctx.quadraticCurveTo(20, -50, 16, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 头 + 光
  ctx.strokeStyle = `rgba(255,248,200,${0.6 + Math.sin(t * 2) * 0.15})`;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, -84, 22, 0, TAU); ctx.stroke();
  sph(ctx, 0, -84, 12, 13, '#FFEFE0', '#F6D8C4', '#D4AE98', INK, 1.8);
  ctx.fillStyle = '#2A2028';
  ctx.beginPath(); ctx.arc(-4, -86, 2, 0, TAU); ctx.arc(4, -86, 2, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 背景：藏经阁（层层经架） ---------------- */
function drawWuziBg(ctx, t, camX) {
  LY.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(44,34,22,0.5)');
  g.addColorStop(0.5, 'rgba(110,84,44,0.34)');
  g.addColorStop(1, 'rgba(24,18,10,0.58)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 经架（视差 0.55）
  const ox = ((-camX * 0.55) % 420 + 420) % 420 - 80;
  ctx.save();
  ctx.translate(ox, 0);
  for (let i = 0; i < 4; i++) {
    const bx = i * 420;
    ctx.fillStyle = 'rgba(72,50,26,0.9)';
    ctx.fillRect(bx, 150, 330, 320);
    for (let r = 0; r < 3; r++) {
      ctx.fillStyle = 'rgba(24,16,8,0.7)';
      ctx.fillRect(bx + 10, 176 + r * 96, 310, 72);
      for (let k = 0; k < 7; k++) {
        ctx.fillStyle = `rgba(${210 - (k % 3) * 40},${176 - (k % 2) * 30},110,0.9)`;
        ctx.fillRect(bx + 18 + k * 42, 190 + r * 96, 26, 58);
      }
    }
  }
  ctx.restore();
}

/* ---------------- 终点：藏经阁经卷（goalKind: scroll） ---------------- */
function drawScrollGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 460 || x + w < -460) return;
  const cx = x + w / 2, by = y + h;

  const gl = ctx.createRadialGradient(cx, by - 260, 40, cx, by - 260, 440);
  gl.addColorStop(0, `rgba(255,244,196,${0.28 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,226,130,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 460, by - 640, 920, 700);

  // 藏经阁门面
  ctx.fillStyle = '#6A4A24';
  ctx.fillRect(cx - 200, by - 250, 400, 250);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.strokeRect(cx - 200, by - 250, 400, 250);
  ctx.fillStyle = '#3A2812';
  ctx.beginPath();
  ctx.moveTo(cx - 240, by - 250); ctx.quadraticCurveTo(cx, by - 350, cx + 240, by - 250);
  ctx.lineTo(cx + 200, by - 222); ctx.lineTo(cx - 200, by - 222);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 4; ctx.stroke();
  oRR(ctx, cx - 110, by - 308, 220, 48, 6, '#140E06', '#E8C45A', 2.8);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 23px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('藏 經 閣', cx, by - 284);

  // 经卷（中，有字，金光）
  drawSutraBundle(ctx, cx, by - 300, t, 1.6, false);
  // 无字经（左，暗淡）
  ctx.save();
  ctx.globalAlpha = 0.55;
  drawSutraBundle(ctx, cx - 250, by - 60, t, 1.0, true);
  ctx.restore();
  // 阿傩、迦叶（左右）
  drawAnanda(ctx, cx - 200, by - 6, t, 1.6, 0);
  drawAnanda(ctx, cx + 200, by - 6, t, 1.6, 1);
  // 白雄尊者（右上）
  drawBaixiong(ctx, cx + 330, by - 250, t, 1.2);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.42 + i * 0.042) % 1;
    sparkle(ctx, cx - 280 + (i * 61) % 560, by - 30 - ph * 470, 2.8 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'scroll') {
    LY.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  LY.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 460 || e.x > cam + W + 460) continue;
    drawScrollGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：白纸无字 ---------------- */
function sceneTreasury(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A2216');
  g.addColorStop(0.36, '#4A3A22');
  g.addColorStop(0.72, '#B89A5A');
  g.addColorStop(1, '#171208');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#161008';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#4A3A20';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 阿傩、迦叶（右，摊手）
  drawAnanda(ctx, 720, 470, t, 2.0, 0);
  drawAnanda(ctx, 900, 470, t + 0.6, 2.0, 1);
  // 无字经卷（中，白纸）
  drawSutraBundle(ctx, 520, 400 + Math.sin(t * 1.6) * 6, t, 1.3, true);
  // 唐僧（左，捧着看）
  ctx.save();
  ctx.translate(280, 470); ctx.scale(2.3, 2.3);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 阿傩话泡
  ctx.save();
  ctx.translate(800, 130);
  oRR(ctx, -160, -34, 320, 68, 14, 'rgba(255,250,232,0.95)', '#8A6A2A', 2.4);
  ctx.beginPath();
  ctx.moveTo(-50, 30); ctx.lineTo(-74, 52); ctx.lineTo(-26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,250,232,0.95)'; ctx.fill();
  ctx.fillStyle = '#3E2C08';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('圣僧空手来取，只有这等无字经', 0, -12);
  ctx.fillText('你若不给人事，换不得有字', 0, 12);
  ctx.restore();
  // 唐僧话泡
  ctx.save();
  ctx.translate(270, 236);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('这卷经上，怎地一字全无？', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 300, 2.4 + (i % 3), i % 2 ? '#FFF0C0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：换有字经 ---------------- */
function sceneLantern(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A1626');
  g.addColorStop(0.36, '#3A2E4A');
  g.addColorStop(0.72, '#C8A868');
  g.addColorStop(1, '#120E16');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const gl = ctx.createRadialGradient(520, 280, 30, 520, 280, 380);
  gl.addColorStop(0, `rgba(255,244,190,${0.34 + Math.sin(t * 1.7) * 0.09})`);
  gl.addColorStop(1, 'rgba(255,232,150,0)');
  ctx.fillStyle = gl;
  ctx.beginPath(); ctx.arc(520, 280, 380, 0, TAU); ctx.fill();
  ctx.fillStyle = '#161008';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3E3222';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 有字经卷（中上，金光）
  drawSutraBundle(ctx, 520, 250 + Math.sin(t * 1.5) * 6, t, 1.35, false);
  // 白雄尊者（左，抖散经包）
  drawBaixiong(ctx, 250, 470, t, 1.7);
  // 唐僧（中下，接经）
  ctx.save();
  ctx.translate(560, 470); ctx.scale(2.1, 2.1);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 悟空（右）
  ctx.save();
  ctx.translate(820, 470); ctx.scale(2.1, 2.1);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 白雄尊者话泡
  ctx.save();
  ctx.translate(250, 140);
  oRR(ctx, -150, -34, 300, 68, 14, 'rgba(250,252,255,0.95)', '#6A7A9A', 2.4);
  ctx.beginPath();
  ctx.moveTo(50, 30); ctx.lineTo(74, 52); ctx.lineTo(26, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(250,252,255,0.95)'; ctx.fill();
  ctx.fillStyle = '#1E2A3E';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我奉燃灯古佛之命', 0, -12);
  ctx.fillText('来抖散你的无字经包', 0, 12);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(820, 176);
  oRR(ctx, -126, -30, 252, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.fillText('原来如此，回去换有字的经', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 330, 2.4 + (i % 3), i % 2 ? '#FFF6C0' : '#FFFFFF');
  }
}

export const art = {
  ...LY,
  name: 'wuzi',
  staticTiles: true,
  drawBackground: drawWuziBg,
  drawEntities,
  scenes: {
    ...LY.scenes,
    treasury: sceneTreasury,
    lantern: sceneLantern,
  },
};
