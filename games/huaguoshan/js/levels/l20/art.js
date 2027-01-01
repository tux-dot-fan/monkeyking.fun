// ============================================================
//  levels/l20/art.js —— 8-1 · 高老庄（theme: gaolao，基于 town 派生）
//  庄院/晒谷场/红灯笼；终点「高老庄门楼」（goalKind: estate）
//  两幕：高太公诉苦·悟空变翠兰 / 云栈洞收八戒
// ============================================================
import { art as TOWN } from '../l4/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 背景：庄院围墙 + 晒谷架 + 柿子 ---------------- */
function drawGaolaoBg(ctx, t, camX) {
  TOWN.drawBackground(ctx, t, camX);
  // 暖秋村色
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(255,214,150,0.3)');
  g.addColorStop(0.5, 'rgba(230,180,110,0.16)');
  g.addColorStop(1, 'rgba(90,60,30,0.28)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 庄院白墙 + 灰瓦（视差 0.45）
  const wx0 = ((-camX * 0.45) % 1300 + 1300) % 1300 - 200;
  ctx.save();
  ctx.translate(wx0, 0);
  ctx.fillStyle = '#EFE7D6';
  ctx.fillRect(0, 330, 760, 150);
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.strokeRect(0, 330, 760, 150);
  ctx.fillStyle = '#5A5A66';
  ctx.fillRect(-20, 312, 800, 22);
  ctx.strokeStyle = '#3A3A44'; ctx.lineWidth = 2;
  ctx.strokeRect(-20, 312, 800, 22);
  // 瓦当
  for (let i = 0; i < 26; i++) {
    ctx.beginPath(); ctx.arc(6 + i * 30, 334, 6, 0, Math.PI); ctx.fillStyle = '#6E6E7A'; ctx.fill();
  }
  // 墙头草
  for (let i = 0; i < 8; i++) {
    ctx.strokeStyle = 'rgba(120,150,80,0.8)'; ctx.lineWidth = 2.4;
    const bx = 40 + i * 96;
    const sway = Math.sin(t * 1.6 + i) * 5;
    ctx.beginPath(); ctx.moveTo(bx, 312); ctx.quadraticCurveTo(bx + sway * 0.5, 298, bx + sway, 286); ctx.stroke();
  }
  // 柿子树（墙内探出，橙果）
  for (const tx2 of [180, 560]) {
    ctx.strokeStyle = '#4A3222'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(tx2, 330); ctx.quadraticCurveTo(tx2 - 14, 250, tx2 + 6, 200); ctx.stroke();
    for (const [dx, dy, r, col] of [[-40, 200, 34, '#C87A2A'], [34, 186, 36, '#E0A03A'], [0, 162, 38, '#D88A2E']]) {
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(tx2 + dx, dy, r, 0, TAU); ctx.fill();
    }
    for (let k = 0; k < 5; k++) {
      const fx = tx2 - 50 + k * 24, fy = 196 + (k % 2) * 22;
      ctx.fillStyle = '#F0782A';
      ctx.beginPath(); ctx.arc(fx, fy, 7, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#8A4210'; ctx.lineWidth = 1.4; ctx.stroke();
    }
  }
  ctx.restore();

  // 晒谷架（近景，挂玉米串/辣椒串，轻微摇）
  for (const ax of [130, 880]) {
    const sway = Math.sin(t * 1.2 + ax) * 3;
    ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(ax, 470); ctx.lineTo(ax, 392); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ax - 44, 400); ctx.lineTo(ax + 44, 400); ctx.stroke();
    // 玉米 / 辣椒
    for (let i = -1; i <= 1; i++) {
      const px = ax + i * 30;
      for (let k = 0; k < 3; k++) {
        ctx.save();
        ctx.translate(px + sway * (0.4 + k * 0.2), 404 + k * 16);
        ctx.rotate(Math.sin(t * 1.8 + i + k) * 0.06);
        ctx.fillStyle = i === 0 ? '#E8C040' : '#D8342C';
        ctx.beginPath(); ctx.ellipse(0, 8, 6.4, 11, 0, 0, TAU); ctx.fill();
        ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.restore();
      }
    }
  }
  // 空中的落叶/鸡毛
  for (let i = 0; i < 12; i++) {
    const px = ((i * 151 - camX * 0.8 + Math.sin(t * 0.8 + i) * 30) % (W + 80) + W + 80) % (W + 80) - 40;
    const py = ((i * 97 + t * (22 + (i % 4) * 8)) % (H + 30)) - 15;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(t * 1.4 + i);
    ctx.globalAlpha = 0.6;
    ctx.fillStyle = i % 2 ? '#E8C040' : '#D87A2A';
    ctx.beginPath(); ctx.ellipse(0, 0, 4.6, 2.2, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 终点：高老庄门楼（goalKind: estate） ---------------- */
function drawEstateGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 340 || x + w < -340) return;
  const cx = x + w / 2, by = y + h;

  ctx.save();
  // 院墙 + 门楼
  ctx.fillStyle = '#EFE7D6';
  ctx.fillRect(cx - 170, by - 150, 340, 150);
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.strokeRect(cx - 170, by - 150, 340, 150);
  // 门楼（高出墙头）
  ctx.fillStyle = '#F4EDDC';
  ctx.fillRect(cx - 78, by - 218, 156, 218);
  ctx.strokeRect(cx - 78, by - 218, 156, 218);
  // 重檐顶
  for (const [dy, ww] of [[0, 128], [-42, 100]]) {
    ctx.fillStyle = '#5A5A66';
    ctx.beginPath();
    ctx.moveTo(cx - ww, by - 214 + dy);
    ctx.quadraticCurveTo(cx, by - 268 + dy, cx + ww, by - 214 + dy);
    ctx.lineTo(cx + ww - 14, by - 200 + dy);
    ctx.lineTo(cx - ww + 14, by - 200 + dy);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#2E2E38'; ctx.lineWidth = 2; ctx.stroke();
  }
  // 匾「高老庄」
  oRR(ctx, cx - 62, by - 186, 124, 38, 4, '#2A1E1A', '#E8C45A', 2.6);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('高 老 庄', cx, by - 166);
  // 朱红大门 + 门环
  ctx.fillStyle = '#9A2E28';
  ctx.fillRect(cx - 44, by - 128, 42, 128);
  ctx.fillRect(cx + 2, by - 128, 42, 128);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
  ctx.strokeRect(cx - 44, by - 128, 42, 128);
  ctx.strokeRect(cx + 2, by - 128, 42, 128);
  for (const dx of [-14, 14]) {
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx + dx, by - 66, 8, 0, TAU); ctx.stroke();
  }
  // 门钉
  ctx.fillStyle = '#E8C45A';
  for (const gx of [cx - 34, cx - 14, cx + 12, cx + 32]) {
    for (let r = 0; r < 3; r++) { ctx.beginPath(); ctx.arc(gx, by - 112 + r * 24, 2.6, 0, TAU); ctx.fill(); }
  }
  // 红灯笼 ×2（门上）
  for (const sd of [-1, 1]) {
    const lx = cx + sd * 66, ly = by - 196 + Math.sin(t * 1.8 + sd) * 3;
    ctx.strokeStyle = 'rgba(80,50,30,0.7)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(lx, by - 200); ctx.lineTo(lx, ly - 14); ctx.stroke();
    const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, 36);
    lg.addColorStop(0, 'rgba(255,222,150,0.9)');
    lg.addColorStop(0.5, 'rgba(255,120,70,0.5)');
    lg.addColorStop(1, 'rgba(200,60,40,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(lx, ly, 36, 0, TAU); ctx.fill();
    ctx.fillStyle = '#D8342C';
    ctx.beginPath(); ctx.ellipse(lx, ly, 14, 18, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#F2CE6E';
    ctx.fillRect(lx - 6, ly - 21, 12, 4);
    ctx.fillRect(lx - 6, ly + 16, 12, 4);
  }
  // 双喜字（择婿的喜气）
  ctx.save();
  ctx.translate(cx, by - 60);
  ctx.rotate(-0.02);
  ctx.fillStyle = 'rgba(216,52,44,0.85)';
  ctx.font = `800 34px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('囍', 0, 0);
  ctx.restore();
  // 石狮（门两侧）
  for (const sd of [-1, 1]) {
    const lx = cx + sd * 104;
    ctx.fillStyle = '#9A9A9A';
    ctx.beginPath();
    ctx.ellipse(lx, by - 22, 14, 20, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(lx, by - 44, 12, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#6E6E6E';
    ctx.fillRect(lx - 16, by - 8, 32, 8);
    // 眼
    ctx.fillStyle = '#2E2E2E';
    ctx.beginPath(); ctx.arc(lx - 4, by - 46, 1.8, 0, TAU); ctx.arc(lx + 4, by - 46, 1.8, 0, TAU); ctx.fill();
  }
  ctx.restore();

  // 暖光
  const gl = ctx.createRadialGradient(cx, by - 180, 10, cx, by - 180, 250);
  gl.addColorStop(0, `rgba(255,232,170,${0.3 + Math.sin(t * 2) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,200,120,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 270, by - 400, 540, 440);
}

function drawEntities(ctx, world, t) {
  const estate = world.level && world.level.goalKind === 'estate';
  if (!estate) { TOWN.drawEntities(ctx, world, t); return; }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  TOWN.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 340 || e.x > cam + W + 340) continue;
    drawEstateGoal(ctx, e, t, cam);
  }
}

/* ---------------- 配角：高太公（老者）/ 高翠兰 ---------------- */
function drawGaotai(ctx, x, y, t, s = 2.3, sad = true) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.5) * 0.6);
  // 员外服（青紫绸 + 金边）
  const rg = ctx.createLinearGradient(-12, -44, 12, 0);
  rg.addColorStop(0, '#4A5E8A'); rg.addColorStop(1, '#2A3452');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-13, 0); ctx.quadraticCurveTo(-15, -34, -7, -44);
  ctx.lineTo(7, -44); ctx.quadraticCurveTo(15, -34, 13, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-8, -42); ctx.quadraticCurveTo(0, -30, 8, -42); ctx.stroke();
  oRR(ctx, -13, -22, 26, 5, 2, '#C8A050', INK, 1.0);
  // 头（白须白眉）
  sph(ctx, 0, -54, 9.4, 9.8, '#FFE9D2', '#F2C8A6', '#C89670', INK, 1.4);
  ctx.fillStyle = '#F2F2F2';
  ctx.beginPath();
  ctx.moveTo(-6, 6); ctx.quadraticCurveTo(0, 24, 6, 6); ctx.quadraticCurveTo(0, 12, -6, 6);
  ctx.fill();
  ctx.strokeStyle = '#F2F2F2'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-8, -3); ctx.quadraticCurveTo(-4, -6, -1.6, -3.4);
  ctx.moveTo(8, -3); ctx.quadraticCurveTo(4, -6, 1.6, -3.4); ctx.stroke();
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-4, -1, 1.4, 0, TAU); ctx.arc(4, -1, 1.4, 0, TAU); ctx.fill();
  // 员外帽
  ctx.fillStyle = '#2A2A36';
  ctx.beginPath();
  ctx.moveTo(-10, -6); ctx.quadraticCurveTo(0, -20, 10, -6);
  ctx.lineTo(8.4, -3); ctx.lineTo(-8.4, -3); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.arc(0, -18, 2.4, 0, TAU); ctx.fill();
  if (sad) {
    // 抹泪（袖子抬起）
    ctx.strokeStyle = '#4A5E8A'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-9, -30); ctx.quadraticCurveTo(-22, -44, -14, -52); ctx.stroke();
    ctx.fillStyle = '#FFE9D2';
    ctx.beginPath(); ctx.arc(-14, -54, 4, 0, TAU); ctx.fill();
    // 泪
    ctx.fillStyle = '#BFE6FF';
    ctx.beginPath(); ctx.arc(-4.6, 1.6, 1.6, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

function drawCuilan(ctx, x, y, t, s = 2.4) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.6) * 0.6);
  // 罗裙（桃粉）
  const rg = ctx.createLinearGradient(0, -36, 0, 0);
  rg.addColorStop(0, '#F2A0B8'); rg.addColorStop(1, '#C85A80');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-9, 0); ctx.quadraticCurveTo(-15, -24, -5, -36);
  ctx.lineTo(5, -36); ctx.quadraticCurveTo(15, -24, 9, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.stroke();
  // 披帛（轻纱）
  ctx.strokeStyle = '#FFF0F4'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-8, -32); ctx.quadraticCurveTo(0, -22, 8, -32); ctx.stroke();
  // 头（双环髻 + 珠花）
  sph(ctx, 0, -44, 8.6, 8.8, '#FFF0E4', '#F8D8C4', '#DFB8A2', INK, 1.3);
  ctx.fillStyle = '#221C1E';
  ctx.beginPath(); ctx.arc(0, -52, 8.6, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(-8, -54, 4.6, 0, TAU); ctx.arc(8, -54, 4.6, 0, TAU); ctx.fill();
  ctx.fillStyle = '#F2CE6E';
  ctx.beginPath(); ctx.arc(-8, -54, 1.8, 0, TAU); ctx.arc(8, -54, 1.8, 0, TAU); ctx.fill();
  ctx.fillStyle = '#D8342C';
  ctx.beginPath(); ctx.arc(6, -60, 2.4, 0, TAU); ctx.fill();
  // 眼 + 唇 + 泪
  ctx.fillStyle = '#2E2220';
  ctx.beginPath(); ctx.arc(-3.6, -44, 1.5, 0, TAU); ctx.arc(3.6, -44, 1.5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.ellipse(0, -39, 2.2, 1.2, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#BFE6FF';
  ctx.beginPath(); ctx.arc(-4.8, -40, 1.4, 0, TAU); ctx.fill();
  ctx.restore();
}

/* 高翠兰形象（悟空变的）——借芭蕉/女装剪影 */
function drawFakeCuilan(ctx, x, y, t, s = 2.4) {
  drawCuilan(ctx, x, y, t, s);
}

/* ---------------- 序幕：高太公诉苦 ---------------- */
function sceneGaozhuang(ctx, t, prog) {
  // 庄院天井（傍晚暖光）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2E2A4E');
  g.addColorStop(0.36, '#6A4A6A');
  g.addColorStop(0.68, '#E8A45E');
  g.addColorStop(1, '#33241C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 院墙 + 屋檐（背景）
  ctx.fillStyle = 'rgba(40,32,52,0.85)';
  ctx.fillRect(0, 300, W, 180);
  ctx.fillStyle = 'rgba(28,22,38,0.95)';
  ctx.fillRect(60, 210, 260, 90);
  ctx.beginPath();
  ctx.moveTo(30, 214); ctx.quadraticCurveTo(190, 150, 350, 214);
  ctx.lineTo(330, 232); ctx.lineTo(50, 232); ctx.closePath(); ctx.fill();

  // 地面
  ctx.fillStyle = '#3A2A20';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#523A2A';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 红灯笼（檐下两盏）
  for (const lx of [140, 320]) {
    const ly = 250 + Math.sin(t * 1.8 + lx) * 4;
    const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, 70);
    lg.addColorStop(0, `rgba(255,222,150,${0.85})`);
    lg.addColorStop(0.45, 'rgba(255,130,70,0.4)');
    lg.addColorStop(1, 'rgba(200,60,40,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(lx, ly, 70, 0, TAU); ctx.fill();
    ctx.fillStyle = '#D8342C';
    ctx.beginPath(); ctx.ellipse(lx, ly, 16, 21, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 1.8; ctx.stroke();
  }

  // 高太公（左，抹泪诉苦）
  drawGaotai(ctx, 250, 470, t, 2.6, true);

  // 悟空（中，拱手自荐）
  ctx.save();
  ctx.translate(470, 470);
  ctx.scale(2.6, 2.6);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };   // 拱手自荐，不持棒
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 高翠兰（右，被妖怪缠得愁眉）
  drawCuilan(ctx, 700, 470, t, 2.6);

  // 远处「云栈洞」方向（右上角黑影 + 风）
  ctx.save();
  ctx.globalAlpha = 0.7;
  ctx.fillStyle = '#1E1A2A';
  ctx.beginPath();
  ctx.moveTo(820, 470);
  ctx.quadraticCurveTo(880, 300, 950, 470);
  ctx.closePath(); ctx.fill();
  // 洞口
  ctx.fillStyle = '#0A0810';
  ctx.beginPath();
  ctx.ellipse(884, 440, 26, 34, 0, 0, TAU);
  ctx.fill();
  // 洞口云气（云栈洞的云）
  ctx.fillStyle = 'rgba(200,210,235,0.35)';
  for (const [dx, dy, r] of [[-44, 400, 22], [-8, 384, 26], [30, 398, 20]]) {
    ctx.beginPath(); ctx.arc(884 + dx, dy + Math.sin(t * 1.4 + dx) * 4, r, 0, TAU); ctx.fill();
  }
  ctx.restore();
  // 黑风
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.4 + i * 0.33) % 1;
    ctx.strokeStyle = `rgba(60,50,80,${0.4 * (1 - ph)})`;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(840 + i * 20, 420);
    ctx.quadraticCurveTo(760 - ph * 80, 380 + Math.sin(t * 3 + i) * 20, 660 - ph * 120, 430);
    ctx.stroke();
  }

  ctx.restore();

  // 落叶
  for (let i = 0; i < 18; i++) {
    const x = (i * 71 + t * (24 + (i % 4) * 10)) % (W + 60) - 30;
    const y = (i * 103 + t * (34 + (i % 3) * 14)) % (H + 40) - 20;
    ctx.save();
    ctx.translate(x, y); ctx.rotate(t * 2 + i);
    ctx.globalAlpha = 0.7;
    ctx.fillStyle = i % 2 ? '#E8C040' : '#D87A2A';
    ctx.beginPath(); ctx.ellipse(0, 0, 5.2, 2.6, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

/* ---------------- 结局幕：云栈洞收八戒 ---------------- */
function sceneSubdue(ctx, t, prog) {
  // 云栈洞外（夜，火光）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#141428');
  g.addColorStop(0.4, '#3A2E4E');
  g.addColorStop(0.72, '#8A5A44');
  g.addColorStop(1, '#1E1614');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 洞口岩壁（左）
  ctx.fillStyle = '#241E2A';
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(300, 0);
  ctx.quadraticCurveTo(240, 200, 290, 400);
  ctx.lineTo(330, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 洞口
  ctx.fillStyle = '#07060C';
  ctx.beginPath();
  ctx.ellipse(150, 360, 110, 130, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = '#3A3450'; ctx.lineWidth = 4; ctx.stroke();
  // 洞内火光
  const fg = ctx.createRadialGradient(150, 380, 10, 150, 380, 130);
  fg.addColorStop(0, `rgba(255,170,80,${0.6 + Math.sin(t * 4) * 0.14})`);
  fg.addColorStop(1, 'rgba(255,120,50,0)');
  ctx.fillStyle = fg;
  ctx.beginPath(); ctx.ellipse(150, 380, 110, 120, 0, 0, TAU); ctx.fill();
  // 匾「云栈洞」
  oRR(ctx, 84, 196, 132, 34, 4, '#120E18', '#6E8EA8', 2.2);
  ctx.fillStyle = '#BFE0F2';
  ctx.font = `700 18px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('云 栈 洞', 150, 213);

  // 地面
  ctx.fillStyle = '#1E1820';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2E2832';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 八戒（中，掷耙跪拜，钉耙落地）
  ctx.save();
  ctx.translate(560, 470);
  ctx.scale(2.9, 2.9);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true;          // 钉耙已落地（下绘），不在手里重复一支
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 落地/斜靠的九齿钉耙（耙齿向下插进土里）
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath(); ctx.ellipse(716, 470, 34, 8, 0, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(700, 462);
  ctx.rotate(1.15);
  ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 40); ctx.lineTo(0, -46); ctx.stroke();
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 4.4;
  ctx.beginPath(); ctx.moveTo(0, 38); ctx.lineTo(0, -45); ctx.stroke();
  oRR(ctx, -22, -62, 44, 10, 3, '#C8CEDC', INK, 1.6);
  ctx.fillStyle = '#E4ECF6';
  for (let i = -4; i <= 4; i++) {
    const tx = i * 5;
    ctx.beginPath();
    ctx.moveTo(tx - 1.8, -62); ctx.lineTo(tx - 1.6, -76); ctx.lineTo(tx, -80); ctx.lineTo(tx + 1.6, -76); ctx.lineTo(tx + 1.8, -62);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 0.9; ctx.stroke();
  }
  ctx.restore();
  ctx.restore();

  // 悟空（右，收棒而立）
  ctx.save();
  ctx.translate(880, 470);
  ctx.scale(2.7, 2.7);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 唐僧（左前，伸手接纳，笑）
  ctx.save();
  ctx.translate(360, 470);
  ctx.scale(2.7, 2.7);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 拜师的礼光（八戒周身青光 → 天蓬元帅的星辉）
  const kg = ctx.createRadialGradient(560, 360, 16, 560, 360, 190);
  kg.addColorStop(0, `rgba(180,220,255,${0.26 + Math.sin(t * 2) * 0.08})`);
  kg.addColorStop(1, 'rgba(150,200,255,0)');
  ctx.fillStyle = kg;
  ctx.fillRect(380, 170, 360, 380);

  ctx.restore();

  // 火星 + 星屑
  for (let i = 0; i < 26; i++) {
    const ph = (t * 0.36 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, 30 + ((i * 149) % (W - 60)) + Math.sin(t + i) * 10, 16 + ph * 330, 2.4 + (i % 3), i % 2 ? '#FFE8A0' : '#CFE9FF');
    ctx.restore();
  }
}

export const art = {
  ...TOWN,
  name: 'gaolao',
  staticTiles: true,
  drawBackground: drawGaolaoBg,
  drawEntities,
  scenes: {
    ...TOWN.scenes,
    gaozhuang: sceneGaozhuang,
    subdue: sceneSubdue,
  },
};
