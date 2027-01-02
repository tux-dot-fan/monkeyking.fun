// ============================================================
//  world.js —— 关卡世界：瓦片网格、碰撞、实体管理、相机、计分
// ============================================================
import { CFG } from './config.js';
import { LEVELS } from './levels/index.js';
import { t } from './i18n.js';
import { clamp, lerp, rand, aabb, Particles } from './engine.js';
import * as E from './entities.js';
import { ensureFx, clearFx, updateFx, drawFx, drawScreenFlash, fxPickPeach, fxPickJade, fxPickHeart, fxPickRelic, fxKill, fxRing, fxStar, fxFlash, fxPillar, screenFlash } from './fx.js';

const T = CFG.TILE;
export const SOLID = new Set(['G', '#']);

export class World {
  constructor(game) {
    this.game = game;
    this.particles = new Particles();
    this.popups = [];
    ensureFx(this);
    this.load(0);
  }

  // 载入第 idx 关（关卡数据来自 levels.js）
  load(idx) {
    const i = Math.max(0, Math.min(LEVELS.length - 1, idx));
    this.levelIndex = i;
    this.level = LEVELS[i];
    this.form = this.level.form || { armor: true, staff: true, cloud: true };
    this.theme = this.level.theme || 'mountain';
    this.w = this.level.width;
    this.h = this.level.height;
    this.pxW = this.w * T;
    this.pxH = this.h * T;
    this.reset();
  }

  /* ---------------- 初始化 / 重置 ---------------- */
  reset() {
    this.grid = this.level.tiles.map((r) => r.split(''));
    this.entities = [];
    this.movers = [];
    this.particles.clear();
    this.popups.length = 0;
    clearFx(this);

    this.time = 0;
    this.score = 0;
    this.peaches = 0;
    this.jades = 0;
    this.deaths = 0;
    this.kills = 0;
    this.peachesTotal = 0;
    this.finished = false;
    this.cleared = false;
    this.relicT = 0;

    this.shakeT = 0;
    this.shakePeak = 0.2;
    this.shakeMag = 0;
    this.hintT = 0;
    this.cam = { x: 0 };

    let spawn = null;
    this.jadeTotal = 0;
    for (const def of this.level.entities) {
      if (def.type === 'player') { spawn = def; continue; }
      if (def.type === 'peach' || def.type === 'crate') this.peachesTotal++;
      if (def.type === 'jade') this.jadeTotal++;
      const ent = this.spawn(def);
      if (!ent) continue;
      if (ent.kind === 'mover') this.movers.push(ent);
      else this.entities.push(ent);
    }
    this.player = new E.Player(this, spawn.x, spawn.y);
    this.checkpoint = { x: this.player.x, y: this.player.y };
    this.cam.x = clamp(this.player.x - CFG.W * 0.42, 0, this.pxW - CFG.W);
  }

  spawn(def) {
    switch (def.type) {
      case 'walker': return new E.Walker(this, def.x, def.y, def);
      case 'flyer': return new E.Flyer(this, def.x, def.y);
      case 'peach': return new E.Pickup(this, def.x, def.y, 'peach');
      case 'jade': return new E.Pickup(this, def.x, def.y, 'jade');
      case 'heart': return new E.Pickup(this, def.x, def.y, 'heart');
      case 'crate': return new E.Crate(this, def.x, def.y);
      case 'checkpoint': return new E.Checkpoint(this, def.x, def.y);
      case 'goal': return new E.Goal(this, def.x, def.y);
      case 'sign': return new E.Sign(this, def.x, def.y, def.text);
      case 'npc': return new E.Npc(this, def.x, def.y, def.variant, def.lines, def.voice);
      case 'tree': case 'bamboo': case 'rock': return new E.Deco(this, def.x, def.y, def.type);
      case 'mover': return new E.Mover(this, def);
      default: return null;
    }
  }

  /* ---------------- 瓦片访问 ---------------- */
  tile(tx, ty) {
    if (tx < 0 || tx >= this.w) return '#';
    if (ty < 0 || ty >= this.h) return ' ';
    return this.grid[ty][tx];
  }

  isSolid(tx, ty) { return SOLID.has(this.tile(tx, ty)); }

