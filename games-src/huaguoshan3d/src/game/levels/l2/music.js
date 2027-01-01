// ============================================================
//  levels/l2/music.js —— 第二关 BGM《漂洋过海》
//  箫 + 弦乐长音 + 海浪 + 划桨鼓，92 BPM，A 羽五声
// ============================================================
const LEAD = [
  440, 0, 0, 523.25, 587.33, 0, 523.25, 0,
  440, 0, 392, 0, 440, 0, 0, 0,
  587.33, 0, 659.25, 0, 783.99, 0, 659.25, 587.33,
  523.25, 0, 440, 0, 0, 0, 0, 0,
];

export const sea = {
  stepDur: 60 / 92 / 2,
  length: LEAD.length,
  play(a, step, at) {
    if (!a.ctx) return;
    const rel = Math.max(0, at - a.ctx.currentTime);
    const dest = a.musicGain;
    const s8 = step % 8;
    const m = LEAD[step];
    if (m) {
      // 箫：气声 + 基音
      a.tone({ type: 'triangle', f0: m, dur: 0.62, vol: 0.16, at: rel, dest, attack: 0.08 });
      a.tone({ type: 'sine', f0: m * 1.5, dur: 0.4, vol: 0.05, at: rel, dest, attack: 0.06 });
      a.noise({ type: 'bandpass', f0: m * 2, dur: 0.5, vol: 0.03, at: rel, dest, q: 6 });
    }
    // 划桨鼓（两下一组）
    if (s8 === 0) a.tone({ type: 'sine', f0: 130, f1: 60, dur: 0.2, vol: 0.2, at: rel, dest });
    if (s8 === 3) a.tone({ type: 'sine', f0: 110, f1: 56, dur: 0.16, vol: 0.12, at: rel, dest });
    // 低音铺底
    if (s8 === 0) a.tone({ type: 'triangle', f0: 110, dur: 1.1, vol: 0.12, at: rel, dest, lp: 420, attack: 0.25 });
    if (s8 === 4) a.tone({ type: 'triangle', f0: 146.8, dur: 0.9, vol: 0.09, at: rel, dest, lp: 420, attack: 0.2 });
    // 海浪：每 8 步一阵
    if (s8 === 0) a.noise({ type: 'lowpass', f0: 700, f1: 300, dur: 1.6, vol: 0.05, at: rel, dest, q: 0.4 });
  },
};
