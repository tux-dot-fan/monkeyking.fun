// ============================================================
//  levels/l13/art.js —— 5-2 · 蟠桃胜会（theme: yaochi，基于 peachgarden）
//  终点换瑶池仙宴长案 / 两幕：瑶池偷吃 · 兜率宫偷丹
// ============================================================
import { art as PG } from '../l12/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';

/* ---------------- 终点：瑶池仙宴（长案 + 仙酒 + 仙肴 + 匾） ---------------- */
function drawBanquetGoal(ctx, e, t, cam) {
  const x = e.x - cam, y = e.y, w = e.w || 64, h = e.h || 64;
  if (x > W + 280 || x + w < -280) return;
  const cx = x + w / 2, by = y + h;

  // 瑶池牌楼（金柱 + 匾）
  ctx.save();
  for (const sd of [-1, 1]) {
    const cg = ctx.createLinearGradient(cx + sd * 130 - 14, 0, cx + sd * 130 + 14, 0);
    cg.addColorStop(0, '#C89838'); cg.addColorStop(0.5, '#F2D480'); cg.addColorStop(1, '#C89838');
    ctx.fillStyle = cg;
    ctx.fillRect(cx + sd * 130 - 14, by - 210, 28, 210);
    ctx.fillStyle = '#FFF0C0';
    ctx.fillRect(cx + sd * 130 - 20, by - 216, 40, 12);
  }
  ctx.fillStyle = '#C89838';
  ctx.beginPath();
  ctx.moveTo(cx - 168, by - 206); ctx.quadraticCurveTo(cx, by - 262, cx + 168, by - 206);
  ctx.lineTo(cx + 150, by - 188); ctx.lineTo(cx - 150, by - 188); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8A6A2A'; ctx.lineWidth = 2; ctx.stroke();
  oRR(ctx, cx - 92, by - 184, 184, 42, 6, '#1E2A4A', '#E8C45A', 2.6);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 26px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('瑶 池 胜 会', cx, by - 162);
  ctx.restore();

  // 长案（两排，透视感：前一排大）
  for (const [dy, sc, aa] of [[0, 1, 1], [-34, 0.82, 0.85]]) {
    ctx.save();
    ctx.globalAlpha = aa;
    ctx.translate(cx, by - 6 + dy);
    ctx.scale(sc, sc);
    oRR(ctx, -118, -26, 236, 12, 4, '#7A4E24', INK, 1.4);
    oRR(ctx, -108, -16, 216, 14, 4, '#5A3418', INK, 1.2);
    ctx.fillStyle = '#B3322C';
    ctx.fillRect(-104, -16, 208, 10);
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 1.4;
    ctx.strokeRect(-104, -16, 208, 10);
    // 桌上仙品：酒坛 / 仙桃 / 玉盏 / 仙果
    for (const [px, kind] of [[-92, 'jar'], [-66, 'cup'], [-44, 'peach'], [-20, 'jar'], [4, 'cup'], [26, 'peach'], [50, 'cup'], [76, 'jar'], [98, 'peach']]) {
      if (kind === 'jar') {
        ctx.fillStyle = '#3E4A6A';
        ctx.beginPath(); ctx.ellipse(px, -34, 10, 12, 0, 0, TAU); ctx.fill();
        ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
        oRR(ctx, px - 5, -49, 10, 6, 2, '#E8C45A', INK, 1);
        oRR(ctx, px - 7, -40, 14, 5, 2, '#B3322C', null, 0);
      } else if (kind === 'cup') {
        oRR(ctx, px - 5, -40, 10, 12, 4, '#F2EED8', INK, 1.1);
        ctx.fillStyle = 'rgba(255,225,150,0.9)';
        ctx.beginPath(); ctx.ellipse(px, -40, 5, 2, 0, 0, TAU); ctx.fill();
      } else {
        const g = ctx.createRadialGradient(px - 3, -44, 1, px, -40, 10);
        g.addColorStop(0, '#FFE9E2'); g.addColorStop(1, '#F0808E');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(px, -40, 8.4, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(170,60,80,0.6)'; ctx.lineWidth = 1.1; ctx.stroke();
        ctx.fillStyle = '#7AB86A';
        ctx.beginPath(); ctx.ellipse(px + 4, -46, 4, 2, -0.5, 0, TAU); ctx.fill();
      }
    }
    ctx.restore();
  }

  // 仙雾 + 星屑
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.12 + i * 0.33) % 1;
    const px = cx - 170 + ph * 340;
    const fg = ctx.createRadialGradient(px, by - 70, 6, px, by - 70, 90);
    fg.addColorStop(0, 'rgba(255,250,236,0.28)');
    fg.addColorStop(1, 'rgba(255,246,226,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(px - 100, by - 170, 200, 200);
  }
  for (let i = 0; i < 12; i++) {
    const ph = (t * 0.42 + i * 0.08) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, cx - 110 + (i * 41) % 220, by - 20 - ph * 190, 2.4 + (i % 3), '#FFF2C8');
    ctx.restore();
  }
}