  // 像素坐标处能否站立（瓦片实体 / 单向平台 / 移动平台 / 木箱）
  standableAtPx(x, y) {
    const tx = Math.floor(x / T), ty = Math.floor(y / T);
    if (SOLID.has(this.tile(tx, ty)) || this.tile(tx, ty) === '=') return true;
    for (const m of this.movers) {
      if (x > m.x && x < m.x + m.w && y > m.y - 4 && y < m.y + 14) return true;
    }
    for (const e of this.entities) {
      if (e.kind === 'crate' && !e.dead && x > e.x && x < e.x + e.w && y > e.y - 4 && y < e.y + e.h) return true;
    }
    return false;
  }

  // 身体区域内的危险瓦片（尖刺只判下半截，跳过去不会莫名其妙受伤）
  hazardIn(b) {
    const x0 = Math.floor((b.x + 4) / T), x1 = Math.floor((b.x + b.w - 4) / T);
    const y0 = Math.floor((b.y + 4) / T), y1 = Math.floor((b.y + b.h - 1) / T);
    for (let ty = y0; ty <= y1; ty++) {
      for (let tx = x0; tx <= x1; tx++) {
        const c = this.tile(tx, ty);
        if (c === '~') {
          if (this.player && this.player.hero && this.player.hero.waterSafe) continue;   // 沙僧/小白龙：水行不淹
          return 'water';
        }
        if (c === '^' && b.y + b.h > ty * T + 12) return 'spike';
      }
    }
    return null;
  }

  /* ---------------- 物理 ---------------- */
  moveX(b, dx) {
    b.hitWall = 0;
    if (dx === 0) return;
    b.x += dx;
    const y0 = Math.floor(b.y / T), y1 = Math.floor((b.y + b.h - 0.01) / T);
    if (dx > 0) {
      const tx = Math.floor((b.x + b.w - 0.01) / T);
      for (let ty = y0; ty <= y1; ty++) {
        if (this.isSolid(tx, ty)) { b.x = tx * T - b.w - 0.01; b.vx = 0; b.hitWall = 1; break; }
      }
    } else {
      const tx = Math.floor(b.x / T);
      for (let ty = y0; ty <= y1; ty++) {
        if (this.isSolid(tx, ty)) { b.x = (tx + 1) * T + 0.01; b.vx = 0; b.hitWall = -1; break; }
      }
    }
    // 木箱（实心障碍物）
    for (const e of this.entities) {
      if (e.kind !== 'crate' || e.dead) continue;
      if (b.y + b.h <= e.y + 2 || b.y >= e.y + e.h - 2) continue;
      if (dx > 0 && b.x + b.w > e.x && b.x < e.x) {
        b.x = e.x - b.w - 0.01;
        b.vx = 0;
        b.hitWall = 1;
      } else if (dx < 0 && b.x < e.x + e.w && b.x + b.w > e.x + e.w) {
        b.x = e.x + e.w + 0.01;
        b.vx = 0;
        b.hitWall = -1;
      }
    }
    if (b.x < 0) { b.x = 0; b.vx = 0; b.hitWall = -1; }
    if (b.x + b.w > this.pxW) { b.x = this.pxW - b.w; b.vx = 0; b.hitWall = 1; }
  }

