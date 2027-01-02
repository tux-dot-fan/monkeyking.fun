// ============================================================
//  levels/l51/art.js —— 46-2 · 隔板猜枚（theme: caimei，基于 l50 yunti 派生）
//  第46回：国王以红漆大柜藏物，唐僧猜「山河社稷袄 乾坤地理裙」
//  终点「红漆大柜」（goalKind: cabinet）
//  两幕：抬柜藏物 / 开柜猜中
// ============================================================
import { art as YT } from '../l50/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';
import { drawTaoist } from '../l48/art.js';

/* ---------------- 红漆大柜（可复用） ---------------- */
export function drawCabinet(ctx, x, y, t, s = 1, open = 0, item = 'robe') {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 柜身
  const rg = ctx.createLinearGradient(-110, -220, 110, 0);
  rg.addColorStop(0, '#B02A24'); rg.addColorStop(0.5, '#8A1E1A'); rg.addColorStop(1, '#5A1210');
  ctx.fillStyle = rg;
  ctx.fillRect(-110, -220, 220, 220);
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(-110, -220, 220, 220);
  // 金边
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 5;
  ctx.strokeRect(-102, -212, 204, 204);
  // 柜顶檐
  ctx.fillStyle = '#6A1614';
  ctx.fillRect(-126, -244, 252, 26);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.strokeRect(-126, -244, 252, 26);
  // 铜钉
  ctx.fillStyle = '#E8C45A';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath(); ctx.arc(-96 + i * 38, -212 + 4, 4, 0, TAU); ctx.fill();
  }
  // 两块柜门（open 0..1 表示打开）
  const gap = open * 70;
  for (const sd of [-1, 1]) {
    ctx.save();
    ctx.translate(sd * (gap * 0.5), 0);
    ctx.fillStyle = '#A82420';
    ctx.fillRect(sd < 0 ? -96 : 2, -206, 94, 196);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
    ctx.strokeRect(sd < 0 ? -96 : 2, -206, 94, 196);
    // 门上铜环
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(sd * 8, -110, 12, 0, TAU);
    ctx.stroke();
    // 花纹
    ctx.strokeStyle = 'rgba(232,196,90,0.55)'; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(sd * 48, -150, 22, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }
  // 门缝里透出的光（里面藏着东西）
  if (open > 0.02) {
    const ig = ctx.createLinearGradient(0, -206, 0, -10);
    ig.addColorStop(0, `rgba(255,240,190,${0.4 * open})`);
    ig.addColorStop(1, 'rgba(255,220,140,0)');
    ctx.fillStyle = ig;
    ctx.fillRect(-gap * 0.5 - 4, -206, gap + 8, 200);
    // 柜中的东西
    if (item === 'robe') {
      // 破衲衣（悟空变出的破僧衣）
      ctx.fillStyle = '#8A7A5A';
      ctx.beginPath();
      ctx.moveTo(-34, -40); ctx.quadraticCurveTo(-40, -120, -16, -150);
      ctx.lineTo(18, -150); ctx.quadraticCurveTo(42, -120, 36, -40);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
      // 破洞补丁
      ctx.fillStyle = '#6A5A3A';
      for (const [dx, dy] of [[-12, -100], [10, -76], [-4, -56]]) {
        ctx.beginPath(); ctx.ellipse(dx, dy, 8, 6, 0.4, 0, TAU); ctx.fill();
      }
    } else if (item === 'pit') {
      // 桃核
      ctx.fillStyle = '#8A5A2E';
      ctx.beginPath(); ctx.ellipse(0, -70, 22, 30, 0.1, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#5A3A1E'; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.strokeStyle = 'rgba(90,58,30,0.6)'; ctx.lineWidth = 2;
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath(); ctx.moveTo(i * 10, -92); ctx.lineTo(i * 10, -48); ctx.stroke();
      }
    } else {
      // 道冠（被变成的破物）
      ctx.fillStyle = '#C8A050';
      ctx.beginPath(); ctx.ellipse(0, -80, 28, 14, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    }
  }
  ctx.restore();
}

/* ---------------- 背景：朝堂（龙柱 + 御阶） ---------------- */
function drawChaoBg(ctx, t, camX) {
  YT.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(36,26,40,0.8)');
  g.addColorStop(0.5, 'rgba(70,44,44,0.6)');
  g.addColorStop(1, 'rgba(20,14,12,0.86)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 殿柱（金红，视差 0.5）
  for (let i = 0; i < 6; i++) {
    const px = ((i * 260 - camX * 0.5) % (W + 400) + W + 400) % (W + 400) - 200;
    ctx.fillStyle = '#8E2620';
    ctx.fillRect(px - 18, 60, 36, 420);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.strokeRect(px - 18, 60, 36, 420);
    // 柱头金饰
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px - 24, 50, 48, 18);
    // 盘龙纹（几道弧）
    ctx.strokeStyle = 'rgba(232,196,90,0.5)'; ctx.lineWidth = 3;
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.arc(px, 130 + k * 100, 14, 0.2 * Math.PI, 1.4 * Math.PI);
      ctx.stroke();
    }
  }
  // 御阶（地面）
  ctx.fillStyle = '#3A2A20';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#C8A050';
  ctx.fillRect(0, 470, W, 5);
  // 殿上灯（宫灯）
  for (let i = 0; i < 4; i++) {
    const px = ((i * 320 - camX * 0.55) % (W + 320) + W + 320) % (W + 320) - 160;
    const sway = Math.sin(t * 1.2 + i) * 6;
    ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px + sway, 60); ctx.stroke();
    const lg = ctx.createRadialGradient(px + sway, 84, 4, px + sway, 84, 90);
    lg.addColorStop(0, `rgba(255,214,130,${0.5 + Math.sin(t * 2 + i) * 0.1})`);
    lg.addColorStop(1, 'rgba(255,180,80,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(px + sway, 84, 90, 0, TAU); ctx.fill();
    ctx.fillStyle = '#C8362E';
    ctx.beginPath(); ctx.ellipse(px + sway, 84, 16, 22, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2; ctx.stroke();
  }
}

/* ---------------- 终点：红漆大柜（goalKind: cabinet） ---------------- */
function drawCabinetGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 380 || x + w < -380) return;
  const cx = x + w / 2, by = y + h;

  // 柜上金光
  const gl = ctx.createRadialGradient(cx, by - 180, 30, cx, by - 180, 340);
  gl.addColorStop(0, `rgba(255,236,160,${0.26 + Math.sin(t * 1.8) * 0.07})`);
  gl.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 360, by - 520, 720, 560);

  // 柜子（缓缓开合，露出破衲衣）
  const open = 0.25 + Math.abs(Math.sin(t * 0.8)) * 0.75;
  drawCabinet(ctx, cx, by, t, 1.5, open, 'robe');
  // 柜前隔板（那道「隔板」）
  ctx.fillStyle = '#8A6A3A';
  ctx.fillRect(cx - 230, by - 46, 460, 16);
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.strokeRect(cx - 230, by - 46, 460, 16);
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(cx - 200 + i * 100, by - 46); ctx.lineTo(cx - 200 + i * 100, by - 12);
    ctx.lineWidth = 6; ctx.strokeStyle = '#6A4A2A'; ctx.stroke();
  }
  // 小虫（悟空变）在柜缝
  ctx.save();
  ctx.translate(cx + 60, by - 300 + Math.sin(t * 2) * 6);
  ctx.fillStyle = '#3A5A8A';
  ctx.beginPath(); ctx.ellipse(0, 0, 12, 8, 0.3, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(220,240,255,0.75)';
  ctx.beginPath(); ctx.ellipse(-4, -10, 10, 5, -0.6, 0, TAU); ctx.fill();
  ctx.restore();

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.4 + i * 0.05) % 1;
    sparkle(ctx, cx - 200 + (i * 53) % 400, by - 30 - ph * 420, 2.6 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'cabinet') {
    YT.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  YT.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 380 || e.x > cam + W + 380) continue;
    drawCabinetGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：抬柜藏物 ---------------- */
