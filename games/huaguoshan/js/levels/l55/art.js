// ============================================================
//  levels/l55/art.js —— 48-2 · 水宅沉僧（theme: shuizhai，基于 l46 heifu 派生）
//  第48回：灵感大王把唐僧藏在水中宅院，鳜婆献计
//  终点「灵感大王水府」（goalKind: shuizhai）
//  两幕：鳜婆献计 / 水底大战
// ============================================================
import { art as HF, drawTuolong } from '../l46/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';
import { drawJadeKing54, drawGuipo54 } from '../l54/art.js';

/* ---------------- 鳜婆（鱼首人身谋士） ---------------- */
export function drawGuipo(ctx, x, y, t, s = 2.2) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.5) * 1.4);
  // 袍（青绿）
  const rg = ctx.createLinearGradient(0, -46, 0, 0);
  rg.addColorStop(0, '#5AB0A0'); rg.addColorStop(1, '#1E5A58');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-18, -32, -8, -44);
  ctx.lineTo(8, -44); ctx.quadraticCurveTo(18, -32, 15, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 鱼首
  sph(ctx, 0, -54, 9.6, 10, '#8AD0C0', '#62B0A0', '#3E8880', INK, 1.5);
  // 鱼嘴
  ctx.fillStyle = '#1E4A48';
  ctx.beginPath(); ctx.ellipse(-6, -50, 4.6, 3.2, 0.2, 0, TAU); ctx.fill();
  // 眼
  ctx.fillStyle = '#FFF2C0';
  ctx.beginPath(); ctx.arc(3, -58, 3, 0, TAU); ctx.fill();
  ctx.fillStyle = '#14322E';
  ctx.beginPath(); ctx.arc(3.4, -58, 1.4, 0, TAU); ctx.fill();
  // 鱼鳍（冠）
  ctx.fillStyle = '#C8E8D8';
  ctx.beginPath();
  ctx.moveTo(-8, -64); ctx.quadraticCurveTo(0, -80, 8, -64);
  ctx.quadraticCurveTo(0, -70, -8, -64); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  // 手（指画）
  ctx.strokeStyle = '#3E8880'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(14, -26);
  ctx.quadraticCurveTo(24 + Math.sin(t * 2) * 3, -34, 22, -46);
  ctx.stroke();
  ctx.restore();
}

/* ---------------- 灵感大王（鱼首妖王） ---------------- */
export function drawInspiration(ctx, x, y, t, s = 2.6) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 1.4);
  // 金甲王袍
  const rg = ctx.createLinearGradient(0, -52, 0, 0);
  rg.addColorStop(0, '#4E9EC8'); rg.addColorStop(0.6, '#28638C'); rg.addColorStop(1, '#123448');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-18, 0); ctx.quadraticCurveTo(-21, -38, -10, -50);
  ctx.lineTo(10, -50); ctx.quadraticCurveTo(21, -38, 18, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 甲鳞
  ctx.strokeStyle = 'rgba(210,240,255,0.4)'; ctx.lineWidth = 1.4;
  for (let i = 0; i < 3; i++) {
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.arc(-9 + k * 9 + (i % 2) * 4, -14 - i * 11, 4.6, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }
  }
  // 鱼首（大）
  sph(ctx, 0, -60, 11.4, 12, '#6AB0D0', '#4A90B4', '#2E6E92', INK, 1.6);
  // 大嘴（金牙）
  ctx.fillStyle = '#14324A';
  ctx.beginPath(); ctx.ellipse(-7, -55, 6.4, 4.2 + Math.sin(t * 3) * 1.2, 0.2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFF2C0';
  for (let i = 0; i < 3; i++) ctx.fillRect(-13 + i * 5, -60, 2.4, 3);
  // 眼（黄）
  ctx.fillStyle = '#FFDD55';
  ctx.beginPath(); ctx.arc(5, -64, 3.6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#12283A';
  ctx.beginPath(); ctx.arc(5.8, -64, 1.6, 0, TAU); ctx.fill();
  // 须
  ctx.strokeStyle = '#A8DEF0'; ctx.lineWidth = 2;
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 8, -54);
    ctx.quadraticCurveTo(sd * (22 + Math.sin(t * 2 + sd) * 5), -58, sd * 30, -46);
    ctx.stroke();
  }
  // 金冠（王）
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-12, -72); ctx.lineTo(-12, -82); ctx.lineTo(-5, -76);
  ctx.lineTo(0, -86); ctx.lineTo(5, -76); ctx.lineTo(12, -82);
  ctx.lineTo(12, -72); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
}

