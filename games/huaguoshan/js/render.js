// ============================================================
//  render.js —— 画面调度（很薄的一层）
//  · 背景 / 瓦片 / 装饰 / 实体 按关卡的 theme 分发到 levels/<关>/art.js
//  · 序幕 / 结局幕：取该关的面板文案 + 该关的场景函数 + 通用文字条
// ============================================================
import { CFG } from './config.js';
import { clamp } from './engine.js';
import { T as tr, getLang } from './i18n.js';
import { LEVELS, INTROS, OUTROS, THEMES } from './levels/index.js';
import { drawBolt, drawCasterOrb } from './art/entities.js';
import { prologueAtmosphere, moodOf, drawBackdrop } from './art/atmosphere.js';
export { drawPopups, drawBolt, drawCasterOrb } from './art/entities.js';

const W = CFG.W;
const H = CFG.H;
const FONT = '"PingFang SC","Microsoft YaHei","Noto Sans SC",system-ui,sans-serif';

function themeOf(name) {
  return THEMES[name] || THEMES.mountain;
}

export function drawBackground(ctx, t, camX, theme) {
  themeOf(theme).drawBackground(ctx, t, camX);
}
/* 整关瓦片的离屏缓存：静态瓦片（沙地/礁石/石砖/草皮…）只在换关时画一次，
   之后每帧只做一次 drawImage 切片贴图；会动的瓦片（水/深渊/竹筏）仍每帧实时画。
   软件光栅下这一项能从 ~0.2 core 降到贴图成本。 */
let _tileCache = null;
export function drawTiles(ctx, world, t) {
  const th = themeOf(world.theme);
  if (!th.drawTiles) return;
  if (!th.staticTiles) { th.drawTiles(ctx, world, t); return; }
  if (!world.w || !world.grid) return;   // 还没加载完（标题画面）
  const key = `${world.theme}|${world.levelIndex}|${world.level ? world.level.id : ''}`;
  if (!_tileCache || _tileCache.key !== key) {
    const cv = document.createElement('canvas');
    cv.width = world.w * CFG.TILE;
    cv.height = CFG.H;
    const c2 = cv.getContext('2d');
    const camSave = world.cam.x;
    world.cam.x = 0;
    th.drawTiles(c2, world, 0, 'static');
    world.cam.x = camSave;
    _tileCache = { key, cv };
  }
  const cam = Math.max(0, Math.round(world.cam.x));
  if (!_tileCache.cv.width || !_tileCache.cv.height) { console.warn('tilecache empty', world.theme, world.w, world.h, CFG.T, CFG.H, _tileCache.cv.width, _tileCache.cv.height); return; }
  ctx.drawImage(_tileCache.cv, cam, 0, CFG.W, CFG.H, 0, 0, CFG.W, CFG.H);
  th.drawTiles(ctx, world, t, 'live');
}
export function invalidateTileCache() { _tileCache = null; }
export function drawDecos(ctx, world, t) {
  themeOf(world.theme).drawDecos(ctx, world, t);
}
export function drawEntities(ctx, world, t) {
  themeOf(world.theme).drawEntities(ctx, world, t);
  // 题材无关的通用实体：妖术光波弹 / 术士法珠（各关美术的 switch 里不认识这两个）
  const cam = world.cam.x;
  for (const e of world.entities) {
    if (e.kind === 'bolt') { if (e.x + e.w > cam - 80 && e.x < cam + CFG.W + 80) drawBolt(ctx, e, t, cam); }
    else if (e.kind === 'walker' && e.ranged) drawCasterOrb(ctx, e, t, cam);
  }
}
export function drawUnderwaterFx(ctx, world, t) {
  const th = themeOf(world.theme);
  if (th.drawFx) th.drawFx(ctx, world, t);
}

