// ============================================================
//  levels/l27/art.js —— 28-1 · 黑松林（theme: heisong，基于 mountain 派生）
//  碗子山黑松林：暗绿松涛、阴风；终点「波月洞」（goalKind: mooncave）
//  两幕：黑松林迷路 / 波月洞被擒
// ============================================================
import { art as MT } from '../l1/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 背景：黑松林 ---------------- */
function drawHeisongBg(ctx, t, camX) {
  MT.drawBackground(ctx, t, camX);
  // 墨绿压暗
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(16,34,30,0.72)');
  g.addColorStop(0.45, 'rgba(24,46,38,0.6)');
  g.addColorStop(1, 'rgba(10,18,14,0.72)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 两排松树剪影（近 0.85 / 远 0.45）
  for (let pass = 0; pass < 2; pass++) {
    const par = pass === 0 ? 0.45 : 0.85;
    const sc = pass === 0 ? 0.7 : 1.05;
    const col = pass === 0 ? 'rgba(14,30,24,0.75)' : 'rgba(8,22,18,0.92)';
    for (let i = 0; i < 14; i++) {
      const px = ((i * 152 - camX * par) % (W + 400) + W + 400) % (W + 400) - 200;
      const sway = Math.sin(t * 0.8 + i * 0.7) * 3;
      ctx.save();
      ctx.translate(px, 0);
      ctx.scale(sc, sc);
      // 树干
      ctx.fillStyle = col;
      ctx.fillRect(-9, 250, 18, 320);
      // 层叠松冠（三角层）
      for (let k = 0; k < 4; k++) {
        const yy = 130 + k * 60;
        const ww = 90 - k * 14;
        ctx.beginPath();
        ctx.moveTo(sway * (k + 1) * 0.4, yy);
        ctx.quadraticCurveTo(-ww * 0.6, yy + 54, -ww, yy + 74);
        ctx.lineTo(ww, yy + 74);
        ctx.quadraticCurveTo(ww * 0.6, yy + 54, sway * (k + 1) * 0.4, yy);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }
  // 林间雾带
  for (let i = 0; i < 3; i++) {
    const fy = 330 + i * 46;
    ctx.fillStyle = `rgba(180,210,196,${0.1 + Math.sin(t * 0.9 + i) * 0.03})`;
    ctx.fillRect(0, fy, W, 30);
  }
  // 松针飘落
  for (let i = 0; i < 22; i++) {
    const px = ((i * 131 - camX * 0.7 + Math.sin(t * 1.1 + i) * 20) % (W + 60) + W + 60) % (W + 60) - 30;
    const py = ((i * 67 + t * (24 + (i % 4) * 10)) % (H + 20)) - 10;
    ctx.save();
    ctx.translate(px, py); ctx.rotate(t * 1.8 + i);
    ctx.globalAlpha = 0.6;
    ctx.strokeStyle = '#2E5A44'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(5, 0); ctx.stroke();
    ctx.restore();
  }
}

/* ---------------- 终点：波月洞（goalKind: mooncave） ---------------- */
function drawMoonCaveGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 400 || x + w < -400) return;
  const cx = x + w / 2, by = y + h;

  // 圆月（波月洞的月）
  const mx = cx - 200, my = by - 330;
  const mg = ctx.createRadialGradient(mx, my, 10, mx, my, 150);
  mg.addColorStop(0, 'rgba(236,246,255,0.95)');
  mg.addColorStop(0.32, 'rgba(200,224,250,0.34)');
  mg.addColorStop(1, 'rgba(180,210,250,0)');
  ctx.fillStyle = mg;
  ctx.fillRect(mx - 170, my - 170, 340, 340);
  ctx.fillStyle = '#F2F8FF';
  ctx.beginPath(); ctx.arc(mx, my, 46, 0, TAU); ctx.fill();
  // 月光被松枝切割（几片斜影）
  ctx.strokeStyle = 'rgba(10,22,18,0.55)'; ctx.lineWidth = 10;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(mx - 60 + i * 40, my - 90);
    ctx.quadraticCurveTo(mx - 30 + i * 30, my - 30, mx - 70 + i * 40, my + 20);
    ctx.stroke();
  }

  // 山体（碗子山）
  const rg = ctx.createLinearGradient(0, by - 420, 0, by);
  rg.addColorStop(0, '#3E4A46'); rg.addColorStop(0.6, '#26302C'); rg.addColorStop(1, '#141A18');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(cx - 250, by);
  ctx.quadraticCurveTo(cx - 170, by - 250, cx - 20, by - 400);
  ctx.quadraticCurveTo(cx + 140, by - 270, cx + 240, by);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();

  // 洞口 + 洞内幽红光（黄袍怪在里面）
  ctx.fillStyle = '#06080A';
  ctx.beginPath();
  ctx.ellipse(cx + 10, by - 110, 74, 96, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = '#33403A'; ctx.lineWidth = 7; ctx.stroke();
  const ig = ctx.createRadialGradient(cx + 10, by - 100, 6, cx + 10, by - 100, 100);
  ig.addColorStop(0, `rgba(255,170,90,${0.34 + Math.sin(t * 2) * 0.1})`);
  ig.addColorStop(1, 'rgba(255,140,60,0)');
  ctx.fillStyle = ig;
  ctx.beginPath(); ctx.ellipse(cx + 10, by - 100, 70, 92, 0, 0, TAU); ctx.fill();
  // 洞内两点黄光（妖眼）
  ctx.save();
  ctx.globalAlpha = 0.55 + Math.sin(t * 2.6) * 0.3;
  ctx.fillStyle = '#FFD84A';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(cx + 10 + sd * 15, by - 124, 5.4, 3.4, 0, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  // 洞门石框 + 匾「波月洞」
  oRR(ctx, cx - 70, by - 250, 148, 42, 5, '#111713', '#8AA0A8', 2.6);
  ctx.fillStyle = '#CFE6F0';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('波 月 洞', cx + 4, by - 229);
  // 门口石阶
  ctx.fillStyle = '#2E3833';
  for (let i = 0; i < 3; i++) {
    ctx.fillRect(cx - 60 - i * 12, by - 16 + i * 6, 140 + i * 24, 7);
  }
  // 洞旁枯松
  ctx.strokeStyle = '#12201A'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx - 170, by - 6); ctx.quadraticCurveTo(cx - 160, by - 130, cx - 130, by - 200); ctx.stroke();
  for (let k = 0; k < 3; k++) {
    ctx.beginPath();
    ctx.moveTo(cx - 148 + k * 6, by - 150 - k * 26);
    ctx.lineTo(cx - 190 + k * 22, by - 170 - k * 30);
    ctx.stroke();
  }

  // 冷雾 + 星屑
  const gl = ctx.createRadialGradient(cx, by - 180, 20, cx, by - 180, 320);
  gl.addColorStop(0, `rgba(180,220,230,${0.14 + Math.sin(t * 2) * 0.05})`);
  gl.addColorStop(1, 'rgba(160,210,230,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 360, by - 520, 720, 560);
  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.4 + i * 0.071) % 1;
    sparkle(ctx, cx - 140 + (i * 47) % 280, by - 30 - ph * 280, 2.2 + (i % 3), i % 2 ? '#DCF4FF' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'mooncave') {
    MT.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  MT.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 400 || e.x > cam + W + 400) continue;
    drawMoonCaveGoal(ctx, e, t, cam);
  }
}

