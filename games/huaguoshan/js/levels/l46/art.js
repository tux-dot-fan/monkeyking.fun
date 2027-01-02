// ============================================================
//  levels/l46/art.js —— 44-1 · 黑水河府（theme: heifu，基于 l45 heishui 派生）
//  第43回：沙僧下水寻师，与鼍龙赌斗，鼍龙闭门不出
//  终点「黑水河府」（goalKind: waterpalace）
//  两幕：水府囚僧 / 沙僧赌斗
// ============================================================
import { art as HS } from '../l45/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 鼍龙（人形，黑鳞甲） ---------------- */
export function drawTuolong(ctx, x, y, t, s = 2.6, defeated = false) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  if (!defeated) ctx.translate(0, Math.sin(t * 1.5) * 1.2);
  if (defeated) ctx.rotate(-1.3);
  // 黑鳞甲
  const rg = ctx.createLinearGradient(-16, -46, 16, 0);
  rg.addColorStop(0, '#4A8A7A'); rg.addColorStop(0.55, '#2E6258'); rg.addColorStop(1, '#173B34');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-19, -34, -8, -44);
  ctx.lineTo(8, -44); ctx.quadraticCurveTo(19, -34, 16, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 甲片
  ctx.strokeStyle = 'rgba(200,240,230,0.35)'; ctx.lineWidth = 1.4;
  for (let i = 0; i < 3; i++) {
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.arc(-9 + k * 9 + (i % 2) * 4, -10 - i * 11, 4.6, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }
  }
  // 头（鳄首，长吻）
  ctx.fillStyle = '#3A7A6A';
  ctx.beginPath();
  ctx.moveTo(-12, -56); ctx.quadraticCurveTo(-8, -72, 4, -70);
  ctx.quadraticCurveTo(26, -66, 34, -56);
  ctx.quadraticCurveTo(24, -46, 4, -46);
  ctx.quadraticCurveTo(-8, -46, -12, -56);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 牙
  ctx.fillStyle = '#FFFCF0';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(6 + i * 7, -52); ctx.lineTo(9 + i * 7, -44); ctx.lineTo(12 + i * 7, -52);
    ctx.closePath(); ctx.fill();
  }
  // 眼（金）
  ctx.fillStyle = '#FFD84A';
  ctx.beginPath(); ctx.ellipse(12, -62, 4.6, 3.6, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#7A1A12';
  ctx.beginPath(); ctx.ellipse(12, -62, 1.4, 3, 0, 0, TAU); ctx.fill();
  // 背棘
  ctx.fillStyle = '#1E4E44';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-2 - i * 3, -46); ctx.lineTo(-8 - i * 3, -58 - i * 2); ctx.lineTo(4 - i * 3, -48);
    ctx.closePath(); ctx.fill();
  }
  // 兵器（钢刀 / 铁锤）
  if (!defeated) {
    ctx.save();
    ctx.translate(18, -28);
    ctx.rotate(0.2 + Math.sin(t * 1.6) * 0.06);
    ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, -46); ctx.stroke();
    ctx.fillStyle = '#B8C4D2';
    ctx.beginPath();
    ctx.moveTo(-2, -46); ctx.lineTo(10, -54); ctx.lineTo(6, -30); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