  moveY(b, dy) {
    const prevBottom = b.y + b.h;
    b.onGround = false;
    b.groundMover = null;
    b.y += dy;
    const x0 = Math.floor(b.x / T), x1 = Math.floor((b.x + b.w - 0.01) / T);

    if (dy >= 0) {
      const ty = Math.floor((b.y + b.h - 0.01) / T);
      for (let tx = x0; tx <= x1; tx++) {
        const c = this.tile(tx, ty);
        if (this.isSolid(tx, ty) || (c === '=' && prevBottom <= ty * T + 3)) {
          b.y = ty * T - b.h - 0.01;
          b.vy = 0;
          b.onGround = true;
          break;
        }
      }
      if (!b.onGround) {
        // 木箱顶面
        for (const e of this.entities) {
          if (e.kind !== 'crate' || e.dead) continue;
          if (b.x + b.w > e.x + 1 && b.x < e.x + e.w - 1 && prevBottom <= e.y + 3 && b.y + b.h >= e.y) {
            b.y = e.y - b.h - 0.01;
            b.vy = 0;
            b.onGround = true;
            break;
          }
        }
      }
      if (!b.onGround) {
        for (const m of this.movers) {
          if (b.x + b.w > m.x + 1 && b.x < m.x + m.w - 1 &&
              prevBottom <= m.y + 4 && b.y + b.h >= m.y) {
            b.y = m.y - b.h - 0.01;
            b.vy = 0;
            b.onGround = true;
            b.groundMover = m;
            break;
          }
        }
      }
    } else {
      const ty = Math.floor(b.y / T);
      for (let tx = x0; tx <= x1; tx++) {
        if (this.isSolid(tx, ty)) { b.y = (ty + 1) * T + 0.01; b.vy = 0; break; }
      }
      // 木箱底面
      for (const e of this.entities) {
        if (e.kind !== 'crate' || e.dead) continue;
        if (b.x + b.w > e.x + 1 && b.x < e.x + e.w - 1 && b.y < e.y + e.h && b.y + b.h > e.y + e.h) {
          b.y = e.y + e.h + 0.01;
          b.vy = 0;
          break;
        }
      }
    }
  }

  /* ---------------- 事件 / 反馈 ---------------- */
  shake(t = 0.2, mag = 7) {
    this.shakeT = Math.max(this.shakeT, t);
    this.shakePeak = Math.max(this.shakeT, 0.001);
    this.shakeMag = Math.max(this.shakeMag, mag);
  }

  popup(x, y, text, color = '#FFF3B0') {
    this.popups.push({ x, y, text, color, t: 0, life: 0.9 });
    if (this.popups.length > 24) this.popups.shift();
  }

  /* ---------------- 收集 / 得分 ---------------- */
  collect(e) {
    const p = this.player;
    const cx = e.x + e.w / 2, cy = e.y + e.h / 2;
    if (e.kind === 'peach') {
      this.peaches++;
      const glutton = p.hero && p.hero.perk === 'glutton';     // 八戒：贪吃，双倍分 + 回血
      const gain = CFG.SCORE.peach * (glutton ? 2 : 1);
      this.score += gain;
      this.game.audio.sfx('peach');
      this.popup(cx, e.y - (glutton ? 10 : 0), `+${gain}`, '#FFD1DC');
      if (glutton && p.hp < p.maxHp) {
        p.hp++;
        this.popup(cx, e.y - 26, '+1 ♥', '#FFE066');
      }
      this.particles.burst(cx, cy, 10, {
        color: ['#FFB3C1', '#FF6B81', '#FFE3E8'], spMax: 130, life: 0.45, gravity: 320, size: 4,
      });
      fxPickPeach(this, cx, cy);
    } else if (e.kind === 'jade') {
      this.jades++;
      this.score += CFG.SCORE.jade;
      this.game.audio.sfx('jade');
      this.popup(cx, e.y, `+${CFG.SCORE.jade}`, '#B2F7EF');
      this.particles.burst(cx, cy, 16, {
        color: ['#7BF1E2', '#E0FFFB', '#38C7D6'], spMax: 190, life: 0.6, gravity: 140, size: 4,
      });
      this.shake(0.12, 4);
      fxPickJade(this, cx, cy);
    } else if (e.kind === 'heart') {
      p.hp = Math.min(p.maxHp, p.hp + 1);
      this.score += CFG.SCORE.heart;
      this.game.audio.sfx('heart');
      this.popup(cx, e.y - 8, t('fx.life'), '#FFD166');
      fxPickHeart(this, cx, cy);
    }
  }

  onEnemyKilled(e, how) {
    this.kills++;
    this.score += CFG.SCORE.enemy;
    this.popup(e.x + e.w / 2, e.y - 6, `+${CFG.SCORE.enemy}`, '#FFF3B0');
    this.particles.burst(e.x + e.w / 2, e.y + e.h / 2, 14, {
      color: ['#C8F08F', '#7FD858', '#FFFFFF'], spMax: 200, life: 0.5, gravity: 520, size: 5,
    });
    this.shake(0.16, 6);
    this.game.audio.sfx(how === 'stomp' ? 'stomp' : 'hit');
    fxKill(this, e.x + e.w / 2, e.y + e.h / 2, how === 'stomp' ? '#FFF3B0' : ((this.player.P && this.player.P.ATTACK_FX) || '#FFF3B0'));
  }

