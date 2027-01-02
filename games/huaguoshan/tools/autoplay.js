/* ============================================================
   tools/autoplay.js —— 自动试玩机器人（开发/回归测试用，不参与游戏运行）
      __test.init(levelIndex); __test.run(300);  __test.playTo(4000);
   机器人：一直向右跑、遇坑/墙/尖刺/木箱就跳（按住跳键）、
   空中下落时找落脚点微调方向、下落无落脚点时用筋斗云二段跳、
   遇妖怪/木箱就挥金箍棒、站在云台上等它到端点再跳。
   ============================================================ */
(() => {
  const T = 32;
  window.__step = (n) => { for (let i = 0; i < n; i++) __MK.frame(__MK.last + 16.6667); };

  const state = { f: 0, deaths: 0, events: [], hold: 0 };

  function frame(s) {
    const w = __MK.world, IN = __MK.input, pl = w.player;
    IN.keys.clear();
    if (__MK.state !== 'play' || pl.dead) { __step(1); s.f++; return s; }
    const feet = pl.y + pl.h, cx = pl.x + pl.w / 2;

    let crate = null;
    for (const e of w.entities) {
      if (e.kind !== 'crate' || e.dead) continue;
      const dx = e.x - (pl.x + pl.w);
      if (dx > -12 && dx < 44 && Math.abs((e.y + e.h) - feet) < 10) crate = e;
    }
    // 前方木箱：原地挥棒打碎；冷却中就先跳过去（与 v9 通过版行为一致）
    if (crate) {
      IN.keys.clear();
      if (pl.attackCd <= 0) IN.edges.add('attack');
      else if (pl.onGround) { IN.keys.add('jump'); IN.edges.add('jump'); s.hold = 14; }
      __step(1);
      s.f++;
      if (w.deaths > s.deaths) { s.events.push('死@' + s.f + ' x=' + Math.round(pl.x)); s.deaths = w.deaths; }
      return s;
    }
    const nearGap = !w.standableAtPx(pl.x + pl.w + 2, feet + 10);
    const wallAhead = w.isSolid(Math.floor((pl.x + pl.w + 6) / T), Math.floor((feet - 12) / T));
    let hazardAhead = false;
    for (let dx = 4; dx <= 60; dx += 8) {
      const tx = Math.floor((pl.x + pl.w + dx) / T);
      const c1 = w.tile(tx, Math.floor((feet - 8) / T));
      const c2 = w.tile(tx, Math.floor((feet + 8) / T));
      if (c1 === '^' || c2 === '^' || c1 === '~' || c2 === '~') hazardAhead = true;
    }
    let enemy = null, edx = 1e9;
    for (const e of w.entities) {
      if (e.dead) continue;
      if (e.kind === 'bolt') {
        // 飞来的妖术光波：进入挥棒距离就打掉（打不掉就跳过去/硬吃）
        const bdx = (e.x + e.w / 2) - cx;
        if (Math.abs(bdx) < 76 && Math.abs((e.y + e.h / 2) - (pl.y + pl.h / 2)) < 46) { enemy = e; edx = Math.abs(bdx); }
        continue;
      }
      if (e.kind !== 'walker' && e.kind !== 'flyer') continue;
      const dx = (e.x + e.w / 2) - cx, dy = (e.y + e.h / 2) - (pl.y + pl.h / 2);
      if (dx > 0 && dx < 84 && Math.abs(dy) < 36 && dx < edx) { enemy = e; edx = dx; }
    }

    /* ---- 空中：找落脚点（瓦片 + 移动云台），调水平方向 ---- */
    let steer = 1;
    if (!pl.onGround) {
      let best = null;
      const myRow = Math.floor(feet / T);
      for (let dcol = -2; dcol <= 8; dcol++) {
        const tx = Math.floor(cx / T) + dcol;
        for (let drow = 0; drow <= 7; drow++) {
          const ty = myRow + drow;
          const c = w.tile(tx, ty);
          if (c === 'G' || c === '#' || c === '=') {
            const surfY = ty * T;
            if (surfY >= feet - 6) {
              const cost = Math.hypot((tx + 0.5) * T - cx, surfY - feet)
                + (dcol < 0 ? 240 : 0) + (ty * T - feet) * 0.8;
              if (!best || cost < best.cost) best = { cost, x: (tx + 0.5) * T, y: surfY };
            }
            break;
          }
          if (c === '~') break;
        }
      }
      // 移动云台当作窄平台
      for (const m of w.movers) {
        const sx = m.x + m.w / 2;
        if (sx > cx - 60 && sx < cx + 260 && m.y >= feet - 6 && m.y - feet < 240) {
          const cost = Math.hypot(sx - cx, m.y - feet) + 30;
          if (!best || cost < best.cost) best = { cost, x: sx, y: m.y, mover: true };
        }
      }
      if (best) {
        let wide = false;
        if (!best.mover) {
          let width = 0;
          const row = Math.floor(best.y / T), col = Math.floor(best.x / T);
          for (let d = -4; d <= 4; d++) {
            const tt = w.tile(col + d, row);
            if (tt === 'G' || tt === '#' || tt === '=') width++;
          }
          wide = width >= 3;
        }
        if (wide) steer = 1;
        else {
          const dx = best.x - cx;
          steer = Math.abs(dx) < 10 ? 0 : (dx > 0 ? 1 : -1);
        }
      }
    }
    if (steer > 0) IN.keys.add('right');
    else if (steer < 0) IN.keys.add('left');

    /* ---- 跳跃 ---- */
    if (s.hold > 0) { IN.keys.add('jump'); s.hold--; }
    if (pl.onGround) {
      let doJump = false;
      if (pl.groundMover) {
        // 站在云台上：等它快停下来、且前方有落脚处再跳
        const mm = pl.groundMover;
        const atEnd = Math.abs(mm.dx) < 0.2;
        let ahead = false;
        for (let d = 16; d <= 118; d += 10) {
          if (w.standableAtPx(pl.x + pl.w + d, feet + 8)) { ahead = true; break; }
        }
        doJump = atEnd && ahead;
      } else {
        doJump = nearGap || wallAhead || hazardAhead || (enemy && edx < 30);
      }
      if (doJump) { IN.keys.add('jump'); IN.edges.add('jump'); s.hold = 14; }
    } else if (pl.vy > 80 && pl.airJumps > 0) {
      let below = false;
      for (let dcol = -1; dcol <= 3 && !below; dcol++) {
        const tx = Math.floor(cx / T) + dcol;
        for (let drow = 1; drow <= 4; drow++) {
          const c = w.tile(tx, Math.floor(feet / T) + drow);
          if (c === 'G' || c === '#' || c === '=') { below = true; break; }
          if (c === '~') break;
        }
      }
      for (const m of w.movers) {
        if (cx + 40 > m.x && cx - 20 < m.x + m.w && m.y > feet && m.y - feet < 150) below = true;
      }
      if (!below) { IN.keys.add('jump'); IN.edges.add('jump'); s.hold = 12; }
    }
    if (enemy && pl.attackCd <= 0 && !pl.groundMover) IN.edges.add('attack');

    __step(1);
    s.f++;
    if (w.deaths > s.deaths) { s.events.push('死@' + s.f + ' x=' + Math.round(pl.x)); s.deaths = w.deaths; }
    return s;
  }

  window.__test = {
    init(levelIndex = 0) {
      __MK.render = () => {};
      __MK.start(levelIndex);
      __step(5);
      Object.assign(state, { f: 0, deaths: 0, events: [], hold: 0 });
      __MK.input.keys.clear();
      return this.snapshot();
    },
    run(n, quiet) {
      const target = state.f + n;
      while (state.f < target && __MK.state === 'play') frame(state);
      return quiet ? null : this.snapshot();
    },
    playTo(maxFrames) {
      const target = state.f + maxFrames;
      while (state.f < target && __MK.state === 'play') frame(state);
      return this.snapshot();
    },
    snapshot() {
      const w = __MK.world, p = w.player;
      return {
        lvl: w.levelIndex, f: state.f, state: __MK.state, x: Math.round(p.x), y: Math.round(p.y),
        onGround: p.onGround, hp: p.hp, deaths: w.deaths, kills: w.kills,
        peaches: w.peaches, peachesTotal: w.peachesTotal, jades: w.jades, jadesTotal: w.jadeTotal,
        score: w.score, time: +w.time.toFixed(1), events: state.events.slice(),
      };
    },
  };
  return 'autoplay ready';
})();
