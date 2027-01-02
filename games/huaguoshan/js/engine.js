// ============================================================
//  engine.js —— 通用工具 / 输入 / 音频 / 粒子系统
// ============================================================

import { TRACKS } from './music.js';

/* ---------------- 数学与工具 ---------------- */
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const rand = (a, b) => a + Math.random() * (b - a);
export const randInt = (a, b) => Math.floor(rand(a, b + 1));
export const approach = (v, target, step) =>
  v < target ? Math.min(v + step, target) : Math.max(v - step, target);
export const sign = (v) => (v < 0 ? -1 : v > 0 ? 1 : 0);

// 稳定的伪随机：同样的 (x,y) 永远得到同样的值，用于瓦片纹理不闪烁
export const hash = (x, y) => {
  let h = (x * 374761393 + y * 668265263) ^ 0x5bf03635;
  h = (h ^ (h >> 13)) * 1274126177;
  return ((h ^ (h >> 16)) >>> 0) / 4294967295;
};

export const aabb = (a, b) =>
  a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

/* ---------------- 输入 ---------------- */
const KEYMAP = {
  ArrowLeft: 'left', KeyA: 'left',
  ArrowRight: 'right', KeyD: 'right',
  ArrowUp: 'jump', KeyW: 'jump', Space: 'jump', KeyK: 'jump',
  KeyJ: 'attack', KeyX: 'attack', KeyL: 'attack',
  Escape: 'pause', KeyP: 'pause',
  KeyM: 'mute',
  KeyF: 'full',
  Enter: 'confirm',
  KeyR: 'restart',
};

// 兜底：某些输入法 / 非 QWERTY 布局下 e.code 可能拿不到，按 e.key 再匹配一次
const KEYMAP_BY_KEY = {
  arrowleft: 'left', arrowright: 'right', arrowup: 'jump',
  a: 'left', d: 'right', w: 'jump', k: 'jump', ' ': 'jump',
  j: 'attack', x: 'attack', l: 'attack',
  escape: 'pause', p: 'pause', m: 'mute', f: 'full', enter: 'confirm', r: 'restart',
};
const actionOf = (e) => KEYMAP[e.code] || KEYMAP_BY_KEY[(e.key || '').toLowerCase()] || null;

export class Input {
  constructor() {
    this.keys = new Set();     // 物理键（按住）
    this.edges = new Set();    // 本帧刚按下
    this.vkeys = new Set();    // 触屏虚拟键（按住）
    this.vedges = new Set();   // 触屏刚按下
  }

  attach(el = window) {
    el.addEventListener('keydown', (e) => {
      const a = actionOf(e);
      if (!a) return;
      if (['jump', 'left', 'right', 'attack', 'pause'].includes(a)) e.preventDefault();
      if (!this.keys.has(a)) this.edges.add(a);
      this.keys.add(a);
    });
    el.addEventListener('keyup', (e) => {
      const a = actionOf(e);
      if (a) this.keys.delete(a);
    });
    window.addEventListener('blur', () => {
      this.keys.clear();
      this.vkeys.clear();
    });
  }

  // 触屏按钮调用
  press(a) { if (!this.vkeys.has(a)) this.vedges.add(a); this.vkeys.add(a); }
  release(a) { this.vkeys.delete(a); }

  down(a) { return this.keys.has(a) || this.vkeys.has(a); }
  hit(a) { return this.edges.has(a) || this.vedges.has(a); }

  moveX() { return (this.down('right') ? 1 : 0) - (this.down('left') ? 1 : 0); }

  endFrame() { this.edges.clear(); this.vedges.clear(); }
}

/* ---------------- 音频（全部用 WebAudio 合成，无需素材文件） ---------------- */
const NOTE = {
  C3: 130.81, D3: 146.83, E3: 164.81, G3: 196.00, A3: 220.00,
  C4: 261.63, D4: 293.66, E4: 329.63, G4: 392.00, A4: 440.00,
  C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880.00,
};

