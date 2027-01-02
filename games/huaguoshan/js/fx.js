// ============================================================
//  fx.js —— 屏幕级特效层（大特效 / 小特效）
//  与 world.particles（细粒子）分开：这一层处理
//    · 冲击环（ring）：吃桃小环、吃玉中环、吃心/法宝大环（多重扩散）
//    · 十字星芒（star）/ 圣光柱（pillar）/ 光爆（flash）
//    · 屏幕闪白（screen flash）+ 屏幕震动（world.shake 已有）
//  用法：world.fx 由 ensureFx(world) 惰性创建；updateFx/drawFx 由 main.js 每帧调用。
// ============================================================

// 全局特效尺度：用户要求「范围大一些，看着更好看」——统一放大半径/宽度/星屑数/光柱
const FS = 1.55;

export function ensureFx(w) {
  if (!w.fx) {
    w.fx = { list: [], flash: 0, flashLife: 0.22, flashColor: '#FFFFFF', flashAlpha: 0 };
  }
  return w.fx;
}

/* ---------- 构造器 ---------- */
export function fxRing(w, x, y, o = {}) {
  const f = ensureFx(w);
  f.list.push({
    type: 'ring', x, y, t: 0,
    life: (o.life || 0.45) * 1.12,
    r0: o.r0 != null ? o.r0 : 6,
    r1: (o.r1 != null ? o.r1 : 90) * FS,
    color: o.color || '#FFE9A8',
    width: (o.width || 5) * 1.15,
    delay: o.delay || 0,
    glow: o.glow !== false,
  });
  if (f.list.length > 120) f.list.shift();
}

export function fxStar(w, x, y, o = {}) {
  const f = ensureFx(w);
  const n = Math.round((o.n != null ? o.n : 8) * 1.5);
  for (let i = 0; i < n; i++) {
    const a = (o.angle != null ? o.angle : -Math.PI / 2) + (o.spread != null ? o.spread : Math.PI * 2) * (i / n);
    const sp = (o.speed || 130) * FS * (0.7 + ((i * 37) % 100) / 150);
    f.list.push({
      type: 'spark', x, y, t: 0, life: (o.life || 0.5) * (0.75 + ((i * 53) % 100) / 300),
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
      color: o.color || '#FFF3C0', size: (o.size || 4) * 1.25, drag: o.drag != null ? o.drag : 2.0,
      gravity: o.gravity != null ? o.gravity : 120,
    });
  }
  if (f.list.length > 240) f.list.splice(0, f.list.length - 240);
}

export function fxPillar(w, x, y, o = {}) {
  const f = ensureFx(w);
  f.list.push({
    type: 'pillar', x, y, t: 0,
    life: o.life || 0.55,
    width: (o.width || 26) * 1.35,
    height: (o.height || 220) * 1.3,
    color: o.color || '#FFF3C0',
    delay: o.delay || 0,
  });
}

export function fxFlash(w, x, y, o = {}) {
  const f = ensureFx(w);
  f.list.push({
    type: 'flash', x, y, t: 0,
    life: o.life || 0.35,
    r0: o.r0 != null ? o.r0 : 8,
    r1: (o.r1 != null ? o.r1 : 120) * FS,
    color: o.color || '#FFFFFF',
    delay: o.delay || 0,
  });
}

export function fxBolt(w, x0, y0, x1, y1, o = {}) {
  const f = ensureFx(w);
  f.list.push({
    type: 'bolt', x: x0, y: y0, x1, y1, t: 0,
    life: o.life || 0.28, color: o.color || '#FFF2B0', width: (o.width || 4) * 1.4,
    seed: (o.seed != null ? o.seed : Math.random() * 999),
  });
}

/* 屏幕闪白 / 屏幕色闪（大特效收尾用） */
export function screenFlash(w, color = '#FFFFFF', alpha = 0.5, life = 0.24) {
  const f = ensureFx(w);
  f.flash = 1; f.flashLife = life; f.flashColor = color; f.flashAlpha = alpha;
}

/* ---------- 组合特效：吃到不同东西的「震撼度」分级 ---------- */
// 桃：小特效（一圈小环 + 几粒星屑）
export function fxPickPeach(w, x, y) {
  fxRing(w, x, y, { color: '#FF6F91', r0: 4, r1: 58, life: 0.38, width: 6 });
  fxRing(w, x, y, { color: '#FFD3DF', r0: 2, r1: 34, life: 0.44, width: 5, delay: 0.05 });
  fxStar(w, x, y, { color: '#FFE3E8', n: 7, speed: 120, size: 3.8, gravity: 240, life: 0.45 });
}

