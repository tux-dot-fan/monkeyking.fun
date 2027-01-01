// ============================================================
//  music.js —— 每关一张曲谱的总表（新增关卡时在这里登记）
//   · huaguo / sea：前两关的专属曲
//   · town / garden / march / dusk：给其余关卡的四套循环曲
//     （这些关卡原来都回落到引擎里那段很淡的 4 小节默认旋律，听起来像没有配乐）
// ============================================================
import { huaguo } from './levels/l1/music.js';
import { sea } from './levels/l2/music.js';
import { dragon } from './levels/l6/music.js';

const N = { C3: 130.81, D3: 146.83, E3: 164.81, G3: 196.0, A3: 220.0,
  C4: 261.63, D4: 293.66, E4: 329.63, G4: 392.0, A4: 440.0,
  C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880.0, B4: 493.88 };

const PENTA = ['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5', 'E5', 'G5', 'A5'];
const MINOR = ['A3', 'C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5', 'E5', 'G5'];
const YU = ['D4', 'E4', 'G4', 'A4', 'B4', 'D5', 'E5', 'G5', 'A5', 'B4'];

// 城镇 / 关隘（琵琶轮指 + 堂鼓）：96 BPM
const town = {
  stepDur: 60 / 96 / 2,
  length: 48,
  play(a, step, at) {
    if (!a.ctx) return;
    const rel = Math.max(0, at - a.ctx.currentTime);
    const dest = a.musicGain;
    const s8 = step % 8;
    const lead = [0, 2, 4, 3, 2, 0, 2, -1, 4, 5, 7, 5, 4, 3, 2, 0,
      7, 5, 4, 5, 7, 6, 5, 4, 5, 4, 3, 2, 0, 1, 2, -1,
      2, 4, 5, 7, 5, 4, 3, -1, 4, 5, 4, 2, 0, 2, 4, -1][step];
    if (lead >= 0) {
      const f = N[PENTA[lead]];
      a.tone({ type: 'triangle', f0: f, dur: 0.3, vol: 0.17, at: rel, dest, lp: 2400, attack: 0.012 });
      a.tone({ type: 'sawtooth', f0: f * 2, dur: 0.1, vol: 0.035, at: rel, dest, lp: 3200 });
      if (s8 === 2 || s8 === 6) a.tone({ type: 'triangle', f0: f * 1.5, dur: 0.16, vol: 0.06, at: rel, dest });
    }
    if (s8 === 0) a.tone({ type: 'sine', f0: 150, f1: 70, dur: 0.2, vol: 0.22, at: rel, dest });
    if (s8 === 4) a.tone({ type: 'sine', f0: 120, f1: 60, dur: 0.14, vol: 0.15, at: rel, dest });
    if (s8 === 0) a.tone({ type: 'triangle', f0: N.C3, dur: 0.42, vol: 0.14, at: rel, dest, lp: 420, attack: 0.02 });
    if (s8 === 5) a.tone({ type: 'triangle', f0: N.A3, dur: 0.32, vol: 0.1, at: rel, dest, lp: 420 });
    if (s8 % 2 === 1) a.noise({ type: 'highpass', f0: 5200, dur: 0.04, vol: 0.028, at: rel, dest });
  },
};

// 园林 / 仙宫（古筝滑音 + 碰铃）：84 BPM
const garden = {
  stepDur: 60 / 84 / 2,
  length: 48,
  play(a, step, at) {
    if (!a.ctx) return;
    const rel = Math.max(0, at - a.ctx.currentTime);
    const dest = a.musicGain;
    const idx = [0, -1, 2, 4, -1, 3, 5, -1, 4, 6, -1, 5, 4, -1, 2, -1,
      0, 2, 4, -1, 6, 5, 4, -1, 3, 5, 7, -1, 6, 5, 4, -1,
      2, 4, 6, -1, 7, 6, 5, -1, 4, 3, 2, -1, 0, -1, -1, -1][step];
    if (idx >= 0) {
      const f = N[PENTA[idx]];
      a.tone({ type: 'sine', f0: f, dur: 0.5, vol: 0.15, at: rel, dest, attack: 0.006 });
      a.tone({ type: 'triangle', f0: f * 2, dur: 0.22, vol: 0.045, at: rel, dest });
      if (step % 16 === 4) a.tone({ type: 'triangle', f0: f * 0.75, f1: f, dur: 0.18, vol: 0.07, at: rel, dest });
    }
    if (step % 8 === 0) a.tone({ type: 'triangle', f0: N.D3, dur: 0.8, vol: 0.13, at: rel, dest, lp: 380, attack: 0.16 });
    if (step % 8 === 4) a.tone({ type: 'triangle', f0: N.A3, dur: 0.6, vol: 0.09, at: rel, dest, lp: 380, attack: 0.12 });
    if (step % 12 === 8) a.tone({ type: 'sine', f0: 1760, dur: 0.22, vol: 0.05, at: rel, dest });
  },
};

