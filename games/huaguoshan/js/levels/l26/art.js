// ============================================================
//  levels/l26/art.js —— 27-4 · 恨逐美猴王（theme: baigujing，派生自 l25）
//  终点：飘落的贬书（goalKind: letter）
//  两幕：紧箍咒 / 拜别（结局幕复用 l25 的 expel）
// ============================================================
import { art as BJ } from '../l25/art.js';
import { W, H, TAU, FONT, INK, sparkle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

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
function sceneSpell(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#241E2A');
  g.addColorStop(0.34, '#5A4650');
  g.addColorStop(0.66, '#A88A70');
  g.addColorStop(1, '#1E1A16');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(46,36,44,0.85)';
  ctx.beginPath();
  ctx.moveTo(0, 356);
  ctx.quadraticCurveTo(240, 254, 480, 348);
  ctx.quadraticCurveTo(720, 258, W, 356);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#22201C';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#38342E';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 悟空（中，抱头翻滚在地，棒脱手）
  ctx.save();
  ctx.translate(520, 470);
  ctx.rotate(-1.15 + Math.sin(t * 6) * 0.06);   // 痛得翻滚
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath(); ctx.ellipse(0, 6, 60, 12, 0, 0, TAU); ctx.fill();
  ctx.scale(2.6, 2.6);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 脱手的金箍棒
  ctx.save();
  ctx.translate(660, 464);
  ctx.rotate(0.1);
  ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-64, 0); ctx.lineTo(64, 0); ctx.stroke();
  ctx.strokeStyle = '#C8362E'; ctx.lineWidth = 5.4;
  ctx.beginPath(); ctx.moveTo(-62, 0); ctx.lineTo(62, 0); ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.fillRect(-70, -7, 12, 14); ctx.fillRect(58, -7, 12, 14);
  ctx.restore();

  // 紧箍咒的咒环（绕悟空头上，金环 + 咒文）
  ctx.save();
  ctx.globalAlpha = 0.8 + Math.sin(t * 5) * 0.18;
  ctx.strokeStyle = '#FFD24A'; ctx.lineWidth = 4;
  for (let i = 0; i < 3; i++) {
    const rr2 = 34 + i * 16;
    ctx.beginPath();
    ctx.arc(520, 400, rr2, t * 3 + i, t * 3 + i + Math.PI * 1.3);
    ctx.stroke();
  }
  ctx.fillStyle = '#FFE9A8';
  ctx.font = `800 18px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('唵 嘛 呢 叭 咪 吽', 520, 300);
  ctx.restore();
  // 痛（符号）
  ctx.save();
  ctx.globalAlpha = 0.7 + Math.sin(t * 6) * 0.25;
  ctx.fillStyle = '#FFD86A';
  ctx.font = `800 30px ${FONT}`;
  ctx.fillText('！', 470, 330);
  ctx.fillText('！', 580, 344);
  ctx.restore();

  // 唐僧（右，闭目合掌念咒）
  ctx.save();
  ctx.translate(760, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  pt.blink = 0.2;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 八戒（最右，得意）
  ctx.save();
  ctx.translate(900, 470); ctx.scale(2.2, 2.2);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true;
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 沙僧（左，欲劝）
  ctx.save();
  ctx.translate(240, 470); ctx.scale(2.4, 2.4);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' };
  drawHeroBody(ctx, ps, t);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const px = ((i * 149 + t * (34 + (i % 4) * 14)) % (W + 60)) - 30;
    const py = 120 + ((i * 83 + t * 24) % 280);
    ctx.fillStyle = `rgba(236,224,206,${0.14 + (i % 3) * 0.05})`;
    ctx.beginPath(); ctx.arc(px, py, 2 + (i % 3), 0, TAU); ctx.fill();
  }
}

export const art = {
  ...BJ,
  name: 'baigujing',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...BJ.scenes,
    spell: sceneSpell,
  },
};
