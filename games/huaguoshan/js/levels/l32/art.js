// ============================================================
//  levels/l32/art.js —— 31-1 · 请回悟空（theme: qingyuan，基于 l8 huaguo 派生）
//  花果山：终点「水帘洞」（goalKind: waterfall）
//  两幕：八戒跪请 / 悟空出山
// ============================================================
import { art as HG } from '../l8/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 背景：花果山（桃红 + 金光） ---------------- */
function drawQingyuanBg(ctx, t, camX) {
  HG.drawBackground(ctx, t, camX);
  // 晨光套色
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(255,220,150,0.26)');
  g.addColorStop(0.5, 'rgba(255,200,140,0.12)');
  g.addColorStop(1, 'rgba(70,60,30,0.26)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远瀑（视差 0.4）
  const wx = ((-camX * 0.4) % 1000 + 1000) % 1000 - 200;
  ctx.save();
  ctx.translate(wx, 0);
  const fg = ctx.createLinearGradient(0, 60, 0, 420);
  fg.addColorStop(0, 'rgba(240,250,255,0.8)');
  fg.addColorStop(1, 'rgba(200,232,250,0.4)');
  ctx.fillStyle = fg;
  ctx.fillRect(340, 40, 150, 380);
  ctx.fillRect(370, 0, 90, 60);
  // 水帘纹理
  for (let i = 0; i < 22; i++) {
    const lx = 348 + (i * 13) % 138;
    const off = (t * 260 + i * 37) % 420;
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(lx, 40 + off - 60);
    ctx.lineTo(lx + 2, 40 + off + 30);
    ctx.stroke();
  }
  ctx.restore();
  // 仙桃树（近景，挂桃）
  for (let i = 0; i < 5; i++) {
    const px = ((i * 331 - camX * 0.8) % (W + 260) + W + 260) % (W + 260) - 130;
    ctx.strokeStyle = '#4A3422'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(px, 470); ctx.quadraticCurveTo(px - 12, 380, px + 6, 320); ctx.stroke();
    for (const [dx, dy, r, col] of [[-40, 312, 40, '#C87A2A'], [36, 298, 44, '#E0A03A'], [0, 268, 46, '#D88A2E']]) {
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(px + dx, dy, r, 0, TAU); ctx.fill();
    }
    for (let k = 0; k < 5; k++) {
      const fx = px - 40 + k * 20, fy = 300 + (k % 2) * 22;
      ctx.fillStyle = '#FF7A8A';
      ctx.beginPath(); ctx.arc(fx, fy, 8, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#B03048'; ctx.lineWidth = 1.4; ctx.stroke();
    }
  }
  // 花瓣 + 水珠
  for (let i = 0; i < 18; i++) {
    const px = ((i * 149 - camX * 0.7 + Math.sin(t * 0.9 + i) * 24) % (W + 70) + W + 70) % (W + 70) - 35;
    const py = ((i * 89 + t * (22 + (i % 4) * 9)) % (H + 20)) - 10;
    ctx.save();
    ctx.translate(px, py); ctx.rotate(t * 1.6 + i);
    ctx.globalAlpha = 0.6;
    ctx.fillStyle = ['#FFB4C2', '#FFD8E0', '#FFE2A0'][i % 3];
    ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 终点：水帘洞（goalKind: waterfall） ---------------- */
function drawWaterfallGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 岩壁
  const rg = ctx.createLinearGradient(0, by - 430, 0, by);
  rg.addColorStop(0, '#6E7A6A'); rg.addColorStop(0.55, '#48544A'); rg.addColorStop(1, '#242C26');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(cx - 280, by);
  ctx.quadraticCurveTo(cx - 220, by - 300, cx - 40, by - 420);
  ctx.quadraticCurveTo(cx + 160, by - 300, cx + 270, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();

  // 水帘（活的瀑布）
  ctx.save();
  ctx.beginPath();
  ctx.rect(cx - 96, by - 400, 192, 400);
  ctx.clip();
  const fg = ctx.createLinearGradient(0, by - 400, 0, by);
  fg.addColorStop(0, 'rgba(246,252,255,0.95)');
  fg.addColorStop(0.6, 'rgba(214,240,252,0.85)');
  fg.addColorStop(1, 'rgba(190,228,246,0.9)');
  ctx.fillStyle = fg;
  ctx.fillRect(cx - 96, by - 400, 192, 400);
  for (let i = 0; i < 26; i++) {
    const lx = cx - 92 + (i * 7.4) % 184;
    const off = (t * 300 + i * 47) % 400;
    ctx.strokeStyle = `rgba(255,255,255,${0.5 + (i % 3) * 0.14})`;
    ctx.lineWidth = 3 + (i % 2);
    ctx.beginPath();
    ctx.moveTo(lx, by - 400 + off);
    ctx.lineTo(lx + 2, by - 400 + off + 42);
    ctx.stroke();
  }
  ctx.restore();
  // 洞口（水帘后面，黑洞 —— 悟空就住在里面）
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = '#0A0F12';
  ctx.beginPath();
  ctx.ellipse(cx, by - 90, 52, 66, 0, 0, TAU);
  ctx.fill();
  ctx.restore();

  // 石碣「花果山福地 水帘洞洞天」（原文）
  oRR(ctx, cx - 132, by - 470, 264, 44, 5, '#12160F', '#C6C2A6', 2.6);
  ctx.fillStyle = '#EDE8D0';
  ctx.font = `700 17px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('花果山福地 水帘洞洞天', cx, by - 448);

  // 水雾 + 彩虹弧
  ctx.save();
  ctx.globalAlpha = 0.28 + Math.sin(t * 1.6) * 0.08;
  for (let k = 0; k < 4; k++) {
    ctx.strokeStyle = ['#FF9A9A', '#FFD86A', '#A8E6A0', '#9AD8FF'][k];
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx - 160, by, 210 + k * 7, -Math.PI * 0.34, -Math.PI * 0.02);
    ctx.stroke();
  }
  ctx.restore();
  // 水潭
  ctx.fillStyle = 'rgba(120,200,230,0.9)';
  ctx.beginPath(); ctx.ellipse(cx, by - 6, 130, 22, 0, 0, TAU); ctx.fill();
  for (let i = 0; i < 8; i++) {
    const ph = (t * 0.7 + i * 0.125) % 1;
    ctx.strokeStyle = `rgba(255,255,255,${0.42 * (1 - ph)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(cx, by - 6, 30 + ph * 110, 6 + ph * 16, 0, 0, TAU);
    ctx.stroke();
  }
  // 金光
  const gl = ctx.createRadialGradient(cx, by - 260, 20, cx, by - 260, 340);
  gl.addColorStop(0, `rgba(255,244,200,${0.26 + Math.sin(t * 2) * 0.07})`);
  gl.addColorStop(1, 'rgba(255,224,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 360, by - 600, 720, 640);
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.4 + i * 0.055) % 1;
    sparkle(ctx, cx - 150 + (i * 59) % 300, by - 40 - ph * 340, 2.6 + (i % 3), i % 2 ? '#FFF8D0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'waterfall') {
    HG.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  HG.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawWaterfallGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：八戒跪请 ---------------- */
function sceneAsk(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E3454');
  g.addColorStop(0.34, '#4A7CA0');
  g.addColorStop(0.68, '#C8DCB0');
  g.addColorStop(1, '#22301E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 山岩
  ctx.fillStyle = 'rgba(38,52,42,0.9)';
  ctx.beginPath();
  ctx.moveTo(0, 360);
  ctx.quadraticCurveTo(240, 240, 500, 350);
  ctx.quadraticCurveTo(740, 250, W, 356);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  // 瀑布（近景，右侧）
  const fg = ctx.createLinearGradient(0, 0, 0, 400);
  fg.addColorStop(0, 'rgba(246,252,255,0.95)');
  fg.addColorStop(1, 'rgba(200,232,250,0.6)');
  ctx.fillStyle = fg;
  ctx.save();     // clip 必须包在 save/restore 里，否则整幕都被裁掉
  ctx.beginPath();
  ctx.moveTo(806, 0); ctx.lineTo(996, 0); ctx.lineTo(996, 420); ctx.lineTo(806, 420);
  ctx.closePath(); ctx.clip();
  ctx.fillRect(806, 0, 190, 420);
  for (let i = 0; i < 24; i++) {
    const lx = 812 + (i * 8) % 178;
    const off = (t * 320 + i * 41) % 420;
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(lx, off); ctx.lineTo(lx + 2, off + 40); ctx.stroke();
  }
  ctx.restore();
  // 地面
  ctx.fillStyle = '#2A3824';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3C5030';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 悟空（中，坐着吃桃、背对着，不理会）
  ctx.save();
  ctx.translate(560, 486);
  ctx.rotate(0.1);
  ctx.scale(2.7, 2.7);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };
  drawMonkeyBody(ctx, pm, t);      // 朝右：背对着八戒
  ctx.restore();
  // 手里的桃
  ctx.save();
  ctx.translate(624, 408 + Math.sin(t * 1.4) * 3);
  ctx.fillStyle = '#FF8A98';
  ctx.beginPath(); ctx.arc(0, 0, 16, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#B03048'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#4AA35E';
  ctx.beginPath(); ctx.ellipse(4, -16, 10, 5, 0.4, 0, TAU); ctx.fill();
  // 咬痕（啃过的桃）
  ctx.fillStyle = 'rgba(255,246,236,0.95)';
  ctx.beginPath(); ctx.arc(-6, 2, 7, 0, TAU); ctx.fill();
  ctx.restore();
  // 斜靠在旁的棒
  ctx.save();
  ctx.translate(640, 466);
  ctx.rotate(-0.14);
  ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(70, 0); ctx.stroke();
  ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 5.4;
  ctx.beginPath(); ctx.moveTo(-68, 0); ctx.lineTo(68, 0); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-76, -7, 12, 14); ctx.fillRect(64, -7, 12, 14);
  ctx.restore();

  // 八戒（左，跪着求）
  ctx.save();
  ctx.translate(296, 492);
  ctx.rotate(0.42);
  ctx.scale(2.5, 2.5);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  ctx.save();
  ctx.translate(310, 468);
  ctx.fillStyle = 'rgba(0,0,0,0.24)';
  ctx.beginPath(); ctx.ellipse(0, 4, 54, 10, 0, 0, TAU); ctx.fill();
  ctx.restore();

  // 八戒的话泡（激将法前先碰一鼻子灰）
  ctx.save();
  ctx.translate(270, 226);
  oRR(ctx, -128, -34, 256, 62, 13, 'rgba(255,252,238,0.94)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(60, 26); ctx.lineTo(86, 48); ctx.lineTo(34, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.94)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('师兄！师父出事了，求你回去！', 0, -4);
  ctx.restore();

  // 猴群小猴（围观，看热闹）
  for (const [mx, ms] of [[672, 1.6], [726, 1.4], [780, 1.5]]) {
    ctx.save();
    ctx.translate(mx, 470); ctx.scale(ms, ms);
    const mk = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
    mk.form = { armor: false, staff: false, cloud: false };
    ctx.scale(-1, 1);
    drawMonkeyBody(ctx, mk, t);
    ctx.restore();
  }

  ctx.restore();

  // 水雾
  const mg = ctx.createLinearGradient(0, 300, 0, H);
  mg.addColorStop(0, 'rgba(220,240,250,0)');
  mg.addColorStop(1, `rgba(210,236,248,${0.24 + Math.sin(t * 1.2) * 0.05})`);
  ctx.fillStyle = mg;
  ctx.fillRect(600, 300, 420, H - 300);
  for (let i = 0; i < 16; i++) {
    const px = (i * 79 + t * (26 + (i % 4) * 10)) % W;
    const py = (i * 97 + t * (24 + (i % 3) * 12)) % (H - 120);
    ctx.fillStyle = 'rgba(255,200,210,0.5)';
    ctx.beginPath(); ctx.ellipse(px, py, 4, 2, t + i, 0, TAU); ctx.fill();
  }
}

/* ---------------- 结局幕：悟空出山 ---------------- */
function sceneReturn(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A2C4E');
  g.addColorStop(0.34, '#4E7EB0');
  g.addColorStop(0.66, '#F0D8A8');
  g.addColorStop(1, '#22301E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远山
  ctx.fillStyle = 'rgba(36,52,56,0.8)';
  ctx.beginPath();
  ctx.moveTo(0, 336);
  ctx.quadraticCurveTo(240, 246, 480, 330);
  ctx.quadraticCurveTo(720, 250, W, 334);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#243022';
  ctx.fillRect(0, 330, W, H - 330);
  ctx.fillStyle = '#36462E';
  ctx.fillRect(0, 330, W, 6);

  ctx.save();
  ctx.translate(0, -74);

  // 筋斗云（悟空 + 八戒同乘）
  const cy = 250 + Math.sin(t * 1.6) * 10;
  ctx.save();
  ctx.translate(470, cy);
  // 云
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  for (const [dx, r] of [[-110, 34], [-50, 44], [20, 48], [90, 38], [150, 28]]) {
    ctx.beginPath(); ctx.arc(dx, 56, r, 0, TAU); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(150,170,210,0.45)'; ctx.lineWidth = 1.8; ctx.stroke();
  // 云尾（速度线）
  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = `rgba(255,255,255,${0.5 - i * 0.1})`;
    ctx.lineWidth = 6 - i;
    ctx.beginPath();
    ctx.moveTo(-150 - i * 40, 66 + i * 8);
    ctx.lineTo(-40 - i * 30, 66 + i * 8);
    ctx.stroke();
  }
  // 悟空（左，驾云）
  ctx.save();
  ctx.translate(-46, 22);
  ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: 0.2, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 八戒（右，抓着云）
  ctx.save();
  ctx.translate(64, 26);
  ctx.scale(2.2, 2.2);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  ctx.restore();

  // 悟空的话泡
  ctx.save();
  ctx.translate(700, 150);
  oRR(ctx, -118, -30, 236, 58, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-46, 26); ctx.lineTo(-70, 48); ctx.lineTo(-22, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 17px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('师父有难，老孙这就去！', 0, -2);
  ctx.restore();

  // 花果山（远处，留在身后）
  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = '#3E5A3E';
  ctx.beginPath();
  ctx.moveTo(60, 330);
  ctx.quadraticCurveTo(180, 210, 320, 330);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(240,250,255,0.7)';
  ctx.fillRect(180, 210, 34, 120);
  ctx.restore();
  // 花瓣（被风吹起）
  for (let i = 0; i < 22; i++) {
    const px = ((i * 71 + t * 60) % (W + 80)) - 40;
    const py = 180 + ((i * 53 + t * 30) % 280);
    ctx.save();
    ctx.translate(px, py); ctx.rotate(t * 2 + i);
    ctx.globalAlpha = 0.6;
    ctx.fillStyle = ['#FFB4C2', '#FFD8E0', '#FFE2A0'][i % 3];
    ctx.beginPath(); ctx.ellipse(0, 0, 5, 2.4, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }

  ctx.restore();

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

export const art = {
  ...HG,
  name: 'qingyuan',
  staticTiles: true,
  drawBackground: drawQingyuanBg,
  drawEntities,
  scenes: {
    ...HG.scenes,
    ask: sceneAsk,
    return: sceneReturn,
  },
};
