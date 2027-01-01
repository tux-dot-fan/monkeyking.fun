// ============================================================
//  levels/s5/art.js —— 支线 5 · 双叉岭遇虎（theme: shuangcha，基于 huaguo 派生）
//  荒山野岭：枯草/砾石/兽骨；终点「双叉岭口」（goalKind: ridge）
//  两幕：寅将军拿人 / 太白金星解厄
// ============================================================
import { art as HG } from '../l8/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 背景：荒山 + 枯草 + 乱石 ---------------- */
function drawWildBg(ctx, t, camX) {
  HG.drawBackground(ctx, t, camX);
  // 荒岭灰黄调（压绿、提土色）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(180,160,110,0.34)');
  g.addColorStop(0.5, 'rgba(150,126,84,0.24)');
  g.addColorStop(1, 'rgba(60,48,30,0.4)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 近景枯草（视差 0.85）
  for (let i = 0; i < 40; i++) {
    const rx = ((i * 74 - camX * 0.85) % (W + 120) + W + 120) % (W + 120) - 60;
    const sway = Math.sin(t * 1.4 + i * 0.6) * 6;
    const hh = 26 + (i % 4) * 12;
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(150,132,80,0.85)' : 'rgba(120,104,64,0.8)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(rx, H - 96);
    ctx.quadraticCurveTo(rx + sway * 0.4, H - 96 - hh * 0.6, rx + sway, H - 96 - hh);
    ctx.stroke();
  }
  // 兽骨 / 乱石剪影（视差 0.6）
  for (let i = 0; i < 6; i++) {
    const rx = ((i * 271 - camX * 0.6) % (W + 200) + W + 200) % (W + 200) - 100;
    ctx.fillStyle = 'rgba(120,110,96,0.55)';
    ctx.beginPath();
    ctx.ellipse(rx, H - 108, 26 + (i % 3) * 8, 10 + (i % 2) * 4, 0.1, 0, TAU);
    ctx.fill();
    if (i % 2 === 0) {
      // 兽骨（肋骨样）
      ctx.strokeStyle = 'rgba(230,226,210,0.6)';
      ctx.lineWidth = 3;
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        ctx.arc(rx + 30 + k * 9, H - 112, 9, Math.PI * 0.15, Math.PI * 0.95);
        ctx.stroke();
      }
    }
  }
}