// 灵玉：中特效（双环 + 星芒 + 短闪 + 光柱细）
export function fxPickJade(w, x, y) {
  fxRing(w, x, y, { color: '#19D6C0', r0: 6, r1: 96, life: 0.5, width: 9 });
  fxRing(w, x, y, { color: '#7BFFF0', r0: 2, r1: 64, life: 0.56, width: 6, delay: 0.06 });
  fxStar(w, x, y, { color: '#CFFFF8', n: 12, speed: 170, size: 4.4, gravity: 110, life: 0.58 });
  fxFlash(w, x, y, { color: '#B8FFF6', r1: 90, life: 0.3 });
  fxPillar(w, x, y, { color: '#9BF6EA', width: 26, height: 180, life: 0.46 });
  screenFlash(w, '#D8FFFB', 0.14, 0.18);
}

// 心（回血）：大特效（三重冲击环 + 光柱 + 上升光羽 + 明显闪白 + 震屏）
export function fxPickHeart(w, x, y) {
  fxRing(w, x, y, { color: '#FF9A1E', r0: 8, r1: 176, life: 0.6, width: 13 });
  fxRing(w, x, y, { color: '#FFD24A', r0: 4, r1: 124, life: 0.64, width: 9, delay: 0.07 });
  fxRing(w, x, y, { color: '#FF3B5C', r0: 2, r1: 82, life: 0.66, width: 8, delay: 0.14 });
  fxPillar(w, x, y, { color: '#FFF3B0', width: 66, height: 320, life: 0.62 });
  fxFlash(w, x, y, { color: '#FFE9A8', r0: 16, r1: 130, life: 0.4 });
  fxStar(w, x, y, { color: '#FFE9A8', n: 20, speed: 230, size: 5, gravity: -40, life: 0.75 });
  fxFlash(w, x, y, { color: '#FFF6D0', r0: 10, r1: 210, life: 0.5 });
  fxRing(w, x, y, { color: '#FFFFFF', r0: 10, r1: 300, life: 0.8, width: 3, delay: 0.16 });
  screenFlash(w, '#FFF4CC', 0.42, 0.3);
  if (w.shake) w.shake(0.36, 15);
}

// 法宝 / 关底大奖励（goal、法宝、特殊收集物）：「震撼」级
export function fxPickRelic(w, x, y, color = '#FFAE2E') {
  fxRing(w, x, y, { color, r0: 10, r1: 256, life: 0.82, width: 16 });
  fxRing(w, x, y, { color: '#FFE9A8', r0: 6, r1: 196, life: 0.9, width: 11, delay: 0.1 });
  fxRing(w, x, y, { color: '#FF3B5C', r0: 2, r1: 132, life: 0.94, width: 9, delay: 0.2 });
  fxPillar(w, x, y, { color, width: 104, height: 400, life: 0.9 });
  fxFlash(w, x, y, { color, r0: 20, r1: 170, life: 0.5 });
  fxStar(w, x, y, { color, n: 28, speed: 280, size: 6, gravity: -30, life: 0.95 });
  fxStar(w, x, y, { color: '#FFFFFF', n: 16, speed: 170, size: 4, gravity: 60, life: 0.8 });
  fxFlash(w, x, y, { color: '#FFFFFF', r0: 14, r1: 300, life: 0.66 });
  fxRing(w, x, y, { color: '#FFFFFF', r0: 12, r1: 380, life: 1.05, width: 3, delay: 0.28 });
  fxStar(w, x, y, { color: '#FFFFFF', n: 26, speed: 320, size: 5, gravity: -10, life: 1.1 });
  screenFlash(w, '#FFF6D8', 0.5, 0.4);
  if (w.shake) w.shake(0.5, 18);
}

// 击杀特效（按武器色）：小爆环 + 星屑
export function fxKill(w, x, y, color = '#FFF3B0') {
  fxRing(w, x, y, { color, r0: 4, r1: 60, life: 0.32, width: 4.6 });
  fxStar(w, x, y, { color, n: 10, speed: 200, size: 4, gravity: 420, life: 0.5 });
}

