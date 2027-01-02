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
import { getLang } from '../../i18n.js';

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
/* 名牌 / 气泡 */
function namePlate20(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(30,20,26,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble20(ctx, x, y, lines2, tailX, tailUp) {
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
  ctx.strokeStyle = 'rgba(130,80,40,0.75)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  if (tailUp) {
    ctx.beginPath();
    ctx.moveTo(tx - 9, -h / 2 + 1); ctx.lineTo(tx + 5, -h / 2 - 22); ctx.lineTo(tx + 13, -h / 2 + 1);
    ctx.closePath(); ctx.fillStyle = 'rgba(255,251,240,0.94)'; ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
    ctx.closePath(); ctx.fillStyle = 'rgba(255,251,240,0.94)'; ctx.fill();
  }
  ctx.fillStyle = '#5A2E10';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 门楼 / 庄院围墙 */
function drawEstateWall(ctx, t) {
  // 围墙
  ctx.fillStyle = '#4A3A44';
  ctx.fillRect(0, 340, W, 110);
  ctx.fillStyle = '#5A4650';
  ctx.fillRect(0, 334, W, 10);
  // 瓦顶
  ctx.fillStyle = '#3A2C3A';
  for (let i = 0; i < 26; i++) {
    ctx.beginPath();
    ctx.arc(20 + i * 40, 336, 18, Math.PI, 0);
    ctx.fill();
  }
  // 门楼（左中）
  ctx.save();
  ctx.translate(392, 336);
  ctx.scale(0.92, 0.92);
  ctx.fillStyle = '#7A2E2A';
  ctx.fillRect(-92, -84, 184, 84);
  ctx.fillStyle = '#4A1E1C';
  ctx.beginPath();
  ctx.moveTo(-34, 0); ctx.lineTo(-34, -52); ctx.quadraticCurveTo(0, -78, 34, -52); ctx.lineTo(34, 0);
  ctx.closePath(); ctx.fill();
  // 门钉
  ctx.fillStyle = '#E8C45A';
  for (let r = 0; r < 3; r++) for (let c2 = 0; c2 < 2; c2++) {
    ctx.beginPath(); ctx.arc(-10 + c2 * 20, -30 - r * 18, 3, 0, TAU); ctx.fill();
  }
  // 屋檐
  ctx.beginPath();
  ctx.moveTo(-116, -84); ctx.quadraticCurveTo(-84, -110, -56, -112);
  ctx.lineTo(56, -112); ctx.quadraticCurveTo(84, -110, 116, -84);
  ctx.closePath();
  const rg2 = ctx.createLinearGradient(0, -112, 0, -84);
  rg2.addColorStop(0, '#5E5468'); rg2.addColorStop(1, '#332C3E');
  ctx.fillStyle = rg2; ctx.fill();
  ctx.strokeStyle = 'rgba(20,14,24,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  // 匾「高老庄」
  oRR(ctx, -50, -78, 100, 26, 4, '#1E1626', '#E8C45A', 1.8);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '高老庄' : 'GAO VILLAGE', 0, -64);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  // 灯笼 2
  for (const lx of [276, 500]) {
    ctx.save();
    ctx.translate(lx, 268 + Math.sin(t * 1.6) * 3);
    ctx.strokeStyle = '#3A2C2A'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(0, -12); ctx.stroke();
    ctx.fillStyle = '#D8423A';
    ctx.beginPath(); ctx.ellipse(0, 0, 12, 15, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#F2D480'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = '#F2D480';
    ctx.fillRect(-7, 14, 14, 4);
    ctx.restore();
  }
}

/* 后院小楼（翠兰被锁） */
function drawBackHouse(ctx, t) {
  ctx.save();
  ctx.translate(856, 424);
  // 台基
  ctx.fillStyle = '#4A3A44';
  ctx.fillRect(-118, -12, 236, 14);
  // 墙
  ctx.fillStyle = '#6A5660';
  ctx.fillRect(-106, -132, 212, 122);
  // 二层（楼）
  ctx.fillStyle = '#7A6470';
  ctx.fillRect(-78, -206, 156, 74);
  ctx.beginPath();
  ctx.moveTo(-96, -206); ctx.quadraticCurveTo(-60, -238, -30, -244);
  ctx.lineTo(30, -244); ctx.quadraticCurveTo(60, -238, 96, -206);
  ctx.closePath();
  const rg4 = ctx.createLinearGradient(0, -244, 0, -206);
  rg4.addColorStop(0, '#5E5468'); rg4.addColorStop(1, '#332C3E');
  ctx.fillStyle = rg4; ctx.fill();
  ctx.strokeStyle = 'rgba(20,14,24,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#2A1E28';
  ctx.fillRect(-24, -190, 48, 34);
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, -190); ctx.lineTo(0, -156); ctx.moveTo(-24, -173); ctx.lineTo(24, -173); ctx.stroke();
  // 窗（栏杆 + 铁锁）
  ctx.fillStyle = '#2A1E28';
  ctx.fillRect(-62, -108, 124, 78);
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 5;
  for (let i = 0; i <= 4; i++) {
    const wx2 = -62 + i * 31;
    ctx.beginPath(); ctx.moveTo(wx2, -108); ctx.lineTo(wx2, -30); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(-62, -70); ctx.lineTo(62, -70); ctx.stroke();
  // 屋顶
  ctx.beginPath();
  ctx.moveTo(-128, -132); ctx.quadraticCurveTo(-90, -168, -50, -172);
  ctx.lineTo(50, -172); ctx.quadraticCurveTo(90, -168, 128, -132);
  ctx.closePath();
  const rg3 = ctx.createLinearGradient(0, -172, 0, -132);
  rg3.addColorStop(0, '#5E5468'); rg3.addColorStop(1, '#332C3E');
  ctx.fillStyle = rg3; ctx.fill();
  ctx.strokeStyle = 'rgba(20,14,24,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  // 大铁锁（窗上）
  ctx.save();
  ctx.translate(0, -66);
  ctx.fillStyle = '#8A94A6';
  ctx.fillRect(-14, -8, 28, 22);
  ctx.strokeStyle = '#4A5462'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, -8, 10, Math.PI, TAU); ctx.stroke();
  ctx.fillStyle = '#3A4250';
  ctx.beginPath(); ctx.arc(0, 2, 3.6, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.restore();
  // 窗后的翠兰（人被锁）
  drawCuilan(ctx, 856, 424 - 40, t, 1.5);
}

/* 飞沙走石（旋风 + 石块） */
function drawSandSwirl(ctx, t, cx, cy, w, h) {
  ctx.save();
  for (let k = 0; k < 4; k++) {
    ctx.strokeStyle = `rgba(216,196,166,${0.5 - k * 0.08})`;
    ctx.lineWidth = 6 - k;
    ctx.beginPath();
    for (let i = 0; i <= 12; i++) {
      const u = i / 12;
      const ang = u * Math.PI * 2 + t * 1.6 + k * 0.6;
      const rx = w * (0.36 + u * 0.2), ry = h * (0.3 + u * 0.1);
      const px = cx + Math.cos(ang) * rx * (1 - k * 0.1);
      const py = cy + Math.sin(ang) * ry + u * h * 0.2 - k * 8;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.stroke();
  }
  // 沙粒
  for (let i = 0; i < 16; i++) {
    const ang2 = t * 2.6 + i * 0.42;
    ctx.fillStyle = 'rgba(232,212,176,0.85)';
    ctx.beginPath();
    ctx.arc(cx + Math.cos(ang2) * w * 0.34, cy + Math.sin(ang2 * 1.3) * h * 0.3, 2.2, 0, TAU);
    ctx.fill();
  }
  // 石块
  for (let i = 0; i < 7; i++) {
    const ang = t * 2.1 + i * 0.9;
    const rx = w * 0.3 * Math.cos(ang);
    const ry = h * 0.24 * Math.sin(ang * 1.2);
    ctx.save();
    ctx.translate(cx + rx, cy + ry);
    ctx.rotate(ang * 1.5 + i);
    oRR(ctx, -7, -5, 14, 10, 3, '#7A6A5C', 'rgba(30,20,14,0.8)', 1.2);
    ctx.restore();
  }
  ctx.restore();
}

function sceneGaozhuang(ctx, t, prog) {
  /* ---- 黄昏天幕（三格连环画布局） ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2E2A52');
  g.addColorStop(0.42, '#7A4A62');
  g.addColorStop(0.72, '#E89A62');
  g.addColorStop(1, '#33241C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 落日
  const sg = ctx.createRadialGradient(760, 220, 10, 760, 220, 160);
  sg.addColorStop(0, 'rgba(255,236,170,0.9)');
  sg.addColorStop(0.4, 'rgba(255,190,110,0.5)');
  sg.addColorStop(1, 'rgba(255,150,70,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(600, 60, 340, 340);
  // 远山
  ctx.fillStyle = 'rgba(78,62,96,0.55)';
  ctx.beginPath();
  ctx.moveTo(-20, 424); ctx.quadraticCurveTo(140, 300, 300, 372);
  ctx.quadraticCurveTo(430, 316, 560, 384); ctx.quadraticCurveTo(700, 320, 860, 380);
  ctx.quadraticCurveTo(950, 340, 1044, 400); ctx.lineTo(1044, 440); ctx.lineTo(-20, 440);
  ctx.closePath(); ctx.fill();

  /* ---- 地面 ---- */
  ctx.fillStyle = '#3A2A22';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = 'rgba(200,160,110,0.35)';
  ctx.fillRect(0, 424, W, 4);

  /* ---- 高老庄院墙 + 门楼（贯穿整幅底景） ---- */
  drawEstateWall(ctx, t);

  /* ---- 右：后院小楼（翠兰被锁） ---- */
  drawBackHouse(ctx, t);
  namePlate20(ctx, 856, 178, '后院 · 翠兰被锁', 'DAUGHTER LOCKED UP', 13);
  bubble20(ctx, 930, 250, getLang() === 'zh' ? ['放我出去…'] : 'Let me out…', 884);

  /* ---- 中：八戒现原形（长嘴大耳 + 飞沙走石 + 米缸） ---- */
  drawSandSwirl(ctx, t, 566, 316, 190, 150);
  ctx.save();
  ctx.translate(566, 448);
  ctx.scale(1.95, 1.95);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' }; pb.blink = 0;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate20(ctx, 566, 296, '长嘴大耳的呆子', 'LONG-SNOUTED FOOL', 13);
  // 米缸（一顿三五斗米）
  ctx.save();
  ctx.translate(676, 424);
  const jg2 = ctx.createLinearGradient(-30, -70, 30, 0);
  jg2.addColorStop(0, '#8A6A4A'); jg2.addColorStop(1, '#4E3826');
  ctx.fillStyle = jg2;
  ctx.beginPath();
  ctx.moveTo(-30, 0); ctx.quadraticCurveTo(-38, -40, -26, -66);
  ctx.lineTo(26, -66); ctx.quadraticCurveTo(38, -40, 30, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 米堆
  ctx.fillStyle = '#F6EFDC';
  ctx.beginPath(); ctx.ellipse(0, -66, 26, 10, 0, Math.PI, TAU); ctx.fill();
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.arc(-16 + i * 8, -70 - (i % 2) * 4, 3, 0, TAU); ctx.fill();
  }
  ctx.restore();
  namePlate20(ctx, 676, 338, '一顿三五斗米', 'EATS 3-5 PECKS', 12);

  /* ---- 左：高太公（哭诉）+ 唐僧 + 悟空 ---- */
  ctx.save();
  ctx.translate(76, 424);
  drawGaotai(ctx, 0, 0, t, 2.3, true);
  ctx.restore();
  namePlate20(ctx, 76, 286, '高太公', 'OLD GAO', 13);
  ctx.save();
  ctx.translate(172, 428);
  ctx.scale(1.7, 1.7);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate20(ctx, 172, 300, '唐僧', 'TANG MONK', 13);
  ctx.save();
  ctx.translate(262, 430);
  ctx.scale(1.85, 1.85);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate20(ctx, 262, 302, '孙悟空', 'SUN WUKONG', 13);
  // 太公气泡（诉苦）
  bubble20(ctx, 178, 206, getLang() === 'zh'
    ? ['三年前招个女婿，初时俊俏，', '如今变作长嘴大耳呆子，', '把翠兰锁在后院！']
    : ['Three years ago a fine son-in-law —', 'now a long-snouted fool who', 'has locked Cuilan in the yard!'], 120);
  // 悟空气泡（自告奋勇）
  bubble20(ctx, 356, 210, getLang() === 'zh'
    ? ['太公放心，', '老孙今夜替你捉了这厮！']
    : ['Rest easy, sir —', 'I shall catch him tonight!'], 286);

  /* ---- 变化云（悟空 → 翠兰 的变化预告） ---- */
  ctx.save();
  ctx.globalAlpha = 0.85;
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.5 + i * 0.33) % 1;
    ctx.fillStyle = `rgba(255,250,236,${(1 - ph) * 0.5})`;
    ctx.beginPath();
    ctx.arc(300 + Math.sin(ph * 5 + i) * 16, 392 - ph * 40, 16 + ph * 12, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
  namePlate20(ctx, 380, 336, '变作翠兰模样 · 坐房中等他', 'TRANSFORMED INTO CUILAN', 12);

  /* ---- 落叶 ---- */
  for (let i = 0; i < 16; i++) {
    const x = (i * 67 + t * (26 + (i % 4) * 12)) % (W + 60) - 30;
    const y = (i * 101 + t * (34 + (i % 3) * 14)) % (H + 40) - 20;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(t * 2 + i);
    ctx.globalAlpha = 0.7;
    ctx.fillStyle = i % 3 === 0 ? '#E8642E' : i % 3 === 1 ? '#F2A03A' : '#C8362E';
    ctx.beginPath(); ctx.ellipse(0, 0, 5.5, 2.8, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

function clamp01(v) { return Math.max(0, Math.min(1, v)); }

function sceneSubdue(ctx, t, prog) {
  /* ---- 夜色（云栈洞外） ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A1E3C');
  g.addColorStop(0.42, '#33325C');
  g.addColorStop(0.72, '#6A4A5E');
  g.addColorStop(1, '#241C22');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 44; i++) {
    ctx.globalAlpha = 0.3 + 0.5 * Math.abs(Math.sin(t * 0.8 + i));
    ctx.fillStyle = '#FFF3D0';
    ctx.fillRect((i * 181) % W, 80 + (i * 73) % 200, 2, 2);
  }
  ctx.globalAlpha = 1;
  // 月
  ctx.fillStyle = 'rgba(230,240,255,0.88)';
  ctx.beginPath(); ctx.arc(120, 226, 30, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(30,32,60,0.75)';
  ctx.beginPath(); ctx.arc(132, 216, 26, 0, TAU); ctx.fill();

  /* ---- 远山 ---- */
  ctx.fillStyle = 'rgba(40,42,74,0.7)';
  ctx.beginPath();
  ctx.moveTo(-20, 424); ctx.quadraticCurveTo(160, 300, 340, 380);
  ctx.quadraticCurveTo(520, 300, 700, 384); ctx.quadraticCurveTo(900, 316, 1044, 392);
  ctx.lineTo(1044, 440); ctx.lineTo(-20, 440); ctx.closePath(); ctx.fill();

  /* ---- 地面 ---- */
  ctx.fillStyle = '#2A2026';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = 'rgba(190,160,120,0.3)';
  ctx.fillRect(0, 424, W, 4);

  /* ---- 云栈洞（岩山 + 洞口 + 匾） ---- */
  ctx.save();
  const rg = ctx.createLinearGradient(0, 180, 0, 430);
  rg.addColorStop(0, '#5A5468'); rg.addColorStop(1, '#2E2A3A');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(700, 430);
  ctx.quadraticCurveTo(700, 300, 780, 258);
  ctx.quadraticCurveTo(840, 232, 902, 250);
  ctx.quadraticCurveTo(986, 282, 1010, 430);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 洞口
  ctx.fillStyle = '#14101A';
  ctx.beginPath();
  ctx.moveTo(820, 430);
  ctx.quadraticCurveTo(818, 330, 872, 320);
  ctx.quadraticCurveTo(926, 330, 924, 430);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(220,210,230,0.35)'; ctx.lineWidth = 3; ctx.stroke();
  // 洞内一点幽蓝光
  ctx.fillStyle = `rgba(90,150,200,${0.16 + Math.sin(t * 2) * 0.06})`;
  ctx.beginPath(); ctx.ellipse(872, 400, 40, 30, 0, 0, TAU); ctx.fill();
  // 匾「云栈洞」（挂在洞口上方）
  oRR(ctx, 812, 268, 120, 34, 5, '#1A1626', '#8ED8E8', 2);
  ctx.fillStyle = '#DFF6FF';
  ctx.font = `700 17px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '云栈洞' : 'CLOUD CAVE', 872, 285);
  // 藤蔓
  ctx.strokeStyle = 'rgba(110,170,120,0.8)'; ctx.lineWidth = 3;
  for (const vx of [760, 800, 950]) {
    ctx.beginPath(); ctx.moveTo(vx, 250);
    ctx.bezierCurveTo(vx + 10, 280, vx - 8, 310, vx + 4, 336);
    ctx.stroke();
  }
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 左：悟空追来，举棒打 ---- */
  ctx.save();
  // 金箍棒（斜举，先画在身后）
  ctx.save();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(96, 400); ctx.lineTo(196, 286); ctx.stroke();
  ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(88, 409); ctx.lineTo(100, 395); ctx.moveTo(192, 291); ctx.lineTo(204, 277); ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.translate(120, 398);
  ctx.scale(2.0, 2.0);
  const pm = pose({ animT: t, onGround: true, attackT: (t * 1.1) % 1, forceAng: -0.5 });
  pm.form = { armor: true, staff: true, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate20(ctx, 120, 272, '孙悟空', 'SUN WUKONG', 13);
  // 棒风（打击弧）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = `rgba(255,234,170,${0.4 + Math.sin(t * 6) * 0.2})`;
  ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(150, 370, 96, -0.9, 0.2); ctx.stroke();
  ctx.restore();
  bubble20(ctx, 250, 206, getLang() === 'zh' ? ['往哪里走！吃老孙一棒！'] : 'Nowhere to run — taste my staff!', 150);

  /* ---- 中：八戒（先化风逃，后跪倒） ---- */
  const kneel = clamp01((t - 1.1) / 1.0);
  if (kneel < 0.6) {
    // 化风逃走：小旋风 + 猪头虚影
    ctx.save();
    ctx.globalAlpha = (1 - kneel / 0.6) * 0.85;
    for (let k = 0; k < 3; k++) {
      ctx.strokeStyle = `rgba(214,204,226,${0.5 - k * 0.12})`;
      ctx.lineWidth = 6 - k;
      ctx.beginPath();
      for (let i = 0; i <= 12; i++) {
        const u = i / 12;
        const ang = u * Math.PI * 2 + t * 2 + k * 0.7;
        const px = 470 + Math.cos(ang) * (70 + k * 10) * (1 - u * 0.3);
        const py = 360 + Math.sin(ang) * 54 + u * 40;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.stroke();
    }
    ctx.restore();
  }
  // 八戒（跪倒/纳头便拜 —— 身体压低、头垂）
  ctx.save();
  const bow = kneel * 0.5;
  ctx.translate(520, 400);
  ctx.scale(1.95, 1.95 * (1 - bow * 0.22));
  ctx.rotate(-0.06 * kneel);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' }; pb.blink = 0;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate20(ctx, 520, 262, '猪刚鬣 → 猪八戒', 'ZHU GANGLE → BAJIE', 13);
  // 跪拜的尘
  if (kneel > 0.6) {
    for (let i = 0; i < 3; i++) {
      const ph = (t * 0.9 + i * 0.33) % 1;
      ctx.save();
      ctx.globalAlpha = (1 - ph) * 0.45;
      ctx.strokeStyle = '#E0D4C0'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(520, 388, 30 + ph * 70 + i * 16, Math.PI, 0); ctx.stroke();
      ctx.restore();
    }
  }
  bubble20(ctx, 612, 196, getLang() === 'zh'
    ? ['我本是天蓬元帅，错投猪胎；', '观音菩萨已受我戒，', '叫我在此等取经人！']
    : ['I was Marshal Tianpeng, reborn', 'in a pig\'s womb; Guanyin gave me', 'precepts — I wait for the pilgrim!'], 560);

  /* ---- 右：唐僧（合掌，起法名） ---- */
  ctx.save();
  ctx.translate(792, 402);
  ctx.scale(1.9, 1.9);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate20(ctx, 792, 264, '唐僧', 'TANG MONK', 13);
  // 法名卷轴 / 牌
  ctx.save();
  ctx.translate(700, 268);
  oRR(ctx, -74, -16, 148, 32, 5, 'rgba(255,248,226,0.95)', '#B8742E', 2.2);
  ctx.fillStyle = '#8A2A12';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '法名：猪八戒' : 'NAMED: BAJIE', 0, 1);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  bubble20(ctx, 866, 200, getLang() === 'zh'
    ? ['你既愿皈依，', '就与你起个法名，', '叫做猪八戒。']
    : ['Since you take refuge,', 'your dharma-name is', 'Bajie — "the Eight Precepts."'], 836);

  /* ---- 钉耙（只有一把，靠在八戒身侧地上）---- */
  ctx.save();
  ctx.translate(440, 396);
  ctx.rotate(0.34);
  ctx.strokeStyle = '#5E4126'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -104); ctx.stroke();
  ctx.fillStyle = '#C8D2E0';
  ctx.fillRect(-30, -120, 60, 18);
  for (let i = 0; i < 9; i++) ctx.fillRect(-28 + i * 7, -106, 4, 12);
  ctx.strokeStyle = 'rgba(40,44,56,0.9)'; ctx.lineWidth = 1.4; ctx.strokeRect(-30, -120, 60, 18);
  ctx.restore();
  namePlate20(ctx, 392, 288, '九齿钉耙', 'NINE-TOOTH RAKE', 12);

  /* ---- 星子/落叶 ---- */
  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.1) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.7;
    sparkle(ctx, 60 + ((i * 149) % (W - 120)) + Math.sin(t + i) * 12, 200 + ph * 210, 2.2 + (i % 3), '#FFF2C0');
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
