// ============================================================
//  levels/l53/art.js —— 47-1 · 通天河（theme: tongtian，基于 l45 heishui 派生）
//  第47回：师徒夜阻通天河，陈家庄年年献童男童女与灵感大王
//  终点「陈家庄 · 灵感大王庙」（goalKind: village）
//  两幕：老者诉苦 / 变童男童女
// ============================================================
import { art as HS } from '../l45/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 背景：通天河畔（暮色大河 + 村舍） ---------------- */
function drawTongtianBg(ctx, t, camX) {
  HS.drawBackground(ctx, t, camX);
  // 暮色（暖紫）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(40,36,68,0.78)');
  g.addColorStop(0.45, 'rgba(84,60,66,0.62)');
  g.addColorStop(1, 'rgba(18,16,18,0.84)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 远岸（大河对岸一线）
  ctx.fillStyle = 'rgba(30,34,42,0.9)';
  ctx.fillRect(0, 330, W, 40);
  // 大河（下半幅，暖灰水面）
  const wg = ctx.createLinearGradient(0, 366, 0, 600);
  wg.addColorStop(0, 'rgba(96,104,110,0.9)');
  wg.addColorStop(1, 'rgba(30,36,40,0.96)');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 366, W, H - 366);
  // 水纹
  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = `rgba(200,214,222,${0.14 + (i % 2) * 0.06})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 26) {
      const yy = 400 + i * 34 + Math.sin((x + camX * 0.5) * 0.028 + t * 1.5 + i) * 8;
      if (x === -20) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // 村舍（木屋，视差 0.55）
  const ox = ((-camX * 0.55) % 900 + 900) % 900 - 180;
  ctx.save();
  ctx.translate(ox, 0);
  for (let i = 0; i < 3; i++) {
    const hx = 60 + i * 240;
    ctx.fillStyle = '#5A4A38';
    ctx.fillRect(hx, 330, 130, 90);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.strokeRect(hx, 330, 130, 90);
    // 屋瓦
    ctx.fillStyle = '#3A3A40';
    ctx.beginPath();
    ctx.moveTo(hx - 16, 330); ctx.quadraticCurveTo(hx + 65, 280, hx + 146, 330);
    ctx.closePath(); ctx.fill();
    // 窗（灯）
    ctx.fillStyle = `rgba(255,206,120,${0.5 + Math.sin(t * 1.6 + i) * 0.1})`;
    ctx.fillRect(hx + 20, 356, 34, 30);
    ctx.fillStyle = '#2A1E16';
    ctx.fillRect(hx + 78, 358, 36, 56);
  }
  ctx.restore();
  // 灯笼串（陈家挂的）
  for (let i = 0; i < 5; i++) {
    const px = ((i * 211 - camX * 0.7) % (W + 200) + W + 200) % (W + 200) - 100;
    const sway = Math.sin(t * 1.2 + i) * 7;
    ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px + sway, 70); ctx.stroke();
    const lg = ctx.createRadialGradient(px + sway, 98, 4, px + sway, 98, 96);
    lg.addColorStop(0, `rgba(255,206,120,${0.48 + Math.sin(t * 2 + i) * 0.1})`);
    lg.addColorStop(1, 'rgba(255,180,80,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(px + sway, 98, 96, 0, TAU); ctx.fill();
    ctx.fillStyle = '#C8362E';
    ctx.beginPath(); ctx.ellipse(px + sway, 98, 15, 21, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2; ctx.stroke();
  }
}

/* ---------------- 灵感大王庙（小小一座河神庙） ---------------- */
export function drawShrine(ctx, cx, by, t, s = 1) {
  ctx.save();
  ctx.translate(cx, by); ctx.scale(s, s);
  // 台基
  ctx.fillStyle = '#4A4038';
  ctx.fillRect(-120, -26, 240, 26);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.strokeRect(-120, -26, 240, 26);
  // 庙身
  ctx.fillStyle = '#6A5A48';
  ctx.fillRect(-90, -150, 180, 126);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(-90, -150, 180, 126);
  // 庙门（黑洞洞）
  ctx.fillStyle = '#0E1218';
  ctx.beginPath();
  ctx.moveTo(-44, -26); ctx.lineTo(-44, -104);
  ctx.quadraticCurveTo(0, -146, 44, -104);
  ctx.lineTo(44, -26); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A7A4A'; ctx.lineWidth = 4; ctx.stroke();
  // 屋瓦（重檐）
  ctx.fillStyle = '#3A4450';
  ctx.beginPath();
  ctx.moveTo(-124, -150); ctx.quadraticCurveTo(0, -206, 124, -150);
  ctx.lineTo(96, -136); ctx.lineTo(-96, -136); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  // 匾「灵感大王」
  oRR(ctx, -76, -196, 152, 38, 5, '#12160F', '#C8B882', 2.4);
  ctx.fillStyle = '#E8E0C0';
  ctx.font = `800 19px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('灵感大王', 0, -177);
  // 庙前供桌（童男童女之位）
  ctx.fillStyle = '#6A4A2A';
  ctx.fillRect(-110, -56, 220, 30);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.strokeRect(-110, -56, 220, 30);
  // 供品：两盏小灯 + 果
  for (const dx of [-80, 80]) {
    const lg = ctx.createRadialGradient(dx, -70, 3, dx, -70, 56);
    lg.addColorStop(0, `rgba(255,214,130,${0.6 + Math.sin(t * 3 + dx) * 0.14})`);
    lg.addColorStop(1, 'rgba(255,180,80,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(dx, -70, 56, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFD24A';
    ctx.beginPath(); ctx.ellipse(dx, -70, 5, 8, 0, 0, TAU); ctx.fill();
  }
  for (const [dx, col] of [[-40, '#FF8A98'], [0, '#FFD25A'], [40, '#FFA05A']]) {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(dx, -64, 10, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  }
  ctx.restore();
}

/* ---------------- 终点：陈家庄 · 灵感大王庙（goalKind: village） ---------------- */
function drawVillageGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 庙前灯火光
  const gl = ctx.createRadialGradient(cx, by - 120, 30, cx, by - 120, 340);
  gl.addColorStop(0, `rgba(255,206,120,${0.3 + Math.sin(t * 1.8) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,180,80,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 360, by - 460, 720, 500);

  drawShrine(ctx, cx, by, t, 1.6);
  // 供桌上坐着的两个孩儿影（童男童女）
  for (const [dx, col] of [[-46, '#7AB6C8'], [46, '#E8A0B8']]) {
    ctx.save();
    ctx.translate(cx + dx, by - 96);
    ctx.scale(1.1, 1.1);
    // 小身
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-11, 0); ctx.quadraticCurveTo(-14, -26, -6, -34);
    ctx.lineTo(6, -34); ctx.quadraticCurveTo(14, -26, 11, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
    // 头
    sph(ctx, 0, -42, 8.4, 8.8, '#FFE8D4', '#F8D2B6', '#DCAE90', INK, 1.3);
    ctx.fillStyle = '#221A16';
    ctx.beginPath(); ctx.arc(0, -47, 8.4, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#2E2220';
    ctx.beginPath(); ctx.arc(-3, -42, 1.4, 0, TAU); ctx.arc(3, -42, 1.4, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // 河面（庙前即是通天河）
  ctx.fillStyle = 'rgba(60,70,80,0.85)';
  ctx.beginPath();
  ctx.ellipse(cx, by + 10, 300, 26, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = `rgba(210,220,228,${0.28 + Math.sin(t * 2) * 0.08})`;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(cx, by + 10, 120, 10, 0, 0, TAU); ctx.stroke();

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.4 + i * 0.05) % 1;
    sparkle(ctx, cx - 200 + (i * 53) % 400, by - 40 - ph * 420, 2.6 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'village') {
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
    drawVillageGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：老者诉苦 ---------------- */
/* 名牌 / 气泡 / 题板 */
function namePlate53(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(10,14,20,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble53(ctx, x, y, lines2, tailX, fs, col, stroke) {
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
  ctx.strokeStyle = stroke || 'rgba(96,84,60,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = col || 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#22283A';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function caption53(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(10,12,18,0.86)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 陈老官（白须员外：员外帽 + 长袍 + 拐杖） */
function drawElder53(ctx, x, y, t, s = 1.3) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.3) * 2);
  ctx.scale(s, s);
  // 长袍
  const rg = ctx.createLinearGradient(0, -60, 0, 0);
  rg.addColorStop(0, '#8A6E4A'); rg.addColorStop(1, '#4E3A22');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-18, 0); ctx.quadraticCurveTo(-22, -40, -11, -54);
  ctx.lineTo(11, -54); ctx.quadraticCurveTo(22, -40, 18, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  // 腰带
  ctx.fillStyle = '#2E2A30';
  ctx.fillRect(-18, -22, 36, 6);
  // 袖 + 手（扶杖）
  ctx.strokeStyle = '#8A6E4A'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(10, -44); ctx.quadraticCurveTo(26, -34, 24, -20); ctx.stroke();
  // 拐杖
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(26, 2); ctx.lineTo(30, -62); ctx.stroke();
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(24, -62); ctx.quadraticCurveTo(34, -66, 38, -58); ctx.stroke();
  ctx.fillStyle = '#E8C0A0';
  ctx.beginPath(); ctx.arc(22, -22, 6, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 头
  sph(ctx, 0, -66, 12, 12.6, '#E8D0B6', '#DCC0A4', '#BFA088', INK, 1.5);
  // 白须（长垂）
  ctx.fillStyle = '#EFEFEA';
  ctx.beginPath();
  ctx.moveTo(-11, -60); ctx.quadraticCurveTo(-9, -28, 0, -18);
  ctx.quadraticCurveTo(9, -28, 11, -60);
  ctx.quadraticCurveTo(0, -54, -11, -60); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(150,150,140,0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
  // 白眉 + 愁眼
  ctx.strokeStyle = '#EFEFEA'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-8, -72); ctx.lineTo(-2, -70);
  ctx.moveTo(8, -72); ctx.lineTo(2, -70);
  ctx.stroke();
  ctx.fillStyle = '#2A2018';
  ctx.beginPath(); ctx.arc(-6, -67, 2, 0, TAU); ctx.arc(6, -67, 2, 0, TAU); ctx.fill();
  // 员外帽（方巾 + 金饰）
  ctx.fillStyle = '#2E2A36';
  ctx.beginPath();
  ctx.moveTo(-13, -76); ctx.lineTo(-11, -92); ctx.lineTo(11, -92); ctx.lineTo(13, -76);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(-13, -78); ctx.lineTo(13, -78); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.arc(0, -86, 3.4, 0, TAU); ctx.fill();
  ctx.restore();
}

/* 孩童（哭着的童男童女） */
function drawChild53(ctx, x, y, t, s, kind) {
  const cloth = kind === 'boy' ? '#6AA8C8' : '#E8A0B8';
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 2 + (kind === 'boy' ? 0 : 1)) * 1.5);
  ctx.scale(s, s);
  // 衣服
  ctx.fillStyle = cloth;
  ctx.beginPath();
  ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-15, -26, -7, -34);
  ctx.lineTo(7, -34); ctx.quadraticCurveTo(15, -26, 12, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // 头
  sph(ctx, 0, -46, 11, 11.6, '#FFE2C8', '#F6D2B8', '#DCB098', INK, 1.5);
  // 头发
  ctx.fillStyle = '#2A2226';
  if (kind === 'boy') {
    // 童子髻（两个小揪）
    ctx.beginPath(); ctx.arc(0, -58, 11, Math.PI, 0); ctx.fill();
    ctx.beginPath(); ctx.arc(-9, -64, 5, 0, TAU); ctx.arc(9, -64, 5, 0, TAU); ctx.fill();
  } else {
    // 双丫髻 + 发带
    ctx.beginPath(); ctx.arc(0, -58, 11, Math.PI, 0); ctx.fill();
    ctx.beginPath(); ctx.arc(-12, -62, 6, 0, TAU); ctx.arc(12, -62, 6, 0, TAU); ctx.fill();
    ctx.fillStyle = '#E8506A';
    ctx.beginPath(); ctx.arc(-12, -62, 2.4, 0, TAU); ctx.arc(12, -62, 2.4, 0, TAU); ctx.fill();
  }
  // 哭（闭眼 + 泪 + 张嘴）
  ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-7, -48); ctx.quadraticCurveTo(-4, -45, -1, -48);
  ctx.moveTo(7, -48); ctx.quadraticCurveTo(4, -45, 1, -48);
  ctx.stroke();
  ctx.fillStyle = '#7A3838';
  ctx.beginPath(); ctx.ellipse(0, -40, 4.4, 3.2, 0, 0, TAU); ctx.fill();
  // 泪珠（2 滴，往下落）
  ctx.fillStyle = 'rgba(180,226,250,0.95)';
  for (let i = 0; i < 2; i++) {
    const ph = (t * 1.2 + i * 0.5) % 1;
    ctx.beginPath();
    ctx.ellipse(-4 + i * 8, -42 + ph * 26, 2.6, 4, 0, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

/* 变作童女的八戒（猪脸 + 女童装 + 双髻） */
function drawPigGirl53(ctx, x, y, t, s = 1) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.8) * 1.5);
  ctx.scale(s, s);
  // 女童裙
  const rg = ctx.createLinearGradient(0, -34, 0, 0);
  rg.addColorStop(0, '#F2A8C0'); rg.addColorStop(1, '#D2688A');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-18, -24, -8, -34);
  ctx.lineTo(8, -34); ctx.quadraticCurveTo(18, -24, 15, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  // 裙摆花边
  ctx.fillStyle = '#FFF2E0';
  ctx.beginPath();
  ctx.moveTo(-15, 0); ctx.lineTo(15, 0); ctx.lineTo(13, -6); ctx.lineTo(-13, -6); ctx.closePath(); ctx.fill();
  // 粉猪头
  sph(ctx, 0, -46, 12.6, 13, '#F2B7C6', '#E8A4B6', '#D08898', INK, 1.6);
  // 猪鼻
  ctx.fillStyle = '#E88CA4';
  ctx.beginPath(); ctx.ellipse(0, -42, 5.4, 4, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#7A3A48';
  ctx.beginPath(); ctx.arc(-2, -42, 1.2, 0, TAU); ctx.arc(2, -42, 1.2, 0, TAU); ctx.fill();
  // 大耳（垂）
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#E8A4B6';
    ctx.beginPath();
    ctx.moveTo(sd * 10, -52); ctx.quadraticCurveTo(sd * 22, -50, sd * 18, -38);
    ctx.quadraticCurveTo(sd * 12, -40, sd * 10, -46); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  }
  // 双丫髻 + 粉花
  ctx.fillStyle = '#2A2226';
  ctx.beginPath(); ctx.arc(0, -58, 13, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(-13, -64, 7, 0, TAU); ctx.arc(13, -64, 7, 0, TAU); ctx.fill();
  ctx.fillStyle = '#F26A8A';
  ctx.beginPath(); ctx.arc(-13, -64, 3, 0, TAU); ctx.arc(13, -64, 3, 0, TAU); ctx.fill();
  // 腮红 + 苦着脸
  ctx.fillStyle = 'rgba(232,120,140,0.55)';
  ctx.beginPath(); ctx.arc(-8, -46, 3.4, 0, TAU); ctx.arc(8, -46, 3.4, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-6, -52); ctx.quadraticCurveTo(-3, -50, -1, -52);
  ctx.moveTo(6, -52); ctx.quadraticCurveTo(3, -50, 1, -52);
  ctx.stroke();
  // 委屈嘴
  ctx.strokeStyle = '#7A3A48'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-4, -37); ctx.quadraticCurveTo(0, -34, 4, -37); ctx.stroke();
  ctx.restore();
}

/* 变作童男的悟空（猴脸 + 男童装 + 童子髻） */
function drawMonkeyBoy53(ctx, x, y, t, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: false, staff: false, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  // 童子衣（蓝）盖在身前
  ctx.fillStyle = '#6AA8C8';
  ctx.beginPath();
  ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-17, -30, -8, -40);
  ctx.lineTo(8, -40); ctx.quadraticCurveTo(17, -30, 14, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.fillStyle = '#FFF2E0';
  ctx.fillRect(-13, -8, 26, 6);
  ctx.restore();
}

/* ---------------- 序幕：陈家庄 ---------------- */
function sceneVillage(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A1E30');
  g.addColorStop(0.34, '#3A3A50');
  g.addColorStop(0.7, '#8A6A4A');
  g.addColorStop(1, '#141010');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远村舍（3 间 + 灯火）
  for (let i = 0; i < 3; i++) {
    const hx = 30 + i * 330;
    ctx.fillStyle = '#4A3E30';
    ctx.fillRect(hx, 300, 190, 170);
    ctx.strokeStyle = 'rgba(20,12,8,0.6)'; ctx.lineWidth = 2;
    ctx.strokeRect(hx, 300, 190, 170);
    ctx.fillStyle = '#33343A';
    ctx.beginPath();
    ctx.moveTo(hx - 20, 300); ctx.quadraticCurveTo(hx + 95, 238, hx + 210, 300);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(20,12,8,0.6)'; ctx.lineWidth = 2; ctx.stroke();
    // 窗（暖光）
    ctx.fillStyle = `rgba(255,206,120,${0.55 + Math.sin(t * 1.6 + i) * 0.1})`;
    ctx.fillRect(hx + 34, 330, 46, 40);
    ctx.strokeStyle = '#3A2A18'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(hx + 57, 330); ctx.lineTo(hx + 57, 370);
    ctx.moveTo(hx + 34, 350); ctx.lineTo(hx + 80, 350);
    ctx.stroke();
    // 窗光晕
    const wg2 = ctx.createRadialGradient(hx + 57, 350, 6, hx + 57, 350, 90);
    wg2.addColorStop(0, 'rgba(255,200,120,0.28)');
    wg2.addColorStop(1, 'rgba(255,180,90,0)');
    ctx.fillStyle = wg2;
    ctx.beginPath(); ctx.arc(hx + 57, 350, 90, 0, TAU); ctx.fill();
  }
  // 通天河（远处水带）
  ctx.fillStyle = 'rgba(20,40,60,0.85)';
  ctx.fillRect(0, 446, W, 24);
  ctx.strokeStyle = 'rgba(150,200,230,0.35)'; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 26) {
      const yy = 450 + i * 6 + Math.sin(x * 0.03 + t * 1.4 + i) * 3;
      if (x === -20) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // 地面（提到 442，给人物留亮度）
  ctx.fillStyle = '#241C14';
  ctx.fillRect(0, 442, W, H - 442);
  ctx.fillStyle = '#3A2E20';
  ctx.fillRect(0, 442, W, 5);
  // 舞台底光
  const bl5 = ctx.createLinearGradient(0, 360, 0, 442);
  bl5.addColorStop(0, 'rgba(140,132,150,0)');
  bl5.addColorStop(1, 'rgba(168,158,180,0.3)');
  ctx.fillStyle = bl5;
  ctx.fillRect(0, 360, W, 82);
  // 灯笼（2 盏）
  for (const lx of [150, 900]) {
    ctx.strokeStyle = 'rgba(232,196,90,0.7)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(lx, 200); ctx.lineTo(lx, 250); ctx.stroke();
    // 上下金盖
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(lx - 12, 240, 24, 7);
    ctx.fillRect(lx - 12, 293, 24, 7);
    ctx.fillStyle = '#D8402E';
    ctx.beginPath(); ctx.ellipse(lx, 268, 22, 27, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 3; ctx.stroke();
    // 灯骨 3 道
    ctx.strokeStyle = 'rgba(232,196,90,0.75)'; ctx.lineWidth = 2;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(lx + i * 11, 244); ctx.lineTo(lx + i * 11, 294); ctx.stroke();
    }
    // 流苏
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2.4;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(lx + i * 6, 300);
      ctx.quadraticCurveTo(lx + i * 8 + Math.sin(t * 2 + i) * 3, 316, lx + i * 7, 328);
      ctx.stroke();
    }
    const lg2 = ctx.createRadialGradient(lx, 268, 4, lx, 268, 70);
    lg2.addColorStop(0, `rgba(255,190,120,${0.3 + Math.sin(t * 2 + lx) * 0.08})`);
    lg2.addColorStop(1, 'rgba(255,170,90,0)');
    ctx.fillStyle = lg2;
    ctx.beginPath(); ctx.arc(lx, 268, 70, 0, TAU); ctx.fill();
  }

  /* ---- 陈老官（左，拄杖诉说） ---- */
  const eg = ctx.createRadialGradient(196, 396, 8, 196, 396, 120);
  eg.addColorStop(0, 'rgba(255,236,190,0.62)');
  eg.addColorStop(1, 'rgba(255,216,150,0)');
  ctx.fillStyle = eg;
  ctx.beginPath(); ctx.arc(196, 396, 120, 0, TAU); ctx.fill();
  drawElder53(ctx, 196, 444, t, 1.42);
  namePlate53(ctx, 196, 322, '陈老官 · 庄主', 'OLD CHEN, THE VILLAGE HEAD', 11);
  bubble53(ctx, 214, 220, getLang() === 'zh'
    ? ['这通天河有个灵感大王，', '年年要一对童男童女 —', '今年轮到我家！']
    : ['A “Great King” haunts the Tongtian River —', 'each year a boy and a girl are owed.', 'This year it is my house!'], 196, 10, 'rgba(255,250,236,0.95)');

  /* ---- 两个孩儿（哭了一日） ---- */
  drawChild53(ctx, 388, 444, t, 1.6, 'boy');
  drawChild53(ctx, 464, 444, t, 1.54, 'girl');
  namePlate53(ctx, 426, 366, '童男童女 · 哭了一日', 'THE TWO CHILDREN WEEP', 10);

  /* ---- 唐僧（中右，听了落泪） ---- */
  const tg = ctx.createRadialGradient(624, 396, 8, 624, 396, 120);
  tg.addColorStop(0, 'rgba(255,236,190,0.62)');
  tg.addColorStop(1, 'rgba(255,216,150,0)');
  ctx.fillStyle = tg;
  ctx.beginPath(); ctx.arc(624, 396, 120, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(624, 444);
  ctx.scale(1.42, 1.42);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 泪珠（3 滴）
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.1 + i * 0.33) % 1;
    ctx.fillStyle = `rgba(196,236,255,${0.98 - ph * 0.45})`;
    ctx.beginPath();
    ctx.moveTo(598 + i * 10, 366 + ph * 40);
    ctx.quadraticCurveTo(606 + i * 10, 378 + ph * 40, 598 + i * 10, 382 + ph * 40);
    ctx.quadraticCurveTo(590 + i * 10, 378 + ph * 40, 598 + i * 10, 366 + ph * 40);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(70,130,170,0.85)'; ctx.lineWidth = 1.8; ctx.stroke();
  }
  namePlate53(ctx, 624, 322, '唐僧 · 听了落泪', 'TANG MONK WEEPS', 11);

  /* ---- 悟空（右，转睛想计） ---- */
  const mg = ctx.createRadialGradient(840, 396, 8, 840, 396, 120);
  mg.addColorStop(0, 'rgba(255,236,190,0.66)');
  mg.addColorStop(1, 'rgba(255,216,150,0)');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(840, 396, 120, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(840, 444);
  ctx.scale(1.46, 1.46);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate53(ctx, 840, 322, '孙悟空 · 转睛想计', 'WUKONG THINKS', 11);
  bubble53(ctx, 866, 250, getLang() === 'zh'
    ? ['不妨，我替你送去！']
    : ['Never fear — I will go in your place!'], 840, 11);

  caption53(ctx, 500, '通天河畔陈家庄 · 灵感大王年年要一对童男童女', 'Chen Village by the Tongtian River — each year a boy and girl are owed');

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.062) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 180 + ph * 250, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：变童男童女 ---------------- */
function sceneDisguise(ctx, t, prog) {
  // 结局幕可见带 y∈[189,387]：地面压到 356，所有内容挤进这条带内
  const FLOOR = 356;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#181E2E');
  g.addColorStop(0.36, '#32364A');
  g.addColorStop(0.7, '#7A6250');
  g.addColorStop(1, '#100E10');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 地面
  ctx.fillStyle = '#241C14';
  ctx.fillRect(0, FLOOR, W, H - FLOOR);
  ctx.fillStyle = '#3A2E20';
  ctx.fillRect(0, FLOOR, W, 5);

  /* ---- 灵感大王庙（中，0.58×） ---- */
  drawShrine(ctx, 640, FLOOR, t, 0.58);

  /* ---- 供桌（庙前，童男童女坐其上） ---- */
  ctx.fillStyle = '#6A4A2A';
  ctx.fillRect(536, 330, 208, 26);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
  ctx.strokeRect(536, 330, 208, 26);
  ctx.fillStyle = '#8A2E26';
  ctx.fillRect(548, 336, 184, 14);
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 1.8;
  ctx.strokeRect(548, 336, 184, 14);
  // 桌上供品（果盘 2 + 香炉）
  for (const px of [560, 720]) {
    ctx.fillStyle = '#EDE6D2';
    ctx.beginPath(); ctx.ellipse(px, 330, 20, 6, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#FF8A98';
    ctx.beginPath(); ctx.arc(px - 7, 322, 7, 0, TAU); ctx.arc(px + 7, 322, 7, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = '#8A6A32';
  ctx.beginPath();
  ctx.moveTo(628, 330); ctx.quadraticCurveTo(624, 316, 640, 313);
  ctx.quadraticCurveTo(656, 316, 652, 330); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();

  /* ---- 变作童男的悟空（左）/ 童女的八戒（右） ---- */
  drawMonkeyBoy53(ctx, 588, 330, t, 0.66);
  drawPigGirl53(ctx, 690, 330, t, 0.68);
  namePlate53(ctx, 588, 268, '悟空 · 变童男', 'WUKONG AS THE BOY', 10);
  namePlate53(ctx, 690, 268, '八戒 · 变童女', 'BAJIE AS THE GIRL', 10);

  /* ---- 气泡 ---- */
  bubble53(ctx, 430, 240, getLang() === 'zh'
    ? ['我变童男，你变童女，', '坐等妖怪上钩！']
    : ['I will be the boy, you the girl —', 'and wait for the demon to bite!'], 588, 10);
  bubble53(ctx, 800, 240, getLang() === 'zh'
    ? ['叫老猪扮女孩儿，像么？']
    : ['Me, dressed as a girl — do I look it?'], 690, 10, 'rgba(255,244,248,0.95)', 'rgba(150,80,110,0.8)');

  /* ---- 悟空的笑话（小字名牌：你本就像） ---- */
  namePlate53(ctx, 470, 206, '悟空：你本就像！', 'WUKONG: YOU ALWAYS DID!', 10);

  caption53(ctx, 372, '二人摇身一变，两个孩儿端端正正坐在供桌上，只等妖精上钩', 'Two children sit neat and proper on the offering table, waiting for the demon');

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.34 + i * 0.062) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 195 + ph * 170, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

export const art = {
  ...HS,
  name: 'tongtian',
  staticTiles: true,
  drawBackground: drawTongtianBg,
  drawEntities,
  scenes: {
    ...HS.scenes,
    village: sceneVillage,
    disguise: sceneDisguise,
  },
};