function drawEntities(ctx, world, t) {
  if (!(world.level && world.level.goalKind === 'banquet')) { PG.drawEntities(ctx, world, t); return; }
  // 借用 peachgarden 的实体绘制（守园力士/仙鹤/桃树…），仅把 goal 换成瑶池仙宴
  const w2 = Object.assign(Object.create(Object.getPrototypeOf(world)), world, {
    entities: world.entities.filter((e) => e.kind !== 'goal'),
  });
  PG.drawEntities(ctx, w2, t);
  for (const e of world.entities) {
    if (e.kind !== 'goal') continue;
    const cam = world.cam.x;
    if (e.x + e.w < cam - 300 || e.x > cam + W + 300) continue;
    drawBanquetGoal(ctx, e, t, cam);
  }
}

/* ---------------- 序幕：瑶池偷吃仙宴 ---------------- */
function sceneYaochi(ctx, t, prog) {
  PG.drawBackground(ctx, t, 0);

  // 云雾大殿
  ctx.fillStyle = 'rgba(255,252,244,0.94)';
  for (let i = 0; i < 10; i++) ctx.beginPath(), ctx.arc(30 + i * 110, 470, 46, 0, TAU), ctx.fill();

  // 匾额
  oRR(ctx, W / 2 - 120, 44, 240, 48, 6, '#1E2A4A', '#E8C45A', 2.8);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 28px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('瑶 池 仙 宴', W / 2, 68);

  // 三张长案一字排开
  for (let k = 0; k < 3; k++) {
    const tx = 180 + k * 320, ty = 440;
    oRR(ctx, tx - 120, ty - 26, 240, 12, 4, '#7A4E24', INK, 1.4);
    oRR(ctx, tx - 110, ty - 16, 220, 14, 4, '#5A3418', INK, 1.2);
    ctx.fillStyle = '#B3322C'; ctx.fillRect(tx - 106, ty - 16, 212, 10);
    ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 1.4; ctx.strokeRect(tx - 106, ty - 16, 212, 10);
    for (const [dx, kind] of [[-88, 'jar'], [-58, 'cup'], [-30, 'peach'], [0, 'jar'], [30, 'cup'], [58, 'peach'], [88, 'cup']]) {
      const px = tx + dx;
      if (kind === 'jar') {
        ctx.fillStyle = '#3E4A6A';
        ctx.beginPath(); ctx.ellipse(px, ty - 34, 10, 12, 0, 0, TAU); ctx.fill();
        ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.stroke();
        oRR(ctx, px - 5, ty - 49, 10, 6, 2, '#E8C45A', INK, 1);
      } else if (kind === 'cup') {
        oRR(ctx, px - 5, ty - 40, 10, 12, 4, '#F2EED8', INK, 1.1);
      } else {
        ctx.fillStyle = '#F08A96';
        ctx.beginPath(); ctx.arc(px, ty - 40, 8, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(170,60,80,0.6)'; ctx.lineWidth = 1.1; ctx.stroke();
      }
    }
  }

  // 悟空（中，抱着酒坛仰头喝）
  ctx.save();
  ctx.translate(520, 442); ctx.scale(2.9, 2.9);
  ctx.translate(0, Math.sin(t * 1.7) * 1.1);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, form: { armor: true, staff: true, cloud: true } }), t);
  ctx.restore();
  // 大酒坛（倾斜，酒线流出）
  ctx.save();
  ctx.translate(576, 380);
  ctx.rotate(0.55 + Math.sin(t * 2) * 0.05);
  ctx.fillStyle = '#3E4A6A';
  ctx.beginPath(); ctx.ellipse(0, 0, 22, 28, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  oRR(ctx, -10, -34, 20, 10, 4, '#E8C45A', INK, 1.2);
  oRR(ctx, -14, -8, 28, 9, 4, '#B3322C', null, 0);
  ctx.restore();
  // 酒线
  ctx.strokeStyle = 'rgba(255,236,190,0.85)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(598, 372);
  ctx.quadraticCurveTo(614 + Math.sin(t * 5) * 4, 404, 606, 448);
  ctx.stroke();

  // 云雾 & 金屑
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.12 + i * 0.33) % 1;
    const px = ph * (W + 300) - 150;
    const fg = ctx.createRadialGradient(px, 430, 10, px, 430, 170);
    fg.addColorStop(0, 'rgba(255,250,240,0.4)');
    fg.addColorStop(1, 'rgba(255,246,230,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(px - 180, 280, 360, 260);
  }
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.3 + i * 0.13) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, 50 + ((i * 137) % (W - 100)) + Math.sin(t + i) * 12, 30 + ph * 340, 2.2 + (i % 3), '#FFEFB0');
    ctx.restore();
  }
}