/* ---------------- 终点：灵感大王水府（goalKind: shuizhai） ---------------- */
function drawShuizhaiGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 水底青光
  const gl = ctx.createRadialGradient(cx, by - 180, 30, cx, by - 180, 400);
  gl.addColorStop(0, `rgba(120,210,225,${0.26 + Math.sin(t * 1.7) * 0.07})`);
  gl.addColorStop(1, 'rgba(90,180,200,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 420, by - 580, 840, 620);

  // 水府殿宇（青石 + 珊瑚顶）
  ctx.fillStyle = '#1E4A58';
  ctx.fillRect(cx - 220, by - 320, 440, 320);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.8;
  ctx.strokeRect(cx - 220, by - 320, 440, 320);
  // 珊瑚飞檐
  ctx.fillStyle = '#B84A50';
  ctx.beginPath();
  ctx.moveTo(cx - 250, by - 320);
  ctx.quadraticCurveTo(cx, by - 390, cx + 250, by - 320);
  ctx.lineTo(cx + 210, by - 300); ctx.lineTo(cx - 210, by - 300);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 匾「水府」
  oRR(ctx, cx - 76, by - 376, 152, 40, 5, '#0E2230', '#8AD8E0', 2.4);
  ctx.fillStyle = '#C8F2F8';
  ctx.font = `800 21px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('水 府', cx, by - 355);

  // 殿门 + 殿内青灯
  ctx.fillStyle = '#0C1E28';
  ctx.beginPath();
  ctx.moveTo(cx - 60, by); ctx.lineTo(cx - 60, by - 150);
  ctx.quadraticCurveTo(cx, by - 210, cx + 60, by - 150);
  ctx.lineTo(cx + 60, by); ctx.closePath(); ctx.fill();
  for (const dx of [-150, 150]) {
    const lg = ctx.createRadialGradient(cx + dx, by - 210, 4, cx + dx, by - 210, 80);
    lg.addColorStop(0, `rgba(150,230,240,${0.6 + Math.sin(t * 2.4) * 0.14})`);
    lg.addColorStop(1, 'rgba(110,200,220,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(cx + dx, by - 210, 80, 0, TAU); ctx.fill();
    ctx.fillStyle = '#8AD8E0';
    ctx.beginPath(); ctx.ellipse(cx + dx, by - 210, 12, 18, 0, 0, TAU); ctx.fill();
  }
  // 石匣（囚唐僧，透一线僧光）
  ctx.fillStyle = '#5A6460';
  ctx.fillRect(cx - 40, by - 80, 80, 80);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.strokeRect(cx - 40, by - 80, 80, 80);
  ctx.fillStyle = `rgba(255,246,200,${0.4 + Math.sin(t * 2) * 0.12})`;
  ctx.fillRect(cx - 12, by - 80, 24, 6);
  ctx.fillStyle = 'rgba(255,246,200,0.5)';
  ctx.font = `700 22px ${FONT}`;
  ctx.fillText('僧', cx, by - 40);

  // 灵感大王（坐在殿门前）
  drawInspiration(ctx, cx + 140, by - 10, t, 2.2);
  // 鳜婆（持计策）
  drawGuipo(ctx, cx - 150, by - 6, t + 0.4, 2.0);

  // 水泡
  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.4 + i * 0.045) % 1;
    ctx.strokeStyle = `rgba(200,240,250,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx - 240 + (i * 67) % 480, by - 30 - ph * 420, 5 + (i % 3) * 2, 0, TAU);
    ctx.stroke();
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'shuizhai') {
    HF.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  HF.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawShuizhaiGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：鳜婆献计 ---------------- */
/* 名牌 / 气泡 / 题板 */
function namePlate55(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(6,14,18,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble55(ctx, x, y, lines2, tailX, fs, col, stroke) {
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
  ctx.fillStyle = col || 'rgba(240,254,252,0.95)'; ctx.fill();
  ctx.strokeStyle = stroke || 'rgba(46,96,92,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = col || 'rgba(240,254,252,0.95)'; ctx.fill();
  ctx.fillStyle = '#0E2A2E';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function caption55(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(6,12,14,0.86)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 水底背景：光柱 + 珊瑚 + 水底沙地 */
function seabed55(ctx, t, floorY) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#081A22');
  g.addColorStop(0.4, '#123A48');
  g.addColorStop(0.76, '#1E5A66');
  g.addColorStop(1, '#061218');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 光柱
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = `rgba(150,220,240,${0.07 + (i % 2) * 0.04})`;
    ctx.beginPath();
    ctx.moveTo(120 + i * 260, 130); ctx.lineTo(190 + i * 260, 130);
    ctx.lineTo(280 + i * 260, floorY); ctx.lineTo(60 + i * 260, floorY);
    ctx.closePath(); ctx.fill();
  }
  // 珊瑚丛 3
  for (const [cx0, col] of [[70, '#B84A58'], [950, '#B87A38'], [430, '#8A4AA0']]) {
    ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.lineCap = 'round';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(cx0, floorY);
      ctx.quadraticCurveTo(cx0 + i * 18, floorY - 56, cx0 + i * 28, floorY - 108 + Math.abs(i) * 22);
      ctx.stroke();
    }
  }
  // 沙地
  ctx.fillStyle = '#1A3A40';
  ctx.fillRect(0, floorY, W, H - floorY);
  ctx.fillStyle = '#2A5A60';
  ctx.fillRect(0, floorY, W, 5);
  // 沙纹
  ctx.strokeStyle = 'rgba(120,180,180,0.25)'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 30) {
      const yy = floorY + 18 + i * 16 + Math.sin(x * 0.03 + i) * 4;
      if (x === -20) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
}

/* 水底气泡 */
function bubbles55(ctx, t, n) {
  for (let i = 0; i < n; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    ctx.strokeStyle = `rgba(210,244,252,${0.42 * (1 - ph)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(40 + (i * 97) % (W - 80), H - ph * 460, 4 + (i % 3) * 2, 0, TAU);
    ctx.stroke();
  }
}

/* 水府大门（匾「水府」+ 门扇 + 门钉 + 守门小妖） */
function waterGate55(ctx, cx, baseY, t, s, closed) {
  ctx.save();
  ctx.translate(cx, baseY);
  ctx.scale(s, s);
  // 门柱
  ctx.fillStyle = '#1E4644';
  ctx.fillRect(-92, -104, 24, 104);
  ctx.fillRect(68, -104, 24, 104);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
  ctx.strokeRect(-92, -104, 24, 104); ctx.strokeRect(68, -104, 24, 104);
  // 门楣
  ctx.fillStyle = '#2A5A54';
  ctx.fillRect(-100, -122, 200, 20);
  ctx.strokeStyle = INK; ctx.strokeRect(-100, -122, 200, 20);
  // 门扇
  ctx.fillStyle = closed ? '#12302E' : '#0A1E1E';
  ctx.fillRect(-68, -100, 136, 100);
  ctx.strokeStyle = '#4A8A80'; ctx.lineWidth = 2.4; ctx.strokeRect(-68, -100, 136, 100);
  // 门钉 3×3
  ctx.fillStyle = '#C8A03A';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    ctx.beginPath(); ctx.arc(-44 + c * 44, -74 + r * 28, 4.6, 0, TAU); ctx.fill();
  }
  // 匾
  oRR(ctx, -60, -146, 120, 24, 4, '#10201E', '#E8C45A', 2);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `700 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '水 府' : 'WATER HALL', 0, -134);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 虾兵（小妖守卫：虾身 + 长须 + 举叉） */
function shrimpGuard55(ctx, x, y, t, s = 1) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.8) * 2);
  ctx.scale(s, s);
  // 身（弯虾节 3 段）
  ctx.fillStyle = '#E8825A';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(0, -8 - i * 11, 13 - i * 2, 9, 0.2, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#8A3E22'; ctx.lineWidth = 1.4; ctx.stroke();
  }
  // 头 + 眼
  ctx.fillStyle = '#F29A6A';
  ctx.beginPath(); ctx.arc(0, -44, 11, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#1A1A1A';
  ctx.beginPath(); ctx.arc(-4, -48, 2.4, 0, TAU); ctx.arc(4, -48, 2.4, 0, TAU); ctx.fill();
  // 长须 2 条（摆）
  ctx.strokeStyle = '#F2C8A8'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 5, -52);
    ctx.quadraticCurveTo(sd * (20 + Math.sin(t * 2 + sd) * 6), -62, sd * 28, -48);
    ctx.stroke();
  }
  // 尾扇
  ctx.fillStyle = '#E8825A';
  ctx.beginPath();
  ctx.moveTo(-8, 8); ctx.lineTo(-20, 20); ctx.lineTo(-6, 18); ctx.lineTo(-14, 28);
  ctx.closePath(); ctx.fill();
  // 举叉
  ctx.strokeStyle = '#9AA2AC'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(16, -6); ctx.lineTo(22, -62); ctx.stroke();
  ctx.strokeStyle = '#D8E4EE'; ctx.lineWidth = 2.6;
  for (const dx of [-6, 0, 6]) {
    ctx.beginPath(); ctx.moveTo(22 + dx, -62); ctx.lineTo(22 + dx, -78); ctx.stroke();
  }
  ctx.restore();
}

