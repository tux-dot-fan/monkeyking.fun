// ============================================================
//  levels/l47/art.js —— 45-1 · 西海缚鼍龙（theme: xihei，基于 l46 heifu 派生）
//  第43回末：悟空赴西海请龙王，摩昂太子来收鼍龙
//  终点「摩昂缚鼍龙」（goalKind: bind）
//  两幕：西海请兵 / 捆缚鼍龙
// ============================================================
import { art as HF, drawTuolong } from '../l46/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 西海龙王 / 摩昂太子 ---------------- */
function drawSeaDragon(ctx, x, y, t, s = 2.6, royal = true) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, Math.sin(t * 1.3) * 1.2);
  // 龙袍（海蓝 + 金纹）
  const rg = ctx.createLinearGradient(0, -50, 0, 0);
  rg.addColorStop(0, royal ? '#4A9AD8' : '#6AB8C8');
  rg.addColorStop(0.6, royal ? '#2A62A0' : '#3E8898');
  rg.addColorStop(1, royal ? '#12305A' : '#1E4A56');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(-17, 0); ctx.quadraticCurveTo(-20, -36, -9, -48);
  ctx.lineTo(9, -48); ctx.quadraticCurveTo(20, -36, 17, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
  // 龙鳞纹
  ctx.strokeStyle = 'rgba(210,240,255,0.4)'; ctx.lineWidth = 1.4;
  for (let i = 0; i < 3; i++) {
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.arc(-9 + k * 9 + (i % 2) * 4, -12 - i * 11, 4.6, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }
  }
  // 头（龙首）
  sph(ctx, 0, -58, 10.6, 11, '#8ED0E8', '#6AB4D0', '#4A90AC', INK, 1.5);
  // 双角
  for (const sd of [-1, 1]) {
    ctx.fillStyle = '#EAF6FF';
    ctx.beginPath();
    ctx.moveTo(sd * 6, -68); ctx.quadraticCurveTo(sd * 14, -84, sd * 8, -92);
    ctx.quadraticCurveTo(sd * 4, -82, sd * 2, -68);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
  }
  // 长须
  ctx.strokeStyle = '#8ED0E8'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sd * 8, -60);
    ctx.quadraticCurveTo(sd * (22 + Math.sin(t * 1.8 + sd) * 6), -68, sd * (34 + Math.sin(t * 1.8 + sd) * 8), -54);
    ctx.stroke();
  }
  // 眼
  ctx.fillStyle = '#FFF6C0';
  ctx.beginPath(); ctx.ellipse(-4.4, -60, 2.8, 2.2, 0, 0, TAU); ctx.ellipse(4.4, -60, 2.8, 2.2, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#123A4E';
  ctx.beginPath(); ctx.arc(-4.4, -60, 1.2, 0, TAU); ctx.arc(4.4, -60, 1.2, 0, TAU); ctx.fill();
  // 王冠（龙王）/ 束发金冠（太子）
  if (royal) {
    ctx.fillStyle = '#E8C45A';
    ctx.beginPath();
    ctx.moveTo(-12, -70); ctx.lineTo(-12, -80); ctx.lineTo(-6, -74);
    ctx.lineTo(0, -84); ctx.lineTo(6, -74); ctx.lineTo(12, -80);
    ctx.lineTo(12, -70); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 1.2; ctx.stroke();
  } else {
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, -69, 11, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#E8C45A';
    ctx.beginPath(); ctx.arc(0, -82, 4, 0, TAU); ctx.fill();
  }
  // 兵器（摩昂：三棱锏 / 龙王：玉圭）
  if (!royal) {
    ctx.save();
    ctx.translate(20, -26);
    ctx.rotate(0.16 + Math.sin(t * 1.5) * 0.05);
    ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, -40); ctx.stroke();
    ctx.strokeStyle = '#C8D8E8'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(0, -38); ctx.stroke();
    ctx.restore();
  } else {
    ctx.save();
    ctx.translate(18, -24);
    ctx.rotate(-0.2);
    ctx.fillStyle = '#EAF6F2';
    ctx.fillRect(-4, -30, 8, 32);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.strokeRect(-4, -30, 8, 32);
    ctx.restore();
  }
  ctx.restore();
}

