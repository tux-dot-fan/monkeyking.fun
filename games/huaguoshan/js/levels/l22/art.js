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
function sceneSteal(ctx, t, prog) {
  // 五庄观后院（青绿夜色）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#16283A');
  g.addColorStop(0.36, '#2E4A56');
  g.addColorStop(0.68, '#6A8C7A');
  g.addColorStop(1, '#1C2A24');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 月 + 云
  const mg = ctx.createRadialGradient(840, 120, 8, 840, 120, 130);
  mg.addColorStop(0, 'rgba(226,244,255,0.85)');
  mg.addColorStop(0.3, 'rgba(200,230,250,0.3)');
  mg.addColorStop(1, 'rgba(180,220,250,0)');
  ctx.fillStyle = mg;
  ctx.fillRect(700, -20, 300, 300);
  ctx.fillStyle = '#F2FAFF';
  ctx.beginPath(); ctx.arc(840, 120, 34, 0, TAU); ctx.fill();

  // 院墙
  ctx.fillStyle = 'rgba(40,58,56,0.85)';
  ctx.fillRect(0, 300, W, 170);

  // 地面
  ctx.fillStyle = '#22302A';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#33463C';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 人参果树（中，枝繁果垂 —— 尚完好）
  const cx = 520;
  ctx.strokeStyle = '#5A4026'; ctx.lineWidth = 34; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, 470); ctx.quadraticCurveTo(cx - 18, 380, cx + 4, 300); ctx.stroke();
  for (const [dx, dy] of [[-110, -300], [118, -306], [-54, -350], [64, -356], [0, -388]]) {
    ctx.strokeStyle = '#5A4026'; ctx.lineWidth = 13; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, 300); ctx.quadraticCurveTo(cx + dx * 0.5, 276, cx + dx, 470 + dy); ctx.stroke();
  }
  for (const [dx, dy, r, col] of [[-124, -320, 60, '#2E6A48'], [128, -326, 62, '#2E6A48'], [-46, -386, 66, '#36764F'], [62, -392, 62, '#36764F'], [0, -336, 76, '#3A8256']]) {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(cx + dx, 470 + dy, r, 0, TAU); ctx.fill();
  }
  // 挂着的人参果
  for (const [dx, dy, ph] of [[-104, -280, 0], [40, -306, 1.1], [110, -288, 2.2], [-30, -262, 0.6]]) {
    const fy = 470 + dy + Math.sin(t * 1.6 + ph) * 4;
    ctx.fillStyle = '#FBEFC0';
    ctx.beginPath(); ctx.arc(cx + dx, fy, 13, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(150,116,50,0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + dx, fy - 16, 8.4, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#3A2A1A';
    ctx.beginPath();
    ctx.arc(cx + dx - 2.8, fy - 18, 1.4, 0, TAU); ctx.arc(cx + dx + 2.8, fy - 18, 1.4, 0, TAU); ctx.fill();
    ctx.fillStyle = '#4AA35E';
    ctx.beginPath(); ctx.ellipse(cx + dx, fy - 26, 7, 3.4, 0.3, 0, TAU); ctx.fill();
  }

  // 两个道童（清风明月，指着骂）
  drawDaoTong(ctx, 250, 470, t, 2.2, true);
  drawDaoTong(ctx, 316, 470, t + 0.4, 2.1, true);

  // 悟空（左前，笑嘻嘻；推树）
  ctx.save();
  ctx.translate(120, 470); ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: 0.16, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 八戒（右，抱果偷吃）
  ctx.save();
  ctx.translate(400, 470); ctx.scale(2.4, 2.4);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 八戒手里的人参果 + 咬痕
  ctx.save();
  ctx.translate(424, 404);
  ctx.fillStyle = '#FBEFC0';
  ctx.beginPath(); ctx.arc(0, 0, 15, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(150,116,50,0.8)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -19, 10, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#4AA35E';
  ctx.beginPath(); ctx.ellipse(0, -30, 8, 4, 0.3, 0, TAU); ctx.fill();
  ctx.fillStyle = '#3A2A1A';
  ctx.beginPath();
  ctx.arc(-3.4, -21, 1.6, 0, TAU); ctx.arc(3.4, -21, 1.6, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath(); ctx.arc(10, 4, 6, 0, TAU); ctx.fill();   // 咬痕
  ctx.restore();

  // 树下的土坑（推倒痕迹）
  ctx.fillStyle = 'rgba(40,28,16,0.55)';
  ctx.beginPath(); ctx.ellipse(cx + 6, 468, 60, 12, 0, 0, TAU); ctx.fill();

  ctx.restore();

  // 夜虫/萤火
  for (let i = 0; i < 18; i++) {
    const px = (i * 149 + t * 26 + Math.sin(t * 0.9 + i) * 30) % W;
    const py = 200 + ((i * 83 + t * 18) % 240);
    ctx.save();
    ctx.globalAlpha = 0.5 + Math.sin(t * 3 + i) * 0.3;
    ctx.fillStyle = '#FFF29A';
    ctx.beginPath(); ctx.arc(px, py, 2.6, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 结局幕：甘露救活宝树 · 镇元子结拜 ---------------- */
function sceneRevive(ctx, t, prog) {
  // 天亮 + 甘露雨
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E3454');
  g.addColorStop(0.32, '#4E7C90');
  g.addColorStop(0.62, '#D8E8C8');
  g.addColorStop(1, '#22301E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 净瓶甘露雨（斜落的亮点，佛光加持）
  for (let i = 0; i < 40; i++) {
    const ph = (t * 0.9 + i * 0.025) % 1;
    const dx = 200 + (i * 97) % (W - 260);
    const dy = ph * 420;
    ctx.strokeStyle = `rgba(210,250,255,${0.5 * (1 - ph * 0.5)})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(dx, dy - 12); ctx.lineTo(dx + 3, dy + 8); ctx.stroke();
  }

  // 佛光柱（落在树上）
  const lg = ctx.createLinearGradient(0, 0, 0, 330);
  lg.addColorStop(0, 'rgba(255,250,220,0)');
  lg.addColorStop(0.4, `rgba(255,248,214,${0.4 + Math.sin(t * 1.6) * 0.1})`);
  lg.addColorStop(1, 'rgba(255,236,180,0.36)');
  ctx.fillStyle = lg;
  ctx.beginPath();
  ctx.moveTo(300, 0); ctx.lineTo(470, 0); ctx.lineTo(520, 330); ctx.lineTo(248, 330);
  ctx.closePath(); ctx.fill();

  // 地面
  ctx.fillStyle = '#2A3824';
  ctx.fillRect(0, 330, W, H - 330);
  ctx.fillStyle = '#3C5030';
  ctx.fillRect(0, 330, W, 6);

  ctx.save();
  ctx.translate(0, -74);

  // 复活的人参果树（中，枝繁叶茂 + 果）
  const cx = 388, by = 470;
  ctx.strokeStyle = '#8A6A44'; ctx.lineWidth = 40; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, by); ctx.quadraticCurveTo(cx - 20, by - 130, cx + 4, by - 236); ctx.stroke();
  for (const [dx, dy] of [[-112, -280], [120, -286], [-56, -336], [66, -342], [0, -376]]) {
    ctx.strokeStyle = '#5A4026'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, by - 236); ctx.quadraticCurveTo(cx + dx * 0.5, by - 262, cx + dx, by + dy); ctx.stroke();
  }
  for (const [dx, dy, r, col] of [[-126, -300, 64, '#2E7A4A'], [130, -306, 66, '#2E7A4A'], [-48, -366, 70, '#3A8E56'], [64, -372, 66, '#3A8E56'], [0, -320, 80, '#349250'], [0, -430, 56, '#46A462']]) {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(cx + dx, by + dy, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(20,50,32,0.4)'; ctx.lineWidth = 2; ctx.stroke();
  }
  // 重新挂满的人参果（笑）
  for (const [dx, dy, ph] of [[-108, -258, 0], [-44, -300, 1.2], [56, -306, 2.2], [122, -264, 0.7], [-4, -244, 2.6], [30, -392, 1.7]]) {
    const fy = by + dy + Math.sin(t * 1.7 + ph) * 4;
    const fg = ctx.createRadialGradient(cx + dx, fy, 2, cx + dx, fy, 34);
    fg.addColorStop(0, `rgba(255,250,200,${0.5 + Math.sin(t * 2 + ph) * 0.12})`);
    fg.addColorStop(1, 'rgba(255,236,150,0)');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.arc(cx + dx, fy, 34, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FBEFC0';
    ctx.beginPath(); ctx.arc(cx + dx, fy, 13, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(150,116,50,0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + dx, fy - 16, 8.6, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#3A2A1A';
    ctx.beginPath();
    ctx.arc(cx + dx - 2.8, fy - 18, 1.4, 0, TAU); ctx.arc(cx + dx + 2.8, fy - 18, 1.4, 0, TAU); ctx.fill();
    ctx.fillStyle = '#4AA35E';
    ctx.beginPath(); ctx.ellipse(cx + dx, fy - 26, 7, 3.4, 0.3, 0, TAU); ctx.fill();
  }

  // 观音（云端，举净瓶洒甘露）
  drawGuanyinCloud2(ctx, 520, 268, t, 2.4);

  // 镇元大仙（右，向悟空作揖——微微前倾）
  ctx.save();
  ctx.translate(676, 470);
  ctx.rotate(0.26 + Math.sin(t * 1.2) * 0.03);
  drawZhenyuan(ctx, 0, 0, t, 2.8);
  ctx.restore();

  // 悟空（右前，作揖回礼，不持棒，微微前倾）
  ctx.save();
  ctx.translate(824, 470);
  ctx.rotate(-0.26 - Math.sin(t * 1.2) * 0.03);
  ctx.scale(-2.7, 2.7);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 唐僧（左，合掌，光环提亮）
  ctx.save();
  ctx.translate(158, 470); ctx.scale(2.4, 2.4);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 唐僧身后的柔光（把他从暗部提出来）
  const tg2 = ctx.createRadialGradient(158, 400, 8, 158, 400, 120);
  tg2.addColorStop(0, 'rgba(255,242,200,0.28)');
  tg2.addColorStop(1, 'rgba(255,230,170,0)');
  ctx.fillStyle = tg2;
  ctx.fillRect(30, 280, 260, 240);

  // 结拜香案（小案 + 三炷香 + 烟）
  ctx.save();
  ctx.translate(750, 470);
  ctx.fillStyle = '#8A4A2A';
  ctx.fillRect(-44, -34, 88, 10);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.strokeRect(-44, -34, 88, 10);
  ctx.fillRect(-36, -24, 6, 24); ctx.fillRect(30, -24, 6, 24);
  // 两杯结义酒
  for (const dx of [-34, 34]) {
    ctx.fillStyle = '#F2CE6E';
    ctx.beginPath(); ctx.moveTo(dx - 9, -34); ctx.lineTo(dx - 6.4, -52); ctx.lineTo(dx + 6.4, -52); ctx.lineTo(dx + 9, -34);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#A8322A';
    ctx.beginPath(); ctx.ellipse(dx, -50, 6.2, 2.4, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFF2B0';
    ctx.beginPath(); ctx.arc(dx, -56, 2.4, 0, TAU); ctx.fill();
  }
  for (const dx of [-18, 0, 18]) {
    ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(dx, -34); ctx.lineTo(dx, -58); ctx.stroke();
    ctx.fillStyle = '#FFD166';
    ctx.beginPath(); ctx.arc(dx, -59, 2.6, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(240,244,255,0.34)'; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(dx, -62);
    ctx.bezierCurveTo(dx + Math.sin(t * 1.5 + dx) * 12, -92, dx - Math.sin(t * 1.5 + dx) * 12, -118, dx + Math.sin(t + dx) * 8, -142);
    ctx.stroke();
  }
  ctx.restore();

  ctx.restore();

  // 金屑 + 露珠
  for (let i = 0; i < 30; i++) {
    const ph = (t * 0.34 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, 30 + ((i * 149) % (W - 60)) + Math.sin(t + i) * 12, 16 + ph * 330, 2.6 + (i % 3), i % 2 ? '#FFF2C8' : '#D8F8E8');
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