// 山野取经路（笛 + 小鼓）：104 BPM
const march = {
  stepDur: 60 / 104 / 2,
  length: 48,
  play(a, step, at) {
    if (!a.ctx) return;
    const rel = Math.max(0, at - a.ctx.currentTime);
    const dest = a.musicGain;
    const s8 = step % 8;
    const idx = [2, -1, 4, 5, -1, 4, 2, -1, 0, 2, 4, -1, 5, 4, 2, -1,
      4, -1, 6, 7, -1, 6, 4, -1, 5, 4, 2, -1, 4, 2, 0, -1,
      2, 4, 5, -1, 7, 6, 5, -1, 4, 5, 4, -1, 2, 0, 2, -1][step];
    if (idx >= 0) {
      const f = N[YU[idx]];
      a.tone({ type: 'triangle', f0: f, dur: 0.34, vol: 0.17, at: rel, dest, lp: 2600, attack: 0.02 });
      a.tone({ type: 'sine', f0: f * 2, dur: 0.16, vol: 0.05, at: rel, dest });
      a.noise({ type: 'bandpass', f0: f * 2, dur: 0.06, vol: 0.014, at: rel, dest, q: 4 });
    }
    if (s8 === 0) a.tone({ type: 'sine', f0: 140, f1: 66, dur: 0.18, vol: 0.2, at: rel, dest });
    if (s8 === 3) a.tone({ type: 'sine', f0: 110, f1: 58, dur: 0.12, vol: 0.11, at: rel, dest });
    if (s8 === 0) a.tone({ type: 'triangle', f0: N.D3, dur: 0.4, vol: 0.13, at: rel, dest, lp: 400, attack: 0.02 });
    if (s8 === 4) a.tone({ type: 'triangle', f0: N.G3, dur: 0.34, vol: 0.1, at: rel, dest, lp: 400 });
  },
};

// 幽暗地界（钟磬 + 低音）：76 BPM
const dusk = {
  stepDur: 60 / 76 / 2,
  length: 32,
  play(a, step, at) {
    if (!a.ctx) return;
    const rel = Math.max(0, at - a.ctx.currentTime);
    const dest = a.musicGain;
    const s8 = step % 8;
    const idx = [-1, 0, -1, -1, 2, -1, -1, 4, -1, -1, 3, -1, 2, -1, -1, -1,
      0, -1, -1, 2, -1, 4, -1, -1, 6, -1, 5, -1, 4, -1, -1, -1][step];
    if (idx >= 0) {
      const f = N[MINOR[idx]];
      a.tone({ type: 'sine', f0: f, dur: 0.8, vol: 0.14, at: rel, dest, attack: 0.06 });
      a.tone({ type: 'triangle', f0: f * 0.5, dur: 0.6, vol: 0.06, at: rel, dest, lp: 300 });
    }
    if (s8 === 0) a.tone({ type: 'sine', f0: 132, dur: 1.0, vol: 0.12, at: rel, dest, attack: 0.1 });
    if (s8 === 4) a.tone({ type: 'sine', f0: 196, dur: 0.8, vol: 0.05, at: rel, dest, attack: 0.08 });
    if (step % 16 === 0) a.noise({ type: 'lowpass', f0: 500, f1: 220, dur: 1.4, vol: 0.045, at: rel, dest, q: 0.5 });
  },
};

export const TRACKS = { huaguo, sea, dragon, town, garden, march, dusk };