/* ---------------- 结局幕：兜率宫偷丹 ---------------- */
function sceneAlchemy(ctx, t, prog) {
  // 丹房（暗金 + 火光）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2A1E2E');
  g.addColorStop(0.5, '#3E2830');
  g.addColorStop(1, '#1A1218');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 匾「兜率宫」（画在上移之前，始终在画面顶部）
  oRR(ctx, W / 2 - 110, 22, 220, 46, 6, '#1E1626', '#E8C45A', 2.6);
  ctx.fillStyle = '#F6E2A0';
  ctx.font = `800 26px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('兜 率 宫', W / 2, 46);

  ctx.save();
  ctx.translate(0, -82);

  // 地面
  ctx.fillStyle = '#241824';
  ctx.fillRect(0, 420, W, H - 420);
  ctx.fillStyle = '#3A2834';
  ctx.fillRect(0, 420, W, 6);

  // 八卦炼丹炉（右，巨大，火光）
  const fx = 720, fy = 420;
  // 炉座
  ctx.fillStyle = '#4A3A2A';
  ctx.beginPath(); ctx.moveTo(fx - 90, fy); ctx.lineTo(fx - 70, fy - 40); ctx.lineTo(fx + 70, fy - 40); ctx.lineTo(fx + 90, fy); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  // 炉身（圆鼎）
  const bg = ctx.createLinearGradient(fx - 80, fy - 170, fx + 80, fy - 40);
  bg.addColorStop(0, '#8A6A3A'); bg.addColorStop(0.5, '#C89A4A'); bg.addColorStop(1, '#6A4A26');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(fx - 78, fy - 40);
  ctx.quadraticCurveTo(fx - 96, fy - 120, fx - 60, fy - 160);
  ctx.lineTo(fx + 60, fy - 160);
  ctx.quadraticCurveTo(fx + 96, fy - 120, fx + 78, fy - 40);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  // 炉盖 + 顶
  ctx.fillStyle = '#B8883E';
  ctx.beginPath();
  ctx.moveTo(fx - 72, fy - 160); ctx.quadraticCurveTo(fx, fy - 196, fx + 72, fy - 160);
  ctx.lineTo(fx + 56, fy - 148); ctx.lineTo(fx - 56, fy - 148); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.fillStyle = '#E8C45A';
  ctx.beginPath(); ctx.arc(fx, fy - 200, 9, 0, TAU); ctx.fill();
  // 炉火（八卦窗里透出的火）
  for (let i = 0; i < 3; i++) {
    const wx = fx - 36 + i * 36;
    const fl = 0.6 + Math.sin(t * 6 + i) * 0.28;
    const fg = ctx.createRadialGradient(wx, fy - 100, 2, wx, fy - 100, 26);
    fg.addColorStop(0, `rgba(255,236,150,${0.95 * fl})`);
    fg.addColorStop(0.5, `rgba(255,140,50,${0.7 * fl})`);
    fg.addColorStop(1, 'rgba(255,90,20,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(wx - 36, fy - 138, 72, 72);
    ctx.strokeStyle = 'rgba(20,14,18,0.85)'; ctx.lineWidth = 2;
    ctx.strokeRect(wx - 11, fy - 116, 22, 26);
    // 窗内跳动的火舌
    ctx.fillStyle = `rgba(255,${180 + Math.round(Math.sin(t * 9 + i) * 40)},90,${0.85 * fl})`;
    ctx.beginPath();
    ctx.moveTo(wx - 8, fy - 92);
    ctx.quadraticCurveTo(wx - 4 + Math.sin(t * 8 + i) * 3, fy - 112, wx, fy - 118);
    ctx.quadraticCurveTo(wx + 4 + Math.sin(t * 8 + i + 1) * 3, fy - 110, wx + 8, fy - 92);
    ctx.closePath();
    ctx.fill();
  }
  // 炉顶火焰
  for (let i = -1; i <= 1; i++) {
    const fl2 = 0.65 + Math.sin(t * 8 + i * 1.3) * 0.3;
    const fx0 = fx + i * 16, fh = 26 + (i === 0 ? 12 : 0);
    const fg = ctx.createLinearGradient(fx0, fy - 196 - fh, fx0, fy - 196);
    fg.addColorStop(0, `rgba(255,230,140,0)`);
    fg.addColorStop(0.5, `rgba(255,190,70,${0.85 * fl2})`);
    fg.addColorStop(1, `rgba(255,140,50,${0.95 * fl2})`);
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(fx0 - 9, fy - 196);
    ctx.quadraticCurveTo(fx0 - 4, fy - 196 - fh * 0.6, fx0 + Math.sin(t * 7 + i) * 4, fy - 196 - fh);
    ctx.quadraticCurveTo(fx0 + 6, fy - 196 - fh * 0.5, fx0 + 9, fy - 196);
    ctx.closePath();
    ctx.fill();
  }
  // 炉耳
  for (const sd of [-1, 1]) {
    ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(fx + sd * 84, fy - 120, 16, sd > 0 ? -1.2 : 1.9, sd > 0 ? 1.2 : 4.4); ctx.stroke();
  }
  // 火光映地
  const glow = ctx.createRadialGradient(fx, fy - 90, 10, fx, fy - 90, 240);
  glow.addColorStop(0, 'rgba(255,170,80,0.35)');
  glow.addColorStop(1, 'rgba(255,120,40,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(fx - 260, fy - 320, 520, 420);

  // 丹架（左后，葫芦 + 玉瓶）
  ctx.fillStyle = '#4A3220';
  ctx.fillRect(110, 250, 210, 10); ctx.fillRect(110, 330, 210, 10);
  ctx.fillStyle = '#3A2618'; ctx.fillRect(120, 250, 10, 170); ctx.fillRect(300, 250, 10, 170);
  const gourd = (gx, gy, c, rot) => {
    ctx.save();
    ctx.translate(gx, gy);
    if (rot) ctx.rotate(rot);
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.arc(0, -12, 12, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -30, 8, 0, TAU); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.stroke();
    oRR(ctx, -5, -44, 10, 5, 2, '#E8C45A', INK, 1);
    ctx.restore();
  };
  // 架上只剩被倒空、东倒西歪的空葫芦（金丹已被吃光）
  gourd(152, 250, '#C85A3A', 0.12); gourd(232, 250, '#3E8A6A', -0.1);
  gourd(160, 330, '#8A6AC8', 1.35); gourd(210, 330, '#C8A03A', -1.25);
  // 空玉盘
  ctx.fillStyle = '#EFE7D2';
  ctx.beginPath(); ctx.ellipse(264, 330, 34, 6, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(120,90,60,0.5)'; ctx.lineWidth = 1.2; ctx.stroke();

  // 悟空（中，手里捧丹葫芦，正吃金丹）
  const wx = 430;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const gl = ctx.createRadialGradient(wx, 360, 8, wx, 360, 130);
  gl.addColorStop(0, 'rgba(255,224,150,0.45)');
  gl.addColorStop(1, 'rgba(255,200,110,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(wx - 140, 230, 280, 260);
  ctx.restore();
  ctx.save();
  ctx.translate(wx, 424); ctx.scale(2.9, 2.9);
  ctx.translate(0, Math.sin(t * 1.7) * 1.1);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1, form: { armor: true, staff: true, cloud: true } }), t);
  ctx.restore();
  // 手里的丹葫芦
  ctx.save();
  ctx.translate(wx + 60, 342);
  ctx.rotate(-0.35 + Math.sin(t * 2.2) * 0.06);
  gourd(0, 40, '#C85A3A');
  ctx.restore();
  // 倒出的金丹一颗颗飞进嘴里
  for (let i = 0; i < 5; i++) {
    const ph = (t * 1.1 + i * 0.2) % 1;
    const p0x = wx + 62, p0y = 348;
    const p1x = wx + 6, p1y = 392;
    const jwt = 1 - ph;
    const px = p0x + (p1x - p0x) * jwt;
    const py = p0y + (p1y - p0y) * jwt - Math.sin(ph * Math.PI) * 26;
    ctx.fillStyle = '#FFD85A';
    ctx.beginPath(); ctx.arc(px, py, 5.2, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#B8872A'; ctx.lineWidth = 1.2; ctx.stroke();
    const fg = ctx.createRadialGradient(px, py, 1, px, py, 16);
    fg.addColorStop(0, 'rgba(255,236,160,0.6)');
    fg.addColorStop(1, 'rgba(255,220,120,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(px - 18, py - 18, 36, 36);
  }
  // 地上散落丹丸
  for (const [dx, dy] of [[300, 416], [330, 420], [360, 414], [560, 418], [588, 412]]) {
    ctx.fillStyle = '#F6C84A';
    ctx.beginPath(); ctx.arc(dx, dy, 4.4, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#B8872A'; ctx.lineWidth = 1; ctx.stroke();
  }

  ctx.restore();   // 上移结束

  // 火星 & 金屑
  for (let i = 0; i < 24; i++) {
    const ph = (t * 0.4 + i * 0.117) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8;
    sparkle(ctx, 60 + ((i * 149) % (W - 120)) + Math.sin(t + i) * 10, 30 + ph * 260, 2.2 + (i % 3), i % 2 ? '#FFD890' : '#FFF0C0');
    ctx.restore();
  }
}

export const art = {
  ...PG,
  name: 'yaochi',
  staticTiles: true,
  drawEntities,
  scenes: {
    ...PG.scenes,
    yaochi: sceneYaochi,
    alchemy: sceneAlchemy,
  },
};