/* ---------------- 终点：双叉岭口（goalKind: ridge） ---------------- */
function drawRidgeGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 340 || x + w < -340) return;
  const cx = x + w / 2, by = y + h;

  // 两山夹一道（双叉）
  for (const sd of [-1, 1]) {
    const px = cx + sd * 168;
    const bg = ctx.createLinearGradient(0, by - 320, 0, by);
    bg.addColorStop(0, '#6E6252'); bg.addColorStop(0.6, '#484034'); bg.addColorStop(1, '#2C2620');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(px - sd * 150, by);
    ctx.quadraticCurveTo(px - sd * 96, by - 190, px, by - 300);
    ctx.quadraticCurveTo(px + sd * 70, by - 150, px + sd * 120, by);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    // 山纹
    ctx.strokeStyle = 'rgba(220,214,196,0.22)'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px - sd * 60, by - 96);
    ctx.quadraticCurveTo(px - sd * 20, by - 160, px + sd * 30, by - 90);
    ctx.stroke();
  }
  // 中间岔道（两条土路，透视）
  ctx.fillStyle = 'rgba(150,124,84,0.75)';
  ctx.beginPath();
  ctx.moveTo(cx - 60, by); ctx.lineTo(cx - 10, by - 190);
  ctx.lineTo(cx + 12, by - 190); ctx.lineTo(cx + 68, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,70,44,0.6)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(cx - 4, by - 186); ctx.lineTo(cx - 40, by - 60); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + 4, by - 186); ctx.lineTo(cx + 44, by - 60); ctx.stroke();

  // 界碑「双叉岭」
  ctx.save();
  ctx.translate(cx - 96, by);
  ctx.fillStyle = '#8A8478';
  ctx.beginPath();
  ctx.moveTo(-22, 0); ctx.lineTo(-20, -84); ctx.quadraticCurveTo(0, -104, 20, -84); ctx.lineTo(22, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#2A2620';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('双', 0, -72); ctx.fillText('叉', 0, -50); ctx.fillText('岭', 0, -28);
  ctx.restore();

  // 远处一双虎眼（幽绿，闪烁）——岭上猛虎 lurking
  ctx.save();
  ctx.globalAlpha = 0.5 + Math.sin(t * 2) * 0.25;
  ctx.fillStyle = '#9BE76A';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(cx + 40 + sd * 11, by - 214, 4.4, 2.6, 0, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  // 雾
  const mg = ctx.createLinearGradient(0, by - 150, 0, by);
  mg.addColorStop(0, 'rgba(226,222,204,0)');
  mg.addColorStop(0.6, `rgba(226,222,204,${0.2 + Math.sin(t * 1.4) * 0.06})`);
  mg.addColorStop(1, 'rgba(200,196,180,0.34)');
  ctx.fillStyle = mg;
  ctx.fillRect(cx - 200, by - 150, 400, 150);

  // 光
  const gl = ctx.createRadialGradient(cx, by - 200, 10, cx, by - 200, 230);
  gl.addColorStop(0, `rgba(255,244,200,${0.2 + Math.sin(t * 2) * 0.05})`);
  gl.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 250, by - 420, 500, 440);
}

function drawEntities(ctx, world, t) {
  const ridge = world.level && world.level.goalKind === 'ridge';
  if (!ridge) { HG.drawEntities(ctx, world, t); return; }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  HG.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 340 || e.x > cam + W + 340) continue;
    drawRidgeGoal(ctx, e, t, cam);
  }
}