/* 名牌 / 气泡 / 题板 */
function namePlate51(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(20,12,14,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble51(ctx, x, y, lines2, tailX, fs, col, stroke) {
  ctx.save();
  ctx.font = `700 ${fs || 13}px ${FONT}`;
  let w = 0;
  for (const l of lines2) w = Math.max(w, ctx.measureText(l).width);
  w += 26;
  const h = lines2.length * 18 + 18;
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(-w / 2 + 10, -h / 2);
  ctx.lineTo(w / 2 - 10, -h / 2);
  ctx.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + 10);
  ctx.lineTo(w / 2, h / 2 - 10);
  ctx.quadraticCurveTo(w / 2, h / 2, w / 2 - 10, h / 2);
  ctx.lineTo(-w / 2 + 10, h / 2);
  ctx.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - 10);
  ctx.lineTo(-w / 2, -h / 2 + 10);
  ctx.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + 10, -h / 2);
  ctx.closePath();
  ctx.fillStyle = col || 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.strokeStyle = stroke || 'rgba(110,74,40,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = col || 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A1810';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function caption51(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(14,10,10,0.86)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 小虫（悟空所变） */
function bug51(ctx, x, y, t, s = 1) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 5) * 2);
  ctx.scale(s, s);
  ctx.fillStyle = '#2A3A56';
  ctx.beginPath(); ctx.ellipse(0, 4, 11, 7.5, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#101826'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.arc(0, -6, 6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFFDF0';
  ctx.beginPath(); ctx.arc(-2.4, -7.4, 2, 0, TAU); ctx.arc(2.4, -7.4, 2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#101826';
  ctx.beginPath(); ctx.arc(-2.4, -7.4, 1, 0, TAU); ctx.arc(2.4, -7.4, 1, 0, TAU); ctx.fill();
  // 翅（振）
  ctx.fillStyle = 'rgba(220,240,255,0.75)';
  ctx.beginPath(); ctx.ellipse(-12, -2, 9, 4.4, -0.5, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(12, -2, 9, 4.4, 0.5, 0, TAU); ctx.fill();
  ctx.restore();
}

/* 朝堂背景（盘龙朱柱 + 御阶 + 匾） */
function hall51(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1C2E');
  g.addColorStop(0.36, '#5A3438');
  g.addColorStop(0.7, '#B08A56');
  g.addColorStop(1, '#1E1410');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远屏风
  ctx.fillStyle = 'rgba(60,32,28,0.9)';
  ctx.fillRect(360, 214, 304, 196);
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 3;
  ctx.strokeRect(360, 214, 304, 196);
  // 屏风山水（远山 + 日）
  ctx.fillStyle = 'rgba(80,72,64,0.85)';
  ctx.beginPath();
  ctx.moveTo(372, 400); ctx.quadraticCurveTo(440, 312, 512, 388);
  ctx.quadraticCurveTo(580, 308, 652, 400); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(232,196,90,0.5)';
  ctx.beginPath(); ctx.arc(606, 258, 20, 0, TAU); ctx.fill();
  // 宫灯 2 盏（垂挂，带流苏）
  for (const lx of [300, 724]) {
    ctx.strokeStyle = 'rgba(232,196,90,0.7)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(lx, 60); ctx.lineTo(lx, 190); ctx.stroke();
    ctx.fillStyle = '#D8402E';
    ctx.beginPath(); ctx.ellipse(lx, 212, 26, 32, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = 'rgba(232,196,90,0.8)'; ctx.lineWidth = 2;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(lx + i * 12, 212); ctx.lineTo(lx + i * 12, 246); ctx.stroke();
    }
    ctx.fillStyle = '#E8C45A';
    ctx.beginPath(); ctx.arc(lx, 246, 5, 0, TAU); ctx.fill();
    // 灯晕
    const lg2 = ctx.createRadialGradient(lx, 212, 6, lx, 212, 70);
    lg2.addColorStop(0, 'rgba(255,190,120,0.3)');
    lg2.addColorStop(1, 'rgba(255,170,90,0)');
    ctx.fillStyle = lg2;
    ctx.beginPath(); ctx.arc(lx, 212, 70, 0, TAU); ctx.fill();
  }
  // 御座（左侧金椅，国王坐其后）
  ctx.fillStyle = '#8A6A2A';
  ctx.beginPath();
  ctx.moveTo(120, 470); ctx.lineTo(120, 330); ctx.quadraticCurveTo(180, 300, 240, 330);
  ctx.lineTo(240, 470); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = '#C8302A';
  ctx.fillRect(136, 336, 88, 40);
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(180, 340 + i * 4, 34 - i * 9, 0, TAU); ctx.stroke();
  }
  // 盘龙朱柱（2 根，带金棕云纹 + 柱头 + 柱础）
  for (const px of [46, 966]) {
    ctx.fillStyle = '#8E2620';
    ctx.fillRect(px - 20, 40, 40, 430);
    ctx.strokeStyle = 'rgba(30,10,8,0.7)'; ctx.lineWidth = 2;
    ctx.strokeRect(px - 20, 40, 40, 430);
    // 盘龙金纹（三段卷云）
    ctx.strokeStyle = 'rgba(232,196,90,0.7)'; ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(px - 14, 110 + i * 96);
      ctx.quadraticCurveTo(px + 16, 130 + i * 96, px - 6, 158 + i * 96);
      ctx.stroke();
    }
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px - 27, 30, 54, 16);
    ctx.fillStyle = '#4A4A50';
    ctx.fillRect(px - 26, 458, 52, 14);
  }
  // 御阶（两层金边）
  ctx.fillStyle = '#6A5030';
  ctx.fillRect(330, 430, 364, 26);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
  ctx.strokeRect(330, 430, 364, 26);
  ctx.strokeStyle = 'rgba(232,196,90,0.6)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(340, 436); ctx.lineTo(684, 436); ctx.stroke();
  // 地面
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#C8A050';
  ctx.fillRect(0, 470, W, 5);
  // 匾「车迟国」
  oRR(ctx, 386, 172, 252, 32, 5, '#1A1410', '#E8C45A', 2.4);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `700 18px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '车迟国 · 金銮殿' : 'THE PALACE OF CHECHI', 512, 188);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* ---------------- 序幕：隔板猜枚 ---------------- */
function sceneCabinet(ctx, t, prog) {
  hall51(ctx, t);

  /* ---- 红漆大柜（中，关着，缝里透光） ---- */
  drawCabinet(ctx, 604, 470, t, 1.06, 0, 'robe');
  const cg = ctx.createRadialGradient(604, 350, 6, 604, 350, 150);
  cg.addColorStop(0, `rgba(255,236,170,${0.32 + Math.sin(t * 2) * 0.1})`);
  cg.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = cg;
  ctx.beginPath(); ctx.arc(604, 350, 150, 0, TAU); ctx.fill();
  // 柜缝强透光（亮带 + 溢出光晕 + 星芒）
  const gap2 = ctx.createLinearGradient(604 - 22, 0, 604 + 22, 0);
  gap2.addColorStop(0, 'rgba(255,240,190,0)');
  gap2.addColorStop(0.5, `rgba(255,248,214,${0.92 + Math.sin(t * 3) * 0.08})`);
  gap2.addColorStop(1, 'rgba(255,240,190,0)');
  ctx.fillStyle = gap2;
  ctx.fillRect(604 - 22, 246, 44, 208);
  ctx.strokeStyle = '#FFFDF0'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(604, 250); ctx.lineTo(604, 450); ctx.stroke();
  // 溢出光晕
  const gg = ctx.createRadialGradient(604, 350, 4, 604, 350, 120);
  gg.addColorStop(0, `rgba(255,246,200,${0.55 + Math.sin(t * 3) * 0.12})`);
  gg.addColorStop(1, 'rgba(255,230,150,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(604, 350, 120, 0, TAU); ctx.fill();
  // 星芒
  ctx.save();
  ctx.strokeStyle = 'rgba(255,252,230,0.9)'; ctx.lineWidth = 3;
  const sr = 24 + Math.sin(t * 4) * 6;
  ctx.beginPath();
  ctx.moveTo(604 - sr, 350); ctx.lineTo(604 + sr, 350);
  ctx.moveTo(604, 350 - sr); ctx.lineTo(604, 350 + sr);
  ctx.stroke();
  ctx.restore();
  namePlate51(ctx, 604, 218, '红漆大柜 · 柜中藏物', 'THE RED LACQUER CABINET', 11);

  /* ---- 国王（左，出题） ---- */
  const kg = ctx.createRadialGradient(180, 390, 8, 180, 390, 120);
  kg.addColorStop(0, 'rgba(255,236,190,0.55)');
  kg.addColorStop(1, 'rgba(255,216,150,0)');
  ctx.fillStyle = kg;
  ctx.beginPath(); ctx.arc(180, 390, 120, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(180, 458);
  ctx.scale(1.38, 1.38);
  const pk = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pk.hero = { body: 'taizong' };
  pk.noSword = true;
  drawHeroBody(ctx, pk, t);
  ctx.restore();
  namePlate51(ctx, 180, 336, '车迟国王 · 出题', 'THE KING SETS THE PUZZLE', 11);
  bubble51(ctx, 196, 226, getLang() === 'zh'
    ? ['柜中藏物，', '猜中者为胜！']
    : ['Something is hidden in the cabinet —', 'whoever guesses right wins!'], 180, 10);

  /* ---- 悟空（左中，变作小虫，从柜缝钻入） ---- */
  ctx.save();
  ctx.translate(430, 458);
  ctx.scale(1.42, 1.42);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate51(ctx, 430, 336, '孙悟空 · 变作小虫', 'WUKONG BECOMES A BUG', 11);
  // 小虫 + 钻进去的虚线轨迹（终点 = 柜缝 x=604,y=352）
  const bp = (t * 0.45) % 1;
  if (bp < 0.92) bug51(ctx, 486 + bp * 118, 300 + bp * 52 - Math.sin(bp * Math.PI) * 26, t, 1.5 * (1 - bp * 0.35));
  ctx.save();
  ctx.setLineDash([8, 8]);
  ctx.strokeStyle = 'rgba(255,238,170,0.6)'; ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(486, 300);
  ctx.quadraticCurveTo(546, 250, 604, 352);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  bubble51(ctx, 420, 258, getLang() === 'zh'
    ? ['这宝贝怎好与道士赢去？']
    : ['Shall I let the Taoists win this treasure?'], 430, 10);

  /* ---- 唐僧（右，合掌猜枚） ---- */
  const tg = ctx.createRadialGradient(866, 390, 8, 866, 390, 120);
  tg.addColorStop(0, 'rgba(255,236,190,0.55)');
  tg.addColorStop(1, 'rgba(255,216,150,0)');
  ctx.fillStyle = tg;
  ctx.beginPath(); ctx.arc(866, 390, 120, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(866, 458);
  ctx.scale(1.4, 1.4);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate51(ctx, 866, 336, '唐僧 · 合掌猜物', 'TANG MONK MAKES A GUESS', 11);
  bubble51(ctx, 872, 240, getLang() === 'zh'
    ? ['柜里是山河社稷袄、', '乾坤地理裙……']
    : ['A brocade robe of mountains and rivers,', 'a skirt of heaven and earth…'], 866, 10);

  caption51(ctx, 500, '车迟国金銮殿 · 柜藏社稷袄，悟空钻入柜中咬破变作破衲衣', 'A robe hides in the cabinet — Wukong slips in and chews it into a ragged habit');

  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 180 + ph * 240, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：开柜猜中 ---------------- */
function sceneGuess(ctx, t, prog) {
  hall51(ctx, t);

  /* ---- 大柜（全开，里面是破衲衣） ---- */
  drawCabinet(ctx, 566, 470, t, 1.16, 1.0, 'robe');
  const og = ctx.createRadialGradient(566, 340, 10, 566, 340, 230);
  og.addColorStop(0, `rgba(255,240,180,${0.42 + Math.sin(t * 2.2) * 0.1})`);
  og.addColorStop(1, 'rgba(255,220,130,0)');
  ctx.fillStyle = og;
  ctx.beginPath(); ctx.arc(566, 340, 230, 0, TAU); ctx.fill();

  /* ---- 破衲衣特写（柜里拿出来展示） ---- */
  ctx.save();
  ctx.translate(566, 356 + Math.sin(t * 2) * 3);
  ctx.fillStyle = '#8A7A5A';
  ctx.beginPath();
  ctx.moveTo(-40, 40); ctx.quadraticCurveTo(-46, -28, -20, -58);
  ctx.lineTo(20, -58); ctx.quadraticCurveTo(46, -28, 40, 40);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 破洞 + 补丁 + 线头
  ctx.fillStyle = '#6A5A3A';
  for (const [dx, dy] of [[-14, 4], [12, 22], [-4, 34]]) {
    ctx.beginPath(); ctx.ellipse(dx, dy, 9, 6.5, 0.4, 0, TAU); ctx.fill();
  }
  ctx.strokeStyle = '#D8C68A'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-30 + i * 26, 40); ctx.lineTo(-34 + i * 28, 54 + Math.sin(t * 3 + i) * 2);
    ctx.stroke();
  }
  ctx.restore();
  namePlate51(ctx, 566, 216, '破衲衣 · 众人一看', 'A RAGGED MONK’S HABIT', 11);

  /* ---- 唐僧（左，合掌开言） ---- */
  const tg2 = ctx.createRadialGradient(238, 390, 8, 238, 390, 120);
  tg2.addColorStop(0, 'rgba(255,232,180,0.4)');
  tg2.addColorStop(1, 'rgba(255,216,150,0)');
  ctx.fillStyle = tg2;
  ctx.beginPath(); ctx.arc(238, 390, 120, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(238, 470);
  ctx.scale(1.28, 1.28);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate51(ctx, 238, 336, '唐僧 · 猜是破衲衣', 'TANG MONK GUESSES RIGHT', 11);
  bubble51(ctx, 236, 250, getLang() === 'zh'
    ? ['贫僧猜是 —— 破衲衣。']
    : ['I say — a ragged habit.'], 238, 11);

  /* ---- 国王（左下角，大笑） ---- */
  const kg2 = ctx.createRadialGradient(96, 400, 8, 96, 400, 110);
  kg2.addColorStop(0, 'rgba(255,232,180,0.38)');
  kg2.addColorStop(1, 'rgba(255,216,150,0)');
  ctx.fillStyle = kg2;
  ctx.beginPath(); ctx.arc(96, 400, 110, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(96, 470);
  ctx.scale(1.2, 1.2);
  const pk = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pk.hero = { body: 'taizong' };
  pk.noSword = true;
  drawHeroBody(ctx, pk, t);
  ctx.restore();
  namePlate51(ctx, 96, 348, '国王 · 大笑', 'THE KING LAUGHS', 10);

  /* ---- 三位大仙（右，面面相觑、脸都青了） ---- */
  const daos = [[806, 1.02, 'tiger', '虎力'], [880, 0.96, 'deer', '鹿力'], [946, 0.9, 'sheep', '羊力']];
  for (const [dx, ds, kind] of daos) {
    ctx.save();
    ctx.translate(dx, 470);
    drawTaoist(ctx, 0, 0, t, ds, kind);
    ctx.restore();
    // 脸色发青（叠一层青绿）
    ctx.save();
    ctx.globalAlpha = 0.45;
    ctx.fillStyle = '#5AC8A0';
    ctx.beginPath(); ctx.arc(dx, 470 - 56 * ds - 2, 11 * ds, 0, TAU); ctx.fill();
    ctx.restore();
  }
  namePlate51(ctx, 880, 344, '三位大仙 · 脸都青了', 'THE THREE TAOISTS TURN GREEN', 10);
  bubble51(ctx, 880, 292, getLang() === 'zh'
    ? ['……怎么是件破衣服？']
    : ['…How is it a torn robe?'], 880, 10, 'rgba(238,252,246,0.95)', 'rgba(46,120,96,0.85)');

  caption51(ctx, 392, '开柜一看果然破衲衣 · 满朝大笑，三个道士面面相觑', 'The cabinet opens on a ragged habit — the court roars, the Taoists stare');

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.34 + i * 0.062) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 190 + ph * 190, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

export const art = {
  ...YT,
  name: 'caimei',
  staticTiles: true,
  drawBackground: drawChaoBg,
  drawEntities,
  scenes: {
    ...YT.scenes,
    cabinet: sceneCabinet,
    guess: sceneGuess,
  },
};