// 8 分音符为一步，32 步 = 4 小节（五声音阶 C D E G A，中国风）
const MELODY = [
  'E4', 'G4', 'A4', 'G4', 'E4', 'D4', 'C4', null,
  'C4', 'D4', 'E4', 'G4', 'A4', null, 'G4', null,
  'A4', 'C5', 'D5', 'C5', 'A4', 'G4', 'E4', 'G4',
  'D4', 'E4', 'G4', 'E4', 'D4', 'C4', null, null,
];
const BASS = ['C3', 'C3', 'A3', 'G3'];
const STEP_DUR = 60 / 108 / 2; // 108 BPM 的八分音符

/* ---------------- 序幕配乐：致敬《云宫迅音》的合成器版本 ----------------
   结构：电子鼓点 + 低音八分音琶音 + 号角式主旋律 + 起句上滑音，
   全部用振荡器实时合成，无外部音频文件。A 羽五声音阶，120 BPM，8 小节循环。 */
const PRO_LEAD = [
  // 第 1 小节
  329.63, null, 329.63, 392.00, 440.00, 392.00, 329.63, 293.66,
  // 第 2 小节
  293.66, 329.63, null, 440.00, 392.00, 329.63, 293.66, null,
  // 第 3 小节
  440.00, 523.25, 587.33, 523.25, 440.00, 392.00, 329.63, 392.00,
  // 第 4 小节
  587.33, 523.25, 440.00, 392.00, 329.63, 392.00, 440.00, null,
  // 第 5 小节（高八度重复）
  659.25, null, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33,
  // 第 6 小节
  587.33, 659.25, null, 880.00, 783.99, 659.25, 587.33, null,
  // 第 7 小节
  880.00, 783.99, 659.25, 587.33, 523.25, 587.33, 659.25, 783.99,
  // 第 8 小节
  880.00, null, 783.99, 659.25, 587.33, 659.25, 880.00, null,
];
const PRO_BASS = [55, 82.41, 110, 82.41, 55, 82.41, 110, 82.41]; // A2 E3 A3 E3
const PRO_STEP = 0.25; // 120 BPM 的八分音符
const COSMIC_STEPS = 76; // 第一章循环（19 秒）