/* 石匣（囚着唐僧） */
function coffin55(ctx, x, y, t, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const bg = ctx.createLinearGradient(-56, 0, 56, 0);
  bg.addColorStop(0, '#8E9A94'); bg.addColorStop(0.45, '#C2CFC7'); bg.addColorStop(1, '#6E7A76');
  ctx.fillStyle = bg;
  ctx.fillRect(-54, -78, 108, 78);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.strokeRect(-54, -78, 108, 78);
  // 石纹
  ctx.strokeStyle = 'rgba(70,84,80,0.5)'; ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(-46 + i * 26, -72); ctx.lineTo(-36 + i * 26, -4); ctx.stroke();
  }
  // 盖
  ctx.fillStyle = '#D2DCD6';
  ctx.fillRect(-60, -92, 120, 16);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.strokeRect(-60, -92, 120, 16);
  // 缝里透出的僧光
  const lg = ctx.createLinearGradient(0, -88, 0, -70);
  lg.addColorStop(0, `rgba(255,240,190,${0.55 + Math.sin(t * 3) * 0.16})`);
  lg.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = lg;
  ctx.fillRect(-56, -88, 112, 18);
  // 铜锁 + 链
  ctx.strokeStyle = '#C8A03A'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-62, -66); ctx.lineTo(62, -66); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.roundRect(-13, -76, 26, 20, 4); ctx.fill();
  ctx.strokeStyle = '#7A5E14'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}