/* ---------------- 终点：摩昂缚鼍龙（goalKind: bind） ---------------- */
function drawBindGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 金光（收妖）
  const gl = ctx.createRadialGradient(cx, by - 200, 30, cx, by - 200, 380);
  gl.addColorStop(0, `rgba(210,240,255,${0.28 + Math.sin(t * 1.8) * 0.08})`);
  gl.addColorStop(1, 'rgba(180,220,255,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 400, by - 580, 800, 620);

  // 水面（半在水中）
  ctx.fillStyle = 'rgba(20,44,50,0.9)';
  ctx.beginPath(); ctx.ellipse(cx, by + 4, 300, 34, 0, 0, TAU); ctx.fill();
  // 浪花
  for (let i = 0; i < 10; i++) {
    const ph = (t * 1.2 + i * 0.1) % 1;
    ctx.fillStyle = `rgba(200,240,250,${0.4 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(cx - 260 + i * 58, by - ph * 40, 12 - ph * 6, 16 - ph * 8, 0.4, 0, TAU);
    ctx.fill();
  }

  // 捆缚的鼍龙（倒地，被金绳缠住）
  ctx.save();
  ctx.translate(cx + 60, by - 26);
  drawTuolong(ctx, 0, 0, t, 2.4, true);
  ctx.restore();
  // 捆妖金绳（三圈）
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.ellipse(cx + 20 + i * 6, by - 40 - i * 14 + Math.sin(t * 2 + i) * 3, 118 - i * 12, 26, -0.2, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(120,90,30,0.5)'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx + 20 + i * 6, by - 36 - i * 14 + Math.sin(t * 2 + i) * 3, 118 - i * 12, 26, -0.2, 0, TAU);
    ctx.stroke();
  }

  // 摩昂太子（立云端，持锏）
  ctx.save();
  ctx.translate(cx - 130, by - 60);
  ctx.scale(1.1, 1.1);
  drawSeaDragon(ctx, 0, 0, t, 2.2, false);
  ctx.restore();
  // 祥云托（摩昂脚下）
  ctx.fillStyle = 'rgba(240,250,255,0.94)';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(cx - 240 + i * 56, by - 56 + Math.sin(t * 0.9 + i) * 6, 38 - Math.abs(i - 2) * 6, 0, TAU);
    ctx.fill();
  }

  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.4 + i * 0.045) % 1;
    sparkle(ctx, cx - 220 + (i * 67) % 440, by - 30 - ph * 400, 2.8 + (i % 3), i % 2 ? '#DFF6FF' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'bind') {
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
    drawBindGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：西海请兵 ---------------- */
/* 名牌 / 气泡 / 题板 */
function namePlate47(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(8,18,26,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble47(ctx, x, y, lines2, tailX, fs, col, stroke) {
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
  ctx.strokeStyle = stroke || 'rgba(80,104,124,0.8)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = col || 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#123048';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function caption47(ctx, y, zh, en) {
  ctx.save();
  ctx.translate(470, y);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(8,16,24,0.86)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? zh : en, 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 水晶宫（西海龙宫：冰蓝殿宇 + 匾 + 珊瑚柱） */
function crystalPalace47(ctx, x, baseY, s, t) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(s, s);
  // 殿身
  const bg = ctx.createLinearGradient(0, -150, 0, 0);
  bg.addColorStop(0, 'rgba(170,236,252,0.92)');
  bg.addColorStop(1, 'rgba(60,150,180,0.9)');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-118, 0); ctx.lineTo(-118, -104); ctx.lineTo(118, -104); ctx.lineTo(118, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(220,250,255,0.85)'; ctx.lineWidth = 3; ctx.stroke();
  // 重檐屋顶（两层冰檐）
  for (const [wy, ww] of [[-104, 150], [-138, 116]]) {
    ctx.fillStyle = 'rgba(140,222,244,0.95)';
    ctx.beginPath();
    ctx.moveTo(-ww, wy); ctx.quadraticCurveTo(0, wy - 34, ww, wy);
    ctx.quadraticCurveTo(0, wy - 12, -ww, wy); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(230,252,255,0.9)'; ctx.lineWidth = 2.4; ctx.stroke();
  }
  // 殿柱（4 根冰柱）
  for (const px of [-96, -52, 52, 96]) {
    ctx.fillStyle = 'rgba(210,248,255,0.85)';
    ctx.fillRect(px - 8, -104, 16, 104);
    ctx.strokeStyle = 'rgba(120,200,228,0.9)'; ctx.lineWidth = 1.6;
    ctx.strokeRect(px - 8, -104, 16, 104);
  }
  // 殿门（亮光）
  const dg = ctx.createLinearGradient(0, -96, 0, 0);
  dg.addColorStop(0, 'rgba(255,246,190,0.95)');
  dg.addColorStop(1, 'rgba(120,214,238,0.4)');
  ctx.fillStyle = dg;
  ctx.beginPath();
  ctx.moveTo(-30, 0); ctx.lineTo(-30, -70); ctx.quadraticCurveTo(0, -104, 30, -70);
  ctx.lineTo(30, 0); ctx.closePath(); ctx.fill();
  // 匾「西海龙宫」
  oRR(ctx, -74, -178, 148, 30, 5, '#0E2634', '#E8C45A', 2.4);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '西海龙宫' : 'WEST SEA PALACE', 0, -162);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* ---------------- 序幕：西海请兵 ---------------- */
function sceneWestSea(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0A1826');
  g.addColorStop(0.36, '#153A56');
  g.addColorStop(0.7, '#2A6A86');
  g.addColorStop(1, '#06101A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 水面光柱
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = `rgba(190,236,252,${0.05 + Math.sin(t * 1.1 + i) * 0.02})`;
    ctx.beginPath();
    ctx.moveTo(90 + i * 200, 160); ctx.lineTo(160 + i * 200, 160);
    ctx.lineTo(214 + i * 200, 424); ctx.lineTo(26 + i * 200, 424);
    ctx.closePath(); ctx.fill();
  }
  // 水晶宫（背景中）
  crystalPalace47(ctx, 512, 424, 0.92, t);
  // 海床
  ctx.fillStyle = '#0A1A22';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#1E4A56';
  ctx.fillRect(0, 424, W, 6);
  // 珊瑚 / 海草
  ctx.strokeStyle = '#2E7A82'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const [gx, gg] of [[30, 0], [70, 1], [960, 2], [994, 3]]) {
    ctx.beginPath();
    ctx.moveTo(gx, 424);
    ctx.quadraticCurveTo(gx + Math.sin(t * 1.3 + gg) * 14, 380, gx + Math.sin(t * 1.3 + gg) * 6, 344);
    ctx.stroke();
  }

  /* ---- 西海龙王敖闰（左，捧玉圭，大惊） ---- */
  ctx.save();
  ctx.translate(196, 424);
  drawSeaDragon(ctx, 0, 0, t, 1.5, true);
  ctx.restore();
  namePlate47(ctx, 196, 252, '西海龙王敖闰 · 大惊', 'AO RUN, DRAGON KING OF THE WEST SEA', 11);
  bubble47(ctx, 208, 204, getLang() === 'zh'
    ? ['那是我外甥鼍龙！', '快唤摩昂提兵去收！']
    : ['That is my nephew Tuolong!', 'Summon Mo’ang to fetch him!'], 196, 11, 'rgba(226,246,255,0.95)', 'rgba(46,90,122,0.85)');

  /* ---- 摩昂太子（中，抱三棱锏，领命） ---- */
  ctx.save();
  ctx.translate(420, 424);
  drawSeaDragon(ctx, 0, 0, t, 1.44, false);
  ctx.restore();
  namePlate47(ctx, 420, 262, '摩昂太子 · 领命提兵', 'PRINCE MO’ANG TAKES THE ORDER', 11);
  bubble47(ctx, 430, 214, getLang() === 'zh'
    ? ['儿臣领命！']
    : ['At your command!'], 420, 11, 'rgba(230,248,255,0.95)', 'rgba(46,90,122,0.85)');

  /* ---- 悟空（右，筋斗翻到西海） ---- */
  // 一朵筋斗云
  ctx.fillStyle = 'rgba(255,252,244,0.9)';
  for (const [dx, rr] of [[-46, 16], [-18, 22], [14, 24], [44, 18]]) {
    ctx.beginPath(); ctx.arc(760 + dx, 420, rr, 0, TAU); ctx.fill();
  }
  ctx.save();
  ctx.translate(760, 392);
  ctx.scale(1.46, 1.46);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate47(ctx, 760, 262, '孙悟空 · 筋斗到西海', 'WUKONG IN A SOMERSAULT', 11);
  bubble47(ctx, 790, 208, getLang() === 'zh'
    ? ['你外甥鼍龙在黑水河', '摄了我师父！']
    : ['Your nephew Tuolong has', 'seized my master!'], 760, 11);

  caption47(ctx, 500, '西海水晶宫 · 悟空请兵，龙王唤摩昂太子去收鼍龙', 'The West Sea palace — the king orders Prince Mo’ang to bring Tuolong in');

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 180 + ph * 230, 2.4 + (i % 3), i % 2 ? '#DFF6FF' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：捆缚鼍龙 ---------------- */
function sceneBound(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0E1E2A');
  g.addColorStop(0.34, '#1E4050');
  g.addColorStop(0.68, '#3E7A84');
  g.addColorStop(1, '#060E12');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 河岸（黑水河岸）
  ctx.fillStyle = '#141E22';
  ctx.fillRect(0, 400, W, H - 400);
  ctx.fillStyle = '#2E4A4E';
  ctx.fillRect(0, 400, W, 6);
  // 水面
  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = `rgba(160,220,234,${0.14 + (i % 2) * 0.06})`;
    ctx.lineWidth = 8;
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 26) {
      const yy = 392 + i * 16 + Math.sin(x * 0.028 + t * 1.6 + i) * 5;
      if (x === -20) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  /* ---- 破开的石匣（左，露出空腔与锯齿破口） ---- */
  ctx.save();
  ctx.translate(96, 400);
  // 匣底（正面，厚石板）
  ctx.fillStyle = '#8A9690';
  ctx.beginPath();
  ctx.moveTo(-56, 0); ctx.lineTo(-56, -14); ctx.lineTo(56, -14); ctx.lineTo(56, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 左侧板（斜开）
  ctx.save();
  ctx.translate(-56, -14); ctx.rotate(-0.42);
  ctx.fillStyle = '#AEBAB4';
  ctx.fillRect(0, -74, 20, 74);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.strokeRect(0, -74, 20, 74);
  ctx.restore();
  // 右侧板（立，锯齿破口朝内）
  ctx.fillStyle = '#AEBAB4';
  ctx.beginPath();
  ctx.moveTo(50, -14); ctx.lineTo(56, -88);
  ctx.lineTo(40, -78); ctx.lineTo(30, -92); ctx.lineTo(18, -80);
  ctx.lineTo(8, -92); ctx.lineTo(0, -78);
  ctx.lineTo(44, -14); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 匣内暗腔
  ctx.fillStyle = 'rgba(18,26,28,0.9)';
  ctx.beginPath();
  ctx.moveTo(-38, -14); ctx.lineTo(-34, -66); ctx.lineTo(6, -78); ctx.lineTo(40, -14);
  ctx.closePath(); ctx.fill();
  // 石纹
  ctx.strokeStyle = 'rgba(60,74,70,0.55)'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(-40 + i * 28, -20); ctx.lineTo(-32 + i * 28, -60); ctx.stroke();
  }
  // 掉落的铜锁
  ctx.save();
  ctx.translate(74, -6); ctx.rotate(0.5);
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.roundRect(-13, -17, 26, 22, 4); ctx.fill();
  ctx.strokeStyle = '#7A5E14'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  // 碎块 3 片
  ctx.fillStyle = '#B4C0BA';
  for (const [dx, dy, r, w2, h2] of [[-80, -2, 0.3, 22, 13], [-30, 4, -0.5, 18, 11], [82, 2, 0.6, 16, 10]]) {
    ctx.save(); ctx.translate(dx, dy); ctx.rotate(r);
    ctx.fillRect(-w2 / 2, -h2 / 2, w2, h2);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.strokeRect(-w2 / 2, -h2 / 2, w2, h2);
    ctx.restore();
  }
  ctx.restore();
  namePlate47(ctx, 96, 296, '打碎的石匣', 'THE SHATTERED STONE COFFIN', 11);

  /* ---- 唐僧（出石匣，合掌谢） ---- */
  ctx.save();
  ctx.translate(216, 400);
  ctx.scale(1.3, 1.3);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate47(ctx, 216, 300, '唐僧 · 出石匣', 'TANG MONK, FREED', 11);

  /* ---- 摩昂太子（左中，手握金绳押着鼍龙） ---- */
  ctx.save();
  ctx.translate(330, 400);
  drawSeaDragon(ctx, 0, 0, t, 1.56, false);
  ctx.restore();
  namePlate47(ctx, 330, 252, '摩昂太子 · 押解领罪', 'PRINCE MO’ANG TAKES HIM IN', 11);
  bubble47(ctx, 336, 206, getLang() === 'zh'
    ? ['孽畜，随我回西海领罪去！']
    : ['Beast — come home and face our father!'], 330, 11, 'rgba(230,248,255,0.95)', 'rgba(46,90,122,0.85)');

  /* ---- 金绳：自摩昂拳心出 → 鼍龙（3 圈捆住） ---- */
  ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(364, 344);
  ctx.quadraticCurveTo(470, 368 + Math.sin(t * 2) * 5, 588, 348);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(140,104,26,0.7)'; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(364, 349);
  ctx.quadraticCurveTo(470, 373 + Math.sin(t * 2) * 5, 588, 353);
  ctx.stroke();
  // 拳心处：绕腕的绳圈 + 拳头（明确"握绳"）
  ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(362, 340, 15, 10, 0.25, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(358, 350, 14, 9, -0.2, 0, TAU); ctx.stroke();
  ctx.fillStyle = '#7EC4E0';
  ctx.beginPath(); ctx.ellipse(366, 346, 13, 11, 0.2, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 指缝
  ctx.strokeStyle = 'rgba(20,50,66,0.7)'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(358 + i * 6, 338); ctx.lineTo(360 + i * 6, 354);
    ctx.stroke();
  }

  /* ---- 鼍龙（中右，被金绳捆、垂头） ---- */
  ctx.save();
  ctx.translate(624, 400);
  ctx.rotate(0.1);
  drawTuolong(ctx, 0, 0, t, 1.66);
  ctx.restore();
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(624, 334 + i * 18, 46 - i * 4, 12, 0.1, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(140,104,26,0.7)'; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(624, 338 + i * 18, 46 - i * 4, 12, 0.1, 0, Math.PI);
    ctx.stroke();
  }
  namePlate47(ctx, 624, 282, '鼍龙 · 被金绳捆了', 'TUOLONG BOUND WITH THE GOLDEN ROPE', 11);

  /* ---- 悟空（右，谢过） ---- */
  ctx.save();
  ctx.translate(896, 400);
  ctx.scale(1.36, 1.36);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate47(ctx, 896, 300, '孙悟空 · 谢过', 'WUKONG GIVES THANKS', 10);
  bubble47(ctx, 890, 246, getLang() === 'zh'
    ? ['多谢太子！']
    : ['Thank you, Prince!'], 896, 11);

  caption47(ctx, 394, '摩昂缚鼍龙 · 悟空打碎石匣救出师父，师徒照旧西行', 'The prince binds the dragon — Wukong breaks the coffin and the pilgrims go on west');

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.34 + i * 0.05) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 190 + ph * 180, 2.6 + (i % 3), i % 2 ? '#DFF6FF' : '#FFFFFF');
  }
}

export const art = {
  ...HF,
  name: 'xihei',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...HF.scenes,
    westsea: sceneWestSea,
    bound: sceneBound,
  },
};