function rr(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/* ---------- 序幕 / 结局幕 共用的文字条 ---------- */
function drawStoryBand(ctx, panel, idx, total, prog, opts = {}) {
  const zh = getLang() === 'zh';
  const stats = opts.stats || null;
  const BAND = stats ? 186 : 152;
  const by = H - BAND;
  const g = ctx.createLinearGradient(0, by - 50, 0, H);
  g.addColorStop(0, 'rgba(8,10,14,0)');
  g.addColorStop(0.35, 'rgba(8,10,14,0.9)');
  g.addColorStop(1, 'rgba(8,10,14,0.97)');
  ctx.fillStyle = g;
  const _padX = opts.padX || 0;
  ctx.fillRect(-_padX, by - 50, W + _padX * 2, BAND + 50);

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const top = by + 22;
  ctx.font = `800 ${zh ? 24 : 23}px ${FONT}`;
  ctx.fillStyle = '#FFD54A';
  ctx.fillText(tr(panel.title), W / 2, top);
  ctx.font = `500 ${zh ? 17.5 : 16.5}px ${FONT}`;
  ctx.fillStyle = '#F4E9D2';
  ctx.fillText(tr(panel.text), W / 2, top + 32, W - 150);
  ctx.font = `400 13px ${FONT}`;
  ctx.fillStyle = 'rgba(206,220,234,0.78)';
  ctx.fillText(zh ? panel.text.en : panel.text.zh, W / 2, top + 64, W - 150);

  let y = top + 92;
  if (stats) {
    // 结算一行小字
    ctx.font = `700 14.5px ${FONT}`;
    ctx.fillStyle = 'rgba(255,238,186,0.97)';
    ctx.fillText(stats.line || '', W / 2, y);
    y += 26;
    // 奖励金条
    if (stats.reward) {
      ctx.font = `800 15px ${FONT}`;
      const tw = Math.min(ctx.measureText(stats.reward).width + 48, W - 80);
      const bh = 26;
      const bx = W / 2 - tw / 2;
      const bg = ctx.createLinearGradient(0, y - bh / 2, 0, y + bh / 2);
      bg.addColorStop(0, '#FFE9A8');
      bg.addColorStop(1, '#F0B02A');
      ctx.fillStyle = bg;
      rr(ctx, bx, y - bh / 2, tw, bh, 15);
      ctx.fill();
      ctx.fillStyle = '#2A1A05';
      ctx.fillText(stats.reward, W / 2, y + 1);
    }
  }

  // 分幕进度条
  const segW = 74;
  const gap = 10;
  const totalPx = total * segW + Math.max(0, total - 1) * gap;
  const x0 = W / 2 - totalPx / 2;
  const y0 = H - 14;
  for (let i = 0; i < total; i++) {
    const bx = x0 + i * (segW + gap);
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    rr(ctx, bx, y0 - 3, segW, 5, 2.5);
    ctx.fill();
    const k = i < idx ? 1 : i === idx ? clamp(prog, 0, 1) : 0;
    if (k > 0) {
      ctx.fillStyle = '#FFD54A';
      rr(ctx, bx, y0 - 3, segW * k, 5, 2.5);
      ctx.fill();
    }
  }
  ctx.restore();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

/* 场景按名查找：先本关主题，再全主题兜底（小关复用场景用） */
function sceneOf(themeName, scene) {
  const own = THEMES[themeName];
  if (own && own.scenes && own.scenes[scene]) return own.scenes[scene];
  for (const k of Object.keys(THEMES)) {
    const s = THEMES[k].scenes;
    if (s && s[scene]) return s[scene];
  }
  return null;
}

/* ---------- 序幕 ---------- */
export function drawPrologue(ctx, levelIdx, panelIdx, t, prog = 0, opts = {}) {
  const panels = INTROS[levelIdx] || [];
  const panel = panels[Math.min(panelIdx, panels.length - 1)];
  if (!panel) return;
  const theme = LEVELS[levelIdx] && LEVELS[levelIdx].theme;
  const fn = sceneOf(theme, panel.scene);
  if (fn) {
    // 缓推镜头（Ken Burns）：整幕从 1.06 缓推到 1.0，画面不是死图
    const k = clamp(prog, 0, 1);
    const z = 1.06 - 0.06 * k;
    ctx.save();
    ctx.translate(W / 2, H * 0.56);
    ctx.scale(z, z);
    ctx.translate(-W / 2, -H * 0.56);
    const mood = moodOf(theme);
    drawBackdrop(ctx, mood, t);
    fn(ctx, t, prog, 432);
    ctx.restore();
    prologueAtmosphere(ctx, mood, t);
  }
  if (!opts.noBand) drawStoryBand(ctx, panel, panelIdx, panels.length, prog);
}

/* 字幕带单独绘制（全屏自适应时，插画铺满窗口、字幕带按 16:9 居中不裁字） */
export function drawIntroBand(ctx, levelIdx, panelIdx, prog = 0, opts = {}) {
  const panels = INTROS[levelIdx] || [];
  const panel = panels[Math.min(panelIdx, panels.length - 1)];
  if (panel) drawStoryBand(ctx, panel, panelIdx, panels.length, prog, opts);
}

/* ---------- 结局幕（通关后，和序幕同一套表现） ---------- */
export function drawOutro(ctx, levelIdx, idx, t, prog = 0, stats = null, opts = {}) {
  const panels = OUTROS[levelIdx] || [];
  if (!panels.length) return;
  const panel = panels[Math.min(idx, panels.length - 1)];
  const theme = LEVELS[levelIdx] && LEVELS[levelIdx].theme;
  const fn = sceneOf(theme, panel.scene);
  if (fn) {
    const k = clamp(prog, 0, 1);
    const z = 1.06 - 0.06 * k;
    ctx.save();
    ctx.translate(W / 2, H * 0.56);
    ctx.scale(z, z);
    ctx.translate(-W / 2, -H * 0.56);
    const mood = moodOf(theme);
    drawBackdrop(ctx, mood, t);
    fn(ctx, t, prog, 424);
    ctx.restore();
    prologueAtmosphere(ctx, mood, t);
  }
  if (!opts.noBand) drawStoryBand(ctx, panel, idx, panels.length, prog, { stats });
}

export function drawOutroBand(ctx, levelIdx, idx, prog = 0, stats = null, opts = {}) {
  const panels = OUTROS[levelIdx] || [];
  const panel = panels[Math.min(idx, panels.length - 1)];
  if (panel) drawStoryBand(ctx, panel, idx, panels.length, prog, { ...opts, stats });
}
