// ============================================================
//  main.js —— 主循环 / 状态机 / HUD / 双语 / 全屏 / 屏幕按键
// ============================================================
import { CFG } from './config.js';
import { Input, AudioEngine, clamp } from './engine.js';
import { World } from './world.js';
import { drawBackground, drawTiles, drawDecos, drawEntities, drawPopups, drawPrologue, drawOutro, drawIntroBand, drawOutroBand, drawUnderwaterFx } from './render.js';
import { updateFx, drawFx, drawScreenFlash } from './fx.js';
import { HEROES } from './heroes.js';
import { LEVELS, INTROS, OUTROS, THEMES } from './levels/index.js';
import { playVoice, stopVoices, setVoiceMuted } from './voices.js';
import { initLang, setLang, getLang, t, T, applyDom, t as trs } from './i18n.js';

const STEP = 1 / 60;
const $ = (id) => document.getElementById(id);

class Game {
  constructor() {
    this.canvas = $('game');
    this.stage = $('stage');
    this.ctx = this.canvas.getContext('2d', { alpha: false });
    initLang();

    this.input = new Input();
    this.input.attach(window);
    this.audio = new AudioEngine();

    this.levelIndex = 0;
    this.world = new World(this);

    this.state = 'title'; // title | intro | play | pause | win
    this.introIdx = 0;
    this.introLevel = 0;
    this.outroIdx = 0;
    this.outroT = 0;
    this.narration = null;
    this._barkAt = 0;
    this.introT = 0;
    this.introDur = 8.0;
    this.fadeT = 0;
    this.t = 0;
    this.acc = 0;
    this.last = performance.now();
    this.dpr = 1;
    // 背景层缓存：背景里云/雾/飞鸟动画很慢，没必要每帧重绘（单帧光栅化占大头）
    this.bgLayer = document.createElement('canvas');
    this.bgLayer.width = CFG.W;
    this.bgLayer.height = CFG.H;
    this.bgCtx = this.bgLayer.getContext('2d', { alpha: false });
    this.bgFrame = 0;
    this.bgDirty = true;
    this.stepped = false;
    this._bgKey = '';
    this.hudCache = {};
    this.lastStats = null;
    this.padOn = true;
    try { this.padOn = localStorage.getItem('mk_pad') !== '0'; } catch (e) { /* ignore */ }

    this.el = {
      hud: $('hud'),
      hearts: $('hearts'),
      peach: $('peachCount'),
      jade: $('jadeCount'),
      labPeach: document.querySelector('.lab.peach'),
      labJade: document.querySelector('.lab.jade'),
      time: $('timeChip'),
      score: $('scoreChip'),
      levelName: $('levelName'),
      btnPause: $('btnPause'),
      btnMute: $('btnMute'),
      btnFull: $('btnFull'),
      btnPad: $('btnPad'),
      btnLang: $('btnLang'),
      btnLangTitle: $('btnLangTitle'),
      btnFullTitle: $('btnFullTitle'),
      screens: {
        title: $('screen-title'),
        levels: $('screen-levels'),
        pause: $('screen-pause'),
        win: $('screen-win'),
      },
      levelList: $('levelList'),
      touch: $('touch'),
      best: $('bestLine'),
      bestEnd: $('bestEnd'),
      winStats: $('winStats'),
      winRank: $('winRank'),
      winTitle: $('winTitle'),
      winName: $('winName'),
      btnNext: $('btnNext'),
      winUnlock: $('winUnlock'),
      introBar: $('intro-bar'),
    };

    this.best = this.loadBest();
    this.bindUI();
    this.resize();
    window.addEventListener('resize', () => this.resize());
    for (const ev of ['fullscreenchange', 'webkitfullscreenchange']) {
      document.addEventListener(ev, () => { this.resize(); this.updateFullBtn(); });
    }

    this.el.btnPad.classList.toggle('off', !this.padOn);
    this.applyLang();
    this.showScreen('title');
    this.syncHud(true);

    // rAF 兜底看门狗：某些 WebView / 后台标签会暂停 requestAnimationFrame，
    // 发现 600ms 没有帧回调时改用定时器驱动主循环；rAF 恢复后自动切回。
    this.lastTickAt = performance.now();
    this.usingFallback = false;
    setInterval(() => {
      if (document.hidden) return;
      const now = performance.now();
      if (!this.usingFallback && now - this.lastTickAt > 600) this.usingFallback = true;
      if (this.usingFallback) this.frame(now, true);
    }, 60);

    // URL 直达：?level=2 直接开打；?level=2&intro=1 先播该关序幕
    try {
      const q = new URLSearchParams(location.search);
      const ql = parseInt(q.get('level') || '', 10);
      if (ql >= 1 && ql <= LEVELS.length) {
        if (q.get('intro') === '1') this.beginIntro(ql - 1);
        else this.start(ql - 1);
      }
    } catch (e) { /* ignore */ }

    requestAnimationFrame((now) => this.frame(now));
  }