for (const m of []) { /* noop */ }

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.muted = localStorage.getItem('mk_muted') === '1';
    this.musicOn = false;
    this.step = 0;
    this.nextT = 0;
    this.timer = null;
  }

  // 必须在用户操作后调用（浏览器自动播放策略）
  unlock() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = (this.ctx = new AC());
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.9;

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.ratio.value = 6;
    this.master.connect(comp);
    comp.connect(ctx.destination);

    this.musicGain = ctx.createGain();
    this.musicGain.gain.value = 0.3;
    this.musicGain.connect(this.master);

    this.sfxGain = ctx.createGain();
    this.sfxGain.gain.value = 0.62;
    this.sfxGain.connect(this.master);

    // 白噪声缓冲（打击音效）
    const len = Math.floor(ctx.sampleRate * 0.5);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.noiseBuf = buf;
  }

  setMuted(m) {
    this.muted = m;
    localStorage.setItem('mk_muted', m ? '1' : '0');
    if (this.master) this.master.gain.value = m ? 0 : 0.9;
  }

  /* --- 基础发声 --- */
  tone(o) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t0 = (o.at || 0) + ctx.currentTime;
    const dur = o.dur || 0.15;
    const osc = ctx.createOscillator();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.f0, t0);
    if (o.f1) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.f1), t0 + dur);
    const g = ctx.createGain();
    const v = o.vol == null ? 0.2 : o.vol;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(v, t0 + (o.attack || 0.008));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    let node = osc;
    if (o.lp) {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = o.lp;
      node.connect(f);
      node = f;
    }
    node.connect(g);
    g.connect(o.dest || this.sfxGain);
    osc.start(t0);
    osc.stop(t0 + dur + 0.06);
  }

  noise(o) {
    const ctx = this.ctx;
    if (!ctx || !this.noiseBuf) return;
    const t0 = (o.at || 0) + ctx.currentTime;
    const dur = o.dur || 0.12;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = o.type || 'bandpass';
    f.frequency.setValueAtTime(o.f0 || 1200, t0);
    if (o.f1) f.frequency.exponentialRampToValueAtTime(Math.max(60, o.f1), t0 + dur);
    f.Q.value = o.q == null ? 1.2 : o.q;
    const g = ctx.createGain();
    const v = o.vol == null ? 0.18 : o.vol;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(v, t0 + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f);
    f.connect(g);
    g.connect(o.dest || this.sfxGain);
    src.start(t0);
    src.stop(t0 + dur + 0.05);
  }

  /* --- 音效 --- */
  sfx(name) {
    if (!this.ctx) return;
    const A = this;
    switch (name) {
      case 'jump':
        A.tone({ type: 'triangle', f0: 330, f1: 620, dur: 0.14, vol: 0.24 });
        break;
      case 'djump':
        A.tone({ type: 'triangle', f0: 480, f1: 900, dur: 0.16, vol: 0.22 });
        A.noise({ type: 'highpass', f0: 900, f1: 2400, dur: 0.14, vol: 0.1 });
        break;
      case 'land':
        A.noise({ type: 'lowpass', f0: 320, f1: 90, dur: 0.09, vol: 0.14 });
        break;
      case 'punch':
        A.noise({ type: 'bandpass', f0: 900, f1: 300, dur: 0.09, vol: 0.16, q: 0.7 });
        A.tone({ type: 'triangle', f0: 220, f1: 120, dur: 0.08, vol: 0.1 });
        break;
      case 'swing':
        A.noise({ type: 'bandpass', f0: 1800, f1: 420, dur: 0.16, vol: 0.16, q: 0.8 });
        A.tone({ type: 'square', f0: 180, f1: 90, dur: 0.1, vol: 0.06, lp: 900 });
        break;
      case 'swing_bell':
        A.tone({ type: 'sine', f0: 1180, dur: 0.42, vol: 0.15 });
        A.tone({ type: 'sine', f0: 1760, dur: 0.22, vol: 0.09, at: 0.02 });
        A.noise({ type: 'bandpass', f0: 620, f1: 320, dur: 0.1, vol: 0.09, q: 0.7 });
        break;
      case 'swing_rake':
        A.noise({ type: 'bandpass', f0: 700, f1: 180, dur: 0.2, vol: 0.22, q: 0.9 });
        A.tone({ type: 'sawtooth', f0: 120, f1: 58, dur: 0.16, vol: 0.1, lp: 700 });
        break;
      case 'swing_spade':
        A.noise({ type: 'bandpass', f0: 1300, f1: 320, dur: 0.16, vol: 0.15, q: 0.6 });
        A.tone({ type: 'sine', f0: 330, f1: 170, dur: 0.2, vol: 0.12 });
        break;
      case 'swing_sword':
        A.noise({ type: 'highpass', f0: 2400, f1: 5200, dur: 0.09, vol: 0.17 });
        A.tone({ type: 'triangle', f0: 900, f1: 1800, dur: 0.12, vol: 0.1 });
        break;
      case 'cast':
        A.tone({ type: 'sine', f0: 420, f1: 900, dur: 0.22, vol: 0.13 });
        A.noise({ type: 'bandpass', f0: 1800, f1: 600, dur: 0.2, vol: 0.08, q: 1.2 });
        break;
      case 'wave':
        A.noise({ type: 'bandpass', f0: 520, f1: 1500, dur: 0.18, vol: 0.14, q: 1.1 });
        A.tone({ type: 'triangle', f0: 300, f1: 520, dur: 0.16, vol: 0.1 });
        break;
      case 'parry':
        A.tone({ type: 'sine', f0: 1320, dur: 0.16, vol: 0.16 });
        A.noise({ type: 'highpass', f0: 3600, f1: 6000, dur: 0.08, vol: 0.12 });
        break;
      case 'hit':
        A.noise({ type: 'bandpass', f0: 900, f1: 200, dur: 0.14, vol: 0.24, q: 0.7 });
        A.tone({ type: 'square', f0: 420, f1: 130, dur: 0.12, vol: 0.12, lp: 1400 });
        break;
      case 'crate':
        A.noise({ type: 'bandpass', f0: 700, f1: 260, dur: 0.18, vol: 0.22, q: 0.6 });
        A.tone({ type: 'triangle', f0: 200, f1: 90, dur: 0.14, vol: 0.12 });
        break;
      case 'stomp':
        A.tone({ type: 'triangle', f0: 260, f1: 90, dur: 0.14, vol: 0.26 });
        A.noise({ type: 'lowpass', f0: 700, f1: 200, dur: 0.1, vol: 0.12 });
        break;
      case 'peach':
        A.tone({ type: 'sine', f0: 880, dur: 0.09, vol: 0.24 });
        A.tone({ type: 'sine', f0: 1320, dur: 0.12, vol: 0.2, at: 0.07 });
        break;
      case 'jade':
        [660, 990, 1320, 1760].forEach((f, i) =>
          A.tone({ type: 'triangle', f0: f, dur: 0.14, vol: 0.16, at: i * 0.055 }));
        break;
      case 'heart':
        [523, 659, 784, 1046].forEach((f, i) =>
          A.tone({ type: 'sine', f0: f, dur: 0.18, vol: 0.2, at: i * 0.07 }));
        break;
      case 'hurt':
        A.tone({ type: 'sawtooth', f0: 380, f1: 110, dur: 0.26, vol: 0.2, lp: 1200 });
        A.noise({ type: 'bandpass', f0: 500, f1: 160, dur: 0.2, vol: 0.16 });
        break;
      case 'die':
        [520, 380, 300, 190].forEach((f, i) =>
          A.tone({ type: 'triangle', f0: f, f1: f * 0.7, dur: 0.24, vol: 0.2, at: i * 0.13 }));
        A.noise({ type: 'lowpass', f0: 600, f1: 120, dur: 0.5, vol: 0.14, at: 0.1 });
        break;
      case 'checkpoint':
        A.tone({ type: 'sine', f0: 1046, dur: 0.22, vol: 0.22 });
        A.tone({ type: 'sine', f0: 1568, dur: 0.3, vol: 0.16, at: 0.09 });
        break;
      case 'splash':
        A.noise({ type: 'bandpass', f0: 1400, f1: 300, dur: 0.32, vol: 0.22, q: 0.5 });
        A.tone({ type: 'sine', f0: 200, f1: 70, dur: 0.22, vol: 0.14 });
        break;
      case 'win':
        ['C5', 'E5', 'G5', 'C5', 'D5', 'E5', 'G5'].forEach((n, i) =>
          A.tone({ type: 'triangle', f0: NOTE[n], dur: i > 5 ? 0.6 : 0.2, vol: 0.22, at: i * 0.13 }));
        ['C4', 'G4', 'C4', 'G4'].forEach((n, i) =>
          A.tone({ type: 'sine', f0: NOTE[n] / 2, dur: 0.4, vol: 0.14, at: i * 0.33 }));
        break;
      case 'ui':
        A.tone({ type: 'triangle', f0: 700, f1: 980, dur: 0.09, vol: 0.16 });
        break;
    }
  }


  /* --- 背景音乐（循环调度） --- */
  /* --- 序幕配乐（云宫迅音风格） --- */
  startPrologueMusic(cosmic = false) {
    this.unlock();
    if (!this.ctx) return;
    this.stopPrologueMusic();
    this.proOn = true;
    this.proStep = 0;
    this.proCosmic = !!cosmic;
    this.proNext = this.ctx.currentTime + 0.12;
    this.proTimer = setInterval(() => {
      if (!this.ctx || !this.proOn) return;
      while (this.proNext < this.ctx.currentTime + 0.5) {
        if (this.proCosmic) {
          this.cosmosStep(this.proStep, this.proNext);
          this.proStep = (this.proStep + 1) % COSMIC_STEPS;
        } else {
          this.prologueStep(this.proStep, this.proNext);
          this.proStep = (this.proStep + 1) % 64;
        }
        this.proNext += PRO_STEP;
      }
    }, 50);
  }

  /* 第一章（混沌 · 开天 · 四大部洲 · 花果山）专用：低沉、空灵、留白多 */
  cosmosStep(step, at) {
    if (!this.ctx) return;
    const rel = Math.max(0, at - this.ctx.currentTime);
    const dest = this.musicGain;
    // 0-19 步（0-5 秒）：混沌低吟
    if (step < 20) {
      if (step % 10 === 0) {
        this.tone({ type: 'sine', f0: 55, dur: 2.6, vol: 0.24, at: rel, dest, attack: 0.6 });
        this.tone({ type: 'sine', f0: 82.4, dur: 2.2, vol: 0.1, at: rel, dest, attack: 0.5 });
      }
      if (step === 4 || step === 14) {
        this.tone({ type: 'sine', f0: 196, dur: 1.6, vol: 0.08, at: rel, dest, attack: 0.2 });
        this.noise({ type: 'bandpass', f0: 220, f1: 120, dur: 1.4, vol: 0.04, at: rel, dest, q: 1.2 });
      }
      if (step === 8) this.tone({ type: 'triangle', f0: 110, f1: 98, dur: 2.2, vol: 0.1, at: rel, dest, attack: 0.4 });
    }
    // 20-23 步：开天——大锣大鼓
    if (step === 20) {
      this.noise({ type: 'bandpass', f0: 620, f1: 160, dur: 2.4, vol: 0.34, at: rel, dest, q: 0.5 });
      this.tone({ type: 'sine', f0: 120, f1: 42, dur: 1.2, vol: 0.4, at: rel, dest });
      this.tone({ type: 'triangle', f0: 880, f1: 1760, dur: 0.5, vol: 0.1, at: rel, dest });
    }
    if (step === 22) this.noise({ type: 'bandpass', f0: 400, f1: 120, dur: 1.8, vol: 0.16, at: rel, dest, q: 0.6 });
    // 24-47 步：编钟 + 古琴（五声）
    const BELL = [220, 261.6, 293.7, 329.6, 392, 440, 392, 329.6];
    if (step >= 24 && step < 48 && (step - 24) % 2 === 0) {
      const n = BELL[((step - 24) / 2) % BELL.length];
      this.tone({ type: 'sine', f0: n, dur: 1.8, vol: 0.11, at: rel, dest, attack: 0.01 });
      this.tone({ type: 'triangle', f0: n * 2.01, dur: 0.9, vol: 0.035, at: rel, dest });
      if ((step - 24) % 6 === 0) this.tone({ type: 'triangle', f0: n * 0.5, dur: 1.4, vol: 0.07, at: rel, dest });
    }
    // 48-75 步：竹笛引子（接第二幕主题）
    const FLUTE = { 48: 440, 52: 392, 55: 329.6, 58: 440, 62: 523.3, 66: 587.3, 69: 523.3, 72: 659.3 };
    const fl = FLUTE[step];
    if (fl) {
      this.tone({ type: 'triangle', f0: fl, dur: 1.1, vol: 0.14, at: rel, dest, attack: 0.06 });
      this.tone({ type: 'sine', f0: fl * 2, dur: 0.7, vol: 0.04, at: rel, dest, attack: 0.05 });
    }
    if (step >= 64 && step % 8 === 0) this.tone({ type: 'sine', f0: 110, dur: 2, vol: 0.1, at: rel, dest, attack: 0.3 });
  }

  stopPrologueMusic() {
    this.proOn = false;
    if (this.proTimer) clearInterval(this.proTimer);
    this.proTimer = null;
  }

  prologueStep(step, at) {
    if (!this.ctx) return;
    const rel = Math.max(0, at - this.ctx.currentTime);
    const s = step % 8;
    const dest = this.musicGain;

    // 电子大鼓（每拍一下，重音在 1、3 拍）
    if (s % 2 === 0) {
      this.tone({ type: 'sine', f0: 150, f1: 48, dur: s === 0 || s === 4 ? 0.2 : 0.14, vol: s === 0 || s === 4 ? 0.34 : 0.2, at: rel, dest });
    }
    // 小鼓 / 边击
    if (s === 2 || s === 6) this.noise({ type: 'bandpass', f0: 1800, f1: 900, dur: 0.07, vol: 0.1, at: rel, dest, q: 0.8 });
    // 踩镲
    if (s % 2 === 1) this.noise({ type: 'highpass', f0: 7000, dur: 0.035, vol: 0.045, at: rel, dest });

    // 低音八分琶音
    this.tone({ type: 'square', f0: PRO_BASS[s], dur: 0.22, vol: 0.085, at: rel, dest, lp: 620 });
    this.tone({ type: 'triangle', f0: PRO_BASS[s] * 2, dur: 0.16, vol: 0.05, at: rel, dest });

    // 主旋律（号角感：锯齿 + 低通 + 高八度三角叠音）
    const lead = PRO_LEAD[step];
    if (lead) {
      this.tone({ type: 'sawtooth', f0: lead, dur: 0.44, vol: 0.105, at: rel, dest, lp: 2400, attack: 0.015 });
      this.tone({ type: 'triangle', f0: lead * 2, dur: 0.3, vol: 0.045, at: rel, dest });
      this.tone({ type: 'sine', f0: lead * 0.5, dur: 0.36, vol: 0.05, at: rel, dest });
    }

    // 句首上滑音（那个标志性的 "呜——" 电子音）
    if (step === 0 || step === 32) {
      this.tone({ type: 'triangle', f0: 180, f1: 1500, dur: 0.6, vol: 0.14, at: rel, dest });
      this.noise({ type: 'bandpass', f0: 300, f1: 3200, dur: 0.6, vol: 0.07, at: rel, dest, q: 2 });
    }
    // 每两小节收一句：定音鼓 + 锣
    if (step === 56) {
      this.tone({ type: 'sine', f0: 220, f1: 110, dur: 0.9, vol: 0.2, at: rel, dest });
      this.noise({ type: 'bandpass', f0: 900, f1: 400, dur: 0.8, vol: 0.08, at: rel, dest, q: 0.6 });
    }
  }

  startMusic(track = 'theme') {
    this.unlock();
    if (!this.ctx) return;
    if (this.musicOn && this.musicTrack === track) return;
    if (this.musicOn) {
      this.musicOn = false;
      clearInterval(this.timer);
    }
    this.musicTrack = track;
    this.musicOn = true;
    this.step = 0;
    const tr = TRACKS[track] || null;       // 关卡曲谱（levels/*/music.js）；没有就用默认曲
    const dur = tr ? tr.stepDur : STEP_DUR;
    const len = tr ? tr.length : MELODY.length;
    this.nextT = this.ctx.currentTime + 0.12;
    this.timer = setInterval(() => {
      if (!this.ctx || !this.musicOn) return;
      while (this.nextT < this.ctx.currentTime + 0.4) {
        if (tr) tr.play(this, this.step, this.nextT);
        else this.scheduleStep(this.step, this.nextT);
        this.nextT += dur;
        this.step = (this.step + 1) % len;
      }
    }, 60);
  }


  stopMusic() {
    this.musicOn = false;
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  scheduleStep(step, at) {
    const ctx = this.ctx;
    const rel = Math.max(0, at - ctx.currentTime);
    const m = MELODY[step];
    if (m) {
      this.tone({ type: 'triangle', f0: NOTE[m], dur: 0.26, vol: 0.16, at: rel, dest: this.musicGain, lp: 2600 });
      this.tone({ type: 'sine', f0: NOTE[m] * 2, dur: 0.12, vol: 0.05, at: rel, dest: this.musicGain });
    }
    const bar = Math.floor(step / 8);
    if (step % 8 === 0) {
      const b = BASS[bar % BASS.length];
      this.tone({ type: 'triangle', f0: NOTE[b], dur: 0.7, vol: 0.2, at: rel, dest: this.musicGain, lp: 600, attack: 0.03 });
    }
    if (step % 8 === 4) {
      this.tone({ type: 'sine', f0: NOTE[BASS[bar % BASS.length]] * 1.5, dur: 0.4, vol: 0.11, at: rel, dest: this.musicGain, lp: 500 });
    }
    if (step % 4 === 0) {
      this.tone({ type: 'sine', f0: 95, f1: 55, dur: 0.12, vol: 0.2, at: rel, dest: this.musicGain });
    }
    if (step % 8 === 2 || step % 8 === 6) {
      this.noise({ type: 'highpass', f0: 5200, dur: 0.05, vol: 0.03, at: rel, dest: this.musicGain });
    }
  }
}

