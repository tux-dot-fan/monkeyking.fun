// ============================================================
//  levels/l13/art.js —— 5-2 · 蟠桃胜会（theme: yaochi，基于 peachgarden）
//  终点换瑶池仙宴长案 / 两幕：瑶池偷吃 · 兜率宫偷丹
// ============================================================
import { art as PG } from '../l12/art.js';
import * as E from '../../art/entities.js';
import { W, H, TAU, FONT, INK, rr, sparkle, sph, oCircle, oRR } from '../../art/core.js';
import { drawMonkeyBody, pose } from '../../art/monkey.js';
import { drawBackdrop } from '../../art/atmosphere.js';
import { getLang } from '../../i18n.js';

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
/* 酒坛（可倒放） */
function drawWineJar(ctx, x, y, sc, rot, t, ph) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(sc, sc);
  const g = ctx.createLinearGradient(-18, 0, 18, 0);
  g.addColorStop(0, '#2A3350'); g.addColorStop(0.45, '#4E5E86'); g.addColorStop(1, '#232B44');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-12, 0);
  ctx.quadraticCurveTo(-20, -18, -16, -34);
  ctx.quadraticCurveTo(-13, -42, -9, -44);
  ctx.lineTo(9, -44);
  ctx.quadraticCurveTo(13, -42, 16, -34);
  ctx.quadraticCurveTo(20, -18, 12, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(16,18,30,0.9)'; ctx.lineWidth = 1.5; ctx.stroke();
  // 封口
  oRR(ctx, -10, -52, 20, 9, 3, '#C8402A', 'rgba(40,16,10,0.85)', 1.2);
  // 腰封（红带 + 金字）
  ctx.fillStyle = '#B3322C';
  ctx.fillRect(-17, -28, 34, 9);
  ctx.fillStyle = '#F2D98A';
  ctx.font = `700 7px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('仙', 0, -23);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* 仙肴盘（鱼/果/菜，冒热气） */
function drawDish(ctx, x, y, kind, t, ph) {
  ctx.save();
  ctx.translate(x, y);
  // 盘
  ctx.beginPath();
  ctx.ellipse(0, 0, 22, 7, 0, 0, TAU);
  ctx.fillStyle = '#F6F2E4'; ctx.fill();
  ctx.strokeStyle = 'rgba(120,108,80,0.6)'; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, -3, 15, 4.4, 0, 0, TAU);
  ctx.fillStyle = '#FFFDF4'; ctx.fill();
  if (kind === 'fish') {
    ctx.beginPath();
    ctx.ellipse(0, -8, 14, 5.4, 0, 0, TAU);
    ctx.fillStyle = '#E8A05A'; ctx.fill();
    ctx.strokeStyle = 'rgba(120,60,20,0.7)'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(12, -8); ctx.lineTo(20, -13); ctx.lineTo(18, -4); ctx.closePath();
    ctx.fillStyle = '#E8863A'; ctx.fill();
    ctx.fillStyle = '#3A2A1A';
    ctx.beginPath(); ctx.arc(-8, -10, 1.4, 0, TAU); ctx.fill();
  } else if (kind === 'fruit') {
    for (const [dx, dy, r, c] of [[-8, -8, 5.4, '#E8627A'], [2, -10, 5.8, '#F0A03C'], [10, -7, 5, '#8AC85A']]) {
      ctx.beginPath(); ctx.arc(dx, dy, r, 0, TAU);
      ctx.fillStyle = c; ctx.fill();
      ctx.strokeStyle = 'rgba(60,40,20,0.55)'; ctx.lineWidth = 1; ctx.stroke();
    }
  } else {                                    // 菜（绿蔬 + 菇）
    for (const [dx, dy, r, c] of [[-9, -8, 5.6, '#6FAE62'], [1, -11, 6, '#8CC46E'], [9, -7, 5, '#C88A5A']]) {
      ctx.beginPath(); ctx.arc(dx, dy, r, 0, TAU);
      ctx.fillStyle = c; ctx.fill();
      ctx.strokeStyle = 'rgba(40,60,30,0.5)'; ctx.lineWidth = 1; ctx.stroke();
    }
  }
  // 热气
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  for (let i = 0; i < 2; i++) {
    const ph2 = (t * 0.5 + i * 0.5 + ph) % 1;
    ctx.globalAlpha = (1 - ph2) * 0.7;
    ctx.beginPath();
    ctx.moveTo(-4 + i * 9, -14);
    ctx.quadraticCurveTo(-8 + i * 9 + Math.sin(t * 2 + i) * 4, -24 - ph2 * 14, -3 + i * 9, -32 - ph2 * 18);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

function sceneYaochi(ctx, t, prog) {
  const GY = 386;

  /* ---- 天幕 + 瑶池碧水 ---- */
  drawBackdrop(ctx, 'heaven', t);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const sun = ctx.createRadialGradient(180, 90, 8, 180, 90, 280);
  sun.addColorStop(0, 'rgba(255,240,206,0.4)');
  sun.addColorStop(1, 'rgba(255,222,170,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, 470, 380);
  ctx.restore();

  // 池水（下半）
  const wg = ctx.createLinearGradient(0, GY - 30, 0, H);
  wg.addColorStop(0, '#BFE8E2');
  wg.addColorStop(0.4, '#7FC6C4');
  wg.addColorStop(1, '#2E6E7A');
  ctx.fillStyle = wg;
  ctx.fillRect(0, GY - 26, W, H - GY + 26);
  // 水波
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    const yy = GY - 10 + i * 24;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 30) {
      const py = yy + Math.sin((x + t * (16 + i * 6)) * 0.02) * 3.4;
      if (x === 0) ctx.moveTo(x, py); else ctx.lineTo(x, py);
    }
    ctx.stroke();
  }
  // 荷叶 + 荷花
  for (const [lx, ly, ls] of [[86, GY + 22, 1.0], [150, GY + 34, 0.8], [872, GY + 26, 0.95], [940, GY + 38, 0.78]]) {
    ctx.save();
    ctx.translate(lx, ly); ctx.scale(ls, ls);
    ctx.beginPath(); ctx.ellipse(0, 0, 22, 8, 0, 0, TAU);
    ctx.fillStyle = '#4E9A6A'; ctx.fill();
    ctx.strokeStyle = 'rgba(30,70,44,0.7)'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(22, 0); ctx.strokeStyle = 'rgba(30,70,44,0.5)'; ctx.stroke();
    // 花
    ctx.fillStyle = '#F7C0D2';
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate(-0.6 + i * 0.3);
      ctx.beginPath(); ctx.ellipse(0, -12, 4, 9, 0, 0, TAU); ctx.fill();
      ctx.restore();
    }
    ctx.beginPath(); ctx.arc(0, -10, 3.4, 0, TAU);
    ctx.fillStyle = '#F6E27A'; ctx.fill();
    ctx.restore();
  }

  /* ---- 瑶池仙殿（云台 + 四金柱 + 卷帘 + 匾额） ---- */
  const FY = GY - 6;
  // 云台
  ctx.fillStyle = '#FDF6E6';
  ctx.beginPath();
  ctx.moveTo(150, FY + 4);
  ctx.lineTo(874, FY + 4);
  ctx.lineTo(910, FY + 26);
  ctx.lineTo(114, FY + 26);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(160,140,100,0.6)'; ctx.lineWidth = 1.6; ctx.stroke();
  // 柱
  for (const cx2 of [312, 402, 622, 712]) {
    const cg = ctx.createLinearGradient(cx2 - 12, 0, cx2 + 12, 0);
    cg.addColorStop(0, '#8E7626'); cg.addColorStop(0.42, '#F2CE72'); cg.addColorStop(1, '#8A6A1E');
    ctx.fillStyle = cg;
    ctx.fillRect(cx2 - 11, 96, 22, FY - 96);
    ctx.fillStyle = '#E8C45A'; ctx.fillRect(cx2 - 15, 92, 30, 10);
  }
  // 檐（上层，宽）
  ctx.beginPath();
  ctx.moveTo(256, 96);
  ctx.quadraticCurveTo(276, 66, 348, 56);
  ctx.lineTo(676, 56);
  ctx.quadraticCurveTo(748, 66, 768, 96);
  ctx.closePath();
  const eg = ctx.createLinearGradient(0, 54, 0, 96);
  eg.addColorStop(0, '#F8DC8C'); eg.addColorStop(1, '#B9852A');
  ctx.fillStyle = eg; ctx.fill();
  ctx.strokeStyle = 'rgba(88,58,12,0.85)'; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,246,206,0.45)'; ctx.lineWidth = 1.3;
  for (let i = 0; i <= 10; i++) {
    ctx.beginPath();
    ctx.moveTo(350 + i * 32.6, 58); ctx.lineTo(268 + i * 52.8, 94); ctx.stroke();
  }
  for (const sgn of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sgn > 0 ? 768 : 256, 96);
    ctx.quadraticCurveTo(sgn > 0 ? 790 : 234, 88, sgn > 0 ? 786 : 238, 74);
    ctx.quadraticCurveTo(sgn > 0 ? 762 : 262, 86, sgn > 0 ? 736 : 288, 90);
    ctx.closePath(); ctx.fillStyle = '#B9862A'; ctx.fill();
    ctx.strokeStyle = 'rgba(88,58,12,0.85)'; ctx.lineWidth = 1.6; ctx.stroke();
  }
  ctx.fillStyle = '#7A5218'; ctx.fillRect(262, 96, 500, 6);
  // 匾额「蟠桃胜会」
  oRR(ctx, 512 - 108, 104, 216, 46, 6, '#1B2444', '#E8C45A', 3);
  ctx.fillStyle = '#F8E6A6';
  ctx.font = `800 26px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '蟠 桃 胜 会' : 'PEACH BANQUET', 512, 128);
  // 卷帘（两幅垂幔 + 宫灯）
  for (const [sx2, sd] of [[300, 1], [724, -1]]) {
    ctx.save();
    ctx.translate(sx2, 100);
    ctx.fillStyle = 'rgba(216,86,62,0.9)';
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(sd * 46, 0);
    ctx.quadraticCurveTo(sd * 20, 60, sd * 34, 112);
    ctx.lineTo(sd * 8, 104);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,232,170,0.7)'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.restore();
  }
  for (const [lx2, ph] of [[352, 0.3], [672, 1.5]]) {
    ctx.save();
    ctx.translate(lx2, 104);
    ctx.strokeStyle = '#7A5228'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 14); ctx.stroke();
    ctx.rotate(Math.sin(t * 1.3 + ph) * 0.07);
    const lg = ctx.createRadialGradient(0, 34, 4, 0, 34, 40);
    lg.addColorStop(0, 'rgba(255,220,150,0.5)');
    lg.addColorStop(1, 'rgba(255,200,110,0)');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.arc(0, 34, 40, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, 34, 14, 18, 0, 0, TAU);
    ctx.fillStyle = '#E8B84A'; ctx.fill();
    ctx.strokeStyle = '#B8862A'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#C8402A';
    ctx.fillRect(-10, 14, 20, 5); ctx.fillRect(-10, 50, 20, 5);
    ctx.restore();
  }

  /* ---- 长案（一条贯通，摆满仙酒仙肴） ---- */
  const T0 = 322, T1 = 1004, TW = T1 - T0;
  ctx.save();
  // 案面
  oRR(ctx, T0, FY - 16, TW, 14, 5, '#8A5A2C', 'rgba(50,30,12,0.9)', 1.8);
  // 桌围（红底金边 + 云纹）
  ctx.beginPath();
  ctx.moveTo(T0 + 4, FY - 2); ctx.lineTo(T1 - 4, FY - 2);
  ctx.lineTo(T1 - 12, FY + 38); ctx.lineTo(T0 + 12, FY + 38);
  ctx.closePath();
  ctx.fillStyle = '#B3322C'; ctx.fill();
  ctx.strokeStyle = '#E8C45A'; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,222,150,0.5)'; ctx.lineWidth = 1.4;
  for (let i = 0; i < 11; i++) {
    ctx.beginPath();
    ctx.arc(T0 + 40 + i * 58, FY + 18, 10, 0.3, Math.PI * 1.5);
    ctx.stroke();
  }
  // 案脚
  ctx.fillStyle = '#6A4620';
  for (const fx2 of [T0 + 16, T1 - 26, (T0 + T1) / 2]) ctx.fillRect(fx2, FY + 38, 10, 10);
  ctx.restore();

  // 案上陈设：菜 7 盘 + 酒壶 6 把 + 玉杯 + 蟠桃堆 + 大果篮
  const dishKinds = ['veg', 'fish', 'fruit', 'fish', 'veg', 'fish', 'fruit'];
  for (let i = 0; i < 7; i++) {
    drawDish(ctx, T0 + 52 + i * 100, FY - 18, dishKinds[i], t, i * 0.37);
  }
  // 中央大盘（整鱼）当席心
  ctx.save();
  ctx.translate(T0 + 340, FY - 18);
  ctx.beginPath(); ctx.ellipse(0, 0, 40, 11, 0, 0, TAU);
  ctx.fillStyle = '#FBF6E8'; ctx.fill();
  ctx.strokeStyle = 'rgba(120,108,80,0.7)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -5, 28, 8.4, 0, 0, TAU);
  ctx.fillStyle = '#E8A05A'; ctx.fill();
  ctx.strokeStyle = 'rgba(120,60,20,0.8)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(26, -5); ctx.lineTo(40, -13); ctx.lineTo(36, 2); ctx.closePath();
  ctx.fillStyle = '#E8863A'; ctx.fill();
  ctx.fillStyle = '#3A2A1A';
  ctx.beginPath(); ctx.arc(-16, -8, 1.8, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(120,60,20,0.5)'; ctx.lineWidth = 1.1;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(-6 + i * 9, -8, 4, 0.4, 2.6); ctx.stroke();
  }
  ctx.restore();
  for (let i = 0; i < 6; i++) {
    const jx = T0 + 114 + i * 112, jy = FY - 18;
    ctx.save();
    ctx.translate(jx, jy);
    const jg = ctx.createLinearGradient(-10, -34, 10, 0);
    jg.addColorStop(0, '#F2F6FF'); jg.addColorStop(0.5, '#C6D4E8'); jg.addColorStop(1, '#8A9AB4');
    ctx.fillStyle = jg;
    ctx.beginPath();
    ctx.moveTo(-9, 0); ctx.quadraticCurveTo(-14, -16, -6, -26);
    ctx.lineTo(6, -26); ctx.quadraticCurveTo(14, -16, 9, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(60,72,96,0.8)'; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, -30, 6, 4, 0, 0, TAU);
    ctx.fillStyle = '#E8EEF8'; ctx.fill();
    ctx.strokeStyle = 'rgba(60,72,96,0.8)'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.beginPath(); ctx.arc(-13, -18, 6, 1.2, 4.2);
    ctx.strokeStyle = '#C6D4E8'; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.restore();
  }
  // 玉杯（成排）
  for (let i = 0; i < 16; i++) {
    const cx2 = T0 + 26 + i * 42;
    ctx.save();
    ctx.translate(cx2, FY - 20);
    ctx.beginPath();
    ctx.moveTo(-5, 0); ctx.lineTo(5, 0); ctx.lineTo(6.4, -10); ctx.lineTo(-6.4, -10);
    ctx.closePath();
    ctx.fillStyle = '#F2F0DC'; ctx.fill();
    ctx.strokeStyle = 'rgba(120,108,80,0.7)'; ctx.lineWidth = 1.1; ctx.stroke();
    ctx.fillStyle = '#F6D98A';
    ctx.beginPath(); ctx.ellipse(0, -10, 6.4, 2, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // 蟠桃堆（两处）
  for (const px0 of [T0 + 240, T0 + 520]) {
    for (const [dx, dy, r] of [[-14, -6, 9], [0, -8, 10], [14, -6, 9], [-6, -22, 9], [8, -22, 9], [0, -34, 9.6]]) {
      const g2 = ctx.createRadialGradient(px0 + dx - 3, FY - 22 + dy - 3, 1, px0 + dx, FY - 22 + dy, r);
      g2.addColorStop(0, '#FFE9E2'); g2.addColorStop(0.55, '#FF9FA8'); g2.addColorStop(1, '#E8707E');
      ctx.fillStyle = g2;
      ctx.beginPath(); ctx.arc(px0 + dx, FY - 22 + dy, r, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(160,58,74,0.55)'; ctx.lineWidth = 1.1; ctx.stroke();
    }
  }

  /* ---- 悟空（左前，双手抱坛痛饮） ---- */
  const wx = 214;
  ctx.save();
  ctx.globalAlpha = 0.22; ctx.fillStyle = '#12303A';
  ctx.beginPath(); ctx.ellipse(wx, FY + 16, 54, 13, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const gl = ctx.createRadialGradient(wx, FY - 80, 8, wx, FY - 80, 140);
  gl.addColorStop(0, 'rgba(255,230,160,0.34)');
  gl.addColorStop(1, 'rgba(255,210,120,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(wx - 150, FY - 220, 300, 260);
  ctx.restore();
  ctx.save();
  ctx.translate(wx, FY + 6);
  ctx.scale(2.4, 2.4);
  drawMonkeyBody(ctx, pose({ animT: t, onGround: true, attackT: -1, forceAng: -1.3, form: { armor: true, staff: false, cloud: false } }), t);
  ctx.restore();
  // 抱在怀里的酒坛（压在胸前，双臂位置可读）+ 酒线
  drawWineJar(ctx, wx + 26, FY - 44, 1.0, 0.62 + Math.sin(t * 1.8) * 0.03, t, 0);
  ctx.save();
  ctx.strokeStyle = 'rgba(255,240,196,0.9)'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(wx + 6, FY - 40);
  ctx.quadraticCurveTo(wx - 12 + Math.sin(t * 5) * 3, FY - 12, wx - 14, FY + 4);
  ctx.stroke();
  ctx.restore();
  // 地上空坛 3 只 + 酒渍
  drawWineJar(ctx, 108, FY + 12, 0.92, -1.1, t, 0.4);
  drawWineJar(ctx, 300, FY + 14, 0.86, 1.2, t, 1.2);
  drawWineJar(ctx, 542, FY + 16, 0.9, -1.35, t, 2.1);
  ctx.fillStyle = 'rgba(240,230,190,0.32)';
  ctx.beginPath(); ctx.ellipse(250, FY + 22, 110, 10, 0, 0, TAU); ctx.fill();
  // 气泡「好酒！好酒！」
  ctx.save();
  ctx.translate(wx + 176, FY - 186 + Math.sin(t * 2) * 5);
  ctx.beginPath(); ctx.ellipse(0, 0, 88, 27, 0, 0, TAU);
  ctx.fillStyle = 'rgba(255,250,236,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(120,70,30,0.7)'; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-30, 22); ctx.lineTo(-52, 44); ctx.lineTo(-14, 26); ctx.closePath();
  ctx.fillStyle = 'rgba(255,250,236,0.94)'; ctx.fill();
  ctx.fillStyle = '#8A4A18';
  ctx.font = `800 19px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '好酒！好酒！' : 'Fine wine!', 0, 1);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 左上远景：赤脚大仙被哄去通明殿（背影 + 云路 + 通明殿剪影 + 指引箭头） ---- */
  // 通明殿剪影（小，云中）
  ctx.save();
  ctx.translate(872, 168);
  ctx.scale(1.25, 1.25);
  ctx.globalAlpha = 0.95;
  for (let i = 0; i < 2; i++) {
    const w2 = 92 - i * 26, yy = -i * 22;
    ctx.beginPath();
    ctx.moveTo(-w2 / 2, yy);
    ctx.quadraticCurveTo(-w2 / 2 + 8, yy - 10, -w2 * 0.28, yy - 20);
    ctx.lineTo(w2 * 0.28, yy - 20);
    ctx.quadraticCurveTo(w2 / 2 - 8, yy - 10, w2 / 2, yy);
    ctx.closePath();
    ctx.fillStyle = i === 0 ? '#D8B45A' : '#E8CE86'; ctx.fill();
    ctx.strokeStyle = 'rgba(90,64,16,0.8)'; ctx.lineWidth = 1.4; ctx.stroke();
    if (i === 0) {
      ctx.fillStyle = '#C9B88E';
      ctx.fillRect(-30, yy, 60, 20);
      ctx.fillStyle = '#3E3050';
      ctx.fillRect(-11, yy + 4, 22, 16);
    }
  }
  oRR(ctx, -34, -66, 68, 22, 4, 'rgba(30,26,52,0.85)', '#E8C45A', 1.4);
  ctx.fillStyle = '#FFE8A6';
  ctx.font = `700 12px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '通明殿' : 'BRIGHT HALL', 0, -55);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  // 云路（通往通明殿）
  ctx.save();
  ctx.fillStyle = 'rgba(255,253,248,0.9)';
  ctx.beginPath();
  ctx.ellipse(120, 196, 46, 12, -0.06, 0, TAU);
  ctx.ellipse(196, 184, 40, 11, -0.1, 0, TAU);
  ctx.ellipse(262, 172, 34, 10, -0.14, 0, TAU);
  ctx.fill();
  ctx.restore();

  // 赤脚大仙背影（放大 1.95 + 卷起袍角，露小腿与赤脚，正迈步）
  ctx.save();
  ctx.translate(126, 178 + Math.sin(t * 1.6) * 2);
  ctx.scale(1.95, 1.95);
  const step = Math.sin(t * 3) * 4;
  // 小腿（肤色）
  ctx.strokeStyle = '#F0B894'; ctx.lineWidth = 5.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-4.6, -12); ctx.lineTo(-7, 2 + step); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(4.6, -12); ctx.lineTo(7, 2 - step); ctx.stroke();
  // 赤脚（大脚板 + 脚趾）
  for (const [fx3, fy3, rot, sgn] of [[-8.4, 4 + step, 0.14, -1], [8.4, 4 - step, -0.14, 1]]) {
    ctx.save();
    ctx.translate(fx3, fy3); ctx.rotate(rot);
    ctx.beginPath(); ctx.ellipse(sgn * 1.6, 0, 6.6, 3.4, 0, 0, TAU);
    ctx.fillStyle = '#F6C2A0'; ctx.fill();
    ctx.strokeStyle = 'rgba(90,50,30,0.9)'; ctx.lineWidth = 1;
    ctx.stroke();
    // 脚趾 3 点
    ctx.fillStyle = '#F6C2A0';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(sgn * (4.4 + i * 1.5), -1.4 + i * 0.9, 1.3, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = 'rgba(90,50,30,0.75)'; ctx.lineWidth = 0.7; ctx.stroke();
    }
    ctx.restore();
  }
  // 袍（下摆卷到膝上，露出小腿）
  const bg2 = ctx.createLinearGradient(-14, -44, 14, -10);
  bg2.addColorStop(0, '#9A86B4'); bg2.addColorStop(1, '#5A4A72');
  ctx.beginPath();
  ctx.moveTo(-13, -12); ctx.quadraticCurveTo(-17, -28, -7, -38);
  ctx.lineTo(7, -38); ctx.quadraticCurveTo(17, -28, 13, -12);
  ctx.quadraticCurveTo(0, -8, -13, -12);
  ctx.closePath(); ctx.fillStyle = bg2; ctx.fill();
  ctx.strokeStyle = 'rgba(30,22,44,0.85)'; ctx.lineWidth = 1.3; ctx.stroke();
  // 卷起的袍边（折边）
  ctx.beginPath();
  ctx.moveTo(-13, -12); ctx.quadraticCurveTo(0, -8, 13, -12);
  ctx.lineWidth = 2.6; ctx.strokeStyle = '#C8B4E0'; ctx.stroke();
  // 腰带
  ctx.fillStyle = '#D8B45A'; ctx.fillRect(-14, -24, 28, 4);
  // 头（髻）
  ctx.beginPath(); ctx.arc(0, -46, 8, 0, TAU);
  ctx.fillStyle = '#E8C8A6'; ctx.fill();
  ctx.strokeStyle = 'rgba(60,40,24,0.85)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -54, 3.4, 0, TAU);
  ctx.fillStyle = '#3A2A20'; ctx.fill();
  // 手杖（点地）
  ctx.strokeStyle = '#7A5228'; ctx.lineWidth = 2.8;
  ctx.beginPath(); ctx.moveTo(17, 8); ctx.lineTo(13, -36); ctx.stroke();
  ctx.beginPath(); ctx.arc(12, -38, 4.4, 3.4, 5.6);
  ctx.strokeStyle = '#7A5228'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.restore();

  // 虚线箭头：从大仙→通明殿
  ctx.save();
  ctx.strokeStyle = 'rgba(255,246,200,0.9)'; ctx.lineWidth = 2.6; ctx.setLineDash([8, 7]);
  ctx.beginPath();
  ctx.moveTo(196, 150);
  ctx.quadraticCurveTo(520, 24, 812, 146);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(255,246,200,0.9)';
  ctx.beginPath(); ctx.moveTo(816, 148); ctx.lineTo(795, 138); ctx.lineTo(800, 158); ctx.closePath(); ctx.fill();
  ctx.restore();

  // 大仙名牌
  ctx.save();
  ctx.translate(126, 232);
  oRR(ctx, -46, -13, 92, 24, 5, 'rgba(30,26,52,0.82)', '#E8C45A', 1.5);
  ctx.beginPath();
  ctx.moveTo(0, -13); ctx.lineTo(-7, -22); ctx.lineTo(7, -22); ctx.closePath();
  ctx.fillStyle = 'rgba(30,26,52,0.82)'; ctx.fill();
  ctx.fillStyle = '#FFE8A6';
  ctx.font = `700 13px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '赤脚大仙' : 'BAREFOOT IMM.', 0, 0);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

  /* ---- 金屑 / 云气 ---- */
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.12 + i * 0.33) % 1;
    const px = ph * (W + 300) - 150;
    const fg = ctx.createRadialGradient(px, 430, 10, px, 430, 170);
    fg.addColorStop(0, 'rgba(255,250,240,0.4)');
    fg.addColorStop(1, 'rgba(255,246,230,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(px - 180, 280, 360, 260);
  }
  for (let i = 0; i < 22; i++) {
    const ph = (t * 0.3 + i * 0.13) % 1;
    ctx.save();
    ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85;
    sparkle(ctx, 50 + ((i * 137) % (W - 100)) + Math.sin(t + i) * 12, 30 + ph * 330, 2.2 + (i % 3), '#FFEFB0');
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
  // 炉肩八卦纹（八卦 + 太极）
  ctx.save();
  ctx.translate(fx, fy - 146);
  for (let i = 0; i < 8; i++) {
    const ang = -Math.PI + i * (Math.PI / 4);
    ctx.save();
    ctx.rotate(ang + Math.PI / 2 + 0.0);
    ctx.translate(0, 26);
    ctx.strokeStyle = 'rgba(40,26,14,0.8)'; ctx.lineWidth = 2;
    for (let k = 0; k < 3; k++) {
      const yy = -4 + k * 4;
      const full = (i + k) % 2 === 0;
      if (full) {
        ctx.beginPath(); ctx.moveTo(-8, yy); ctx.lineTo(8, yy); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.moveTo(-8, yy); ctx.lineTo(-2.4, yy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(2.4, yy); ctx.lineTo(8, yy); ctx.stroke();
      }
    }
    ctx.restore();
  }
  // 太极（炉肩正中）
  ctx.beginPath(); ctx.arc(0, 0, 11, 0, TAU);
  ctx.fillStyle = '#F2E6C4'; ctx.fill();
  ctx.strokeStyle = 'rgba(40,26,14,0.85)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 11, -Math.PI / 2, Math.PI / 2); ctx.closePath();
  ctx.fillStyle = '#2E2218'; ctx.fill();
  ctx.beginPath(); ctx.arc(0, -5.5, 4.4, 0, TAU); ctx.fillStyle = '#F2E6C4'; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 5.5, 4.4, 0, TAU); ctx.fillStyle = '#2E2218'; ctx.fill();
  ctx.restore();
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
  // 架上五个葫芦（全部直立可数：上层 3 + 下层 2）
  gourd(142, 250, '#C85A3A', 0); gourd(198, 250, '#3E8A6A', 0); gourd(254, 250, '#C8A03A', 0);
  gourd(152, 330, '#8A6AC8', 0); gourd(208, 330, '#B85A92', 0);
  // 金丹撒落（葫芦口倒出的九转金丹）
  for (const [dx, dy, r] of [[266, 326, 5], [286, 330, 4.4], [302, 338, 4.8], [276, 342, 4.2], [316, 330, 4], [292, 316, 3.8]]) {
    ctx.save();
    const fg2 = ctx.createRadialGradient(dx, dy, 1, dx, dy, r * 3.4);
    fg2.addColorStop(0, 'rgba(255,236,160,0.55)');
    fg2.addColorStop(1, 'rgba(255,220,120,0)');
    ctx.fillStyle = fg2;
    ctx.beginPath(); ctx.arc(dx, dy, r * 3.4, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#F8CE4E';
    ctx.beginPath(); ctx.arc(dx, dy, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#B8872A'; ctx.lineWidth = 1.1; ctx.stroke();
  }
  // 太上老君的空蒲团（赴会未归）
  ctx.save();
  ctx.translate(150, 424);
  oRR(ctx, -34, -8, 68, 16, 8, '#C8A45A', 'rgba(90,62,18,0.85)', 1.8);
  ctx.strokeStyle = 'rgba(255,236,180,0.5)'; ctx.lineWidth = 1.4;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(i * 12, -6); ctx.lineTo(i * 14, 6); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,232,160,0.5)';
  ctx.beginPath(); ctx.ellipse(0, -10, 30, 6, 0, 0, TAU); ctx.fill();
  ctx.restore();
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
  // 醉意：头顶绕着打转的晕圈（3 只椭圆环）+ 酒坛小图标 + 气泡「醉啦…」
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const ang = t * 1.8 + i * 2.1;
    const rx = 30 + i * 6;
    ctx.globalAlpha = 0.8;
    ctx.strokeStyle = 'rgba(255,226,170,0.9)'; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(wx + Math.cos(ang) * 16, 292 + i * 5 + Math.sin(ang) * 5, rx, rx * 0.34, ang * 0.4, 0, Math.PI * 1.5);
    ctx.stroke();
  }
  ctx.restore();
  ctx.save();
  ctx.translate(wx - 96, 286);
  ctx.rotate(-0.06);
  ctx.beginPath(); ctx.ellipse(0, 0, 62, 24, 0, 0, TAU);
  ctx.fillStyle = 'rgba(255,250,236,0.96)'; ctx.fill();
  ctx.strokeStyle = 'rgba(150,80,30,0.7)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(40, 16); ctx.lineTo(64, 34); ctx.lineTo(28, 22); ctx.closePath();
  ctx.fillStyle = 'rgba(255,250,236,0.94)'; ctx.fill();
  ctx.fillStyle = '#8A4A18';
  ctx.font = `800 18px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(getLang() === 'zh' ? '醉啦…嗝！' : 'hic…!', 0, 1);
  ctx.restore();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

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
