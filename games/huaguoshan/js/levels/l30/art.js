// ============================================================
//  levels/l30/art.js —— 30-1 · 波月洞之战（theme: wuzhan，基于 l27 heisong 派生）
//  洞口雪地/杀场：终点沿用波月洞（goalKind: mooncave）
//  两幕：八戒沙僧双战黄袍怪 / 八戒败走·沙僧被擒
// ============================================================
import { art as HS, drawHuangpao } from '../l27/art.js';
import { W, H, TAU, FONT, INK, sparkle, sph, oRR } from '../../art/core.js';
import { pose } from '../../art/monkey.js';
import { drawHeroBody } from '../../art/heroes.js';

/* ---------------- 序幕：双战黄袍怪 ---------------- */
function sceneFight(ctx, t, prog) {
  // 洞外战场（冷夜 + 火把）
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0E1620');
  g.addColorStop(0.36, '#26323A');
  g.addColorStop(0.68, '#3E4A44');
  g.addColorStop(1, '#0C1210');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // 山影
  ctx.fillStyle = 'rgba(20,28,30,0.9)';
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.quadraticCurveTo(220, 236, 470, 322);
  ctx.quadraticCurveTo(720, 240, W, 326);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  // 地面
  ctx.fillStyle = '#18201C';
  ctx.fillRect(0, 470, W, H - 470);
  ctx.fillStyle = '#2A342E';
  ctx.fillRect(0, 470, W, 5);

  ctx.save();
  ctx.translate(0, -92);

  // 火把（两根，插在地上）
  for (const fx of [180, 880]) {
    ctx.strokeStyle = '#4A3A26'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(fx, 470); ctx.lineTo(fx + 6, 372); ctx.stroke();
    const fg = ctx.createRadialGradient(fx + 6, 360, 6, fx + 6, 360, 150);
    fg.addColorStop(0, `rgba(255,196,110,${0.66 + Math.sin(t * 5 + fx) * 0.16})`);
    fg.addColorStop(1, 'rgba(255,140,60,0)');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.arc(fx + 6, 360, 150, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFB03A';
    for (let k = 0; k < 3; k++) {
      const hh = 40 + Math.sin(t * 7 + k * 2 + fx) * 12;
      ctx.beginPath();
      ctx.moveTo(fx - 10 + k * 10, 366);
      ctx.quadraticCurveTo(fx - 2 + k * 10, 366 - hh * 0.6, fx + 6 + k * 10, 366 - hh);
      ctx.quadraticCurveTo(fx + 10 + k * 10, 366 - hh * 0.5, fx + 16 + k * 10, 366);
      ctx.closePath(); ctx.fill();
    }
  }

  // 黄袍怪（中，钢刀横扫）
  ctx.save();
  ctx.translate(520, 470);
  ctx.scale(-1, 1);           // 镜像：钢刀朝左，与八戒的耙交击
  drawHuangpao(ctx, 0, 0, t, 3.0);
  ctx.restore();

  // 八戒（左，钉耙迎击）
  ctx.save();
  ctx.translate(300, 470); ctx.scale(2.6, 2.6);
  const pb = pose({ animT: t, onGround: true, attackT: 0.55, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, pb, t);
  ctx.restore();

  // 沙僧（右，月牙铲助战）
  ctx.save();
  ctx.translate(760, 470); ctx.scale(2.5, 2.5);
  const ps = pose({ animT: t, onGround: true, attackT: 0.5, forceAng: -1 });
  ps.hero = { body: 'sha' };
  ctx.scale(-1, 1);
  drawHeroBody(ctx, ps, t);
  ctx.restore();

  // 兵器交击的火花（中央，画得更醒目）
  const sx = 448, sy = 328;
  for (let i = 0; i < 10; i++) {
    const ph = (t * 1.6 + i * 0.1) % 1;
    const a = -Math.PI * 0.5 + (i - 5) * 0.32;
    const dd = 20 + ph * 70;
    ctx.save();
    ctx.globalAlpha = 1 - ph;
    ctx.fillStyle = i % 2 ? '#FFF3B0' : '#FFD04A';
    ctx.beginPath();
    ctx.arc(sx + Math.cos(a) * dd, sy + Math.sin(a) * dd, 4 - ph * 2.4, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  // 交击闪光
  const fl = ctx.createRadialGradient(sx, sy, 4, sx, sy, 118 + Math.sin(t * 9) * 18);
  fl.addColorStop(0, 'rgba(255,252,230,1)');
  fl.addColorStop(0.4, 'rgba(255,224,130,0.6)');
  fl.addColorStop(1, 'rgba(255,200,90,0)');
  ctx.fillStyle = fl;
  ctx.beginPath(); ctx.arc(sx, sy, 120, 0, TAU); ctx.fill();
  // 十字星（交击瞬间）
  ctx.save();
  ctx.globalAlpha = 0.85 + Math.sin(t * 11) * 0.15;
  ctx.strokeStyle = '#FFFDF0'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  const cr = 52 + Math.sin(t * 11) * 12;
  ctx.beginPath();
  ctx.moveTo(sx - cr, sy); ctx.lineTo(sx + cr, sy);
  ctx.moveTo(sx, sy - cr * 0.8); ctx.lineTo(sx, sy + cr * 0.8);
  ctx.stroke();
  ctx.restore();

  // 尘土（脚下）
  for (let i = 0; i < 12; i++) {
    const ph = (t * 0.7 + i * 0.083) % 1;
    ctx.fillStyle = `rgba(190,180,150,${0.3 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(360 + (i % 5) * 60, 466 - ph * 40, 16 + ph * 20, 8 + ph * 8, 0, 0, TAU);
    ctx.fill();
  }

  ctx.restore();

  // 火星
  for (let i = 0; i < 20; i++) {
    const ph = (t * 0.6 + i * 0.05) % 1;
    ctx.fillStyle = `rgba(255,180,90,${0.5 * (1 - ph)})`;
    ctx.beginPath();
    ctx.arc(120 + (i * 97) % (W - 200), 300 - ph * 200, 2 + (i % 3), 0, TAU);
    ctx.fill();
  }
}

/* ---------------- 结局幕：八戒败走 · 沙僧被擒 ---------------- */
function sceneRout(ctx, t, prog) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#101A20');
  g.addColorStop(0.36, '#2C3A40');
  g.addColorStop(0.68, '#465048');
  g.addColorStop(1, '#0C1210');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(22,30,32,0.88)';
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.quadraticCurveTo(240, 250, 480, 332);
  ctx.quadraticCurveTo(720, 252, W, 336);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#18201C';
  ctx.fillRect(0, 330, W, H - 330);
  ctx.fillStyle = '#2A342E';
  ctx.fillRect(0, 330, W, 5);

  ctx.save();
  ctx.translate(0, -74);

  // 草丛（八戒钻进去）
  for (let i = 0; i < 30; i++) {
    const gx = 40 + i * 26;
    const hh = 60 + Math.sin(i * 1.7) * 26;
    ctx.fillStyle = i % 2 ? '#22381E' : '#2A4424';
    ctx.beginPath();
    ctx.moveTo(gx, 330);
    ctx.quadraticCurveTo(gx + 12, 330 - hh * 0.6, gx + 6 + Math.sin(t * 2 + i) * 6, 330 - hh);
    ctx.quadraticCurveTo(gx + 22, 330 - hh * 0.5, gx + 26, 330);
    ctx.closePath(); ctx.fill();
  }

  // 八戒（左，扎进草里，只露屁股和耙）
  ctx.save();
  ctx.translate(150, 330);
  ctx.rotate(-0.5);
  ctx.scale(2.4, 2.4);
  const pb = pose({ animT: t, onGround: false, attackT: -1, forceAng: -1 });
  pb.hero = { body: 'bajie' };
  pb.noSword = true;            // 耙丢了
  drawHeroBody(ctx, pb, t);
  ctx.restore();
  // 盖在八戒身上的草（只露半个身子 —— 表示钻进草里）
  for (let i = 0; i < 9; i++) {
    const gx = 96 + i * 24;
    const hh = 96 + Math.sin(i * 1.4) * 30;
    ctx.fillStyle = i % 2 ? '#2A4424' : '#22381E';
    ctx.beginPath();
    ctx.moveTo(gx, 344);
    ctx.quadraticCurveTo(gx + 14, 344 - hh * 0.6, gx + 7 + Math.sin(t * 2.4 + i) * 6, 344 - hh);
    ctx.quadraticCurveTo(gx + 24, 344 - hh * 0.5, gx + 28, 344);
    ctx.closePath(); ctx.fill();
  }
  // 掉在地上的耙
  ctx.save();
  ctx.translate(118, 322);
  ctx.rotate(0.3);
  ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, -6); ctx.stroke();
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-38, 0); ctx.lineTo(38, -6); ctx.stroke();
  ctx.restore();
  // 八戒话泡
  ctx.save();
  ctx.translate(250, 190);
  oRR(ctx, -92, -26, 184, 50, 13, 'rgba(255,252,238,0.94)', INK, 2);
  ctx.beginPath();
  ctx.moveTo(-44, 22); ctx.lineTo(-68, 44); ctx.lineTo(-20, 22);
  ctx.closePath(); ctx.fillStyle = 'rgba(255,252,238,0.94)'; ctx.fill();
  ctx.fillStyle = '#2A2018';
  ctx.font = `700 16px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('师兄你先顶住！我去搬兵！', 0, -1);
  ctx.restore();

  // 黄袍怪（中，按住沙僧）
  drawHuangpao(ctx, 560, 330, t, 2.8);

  // 沙僧（右，月牙铲被打落，被按倒在地）
  ctx.save();
  ctx.translate(760, 330);
  ctx.rotate(-1.35);
  ctx.scale(2.3, 2.3);
  const ps = pose({ animT: t, onGround: true, attackT: -1, forceAng: -1 });
  ps.hero = { body: 'sha' };
  ps.noSword = true;
  drawHeroBody(ctx, ps, t);
  ctx.restore();
  // 黄袍怪的手按住沙僧（一条压在他肩上的手臂）
  ctx.strokeStyle = '#8A6210'; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(636, 300); ctx.quadraticCurveTo(690, 286, 726, 296);
  ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(636, 292); ctx.quadraticCurveTo(690, 278, 726, 288); ctx.stroke();
  // 手掌（压在沙僧肩上）
  ctx.fillStyle = '#5C7BA8';
  ctx.beginPath(); ctx.arc(732, 294, 17, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
  // 被打落的月牙铲
  ctx.save();
  ctx.translate(888, 326);
  ctx.rotate(-0.06);
  ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-46, 0); ctx.lineTo(46, 0); ctx.stroke();
  ctx.strokeStyle = '#8A8E98'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-44, 0); ctx.lineTo(44, 0); ctx.stroke();
  ctx.fillStyle = '#C8CEDC';
  ctx.beginPath(); ctx.arc(52, 0, 12, Math.PI * 0.55, Math.PI * 1.45); ctx.stroke();
  ctx.restore();

  ctx.restore();

  // 落叶 + 火星
  for (let i = 0; i < 20; i++) {
    const px = ((i * 149 + t * (30 + (i % 4) * 12)) % (W + 70)) - 35;
    const py = 120 + ((i * 83 + t * 26) % 280);
    ctx.fillStyle = `rgba(226,214,190,${0.16 + (i % 3) * 0.05})`;
    ctx.beginPath(); ctx.arc(px, py, 2 + (i % 3), 0, TAU); ctx.fill();
  }
}

export const art = {
  ...HS,
  name: 'wuzhan',
  staticTiles: true,
  scenes: {
    ...HS.scenes,
    fight: sceneFight,
    rout: sceneRout,
  },
};
