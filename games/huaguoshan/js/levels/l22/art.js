// ============================================================
//  levels/l22/art.js —— 24-1 · 五庄观（theme: wuzhuang，基于 peachgarden 派生）
//  万寿山五庄观：道观山门 + 人参果树（goalKind: ginseng）
//  两幕：偷吃人参果·推倒宝树 / 观音甘露救活宝树·镇元子结拜
// ============================================================
import { art as PG } from '../l12/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 背景：道观山门 + 瑞云 + 人参果香 ---------------- */
function drawWuzhuangBg(ctx, t, camX) {
  PG.drawBackground(ctx, t, camX);
  // 仙山清雾（青绿偏冷，比桃园更“道气”）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(150,200,196,0.3)');
  g.addColorStop(0.45, 'rgba(180,214,186,0.16)');
  g.addColorStop(1, 'rgba(46,66,52,0.3)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 远山道观（视差 0.4）：飞檐 + 太极/匾
  const ox = ((-camX * 0.4) % 1400 + 1400) % 1400 - 260;
  ctx.save();
  ctx.translate(ox, 0);
  ctx.fillStyle = 'rgba(96,110,104,0.7)';
  ctx.fillRect(0, 330, 520, 130);
  ctx.beginPath();
  ctx.moveTo(-30, 334); ctx.quadraticCurveTo(260, 248, 550, 334);
  ctx.lineTo(530, 352); ctx.lineTo(-10, 352); ctx.closePath(); ctx.fill();
  // 匾「五庄观」
  oRR(ctx, 200, 300, 120, 32, 4, '#1E2A2A', '#D8C070', 2.2);
  ctx.fillStyle = '#F2E3A8';
  ctx.font = `700 18px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('五 庄 观', 260, 317);
  ctx.restore();

  // 仙鹤（两小队，缓飞）
  for (let i = 0; i < 4; i++) {
    const hx = ((i * 331 - camX * 0.5 + t * 22) % (W + 220)) - 110;
    const hy = 150 + (i % 3) * 34 + Math.sin(t * 1.2 + i) * 10;
    const flap = Math.sin(t * 4.4 + i) * 0.5;
    ctx.strokeStyle = 'rgba(250,252,255,0.92)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 16, hy - 5 * flap); ctx.quadraticCurveTo(hx - 6, hy - 6, hx, hy);
    ctx.quadraticCurveTo(hx + 6, hy - 6, hx + 16, hy - 5 * flap);
    ctx.stroke();
    ctx.fillStyle = '#C8362E';
    ctx.beginPath(); ctx.arc(hx, hy - 2, 1.8, 0, TAU); ctx.fill();
  }
  // 飘落的人参果叶（小）
  for (let i = 0; i < 14; i++) {
    const px = ((i * 167 - camX * 0.8 + Math.sin(t * 0.9 + i) * 26) % (W + 90) + W + 90) % (W + 90) - 45;
    const py = ((i * 89 + t * (24 + (i % 4) * 9)) % (H + 30)) - 15;
    ctx.save();
    ctx.translate(px, py); ctx.rotate(t * 1.4 + i);
    ctx.globalAlpha = 0.6;
    ctx.fillStyle = '#7FC97A';
    ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 终点：人参果树（goalKind: ginseng） ---------------- */
function drawGinsengGoal(ctx, e, t, cam, world) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;
  const alive = true;   // 玩法段里树是完好的（推倒/救活是过场戏）

  if (alive) {
    // 树干（粗、盘曲）
    const tg = ctx.createLinearGradient(cx - 40, by - 300, cx + 40, by);
    tg.addColorStop(0, '#8A6A44'); tg.addColorStop(1, '#4A3420');
    ctx.strokeStyle = tg; ctx.lineWidth = 46; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, by); ctx.quadraticCurveTo(cx - 26, by - 130, cx + 6, by - 250);
    ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 23, by); ctx.quadraticCurveTo(cx - 49, by - 130, cx - 17, by - 250);
    ctx.stroke();
    // 主枝
    for (const [dx, dy] of [[-120, -300], [130, -310], [-60, -360], [70, -370], [0, -410]]) {
      ctx.strokeStyle = '#5A4026'; ctx.lineWidth = 16; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, by - 250);
      ctx.quadraticCurveTo(cx + dx * 0.5, by - 280, cx + dx, by + dy);
      ctx.stroke();
    }
    // 树冠（层层绿叶，宝光）
    for (const [dx, dy, r, col] of [
      [-140, -320, 76, '#2E7A4A'], [140, -330, 78, '#2E7A4A'],
      [-50, -400, 84, '#3A8E56'], [70, -410, 80, '#3A8E56'],
      [0, -340, 96, '#349250'], [0, -460, 70, '#46A462'],
    ]) {
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(cx + dx, by + dy, r, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(20,50,32,0.45)'; ctx.lineWidth = 2; ctx.stroke();
    }
    // 人参果（娃娃形小果，挂枝，微光）
    for (const [dx, dy, ph] of [[-120, -270, 0], [-46, -330, 1.2], [54, -336, 2.1], [126, -282, 0.7], [-8, -258, 2.8], [30, -404, 1.7]]) {
      const fy = by + dy + Math.sin(t * 1.6 + ph) * 5;
      const fg = ctx.createRadialGradient(cx + dx, fy, 2, cx + dx, fy, 40);
      fg.addColorStop(0, `rgba(255,250,200,${0.55 + Math.sin(t * 2 + ph) * 0.14})`);
      fg.addColorStop(1, 'rgba(255,236,150,0)');
      ctx.fillStyle = fg;
      ctx.beginPath(); ctx.arc(cx + dx, fy, 40, 0, TAU); ctx.fill();
      // 果身（淡黄娃娃）
      ctx.fillStyle = '#FBEFC0';
      ctx.beginPath(); ctx.arc(cx + dx, fy, 15, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(150,116,50,0.75)'; ctx.lineWidth = 1.6; ctx.stroke();
      // 头
      ctx.beginPath(); ctx.arc(cx + dx, fy - 19, 10, 0, TAU); ctx.fill(); ctx.stroke();
      // 眼、叶蒂
      ctx.fillStyle = '#3A2A1A';
      ctx.beginPath();
      ctx.arc(cx + dx - 3.4, fy - 21, 1.6, 0, TAU); ctx.arc(cx + dx + 3.4, fy - 21, 1.6, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#4AA35E';
      ctx.beginPath(); ctx.ellipse(cx + dx, fy - 30, 8, 4, 0.3, 0, TAU); ctx.fill();
    }
    // 树根周围土台 + 灵泉气
    ctx.fillStyle = '#6E5A38';
    ctx.beginPath(); ctx.ellipse(cx, by - 2, 130, 20, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    const gl = ctx.createRadialGradient(cx, by - 260, 20, cx, by - 260, 340);
    gl.addColorStop(0, `rgba(190,255,206,${0.22 + Math.sin(t * 2) * 0.06})`);
    gl.addColorStop(1, 'rgba(160,240,190,0)');
    ctx.fillStyle = gl;
    ctx.fillRect(cx - 380, by - 620, 760, 660);
    for (let i = 0; i < 20; i++) {
      const ph = (t * 0.4 + i * 0.05) % 1;
      sparkle(ctx, cx - 170 + (i * 61) % 340, by - 40 - ph * 380, 2.6 + (i % 3), i % 2 ? '#EAFFD0' : '#FFF8C8');
    }
  } else {
    // 被推倒的树（横倒）
    ctx.save();
    ctx.translate(cx - 40, by - 20);
    ctx.rotate(-0.12);
    ctx.strokeStyle = '#5A4026'; ctx.lineWidth = 40; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-120, 10); ctx.lineTo(120, -14); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-120, 30); ctx.lineTo(120, 6); ctx.stroke();
    ctx.fillStyle = '#3A6A4A';
    for (const [dx, r] of [[-150, 40], [-90, 30], [-190, 26]]) {
      ctx.beginPath(); ctx.arc(dx, 20, r, 0, TAU); ctx.fill();
    }
    // 落地的人参果（滚散）
    ctx.fillStyle = '#FBEFC0';
    for (const [dx, dy] of [[-60, 40], [30, 46], [90, 38]]) {
      ctx.beginPath(); ctx.arc(dx, dy, 11, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(150,116,50,0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
    }
    ctx.restore();
  }
}

function drawEntities(ctx, world, t) {
  const gs = world.level && world.level.goalKind === 'ginseng';
  if (!gs) { PG.drawEntities(ctx, world, t); return; }
  if (!world.player) { PG.drawEntities(ctx, world, t); return; }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  PG.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawGinsengGoal(ctx, e, t, cam, world);
  }
}

/* ---------------- 配角：清风明月（道童）/ 镇元大仙 / 观音 ---------------- */
function drawDaoTong(ctx, x, y, t, s = 2.1, angry = false) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.7 + x * 0.01) * 0.5);
  // 道袍（青灰）
  const rg = ctx.createLinearGradient(0, -40, 0, 0);
  rg.addColorStop(0, '#8AA0B8'); rg.addColorStop(1, '#5A7088');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-11, 0); ctx.quadraticCurveTo(-13, -30, -6, -38);
  ctx.lineTo(6, -38); ctx.quadraticCurveTo(13, -30, 11, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  // 道冠 + 双髻
  sph(ctx, 0, -47, 8.6, 8.8, '#FFEEDC', '#F7D7C2', '#D9B29C', INK, 1.3);
  ctx.fillStyle = '#22303C';
  ctx.beginPath(); ctx.arc(0, -52, 8.8, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(-8, -56, 4.4, 0, TAU); ctx.arc(8, -56, 4.4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#D8C070';
  ctx.fillRect(-2, -62, 4, 6);
  // 脸
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-3.4, -46, 1.4, 0, TAU); ctx.arc(3.4, -46, 1.4, 0, TAU); ctx.fill();
  if (angry) {
    ctx.strokeStyle = '#2E2220'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-7, -51); ctx.lineTo(-1.6, -49); ctx.moveTo(7, -51); ctx.lineTo(1.6, -49); ctx.stroke();
    ctx.fillStyle = '#5A1A16';
    ctx.beginPath(); ctx.ellipse(0, -40, 2.4, 1.8, 0, 0, TAU); ctx.fill();
  } else {
    ctx.strokeStyle = '#8A4A3A'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(0, -42, 2.6, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  }
  ctx.restore();
}

function drawZhenyuan(ctx, x, y, t, s = 2.7) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 八卦仙衣（紫金）
  const rg = ctx.createLinearGradient(-16, -50, 16, 0);
  rg.addColorStop(0, '#7A5AB0'); rg.addColorStop(0.6, '#4A3470'); rg.addColorStop(1, '#2A2040');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-17, 0); ctx.quadraticCurveTo(-20, -38, -9, -52);
  ctx.lineTo(9, -52); ctx.quadraticCurveTo(20, -38, 17, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 八卦纹（圆形）
  ctx.save();
  ctx.translate(0, -28);
  ctx.strokeStyle = 'rgba(240,220,150,0.9)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, 0, 12, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI); ctx.lineTo(0, 0); ctx.closePath();
  ctx.fillStyle = 'rgba(20,16,30,0.75)'; ctx.fill();
  ctx.restore();
  // 头（三绺长须 + 道冠）
  sph(ctx, 0, -62, 10, 10.4, '#FFF0DE', '#F5D6BC', '#D6AE92', INK, 1.4);
  ctx.save();
  ctx.translate(0, -62);   // 头部部件都在头的局部坐标里（原来画在肚子上了）
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-9, 2); ctx.quadraticCurveTo(-8, 26, 0, 38);
  ctx.quadraticCurveTo(8, 26, 9, 2);
  ctx.quadraticCurveTo(0, 10, -9, 2);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(120,110,100,0.55)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.fillStyle = '#22303C';
  ctx.beginPath();
  ctx.moveTo(-10, -8); ctx.quadraticCurveTo(0, -26, 10, -8);
  ctx.lineTo(8, -4); ctx.lineTo(-8, -4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#E8D070';
  ctx.beginPath(); ctx.arc(0, -17, 3, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#F6F6F6'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(-8.4, -6.4); ctx.quadraticCurveTo(-4, -9.4, -1.4, -6.4);
  ctx.moveTo(8.4, -6.4); ctx.quadraticCurveTo(4, -9.4, 1.4, -6.4); ctx.stroke();
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-4, -1.4, 2.2, 0, TAU); ctx.arc(4, -1.4, 2.2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#8A2A20';
  ctx.beginPath(); ctx.ellipse(0, 4.4, 2.6, 1.6, 0, 0, TAU); ctx.fill();
  // 白眉长须（更长更白，一眼是老者）
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-8.6, 0); ctx.quadraticCurveTo(-10, 10, -8.6, 16);
  ctx.moveTo(8.6, 0); ctx.quadraticCurveTo(10, 10, 8.6, 16); ctx.stroke();
  ctx.restore();
  // 拂尘
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(16, 6); ctx.lineTo(22, -44); ctx.stroke();
  ctx.strokeStyle = '#F6F4EC'; ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(22, -44);
    ctx.quadraticCurveTo(30 + i * 2, -52, 28 + i * 3, -64 + i * 2);
    ctx.stroke();
  }
  ctx.restore();
}

function drawGuanyinCloud2(ctx, x, y, t, s = 2.6) {
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  for (const [dx, r] of [[-64, 26], [0, 36], [64, 26]]) {
    ctx.beginPath(); ctx.arc(x + dx, y + 6, r, 0, TAU); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(150,170,210,0.5)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  const pg = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pg.hero = { body: 'guanyin' };
  drawHeroBody(ctx, pg, t);
  ctx.restore();
}

/* ---------------- 序幕：偷吃人参果 · 推倒宝树 ---------------- */
/* 名牌 / 气泡 */
function namePlate22(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(16,26,22,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble22(ctx, x, y, lines2, tailX) {
  ctx.save();
  ctx.font = `700 13px ${FONT}`;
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
  ctx.fillStyle = 'rgba(255,251,240,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(130,90,40,0.78)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,251,240,0.94)'; ctx.fill();
  ctx.fillStyle = '#4A2A10';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 人参果（形如三朝未满的孩儿） */
function drawGinseng(ctx, x, y, r, t, seed) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.6 + (seed || 0)) * 3);
  // 果身（浅黄，带小四肢）
  ctx.fillStyle = '#FBEFC0';
  ctx.beginPath(); ctx.ellipse(0, 0, r, r * 1.08, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(150,116,50,0.8)'; ctx.lineWidth = Math.max(1.2, r * 0.11); ctx.stroke();
  // 小手小脚
  ctx.fillStyle = '#FBEFC0';
  ctx.beginPath();
  ctx.ellipse(-r * 0.86, r * 0.22, r * 0.34, r * 0.22, -0.5, 0, TAU);
  ctx.ellipse(r * 0.86, r * 0.22, r * 0.34, r * 0.2, 0.5, 0, TAU);
  ctx.ellipse(-r * 0.4, r * 1.02, r * 0.3, r * 0.2, 0.4, 0, TAU);
  ctx.ellipse(r * 0.4, r * 1.02, r * 0.3, r * 0.2, -0.4, 0, TAU);
  ctx.fill();
  // 头（果顶的「孩儿头」）
  ctx.beginPath(); ctx.arc(0, -r * 1.12, r * 0.62, 0, TAU); ctx.fill(); ctx.stroke();
  // 眼
  ctx.fillStyle = '#3A2A1A';
  ctx.beginPath();
  ctx.arc(-r * 0.24, -r * 1.16, r * 0.1, 0, TAU);
  ctx.arc(r * 0.24, -r * 1.16, r * 0.1, 0, TAU);
  ctx.fill();
  // 绿叶蒂
  ctx.fillStyle = '#4AA35E';
  ctx.beginPath(); ctx.ellipse(0, -r * 1.76, r * 0.5, r * 0.24, 0.3, 0, TAU); ctx.fill();
  ctx.restore();
}

function sceneSteal(ctx, t, prog) {
  /* ---- 夜色 · 五庄观后院 ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#152638');
  g.addColorStop(0.36, '#2C4854');
  g.addColorStop(0.68, '#5E8474');
  g.addColorStop(1, '#1A2822');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 月 + 星
  const mg = ctx.createRadialGradient(830, 200, 8, 830, 200, 120);
  mg.addColorStop(0, 'rgba(226,244,255,0.85)');
  mg.addColorStop(0.35, 'rgba(200,230,250,0.28)');
  mg.addColorStop(1, 'rgba(180,220,250,0)');
  ctx.fillStyle = mg;
  ctx.fillRect(700, 80, 260, 260);
  ctx.fillStyle = '#F2FAFF';
  ctx.beginPath(); ctx.arc(830, 200, 30, 0, TAU); ctx.fill();
  for (let i = 0; i < 28; i++) {
    ctx.globalAlpha = 0.3 + 0.5 * Math.abs(Math.sin(t * 0.8 + i));
    ctx.fillStyle = '#EAF6FF';
    ctx.fillRect((i * 167) % W, 70 + (i * 61) % 180, 2, 2);
  }
  ctx.globalAlpha = 1;

  /* ---- 五庄观（左侧殿宇 + 院墙 + 匾） ---- */
  ctx.save();
  // 院墙
  ctx.fillStyle = '#3E4E4A';
  ctx.fillRect(0, 330, 300, 94);
  ctx.fillStyle = '#4E625C';
  for (let i = 0; i < 12; i++) ctx.fillRect(4 + i * 26, 320, 14, 12);
  // 殿身
  ctx.fillStyle = '#7A3A32';
  ctx.fillRect(60, 250, 180, 80);
  ctx.fillStyle = '#5A2A24';
  ctx.beginPath();
  ctx.moveTo(84, 330); ctx.lineTo(84, 288); ctx.quadraticCurveTo(150, 264, 216, 288); ctx.lineTo(216, 330);
  ctx.closePath(); ctx.fill();
  // 屋顶（翘角）
  ctx.beginPath();
  ctx.moveTo(40, 250); ctx.quadraticCurveTo(90, 222, 128, 216);
  ctx.lineTo(172, 216); ctx.quadraticCurveTo(210, 222, 260, 250);
  ctx.closePath();
  const rg2 = ctx.createLinearGradient(0, 216, 0, 250);
  rg2.addColorStop(0, '#4A6272'); rg2.addColorStop(1, '#2A3A46');
  ctx.fillStyle = rg2; ctx.fill();
  ctx.strokeStyle = 'rgba(10,18,24,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  // 匾
  oRR(ctx, 104, 232, 92, 24, 4, '#12202A', '#E8C45A', 1.6);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '五庄观' : 'WUZHUANG', 150, 244);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 地面 ---- */
  ctx.fillStyle = '#1E2A24';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = 'rgba(140,180,150,0.3)';
  ctx.fillRect(0, 424, W, 4);

  /* ---- 人参果树（中，完整：干 + 冠 + 挂着 4 果） ---- */
  const cx = 566;
  ctx.save();
  ctx.translate(cx - 74, 424);
  ctx.rotate(0.3 + Math.sin(t * 2.4) * 0.02);
  ctx.translate(-cx, -424);
  // 树干
  ctx.strokeStyle = '#5A4026'; ctx.lineWidth = 30; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, 424); ctx.quadraticCurveTo(cx - 14, 380, cx + 2, 330); ctx.stroke();
  ctx.strokeStyle = 'rgba(30,20,10,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(cx - 10, 418); ctx.quadraticCurveTo(cx - 18, 380, cx - 6, 342); ctx.stroke();
  // 枝
  for (const [dx, dy] of [[-96, 268], [100, 262], [-52, 232], [56, 226], [0, 208]]) {
    ctx.strokeStyle = '#5A4026'; ctx.lineWidth = 11;
    ctx.beginPath(); ctx.moveTo(cx, 330); ctx.quadraticCurveTo(cx + dx * 0.5, 316, cx + dx, dy); ctx.stroke();
  }
  // 树冠（叶团，全部在可见区）
  for (const [dx, dy, r, col] of [[-104, 268, 54, '#2E6A48'], [104, 262, 56, '#2E6A48'], [-46, 224, 58, '#36764F'], [52, 218, 60, '#3E8458'], [0, 196, 54, '#48945E']]) {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(cx + dx, dy, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(12,24,16,0.35)'; ctx.lineWidth = 1.6; ctx.stroke();
  }
  // 挂着的人参果 4 个
  for (const [dx, dy, sd] of [[-64, 300, 0], [26, 312, 1.2], [84, 296, 2.3], [-16, 268, 0.7]]) {
    // 果梗
    ctx.strokeStyle = '#3A5E38'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(cx + dx, dy - 26); ctx.lineTo(cx + dx, dy - 12); ctx.stroke();
    drawGinseng(ctx, cx + dx, dy, 13, t, sd);
  }
  ctx.restore();
  namePlate22(ctx, 470, 196, '人参果树 · 三千年一熟', 'GINSENG TREE', 13);
  // 题板（三千年）
  ctx.save();
  ctx.translate(cx + 2, 412);
  oRR(ctx, -108, -14, 216, 28, 5, 'rgba(14,22,18,0.8)', 'rgba(232,196,90,0.6)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 12.5px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '三千年开花 · 三千年结果 · 三千年才熟' : '3,000 yrs to bloom, fruit, and ripen', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 唐僧（左，见果似婴孩，不敢吃） ---- */
  ctx.save();
  ctx.translate(74, 434);
  ctx.scale(1.85, 1.85);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate22(ctx, 74, 322, '唐僧', 'TANG MONK', 13);
  bubble22(ctx, 176, 268, getLang() === 'zh' ? ['这果子形如婴孩，', '我不敢吃！'] : ['It looks like a baby —', 'I dare not eat it!'], 96);

  /* ---- 八戒（中左，抱果馋吃 + 怂恿悟空） ---- */
  ctx.save();
  ctx.translate(300, 434);
  ctx.scale(1.95, 1.95);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' }; pb.noSword = true; pb.blink = 0;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  drawGinseng(ctx, 352, 372, 16, t, 0.4);
  namePlate22(ctx, 300, 314, '猪八戒', 'BAJIE', 13);
  bubble22(ctx, 396, 268, getLang() === 'zh' ? ['哥哥，偷几个尝尝！'] : 'Brother — let us steal a few!', 330);

  /* ---- 悟空（中右，掣棒推树） ---- */
  ctx.save();
  ctx.translate(430, 438);
  ctx.scale(2.0, 2.0);
  ctx.rotate(0.22);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 0.7) % 1, forceAng: -0.5 });
  pm.form = { armor: true, staff: true, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate22(ctx, 430, 322, '孙悟空', 'SUN WUKONG', 13);
  // 推树的一棒（棒风弧 + 「推倒宝树」牌）
  // 推击烟尘（树根处）+ 地面裂痕
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.8 + i * 0.2) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.55;
    ctx.fillStyle = '#C8D6C0';
    ctx.beginPath();
    ctx.arc(520 + i * 20 + Math.sin(ph * 5 + i) * 10, 424 - ph * 30, 10 + ph * 16, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  ctx.strokeStyle = 'rgba(18,26,20,0.85)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(470, 430); ctx.lineTo(504, 420); ctx.lineTo(524, 432); ctx.lineTo(556, 420); ctx.lineTo(588, 432);
  ctx.stroke();
  // 震落的果与叶
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.5 + i * 0.33) % 1;
    ctx.save();
    ctx.globalAlpha = 1 - ph * 0.7;
    drawGinseng(ctx, 600 + i * 26 + ph * 16, 300 + ph * 110, 10, t, i);
    ctx.restore();
  }
  for (let i = 0; i < 8; i++) {
    const ph = (t * 0.6 + i * 0.125) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.8;
    ctx.translate(510 + i * 22 + Math.sin(ph * 6 + i) * 18, 250 + ph * 160);
    ctx.rotate(ph * 7 + i);
    ctx.fillStyle = i % 2 ? '#3E8458' : '#2E6A48';
    ctx.beginPath(); ctx.ellipse(0, 0, 9, 4.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  namePlate22(ctx, 690, 356, '一怒推倒宝树', 'TREE PUSHED DOWN', 12);

  /* ---- 清风、明月（右，指着骂） ---- */
  drawDaoTong(ctx, 800, 428, t, 2.0, true);
  drawDaoTong(ctx, 862, 424, t + 0.4, 1.9, true);
  namePlate22(ctx, 848, 282, '清风 · 明月', 'QINGFENG & MINGYUE', 13);
  bubble22(ctx, 930, 250, getLang() === 'zh' ? ['偷果子！', '还骂我们！'] : ['Thieves!', 'And they curse us!'], 856);

  /* ---- 夜虫/萤火 ---- */
  for (let i = 0; i < 18; i++) {
    const px = (i * 149 + t * 26 + Math.sin(t * 0.9 + i) * 30) % (W + 20) - 10;
    const py = 200 + ((i * 83 + t * 18) % 220);
    ctx.save();
    ctx.globalAlpha = 0.45 + Math.sin(t * 3 + i) * 0.3;
    ctx.fillStyle = '#FFF29A';
    ctx.beginPath(); ctx.arc(px, py, 2.6, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 结局幕：甘露救活宝树 · 镇元子结拜 ---------------- */
function sceneRevive(ctx, t, prog) {
  /* ---- 晨光（阴霾散去，天光大亮） ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#8FC2E8');
  g.addColorStop(0.42, '#CFE6D8');
  g.addColorStop(0.72, '#F2EBC8');
  g.addColorStop(1, '#2A3A2C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 朝阳
  const sg = ctx.createRadialGradient(150, 210, 10, 150, 210, 190);
  sg.addColorStop(0, 'rgba(255,246,196,0.95)');
  sg.addColorStop(0.35, 'rgba(255,222,140,0.45)');
  sg.addColorStop(1, 'rgba(255,206,120,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(-40, 30, 420, 400);
  // 远山
  ctx.fillStyle = 'rgba(110,150,140,0.45)';
  ctx.beginPath();
  ctx.moveTo(-20, 424); ctx.quadraticCurveTo(160, 306, 320, 380);
  ctx.quadraticCurveTo(520, 300, 720, 384); ctx.quadraticCurveTo(900, 316, 1044, 396);
  ctx.lineTo(1044, 440); ctx.lineTo(-20, 440); ctx.closePath(); ctx.fill();

  /* ---- 五庄观（远景，树后） ---- */
  ctx.save();
  ctx.globalAlpha = 0.75;
  ctx.fillStyle = '#7A3A32';
  ctx.fillRect(360, 268, 190, 66);
  ctx.fillStyle = '#5A2A24';
  ctx.beginPath();
  ctx.moveTo(382, 334); ctx.lineTo(382, 300); ctx.quadraticCurveTo(455, 280, 528, 300); ctx.lineTo(528, 334);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(342, 268); ctx.quadraticCurveTo(398, 244, 436, 240);
  ctx.lineTo(474, 240); ctx.quadraticCurveTo(512, 244, 568, 268);
  ctx.closePath();
  const rg2 = ctx.createLinearGradient(0, 240, 0, 268);
  rg2.addColorStop(0, '#4A6272'); rg2.addColorStop(1, '#2A3A46');
  ctx.fillStyle = rg2; ctx.fill();
  ctx.restore();

  /* ---- 地面 ---- */
  ctx.fillStyle = '#26382A';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = 'rgba(190,220,170,0.35)';
  ctx.fillRect(0, 424, W, 4);

  /* ---- 宝树：已然复生（满树翠叶 + 挂果 + 甘露流光） ---- */
  const cx = 520;
  // 树干
  ctx.strokeStyle = '#5A4026'; ctx.lineWidth = 30; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, 424); ctx.quadraticCurveTo(cx - 14, 380, cx + 2, 330); ctx.stroke();
  for (const [dx, dy] of [[-96, 268], [100, 262], [-52, 232], [56, 226], [0, 208]]) {
    ctx.strokeStyle = '#5A4026'; ctx.lineWidth = 11;
    ctx.beginPath(); ctx.moveTo(cx, 330); ctx.quadraticCurveTo(cx + dx * 0.5, 316, cx + dx, dy); ctx.stroke();
  }
  for (const [dx, dy, r, col] of [[-104, 268, 54, '#2E6A48'], [104, 262, 56, '#2E6A48'], [-46, 224, 58, '#36764F'], [52, 218, 60, '#3E8458'], [0, 196, 54, '#48945E']]) {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(cx + dx, dy, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(12,24,16,0.35)'; ctx.lineWidth = 1.6; ctx.stroke();
  }
  // 复生的果子（6 个，比前更多）
  for (const [dx, dy, sd] of [[-70, 302, 0], [10, 316, 1.2], [78, 296, 2.3], [-20, 264, 0.7], [52, 258, 1.6], [-88, 250, 2.8]]) {
    ctx.strokeStyle = '#3A5E38'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(cx + dx, dy - 26); ctx.lineTo(cx + dx, dy - 12); ctx.stroke();
    drawGinseng(ctx, cx + dx, dy, 13, t, sd);
  }
  // 复生的绿光（树周光点）
  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.4 + i * 0.071) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8;
    sparkle(ctx, cx - 130 + ((i * 97) % 260), 320 - ph * 160, 2.4, '#C8F6B0');
    ctx.restore();
  }
  namePlate22(ctx, cx, 178, '宝树复生 · 枝头又挂满果', 'TREE RESTORED', 13);

  /* ---- 观音（云端，净瓶甘露洒下） ---- */
  ctx.save();
  ctx.translate(700, 388);
  ctx.scale(1.55, 1.55);
  const pg = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pg.hero = { body: 'guanyin' }; pg.blink = 0;
  drawHeroBody(ctx, pg, t);
  ctx.restore();
  // 云托
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = `rgba(255,255,255,${0.5 - i * 0.1})`;
    ctx.beginPath(); ctx.ellipse(700 + (i - 1) * 40, 404 + Math.sin(t * 1.4 + i) * 4, 46, 18, 0, 0, TAU); ctx.fill();
  }
  namePlate22(ctx, 700, 236, '观音菩萨', 'GUANYIN', 13);
  // 净瓶 + 杨柳枝（在观音手侧）
  ctx.save();
  ctx.translate(648, 366);
  ctx.rotate(-0.2);
  ctx.fillStyle = '#E8F0F4';
  ctx.beginPath();
  ctx.moveTo(-8, 0); ctx.quadraticCurveTo(-14, -18, -6, -28);
  ctx.lineTo(6, -28); ctx.quadraticCurveTo(14, -18, 8, 0); ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,120,140,0.9)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = '#7A5A36'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(0, -28); ctx.quadraticCurveTo(10, -46, 4, -62); ctx.stroke();
  ctx.fillStyle = '#4AA35E';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.ellipse(2 + Math.sin(i) * 6, -40 - i * 7, 7, 2.8, -0.6 + i * 0.5, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
  // 甘露（自瓶口洒向宝树：水滴 + 光带）
  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.55 + i * 0.0385) % 1;
    const x = 648 - ph * 128 + Math.sin(ph * 8 + i) * 14;
    const y = 336 + ph * 78;
    ctx.save();
    ctx.globalAlpha = 1 - ph * 0.5;
    ctx.fillStyle = '#D8F4FF';
    ctx.beginPath();
    ctx.ellipse(x, y, 4.2, 6.6, 0.3, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.restore();
  }
  // 甘露光带
  ctx.save();
  ctx.globalAlpha = 0.35 + Math.sin(t * 2) * 0.1;
  ctx.strokeStyle = '#EAFBFF'; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(646, 340); ctx.quadraticCurveTo(574, 340, 520, 412); ctx.stroke();
  ctx.restore();
  // 树根处的甘露落点（水花 + 绿光）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.9 + i * 0.33) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.8;
    ctx.strokeStyle = '#D8F4FF'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(520, 418, 12 + ph * 52 + i * 10, Math.PI, 0); ctx.stroke();
    ctx.restore();
  }
  const rg5 = ctx.createRadialGradient(520, 420, 4, 520, 420, 60);
  rg5.addColorStop(0, 'rgba(190,255,190,0.5)');
  rg5.addColorStop(1, 'rgba(190,255,190,0)');
  ctx.fillStyle = rg5;
  ctx.beginPath(); ctx.ellipse(520, 420, 62, 26, 0, 0, TAU); ctx.fill();
  bubble22(ctx, 762, 262, getLang() === 'zh' ? ['我这净瓶甘露，', '能活天下枯木。'] : ['The dew of my vase', 'revives any withered tree.'], 716);

  /* ---- 镇元大仙（右，拱手，喜） ---- */
  drawZhenyuan(ctx, 872, 420, t, 1.3);
  namePlate22(ctx, 896, 250, '镇元大仙', 'ZHENYUAN', 13);
  bubble22(ctx, 880, 300, getLang() === 'zh' ? ['就开个人参果会，', '与你拜为兄弟！'] : ['Let us hold a ginseng-fruit feast —', 'and call each other brother!'], 864);

  /* ---- 左：唐僧（合十）+ 悟空（欣喜合掌）---- */
  ctx.save();
  ctx.translate(66, 420);
  ctx.scale(1.8, 1.8);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate22(ctx, 66, 316, '唐僧', 'TANG MONK', 13);
  ctx.save();
  ctx.translate(170, 420);
  ctx.scale(1.9, 1.9);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate22(ctx, 170, 314, '孙悟空', 'SUN WUKONG', 13);

  /* ---- 人参果会：案 + 三枚果（左下） ---- */
  ctx.save();
  ctx.translate(286, 420);
  ctx.fillStyle = '#6A4A2A';
  ctx.fillRect(-52, -10, 104, 12);
  ctx.fillStyle = '#4E3620';
  ctx.fillRect(-44, -32, 88, 22);
  ctx.strokeStyle = 'rgba(20,14,8,0.8)'; ctx.lineWidth = 1.6;
  ctx.strokeRect(-44, -32, 88, 22);
  ctx.restore();
  for (let i = 0; i < 3; i++) drawGinseng(ctx, 256 + i * 30, 384, 11, t, i * 0.8);
  namePlate22(ctx, 286, 344, '人参果会', 'GINSENG FEAST', 12);

  /* ---- 飘落的花瓣 ---- */
  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.35 + i * 0.071) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.85;
    ctx.translate(90 + ((i * 131) % (W - 160)) + Math.sin(ph * 6 + i) * 22, 180 + ph * 240);
    ctx.rotate(ph * 8 + i);
    ctx.fillStyle = i % 2 ? '#FFE6F0' : '#FFF3C0';
    ctx.beginPath(); ctx.ellipse(0, 0, 7, 3.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

export const art = {
  ...PG,
  name: 'wuzhuang',
  staticTiles: true,
  drawBackground: drawWuzhuangBg,
  drawEntities,
  scenes: {
    ...PG.scenes,
    steal: sceneSteal,
    revive: sceneRevive,
  },
};
