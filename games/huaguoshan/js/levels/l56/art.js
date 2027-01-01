// ============================================================
//  levels/l56/art.js —— 49-1 · 鱼篮观音（theme: yulan，基于 l44 shancai 派生）
//  第49回：悟空请观音，观音以竹篮收金鱼精；老鼋驮师徒过通天河
//  终点「鱼篮观音」（goalKind: basket）
//  两幕：观音现鱼篮 / 老鼋驮渡
// ============================================================
import { art as SC, drawGuanyin } from '../l44/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 竹篮（篮中金鱼） ---------------- */
export function drawBasket(ctx, x, y, t, s = 1.6, withFish = true) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 篮身（竹编）
  ctx.fillStyle = '#C8A860';
  ctx.beginPath();
  ctx.moveTo(-40, -46);
  ctx.quadraticCurveTo(-34, 0, 0, 6);
  ctx.quadraticCurveTo(34, 0, 40, -46);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#6A4E20'; ctx.lineWidth = 3; ctx.stroke();
  // 编纹
  ctx.strokeStyle = 'rgba(106,78,32,0.6)'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-38 + i * 3, -36 + i * 10);
    ctx.quadraticCurveTo(0, -24 + i * 10, 38 - i * 3, -36 + i * 10);
    ctx.stroke();
  }
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 14, -44); ctx.lineTo(i * 11, 0); ctx.stroke();
  }
  // 篮口
  ctx.strokeStyle = '#8A6A2A'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.ellipse(0, -46, 40, 12, 0, 0, TAU); ctx.stroke();
  // 提梁
  ctx.strokeStyle = '#8A6A2A'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, -48, 40, Math.PI, 0); ctx.stroke();
  // 篮中金鱼
  if (withFish) {
    const bob = Math.sin(t * 2.4) * 5;
    ctx.save();
    ctx.translate(0, -54 + bob);
    // 身
    const fg = ctx.createLinearGradient(-26, 0, 26, 0);
    fg.addColorStop(0, '#FFC24A'); fg.addColorStop(0.5, '#FFE08A'); fg.addColorStop(1, '#E89A2A');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.ellipse(0, 0, 26, 16, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#8A5A10'; ctx.lineWidth = 2.4; ctx.stroke();
    // 尾
    ctx.fillStyle = '#FFD86A';
    ctx.beginPath();
    ctx.moveTo(24, 0); ctx.lineTo(46, -14); ctx.lineTo(42, 0); ctx.lineTo(46, 14);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8A5A10'; ctx.lineWidth = 2; ctx.stroke();
    // 眼
    ctx.fillStyle = '#2A1E10';
    ctx.beginPath(); ctx.arc(-14, -4, 3, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFF6D0';
    ctx.beginPath(); ctx.arc(-15, -5, 1.2, 0, TAU); ctx.fill();
    // 鳞
    ctx.strokeStyle = 'rgba(150,100,20,0.5)'; ctx.lineWidth = 1.8;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.arc(i * 8, 0, 7, 0.2 * Math.PI, 0.8 * Math.PI);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

/* ---------------- 老鼋（大白鳖） ---------------- */
export function drawOldTurtle(ctx, x, y, t, s = 1.4) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.2) * 4); ctx.scale(s, s);
  // 背甲（大扁椭圆 + 甲纹）
  const sg = ctx.createLinearGradient(0, -70, 0, 20);
  sg.addColorStop(0, '#6E7A62'); sg.addColorStop(1, '#3E4636');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.ellipse(0, -30, 150, 52, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3.4; ctx.stroke();
  // 甲纹（六角）
  ctx.strokeStyle = 'rgba(30,36,24,0.55)'; ctx.lineWidth = 3;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.ellipse(i * 44, -30, 26, 30, 0, 0, TAU);
    ctx.stroke();
  }
  // 腹甲边缘
  ctx.fillStyle = '#D8CEAA';
  ctx.beginPath(); ctx.ellipse(0, -4, 148, 16, 0, 0, Math.PI); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  // 头（伸向前）
  ctx.fillStyle = '#7A8A6E';
  ctx.beginPath();
  ctx.moveTo(-140, -34);
  ctx.quadraticCurveTo(-196, -46, -206, -28);
  ctx.quadraticCurveTo(-198, -8, -140, -6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 眼
  ctx.fillStyle = '#FFE066';
  ctx.beginPath(); ctx.arc(-184, -30, 5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1E2418';
  ctx.beginPath(); ctx.arc(-185, -30, 2.2, 0, TAU); ctx.fill();
  // 四鳍
  ctx.fillStyle = '#4E5A42';
  for (const [fx, fy, fr] of [[-110, 14, 0.5], [110, 14, -0.5], [-60, 20, 0.3], [70, 20, -0.3]]) {
    ctx.save(); ctx.translate(fx, fy); ctx.rotate(fr);
    ctx.beginPath(); ctx.ellipse(0, 6, 34, 14, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.restore();
  }
  // 尾
  ctx.beginPath();
  ctx.moveTo(140, -28); ctx.quadraticCurveTo(184, -24, 190, -44);
  ctx.quadraticCurveTo(160, -50, 140, -44); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.restore();
}

/* ---------------- 终点：鱼篮观音（goalKind: basket） ---------------- */
function drawBasketGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 420 || x + w < -420) return;
  const cx = x + w / 2, by = y + h;

  // 祥光
  const gl = ctx.createRadialGradient(cx, by - 220, 30, cx, by - 220, 400);
  gl.addColorStop(0, `rgba(255,250,220,${0.32 + Math.sin(t * 1.7) * 0.08})`);
  gl.addColorStop(1, 'rgba(255,240,180,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 420, by - 600, 840, 640);

  // 莲台
  ctx.fillStyle = '#F2E8D8';
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.ellipse(cx + i * 44, by - 12, 34, 16, i * 0.12, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#C8A0A8'; ctx.lineWidth = 2; ctx.stroke();
  }
  // 观音
  ctx.save();
  ctx.translate(cx, by - 26);
  drawGuanyin(ctx, 0, 0, t, 2.4);
  ctx.restore();
  // 手中竹篮（金鱼）
  drawBasket(ctx, cx + 120, by - 250, t, 1.8, true);

  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.4 + i * 0.042) % 1;
    sparkle(ctx, cx - 240 + (i * 61) % 480, by - 30 - ph * 480, 2.8 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'basket') {
    SC.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  SC.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 420 || e.x > cam + W + 420) continue;
    drawBasketGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：观音现鱼篮 ---------------- */
function sceneGuanyin(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1E3A58');
  g.addColorStop(0.36, '#3E6E9A');
  g.addColorStop(0.72, '#A8CFE0');
  g.addColorStop(1, '#0E2028');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 云海
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = `rgba(244,250,255,${0.16 + i * 0.06})`;
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      ctx.ellipse(100 + k * 210 + i * 40, 400 + i * 36 + Math.sin(t * 0.9 + k) * 6, 120, 30, 0, 0, TAU);
      ctx.fill();
    }
  }
  // 河面（下方）
  ctx.fillStyle = 'rgba(30,52,68,0.9)';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = 'rgba(150,196,214,0.5)';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 莲台 + 观音（中）
  ctx.fillStyle = '#F2E8D8';
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.ellipse(520 + i * 42, 456, 32, 15, i * 0.12, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#C8A0A8'; ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.save();
  ctx.translate(520, 440);
  drawGuanyin(ctx, 0, 0, t, 2.4);
  ctx.restore();
  // 竹篮
  drawBasket(ctx, 656, 236, t, 1.7, true);

  // 悟空（左，合掌求）
  ctx.save();
  ctx.translate(250, 470); ctx.scale(2.5, 2.5);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 八戒沙僧（右，跪）
  ctx.save();
  ctx.translate(860, 470); ctx.scale(2.4, 2.4);
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true;
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pb, t);
  ctx.restore();

  // 观音话泡
  ctx.save();
  ctx.translate(520, 130);
  oRR(ctx, -138, -32, 276, 62, 14, 'rgba(255,252,244,0.95)', '#C8A0A8', 2.4);
  ctx.beginPath();
  ctx.moveTo(60, 28); ctx.lineTo(84, 50); ctx.lineTo(36, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,244,0.95)'; ctx.fill();
  ctx.fillStyle = '#3A2242';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我这竹篮，正收得他！', 0, -1);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(240, 180);
  oRR(ctx, -110, -30, 220, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('菩萨救命！还我师父！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：老鼋驮渡 ---------------- */
function sceneTurtle(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A4A6A');
  g.addColorStop(0.36, '#5A86A8');
  g.addColorStop(0.7, '#B8D6DE');
  g.addColorStop(1, '#10202A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 大河
  const wg = ctx.createLinearGradient(0, 440, 0, H);
  wg.addColorStop(0, 'rgba(70,110,132,0.94)');
  wg.addColorStop(1, 'rgba(20,40,52,0.96)');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 440, W, H - 440);
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = `rgba(220,236,244,${0.2 + i * 0.06})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 30) {
      const yy = 470 + i * 34 + Math.sin(x * 0.028 + t * 1.4 + i) * 8;
      if (x === -20) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  ctx.save();
  ctx.translate(0, -74);

  // 老鼋（中，驮着师徒）
  drawOldTurtle(ctx, 600, 464, t, 1.5);
  // 师徒四人（鼋背上）
  const riders = [[400, 'tangseng', 1], [520, 'bajie', 0], [650, 'sha', 0], [780, 'wukong', 0]];
  for (const [rx, who, flip] of riders) {
    ctx.save();
    ctx.translate(rx, 372);
    ctx.scale(1.9, 1.9);
    if (who === 'wukong') {
      const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
      pm.form = { armor: true, staff: true, cloud: true };
      drawMonkeyBody(ctx, pm, t);
    } else {
      const pr = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
      pr.hero = { body: who };
      if (who === 'tangseng') { pr.noSword = true; } else { pr.noSword = true; }
      if (flip) ctx.scale(-1, 1);
      drawHeroBody(ctx, pr, t);
    }
    ctx.restore();
  }

  // 老鼋话泡
  ctx.save();
  ctx.translate(600, 156);
  oRR(ctx, -150, -34, 300, 68, 14, 'rgba(232,246,224,0.95)', '#3E4A32', 2.4);
  ctx.beginPath();
  ctx.moveTo(-40, 30); ctx.lineTo(-64, 52); ctx.lineTo(-18, 30);
  ctx.closePath(); ctx.fillStyle = 'rgba(232,246,224,0.95)'; ctx.fill();
  ctx.fillStyle = '#1E2818';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('大圣西去，到灵山代我问佛祖', 0, -12);
  ctx.fillText('几时得脱本壳，修成人身', 0, 12);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 300, 2.4 + (i % 3), i % 2 ? '#FFF6D0' : '#FFFFFF');
  }
}

export const art = {
  ...SC,
  name: 'yulan',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...SC.scenes,
    guanyin: sceneGuanyin,
    turtle: sceneTurtle,
  },
};