  crateBreak(e) {
    this.peaches++;
    this.score += CFG.SCORE.peach;
    this.peachesTotal; // crate 已计入 total
    this.game.audio.sfx('crate');
    this.popup(e.x + e.w / 2, e.y, `+${CFG.SCORE.peach}`, '#FFD1DC');
    this.particles.burst(e.x + e.w / 2, e.y + e.h / 2, 12, {
      color: ['#C68B4E', '#E3B273', '#8F5E2E', '#FF9AA2'],
      spMax: 220, life: 0.55, shape: 'rect', size: 6, gravity: 700,
    });
    this.shake(0.12, 5);
    fxRing(this, e.x + e.w / 2, e.y + e.h / 2, { color: '#FFD9A0', r0: 4, r1: 52, life: 0.3, width: 3.4 });
    fxStar(this, e.x + e.w / 2, e.y + e.h / 2, { color: '#FFE3C0', n: 8, speed: 170, size: 3.6, gravity: 500, life: 0.45 });
  }

  setCheckpoint(e) {
    if (e.active) return;
    e.active = true;
    this.checkpoint = { x: e.x - 2, y: (e.ty + 1) * T - this.player.h - 1 };
    this.game.audio.sfx('checkpoint');
    this.popup(e.x + 16, e.y - 10, t('fx.checkpoint'), '#BFE9FF');
    this.particles.burst(e.x + 16, e.y + 8, 14, {
      color: ['#FFE066', '#FFF7CC', '#FFB703'], spMax: 150, life: 0.7, gravity: -40, size: 4,
    });
    fxRing(this, e.x + 16, e.y + 8, { color: '#BFE9FF', r0: 6, r1: 90, life: 0.5, width: 4.5 });
    fxPillar(this, e.x + 16, e.y + 12, { color: '#CFEFFF', width: 26, height: 200, life: 0.6 });
    screenFlash(this, '#CFEFFF', 0.16, 0.2);
  }

  /* ---------------- 受伤 / 倒地 / 重生 ---------------- */
  damagePlayer(n, srcX, kind) {
    const p = this.player;
    if (!p || p.dead || p.hp <= 0) return;
    if (kind === 'enemy' && p.invuln > 0) return;

    p.hurtT = 0.45;
    this.shake(0.24, 9);

    if (kind === 'enemy') {
      // 被妖怪碰到：掉一颗心 + 击退，不会立刻倒地
      p.hp -= n;
      p.invuln = CFG.PLAYER.INVULN;
      p.vx = (p.x + p.w / 2 < srcX ? -1 : 1) * 220;
      p.vy = -240;
      p.onGround = false;
      p.jumping = false;
      this.particles.burst(p.x + p.w / 2, p.y + p.h / 2, 8, {
        color: ['#FF7B7B', '#FFD1D1'], spMax: 160, life: 0.4, size: 4,
      });
      if (p.hp > 0) this.game.audio.sfx('hurt');
      if (p.hp <= 0) {
        this.deaths++;
        this.startDeath(kind);
      }
    } else {
      // 尖刺 / 水 / 掉出关卡：直接倒地，从最近的存档点满血重来
      p.hp = 0;
      this.deaths++;
      this.startDeath(kind);
    }
  }

  startDeath(kind) {
    const p = this.player;
    if (p.dead) return;
    p.dead = true;
    p.deadT = kind === 'enemy' ? 0.9 : 0.75;
    p.deathKind = kind;
    if (kind === 'water' || kind === 'fall') this.game.audio.sfx('splash');
    else if (kind === 'spike') this.game.audio.sfx('hit');
    else this.game.audio.sfx('die');
    if (kind === 'water') {
      const y = (17) * T;
      this.particles.burst(p.x + p.w / 2, CFG.H - 40, 18, {
        color: ['#8FD8F5', '#E6F7FF', '#4FA8D8'], spMax: 240, life: 0.8, gravity: 900, size: 5,
      });
    } else {
      this.particles.burst(p.x + p.w / 2, p.y + p.h / 2, 18, {
        color: ['#FFD166', '#FF8F6B', '#FFF3B0'], spMax: 200, life: 0.7, gravity: 300, size: 5,
      });
    }
    this.shake(0.35, 12);
  }

