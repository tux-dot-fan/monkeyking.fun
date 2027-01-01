// ============================================================
//  levels/l51/art.js —— 46-2 · 隔板猜枚（theme: caimei，基于 l50 yunti 派生）
//  第46回：国王以红漆大柜藏物，唐僧猜「山河社稷袄 乾坤地理裙」
//  终点「红漆大柜」（goalKind: cabinet）
//  两幕：抬柜藏物 / 开柜猜中
// ============================================================
import { art as YT } from '../l50/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 红漆大柜（可复用） ---------------- */
export function drawCabinet(ctx, x, y, t, s = 1, open = 0, item = 'robe') {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // 柜身
  const rg = ctx.createLinearGradient(-110, -220, 110, 0);
  rg.addColorStop(0, '#B02A24'); rg.addColorStop(0.5, '#8A1E1A'); rg.addColorStop(1, '#5A1210');
  ctx.fillStyle = rg;
  ctx.fillRect(-110, -220, 220, 220);
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(-110, -220, 220, 220);
  // 金边
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 5;
  ctx.strokeRect(-102, -212, 204, 204);
  // 柜顶檐
  ctx.fillStyle = '#6A1614';
  ctx.fillRect(-126, -244, 252, 26);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.strokeRect(-126, -244, 252, 26);
  // 铜钉
  ctx.fillStyle = '#E8C45A';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath(); ctx.arc(-96 + i * 38, -212 + 4, 4, 0, TAU); ctx.fill();
  }
  // 两块柜门（open 0..1 表示打开）
  const gap = open * 70;
  for (const sd of [-1, 1]) {
    ctx.save();
    ctx.translate(sd * (gap * 0.5), 0);
    ctx.fillStyle = '#A82420';
    ctx.fillRect(sd < 0 ? -96 : 2, -206, 94, 196);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
    ctx.strokeRect(sd < 0 ? -96 : 2, -206, 94, 196);
    // 门上铜环
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(sd * 8, -110, 12, 0, TAU);
    ctx.stroke();
    // 花纹
    ctx.strokeStyle = 'rgba(232,196,90,0.55)'; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(sd * 48, -150, 22, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }
  // 门缝里透出的光（里面藏着东西）
  if (open > 0.02) {
    const ig = ctx.createLinearGradient(0, -206, 0, -10);
    ig.addColorStop(0, `rgba(255,240,190,${0.4 * open})`);
    ig.addColorStop(1, 'rgba(255,220,140,0)');
    ctx.fillStyle = ig;
    ctx.fillRect(-gap * 0.5 - 4, -206, gap + 8, 200);
    // 柜中的东西
    if (item === 'robe') {
      // 破衲衣（悟空变出的破僧衣）
      ctx.fillStyle = '#8A7A5A';
      ctx.beginPath();
      ctx.moveTo(-34, -40); ctx.quadraticCurveTo(-40, -120, -16, -150);
      ctx.lineTo(18, -150); ctx.quadraticCurveTo(42, -120, 36, -40);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
      // 破洞补丁
      ctx.fillStyle = '#6A5A3A';
      for (const [dx, dy] of [[-12, -100], [10, -76], [-4, -56]]) {
        ctx.beginPath(); ctx.ellipse(dx, dy, 8, 6, 0.4, 0, TAU); ctx.fill();
      }
    } else if (item === 'pit') {
      // 桃核
      ctx.fillStyle = '#8A5A2E';
      ctx.beginPath(); ctx.ellipse(0, -70, 22, 30, 0.1, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#5A3A1E'; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.strokeStyle = 'rgba(90,58,30,0.6)'; ctx.lineWidth = 2;
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath(); ctx.moveTo(i * 10, -92); ctx.lineTo(i * 10, -48); ctx.stroke();
      }
    } else {
      // 道冠（被变成的破物）
      ctx.fillStyle = '#C8A050';
      ctx.beginPath(); ctx.ellipse(0, -80, 28, 14, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    }
  }
  ctx.restore();
}

/* ---------------- 背景：朝堂（龙柱 + 御阶） ---------------- */
function drawChaoBg(ctx, t, camX) {
  YT.drawBackground(ctx, t, camX);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(36,26,40,0.8)');
  g.addColorStop(0.5, 'rgba(70,44,44,0.6)');
  g.addColorStop(1, 'rgba(20,14,12,0.86)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 殿柱（金红，视差 0.5）
  for (let i = 0; i < 6; i++) {
    const px = ((i * 260 - camX * 0.5) % (W + 400) + W + 400) % (W + 400) - 200;
    ctx.fillStyle = '#8E2620';
    ctx.fillRect(px - 18, 60, 36, 420);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.strokeRect(px - 18, 60, 36, 420);
    // 柱头金饰
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px - 24, 50, 48, 18);
    // 盘龙纹（几道弧）
    ctx.strokeStyle = 'rgba(232,196,90,0.5)'; ctx.lineWidth = 3;
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.arc(px, 130 + k * 100, 14, 0.2 * Math.PI, 1.4 * Math.PI);
      ctx.stroke();
    }
  }
  // 御阶（地面）
  ctx.fillStyle = '#3A2A20';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#C8A050';
  ctx.fillRect(0, 470, W, 5);
  // 殿上灯（宫灯）
  for (let i = 0; i < 4; i++) {
    const px = ((i * 320 - camX * 0.55) % (W + 320) + W + 320) % (W + 320) - 160;
    const sway = Math.sin(t * 1.2 + i) * 6;
    ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px + sway, 60); ctx.stroke();
    const lg = ctx.createRadialGradient(px + sway, 84, 4, px + sway, 84, 90);
    lg.addColorStop(0, `rgba(255,214,130,${0.5 + Math.sin(t * 2 + i) * 0.1})`);
    lg.addColorStop(1, 'rgba(255,180,80,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(px + sway, 84, 90, 0, TAU); ctx.fill();
    ctx.fillStyle = '#C8362E';
    ctx.beginPath(); ctx.ellipse(px + sway, 84, 16, 22, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2; ctx.stroke();
  }
}

/* ---------------- 终点：红漆大柜（goalKind: cabinet） ---------------- */
function drawCabinetGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 380 || x + w < -380) return;
  const cx = x + w / 2, by = y + h;

  // 柜上金光
  const gl = ctx.createRadialGradient(cx, by - 180, 30, cx, by - 180, 340);
  gl.addColorStop(0, `rgba(255,236,160,${0.26 + Math.sin(t * 1.8) * 0.07})`);
  gl.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(cx - 360, by - 520, 720, 560);

  // 柜子（缓缓开合，露出破衲衣）
  const open = 0.25 + Math.abs(Math.sin(t * 0.8)) * 0.75;
  drawCabinet(ctx, cx, by, t, 1.5, open, 'robe');
  // 柜前隔板（那道「隔板」）
  ctx.fillStyle = '#8A6A3A';
  ctx.fillRect(cx - 230, by - 46, 460, 16);
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.strokeRect(cx - 230, by - 46, 460, 16);
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(cx - 200 + i * 100, by - 46); ctx.lineTo(cx - 200 + i * 100, by - 12);
    ctx.lineWidth = 6; ctx.strokeStyle = '#6A4A2A'; ctx.stroke();
  }
  // 小虫（悟空变）在柜缝
  ctx.save();
  ctx.translate(cx + 60, by - 300 + Math.sin(t * 2) * 6);
  ctx.fillStyle = '#3A5A8A';
  ctx.beginPath(); ctx.ellipse(0, 0, 12, 8, 0.3, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(220,240,255,0.75)';
  ctx.beginPath(); ctx.ellipse(-4, -10, 10, 5, -0.6, 0, TAU); ctx.fill();
  ctx.restore();

  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.4 + i * 0.05) % 1;
    sparkle(ctx, cx - 200 + (i * 53) % 400, by - 30 - ph * 420, 2.6 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

function drawEntities(ctx, world, t) {
  if (!world.player || !world.level || world.level.goalKind !== 'cabinet') {
    YT.drawEntities(ctx, world, t);
    return;
  }
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  YT.drawEntities(ctx, w2, t);
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    if (e.x + e.w < cam - 380 || e.x > cam + W + 380) continue;
    drawCabinetGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：抬柜藏物 ---------------- */
function sceneCabinet(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1C2E');
  g.addColorStop(0.36, '#5A3438');
  g.addColorStop(0.7, '#B08A56');
  g.addColorStop(1, '#1E1410');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 殿柱
  for (const px of [90, 230, 880, 1010]) {
    ctx.fillStyle = '#8E2620';
    ctx.fillRect(px - 18, 40, 36, 430);
    ctx.fillStyle = '#E8C45A';
    ctx.fillRect(px - 24, 30, 48, 16);
  }
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#C8A050';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 大柜（中，关着）
  drawCabinet(ctx, 560, 470, t, 1.55, 0, 'robe');
  // 柜里透出一点光
  const cg = ctx.createRadialGradient(560, 320, 6, 560, 320, 130);
  cg.addColorStop(0, `rgba(255,236,170,${0.3 + Math.sin(t * 2) * 0.1})`);
  cg.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = cg;
  ctx.beginPath(); ctx.arc(560, 320, 130, 0, TAU); ctx.fill();

  // 国王（左，指着柜子出题）
  ctx.save();
  ctx.translate(230, 470); ctx.scale(2.5, 2.5);
  const pk = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pk.hero = { body: 'taizong' };
  pk.noSword = true;
  drawHeroBody(ctx, pk, t);
  ctx.restore();

  // 唐僧（右，合掌猜枚）
  ctx.save();
  ctx.translate(820, 470); ctx.scale(2.5, 2.5);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();

  // 国王话泡
  ctx.save();
  ctx.translate(230, 196);
  oRR(ctx, -126, -32, 252, 62, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 28); ctx.lineTo(64, 50); ctx.lineTo(20, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('柜中藏物，猜中者为胜！', 0, -1);
  ctx.restore();
  // 唐僧话泡
  ctx.save();
  ctx.translate(800, 190);
  oRR(ctx, -128, -32, 256, 62, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 28); ctx.lineTo(-64, 50); ctx.lineTo(-18, 28);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('柜中是山河社稷袄', 0, -12);
  ctx.fillText('乾坤地理裙！', 0, 12);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：开柜猜中 ---------------- */
function sceneGuess(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1C2E');
  g.addColorStop(0.36, '#5A3438');
  g.addColorStop(0.7, '#C09A66');
  g.addColorStop(1, '#1E1410');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  for (const px of [80, 220, 900, 1010]) {
    ctx.fillStyle = '#8E2620';
    ctx.fillRect(px - 18, 40, 36, 430);
  }
  ctx.fillStyle = '#2A2018';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#C8A050';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 大柜（全开，里面是破僧衣）
  drawCabinet(ctx, 520, 470, t, 1.6, 1.0, 'robe');
  // 柜门打开的金光
  const og = ctx.createRadialGradient(520, 340, 10, 520, 340, 220);
  og.addColorStop(0, `rgba(255,240,180,${0.4 + Math.sin(t * 2.2) * 0.1})`);
  og.addColorStop(1, 'rgba(255,220,130,0)');
  ctx.fillStyle = og;
  ctx.beginPath(); ctx.arc(520, 340, 220, 0, TAU); ctx.fill();

  // 国王（左，大笑）
  ctx.save();
  ctx.translate(200, 470); ctx.scale(2.4, 2.4);
  const pk = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pk.hero = { body: 'taizong' };
  pk.noSword = true;
  drawHeroBody(ctx, pk, t);
  ctx.restore();
  // 虎力（右，傻眼）
  ctx.save();
  ctx.translate(860, 470); ctx.scale(2.3, 2.3);
  const p2 = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  p2.hero = { body: 'sha' };
  p2.noSword = true;
  drawHeroBody(ctx, p2, t);
  ctx.restore();

  // 国王话泡
  ctx.save();
  ctx.translate(220, 176);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('哈哈！果然是件破衲衣！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

export const art = {
  ...YT,
  name: 'caimei',
  staticTiles: true,
  drawBackground: drawChaoBg,
  drawEntities,
  scenes: {
    ...YT.scenes,
    cabinet: sceneCabinet,
    guess: sceneGuess,
  },
};
