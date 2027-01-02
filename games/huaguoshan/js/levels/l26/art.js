// ============================================================
//  levels/l26/art.js —— 27-4 · 恨逐美猴王（theme: baigujing，派生自 l25）
//  终点：飘落的贬书（goalKind: letter）
//  两幕：紧箍咒 / 拜别（结局幕复用 l25 的 expel）
// ============================================================
import { art as BJ } from '../l25/art.js';
import { W, H, TAU, FONT, INK, sparkle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';
import { getLang } from '../../i18n.js';

/* ---------------- 贬书（画一次，供终点与过场共用） ---------------- */
function drawLetterPaper(ctx, x, y, t, s = 1, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot + Math.sin(t * 1.2) * 0.03);
  ctx.scale(s, s);
  oRR(ctx, -74, -52, 148, 104, 5, '#FBF3DA', '#B8742E', 2.6);
  oRR(ctx, -84, -56, 16, 112, 4, '#C8A050', INK, 1.3);
  oRR(ctx, 68, -56, 16, 112, 4, '#C8A050', INK, 1.3);
  ctx.fillStyle = '#2A1A14';
  ctx.font = `800 28px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('贬 书', 0, -26);
  ctx.fillStyle = 'rgba(40,26,20,0.72)';
  ctx.font = `600 11px ${FONT}`;
  ctx.fillText('悟空屡教不改', 0, 4);
  ctx.fillText('即日逐回花果山', 0, 20);
  ctx.fillStyle = 'rgba(200,44,36,0.9)';
  ctx.beginPath(); ctx.arc(54, 34, 13, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FBEFE0';
  ctx.font = `700 13px ${FONT}`;
  ctx.fillText('贬', 54, 34);
  ctx.restore();
}

/* ---------------- 终点：贬书飘落（goalKind: letter） ---------------- */
function drawLetterGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 300 || x + w < -300) return;
  const cx = x + w / 2, by = y + h;
  // 金光（取经人的法旨）
  const gl = ctx.createRadialGradient(cx, by - 110, 10, cx, by - 110, 200);
  gl.addColorStop(0, `rgba(255,236,170,${0.28 + Math.sin(t * 2) * 0.07})`);
  gl.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 220, by - 320, 440, 360);
  // 飘落的贬书（悬在半空、上下浮动）
  drawLetterPaper(ctx, cx, by - 120 + Math.sin(t * 1.6) * 8, t, 1.5, -0.05);
  // 落在地上的碎纸 + 影子
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.beginPath(); ctx.ellipse(cx, by + 2, 56, 10, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#F4EBD2';
  for (const [dx, dy, r] of [[-44, -4, 8], [38, 0, 7], [10, -8, 6]]) {
    ctx.save();
    ctx.translate(cx + dx, by + dy); ctx.rotate(dx * 0.01);
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.4, r * 0.7, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // 星屑
  for (let i = 0; i < 12; i++) {
    const ph = (t * 0.42 + i * 0.083) % 1;
    sparkle(ctx, cx - 90 + (i * 53) % 180, by - 30 - ph * 200, 2.2 + (i % 3), i % 2 ? '#FFF2C0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'letter') {
    BJ.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  BJ.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 300 || e.x > cam + W + 300) continue;
    drawLetterGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：紧箍咒 ---------------- */
/* 名牌 / 气泡 */
function namePlate26(ctx, x, y, zh, en, fs) {
  const size = fs || 13;
  const txt = getLang() === 'zh' ? zh : en;
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  const w = Math.max(52, ctx.measureText(txt).width + 22);
  ctx.translate(x, y);
  oRR(ctx, -w / 2, -12.5, w, 25, 5, 'rgba(20,22,20,0.86)', '#E8C45A', 1.5);
  ctx.fillStyle = '#FFE9A8';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0);
  ctx.restore();
}
function bubble26(ctx, x, y, lines2, tailX, fs) {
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
  ctx.fillStyle = '#4A2A10';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines2.forEach((l, i) => ctx.fillText(l, 0, -h / 2 + 15 + i * 18));
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 山野底景（黄昏） */
function bg26(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#241E2A');
  g.addColorStop(0.34, '#5A4650');
  g.addColorStop(0.66, '#A88A70');
  g.addColorStop(1, '#1E1A16');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(46,36,44,0.85)';
  ctx.beginPath();
  ctx.moveTo(-30, 418);
  ctx.lineTo(140, 250); ctx.lineTo(250, 352);
  ctx.lineTo(400, 226); ctx.lineTo(520, 356);
  ctx.lineTo(660, 242); ctx.lineTo(790, 352);
  ctx.lineTo(910, 236); ctx.lineTo(1054, 400);
  ctx.lineTo(1054, 440); ctx.lineTo(-30, 440);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#22201C';
  ctx.fillRect(0, 424, W, H - 424);
  ctx.fillStyle = '#38342E';
  ctx.fillRect(0, 424, W, 5);
  ctx.strokeStyle = 'rgba(120,110,90,0.6)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 18; i++) {
    const gx = 18 + i * 58 + (i % 3) * 10;
    ctx.beginPath();
    ctx.moveTo(gx, 426);
    ctx.quadraticCurveTo(gx + 3, 416, gx + (i % 2 ? 8 : -6), 408 + (i % 3) * 3);
    ctx.stroke();
  }
}

/* ---------------- 序幕：紧箍咒 ---------------- */
function sceneSpell(ctx, t, prog) {
  bg26(ctx, t);
  // 尘土
  for (let i = 0; i < 16; i++) {
    const px = ((i * 149 + t * (34 + (i % 4) * 14)) % (W + 60)) - 30;
    const py = 190 + ((i * 83 + t * 24) % 220);
    ctx.fillStyle = `rgba(236,224,206,${0.12 + (i % 3) * 0.04})`;
    ctx.beginPath(); ctx.arc(px, py, 2 + (i % 3), 0, TAU); ctx.fill();
  }

  /* ---- 悟空（中，抱头跪地打滚）---- */
  // 翻滚尘
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.9 + i * 0.2) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.55;
    ctx.fillStyle = '#C8C0B4';
    ctx.beginPath();
    ctx.arc(404 + i * 30, 420 - ph * 22, 10 + ph * 14, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  ctx.save();
  ctx.translate(478, 424 + Math.abs(Math.sin(t * 4)) * 4);
  ctx.scale(1.98, 1.74);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  // 紧箍（陷进肉里，金光 + 血痕红圈）
  ctx.save();
  ctx.translate(0, -53);
  ctx.strokeStyle = `rgba(255,214,96,${0.85 + Math.sin(t * 6) * 0.15})`;
  ctx.lineWidth = 3.6;
  ctx.beginPath(); ctx.ellipse(0, 0, 15.5, 5.2, 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(0, 2.4, 15, 4.6, 0, 0, Math.PI); ctx.stroke();
  // 抱头的双手
  ctx.fillStyle = '#F0D8A8';
  ctx.beginPath();
  ctx.arc(-13, 4, 4.6, 0, TAU); ctx.arc(13, 4, 4.6, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(60,40,20,0.85)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
  ctx.restore();
  // 脱手的金箍棒
  ctx.save();
  ctx.translate(316, 420);
  ctx.rotate(-0.42);
  ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(60, 0); ctx.stroke();
  ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-58, 0); ctx.lineTo(58, 0); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-66, -7, 12, 14); ctx.fillRect(54, -7, 12, 14);
  ctx.restore();
  // 打滚弧线 + 疼痛星
  for (let i = 0; i < 2; i++) {
    const ph = (t * 1.1 + i * 0.5) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.75;
    ctx.strokeStyle = '#FFE9A0'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(478, 366, 46 + ph * 22, 2.2 + ph * 2, 3.6 + ph * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(478, 366, 46 + ph * 22, 5.3 + ph * 2, 6.7 + ph * 2); ctx.stroke();
    ctx.restore();
  }
  ctx.save();
  ctx.translate(478, 300);
  for (let i = 0; i < 4; i++) {
    const ph = (t * 1.6 + i * 0.25) % 1;
    ctx.globalAlpha = 1 - ph;
    sparkle(ctx, Math.cos(i * 1.57) * (16 + ph * 16), Math.sin(i * 1.57) * (10 + ph * 12), 4, '#FFE9A0');
  }
  ctx.restore();
  namePlate26(ctx, 478, 262, '孙悟空 · 紧箍陷肉', 'WUKONG IN AGONY', 12);
  bubble26(ctx, 470, 330, getLang() === 'zh'
    ? ['师父莫念！有话好说！']
    : ['Master, stop! Let us talk!'], 470, 11);

  // 紧箍咒（咒文牌 + 咒环）
  ctx.save();
  ctx.translate(478, 208);
  oRR(ctx, -108, -16, 216, 32, 6, 'rgba(120,28,24,0.92)', '#FFD87A', 2);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `800 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '紧箍咒 · 唵嘛呢叭咪吽' : 'THE HEADBAND SPELL', 0, 1);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.save();
  ctx.globalAlpha = 0.8 + Math.sin(t * 5) * 0.18;
  ctx.strokeStyle = '#FFD24A'; ctx.lineWidth = 3.4;
  for (let i = 0; i < 3; i++) {
    const rr2 = 52 + i * 18;
    ctx.beginPath();
    ctx.arc(478, 340, rr2, t * 3 + i, t * 3 + i + Math.PI * 1.2);
    ctx.stroke();
  }
  ctx.restore();

  /* ---- 沙僧（左，苦劝） ---- */
  ctx.save();
  ctx.translate(196, 424);
  ctx.scale(1.86, 1.86);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' }; ps.blink = 0;
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  namePlate26(ctx, 196, 300, '沙僧', 'SHA MONK', 13);
  bubble26(ctx, 168, 214, getLang() === 'zh'
    ? ['师父息怒！师兄一路', '降妖除怪，饶他这遭罢！']
    : ['Master, calm yourself! He has', 'fought demons all the way —', 'forgive him this once!'], 196);

  /* ---- 唐僧（右，闭目念咒） ---- */
  ctx.save();
  ctx.translate(704, 424);
  ctx.scale(1.86, 1.86);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0.25;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate26(ctx, 704, 300, '唐僧', 'TANG MONK', 13);
  // 念咒波纹（自唐僧向悟空）
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.7 + i * 0.25) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.8;
    ctx.strokeStyle = '#FFD87A'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(690, 344, 16 + ph * 90, Math.PI * 0.74, Math.PI * 1.26);
    ctx.stroke();
    ctx.restore();
  }
  ctx.save();
  ctx.translate(704, 340);
  oRR(ctx, -52, -14, 104, 28, 5, 'rgba(120,28,24,0.92)', '#FFD87A', 1.8);
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `700 14px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '念动真言' : 'RECITING', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  bubble26(ctx, 726, 214, getLang() === 'zh'
    ? ['猴头！你今日连伤三命，', '我如何再留你？']
    : ['Ape! Three lives today —', 'how can I keep you any longer?'], 700);

  /* ---- 八戒（最右，得意） ---- */
  ctx.save();
  ctx.translate(866, 424);
  ctx.scale(1.78, 1.78);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' }; pb.noSword = true; pb.blink = 0;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate26(ctx, 866, 300, '猪八戒', 'BAJIE', 13);
  // 得意（小弧笑 + 「哼」）
  ctx.fillStyle = '#FFE9A0';
  ctx.font = `700 13px ${FONT}`;
  ctx.fillText(getLang() === 'zh' ? '哼～' : 'hmph~', 884, 330);
}

/* ---------------- 结局幕：恨逐美猴王 ---------------- */
function sceneExpel26(ctx, t, prog) {
  bg26(ctx, t);
  // 远景：波月洞（前路凶险，只露冷色洞口）
  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = '#3A3A4E';
  ctx.beginPath();
  ctx.moveTo(900, 424); ctx.quadraticCurveTo(908, 330, 962, 306);
  ctx.quadraticCurveTo(1018, 330, 1026, 424);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1A1620';
  ctx.beginPath();
  ctx.moveTo(946, 424); ctx.quadraticCurveTo(948, 366, 968, 360);
  ctx.quadraticCurveTo(988, 366, 990, 424);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  namePlate26(ctx, 962, 292, '前路 · 波月洞', 'AHEAD: MOON-WAVE CAVE', 11);

  /* ---- 唐僧（中，掷出贬书） ---- */
  ctx.save();
  ctx.translate(596, 424);
  ctx.scale(1.86, 1.86);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' }; pt.blink = 0;
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  namePlate26(ctx, 596, 300, '唐僧', 'TANG MONK', 13);

  /* ---- 贬书（自唐僧手掷出，飘向悟空） ---- */
  const fp = (t * 0.35) % 1;
  ctx.save();
  ctx.translate(520 - fp * 60, 356 + Math.sin(t * 2) * 8);
  ctx.rotate(-0.3 + Math.sin(t * 1.6) * 0.14);
  drawLetterPaper(ctx, 0, 0, t, 1.15, 0);
  ctx.restore();
  bubble26(ctx, 700, 218, getLang() === 'zh'
    ? ['猴头，执此为照！', '再不要你做徒弟了！']
    : ['Ape — take this as warrant!', 'You are no disciple of mine!'], 620);

  /* ---- 悟空（左，接过贬书，四拜师父） ---- */
  ctx.save();
  ctx.translate(300, 424);
  ctx.scale(1.9, 1.62);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: false };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  namePlate26(ctx, 300, 300, '孙悟空', 'SUN WUKONG', 13);
  // 四拜（拱手躬身）+ 拜数记号
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.8 + i * 0.25) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.8;
    ctx.fillStyle = '#FFE9A8';
    ctx.font = `700 ${12 + ph * 4}px ${FONT}`;
    ctx.fillText('拜', 250 + i * 20, 388 - ph * 26);
    ctx.restore();
  }
  bubble26(ctx, 322, 224, getLang() === 'zh'
    ? ['师父，弟子拜别了。', '沙师弟，好生护持师父！']
    : ['Master — I take my leave.', 'Brother Sha, guard him well!'], 312);

  /* ---- 沙僧（右，含泪相送） ---- */
  ctx.save();
  ctx.translate(452, 424);
  ctx.scale(1.72, 1.72);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' }; ps.blink = 0;
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  namePlate26(ctx, 452, 310, '沙僧', 'SHA MONK', 13);

  /* ---- 八戒（右后，别过头去） ---- */
  ctx.save();
  ctx.translate(736, 424);
  ctx.scale(1.74, 1.74);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' }; pb.noSword = true; pb.blink = 0;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  namePlate26(ctx, 736, 306, '猪八戒', 'BAJIE', 13);

  /* ---- 筋斗云（远去）+ 悟空回头一望 ---- */
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.3 + i * 0.2) % 1;
    const cx2 = 290 - ph * 190;
    const cy2 = 300 - ph * 150;
    ctx.save();
    ctx.globalAlpha = (1 - ph) * 0.65;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(cx2, cy2, 12 + ph * 12, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(cx2 + 14, cy2 + 4, 9 + ph * 9, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(cx2 - 14, cy2 + 5, 8 + ph * 8, 0, TAU); ctx.fill();
    ctx.restore();
  }
  namePlate26(ctx, 190, 214, '一个筋斗云 · 回花果山', 'SOMERSAULT CLOUD HOME', 12);

  /* ---- 落款：第四十六回预兆 ---- */
  ctx.save();
  ctx.translate(520, 396);
  oRR(ctx, -150, -15, 300, 30, 5, 'rgba(14,12,10,0.82)', 'rgba(232,196,90,0.7)', 1.4);
  ctx.fillStyle = '#F6E6B8';
  ctx.font = `600 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh'
    ? '这一走，师父前头便是黄袍怪的波月洞'
    : 'Ahead of the master now: the Moon-Wave Cave', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

export const art = {
  ...BJ,
  name: 'baigujing',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...BJ.scenes,
    spell: sceneSpell,
    expel: sceneExpel26,
  },
};