  respawn() {
    const p = this.player;
    p.dead = false;
    p.x = this.checkpoint.x;
    p.y = this.checkpoint.y;
    p.vx = 0;
    p.vy = 0;
    p.onGround = false;
    p.groundMover = null;
    p.hp = p.maxHp;
    p.invuln = 1.2;
    p.facing = 1;
    p.attackT = 0;
    p.attackCd = 0;
    p.airJumps = p.canCloud ? CFG.PLAYER.AIR_JUMPS : 0;
    p.sx = 1; p.sy = 1;
    this.cam.x = clamp(p.x - CFG.W * 0.42, 0, this.pxW - CFG.W);
    this.particles.burst(p.x + p.w / 2, p.y + p.h / 2, 14, {
      color: ['#FFF3B0', '#FFFFFF', '#BDE8FF'], spMax: 170, life: 0.6, gravity: -60, size: 4,
    });
  }

  /* ---------------- 通关 ---------------- */
  finish() {
    if (this.finished) return;
    this.finished = true;
    this.cleared = true;
    this.relicT = 0;
    // 通关大特效（震撼级）：多重冲击环 + 光柱 + 屏幕闪白 + 强震
    fxPickRelic(this, this.player.x + this.player.w / 2, this.player.y + this.player.h / 2, '#FFE066');
    const S = CFG.SCORE;
    const timeBonus = Math.max(0, Math.round((S.timeBase - this.time) * S.timeBonus));
    const noDeath = this.deaths === 0 ? S.noDeathBonus : 0;
    this.score += timeBonus + noDeath;
    this.game.audio.sfx('win');
    const cx = this.player.x + this.player.w / 2;
    const cy = this.player.y + this.player.h / 2;
    for (let i = 0; i < 4; i++) {
      this.particles.burst(cx + rand(-40, 40), cy + rand(-30, 20), 16, {
        color: ['#FFD166', '#FF8F6B', '#8FD8F5', '#C8F08F', '#FFFFFF'],
        spMax: 300, life: 1.1, gravity: 380, size: 6,
      });
    }
    this.game.onLevelClear({
      time: this.time,
      peaches: this.peaches,
      peachesTotal: this.peachesTotal,
      jades: this.jades,
      jadesTotal: this.jadeTotal,
      kills: this.kills,
      deaths: this.deaths,
      timeBonus,
      noDeath,
      score: this.score,
    });
  }

  /* ---------------- 主更新 ---------------- */
  update(dt) {
    this.time += dt;
    if (this.cleared && this.relicT < 3) this.relicT += dt;

    // 1. 移动平台先动
    for (const m of this.movers) m.update(dt);

    // 2. 玩家
    const p = this.player;
    if (p.dead) {
      p.deadT -= dt;
      if (p.deadT <= 0) this.respawn();
    } else {
      p.update(dt, this.game.input, this);
    }

    // 3. 其它实体
    for (let i = this.entities.length - 1; i >= 0; i--) {
      const e = this.entities[i];
      if (e.dead) {
        if (e.deathT !== undefined) {
          e.deathT -= dt;
          if (e.deathT > 0) continue;
        }
        this.entities.splice(i, 1);
        continue;
      }
      e.update(dt, this);
    }

    // 4. 粒子 / 飘字
    this.particles.update(dt);
    for (let i = this.popups.length - 1; i >= 0; i--) {
      const f = this.popups[i];
      f.t += dt;
      f.y -= 34 * dt;
      if (f.t >= f.life) this.popups.splice(i, 1);
    }

    // 5. 相机
    const look = clamp(p.vx * 0.32, -80, 80);
    const target = clamp(p.x + p.w / 2 - CFG.W * 0.42 + look, 0, this.pxW - CFG.W);
    this.cam.x = lerp(this.cam.x, target, 1 - Math.exp(-6 * dt));

    // 6. 震屏
    if (this.shakeT > 0) {
      this.shakeT -= dt;
      if (this.shakeT <= 0) { this.shakeT = 0; this.shakeMag = 0; }
    }
  }
}