/* ---------- 唐僧/观音：佛光气波（向前推进的月牙光波） ---------- */
export function fxWave(w, x, y, o = {}) {
  const f = ensureFx(w);
  f.list.push({
    type: 'wave', x, y, t: 0, life: o.life || 0.34,
    facing: o.facing || 1, color: o.color || '#FFF3C0',
    hgt: o.h || 52, sp: o.speed || 300, w: o.w || 26,
  });
  if (f.list.length > 160) f.list.shift();
}

/* ---------- 筋斗云：起跳大特效 ---------- */
export function fxCloudJump(w, x, y, kind = 'cloud') {
  const C = kind === 'cloud' ? '#FFFFFF' : kind === 'kasaya' ? '#FFE066' : kind === 'water' ? '#9BE7FF' : '#CFE9FF';
  const big = kind === 'cloud';
  fxRing(w, x, y, { color: C, r0: 10, r1: big ? 168 : 120, life: 0.44, width: 10 });
  fxRing(w, x, y, { color: C, r0: 6, r1: big ? 108 : 80, life: 0.52, width: 6, delay: 0.05 });
  fxStar(w, x, y, { color: C, n: big ? 18 : 10, speed: big ? 230 : 170, size: 5, gravity: 30, life: 0.62, angle: -Math.PI / 2, spread: Math.PI * 1.6 });
  fxPillar(w, x, y, { color: C, width: big ? 34 : 22, height: big ? 230 : 150, life: 0.42 });
  fxFlash(w, x, y, { color: '#FFFFFF', r0: 8, r1: big ? 86 : 60, life: 0.26 });
  if (big) screenFlash(w, '#FFFFFF', 0.10, 0.14);
  if (w.shake) w.shake(big ? 0.15 : 0.08, big ? 5 : 3);
}

/* ---------- 连击命中：按连击数升级的特效 ---------- */
export function fxComboHit(w, x, y, combo = 1, color = '#FFE08A') {
  const k = Math.min(combo, 6);
  fxKill(w, x, y, color);
  if (k >= 2) {
    fxRing(w, x, y, { color, r0: 8, r1: 84 + k * 24, life: 0.38 + k * 0.03, width: 5 + k * 1.5 });
    fxFlash(w, x, y, { color: '#FFF6D0', r0: 6, r1: 56 + k * 16, life: 0.22 });
  }
  if (k >= 3) {
    fxStar(w, x, y, { color, n: 8 + k * 3, speed: 180 + k * 22, size: 4.2, gravity: 200, life: 0.6 });
    fxRing(w, x, y, { color: '#FFFFFF', r0: 4, r1: 118 + k * 26, life: 0.48, width: 3, delay: 0.05 });
    if (w.shake) w.shake(0.16, 5 + k);
  }
  if (k >= 4) screenFlash(w, '#FFF3C0', 0.10, 0.12);
}

/* ---------- 挥棒弧光（跟随主角位置） ---------- */
export function fxSlash(w, x, y, o = {}) {
  const f = ensureFx(w);
  f.list.push({
    type: 'slash', x, y, t: 0, life: o.life || 0.22,
    facing: o.facing || 1, hero: o.hero || null, dy: o.dy != null ? o.dy : -18,
    r: (o.r || 58) * 1.3, width: o.width || 9,
    color: o.color || '#FFE58A', big: !!o.big,
  });
  if (f.list.length > 160) f.list.shift();
}

/* ---------- 更新 ---------- */
export function updateFx(w, dt) {
  const f = w.fx;
  if (!f) return;
  for (let i = f.list.length - 1; i >= 0; i--) {
    const p = f.list[i];
    if (p.delay > 0) { p.delay -= dt; continue; }
    p.t += dt;
    if (p.type === 'wave') p.x += p.facing * p.sp * dt;
    if (p.type === 'spark') {
      p.vy += (p.gravity || 0) * dt;
      const d = Math.exp(-(p.drag || 0) * dt);
      p.vx *= d; p.vy *= d;
      p.x += p.vx * dt; p.y += p.vy * dt;
    }
    if (p.t >= p.life) f.list.splice(i, 1);
  }
  if (f.flashLife > 0) f.flash -= dt / f.flashLife;
  f.flash = Math.max(0, Math.min(1, f.flash));
}

