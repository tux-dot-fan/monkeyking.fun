// ============================================================
//  voices.js —— 预生成语音（edge-tts 神经语音，mp3 在 audio/ 下）
//  命名规则：<key>_<zh|en>.mp3
// ============================================================
const pool = new Map();
let mutedFlag = false;

export function setVoiceMuted(m) {
  mutedFlag = !!m;
  if (m) stopVoices();
}

export function getVoice(key, lang) {
  const src = `audio/${key}_${lang}.mp3`;
  let a = pool.get(src);
  if (!a) {
    a = new Audio(src);
    a.preload = 'auto';
    pool.set(src, a);
  }
  return a;
}

export function playVoice(key, lang, opt = {}) {
  if (mutedFlag) return null;
  let a;
  try {
    a = getVoice(key, lang);
    a.volume = opt.volume == null ? 0.95 : opt.volume;
    a.currentTime = 0;
    const p = a.play();
    if (p && p.catch) p.catch(() => {});
  } catch (e) { return null; }
  return a;
}

export function stopVoices() {
  for (const a of pool.values()) {
    try { a.pause(); } catch (e) { /* ignore */ }
  }
}