/* ---------------- 配角：黄袍怪（奎木狼） ---------------- */
export function drawHuangpao(ctx, x, y, t, s = 2.8, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.6) * 1.2);
  // 黄袍（明黄 + 蓝缘 + 金甲片）
  const rg = ctx.createLinearGradient(-18, -56, 18, 0);
  rg.addColorStop(0, '#E8C23A'); rg.addColorStop(0.55, '#C89A20'); rg.addColorStop(1, '#8A6210');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-19, 0); ctx.quadraticCurveTo(-22, -40, -10, -56);
  ctx.lineTo(10, -56); ctx.quadraticCurveTo(22, -40, 19, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 蓝缘 + 金腰带
  ctx.strokeStyle = '#2E4E8A'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(-11, -54); ctx.quadraticCurveTo(0, -40, 11, -54); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-20, -26, 40, 7);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.strokeRect(-20, -26, 40, 7);
  // 头（青靛脸 —— 原著「青靛脸」）
  sph(ctx, 0, -66, 11.4, 11.8, '#7E9AC0', '#5C7BA8', '#42608A', INK, 1.6);
  // 红须（烈焰般）
  ctx.fillStyle = '#C8362E';
  ctx.beginPath();
  ctx.moveTo(-10, -60); ctx.quadraticCurveTo(-12, -40, 0, -30);
  ctx.quadraticCurveTo(12, -40, 10, -60);
  ctx.quadraticCurveTo(0, -56, -10, -60);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,20,16,0.6)'; ctx.lineWidth = 1.1; ctx.stroke();
  // 獠牙
  ctx.fillStyle = '#FFFDF2';
  ctx.beginPath();
  ctx.moveTo(-5.4, -54); ctx.lineTo(-4, -60); ctx.lineTo(-2.6, -54); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(2.6, -54); ctx.lineTo(4, -60); ctx.lineTo(5.4, -54); ctx.closePath(); ctx.fill();
  // 金冠 + 雉翎
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath();
  ctx.moveTo(-12, -76); ctx.quadraticCurveTo(0, -96, 12, -76);
  ctx.lineTo(9, -72); ctx.lineTo(-9, -72); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#C8362E';
  ctx.beginPath(); ctx.arc(0, -84, 3.2, 0, TAU); ctx.fill();
  // 两根长翎
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 7, -86);
    ctx.quadraticCurveTo(sd * (30 + Math.sin(t * 1.4 + sd) * 6), -132, sd * (54 + Math.sin(t * 1.4 + sd) * 8), -120);
    ctx.stroke();
  }
  // 眼（凶光）
  ctx.fillStyle = '#FFE066';
  ctx.beginPath();
  ctx.ellipse(-4.4, -68, 2.8, 2.2, 0, 0, TAU);
  ctx.ellipse(4.4, -68, 2.8, 2.2, 0, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#7A1A12';
  ctx.beginPath();
  ctx.arc(-4.4, -68, 1.2, 0, TAU); ctx.arc(4.4, -68, 1.2, 0, TAU);
  ctx.fill();
  // 钢刀
  ctx.save();
  ctx.translate(22, -30);
  ctx.rotate(0.16 + Math.sin(t * 1.5) * 0.05);
  ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, -64); ctx.stroke();
  ctx.strokeStyle = '#B8C4D2'; ctx.lineWidth = 4.2;
  ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(0, -62); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-4, -70, 8, 8);
  ctx.restore();
  ctx.restore();
}