/* ---------------- 配角：猛虎 / 随从 ---------------- */
function drawTiger(ctx, x, y, t, s = 1, pose = 'prowl') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.6) * 1.2);
  // 尾
  const tw = Math.sin(t * 3.4) * 8;
  ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-52, -40); ctx.quadraticCurveTo(-86, -54 + tw, -98, -30 + tw); ctx.stroke();
  ctx.strokeStyle = '#E8A028'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-52, -40); ctx.quadraticCurveTo(-86, -54 + tw, -98, -30 + tw); ctx.stroke();
  // 身
  const bg = ctx.createLinearGradient(-56, -66, 46, -14);
  bg.addColorStop(0, '#F2A83A'); bg.addColorStop(0.6, '#E08A22'); bg.addColorStop(1, '#B86A18');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.ellipse(-6, -40, 54, 29, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 虎纹
  ctx.strokeStyle = '#2A2118'; ctx.lineWidth = 6;
  for (let i = 0; i < 5; i++) {
    const px = -46 + i * 20;
    ctx.beginPath();
    ctx.moveTo(px, -64 + (i % 2) * 4);
    ctx.quadraticCurveTo(px + 6, -42, px - 2, -18 + (i % 2) * 4);
    ctx.stroke();
  }
  // 四腿
  for (const [lx, ly] of [[-40, -16], [-14, -14], [20, -14], [40, -16]]) {
    ctx.strokeStyle = INK; ctx.lineWidth = 15; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + (lx < 0 ? -4 : 4), ly + 18); ctx.stroke();
    ctx.strokeStyle = '#F2A83A'; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + (lx < 0 ? -4 : 4), ly + 17); ctx.stroke();
  }
  // 头（张口）
  ctx.save();
  ctx.translate(52, -52);
  ctx.rotate(0.1);
  ctx.fillStyle = '#F2A83A';
  ctx.beginPath();
  ctx.ellipse(0, 0, 30, 25, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 耳
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(sd * 18, -20, 9, 0, TAU);
    ctx.fillStyle = '#E08A22'; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  }
  // 口（张开咬）
  const bite = 0.5 + Math.sin(t * 5) * 0.5;
  ctx.fillStyle = '#5A1A16';
  ctx.beginPath();
  ctx.moveTo(4, 6); ctx.lineTo(34, 2 + bite * 6); ctx.lineTo(30, 16 + bite * 12); ctx.lineTo(2, 14);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 牙
  ctx.fillStyle = '#FFFDF2';
  for (const [tx, ty, len] of [[14, 5, 8], [24, 4, 9], [12, 15, 7], [22, 17, 7]]) {
    ctx.beginPath();
    ctx.moveTo(tx, ty); ctx.lineTo(tx + 3, ty + len); ctx.lineTo(tx + 6, ty);
    ctx.closePath(); ctx.fill();
  }
  // 眼 + 额纹「王」
  ctx.fillStyle = '#F6F2D8';
  ctx.beginPath(); ctx.ellipse(8, -8, 6, 4.4, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1A1410';
  ctx.beginPath(); ctx.ellipse(9, -8, 2.4, 3, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#2A2118'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-6, -16); ctx.lineTo(4, -16);
  ctx.moveTo(-4, -20); ctx.lineTo(2, -20);
  ctx.moveTo(-1, -24); ctx.lineTo(0, -14);
  ctx.stroke();
  // 须
  ctx.strokeStyle = 'rgba(255,250,230,0.8)'; ctx.lineWidth = 1.6;
  for (const dy of [-2, 4]) {
    ctx.beginPath(); ctx.moveTo(20, dy + 4); ctx.lineTo(44, dy - 4); ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

function drawFollower(ctx, x, y, t, s = 2.0, bound = false) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#8A7A5A';
  ctx.beginPath();
  ctx.moveTo(-10, 0); ctx.quadraticCurveTo(-12, -30, -6, -38);
  ctx.lineTo(6, -38); ctx.quadraticCurveTo(12, -30, 10, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  sph(ctx, 0, -46, 8.6, 8.8, '#FFE6CE', '#F0C6A6', '#C8946C', INK, 1.3);
  // 包巾
  ctx.fillStyle = '#C8362E';
  ctx.beginPath();
  ctx.moveTo(-9, -50); ctx.quadraticCurveTo(0, -60, 9, -50);
  ctx.lineTo(7.4, -47); ctx.lineTo(-7.4, -47); ctx.closePath(); ctx.fill();
  if (bound) {
    // 绳索
    ctx.strokeStyle = '#E0C070'; ctx.lineWidth = 3;
    for (const yy of [-30, -18]) {
      ctx.beginPath(); ctx.moveTo(-11, yy); ctx.lineTo(11, yy + 3); ctx.stroke();
    }
  }
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-3.4, -47, 1.4, 0, TAU); ctx.arc(3.4, -47, 1.4, 0, TAU); ctx.fill();
  // 惊口
  ctx.fillStyle = '#5A1A16';
  ctx.beginPath(); ctx.ellipse(0, -41, 2, 2.6, 0, 0, TAU); ctx.fill();
  ctx.restore();
}

/* 太白金星（老者，持杖，星辉） */
function drawVenus(ctx, x, y, t, s = 2.4) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.2) * 1.4);
  // 白须长袍（星白）
  const rg = ctx.createLinearGradient(-12, -44, 12, 0);
  rg.addColorStop(0, '#FFFFFF'); rg.addColorStop(0.6, '#DCE4F2'); rg.addColorStop(1, '#A8B6CE');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-13, 0); ctx.quadraticCurveTo(-15, -34, -7, -44);
  ctx.lineTo(7, -44); ctx.quadraticCurveTo(15, -34, 13, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 道袍缘（蓝）
  ctx.strokeStyle = '#6E8EC8'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-7, -42); ctx.quadraticCurveTo(0, -30, 7, -42); ctx.stroke();
  // 头（白眉白须 + 玉冠）
  ctx.save();
  ctx.translate(0, -54);
  sph(ctx, 0, 0, 9.4, 9.8, '#FFEEE2', '#F6D8C4', '#DCB69E', INK, 1.4);
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-6, 6); ctx.quadraticCurveTo(0, 26, 6, 6);
  ctx.quadraticCurveTo(0, 12, -6, 6);
  ctx.fill();
  ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-8, -3); ctx.quadraticCurveTo(-4, -6, -1.6, -3.6);
  ctx.moveTo(8, -3); ctx.quadraticCurveTo(4, -6, 1.6, -3.6); ctx.stroke();
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-4, -1, 1.4, 0, TAU); ctx.arc(4, -1, 1.4, 0, TAU); ctx.fill();
  // 玉冠
  ctx.fillStyle = '#CFE0F2';
  ctx.beginPath();
  ctx.moveTo(-9, -8); ctx.quadraticCurveTo(0, -22, 9, -8);
  ctx.lineTo(7, -4); ctx.lineTo(-7, -4); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
  // 拐杖
  ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(14, 4); ctx.lineTo(16, -44); ctx.stroke();
  ctx.strokeStyle = '#B08A4A'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(14, 2); ctx.lineTo(16, -43); ctx.stroke();
  // 星辉（头顶三点）
  for (let i = 0; i < 3; i++) {
    const a = t * 2 + i * 2.1;
    sparkle(ctx, Math.cos(a) * 16, -78 + Math.sin(a) * 8, 4, '#FFF6C0');
  }
  ctx.restore();
}