  /* ---------------- 尺寸 / DPR ---------------- */
  resize() {
    // 高分屏也不超过 CFG.MAX_DPR：Canvas 像素量按 dpr² 增长，2x 屏 = 4 倍光栅化成本
    const dpr = this.dpr = Math.min(window.devicePixelRatio || 1, CFG.MAX_DPR || 2);
    const st = this.stage;
    const vw = Math.max(320, Math.round(st.clientWidth || window.innerWidth || CFG.W));
    const vh = Math.max(180, Math.round(st.clientHeight || window.innerHeight || CFG.H));
    this.vw = vw; this.vh = vh;
    this.canvas.width = Math.round(vw * dpr);
    this.canvas.height = Math.round(vh * dpr);
    this.canvas.style.width = vw + 'px';
    this.canvas.style.height = vh + 'px';
    this.ctx.imageSmoothingEnabled = true;
    this.bgDirty = true;
    this._forceDraw = true;
    // HUD 等 DOM 叠层的 1u = 逻辑像素，按「等比适配」的较小边算，避免竖屏时控件过大
    const u = Math.min(vw / CFG.W, vh / CFG.H);
    st.style.setProperty('--u', `${u}px`);
  }

  /* 把 1024x576 的逻辑画面贴到任意尺寸的视口上：
     cover=true  → 铺满（序幕/结局插画，边缘略裁，不留黑边）
     cover=false → 完整显示（关卡，可能上下或左右留边，留边填暗底） */
  fitTransform(cover) {
    const ctx = this.ctx, dpr = this.dpr;
    const vw = this.vw || CFG.W, vh = this.vh || CFG.H;
    const s = cover ? Math.max(vw / CFG.W, vh / CFG.H) : Math.min(vw / CFG.W, vh / CFG.H);
    const ox = (vw - CFG.W * s) / 2;
    // 铺满时贴底对齐：宁可裁掉上方的天空，也不能裁掉底部字幕带
    const oy = cover ? (vh - CFG.H * s) : (vh - CFG.H * s) / 2;
    ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * ox, dpr * oy);
    return { vw, vh, s, ox, oy };
  }

  /* 宽屏/竖屏时，主画面之外的空余不再填黑条：
     取「同一幅画的小缩略图」再放大铺满整窗（放大自带柔化，观感像背景延展）。
     drawFn 传 null 时改用当前 canvas 的上一帧（关卡画面用）。 */
  paintSideBackdrop(drawFn, fit) {
    const SW = 160, SH = 90;
    let cv = this._sideCv;
    if (!cv) cv = this._sideCv = document.createElement('canvas');
    if (cv.width !== SW || cv.height !== SH) { cv.width = SW; cv.height = SH; }
    const sx = cv.getContext('2d');
    sx.setTransform(1, 0, 0, 1, 0, 0);
    sx.clearRect(0, 0, SW, SH);
    if (drawFn) {
      // 逻辑 1024x576 → 160x90（等比 cover，贴底对齐，与主画面的贴底一致）
      const k = Math.max(SW / CFG.W, SH / CFG.H);
      sx.setTransform(k, 0, 0, k, (SW - CFG.W * k) / 2, SH - CFG.H * k);
      drawFn(sx);
    } else {
      // 关卡：只取上一帧的「主画面区域」（16:9），不要把两侧延展带再抓一次
      // 否则会自我引用，边缘永远是上一帧的边缘（第一帧是黑 → 一直是黑）
      const c2 = this.canvas;
      if (!c2 || !c2.width) return;
      const dpr = this.dpr || 1;
      const f = fit || { ox: 0, oy: 0, s: this.vw / CFG.W };
      const rx = Math.max(0, f.ox * dpr), ry = Math.max(0, f.oy * dpr);
      const rw = Math.min(c2.width - rx, CFG.W * f.s * dpr);
      const rh = Math.min(c2.height - ry, CFG.H * f.s * dpr);
      if (rw < 8 || rh < 8) return;
      try { sx.drawImage(c2, rx, ry, rw, rh, 0, 0, SW, SH); } catch (e) { return; }
    }
    const ctx = this.ctx;
    const d = this.deviceTransform();
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    const k2 = Math.max(d.vw / SW, d.vh / SH);
    ctx.drawImage(cv, (d.vw - SW * k2) / 2, (d.vh - SH * k2) / 2, SW * k2, SH * k2);
    // 只做很轻的压暗，让主舞台略突出（不再是黑幕）
    ctx.fillStyle = 'rgba(8,10,16,0.20)';
    ctx.fillRect(0, 0, d.vw, d.vh);
    ctx.restore();
  }

  /* 复位到「设备像素」坐标系（用于铺满全窗口的底色 / 淡入淡出） */
  deviceTransform() {
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    return { vw: this.vw || CFG.W, vh: this.vh || CFG.H };
  }

  /* ---------------- 存档（按关卡分开记） ---------------- */
  bestKey(id = LEVELS[this.levelIndex].id) { return `mk_best_${id}_v2`; }
  loadBest(id) {
    try { return JSON.parse(localStorage.getItem(this.bestKey(id)) || 'null'); } catch (e) { return null; }
  }
  saveBest(rec) {
    try { localStorage.setItem(this.bestKey(), JSON.stringify(rec)); } catch (e) { /* ignore */ }
    this.best = rec;
  }

  /* ---------------- 界面事件 ---------------- */
  bindUI() {
    $('btnStart').addEventListener('click', () => this.beginIntro());
    const np = $('btnNextPanel');
    if (np) np.addEventListener('click', () => this.advanceIntro());
    $('btnSkipIntro').addEventListener('click', () => (this.state === 'outro' ? this.skipOutro() : this.skipIntro()));
    this.canvas.addEventListener('pointerdown', () => {
      if (this.state === 'intro') this.advanceIntro();
    });
    $('btnResume').addEventListener('click', () => this.resume());
    $('btnRestartPause').addEventListener('click', () => this.restart());
    $('btnAgain').addEventListener('click', () => this.restart());
    $('btnNext').addEventListener('click', () => this.beginIntro(this.levelIndex + 1));
    $('btnTitle').addEventListener('click', () => this.toTitle());
    $('btnLevels').addEventListener('click', () => this.openLevels());
    $('btnLevelsBack').addEventListener('click', () => this.toTitle());
    // 选关界面的键盘快捷：1–9 直达，Esc 返回
    window.addEventListener('keydown', (e) => {
      if (this.el.screens.levels.classList.contains('hidden')) return;
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= LEVELS.length) { e.preventDefault(); this.beginIntro(n - 1); }
      else if (e.key === 'Escape' || e.key === 'Backspace') { e.preventDefault(); this.toTitle(); }
    });
    this.el.btnPause.addEventListener('click', () => {
      if (this.state === 'play') this.pause();
      else if (this.state === 'pause') this.resume();
    });
    this.el.btnMute.addEventListener('click', () => this.toggleMute());
    this.el.btnFull.addEventListener('click', () => this.toggleFullscreen());
    this.el.btnFullTitle.addEventListener('click', () => this.toggleFullscreen());
    this.el.btnPad.addEventListener('click', () => this.togglePad());
    this.el.btnLang.addEventListener('click', () => this.toggleLang());
    this.el.btnLangTitle.addEventListener('click', () => this.toggleLang());

    for (const btn of this.el.touch.querySelectorAll('button')) {
      const k = btn.dataset.k;
      const down = (e) => { e.preventDefault(); this.audio.unlock(); this.input.press(k); };
      const up = (e) => { e.preventDefault(); this.input.release(k); };
      btn.addEventListener('pointerdown', down);
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', up);
      btn.addEventListener('lostpointercapture', up);
      btn.addEventListener('contextmenu', (e) => e.preventDefault());
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.state === 'play') this.pause();
    });
  }

  showScreen(name) {
    for (const k of Object.keys(this.el.screens)) {
      this.el.screens[k].classList.toggle('hidden', k !== name);
    }
    this.el.hud.classList.toggle('hidden', name === 'title' || name === 'levels' || name === 'intro' || name === 'outro');
    const padVisible = this.padOn && (name === null || name === 'pause');
    this.el.touch.classList.toggle('hidden', !padVisible);
    this.el.introBar.classList.toggle('hidden', name !== 'intro' && name !== 'outro');
  }

  /* ---------------- 目录选关（测试用：按回目分组列出所有小关） ---------------- */
  openLevels() {
    this.audio.unlock();
    this.audio.sfx('ui');
    this.buildLevelList();
    this.state = 'title';
    this.showScreen('levels');
  }

  buildLevelList() {
    const list = this.el.levelList;
    list.innerHTML = '';
    const order = [];
    const groups = {};
    LEVELS.forEach((lv, i) => {
      const ch = lv.chapter || 'ch1';
      if (!groups[ch]) { groups[ch] = []; order.push(ch); }
      groups[ch].push(i);
    });
    for (const ch of order) {
      const head = document.createElement('div');
      head.className = 'lv-group';
      head.textContent = t('chapter.' + ch);
      list.appendChild(head);
      for (const i of groups[ch]) {
        const lv = LEVELS[i];
        const best = this.loadBest(lv.id);
        const row = document.createElement('div');
        row.className = 'lv-row';
        const no = document.createElement('span');
        no.className = 'lv-no';
        no.textContent = String(i + 1);
        const nm = document.createElement('span');
        nm.className = 'lv-name';
        nm.textContent = T(lv.name);
        const bs = document.createElement('span');
        bs.className = 'lv-best';
        bs.textContent = best ? `★ ${best.score} · ${best.rank}` : '—';
        const bIntro = document.createElement('button');
        bIntro.className = 'pill-btn';
        bIntro.textContent = t('levels.intro');
        bIntro.addEventListener('click', () => this.beginIntro(i));
        const bPlay = document.createElement('button');
        bPlay.className = 'pill-btn';
        bPlay.textContent = t('levels.play');
        bPlay.addEventListener('click', () => this.start(i));
        row.append(no, nm, bs, bIntro, bPlay);
        list.appendChild(row);
      }
    }
  }

  /* ---------------- 序幕 ---------------- */
  beginIntro(levelIdx = 0) {
    this.audio.unlock();
    this.audio.stopMusic();
    this.introMusicMode = null;
    $('btnSkipIntro').textContent = t('btn.skip');
    this.introLevel = clamp(levelIdx, 0, LEVELS.length - 1);
    this.introIdx = 0;
    this.introT = 0;
    this.fadeT = 0.5;
    this.state = 'intro';
    this.world.load(this.introLevel);
    this.showScreen('intro');
    this.syncHud(true);
    this.syncIntroMusic();
    this.startNarration();
  }

  /* 第一回第一章（混沌 → 花果山）用「混沌」配乐，之后切回主题配乐 */
  syncIntroMusic() {
    const cosmic = this.introLevel === 0 && this.introIdx < 4;
    const mode = cosmic ? 'cosmos' : 'theme';
    if (this.introMusicMode === mode) return;
    this.introMusicMode = mode;
    this.audio.startPrologueMusic(cosmic);
  }

  advanceIntro() {
    if (this.state !== 'intro') return;
    this.stopNarration();
    this.introIdx++;
    this.introT = 0;
    this.fadeT = 0.45;
    if (this.introIdx >= (INTROS[this.introLevel] || []).length) {
      this.audio.stopPrologueMusic();
      this.start(this.introLevel);
    } else {
      this.syncIntroMusic();
      this.startNarration();
    }
  }

  prevIntro() {
    if (this.state !== 'intro' || this.introIdx <= 0) return;
    this.stopNarration();
    this.introIdx--;
    this.introT = 0;
    this.fadeT = 0.3;
    this.syncIntroMusic();
    this.startNarration();
  }

  skipIntro() {
    if (this.state !== 'intro') return;
    this.stopNarration();
    stopVoices();
    this.audio.stopPrologueMusic();
    this.start(this.introLevel);
  }

  /* 旁白：播这一段的语音，播完自动翻页；放不出来就按时间翻页 */
  startNarration(kind = 's', idx = this.introIdx, lvl = this.introLevel) {
    this.stopNarration();
    const lang = getLang();
    this.introAudioDone = false;
    this.introDur = this.audio.muted ? 9 : 16;
    if (this.audio.muted) return;
    try {
      // 语音文件名改用关卡 id（稳定，不受插关/支线位置影响）：s<id>_<n>_<lang>.mp3
      const lv = LEVELS[lvl] || LEVELS[0];
      const a = new Audio(`audio/${kind}${lv.id}_${idx + 1}_${lang}.mp3`);
      a.preload = 'auto';
      this.narration = a;
      a.onended = () => {
        if (this.narration !== a) return;
        this.introAudioDone = true;
        if (this.state === 'intro') this.advanceIntro();
        else if (this.state === 'outro') this.advanceOutro();
      };
      a.onloadedmetadata = () => {
        if (a.duration && isFinite(a.duration)) this.introDur = a.duration + 1.0;
      };
      a.onerror = () => { this.introDur = 8; };
      const pr = a.play();
      if (pr && pr.catch) pr.catch(() => { this.introDur = 8; });
    } catch (e) {
      this.introDur = 8;
    }
  }

  stopNarration() {
    if (this.narration) {
      try {
        this.narration.onended = null;
        this.narration.pause();
      } catch (e) { /* ignore */ }
      this.narration = null;
    }
  }

  /* 主角 / NPC 的语音短句（带节流） */
  bark(key, chance = 1) {
    if (this.audio.muted) return;
    const now = performance.now();
    if (now - this._barkAt < 2000) return;
    if (Math.random() > chance) return;
    this._barkAt = now;
    playVoice(key, getLang(), { volume: 0.95 });
  }

  /* ---------------- 语言 ---------------- */
  toggleLang() {
    setLang(getLang() === 'zh' ? 'en' : 'zh');
    this.applyLang();
    this.audio.unlock();
    this.audio.sfx('ui');
  }

  /* 攻击键文案跟形态走：石猴/寻道者 = 出拳，拿到金箍棒之后 = 挥棒 */
  applyAttackLabels() {
    const lv = LEVELS[this.levelIndex] || LEVELS[0];
    const heroId = lv.hero && HEROES[lv.hero] ? lv.hero : null;
    const has = !!(lv.form && lv.form.staff);
    const k = heroId && heroId !== 'wukong' ? '.' + heroId : (has ? '.staff' : '.fist');
    for (const el of document.querySelectorAll('[data-i18n="ctrl.attack"]')) el.textContent = t('ctrl.attack' + k);
    for (const el of document.querySelectorAll('[data-i18n="pad.attack"]')) el.textContent = t('pad.attack' + k);
    for (const el of document.querySelectorAll('[data-i18n="tips.keyboard"]')) el.textContent = t('tips.keyboard' + k);
    // 跳跃说明也跟主角走（悟空 = 筋斗云，其他主角各有说法）
    const jk = heroId && heroId !== 'wukong' ? '.jump.' + heroId : '';
    for (const el of document.querySelectorAll('[data-i18n="ctrl.jump"]')) {
      el.textContent = heroId && heroId !== 'wukong' ? t('ctrl.jump.' + heroId) : t('ctrl.jump');
    }
    void jk;
  }

  applyLang() {
    applyDom();
    this.applyAttackLabels();
    this.el.btnLang.textContent = t('btn.lang');
    this.el.btnLang.title = t('btn.langTitle');
    this.el.btnLangTitle.textContent = t('btn.lang');
    this.el.btnMute.textContent = this.audio.muted ? t('btn.soundOff') : t('btn.soundOn');
    this.el.btnPause.textContent = this.state === 'pause' ? t('btn.resume2') : t('btn.pause');
    this.el.btnPad.textContent = t('btn.pad');
    this.updateFullBtn();
    this.refreshTitle();
    this.syncHud(true);
    if (this.state === 'win' && this.lastStats) this.buildWin();
    if (this.state === 'intro') { this.introT = 0; this.startNarration(); }
    if (this.state === 'outro') { this.outroT = 0; this.startNarration('o', this.outroIdx, this.levelIndex); }
    if (this.el.screens.levels && !this.el.screens.levels.classList.contains('hidden')) this.buildLevelList();
  }

  /* ---------------- 全屏 ---------------- */
  updateFullBtn() {
    const on = !!(document.fullscreenElement || document.webkitFullscreenElement);
    const label = on ? t('btn.fullExit') : t('btn.full');
    this.el.btnFull.textContent = label;
    this.el.btnFull.title = t('btn.fullTitle');
    this.el.btnFull.title = t('btn.fullTitle');
    if (this.el.btnFullTitle) {
      this.el.btnFullTitle.textContent = label;
      this.el.btnFullTitle.title = t('btn.fullTitle');
    }
  }

  toggleFullscreen() {
    const d = document;
    const root = d.documentElement;
    const on = !!(d.fullscreenElement || d.webkitFullscreenElement);
    try {
      if (!on) {
        const fn = root.requestFullscreen || root.webkitRequestFullscreen;
        if (fn) { const p = fn.call(root); if (p && p.catch) p.catch(() => {}); }
      } else {
        const fn = d.exitFullscreen || d.webkitExitFullscreen;
        if (fn) { const p = fn.call(d); if (p && p.catch) p.catch(() => {}); }
      }
    } catch (e) { /* ignore */ }
    setTimeout(() => { this.resize(); this.updateFullBtn(); }, 250);
    this.audio.unlock();
    this.audio.sfx('ui');
  }

  /* ---------------- 屏幕按键开关 ---------------- */
  togglePad() {
    this.padOn = !this.padOn;
    try { localStorage.setItem('mk_pad', this.padOn ? '1' : '0'); } catch (e) { /* ignore */ }
    this.el.btnPad.classList.toggle('off', !this.padOn);
    const cur = this.state === 'title' ? 'title' : this.state === 'intro' ? 'intro' : this.state === 'pause' ? 'pause' : this.state === 'win' ? 'win' : null;
    this.showScreen(cur);
    this.audio.unlock();
    this.audio.sfx('ui');
  }

  refreshTitle() {
    const b = this.best;
    if (b) {
      this.el.best.innerHTML = t('title.best', {
        score: `<b>${b.score}</b>`,
        rank: `<b>${b.rank}</b>`,
        time: this.fmtTime(b.time),
      });
    } else {
      this.el.best.textContent = t('title.noBest');
    }
  }

  /* ---------------- 状态切换 ---------------- */
  start(levelIndex = 0) {
    this.levelIndex = clamp(levelIndex, 0, LEVELS.length - 1);
    this.audio.unlock();
    this.stopNarration();
    stopVoices();
    this.audio.stopPrologueMusic();
    this.audio.startMusic((THEMES[LEVELS[this.levelIndex].theme] || {}).music || 'theme');
    this.audio.sfx('ui');
    this.world.load(this.levelIndex);
    this.best = this.loadBest();
    this.lastStats = null;
    this.acc = 0;
    this.state = 'play';
    this.applyAttackLabels();
    this.el.btnPause.textContent = t('btn.pause');
    this.showScreen(null);
    this.refreshTitle();
    this.syncHud(true);
  }

  nextLevel() {
    // 支线关卡（side: true）不占主线顺序：主线推进时自动跳过
    let n = this.levelIndex + 1;
    while (n < LEVELS.length && LEVELS[n].side) n++;
    if (n < LEVELS.length) this.start(n);
  }

  restart() {
    this.audio.sfx('ui');
    this.start(this.levelIndex);
  }

  toTitle() {
    this.audio.unlock();
    this.audio.sfx('ui');
    this.world.load(0);
    this.levelIndex = 0;
    this.best = this.loadBest();
    this.state = 'title';
    this.el.btnPause.textContent = t('btn.pause');
    this.showScreen('title');
    this.refreshTitle();
    this.syncHud(true);
  }

  pause() {
    if (this.state !== 'play') return;
    this.state = 'pause';
    this.el.btnPause.textContent = t('btn.resume2');
    this.showScreen('pause');
  }

  resume() {
    if (this.state !== 'pause') return;
    this.audio.unlock();
    this.audio.sfx('ui');
    this.state = 'play';
    this.acc = 0;
    this.el.btnPause.textContent = t('btn.pause');
    this.showScreen(null);
  }

  toggleMute() {
    this.audio.unlock();
    this.audio.setMuted(!this.audio.muted);
    setVoiceMuted(this.audio.muted);
    this.el.btnMute.textContent = this.audio.muted ? t('btn.soundOff') : t('btn.soundOn');
    if (!this.audio.muted) this.audio.sfx('ui');
  }

  /* ---------------- 通关 ---------------- */
  onLevelClear(st) {
    this.state = 'win';
    const lv = LEVELS[this.levelIndex];
    const rk = lv.rank || [6000, 4500, 3000];
    st.rank = st.score >= rk[0] ? 'S' : st.score >= rk[1] ? 'A' : st.score >= rk[2] ? 'B' : 'C';
    st.isBest = !this.best || st.score > this.best.score;
    if (st.isBest) this.saveBest({ score: st.score, time: st.time, rank: st.rank });
    this.lastStats = st;
    this.buildWin();
    this.refreshTitle();
    if ((OUTROS[this.levelIndex] || []).length) {
      this.beginOutro();
    } else {
      setTimeout(() => { if (this.state === 'win') this.showScreen('win'); }, 900);
    }
  }

  /* ---------------- 结局幕（和序幕同一套，播完自动进下一关） ---------------- */
  beginOutro() {
    this.outroIdx = 0;
    this.outroT = 0;
    this.fadeT = 0.45;
    this.state = 'outro';
    this.showScreen('outro');
    $('btnSkipIntro').textContent = t('btn.skipOutro');
    this.audio.stopMusic();
    this.audio.stopPrologueMusic();
    this.audio.startPrologueMusic(true);
    this.introMusicMode = 'cosmos';
    this.startNarration('o', 0, this.levelIndex);
  }

  advanceOutro() {
    if (this.state !== 'outro') return;
    this.stopNarration();
    this.outroIdx++;
    this.outroT = 0;
    this.fadeT = 0.45;
    const list = OUTROS[this.levelIndex] || [];
    if (this.outroIdx >= list.length) {
      this.finishOutro();
    } else {
      this.startNarration('o', this.outroIdx, this.levelIndex);
    }
  }

  finishOutro() {
    this.audio.stopPrologueMusic();
    if (this.levelIndex + 1 < LEVELS.length) {
      this.beginIntro(this.levelIndex + 1);
    } else {
      this.state = 'win';
      this.showScreen('win');
    }
  }

  skipOutro() {
    if (this.state !== 'outro') return;
    this.stopNarration();
    stopVoices();
    this.finishOutro();
  }

  /* 结局幕文字条里的结算行 / 奖励 */
  outroStats() {
    const st = this.lastStats;
    if (!st) return null;
    const lv = LEVELS[this.levelIndex];
    const w = this.world;
    const keys = lv.reward || [];
    return {
      line: t('outro.stats', {
        time: this.fmtTime(st.time),
        peach: `${w.peaches}/${w.peachesTotal}`,
        jade: `${w.jades}/${w.jadeTotal}`,
        score: st.score,
        rank: st.rank,
      }),
      reward: keys.length ? t('win.unlock', { items: keys.map((k) => t(k)).join(' + ') }) : '',
    };
  }

  buildWin() {
    const st = this.lastStats;
    if (!st) return;
    const lv = LEVELS[this.levelIndex];
    const hasNext = this.levelIndex + 1 < LEVELS.length;
    this.el.winRank.textContent = st.rank;
    this.el.winRank.dataset.rank = st.rank;
    this.el.winTitle.textContent = !hasNext && st.isBest
      ? t('win.allClear')
      : (st.isBest ? t('win.newRecord') : t('win.clear'));
    this.el.winName.textContent = T(lv.name);
    this.el.winStats.innerHTML = [
      [t('stat.time'), this.fmtTime(st.time)],
      [t('stat.peach'), `${st.peaches} / ${st.peachesTotal}`],
      [t('stat.jade'), `${st.jades} / ${st.jadesTotal}`],
      [t('stat.kills'), `${st.kills}`],
      [t('stat.deaths'), `${st.deaths}`],
      [t('stat.bonus'), `+${st.timeBonus}`],
    ].map(([k, v]) => `<div class="stat-row"><span>${k}</span><b>${v}</b></div>`).join('')
      + `<div class="stat-row total"><span>${t('stat.total')}</span><b>${st.score}</b></div>`;
    this.el.bestEnd.textContent = st.isBest
      ? t('win.best')
      : t('win.bestPrev', { score: this.best.score, rank: this.best.rank });
    this.el.btnNext.classList.toggle('hidden', !hasNext);
    // 通关奖励：下一关解锁的新本事
    if (this.el.winUnlock) {
      const keys = lv.reward || [];
      this.el.winUnlock.textContent = keys.length
        ? t('win.unlock', { items: keys.map((k) => t(k)).join(' + ') })
        : '';
      this.el.winUnlock.classList.toggle('hidden', !keys.length);
    }
  }

  /* ---------------- HUD ---------------- */
  fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  syncHud(force = false) {
    const w = this.world, p = w.player;
    const key = `${p.hp}|${w.peaches}|${w.jades}|${Math.floor(w.time)}|${w.score}|${w.jadeTotal}|${getLang()}|${this.levelIndex}`;
    if (!force && this.hudCache.key === key) return;
    this.hudCache.key = key;
    this.el.hearts.innerHTML = '♥'.repeat(Math.max(0, p.hp))
      + '<span class="off">' + '♥'.repeat(Math.max(0, p.maxHp - p.hp)) + '</span>';
    this.el.peach.textContent = `${w.peaches}/${w.peachesTotal}`;
    this.el.jade.textContent = `${w.jades}/${w.jadeTotal}`;
    this.el.time.textContent = `${t('hud.time')} ${this.fmtTime(w.time)}`;
    this.el.score.textContent = `${t('hud.score')} ${w.score}`;
    const lvNow = LEVELS[this.levelIndex];
    const hn = lvNow.hero && HEROES[lvNow.hero] ? ` · ${T(HEROES[lvNow.hero].name)}` : '';
    this.el.levelName.textContent = T(lvNow.name) + hn;
    const uw = w.theme === 'underwater';
    if (this.el.labPeach) this.el.labPeach.textContent = t(uw ? 'hud.pearl' : 'hud.peach');
    if (this.el.labJade) this.el.labJade.textContent = t(uw ? 'hud.gem' : 'hud.jade');
  }

  /* ---------------- 主循环 ---------------- */
  frame(now, fromFallback) {
    this.lastTickAt = performance.now();
    if (!fromFallback) this.usingFallback = false;
    let dt = (now - this.last) / 1000;
    this.last = now;
    if (!isFinite(dt)) dt = 0;
    dt = clamp(dt, 0, 0.1);

    if (this.input.hit('mute')) this.toggleMute();
    if (this.input.hit('full')) this.toggleFullscreen();

    if (this.state === 'title') {
      this.t += dt;
      if (this.input.hit('confirm') || this.input.hit('jump')) this.beginIntro();
    } else if (this.state === 'outro') {
      this.t += dt;
      if (this.fadeT > 0) this.fadeT = Math.max(0, this.fadeT - dt);
      this.outroT += dt;
      if (this.outroT >= this.introDur) {
        this.advanceOutro();
      } else if (this.input.hit('confirm') || this.input.hit('jump') || this.input.hit('right')) {
        this.advanceOutro();
      } else if (this.input.hit('pause') || this.input.hit('restart')) {
        this.skipOutro();
      }
    } else if (this.state === 'intro') {
      this.t += dt;
      if (this.fadeT > 0) this.fadeT = Math.max(0, this.fadeT - dt);
      // 自动播放：到时间自动翻页（有旁白时按旁白时长，旁白播完由 onended 翻页）
      this.introT += dt;
      if (this.introT >= this.introDur) {
        this.advanceIntro();
      } else if (this.input.hit('confirm') || this.input.hit('jump') || this.input.hit('attack') || this.input.hit('right')) {
        this.advanceIntro();          // 空格 / W / J / → 下一幕
      } else if (this.input.hit('left')) {
        this.prevIntro();             // ← / A 回看上一幕
      } else if (this.input.hit('pause') || this.input.hit('restart')) {
        this.skipIntro();
      }
    } else if (this.state === 'play') {
      if (this.input.hit('pause')) {
        this.pause();
      } else {
        this.acc += dt;
        let guard = 0;
        while (this.acc >= STEP && guard++ < 6) {
          this.world.update(STEP);
          this.t += STEP;
          this.acc -= STEP;
          this.stepped = true;
          if (this.state !== 'play') break;
        }
        if (this.acc > STEP * 6) this.acc = 0;
      }
    } else if (this.state === 'pause') {
      if (this.input.hit('pause')) this.resume();
      if (this.input.hit('restart')) this.restart();
    } else if (this.state === 'win') {
      this.t += dt;
      this.world.particles.update(dt);
      updateFx(this.world, dt);
      if (this.input.hit('restart')) this.restart();
      else if (this.input.hit('confirm')) {
        if (this.levelIndex + 1 < LEVELS.length) this.nextLevel();
        else this.restart();
      }
    }

    this.render();
    // 输入边沿（刚按下）只在真的被某个物理步消费过之后才清掉：
    // 固定步长 1/60 与 rAF 不总是对齐，某些帧会一个 update 都不跑，
    // 若此时清边沿，那一帧里的按键/触屏点击就被整个丢掉了（表现为「按了没跳」）。
    if (this.state !== 'play' || this.stepped) {
      this.input.endFrame();
      this.stepped = false;
    }
    requestAnimationFrame((n) => this.frame(n));
  }

  render() {
    const ctx = this.ctx, w = this.world, t = this.t;

    // 暂停时画面完全静止：不再重绘，Canvas 会保留上一帧；只有 resize 等需要时才强制画一次
    if (this.state === 'pause' && !this._forceDraw) return;

    // 序幕 / 结局幕：16:9 构图完整画（contain），两侧/上下的空余用「同一幅画的
    // 缩略模糊版」铺满整窗——不再压暗成一层黑幕，也不裁切构图
    if (this.state === 'outro' || this.state === 'intro') {
      const prog = clamp((this.state === 'outro' ? this.outroT : this.introT) / Math.max(0.1, this.introDur), 0, 1);
      const drawScene = (c) => {
        if (this.state === 'outro') {
          drawOutro(c, this.levelIndex, this.outroIdx, t, prog, this.outroStats(), { noBand: true });
        } else {
          drawPrologue(c, this.introLevel, this.introIdx, t, prog, { noBand: true });
        }
      };
      // 1) 延展带：把同一幅画缩到小画布再放大铺满（放大自带柔化），不再压暗
      this.paintSideBackdrop(drawScene);
      // 2) 主画面：完整 16:9 叠在上面
      const fit2 = this.fitTransform(false);
      drawScene(ctx);
      // 3) 主舞台与延展带之间只做很轻的柔化过渡（避免硬接缝）
      {
        const d = this.deviceTransform();
        const x0 = fit2.ox, x1 = fit2.ox + CFG.W * fit2.s;
        const y0 = fit2.oy, y1 = fit2.oy + CFG.H * fit2.s;
        const soft = 56;
        if (x0 > 1) {
          const gl = ctx.createLinearGradient(0, 0, x0, 0);
          gl.addColorStop(0, 'rgba(6,8,12,0.26)');
          gl.addColorStop(1, 'rgba(6,8,12,0)');
          ctx.fillStyle = gl; ctx.fillRect(0, 0, x0, d.vh);
          const gr = ctx.createLinearGradient(d.vw, 0, x1, 0);
          gr.addColorStop(0, 'rgba(6,8,12,0.26)');
          gr.addColorStop(1, 'rgba(6,8,12,0)');
          ctx.fillStyle = gr; ctx.fillRect(x1, 0, d.vw - x1, d.vh);
        }
        if (y0 > 1) {
          const gt = ctx.createLinearGradient(0, 0, 0, y0);
          gt.addColorStop(0, 'rgba(6,8,12,0.26)');
          gt.addColorStop(1, 'rgba(6,8,12,0)');
          ctx.fillStyle = gt; ctx.fillRect(0, 0, d.vw, y0);
          const gb2 = ctx.createLinearGradient(0, d.vh, 0, y1);
          gb2.addColorStop(0, 'rgba(6,8,12,0.26)');
          gb2.addColorStop(1, 'rgba(6,8,12,0)');
          ctx.fillStyle = gb2; ctx.fillRect(0, y1, d.vw, d.vh - y1);
        }
      }
      // 4) 字幕带 + 进度条：跟着 16:9 画面走（contain），永不裁字
      this.fitTransform(false);
      if (this.state === 'outro') drawOutroBand(ctx, this.levelIndex, this.outroIdx, prog, this.outroStats());
      else drawIntroBand(ctx, this.introLevel, this.introIdx, prog);
      // 5) 转场黑幕铺满整窗
      if (this.fadeT > 0) {
        const d = this.deviceTransform();
        ctx.fillStyle = `rgba(6,8,12,${Math.min(1, this.fadeT / 0.45)})`;
        ctx.fillRect(0, 0, d.vw, d.vh);
      }
      return;
    }

    // 关卡画面：完整显示（contain），多出来的边用「上一帧的柔化放大」铺满，不再留黑边
    const fit = this.fitTransform(false);
    if (fit.ox > 0.5 || fit.oy > 0.5) {
      this.paintSideBackdrop(null, fit);
      this.fitTransform(false);
    }

    ctx.fillStyle = '#58A9DC';
    ctx.fillRect(0, 0, CFG.W, CFG.H);

    ctx.save();
    if (w.shakeT > 0) {
      const k = w.shakeT / Math.max(0.001, w.shakePeak);
      const m = w.shakeMag * k;
      ctx.translate((Math.random() * 2 - 1) * m, (Math.random() * 2 - 1) * m);
    }
    // 背景层缓存：背景（天空渐变 / 太阳 / 云 / 远山 / 雾）单帧光栅化成本最高，
    // 但动画很慢，每 2 帧重绘一次（30fps）就够，其余帧直接贴缓存位图。
    const bgKey = `${w.theme}|${this.levelIndex}`;
    if (this.bgDirty || bgKey !== this._bgKey || (this.bgFrame++ & 3) === 0) {   // 每 4 帧重绘一次背景缓存（15fps 足够，动画很慢）
      const bc = this.bgCtx;
      bc.save();
      drawBackground(bc, t, w.cam.x, w.theme);
      bc.restore();
      this._bgKey = bgKey;
      this.bgDirty = false;
    }
    ctx.drawImage(this.bgLayer, 0, 0);
    drawDecos(ctx, w, t);
    drawTiles(ctx, w, t);
    drawEntities(ctx, w, t);
    if (w.theme === 'underwater') drawUnderwaterFx(ctx, w, t);
    w.particles.draw(ctx, w.cam.x);
    drawFx(ctx, w, t);
    drawPopups(ctx, w);
    ctx.restore();

    // 屏幕级特效闪白（吃心 / 法宝 / 存档点等大特效）
    drawScreenFlash(ctx, w);

    // 受伤红晕
    const p = w.player;
    if (p.hurtT > 0 && !p.dead) {
      ctx.save();
      ctx.globalAlpha = Math.min(0.45, p.hurtT * 1.1);
      const g = ctx.createRadialGradient(CFG.W / 2, CFG.H / 2, CFG.H * 0.34, CFG.W / 2, CFG.H / 2, CFG.H * 0.78);
      g.addColorStop(0, 'rgba(220,40,40,0)');
      g.addColorStop(1, 'rgba(220,30,30,0.9)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, CFG.W, CFG.H);
      ctx.restore();
    }

    // 倒地提示
    if (this.state === 'play' && p.dead) {
      ctx.save();
      ctx.globalAlpha = 0.92;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `800 ${getLang() === 'en' ? 26 : 30}px "PingFang SC","Microsoft YaHei",system-ui,sans-serif`;
      ctx.lineWidth = 6;
      ctx.strokeStyle = 'rgba(40,20,6,0.8)';
      ctx.strokeText(trs('fx.respawn'), CFG.W / 2, 150);
      ctx.fillStyle = '#FFF3B0';
      ctx.fillText(trs('fx.respawn'), CFG.W / 2, 150);
      ctx.restore();
    }

    this.syncHud();
    this._forceDraw = false;
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const game = new Game();
  window.__MK = game;
});