/* ---------------- 终点：黑水河府（goalKind: waterpalace） ---------------- */
function drawWaterPalaceGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 水府幽光（青黑）
  const gl = ctx.createLinearGradient(0, by - 460, 0, by);
  gl.addColorStop(0, `rgba(60,140,140,${0.16 + Math.sin(t * 2) * 0.05})`);
  gl.addColorStop(1, 'rgba(30,90,96,0.34)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 360, by - 460, 720, 460);

  // 水府殿宇（黑石 + 青瓦）
  const pg = ctx.createLinearGradient(0, by - 330, 0, by);
  pg.addColorStop(0, '#2E4A48'); pg.addColorStop(0.6, '#1E3230'); pg.addColorStop(1, '#101C1C');
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.moveTo(cx - 220, by);
  ctx.lineTo(cx - 220, by - 200);
  ctx.lineTo(cx - 40, by - 300);
  ctx.lineTo(cx + 60, by - 300);
  ctx.lineTo(cx + 220, by - 200);
  ctx.lineTo(cx + 220, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#7AB0A8'; ctx.lineWidth = 2.4; ctx.stroke();
  // 门（洞口，幽深）
  ctx.fillStyle = '#050A0A';
  ctx.beginPath();
  ctx.moveTo(cx - 66, by); ctx.lineTo(cx - 66, by - 130);
  ctx.quadraticCurveTo(cx, by - 210, cx + 66, by - 130);
  ctx.lineTo(cx + 66, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4E8880'; ctx.lineWidth = 6; ctx.stroke();
  // 匾「黑水河府」
  oRR(ctx, cx - 96, by - 352, 192, 46, 6, '#0A1614', '#8AD0C6', 2.8);
  ctx.fillStyle = '#CFF6F0';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('黑水河府', cx, by - 328);

  // 两盏水府灯（青色）
  for (const sd of [-1, 1]) {
    const lx = cx + sd * 170, ly = by - 150;
    const lg = ctx.createRadialGradient(lx, ly, 4, lx, ly, 80);
    lg.addColorStop(0, `rgba(140,240,230,${0.6 + Math.sin(t * 3 + sd) * 0.14})`);
    lg.addColorStop(1, 'rgba(70,180,170,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(lx, ly, 80, 0, TAU); ctx.fill();
    ctx.fillStyle = '#7AD8CC';
    ctx.beginPath(); ctx.ellipse(lx, ly, 11, 15, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#2E6C64'; ctx.lineWidth = 2; ctx.stroke();
  }

  // 被囚的唐僧（石匣里探出头）
  ctx.save();
  ctx.translate(cx, by - 12);
  // 石匣
  ctx.fillStyle = '#5A6460';
  ctx.fillRect(-56, -74, 112, 76);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(-56, -74, 112, 76);
  ctx.fillStyle = '#3E4844';
  ctx.fillRect(-56, -78, 112, 12);
  ctx.strokeStyle = INK; ctx.strokeRect(-56, -78, 112, 12);
  // 匣缝透出的光（唐僧在里面）
  const cg = ctx.createLinearGradient(0, -78, 0, 2);
  cg.addColorStop(0, `rgba(255,240,190,${0.4 + Math.sin(t * 2.4) * 0.12})`);
  cg.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = cg;
  ctx.fillRect(-52, -76, 104, 78);
  ctx.restore();

  // 蟹将虾兵（两侧剪影）
  for (const sd of [-1, 1]) {
    const dx = cx + sd * 260;
    ctx.fillStyle = '#2A4A46';
    ctx.beginPath(); ctx.ellipse(dx, by - 40, 20, 26, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(dx, by - 70, 15, 0, TAU); ctx.fill();
    ctx.fillStyle = '#8AE0D6';
    ctx.beginPath(); ctx.arc(dx - 5, by - 72, 3, 0, TAU); ctx.arc(dx + 5, by - 72, 3, 0, TAU); ctx.fill();
    // 钳
    ctx.strokeStyle = '#2A4A46'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(dx + sd * 14, by - 50); ctx.lineTo(dx + sd * 34, by - 70); ctx.stroke();
  }

  // 上升气泡 + 光屑
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.4 + i * 0.05) % 1;
    const bx = cx - 240 + (i * 61) % 480;
    ctx.strokeStyle = `rgba(220,250,250,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(bx, by - ph * 420, 4 + (i % 4) * 2, 0, TAU); ctx.stroke();
  }
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.4 + i * 0.0625) % 1;
    sparkle(ctx, cx - 180 + (i * 53) % 360, by - 40 - ph * 380, 2.6 + (i % 3), i % 2 ? '#CFF6F0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'waterpalace') {
    HS.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  HS.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawWaterPalaceGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：水府囚僧 ---------------- */
/* 名牌 / 气泡 / 题板 */
function namePlate46(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(8,16,18,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble46(ctx, x, y, lines2, tailX, fs, col, stroke) {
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
  ctx.strokeStyle = stroke || 'rgba(80,100,96,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = col || 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#1E3230';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function caption46(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(8,14,16,0.86)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 石匣（关着唐僧：匣身 + 盖 + 缝 + 铜锁） */
function stoneCoffin46(ctx, x, y, t, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // 匣身
  const bg = ctx.createLinearGradient(-60, 0, 60, 0);
  bg.addColorStop(0, '#8E9A94'); bg.addColorStop(0.45, '#BFCCC4'); bg.addColorStop(1, '#6E7A76');
  ctx.fillStyle = bg;
  ctx.fillRect(-58, 0, 116, 78);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.strokeRect(-58, 0, 116, 78);
  // 石纹（斜纹）
  ctx.strokeStyle = 'rgba(70,84,80,0.5)'; ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(-54 + i * 24, 6); ctx.lineTo(-40 + i * 24, 76);
    ctx.stroke();
  }
  // 盖（石板）+ 缝
  ctx.fillStyle = '#D2DCD6';
  ctx.fillRect(-64, -12, 128, 16);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.strokeRect(-64, -12, 128, 16);
  // 缝里透出的僧光
  const lg = ctx.createLinearGradient(0, -8, 0, 6);
  lg.addColorStop(0, `rgba(255,240,190,${0.5 + Math.sin(t * 3) * 0.16})`);
  lg.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = lg;
  ctx.fillRect(-60, -8, 120, 14);
  // 铜锁（两道链）
  ctx.strokeStyle = '#C8A03A'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-66, 14); ctx.lineTo(66, 14); ctx.stroke();
  ctx.strokeStyle = '#8A6A22'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-66, 17); ctx.lineTo(66, 17); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.roundRect(-14, 8, 28, 22, 4); ctx.fill();
  ctx.strokeStyle = '#7A5E14'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}

/* 黑水河府门（匾 + 石门 + 水草） */
function waterGate46(ctx, x, y, t, s, closed) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // 门柱
  ctx.fillStyle = '#1E4644';
  ctx.fillRect(-96, -110, 26, 110);
  ctx.fillRect(70, -110, 26, 110);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
  ctx.strokeRect(-96, -110, 26, 110); ctx.strokeRect(70, -110, 26, 110);
  // 门楣
  ctx.fillStyle = '#2A5A54';
  ctx.fillRect(-104, -128, 208, 22);
  ctx.strokeStyle = INK; ctx.strokeRect(-104, -128, 208, 22);
  // 门扇
  ctx.fillStyle = closed ? '#12302E' : '#0A1E1E';
  ctx.fillRect(-70, -106, 140, 106);
  ctx.strokeStyle = '#4A8A80'; ctx.lineWidth = 2.4; ctx.strokeRect(-70, -106, 140, 106);
  // 门钉（3×3）
  ctx.fillStyle = '#C8A03A';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    ctx.beginPath(); ctx.arc(-46 + c * 46, -80 + r * 30, 5, 0, TAU); ctx.fill();
  }
  // 匾「黑水河府」
  oRR(ctx, -64, -150, 128, 26, 4, '#12201E', '#E8C45A', 2);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '黑水河府' : 'BLACK-WATER HALL', 0, -136);
  // 门边水草
  ctx.strokeStyle = '#2E6A52'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const [gx, gg] of [[-112, 0], [110, 1], [-124, 2], [122, 3]]) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.quadraticCurveTo(gx + Math.sin(t * 1.2 + gg) * 14, -46, gx + Math.sin(t * 1.2 + gg) * 6, -86);
    ctx.stroke();
  }
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* ---------------- 序幕：黑水河府 ---------------- */
function scenePalace(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#08181A');
  g.addColorStop(0.4, '#103034');
  g.addColorStop(0.75, '#1A4A48');
  g.addColorStop(1, '#050E10');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 水下光柱
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = `rgba(150,230,225,${0.05 + Math.sin(t * 1.1 + i) * 0.02})`;
    ctx.beginPath();
    ctx.moveTo(80 + i * 210, 150); ctx.lineTo(150 + i * 210, 150);
    ctx.lineTo(200 + i * 210, 440); ctx.lineTo(20 + i * 210, 440);
    ctx.closePath(); ctx.fill();
  }
  // 水底
  ctx.fillStyle = '#0A1A1C';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#1A3A38';
  ctx.fillRect(0, 424, W, 6);
  // 珊瑚 / 石
  ctx.fillStyle = 'rgba(30,70,64,0.9)';
  for (const [rx, rr] of [[60, 34], [180, 24], [930, 30], [860, 20]]) {
    ctx.beginPath(); ctx.ellipse(rx, 428, rr, rr * 0.5, 0, 0, TAU); ctx.fill();
  }

  /* ---- 黑水河府门（背景中） ---- */
  waterGate46(ctx, 512, 424, t, 1.02, true);

  /* ---- 石匣中的唐僧（中，匣缝透光） ---- */
  stoneCoffin46(ctx, 512, 330, t, 1.0);
  // 匣缝里的唐僧脸（微光）
  ctx.save();
  ctx.globalAlpha = 0.85;
  ctx.fillStyle = '#FBE6CF';
  ctx.beginPath(); ctx.ellipse(512, 326, 15, 9, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#3A2A20';
  ctx.beginPath(); ctx.arc(506, 325, 2, 0, TAU); ctx.arc(518, 325, 2, 0, TAU); ctx.fill();
  ctx.restore();
  namePlate46(ctx, 512, 300, '石匣中的唐僧', 'TANG MONK IN THE STONE COFFIN', 11);

  /* ---- 鼍龙（中右，得意备席） ---- */
  ctx.save();
  ctx.translate(704, 424);
  drawTuolong(ctx, 0, 0, t, 1.66);
  ctx.restore();
  namePlate46(ctx, 704, 254, '鼍龙 · 备席请舅爷', 'TUOLONG PREPARES THE FEAST', 12);
  bubble46(ctx, 800, 208, getLang() === 'zh'
    ? ['唐僧已困石匣，', '待我请舅爷同吃长生！']
    : ['The monk is sealed in stone —', 'I will call my uncle to share the feast!'], 704, 10, 'rgba(226,250,246,0.95)', 'rgba(46,108,96,0.85)');

  /* ---- 沙僧（左，下水寻师） ---- */
  ctx.save();
  ctx.translate(200, 424);
  ctx.scale(1.62, 1.62);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' };
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  namePlate46(ctx, 200, 252, '沙僧 · 下水寻师', 'SHA SENG DIVES DOWN', 12);
  bubble46(ctx, 224, 204, getLang() === 'zh'
    ? ['快放我师父出来！']
    : ['Release my master!'], 200, 12);

  caption46(ctx, 500, '河底黑水河府 · 唐僧困在石匣，鼍龙正备筵席', 'The Black-Water Hall — the monk sealed in stone awaiting a feast');

  // 气泡
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.5 + i * 0.05) % 1;
    const bx = 60 + (i * 97) % (W - 120);
    ctx.strokeStyle = `rgba(220,250,250,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(bx, H - 60 - ph * 300, 4 + (i % 4) * 2, 0, TAU); ctx.stroke();
  }
}

/* ---------------- 结局幕：沙僧赌斗 ---------------- */
function sceneDuel(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0A1A1E');
  g.addColorStop(0.36, '#143438');
  g.addColorStop(0.72, '#1E4E4A');
  g.addColorStop(1, '#06100E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 水下沙地
  ctx.fillStyle = '#101E18';
  ctx.fillRect(0, 400, W, H - 400);
  ctx.fillStyle = '#23443A';
  ctx.fillRect(0, 400, W, 6);
  // 石块 / 水草
  for (let i = 0; i < 10; i++) {
    const px = 60 + i * 110;
    ctx.fillStyle = 'rgba(30,70,60,0.9)';
    ctx.beginPath();
    ctx.ellipse(px, 420, 34, 14, 0, 0, TAU);
    ctx.fill();
  }
  ctx.strokeStyle = '#2E6A52'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const gx = 40 + i * 120;
    ctx.beginPath();
    ctx.moveTo(gx, 420);
    ctx.quadraticCurveTo(gx + Math.sin(t * 1.3 + i) * 14, 380, gx + Math.sin(t * 1.3 + i) * 6, 344);
    ctx.stroke();
  }

  /* ---- 沙僧（左，月牙铲猛打） ---- */
  ctx.save();
  ctx.translate(268, 400);
  ctx.scale(1.66, 1.66);
  const ps = pose({ animT: t, onGround: true, attackT: 0.6, forceAng: -1 });
  ps.hero = { body: 'sha' };
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  namePlate46(ctx, 268, 268, '沙僧 · 月牙铲赌斗', 'SHA SENG SWINGS HIS CRESCENT BLADE', 12);
  bubble46(ctx, 250, 210, getLang() === 'zh'
    ? ['认不认输！', '放我师父出来！']
    : ['Yield, and give me back my master!'], 268, 11);

  /* ---- 鼍龙（右，招架 → 虚晃一刀，退入府门） ---- */
  ctx.save();
  ctx.translate(660, 400);
  drawTuolong(ctx, 0, 0, t, 1.7);
  ctx.restore();
  namePlate46(ctx, 660, 268, '鼍龙 · 招架不住', 'TUOLONG IS HARD PRESSED', 12);
  bubble46(ctx, 672, 210, getLang() === 'zh'
    ? ['且住！明日再战！']
    : ['Enough! We fight again tomorrow!'], 660, 11, 'rgba(226,250,246,0.95)', 'rgba(46,108,96,0.85)');

  /* ---- 兵器交击火花（两人之间） ---- */
  const sx = 492, sy = 330;
  const fl = ctx.createRadialGradient(sx, sy, 4, sx, sy, 96);
  fl.addColorStop(0, 'rgba(255,252,230,1)');
  fl.addColorStop(0.4, 'rgba(200,240,230,0.6)');
  fl.addColorStop(1, 'rgba(120,220,200,0)');
  ctx.fillStyle = fl;
  ctx.beginPath(); ctx.arc(sx, sy, 96, 0, TAU); ctx.fill();
  ctx.save();
  ctx.globalAlpha = 0.85 + Math.sin(t * 11) * 0.15;
  ctx.strokeStyle = '#FFFDF0'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  const cr = 38 + Math.sin(t * 11) * 9;
  ctx.beginPath();
  ctx.moveTo(sx - cr, sy); ctx.lineTo(sx + cr, sy);
  ctx.moveTo(sx, sy - cr * 0.8); ctx.lineTo(sx, sy + cr * 0.8);
  ctx.stroke();
  ctx.restore();

  /* ---- 黑水河府门（右后，闭门不出） ---- */
  waterGate46(ctx, 900, 400, t, 0.72, true);
  namePlate46(ctx, 900, 262, '水府门 · 闭门不出', 'THE DOORS SHUT FAST', 11);

  caption46(ctx, 380, '水底斗三十回合 · 鼍龙虚晃一刀，钻回水府闭门不出', 'Thirty rounds under water — the dragon feints and bolts behind shut doors');

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.5 + i * 0.05) % 1;
    const bx = 60 + (i * 89) % (W - 120);
    ctx.strokeStyle = `rgba(210,246,246,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(bx, H - 40 - ph * 320, 4 + (i % 4) * 2, 0, TAU); ctx.stroke();
  }
}

export const art = {
  ...HS,
  name: 'heifu',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...HS.scenes,
    palace: scenePalace,
    duel: sceneDuel,
  },
};
