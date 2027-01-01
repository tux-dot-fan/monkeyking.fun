// ============================================================
//  levels/l1/music.js —— 第一关 BGM《花果山》
//  竹笛 + 木鱼 + 小堂鼓 + 低音，112 BPM，A 羽五声；只依赖 audio 引擎传入的 a
// ============================================================
const LEAD = [440, 0, 523.25, 587.33, 659.25, 0, 587.33, 523.25,
  440, 0, 392, 440, 523.25, 0, 0, 587.33,
  659.25, 0, 783.99, 659.25, 587.33, 0, 523.25, 587.33,
  659.25, 0, 440, 0, 440, 0, 0, 0,
  440, 523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25,
  587.33, 659.25, 587.33, 523.25, 440, 0, 392, 0,
  523.25, 587.33, 659.25, 783.99, 880, 0, 783.99, 659.25,
  587.33, 523.25, 440, 392, 440, 0, 0, 0,];

export const huaguo = {
  stepDur: 60 / 112 / 2,
  length: LEAD.length,
    play(a, step, at) {
      if (!a.ctx) return;
      const rel = Math.max(0, at - a.ctx.currentTime);
      const dest = a.musicGain;
      const s8 = step % 8;
      const m = LEAD[step];
      if (m) {
        a.tone({ type: 'triangle', f0: m, dur: 0.34, vol: 0.17, at: rel, dest, lp: 2600, attack: 0.02 });
        a.tone({ type: 'sine', f0: m * 2, dur: 0.16, vol: 0.055, at: rel, dest });
        a.tone({ type: 'sine', f0: m * 1.004, dur: 0.3, vol: 0.05, at: rel, dest });
      }
      if (s8 === 2 || s8 === 6) {
        a.tone({ type: 'sine', f0: 1150, f1: 820, dur: 0.055, vol: 0.1, at: rel, dest });
        a.noise({ type: 'bandpass', f0: 2400, dur: 0.03, vol: 0.04, at: rel, dest, q: 3 });
      }
      if (s8 === 0) a.tone({ type: 'sine', f0: 172, f1: 86, dur: 0.16, vol: 0.22, at: rel, dest });
      if (s8 === 4) a.tone({ type: 'sine', f0: 150, f1: 80, dur: 0.12, vol: 0.16, at: rel, dest });
      if (s8 === 0) a.tone({ type: 'triangle', f0: 110, dur: 0.36, vol: 0.14, at: rel, dest, lp: 500 });
      if (s8 === 4) a.tone({ type: 'triangle', f0: 164.8, dur: 0.3, vol: 0.1, at: rel, dest, lp: 500 });
      if (s8 % 2 === 1) a.noise({ type: 'highpass', f0: 6000, dur: 0.03, vol: 0.026, at: rel, dest });
    }
};
