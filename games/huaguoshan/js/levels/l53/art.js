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
function sceneVillage(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1A1E30');
  g.addColorStop(0.34, '#3A3A50');
  g.addColorStop(0.7, '#8A6A4A');
  g.addColorStop(1, '#141010');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 村舍
  for (let i = 0; i < 3; i++) {
    const hx = 40 + i * 320;
    ctx.fillStyle = '#4A3E30';
    ctx.fillRect(hx, 300, 180, 170);
    ctx.fillStyle = '#33343A';
    ctx.beginPath();
    ctx.moveTo(hx - 20, 300); ctx.quadraticCurveTo(hx + 90, 240, hx + 200, 300);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = `rgba(255,206,120,${0.5 + Math.sin(t * 1.6 + i) * 0.1})`;
    ctx.fillRect(hx + 30, 330, 44, 38);
  }
  ctx.fillStyle = '#241C14';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A2E20';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 陈家庄老者（左，拄杖）
  ctx.save();
  ctx.translate(280, 470); ctx.scale(2.3, 2.3);
  // 短褐 + 白须
  ctx.fillStyle = '#8A7A5E';
  ctx.beginPath();
  ctx.moveTo(-11, 0); ctx.quadraticCurveTo(-14, -30, -6, -40);
  ctx.lineTo(6, -40); ctx.quadraticCurveTo(14, -30, 11, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  sph(ctx, 0, -50, 8.6, 9, '#E8D0B6', '#DCC0A4', '#BFA088', INK, 1.3);
  ctx.fillStyle = '#E4E4E0';
  ctx.beginPath();
  ctx.moveTo(-8, -44); ctx.quadraticCurveTo(-6, -20, 0, -12);
  ctx.quadraticCurveTo(6, -20, 8, -44); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#22181A';
  ctx.beginPath(); ctx.arc(0, -56, 8.6, Math.PI, 0); ctx.fill();
  // 拐杖
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(18, -44); ctx.stroke();
  ctx.restore();

  // 唐僧（中，合掌）
  ctx.save();
  ctx.translate(520, 470); ctx.scale(2.4, 2.4);
  const pt = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pt.hero = { body: 'tangseng' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pt, t);
  ctx.restore();
  // 悟空（右，转睛想计）
  ctx.save();
  ctx.translate(780, 470); ctx.scale(2.4, 2.4);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: true, cloud: true };
  ctx.scale(-1, 1);
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();

  // 老者话泡
  ctx.save();
  ctx.translate(300, 176);
  oRR(ctx, -152, -42, 304, 80, 14, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(72, 34); ctx.lineTo(96, 56); ctx.lineTo(50, 34);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('这通天河有个灵感大王，每年', 0, -20);
  ctx.fillText('要一对童男童女，今年轮到我家！', 0, 4);
  ctx.fillText('长老若能救得孩儿……', 0, 28);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(800, 200);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('不妨，我替你送去！', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 16; i++) {
    const ph = (t * 0.3 + i * 0.0625) % 1;
    sparkle(ctx, 40 + (i * 143) % (W - 80), 40 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
  }
}

/* ---------------- 结局幕：变童男童女 ---------------- */
function sceneDisguise(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#181E2E');
  g.addColorStop(0.36, '#32364A');
  g.addColorStop(0.7, '#7A6250');
  g.addColorStop(1, '#100E10');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#241C14';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#3A2E20';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 庙（中）
  drawShrine(ctx, 600, 470, t, 1.5);

  // 供桌前的供品（悟空八戒已变作童男童女，坐在供桌上）
  // 童男（悟空变）：左
  ctx.save();
  ctx.translate(544, 402);
  ctx.scale(1.2, 1.2);
  const pm = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pm.form = { armor: true, staff: false, cloud: false };
  // 缩小成孩形：只画头与身（用 monkey 本体 + 小童子衣）
  ctx.fillStyle = '#6AA8C8';
  ctx.beginPath();
  ctx.moveTo(-13, 0); ctx.quadraticCurveTo(-16, -28, -8, -36);
  ctx.lineTo(8, -36); ctx.quadraticCurveTo(16, -28, 13, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  // 童子头（悟空猴面）
  drawMonkeyBody(ctx, pm, t);
  ctx.restore();
  // 童女（八戒变）：右
  ctx.save();
  ctx.translate(660, 402);
  ctx.scale(1.15, 1.15);
  ctx.fillStyle = '#E8A0B8';
  ctx.beginPath();
  ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-18, -30, -8, -38);
  ctx.lineTo(8, -38); ctx.quadraticCurveTo(18, -30, 14, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.stroke();
  const pb = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true;
  drawHeroBody(ctx, pb, t);
  ctx.restore();

  // 八戒（变女身）抱怨话泡
  ctx.save();
  ctx.translate(740, 150);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-40, 26); ctx.lineTo(-64, 48); ctx.lineTo(-18, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('叫老猪扮童女，像么？', 0, -1);
  ctx.restore();
  // 悟空话泡
  ctx.save();
  ctx.translate(430, 176);
  oRR(ctx, -116, -30, 232, 60, 13, 'rgba(255,252,238,0.95)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(40, 26); ctx.lineTo(64, 48); ctx.lineTo(20, 26);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.95)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('我变童男，你变童女，等妖怪上钩', 0, -1);
  ctx.restore();

  ctx.restore();

  for (let i = 0; i < 18; i++) {
    const ph = (t * 0.34 + i * 0.056) % 1;
    sparkle(ctx, 40 + (i * 149) % (W - 80), 30 + ph * 320, 2.4 + (i % 3), i % 2 ? '#FFE8B0' : '#FFFFFF');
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