/* 熟睡的八戒/沙僧（趴地） */
export function drawSleeper(ctx, x, y, t, body = 'bajie', s = 2.2) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.12);
  ctx.scale(s, s);
  const p = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  p.hero = { body };
  p.noSword = true;
  p.blink = 0.2;
  drawHeroBody(ctx, p, t);
  ctx.restore();
  // Zzz
  ctx.save();
  ctx.fillStyle = 'rgba(226,240,255,0.9)';
  ctx.font = `700 20px ${FONT}`;
  ctx.textAlign = 'center';
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.6 + i * 0.33) % 1;
    ctx.globalAlpha = 0.9 * (1 - ph);
    ctx.fillText('z', x + 18 + i * 14, y - 46 - ph * 40 - i * 12);
  }
  ctx.restore();
}

/* 名牌 / 气泡 */
function namePlate27(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(16,24,20,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble27(ctx, x, y, lines2, tailX, fs) {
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
  ctx.fillStyle = 'rgba(255,251,240,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(130,90,40,0.78)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,251,240,0.94)'; ctx.fill();
  ctx.fillStyle = '#2A1A0C';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 松林底景（夜） */
function forestBg27(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0E1A18');
  g.addColorStop(0.4, '#1E2E28');
  g.addColorStop(0.72, '#2E4038');
  g.addColorStop(1, '#0C1411');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 月
  const mg = ctx.createRadialGradient(820, 196, 8, 820, 196, 130);
  mg.addColorStop(0, 'rgba(226,240,255,0.85)');
  mg.addColorStop(0.3, 'rgba(190,220,250,0.24)');
  mg.addColorStop(1, 'rgba(170,210,250,0)');
  ctx.fillStyle = mg;
  ctx.fillRect(680, 56, 280, 280);
  ctx.fillStyle = '#EAF4FF';
  ctx.beginPath(); ctx.arc(820, 196, 32, 0, TAU); ctx.fill();
  // 松树（三层）
  for (let pass = 0; pass < 3; pass++) {
    const col = ['rgba(12,26,22,0.55)', 'rgba(8,20,17,0.78)', 'rgba(4,12,10,0.94)'][pass];
    const cnt = pass === 2 ? 5 : 8;
    for (let i = 0; i < cnt; i++) {
      const px = pass === 2 ? (i < 2 ? 30 + i * 120 : 760 + (i - 2) * 130) : ((i * 190 + pass * 70) % (W + 260)) - 130;
      const sc = 0.62 + pass * 0.22;
      const sway = Math.sin(t * 0.7 + i + pass) * 4;
      ctx.save();
      ctx.translate(px, 196);
      ctx.scale(sc, sc);
      ctx.fillStyle = col;
      ctx.fillRect(-10, 200, 20, 400);
      for (let k = 0; k < 4; k++) {
        const yy = 60 + k * 62;
        const ww = 96 - k * 15;
        ctx.beginPath();
        ctx.moveTo(sway * (k + 1) * 0.4, yy);
        ctx.quadraticCurveTo(-ww * 0.6, yy + 56, -ww, yy + 76);
        ctx.lineTo(ww, yy + 76);
        ctx.quadraticCurveTo(ww * 0.6, yy + 56, sway * (k + 1) * 0.4, yy);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }
  // 地面
  ctx.fillStyle = '#16201B';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#26332B';
  ctx.fillRect(0, 424, W, 5);
  // 松针地纹 + 杂草
  ctx.strokeStyle = 'rgba(60,80,66,0.55)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 22; i++) {
    const gx = 18 + i * 46 + (i % 3) * 9;
    ctx.beginPath();
    ctx.moveTo(gx, 428);
    ctx.quadraticCurveTo(gx + 3, 418, gx + (i % 2 ? 8 : -6), 410 + (i % 3) * 3);
    ctx.stroke();
  }
}

/* ---------------- 序幕：黑松林迷路 ---------------- */
function sceneForest(ctx, t, prog) {
  forestBg27(ctx, t);

  /* ---- 悟空已回花果山（远景，筋斗云留影） ---- */
  ctx.save();
  ctx.globalAlpha = 0.5;
  const cxp = 150 - ((t * 12) % 60);
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = '#E8F2FF';
    ctx.beginPath();
    ctx.ellipse(cxp + i * 17, 208 + Math.sin(t + i) * 3, 15, 8, 0, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
  namePlate27(ctx, 150, 178, '悟空已回花果山', 'WUKONG WENT HOME', 11);

  /* ---- 八戒 / 沙僧 睡在林边 ---- */
  // 干粮袋 + 草窝（他们歇脚的地方）
  ctx.save();
  ctx.fillStyle = 'rgba(20,26,20,0.9)';
  ctx.beginPath(); ctx.ellipse(196, 420, 128, 14, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#C8B078';
  ctx.beginPath(); ctx.ellipse(316, 410, 20, 13, -0.2, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(70,50,20,0.9)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  drawSleeper(ctx, 148, 420, t, 'bajie', 1.55);
  drawSleeper(ctx, 268, 422, t + 0.4, 'sha', 1.5);
  namePlate27(ctx, 148, 320, '猪八戒 · 化斋贪睡', 'BAJIE ASLEEP', 12);
  namePlate27(ctx, 268, 322, '沙僧 · 也睡熟了', 'SHA ASLEEP', 12);
  // 八戒梦里的斋饭
  bubble27(ctx, 108, 258, getLang() === 'zh' ? ['斋饭…真香…'] : ['Mmm… rice…'], 140, 11);

  /* ---- 唐僧（右，独自寻路，手托空钵，惊慌） ---- */
  // 迷路的虚线脚印（打转）
  ctx.save();
  ctx.strokeStyle = 'rgba(255,236,170,0.95)';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.setLineDash([12, 10]);
  ctx.lineDashOffset = -t * 30;
  ctx.beginPath();
  ctx.moveTo(400, 418);
  ctx.quadraticCurveTo(470, 404, 540, 420);
  ctx.quadraticCurveTo(604, 434, 636, 408);
  ctx.quadraticCurveTo(668, 386, 706, 414);
  ctx.quadraticCurveTo(746, 438, 776, 408);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  ctx.save();
  ctx.translate(700, 424);
  ctx.scale(1.86, 1.86);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 手托空钵（紫金钵盂，空的）
  ctx.save();
  ctx.translate(660, 380);
  ctx.rotate(-0.1);
  ctx.fillStyle = '#C8A254';
  ctx.beginPath();
  ctx.moveTo(-16, -8); ctx.quadraticCurveTo(-14, 10, 0, 11);
  ctx.quadraticCurveTo(14, 10, 16, -8);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(50,34,10,0.9)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#7A5A20';
  ctx.beginPath(); ctx.ellipse(0, -8, 16, 5, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(40,26,8,0.9)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();
  namePlate27(ctx, 700, 300, '唐僧 · 独自寻人', 'TANG MONK ALONE', 12);
  bubble27(ctx, 754, 232, getLang() === 'zh'
    ? ['八戒！悟净！', '你们在哪里——']
    : ['Bajie! Wujing!', 'Where are you—'], 710);
  // 惊慌：汗珠 3 颗 + 「！」
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.1 + i * 0.33) % 1;
    ctx.save();
    ctx.globalAlpha = 1 - ph * 0.55;
    ctx.fillStyle = '#BFE8FF';
    ctx.beginPath();
    ctx.ellipse(664 + i * 16, 316 + ph * 26, 3.8, 6.4, 0.3, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(80,150,200,0.8)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.restore();
  }
  ctx.save();
  ctx.globalAlpha = 0.7 + Math.sin(t * 4) * 0.25;
  ctx.fillStyle = '#FFD86A';
  ctx.font = `800 24px ${FONT}`;
  ctx.fillText('!', 748, 336);
  ctx.restore();

  /* ---- 题板：林深山暗 ---- */
  ctx.save();
  ctx.translate(520, 208);
  oRR(ctx, -122, -16, 244, 32, 6, 'rgba(12,20,16,0.86)', '#E8C45A', 1.8);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '林深山暗 · 越走越迷' : 'DEEP WOODS — LOSING THE WAY', 0, 1);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 林间阴风 ---- */
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.55 + i * 0.2) % 1;
    ctx.strokeStyle = `rgba(140,210,190,${0.22 * (1 - ph)})`;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(-100 + ph * 1100, 360 - i * 24);
    ctx.quadraticCurveTo(140 + ph * 1100, 334 - i * 24, 400 + ph * 1100, 352 - i * 24);
    ctx.stroke();
  }

  /* ---- 松针雨 ---- */
  for (let i = 0; i < 24; i++) {
    const px = (i * 61 + t * (26 + (i % 4) * 12)) % W;
    const py = 190 + ((i * 97 + t * (60 + (i % 3) * 24)) % 230);
    ctx.save();
    ctx.translate(px, py); ctx.rotate(t * 2 + i);
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = '#2E5A44'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(5, 0); ctx.stroke();
    ctx.restore();
  }
}

/* ---------------- 结局幕：波月洞逢魔 ---------------- */
function sceneCaptured(ctx, t, prog) {
  /* ---- 洞内 ---- */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0C1218');
  g.addColorStop(0.36, '#1E2A30');
  g.addColorStop(0.68, '#2E3A36');
  g.addColorStop(1, '#0A1210');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 洞壁（岩棱）
  ctx.fillStyle = '#141C1C';
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 240);
  ctx.lineTo(920, 208); ctx.lineTo(840, 250); ctx.lineTo(740, 216);
  ctx.lineTo(620, 252); ctx.lineTo(500, 214); ctx.lineTo(380, 250);
  ctx.lineTo(250, 210); ctx.lineTo(140, 246); ctx.lineTo(0, 212);
  ctx.closePath(); ctx.fill();
  // 地面
  ctx.fillStyle = '#101816';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#1E2A26';
  ctx.fillRect(0, 424, W, 5);

  // 洞外透进来的冷光（洞口在左后）
  const og = ctx.createRadialGradient(120, 300, 10, 120, 300, 190);
  og.addColorStop(0, 'rgba(150,190,220,0.3)');
  og.addColorStop(1, 'rgba(150,190,220,0)');
  ctx.fillStyle = og;
  ctx.beginPath(); ctx.arc(120, 300, 190, 0, TAU); ctx.fill();

  // 火盆（暖光）
  for (const fx of [214, 940]) {
    ctx.fillStyle = '#3A2E20';
    ctx.beginPath();
    ctx.moveTo(fx - 24, 424); ctx.lineTo(fx - 16, 390); ctx.lineTo(fx + 16, 390); ctx.lineTo(fx + 24, 424);
    ctx.closePath(); ctx.fill();
    const fg = ctx.createRadialGradient(fx, 372, 6, fx, 372, 130);
    fg.addColorStop(0, `rgba(255,196,110,${0.66 + Math.sin(t * 5 + fx) * 0.14})`);
    fg.addColorStop(1, 'rgba(255,140,60,0)');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.arc(fx, 372, 130, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFB03A';
    for (let k = 0; k < 3; k++) {
      const hh = 30 + Math.sin(t * 7 + k * 2 + fx) * 9;
      ctx.beginPath();
      ctx.moveTo(fx - 11 + k * 11, 390);
      ctx.quadraticCurveTo(fx - 4 + k * 11, 390 - hh * 0.6, fx + k * 11, 390 - hh);
      ctx.quadraticCurveTo(fx + 6 + k * 11, 390 - hh * 0.5, fx + 11 + k * 11, 390);
      ctx.closePath(); ctx.fill();
    }
  }
  // 洞口（黑拱）
  ctx.save();
  const cg = ctx.createLinearGradient(0, 250, 0, 424);
  cg.addColorStop(0, '#232E36'); cg.addColorStop(1, '#0C1216');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.moveTo(30, 424); ctx.quadraticCurveTo(38, 292, 112, 262);
  ctx.quadraticCurveTo(188, 292, 196, 424);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(8,14,18,0.9)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#080C0E';
  ctx.beginPath();
  ctx.moveTo(66, 424); ctx.quadraticCurveTo(72, 336, 112, 318);
  ctx.quadraticCurveTo(152, 336, 158, 424);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  // 石碣「波月洞」（粗糙石碑，立在洞口前）
  ctx.save();
  ctx.translate(150, 372);
  ctx.rotate(-0.03);
  ctx.fillStyle = '#5A626A';
  ctx.beginPath();
  ctx.moveTo(-24, 52); ctx.lineTo(-22, -44);
  ctx.lineTo(-12, -54); ctx.lineTo(2, -50); ctx.lineTo(14, -56); ctx.lineTo(24, -44);
  ctx.lineTo(24, 52);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(14,20,24,0.95)'; ctx.lineWidth = 2.4; ctx.stroke();
  // 石面裂纹 + 青苔
  ctx.strokeStyle = 'rgba(30,38,44,0.8)'; ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-16, -30); ctx.lineTo(-6, -20); ctx.lineTo(-12, -6);
  ctx.moveTo(16, 12); ctx.lineTo(8, 22);
  ctx.stroke();
  ctx.fillStyle = 'rgba(90,130,90,0.55)';
  ctx.beginPath(); ctx.ellipse(-16, 44, 9, 6, 0.4, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `800 17px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('波', 0, -30);
  ctx.fillText('月', 0, -8);
  ctx.fillText('洞', 0, 14);
  ctx.restore();
  // 石碣基座
  ctx.fillStyle = '#3A4248';
  ctx.beginPath(); ctx.ellipse(150, 424, 34, 8, 0, 0, TAU); ctx.fill();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  namePlate27(ctx, 168, 236, '碗子山 · 波月洞', 'MOON-WAVE CAVE', 12);

  /* ---- 黄袍怪（中右，拿住唐僧） ---- */
  drawHuangpao(ctx, 640, 424, t, 2.3);
  // 钢刀寒光
  ctx.save();
  ctx.globalAlpha = 0.55 + Math.sin(t * 3.6) * 0.25;
  ctx.strokeStyle = '#DFF2FF'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(690, 306); ctx.lineTo(712, 286); ctx.stroke();
  ctx.restore();
  namePlate27(ctx, 508, 300, '黄袍怪 · 青靛脸红须獠牙', 'THE YELLOW-ROBED FIEND', 12);
  bubble27(ctx, 782, 214, getLang() === 'zh'
    ? ['什么取经和尚！', '拿下，绑进洞去！']
    : ['A pilgrim monk, eh?', 'Seize him and bind him!'], 668);

  /* ---- 唐僧（左，被绳索捆住、惊） ---- */
  ctx.save();
  ctx.translate(392, 424);
  ctx.scale(1.86, 1.86);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 绳索（三道，绕身）
  ctx.strokeStyle = '#E0C070'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const yy of [346, 366, 388]) {
    ctx.beginPath();
    ctx.moveTo(366, yy); ctx.quadraticCurveTo(392, yy + 10, 418, yy);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(90,70,20,0.7)'; ctx.lineWidth = 1.4;
  for (const yy of [346, 366, 388]) {
    ctx.beginPath();
    ctx.moveTo(366, yy - 3); ctx.quadraticCurveTo(392, yy + 7, 418, yy - 3);
    ctx.stroke();
  }
  namePlate27(ctx, 392, 302, '唐僧', 'TANG MONK', 13);
  bubble27(ctx, 372, 232, getLang() === 'zh'
    ? ['贫僧是东土取经的和尚！', '不是妖怪！']
    : ['I am a monk from Tang, come', 'for the scriptures — no demon!'], 396);

  /* ---- 小妖 2 个（持矛，壮声势） ---- */
  for (const [hx, hs] of [[812, 1.22], [900, 1.12]]) {
    ctx.save();
    ctx.translate(hx, 424);
    ctx.scale(hs, hs);
    // 身
    ctx.fillStyle = '#546C4C';
    ctx.beginPath();
    ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-18, -34, -8, -46);
    ctx.lineTo(8, -46); ctx.quadraticCurveTo(18, -34, 14, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
    // 头（兽面）
    ctx.fillStyle = '#8AA46E';
    ctx.beginPath(); ctx.arc(0, -56, 12, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
    // 角
    ctx.strokeStyle = '#D8CEA8'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-7, -64); ctx.lineTo(-12, -76);
    ctx.moveTo(7, -64); ctx.lineTo(12, -76);
    ctx.stroke();
    // 眼
    ctx.fillStyle = '#FFE066';
    ctx.beginPath();
    ctx.arc(-4.4, -58, 2, 0, TAU); ctx.arc(4.4, -58, 2, 0, TAU); ctx.fill();
    // 矛（斜指唐僧方向）
    ctx.save();
    ctx.translate(-18, -20);
    ctx.rotate(0.28);
    ctx.strokeStyle = '#A89060'; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 26); ctx.lineTo(0, -52); ctx.stroke();
    ctx.fillStyle = '#E0EAF4';
    ctx.beginPath(); ctx.moveTo(0, -66); ctx.lineTo(7, -50); ctx.lineTo(-7, -50); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(40,50,60,0.9)'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.restore();
    ctx.restore();
  }
  namePlate27(ctx, 856, 332, '洞中小妖', 'CAVE IMPS', 11);

  /* ---- 火星 + 冷雾 ---- */
  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.5 + i * 0.045) % 1;
    ctx.fillStyle = `rgba(255,190,110,${0.5 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(100 + (i * 83) % (W - 120), 380 - ph * 190, 2 + (i % 3), 0, TAU);
    ctx.fill();
  }
}

export const art = {
  ...MT,
  name: 'heisong',
  staticTiles: true,
  drawBackground: drawHeisongBg,
  drawEntities,
  scenes: {
    ...MT.scenes,
    forest: sceneForest,
    captured: sceneCaptured,
  },
};
