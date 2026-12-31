// ============================================================
//  art/scenery.js —— 跨关复用的远景（花果山白天山景）
// ============================================================
import { W, H, TAU, CLOUDS, drawCloud, ridge, drawPagoda } from './core.js';
import { getLang } from '../i18n.js';

function drawMountainBg(ctx, t, camX, theme) {
  // 天空
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#58A9DC');
  g.addColorStop(0.42, '#A6D9EF');
  g.addColorStop(0.74, '#FFE8C6');
  g.addColorStop(1, '#FFD5A0');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 太阳
  const sx = 790, sy = 112;
  const sg = ctx.createRadialGradient(sx, sy, 6, sx, sy, 170);
  sg.addColorStop(0, 'rgba(255,252,228,0.98)');
  sg.addColorStop(0.22, 'rgba(255,241,196,0.55)');
  sg.addColorStop(1, 'rgba(255,236,184,0)');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(sx, sy, 170, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#FFF7DE';
  ctx.beginPath();
  ctx.arc(sx, sy, 32, 0, TAU);
  ctx.fill();

  // 云
  const wrapW = W + 560;
  for (const c of CLOUDS) {
    let x = (((c.x - camX * c.par + t * c.sp) % wrapW) + wrapW) % wrapW - 280;
    drawCloud(ctx, x, c.y, c.s, c.a);
  }

  // 远山四层
  ridge(ctx, camX * 0.10, 340, 116, '#BCDAEB', 1.0, 0.0042, 0.95);
  drawPagoda(ctx, 300 - camX * 0.10 + 60, 268, 0.85, '#A9C9DC');
  ridge(ctx, camX * 0.22, 404, 118, '#93C2C4', 2.3, 0.0054, 0.95);
  ridge(ctx, camX * 0.36, 458, 106, '#69A585', 3.9, 0.0068, 0.96);
  ridge(ctx, camX * 0.56, 516, 74, '#4B8165', 5.1, 0.0090, 0.97);

  // 山间薄雾
  const mg = ctx.createLinearGradient(0, 330, 0, 500);
  mg.addColorStop(0, 'rgba(255,255,255,0)');
  mg.addColorStop(0.55, 'rgba(255,255,255,0.28)');
  mg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = mg;
  ctx.fillRect(0, 330, W, 170);

  // 远处飞鸟
  ctx.strokeStyle = 'rgba(60,80,100,0.35)';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const bx = (((i * 240 + t * 16 - camX * 0.2) % (W + 300)) + (W + 300)) % (W + 300) - 150;
    const by = 96 + i * 17 + Math.sin(t * 0.9 + i) * 6;
    const flap = Math.sin(t * 6 + i * 1.3) * 3;
    ctx.beginPath();
    ctx.moveTo(bx - 6, by + flap);
    ctx.quadraticCurveTo(bx - 2, by - 3, bx, by);
    ctx.quadraticCurveTo(bx + 2, by - 3, bx + 6, by + flap);
    ctx.stroke();
  }

  // 飘动的雾团
  for (let i = 0; i < 6; i++) {
    const px = (((i * 320 + t * (6 + i * 2) - camX * 0.42) % (W + 500)) + (W + 500)) % (W + 500) - 250;
    const py = 430 + Math.sin(t * 0.4 + i) * 12;
    const pg = ctx.createRadialGradient(px, py, 4, px, py, 120);
    pg.addColorStop(0, 'rgba(255,255,255,0.22)');
    pg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.ellipse(px, py, 150, 34, 0, 0, TAU);
    ctx.fill();
  }
}

export { drawMountainBg };