/* 小鱼（惊散） */
function tinyFish55(ctx, x, y, dir, t, col) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir, 1);
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(-10, 0); ctx.quadraticCurveTo(0, -8, 10, 0);
  ctx.quadraticCurveTo(0, 8, -10, 0); ctx.closePath(); ctx.fill();
  // 尾
  ctx.beginPath();
  ctx.moveTo(-9, 0); ctx.lineTo(-17, -5); ctx.lineTo(-17, 5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#101A1E';
  ctx.beginPath(); ctx.arc(5, -1, 1.4, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 序幕：鳜婆献计 ---------------- */
function sceneCouncil(ctx, t, prog) {
  const FLOOR = 430;
  seabed55(ctx, t, FLOOR);

  /* ---- 水府大门（背景中） ---- */
  waterGate55(ctx, 512, FLOOR, t, 0.86, true);

  /* ---- 鳜婆（左，进言） ---- */
  const gg = ctx.createRadialGradient(196, 360, 8, 196, 360, 130);
  gg.addColorStop(0, 'rgba(160,230,240,0.4)');
  gg.addColorStop(1, 'rgba(120,210,230,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(196, 360, 130, 0, TAU); ctx.fill();
  drawGuipo54(ctx, 196, FLOOR - 4, t, 1.34);
  namePlate55(ctx, 196, 268, '鳜婆 · 献计', 'AUNT MANDARIN FISH PROPOSES A PLAN', 11);
  bubble55(ctx, 218, 208, getLang() === 'zh'
    ? ['大王且莫吃他，先藏在水宅里，', '等那猴头寻不着，自然去了。']
    : ['Do not eat him yet — hide him in the hall.', 'When the ape cannot find him, he will go.'], 196, 10);

  /* ---- 石匣（中，唐僧被囚） ---- */
  coffin55(ctx, 512, FLOOR - 6, t, 0.96);
  // 缝里的唐僧小脸
  ctx.save();
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = '#FBE6CF';
  ctx.beginPath(); ctx.ellipse(512, FLOOR - 74, 14, 8, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#3A2A20';
  ctx.beginPath(); ctx.arc(506, FLOOR - 75, 2, 0, TAU); ctx.arc(518, FLOOR - 75, 2, 0, TAU); ctx.fill();
  ctx.restore();
  namePlate55(ctx, 512, 274, '石匣中的唐僧 · 藏在水府', 'TANG MONK SEALED IN STONE', 11);
  // 两虾兵把守
  shrimpGuard55(ctx, 392, FLOOR - 4, t, 0.86);
  shrimpGuard55(ctx, 632, FLOOR - 4, t + 0.4, 0.86);
  namePlate55(ctx, 512, FLOOR + 26, '虾兵把守 · 内外严密', 'GUARDS ON EVERY SIDE', 10);

  /* ---- 灵感大王（右，大喜） ---- */
  const kg = ctx.createRadialGradient(824, 360, 8, 824, 360, 130);
  kg.addColorStop(0, 'rgba(160,230,240,0.4)');
  kg.addColorStop(1, 'rgba(120,210,230,0)');
  ctx.fillStyle = kg;
  ctx.beginPath(); ctx.arc(824, 360, 130, 0, TAU); ctx.fill();
  drawJadeKing54(ctx, 824, FLOOR - 4, t, 1.38);
  namePlate55(ctx, 824, 268, '灵感大王 · 大喜', 'THE KING SPIRIT IS DELIGHTED', 11);
  bubble55(ctx, 792, 208, getLang() === 'zh'
    ? ['好计！就照你说的办！']
    : ['A fine plan — do as you say!'], 824, 11, 'rgba(224,246,255,0.95)', 'rgba(46,94,132,0.85)');

  caption55(ctx, 500, '水府之内 · 鳜婆献计把唐僧藏在石匣，等悟空寻不着自行离去', 'In the water hall — Guipo advises hiding the monk in stone until the ape gives up');

  bubbles55(ctx, t, 18);
}

/* ---------------- 结局幕：水底大战 ---------------- */
function sceneFight(ctx, t, prog) {
  const FLOOR = 360;
  seabed55(ctx, t, FLOOR);

  /* ---- 沙泥翻起（底部尘云） ---- */
  for (let i = 0; i < 8; i++) {
    const ph = (t * 0.7 + i * 0.125) % 1;
    ctx.fillStyle = `rgba(190,180,140,${0.28 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(200 + i * 90, FLOOR - ph * 40, 46 + ph * 20, 16 + ph * 8, 0, 0, TAU);
    ctx.fill();
  }

  /* ---- 八戒（左，舞钉耙） ---- */
  const bg = ctx.createRadialGradient(214, 306, 6, 214, 306, 120);
  bg.addColorStop(0, 'rgba(255,236,200,0.5)');
  bg.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.arc(214, 306, 120, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(214, FLOOR + 2);
  ctx.scale(0.94, 0.94);
  const pb = pose({ animT: t, onGround: true, attackT: (t * 2) % 1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate55(ctx, 214, 252, '猪八戒 · 舞钉耙', 'BAJIE SWINGS HIS RAKE', 11);
  bubble55(ctx, 214, 208, getLang() === 'zh'
    ? ['还我师父来！吃老猪一耙！']
    : ['Give us back our master!'], 214, 10, 'rgba(255,252,238,0.95)', 'rgba(120,90,60,0.85)');

  /* ---- 灵感大王（中，举兵器招架） ---- */
  ctx.save();
  ctx.translate(492, FLOOR + 2);
  drawJadeKing54(ctx, 0, 0, t, 0.92);
  ctx.restore();
  namePlate55(ctx, 492, 250, '灵感大王 · 招架不住', 'THE KING SPIRIT IS PRESSED', 11);
  bubble55(ctx, 566, 208, getLang() === 'zh'
    ? ['战不过 — 回府！']
    : ['Too strong — back inside!'], 492, 10, 'rgba(224,246,255,0.95)', 'rgba(46,94,132,0.85)');

  /* ---- 沙僧（右，舞月牙铲） ---- */
  const sg = ctx.createRadialGradient(704, 306, 6, 704, 306, 120);
  sg.addColorStop(0, 'rgba(255,236,200,0.5)');
  sg.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.arc(704, 306, 120, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(704, FLOOR + 2);
  ctx.scale(0.9, 0.9);
  const ps = pose({ animT: t, onGround: true, attackT: (t * 2 + 0.5) % 1, forceAng: -1 });
  ps.hero = { body: 'sha' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  namePlate55(ctx, 704, 252, '沙僧 · 舞月牙铲', 'SHA SENG SWINGS HIS BLADE', 11);

  /* ---- 交击星爆（八戒 ↔ 妖精之间） ---- */
  ctx.save();
  ctx.translate(346, 320);
  const k = 0.6 + Math.abs(Math.sin(t * 6)) * 0.6;
  ctx.strokeStyle = `rgba(255,246,190,${0.8 * k})`;
  ctx.lineWidth = 5;
  for (let i = 0; i < 6; i++) {
    const a = i * (Math.PI / 3) + t;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 12, Math.sin(a) * 12);
    ctx.lineTo(Math.cos(a) * 44 * k, Math.sin(a) * 44 * k);
    ctx.stroke();
  }
  const sp = ctx.createRadialGradient(0, 0, 3, 0, 0, 62);
  sp.addColorStop(0, `rgba(255,246,200,${0.65 * k})`);
  sp.addColorStop(1, 'rgba(255,230,150,0)');
  ctx.fillStyle = sp;
  ctx.beginPath(); ctx.arc(0, 0, 62, 0, TAU); ctx.fill();
  ctx.restore();

  /* ---- 水府门（右后，闭门不出） ---- */
  waterGate55(ctx, 906, FLOOR, t, 0.62, true);
  namePlate55(ctx, 906, 236, '水府门 · 闭门不出', 'THE DOORS SHUT FAST', 10);

  /* ---- 鱼虾惊散（6 条逃向两侧） ---- */
  for (let i = 0; i < 6; i++) {
    const ph = (t * 0.55 + i * 0.17) % 1;
    const dir = i % 2 ? 1 : -1;
    const fx = (i % 2 ? 620 : 300) + dir * ph * 300;
    const fy = 250 + (i % 3) * 30 - ph * 30;
    tinyFish55(ctx, fx, fy, dir, t, i % 2 ? '#8AC8E8' : '#F2B05A');
  }

  caption55(ctx, 376, '水底战过数十回合 · 钉耙钢叉搅起泥沙，妖精转身钻回水府', 'Dozens of rounds on the river bed — the demon bolts back behind shut doors');

  bubbles55(ctx, t, 20);
}

export const art = {
  ...HF,
  name: 'shuizhai',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...HF.scenes,
    council: sceneCouncil,
    fight: sceneFight,
  },
};