/* ---------------- 序幕：双叉岭 · 寅将军拿人 ---------------- */
function sceneTiger(ctx, t, prog) {
  // 荒岭夜色
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#141C2E');
  g.addColorStop(0.4, '#2E3348');
  g.addColorStop(0.72, '#6A5A4A');
  g.addColorStop(1, '#1A1612');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 月（冷）
  const mx = 830, my = 130;
  const mg = ctx.createRadialGradient(mx, my, 8, mx, my, 140);
  mg.addColorStop(0, 'rgba(230,240,255,0.9)');
  mg.addColorStop(0.3, 'rgba(200,220,250,0.35)');
  mg.addColorStop(1, 'rgba(180,210,250,0)');
  ctx.fillStyle = mg;
  ctx.fillRect(mx - 160, my - 160, 320, 320);
  ctx.fillStyle = '#F2F6FF';
  ctx.beginPath(); ctx.arc(mx, my, 38, 0, TAU); ctx.fill();

  // 山影（两层）
  ctx.fillStyle = 'rgba(20,26,42,0.85)';
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.quadraticCurveTo(180, 260, 360, 400);
  ctx.quadraticCurveTo(560, 250, 760, 400);
  ctx.quadraticCurveTo(900, 300, W, 420);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

  // 地面
  ctx.fillStyle = '#241E18';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#382E22';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 唐僧（左，惊恐后退）
  ctx.save();
  ctx.translate(210, 470);
  ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 唐僧身上三道绳索（被缚在树上）
  ctx.strokeStyle = '#E0C070'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (const yy of [392, 418, 444]) {
    ctx.beginPath();
    ctx.moveTo(196, yy); ctx.quadraticCurveTo(232, yy + 12, 268, yy);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(120,90,40,0.55)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(196, yy - 2); ctx.quadraticCurveTo(232, yy + 10, 268, yy - 2); ctx.stroke();
    ctx.strokeStyle = '#E0C070'; ctx.lineWidth = 8;
  }

  // 两个随从（被绑，倒地）
  drawFollower(ctx, 130, 464, t, 2.0, true);
  drawFollower(ctx, 60, 468, t, 2.0, true);

  // 三妖：寅将军（猛虎）+ 熊山君 + 特处士（剪影）
  // 熊山君（大黑熊剪影）
  ctx.save();
  ctx.translate(760, 470);
  ctx.fillStyle = 'rgba(24,20,18,0.95)';
  ctx.beginPath();
  ctx.ellipse(0, -70, 48, 76, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -152, 32, 0, TAU); ctx.fill();
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.arc(sd * 22, -176, 11, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = '#E8D840';
  ctx.beginPath(); ctx.arc(-10, -156, 4, 0, TAU); ctx.arc(12, -156, 4, 0, TAU); ctx.fill();
  ctx.restore();
  // 特处士（牛/野牛剪影）
  ctx.save();
  ctx.translate(880, 472);
  ctx.fillStyle = 'rgba(30,26,22,0.95)';
  ctx.beginPath();
  ctx.ellipse(0, -56, 44, 62, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -124, 28, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(30,26,22,0.95)'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-22, -140); ctx.quadraticCurveTo(-50, -158, -44, -184); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(22, -140); ctx.quadraticCurveTo(50, -158, 44, -184); ctx.stroke();
  ctx.fillStyle = '#E8D840';
  ctx.beginPath(); ctx.arc(-9, -128, 3.6, 0, TAU); ctx.arc(11, -128, 3.6, 0, TAU); ctx.fill();
  ctx.restore();

  // 拴唐僧的树
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(238, 250, 26, 220);
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.strokeRect(238, 250, 26, 220);
  ctx.fillStyle = '#33261C';
  for (const [dx, dy, r] of [[-34, 250, 32], [30, 240, 30], [0, 218, 34]]) {
    ctx.beginPath(); ctx.arc(250 + dx, dy, r, 0, TAU); ctx.fill();
  }

  // 寅将军 = 大虎（自右向左前扑）
  ctx.save();
  ctx.translate(600, 470);
  ctx.scale(-1.5, 1.5);
  ctx.translate(-60, 54);      // 抵消内部 translate(x,y)
  drawTiger(ctx, 0, 0, t, 1);
  ctx.restore();

  // 月光下的骸骨（右下）
  ctx.strokeStyle = 'rgba(230,226,208,0.5)';
  ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(640 + i * 14, 462, 13, Math.PI * 0.15, Math.PI * 0.95);
    ctx.stroke();
  }

  ctx.restore();

  // 尘土 / 落叶
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.5 + i * 0.1) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.6;
    ctx.fillStyle = '#B8A888';
    ctx.beginPath();
    ctx.arc(60 + ((i * 149) % (W - 120)), 200 + ph * 280, 2.4 + (i % 3), 0, TAU);
    ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 结局幕：太白金星解厄 ---------------- */
function sceneVenus(ctx, t, prog) {
  // 破晓（希望）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A3A6A');
  g.addColorStop(0.38, '#7A86B0');
  g.addColorStop(0.68, '#F2D8A8');
  g.addColorStop(1, '#3A2C20');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 山影
  ctx.fillStyle = 'rgba(40,44,64,0.75)';
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.quadraticCurveTo(220, 280, 430, 400);
  ctx.quadraticCurveTo(660, 300, 880, 420);
  ctx.lineTo(W, 430); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

  // 地面
  ctx.fillStyle = '#33291F';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#4A3A2A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 太白金星（中上，凭空而现，星辉）
  const vx = 620, vy = 400;
  const vg = ctx.createRadialGradient(vx, vy - 130, 14, vx, vy - 130, 220);
  vg.addColorStop(0, `rgba(255,250,220,${0.62 + Math.sin(t * 1.8) * 0.12})`);
  vg.addColorStop(0.5, 'rgba(255,236,170,0.28)');
  vg.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = vg;
  ctx.fillRect(vx - 240, vy - 350, 480, 440);
  // 脚下祥云
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  for (const [dx, r] of [[-64, 26], [0, 36], [64, 26]]) {
    ctx.beginPath(); ctx.arc(vx + dx, vy + 6, r, 0, TAU); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(150,170,210,0.5)'; ctx.lineWidth = 1.6; ctx.stroke();
  drawVenus(ctx, vx, vy - 20, t, 2.6);
  // 杖头星芒（神通）
  ctx.save();
  ctx.globalAlpha = 0.75 + Math.sin(t * 4) * 0.2;
  sparkle(ctx, vx + 42, vy - 142, 16, '#FFF6C0');
  ctx.restore();

  // 金光（仙人一口气，金光射到唐僧身上解绳）
  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  const beamAlpha = 0.5 + Math.sin(t * 3) * 0.1;
  for (const [lw, col] of [[26, `rgba(255,214,110,${beamAlpha * 0.55})`], [12, `rgba(255,236,170,${beamAlpha})`], [4, 'rgba(255,252,230,0.95)']]) {
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(vx - 66, vy - 130);
    ctx.quadraticCurveTo(450, 292, 286, 396);
    ctx.stroke();
  }
  ctx.restore();

  // 唐僧（左，绳索脱落，拱手拜谢）
  ctx.save();
  ctx.translate(260, 470);
  ctx.scale(2.6, 2.6);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 落地的绳索
  ctx.strokeStyle = '#E0C070'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(196, 466);
  ctx.bezierCurveTo(230, 452, 250, 470, 286, 460);
  ctx.stroke();

  // 随从的衣物/骸骨（左侧地上，念经超度）
  ctx.strokeStyle = 'rgba(236,230,214,0.7)'; ctx.lineWidth = 4;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(120 + i * 16, 464, 12, Math.PI * 0.15, Math.PI * 0.95); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(140,120,90,0.7)';
  ctx.beginPath(); ctx.ellipse(140, 470, 46, 8, 0, 0, TAU); ctx.fill();

  // 随从魂魄（两缕，带身形的幽魂升天）
  for (const [bx, ph0, sc] of [[420, 0, 1.0], [486, 0.4, 0.85]]) {
    const ph = (t * 0.35 + ph0) % 1;
    ctx.save();
    ctx.globalAlpha = 0.8 * (1 - ph * 0.6);
    ctx.translate(bx, 430 - ph * 190);
    ctx.scale(sc, sc);
    // 魂身
    const sg = ctx.createLinearGradient(0, -40, 0, 20);
    sg.addColorStop(0, 'rgba(226,246,255,0.95)');
    sg.addColorStop(1, 'rgba(150,205,240,0.15)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(0, -44);
    ctx.quadraticCurveTo(20, -12, 14, 18);
    ctx.quadraticCurveTo(4, 4, 0, 16);
    ctx.quadraticCurveTo(-4, 4, -14, 18);
    ctx.quadraticCurveTo(-20, -12, 0, -44);
    ctx.fill();
    // 头
    ctx.fillStyle = 'rgba(232,250,255,0.98)';
    ctx.beginPath(); ctx.arc(0, -48, 13, 0, TAU); ctx.fill();
    // 眼（空洞）
    ctx.fillStyle = 'rgba(30,50,70,0.85)';
    ctx.beginPath();
    ctx.ellipse(-4.6, -50, 2.4, 3.4, 0, 0, TAU);
    ctx.ellipse(4.6, -50, 2.4, 3.4, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();

  // 星屑
  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.36 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, 30 + ((i * 149) % (W - 60)) + Math.sin(t + i) * 10, 16 + ph * 330, 2.4 + (i % 3), i % 2 ? '#FFF2C8' : '#E8F4FF');
    ctx.restore();
  }
}

export const art = {
  ...HG,
  name: 'shuangcha',
  staticTiles: true,
  drawBackground: drawWildBg,
  drawEntities,
  scenes: {
    ...HG.scenes,
    tiger: sceneTiger,
    venus: sceneVenus,
  },
};