/* ---------- 绘制（在相机变换里，坐标要减 cam） ---------- */
export function drawFx(ctx, w, t) {
  const f = w.fx;
  if (!f || !f.list.length) return;
  const cam = w.cam.x;
  ctx.save();
  // 两趟：光柱/光爆画在底层，冲击环与星屑画在它们之上（否则环会被闪光糊成白团）
  // 注意：delay 只有部分特效有字段（spark/slash/wave 没有），必须按「!(delay > 0)」过滤，
  // 否则 undefined <= 0 === false 会让星屑 / 弧光 / 光波永远画不出来。
  const ready = f.list.filter((q) => !(q.delay > 0));
  const order = ready.filter((q) => q.type === 'pillar' || q.type === 'flash')
    .concat(ready.filter((q) => q.type !== 'pillar' && q.type !== 'flash'));
  for (const p of order) {
    const k = Math.min(1, p.t / p.life);
    if (p.type === 'ring') {
      // 冲击环：重暗边 + 实色环 + 白芯 + 外发光（浅色背景上也要读得出来）
      const e = 1 - Math.pow(1 - k, 2.2);
      const r = p.r0 + (p.r1 - p.r0) * e;
      const a = Math.pow(1 - k, 0.85);
      const lw = Math.max(2, p.width * (1.15 - k * 0.5));
      const cx = p.x - cam;
      // 外发光（加法，单独一层柔光）
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = a * 0.34;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = lw * 2.6;
      ctx.beginPath(); ctx.arc(cx, p.y, r, 0, Math.PI * 2); ctx.stroke();
      // 暗边（对比）
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = a * 0.5;
      ctx.strokeStyle = 'rgba(56,20,8,0.92)';
      ctx.lineWidth = lw + 6;
      ctx.beginPath(); ctx.arc(cx, p.y, r, 0, Math.PI * 2); ctx.stroke();
      // 主环
      ctx.globalAlpha = a;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = lw;
      ctx.beginPath(); ctx.arc(cx, p.y, r, 0, Math.PI * 2); ctx.stroke();
      // 白芯
      ctx.globalAlpha = a * 0.95;
      ctx.strokeStyle = 'rgba(255,255,255,0.96)';
      ctx.lineWidth = Math.max(1, lw * 0.44);
      ctx.beginPath(); ctx.arc(cx, p.y, r, 0, Math.PI * 2); ctx.stroke();
    } else if (p.type === 'spark') {
      const cx = p.x - cam;
      const rad = p.size * (1 - k * 0.45);
      ctx.globalCompositeOperation = 'lighter';
      // 柔光晕
      ctx.globalAlpha = Math.sin((1 - k) * Math.PI) * 0.5;
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(cx, p.y, rad * 2.8, 0, Math.PI * 2); ctx.fill();
      // 亮芯
      ctx.globalAlpha = Math.sin((1 - k) * Math.PI) * 1;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(cx, p.y, rad * 0.9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(cx, p.y, rad * 1.4, 0, Math.PI * 2); ctx.fill();
    } else if (p.type === 'flash') {
      const r = p.r0 + (p.r1 - p.r0) * (1 - Math.pow(1 - k, 2));
      const g = ctx.createRadialGradient(p.x - cam, p.y, 0, p.x - cam, p.y, r);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = (1 - k) * 0.62;
      g.addColorStop(0, 'rgba(255,255,255,0.98)');
      g.addColorStop(0.28, p.color);
      g.addColorStop(0.62, p.color);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(p.x - cam, p.y, r, 0, Math.PI * 2); ctx.fill();
    } else if (p.type === 'pillar') {
      // 光柱：两层（外晕 + 细芯），柔边、低不透明度、向上渐隐 —— 不要画成硬边白锥
      const grow = 0.55 + 0.45 * Math.sin(Math.min(1, k * 1.15) * Math.PI);
      const hgt = p.height * (0.35 + 0.65 * (1 - Math.pow(1 - k, 2.6)));
      const x0 = p.x - cam;
      const a0 = Math.pow(1 - k, 1.4);
      ctx.globalCompositeOperation = 'source-over';
      for (const [wf, af] of [[1.15, 0.3], [0.5, 0.85]]) {
        const wdt = p.width * grow * wf;
        const g = ctx.createLinearGradient(0, p.y - hgt, 0, p.y + 4);
        g.addColorStop(0, 'rgba(255,255,255,0)');
        g.addColorStop(0.35, p.color);
        g.addColorStop(1, p.color);
        ctx.globalAlpha = a0 * af;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(x0 - wdt * 0.5, p.y + 4);
        ctx.quadraticCurveTo(x0 - wdt * 0.2, p.y - hgt * 0.55, x0 - wdt * 0.06, p.y - hgt);
        ctx.lineTo(x0 + wdt * 0.06, p.y - hgt);
        ctx.quadraticCurveTo(x0 + wdt * 0.2, p.y - hgt * 0.55, x0 + wdt * 0.5, p.y + 4);
        ctx.closePath();
        ctx.fill();
      }
    } else if (p.type === 'wave') {
      const e = 1 - Math.pow(1 - k, 2);
      const cx = p.x - cam, cy = p.y;
      const ww = p.w * (0.55 + e * 1.0);
      const hh = p.hgt * (0.72 + e * 0.55);
      const a = Math.pow(1 - k, 0.8);
      ctx.globalCompositeOperation = 'lighter';
      // 外晕
      ctx.globalAlpha = a * 0.35;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(cx, cy, ww * 1.5, hh * 1.25, 0, 0, Math.PI * 2);
      ctx.fill();
      // 月牙主体
      ctx.globalAlpha = a * 0.92;
      ctx.beginPath();
      ctx.ellipse(cx, cy, ww, hh, 0, 0, Math.PI * 2);
      ctx.ellipse(cx - p.facing * ww * 0.95, cy, ww * 0.78, hh * 0.84, 0, 0, Math.PI * 2);
      ctx.fill('evenodd');
      // 白芯
      ctx.strokeStyle = '#FFFFFF';
      ctx.globalAlpha = a;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(cx, cy, ww * 0.92, hh * 0.9, 0, p.facing > 0 ? -1.15 : Math.PI - 1.15, p.facing > 0 ? 1.15 : Math.PI + 1.15);
      ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';
    } else if (p.type === 'slash') {
      // 挥棒弧光：外发光 + 主弧 + 白芯，弧线随进度拉长并变淡
      const cx0 = (p.hero ? p.hero.x + p.hero.w / 2 : p.x) - cam;
      const cy0 = (p.hero ? p.hero.y + p.hero.h : p.y) + p.dy;
      const dir = p.facing || 1;
      const sweep = 1.5 + k * 1.5;
      const a0 = dir > 0 ? -1.45 : Math.PI + 1.45 - sweep;
      const a1 = dir > 0 ? -1.45 + sweep : Math.PI + 1.45;
      const rr0 = p.r * (0.82 + k * 0.22);
      const alpha = Math.pow(1 - k, 0.7);
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      const layers = [[2.6, 0.28], [1.0, 1.0], [0.36, 0.95]];
      for (const [wf, af] of layers) {
        ctx.strokeStyle = wf === 0.36 ? '#FFFFFF' : p.color;
        ctx.globalAlpha = alpha * af;
        ctx.lineWidth = p.width * (p.big ? 1.3 : 1) * wf;
        ctx.beginPath();
        ctx.arc(cx0, cy0, rr0, a0, a1);
        ctx.stroke();
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineCap = 'butt';
    } else if (p.type === 'bolt') {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = (1 - k) * 0.62;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.width * (1 - k * 0.5);
      ctx.beginPath();
      const N = 7;
      ctx.moveTo(p.x - cam, p.y);
      for (let i = 1; i < N; i++) {
        const u = i / N;
        const jx = Math.sin(p.seed + i * 2.3) * 14 * (1 - Math.abs(u - 0.5) * 2);
        const jy = Math.cos(p.seed * 1.7 + i * 1.9) * 14 * (1 - Math.abs(u - 0.5) * 2);
        ctx.lineTo(p.x + (p.x1 - p.x) * u - cam + jx, p.y + (p.y1 - p.y) * u + jy);
      }
      ctx.lineTo(p.x1 - cam, p.y1);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/* ---------- 屏幕闪（在相机变换之外，全屏覆盖） ---------- */
export function drawScreenFlash(ctx, w) {
  const f = w.fx;
  if (!f || f.flash <= 0) return;
  ctx.save();
  ctx.globalAlpha = f.flash * f.flashAlpha;
  ctx.fillStyle = f.flashColor;
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.restore();
}

export function clearFx(w) {
  if (w.fx) { w.fx.list.length = 0; w.fx.flash = 0; }
}