/* ---------------- 粒子系统 ---------------- */
export class Particles {
  constructor() {
    this.list = [];
  }

  add(p) {
    if (this.list.length > 420) this.list.shift();
    this.list.push({
      x: 0, y: 0, vx: 0, vy: 0, life: 0.5, t: 0,
      size: 3, color: '#fff', gravity: 600, drag: 1.5, shape: 'circle',
      ...p,
    });
  }

  burst(x, y, n, opt = {}) {
    for (let i = 0; i < n; i++) {
      const a = opt.angle != null
        ? opt.angle + rand(-(opt.spread || 0.6), opt.spread || 0.6)
        : rand(0, Math.PI * 2);
      const sp = rand(opt.spMin == null ? 40 : opt.spMin, opt.spMax == null ? 180 : opt.spMax);
      this.add({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: rand((opt.life || 0.5) * 0.6, opt.life || 0.5),
        size: rand((opt.size || 4) * 0.5, opt.size || 4),
        color: Array.isArray(opt.color) ? opt.color[randInt(0, opt.color.length - 1)] : (opt.color || '#fff'),
        gravity: opt.gravity == null ? 600 : opt.gravity,
        drag: opt.drag == null ? 2 : opt.drag,
        shape: opt.shape || 'circle',
      });
    }
  }

  update(dt) {
    const l = this.list;
    for (let i = l.length - 1; i >= 0; i--) {
      const p = l[i];
      p.t += dt;
      if (p.t >= p.life) { l.splice(i, 1); continue; }
      p.vy += p.gravity * dt;
      const d = Math.exp(-p.drag * dt);
      p.vx *= d;
      p.vy *= p.gravity === 0 ? d : 1;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
  }

  draw(ctx, camX) {
    ctx.save();
    for (const p of this.list) {
      const k = 1 - p.t / p.life;
      ctx.globalAlpha = clamp(k, 0, 1);
      ctx.fillStyle = p.color;
      const x = p.x - camX;
      if (p.shape === 'rect') {
        ctx.save();
        ctx.translate(x, p.y);
        ctx.rotate((p.t * 6) % 6.28);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      } else {
        ctx.beginPath();
        ctx.arc(x, p.y, p.size * (0.4 + 0.6 * k), 0, 6.2832);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  clear() { this.list.length = 0; }
}
