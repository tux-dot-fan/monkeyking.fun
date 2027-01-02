// ============================================================
//  levels/l35/art.js —— 33-1 · 羊脂玉瓶与幌金绳（theme: yuping，基于 l34 lianhua 派生）
//  第34回：羊脂玉瓶、幌金绳；终点「羊脂玉瓶」（goalKind: vase）
//  两幕：玉瓶叫名 / 幌金绳捆身
// ============================================================
import { art as LH, drawSilverHorn, drawGoldHorn } from '../l34/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { getLang } from '../../i18n.js';

/* ---------------- 终点：羊脂玉瓶（goalKind: vase） ---------------- */
function drawVaseGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 340 || x + w < -340) return;
  const cx = x + w / 2, by = y + h;

  // 玉气（冷白光柱）
  const gl = ctx.createLinearGradient(0, by - 400, 0, by);
  gl.addColorStop(0, 'rgba(210,240,255,0)');
  gl.addColorStop(0.6, `rgba(200,236,250,${0.3 + Math.sin(t * 2.2) * 0.08})`);
  gl.addColorStop(1, 'rgba(240,252,255,0.5)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 120, by - 400, 240, 400);

  // 玉瓶（悬空）
  const bob = Math.sin(t * 1.4) * 8;
  ctx.save();
  ctx.translate(cx, by - 190 + bob);
  ctx.rotate(Math.sin(t * 0.8) * 0.07);
  const vg = ctx.createLinearGradient(-52, -100, 52, 90);
  vg.addColorStop(0, '#FFFFFF'); vg.addColorStop(0.42, '#EAF6F2'); vg.addColorStop(0.75, '#C4DED8'); vg.addColorStop(1, '#8FB2AE');
  ctx.fillStyle = vg;
  ctx.beginPath();     // 瓶身
  ctx.moveTo(-26, -96);
  ctx.quadraticCurveTo(-34, -60, -54, -28);
  ctx.quadraticCurveTo(-72, 24, -40, 62);
  ctx.quadraticCurveTo(0, 92, 40, 62);
  ctx.quadraticCurveTo(72, 24, 54, -28);
  ctx.quadraticCurveTo(34, -60, 26, -96);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 瓶口（撇口）
  ctx.fillStyle = '#D8EFEA';
  ctx.beginPath();
  ctx.moveTo(-34, -104); ctx.quadraticCurveTo(0, -120, 34, -104);
  ctx.quadraticCurveTo(0, -92, -34, -104);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.stroke();
  // 瓶颈金环 + 纹饰
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-28, -62); ctx.quadraticCurveTo(0, -52, 28, -62); ctx.stroke();
  ctx.strokeStyle = 'rgba(90,140,150,0.6)'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(0, 6 + i * 18, 34 - i * 6, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  }
  // 瓶身金字
  ctx.fillStyle = 'rgba(60,110,120,0.9)';
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('羊脂', 0, -16);
  ctx.fillText('玉瓶', 0, 12);
  // 高光
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.beginPath(); ctx.ellipse(-30, -10, 11, 26, -0.35, 0, TAU); ctx.fill();
  ctx.restore();

  // 吸力漩涡
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.9 + i * 0.25) % 1;
    ctx.strokeStyle = `rgba(210,246,255,${0.5 * (1 - ph)})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(cx, by - 120, 42 + ph * 128, 16 + ph * 50, 0, 0, Math.PI * 1.6);
    ctx.stroke();
  }
  // 被吸的身影（悟空虚影）
  ctx.save();
  ctx.globalAlpha = 0.34 + Math.sin(t * 3) * 0.1;
  ctx.translate(cx, by - 64 - Math.sin(t * 2) * 10);
  ctx.scale(1.6, 1.6);
  const pm = pose({ animT: t, onGround: false, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 星屑
  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.4 + i * 0.055) % 1;
    sparkle(ctx, cx - 110 + (i * 41) % 220, by - 30 - ph * 320, 2.6 + (i % 3), i % 2 ? '#E8FAFF' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'vase') {
    LH.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  LH.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 340 || e.x > cam + W + 340) continue;
    drawVaseGoal(ctx, e, t, cam);
  }
}

/* ---------------- 幌金绳（一圈圈金绳） ---------------- */
function drawRopeRings(ctx, cx, cy, t, alpha = 1, scale = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  for (let i = 0; i < 4; i++) {
    const rx = 58 - i * 7, ry = 22 - i * 3;
    const yy = -i * 26 + Math.sin(t * 2 + i * 0.6) * 4;
    ctx.strokeStyle = '#F2CE6E';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.ellipse(0, yy, rx, ry, 0, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = '#A8832A';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, yy + 4, rx, ry, 0, 0, TAU);
    ctx.stroke();
    // 绳纹
    ctx.strokeStyle = 'rgba(120,90,30,0.5)';
    ctx.lineWidth = 2;
    for (let k = 0; k < 10; k++) {
      const a = k * 0.63 + i;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * rx, yy + Math.sin(a) * ry);
      ctx.lineTo(Math.cos(a + 0.16) * rx, yy + Math.sin(a + 0.16) * ry);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/* 名牌 / 气泡 */
function namePlate35(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(14,20,24,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble35(ctx, x, y, lines2, tailX, fs) {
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
  ctx.fillStyle = 'rgba(250,254,255,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(110,140,150,0.75)'; ctx.lineWidth = 2; ctx.stroke();
  const tx = (tailX === undefined ? 0 : tailX) - x;
  ctx.beginPath();
  ctx.moveTo(tx - 9, h / 2 - 1); ctx.lineTo(tx + 5, h / 2 + 22); ctx.lineTo(tx + 13, h / 2 - 1);
  ctx.closePath(); ctx.fillStyle = 'rgba(250,254,255,0.94)'; ctx.fill();
  ctx.fillStyle = '#22323A';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 羊脂玉瓶（白玉如脂 · 口朝天） */
function drawJadeVase35(ctx, x, y, t, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.rotate(Math.sin(t * 1.2) * 0.05);
  // 瓶身（脂白玉）
  const vg = ctx.createLinearGradient(-30, -46, 30, 50);
  vg.addColorStop(0, '#FFFFFF'); vg.addColorStop(0.55, '#E2F4F0'); vg.addColorStop(1, '#9CC0BC');
  ctx.fillStyle = vg;
  ctx.beginPath();
  ctx.moveTo(-13, -46);
  ctx.quadraticCurveTo(-17, -26, -30, -8);
  ctx.quadraticCurveTo(-40, 22, -20, 40);
  ctx.quadraticCurveTo(0, 56, 20, 40);
  ctx.quadraticCurveTo(40, 22, 30, -8);
  ctx.quadraticCurveTo(17, -26, 13, -46);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 金箍两道
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 4.4;
  ctx.beginPath(); ctx.moveTo(-16, -26); ctx.quadraticCurveTo(0, -20, 16, -26); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-28, 14); ctx.quadraticCurveTo(0, 22, 28, 14); ctx.stroke();
  // 口沿（朝天）
  ctx.fillStyle = '#F6FFFC';
  ctx.beginPath(); ctx.ellipse(0, -48, 15, 6, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  // 瓶内吸光
  const ig = ctx.createRadialGradient(0, -44, 2, 0, -44, 46);
  ig.addColorStop(0, `rgba(226,250,255,${0.65 + Math.sin(t * 4) * 0.2})`);
  ig.addColorStop(1, 'rgba(190,236,255,0)');
  ctx.fillStyle = ig;
  ctx.beginPath(); ctx.arc(0, -44, 46, 0, TAU); ctx.fill();
  // 高光
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.beginPath(); ctx.ellipse(-14, 4, 4.4, 12, -0.35, 0, TAU); ctx.fill();
  ctx.restore();
}

/* ---------------- 序幕：羊脂玉瓶叫名 ---------------- */
function sceneVase(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0E1826');
  g.addColorStop(0.36, '#26384E');
  g.addColorStop(0.68, '#566472');
  g.addColorStop(1, '#0C1216');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 山洞内景（妖婆的洞厅）
  ctx.fillStyle = 'rgba(18,26,36,0.9)';
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.quadraticCurveTo(240, 240, 480, 332);
  ctx.quadraticCurveTo(720, 246, W, 336);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  // 洞内石柱 / 火盆
  for (const [px, ph] of [[92, 250], [900, 250]]) {
    ctx.fillStyle = '#101920';
    ctx.fillRect(px - 14, ph, 28, 424 - ph);
    ctx.fillStyle = `rgba(255,170,90,${0.5 + Math.sin(t * 5 + px) * 0.2})`;
    ctx.beginPath(); ctx.arc(px, ph - 10, 16, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = '#141C20';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#2A343A';
  ctx.fillRect(0, 424, W, 5);

  /* ---- 银角（右，捧玉瓶） ---- */
  drawSilverHorn(ctx, 600, 424, t, 1.94, true);
  namePlate35(ctx, 600, 240, '银角大王 · 失了葫芦，取出玉瓶', 'SILVER-HORN BRINGS OUT THE VASE', 12);
  // 玉瓶（举高、口朝悟空）
  drawJadeVase35(ctx, 760, 330, t, 1.5);
  namePlate35(ctx, 762, 196, '羊脂玉瓶 · 口朝天', 'THE MUTTON-FAT JADE VASE', 11);
  // 瓶光
  const bg = ctx.createRadialGradient(760, 258, 8, 760, 258, 130);
  bg.addColorStop(0, `rgba(215,246,255,${0.5 + Math.sin(t * 4) * 0.16})`);
  bg.addColorStop(1, 'rgba(190,236,255,0)');
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.arc(760, 258, 130, 0, TAU); ctx.fill();

  /* ---- 吸力线（瓶口 → 悟空） ---- */
  for (let i = 0; i < 6; i++) {
    const ph = (t * 1.15 + i * 0.17) % 1;
    ctx.strokeStyle = `rgba(215,246,255,${0.6 * (1 - ph)})`;
    ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(742 - ph * 60, 248 + i * 8);
    ctx.quadraticCurveTo(560, 300 - i * 10, 430, 366 - i * 8 + Math.sin(t * 4 + i) * 6);
    ctx.stroke();
  }

  /* ---- 悟空（左，被吸得前倾离地） ---- */
  ctx.save();
  ctx.translate(300 + Math.sin(t * 3) * 10, 404 - Math.abs(Math.sin(t * 2.2)) * 10);
  ctx.rotate(0.22);
  ctx.scale(1.74, 1.74);
  const pm = pose({ animT: t, onGround: false, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  pm.blink = 0;
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate35(ctx, 282, 250, '孙悟空 · 被吸得脚不点地', 'WUKONG, PULLED OFF THE GROUND', 12);
  // 脱手金箍棒
  ctx.save();
  ctx.translate(176, 412);
  ctx.rotate(-0.5);
  ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-56, 0); ctx.lineTo(56, 0); ctx.stroke();
  ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 4.8;
  ctx.beginPath(); ctx.moveTo(-54, 0); ctx.lineTo(54, 0); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-62, -7, 12, 14); ctx.fillRect(50, -7, 12, 14);
  ctx.restore();

  /* ---- 呼名大字 ---- */
  ctx.save();
  ctx.translate(600, 330);
  ctx.rotate(-0.03);
  ctx.font = `800 30px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.strokeStyle = 'rgba(20,60,74,0.92)'; ctx.lineWidth = 5;
  ctx.strokeText(getLang() === 'zh' ? '孙行者！' : 'SUN XINGZHE!', 0, 0);
  ctx.fillStyle = 'rgba(240,254,255,0.97)';
  ctx.fillText(getLang() === 'zh' ? '孙行者！' : 'SUN XINGZHE!', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 题板 ---- */
  ctx.save();
  ctx.translate(520, 188);
  oRR(ctx, -212, -15, 424, 30, 5, 'rgba(12,18,22,0.86)', '#E8C45A', 1.6);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh'
    ? '玉瓶口朝了他：「孙行者！」— 吸力比葫芦更猛'
    : 'The vase’s mouth turns on him — stronger than the gourd', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 190 + ph * 220, 2.4 + (i % 3), i % 2 ? '#E4F8FF' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：幌金绳捆住 · 押往莲花洞 ---------------- */
function sceneRope(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#121C22');
  g.addColorStop(0.36, '#2C3E40');
  g.addColorStop(0.68, '#54645C');
  g.addColorStop(1, '#0E1412');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 远处莲花洞口（押着往洞里走）
  ctx.fillStyle = '#0A1210';
  ctx.beginPath();
  ctx.moveTo(800, 400); ctx.quadraticCurveTo(812, 300, 880, 282);
  ctx.quadraticCurveTo(948, 300, 958, 400);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#141C18';
  ctx.fillRect(0, 400, W, H - 400);
  ctx.fillStyle = '#28322C';
  ctx.fillRect(0, 400, W, 6);

  /* ---- 悟空（中，被金绳缠住） ---- */
  ctx.save();
  ctx.translate(430, 400);
  ctx.scale(1.78, 1.78);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  pm.blink = 0;
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 金绳七八道（多两组圈）
  drawRopeRings(ctx, 430, 372, t, 1, 1.0);
  drawRopeRings(ctx, 430, 344, t + 0.8, 1, 0.86);
  namePlate35(ctx, 430, 236, '孙悟空 · 幌金绳缠了七八道', 'WUKONG BOUND BY THE GOLDEN CORD', 11);
  bubble35(ctx, 470, 300, getLang() === 'zh'
    ? ['这绳子越发紧得慌了！']
    : ['This cord keeps getting tighter!'], 430, 12);
  // 掉地的金箍棒
  ctx.save();
  ctx.translate(250, 400);
  ctx.rotate(0.04);
  ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(50, 0); ctx.stroke();
  ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 4.8;
  ctx.beginPath(); ctx.moveTo(-48, 0); ctx.lineTo(48, 0); ctx.stroke();
  ctx.restore();

  /* ---- 金角（左，抖绳喝收） ---- */
  drawGoldHorn(ctx, 170, 400, t, 1.86);
  namePlate35(ctx, 170, 262, '金角大王 · 幌金绳', 'GOLD-HORN FIEND', 12);
  bubble35(ctx, 214, 208, getLang() === 'zh'
    ? ['幌金绳，给我收！']
    : ['Golden Cord — bind him!'], 170, 12);

  /* ---- 银角（右，牵绳尾） ---- */
  drawSilverHorn(ctx, 800, 400, t, 1.86, true);
  namePlate35(ctx, 800, 262, '银角大王', 'SILVER-HORN FIEND', 12);

  /* ---- 绳子：从悟空身上拉到两人手里 ---- */
  ctx.strokeStyle = '#F2CE6E'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(300, 356);
  ctx.quadraticCurveTo(250, 396, 214, 366);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(560, 356);
  ctx.quadraticCurveTo(700, 400, 762, 366);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(120,90,30,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(300, 362); ctx.quadraticCurveTo(250, 402, 214, 372); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(560, 362); ctx.quadraticCurveTo(700, 406, 762, 372); ctx.stroke();
  // 金光
  const gl = ctx.createRadialGradient(430, 360, 10, 430, 360, 170);
  gl.addColorStop(0, `rgba(255,236,160,${0.3 + Math.sin(t * 3) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = gl;
  ctx.beginPath(); ctx.arc(430, 360, 170, 0, TAU); ctx.fill();

  /* ---- 落款 ---- */
  ctx.save();
  ctx.translate(520, 384);
  oRR(ctx, -196, -14, 392, 28, 5, 'rgba(10,14,12,0.84)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh'
    ? '金角银角扛着宝贝，押他往莲花洞去'
    : 'The two fiends shoulder their treasures and drag him to the cave', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.4 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 139) % (W - 80), 190 + ph * 200, 2.4 + (i % 3), i % 2 ? '#FFF2C0' : '#FFFFFF');
  }
}

export const art = {
  ...LH,
  name: 'yuping',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...LH.scenes,
    vase: sceneVase,
    rope: sceneRope,
  },
};
