// ============================================================
//  entities.js —— 美猴王 / 妖怪 / 仙桃灵石 / 存档点 / 水帘洞 / 移动平台
// ============================================================
import { CFG } from './config.js';
import { clamp, approach, rand, aabb, hash, lerp } from './engine.js';
import { getHero, heroParams } from './heroes.js';
import { fxRing, fxStar, fxCloudJump, fxComboHit, fxSlash, fxWave } from './fx.js';

const T = CFG.TILE;

/* ============================================================
   美猴王（玩家）
   ============================================================ */
export class Player {
  constructor(world, tx, ty) {
    // 本关主角：level.hero 未写则默认孙悟空
    const heroId = (world.level && world.level.hero) || 'wukong';
    const fmIn = world.form || { armor: true, staff: true, cloud: true };
    this.hero = getHero(heroId);
    this.P = heroParams(this.hero, fmIn);
    const P = this.P;
    this.kind = 'player';
    this.w = P.W;
    this.h = P.H;
    this.x = (tx + 0.5) * T - this.w / 2;
    this.y = (ty + 1) * T - this.h - 1;
    this.vx = 0;
    this.vy = 0;
    this.facing = 1;
    this.onGround = false;
    this.groundMover = null;
    this.coyote = 0;
    this.buffer = 0;
    const fm = fmIn;
    this.form = fm;
    // 悟空：石猴形态（无披挂 → 空手）；其他主角始终有兵器
    this.hasStaff = this.hero.id === 'wukong' ? fm.staff !== false : true;
    this.canCloud = P.AIR_JUMPS > 0;
    this.airKind = P.AIR_KIND;
    this.attackDur = this.hero.id === 'wukong' && !this.hasStaff ? P.PUNCH_TIME : P.ATTACK_TIME;
    this.airJumps = this.canCloud ? P.AIR_JUMPS : 0;
    this.jumping = false;
    this.jumpCut = false;
    this.jumpT = 0;
    this.hp = this.hero.hp;
    this.maxHp = this.hero.hp;
    this.invuln = 0;
    this.hurtT = 0;
    this.dead = false;
    this.deadT = 0;
    this.deathKind = '';
    this.attackT = 0;
    this.attackCd = 0;
    this.attackHit = new Set();
    this.animT = 0;
    this.runPhase = 0;
    this.sx = 1;
    this.sy = 1;
    this.blinkT = rand(1.2, 3.5);
    this.blink = 0;
    this.dustT = 0;
    this.cloudT = 0;
    this.flipT = 0;       // 筋斗云前空翻计时
    this.ghostT = 0;      // 残影节流
    this.ghosts = [];     // 残影快照
    this.hitFlash = 0;    // 命中闪光
    this.combo = 0;       // 连击数（连续命中累加）
    this.comboT = 0;      // 连击计时
    this.trail = [];      // 棍芒拖尾（棍尖世界坐标轨迹，寿命 0.26s）
    this.burstT = 0;      // 筋斗云起跳冲击环
  }

  attackBox() {
    const P = this.P;
    if (!this.hasStaff) {
      // 石猴形态：空手出拳，范围短
      return {
        x: this.facing > 0 ? this.x + this.w - 4 : this.x - 36,
        y: this.y + this.h / 2 - 14,
        w: 40,
        h: 28,
      };
    }
    return {
      x: this.facing > 0 ? this.x + this.w - 6 : this.x - P.ATTACK_REACH + 6,
      y: this.y + this.h / 2 - P.ATTACK_H / 2,
      w: P.ATTACK_REACH,
      h: P.ATTACK_H,
    };
  }

  update(dt, input, w) {
    const P = this.P;
    const a = w.game.audio;
    this.animT += dt;

    if (this.invuln > 0) this.invuln -= dt;
    if (this.hurtT > 0) this.hurtT -= dt;
    if (this.attackCd > 0) this.attackCd -= dt;
    if (this.attackT > 0) this.attackT -= dt;
    if (this.cloudT > 0) this.cloudT -= dt;
    if (this.flipT > 0) this.flipT = Math.max(0, this.flipT - dt);
    if (this.hitFlash > 0) this.hitFlash = Math.max(0, this.hitFlash - dt);
    if (this.comboT > 0) { this.comboT -= dt; if (this.comboT <= 0) this.combo = 0; }
    if (this.burstT > 0) this.burstT = Math.max(0, this.burstT - dt);
    for (let i = this.ghosts.length - 1; i >= 0; i--) {
      this.ghosts[i].age += dt;
      if (this.ghosts[i].age > 0.3) this.ghosts.splice(i, 1);
    }
    this.blinkT -= dt;
    if (this.blinkT <= 0) { this.blink = 0.12; this.blinkT = rand(1.8, 4.5); }
    if (this.blink > 0) this.blink -= dt;

    // 站在移动平台上：被平台带着走
    if (this.ghostT !== 0 && !this.hasStaff && this.attackT <= 0) this.ghostT = 0;
    if (this.groundMover) {
      this.x += this.groundMover.dx;
      this.y += this.groundMover.dy;
    }

    /* ---- 棍芒拖尾：跟美术的挥棒角度模型一致，记录棍尖世界轨迹 ---- */
    {
      const feet = this.y + this.h;
      const cx = this.x + this.w / 2;
      const atkP = this.attackT > 0 ? 1 - this.attackT / this.attackDur : -1;
      const swinging = atkP >= 0.18;
      if (swinging || this.flipT > 0) {
        const back = -2.15;
        const endAng = this.onGround ? 0.95 : back + Math.PI * 2;
        const sw = clamp((atkP - 0.18) / 0.44, 0, 1);
        const ang = atkP < 0.18 ? -0.78 : lerp(back, endAng, sw * (2 - sw));
        const R = 33;
        let tx = cx + this.facing * Math.cos(ang) * R;
        let ty = (feet - 19) + Math.sin(ang) * R;
        if (this.flipT > 0) {
          const a = (1 - this.flipT / 0.44) * Math.PI * 2;
          const dx = tx - cx, dy = ty - (feet - 17);
          tx = cx + dx * Math.cos(a) - dy * Math.sin(a);
          ty = (feet - 17) + dx * Math.sin(a) + dy * Math.cos(a);
        }
        // 每帧在「上一帧角度 → 本帧角度」之间插值补点，挥扫弧线才连贯（不然只剩稀疏几点）
        const prevA = this._trailAng;
        const steps = (swinging && prevA != null && Math.abs(ang - prevA) > 0.06) ? 4 : 1;
        const a0 = (swinging && prevA != null) ? prevA : ang;
        for (let k = 1; k <= steps; k++) {
          const aa = a0 + (ang - a0) * (k / steps);
          let px2 = cx + this.facing * Math.cos(aa) * R;
          let py2 = (feet - 19) + Math.sin(aa) * R;
          if (this.flipT > 0) {
            const fa = (1 - this.flipT / 0.44) * Math.PI * 2;
            const dx2 = px2 - cx, dy2 = py2 - (feet - 17);
            px2 = cx + dx2 * Math.cos(fa) - dy2 * Math.sin(fa);
            py2 = (feet - 17) + dx2 * Math.sin(fa) + dy2 * Math.cos(fa);
          }
          const last = this.trail[this.trail.length - 1];
          if (!last || Math.hypot(last.x - px2, last.y - py2) > 2.5) {
            this.trail.push({ x: px2, y: py2, age: 0, hot: swinging ? 1 : 0.55 });
            if (this.trail.length > 26) this.trail.shift();
          }
        }
        this._trailAng = swinging ? ang : null;
      }
      if (!swinging) this._trailAng = null;
      for (let i = this.trail.length - 1; i >= 0; i--) {
        this.trail[i].age += dt;
        if (this.trail[i].age > 0.32) this.trail.splice(i, 1);
      }
    }

    /* ---- 残影：翻滚 / 挥棒时留下 ---- */
    if (this.flipT > 0 || this.attackT > 0) {
      this.ghostT -= dt;
      if (this.ghostT <= 0) {
        this.ghostT = 0.07;
        const fp = this.flipT > 0 ? 1 - this.flipT / 0.44 : 0;
        const ap = this.attackT > 0 && this.hasStaff ? 1 - this.attackT / this.attackDur : -1;
        this.ghosts.push({
          x: this.x, y: this.y, facing: this.facing, flip: fp,
          attack: ap >= 0, ang: ap >= 0 ? lerp(-1.55, 0.36, ap) : 0, age: 0,
        });
        if (this.ghosts.length > 5) this.ghosts.shift();
      }
    } else {
      this.ghostT = 0;
    }

    /* ---- 水平移动 ---- */
    const dir = input.moveX();
    const accel = this.onGround ? P.ACCEL : P.AIR_ACCEL;
    const fric = this.onGround ? P.FRICTION : P.AIR_FRICTION;
    if (dir !== 0) {
      this.vx = approach(this.vx, dir * P.SPEED, accel * dt);
      this.facing = dir;
    } else {
      this.vx = approach(this.vx, 0, fric * dt);
    }

    /* ---- 跳跃（土狼时间 + 缓冲 + 筋斗云二段跳） ---- */
    if (input.hit('jump')) this.buffer = P.BUFFER;
    if (this.buffer > 0) this.buffer -= dt;
    if (this.onGround) {
      this.coyote = P.COYOTE;
      this.airJumps = this.canCloud ? P.AIR_JUMPS : 0;
    } else if (this.coyote > 0) {
      this.coyote -= dt;
    }

    if (this.jumping) this.jumpT += dt; else this.jumpT = 0;

    if (this.buffer > 0) {
      if (this.coyote > 0) {
        this.vy = P.JUMP_V;
        this.coyote = 0;
        this.buffer = 0;
        this.jumping = true;
        this.jumpT = 0;
        this.jumpCut = false;
        this.onGround = false;
        this.sx = 0.82;
        this.sy = 1.22;
        a.sfx('jump');
        w.particles.burst(this.x + this.w / 2, this.y + this.h, 5, {
          color: ['#EFE0CB', '#F7EFE2'], spMax: 90, life: 0.34, size: 4,
          angle: -Math.PI / 2, spread: 1.3, gravity: 260,
        });
      } else if (this.canCloud && this.airJumps > 0) {
        this.airJumps--;
        this.vy = P.AIR_JUMP_V;
        this.buffer = 0;
        this.jumping = true;
        this.jumpT = 0;
        this.jumpCut = false;
        this.sx = 0.84;
        this.sy = 1.2;
        this.burstT = 0.3;
        this.ghostT = 0;
        fxCloudJump(w, this.x + this.w / 2, this.y + this.h - 4, this.airKind);
        if (this.airKind === 'cloud') {
          this.cloudT = 0.46;
          this.flipT = 0.44;
          if (w.game.bark) w.game.bark(this.hero.id === 'wukong' ? 'hero_cloud' : ('hk_' + this.hero.id + '_cloud'), 0.9);
          w.particles.burst(this.x + this.w / 2, this.y + this.h - 2, 11, {
            color: ['#FFFFFF', '#E8F6FF', '#CFE9F7'], spMax: 130, life: 0.5, size: 6, gravity: 40,
          });
        } else if (this.airKind === 'kasaya') {      // 唐僧：袈裟一飘（金屑）
          w.particles.burst(this.x + this.w / 2, this.y + this.h - 2, 12, {
            color: ['#FFF3C0', '#FFE066', '#F2CE6E'], spMax: 120, life: 0.5, size: 5, gravity: 70,
          });
        } else if (this.airKind === 'water') {       // 沙僧：水花
          w.particles.burst(this.x + this.w / 2, this.y + this.h - 2, 12, {
            color: ['#9BE7FF', '#D8F6FF', '#6AC8E8'], spMax: 140, life: 0.5, size: 5, gravity: 220,
          });
        } else if (this.airKind === 'dragon') {      // 白龙马：龙息云气
          w.particles.burst(this.x + this.w / 2, this.y + this.h - 2, 13, {
            color: ['#FFFFFF', '#CFE9FF', '#9CC8F0'], spMax: 150, life: 0.55, size: 6, gravity: 30,
          });
        }
        a.sfx('djump');
      }
    }

    // 松手截断跳跃高度（起跳后 0.07s 内不截断：触屏快速一点时 press/release 会落进同一帧，
    // 否则 vy 立刻被削成 JUMP_CUT，看起来就像「按了只蹦一下」）
    if (this.jumping && this.vy < 0 && !input.down('jump') && !this.jumpCut && this.jumpT > 0.09) {
      if (this.vy < P.JUMP_V * P.JUMP_CUT) this.vy = P.JUMP_V * P.JUMP_CUT;
      this.jumpCut = true;
    }
    if (this.vy >= 0) this.jumping = false;

    this.vy = Math.min(this.vy + CFG.GRAVITY * dt, CFG.MAX_FALL);

    /* ---- 物理推进 ---- */
    const wasGround = this.onGround;
    const prevVy = this.vy;
    w.moveX(this, this.vx * dt);
    w.moveY(this, this.vy * dt);

    if (!wasGround && this.onGround) {
      if (prevVy > 200) {
        const k = clamp(prevVy / 1000, 0.15, 0.55);
        this.sy = 1 - k * 0.5;
        this.sx = 1 + k * 0.45;
        a.sfx('land');
        w.particles.burst(this.x + this.w / 2, this.y + this.h, 7, {
          color: ['#EFE0CB', '#DCC7A8'], spMax: 120, life: 0.36, size: 4, spread: 2.6, gravity: 200,
        });
      }
    }

    // 挤压弹性回归
    this.sx = approach(this.sx, 1, 5 * dt);
    this.sy = approach(this.sy, 1, 5 * dt);

    /* ---- 跑步动画与尘土 ---- */
    if (this.onGround && Math.abs(this.vx) > 25) {
      this.runPhase += dt * (5 + Math.abs(this.vx) * 0.05);
      this.dustT -= dt;
      if (this.dustT <= 0 && Math.abs(this.vx) > 130) {
        this.dustT = 0.15;
        w.particles.add({
          x: this.x + this.w / 2 - this.facing * 7,
          y: this.y + this.h - 2,
          vx: -this.facing * rand(10, 45),
          vy: -rand(8, 34),
          life: 0.34, size: rand(2, 4.5), color: '#EFE1CD', gravity: 150, drag: 2.4,
        });
      }
    }

    /* ---- 金箍棒攻击 ---- */
    if (input.hit('attack') && this.attackCd <= 0) {
      this.attackDur = this.hasStaff ? P.ATTACK_TIME : P.PUNCH_TIME;
      this.attackT = this.attackDur;
      this.attackCd = this.hasStaff ? P.ATTACK_CD : P.PUNCH_CD;
      this.attackHit.clear();
      a.sfx(this.hero.id === 'wukong' && !this.hasStaff ? 'punch' : P.ATTACK_SFX);
      if (w.game.bark) w.game.bark(this.hero.id === 'wukong' ? (this.hasStaff ? 'hero_attack' : 'hero_punch') : ('hk_' + this.hero.id + '_atk'), 0.75);
      if (P.SPELL) {
        // 唐僧（九环锡杖）/观音（净瓶）：近身之外再推出一道佛光气波
        fxWave(w, this.x + this.w / 2 + this.facing * 18, this.y + this.h * 0.52, {
          facing: this.facing, color: P.ATTACK_FX || '#FFF3C0', h: this.h + 22, speed: 320, w: 26,
        });
        a.sfx('wave');
      }
      fxSlash(w, this.x + this.w / 2, this.y + this.h, {
        hero: this, facing: this.facing, big: this.combo >= 2,
        color: (P.ATTACK_FX) || '#FFE58A', r: this.hasStaff ? 58 : 40, width: this.hasStaff ? 11 : 7,
      });
    }
    if (this.attackT > 0) {
      const prog = 1 - this.attackT / this.attackDur;
      const w0 = this.hasStaff ? 0.2 : 0.12;
      const w1 = this.hasStaff ? 0.62 : 0.8;
      if (prog > w0 && prog < w1) {
        const box = this.attackBox();
        for (const e of w.entities) {
          if (e.dead) continue;
          if ((e.kind === 'walker' || e.kind === 'flyer') && !this.attackHit.has(e) && aabb(box, e)) {
            this.attackHit.add(e);
            e.kill('staff', w);
            this.hitFlash = 0.16;
            this.combo = this.comboT > 0 ? this.combo + 1 : 1;
            this.comboT = 1.15;
            fxComboHit(w, e.x + e.w / 2, e.y + e.h / 2, this.combo, (P.ATTACK_FX) || '#FFE08A');
            if (P.SMITE) {                       // 唐僧：锡杖超度（额外金光环 + 加分）
              fxRing(w, e.x + e.w / 2, e.y + e.h / 2, { color: '#FFF3C0', r0: 6, r1: 96, life: 0.45, width: 5 });
              fxStar(w, e.x + e.w / 2, e.y + e.h / 2, { color: '#FFE066', n: 12, speed: 190, size: 4.2, gravity: -60, life: 0.6 });
              w.score += 50;
            }
          } else if (e.kind === 'bolt' && !this.attackHit.has(e) && aabb(box, e)) {
            this.attackHit.add(e);
            e.parry(w);
            this.hitFlash = 0.12;
            a.sfx('parry');
            fxRing(w, e.x + e.w / 2, e.y + e.h / 2, { color: '#E6D4FF', r0: 6, r1: 70, life: 0.34, width: 5 });
            fxStar(w, e.x + e.w / 2, e.y + e.h / 2, { color: '#D9C2FF', n: 8, speed: 150, size: 3.6, gravity: 120, life: 0.42 });
          } else if (e.kind === 'crate' && !this.attackHit.has(e) && aabb(box, e)) {
            this.attackHit.add(e);
            e.break(w);
            this.hitFlash = 0.16;
          }
        }
      }
    }

    /* ---- 与妖怪碰撞：踩头 / 受伤 ---- */
    if (this.invuln <= 0) {
      for (const e of w.entities) {
        if (e.dead) continue;
        if (e.kind === 'bolt') {
          if (aabb(this, e)) { e.dead = true; w.damagePlayer(1, e.x + e.w / 2, 'bolt'); }
          continue;
        }
        if (e.kind !== 'walker' && e.kind !== 'flyer') continue;
        if (!aabb(this, e)) continue;
        const feet = this.y + this.h;
        if (this.vy > 0 && feet - e.y < e.h * 0.62) {
          e.kill('stomp', w);
          this.vy = CFG.STOMP_V;
          this.jumping = true;
          this.jumpCut = true;
          this.airJumps = this.canCloud ? P.AIR_JUMPS : 0;
          this.onGround = false;
          this.sx = 0.86;
          this.sy = 1.18;
          break;
        } else {
          w.damagePlayer(1, e.x + e.w / 2, 'enemy');
          break;
        }
      }
    }

    /* ---- 危险地形 / 掉出关卡 ---- */
    const hz = w.hazardIn(this);
    if (hz) w.damagePlayer(1, 0, hz);
    else if (this.y > w.pxH + 24) w.damagePlayer(1, 0, 'fall');
  }
}

/* ============================================================
   小妖（地面巡逻）
   ============================================================ */
export class Walker {
  constructor(world, tx, ty, opts) {
    const B = CFG.ENEMY_BOX;
    this.kind = 'walker';
    // 术士型小妖（def.ranged）：原地施法、不巡逻，隔几秒发一道光波
    this.ranged = !!(opts && opts.ranged);
    this.castT = this.ranged ? rand(0.8, 2.0) : 0;
    this.w = B.W;
    this.h = B.H;
    this.x = (tx + 0.5) * T - this.w / 2;
    this.y = (ty + 1) * T - this.h;
    this.vx = 0;
    this.vy = 0;
    this.onGround = false;
    this.dir = hash(tx, ty) > 0.5 ? 1 : -1;
    this.animT = rand(0, 6);
    this.homeX = this.x;
    this.dead = false;
    this.deathT = 0;
    this.deathKind = '';
  }

  update(dt, w) {
    this.animT += dt;
    this.vy = Math.min(this.vy + CFG.GRAVITY * dt, CFG.MAX_FALL);
    if (this.ranged) {
      // 原地施法：面向主角，攒够时间就放光波（只在同一层、视线内、且不贴脸时）
      const p = w.player;
      const dxp = p ? (p.x - this.x) : 0;
      if (Math.abs(dxp) > 50) this.dir = dxp > 0 ? 1 : -1;
      this.vx = 0;
      w.moveX(this, 0);
      w.moveY(this, this.vy * dt);
      if (this.onGround) this.vy = 0;
      this.castT -= dt;
      if (this.castT <= 0) {
        this.castT = rand(2.3, 3.2);
        if (p && Math.abs(dxp) < 430 && Math.abs((p.y + p.h) - (this.y + this.h)) < 110) {
          this.castFx = 0.35;
          w.entities.push(new Bolt(w, this.x + this.w / 2 + this.dir * 10, this.y + this.h * 0.42, this.dir));
          w.game.audio.sfx('cast');
        }
      }
      if (this.castFx > 0) this.castFx -= dt;
      return;
    }
    this.vx = this.dir * CFG.ENEMY_PATROL;

    w.moveX(this, this.vx * dt);
    if (this.hitWall) this.dir *= -1;

    w.moveY(this, this.vy * dt);

    if (this.onGround) {
      const fx = this.dir > 0 ? this.x + this.w + 2 : this.x - 2;
      if (!w.standableAtPx(fx, this.y + this.h + 4)) this.dir *= -1;
      if (Math.abs(this.x - this.homeX) > T * 4.5) {
        this.dir = this.x > this.homeX ? -1 : 1;
      }
    }
    if (this.y > w.pxH + 80) this.dead = true;
  }

  kill(how, w) {
    if (this.dead) return;
    this.dead = true;
    this.deathT = 0.26;
    this.deathKind = how;
    w.onEnemyKilled(this, how);
  }
}

/* ============================================================
   蝙蝠精（空中巡逻）
   ============================================================ */
export class Flyer {
  constructor(world, tx, ty) {
    this.kind = 'flyer';
    this.w = 26;
    this.h = 22;
    this.x = (tx + 0.5) * T - this.w / 2;
    this.y = (ty + 1) * T - this.h;
    this.baseX = this.x;
    this.baseY = this.y;
    this.spread = T * 3;
    this.t = rand(0, 6);
    this.facing = 1;
    this.dead = false;
    this.deathT = 0;
    this.deathKind = '';
  }

  update(dt, w) {
    this.t += dt;
    const k = Math.sin(this.t * 1.15);
    this.x = this.baseX + k * this.spread;
    this.y = this.baseY + Math.sin(this.t * 2.6) * 14;
    this.facing = Math.cos(this.t * 1.15) >= 0 ? 1 : -1;
  }

  kill(how, w) {
    if (this.dead) return;
    this.dead = true;
    this.deathT = 0.26;
    this.deathKind = how;
    w.onEnemyKilled(this, how);
  }
}

/* ============================================================
   收集物：仙桃 / 灵石 / 仙露（回血）
   ============================================================ */
export class Pickup {
  constructor(world, tx, ty, kind) {
    this.kind = kind; // 'peach' | 'jade' | 'heart'
    this.w = 22;
    this.h = 22;
    this.x = (tx + 0.5) * T - this.w / 2;
    this.y = (ty + 0.5) * T - this.h / 2;
    this.t = rand(0, 6);
    this.dead = false;
  }

  update(dt, w) {
    this.t += dt;
    const p = w.player;
    if (p.dead) return;
    if (aabb(this, p)) {
      w.collect(this);
      this.dead = true;
      return;
    }
    // 靠近时轻微吸附，小朋友不容易漏掉
    const dx = p.x + p.w / 2 - (this.x + this.w / 2);
    const dy = p.y + p.h / 2 - (this.y + this.h / 2);
    const d = Math.hypot(dx, dy);
    if (d < 54 && d > 1) {
      this.x += (dx / d) * 170 * dt;
      this.y += (dy / d) * 170 * dt;
    }
  }
}

/* ============================================================
   木箱（金箍棒可以打碎，里面藏着仙桃）
   ============================================================ */
export class Crate {
  constructor(world, tx, ty) {
    this.kind = 'crate';
    this.w = 28;
    this.h = 28;
    this.x = (tx + 0.5) * T - 14;
    this.y = (ty + 1) * T - 28;
    this.t = rand(0, 6);
    this.wobble = 0;
    this.dead = false;
  }

  update(dt) { this.t += dt; }

  break(w) {
    if (this.dead) return;
    this.dead = true;
    w.crateBreak(this);
  }
}

/* ============================================================
   存档点（旗帜）
   ============================================================ */
export class Checkpoint {
  constructor(world, tx, ty) {
    this.kind = 'checkpoint';
    this.tx = tx;
    this.ty = ty;
    this.w = 26;
    this.h = 46;
    this.x = (tx + 0.5) * T - 8;
    this.y = (ty + 1) * T - this.h;
    this.active = false;
    this.t = rand(0, 6);
    this.dead = false;
  }

  update(dt, w) {
    this.t += dt;
    if (this.active) return;
    const p = w.player;
    if (p.dead) return;
    const box = { x: this.x - 10, y: this.y, w: this.w + 28, h: this.h };
    if (aabb(box, p)) w.setCheckpoint(this);
  }
}

/* ============================================================
   水帘洞（关卡终点）
   ============================================================ */
export class Goal {
  constructor(world, tx, ty) {
    this.kind = 'goal';
    this.tx = tx;
    this.ty = ty;
    this.w = 3 * T;
    this.h = 5 * T;
    this.x = (tx + 0.5) * T - this.w / 2;
    this.y = (ty + 1) * T - this.h;
    this.trigger = {
      x: this.x + this.w * 0.2,
      y: (ty + 1) * T - 2.2 * T,
      w: this.w * 0.6,
      h: 2.2 * T,
    };
    this.t = 0;
    this.taken = false;
    this.dead = false;
  }

  update(dt, w) {
    this.t += dt;
    const p = w.player;
    if (!this.taken && !p.dead && aabb(this.trigger, p)) {
      this.taken = true;
      w.finish();
    }
  }
}

/* ============================================================
   路牌
   ============================================================ */
export class Sign {
  // text 可以是字符串，也可以是 { zh, en } 双语对象
  constructor(world, tx, ty, text) {
    this.kind = 'sign';
    this.text = text;
    this.tx = tx;
    this.ty = ty;
    this.x = (tx + 0.5) * T;
    this.y = (ty + 1) * T;
    this.dead = false;
  }
  update() {}
}

/* ============================================================
   NPC（带动作与台词：老猴 / 小猴 / 土地公）
   ============================================================ */
export class Npc {
  constructor(world, tx, ty, variant, lines, voice) {
    this.kind = 'npc';
    this.variant = variant || 'kid';
    this.lines = lines || null;
    this.voice = voice || null;
    this.spoken = false;
    this.x = (tx + 0.5) * T;
    this.y = (ty + 1) * T;
    this.w = 30;
    this.h = 36;
    this.seed = hash(tx, ty);
    this.bubble = 0;
    this.dead = false;
  }
  update(dt, w) {
    const p = w.player;
    const d = Math.hypot(p.x - this.x, p.y - this.y);
    if (d < 130 && !this.spoken && this.voice && w.game.bark) {
      this.spoken = true;
      w.game.bark(this.voice, 1);
    } else if (d > 280) {
      this.spoken = false;
    }
  }
}

/* ============================================================
   装饰：树 / 竹子 / 石头
   ============================================================ */
export class Deco {
  constructor(world, tx, ty, variant) {
    this.kind = 'deco';
    this.variant = variant;
    this.x = (tx + 0.5) * T;
    this.y = (ty + 1) * T;
    this.t = rand(0, 6);
    this.seed = hash(tx, ty);
    this.dead = false;
  }
  update(dt) { this.t += dt; }
}

/* ============================================================
   会动的云朵平台
   ============================================================ */
export class Mover {
  constructor(world, def) {
    this.kind = 'mover';
    this.ox = def.x * T;
    this.oy = def.y * T;
    this.w = (def.w || 3) * T;
    this.h = 14;
    this.axis = def.axis || 'h';
    this.span = (def.range || 3) * T;
    this.speed = def.speed || 70;
    this.t = 0;
    this.x = this.ox;
    this.y = this.oy;
    this.dx = 0;
    this.dy = 0;
    this.dead = false;
    this.def = def;
  }

  update(dt) {
    this.t += dt;
    const omega = (2 * this.speed) / this.span;
    const k = 0.5 - 0.5 * Math.cos(this.t * omega);
    const nx = this.axis === 'h' ? this.ox + this.span * k : this.ox;
    const ny = this.axis === 'v' ? this.oy + this.span * k : this.oy;
    this.dx = nx - this.x;
    this.dy = ny - this.y;
    this.x = nx;
    this.y = ny;
  }
}

/* ============================================================
   妖术光波（术士型小妖放出；可跳过、可被主角的棒子打散）
   ============================================================ */
export class Bolt {
  constructor(world, cx, cy, dir) {
    this.kind = 'bolt';
    this.w = 26; this.h = 18;
    this.x = cx - this.w / 2;
    this.y = cy - this.h / 2;
    this.vx = dir * 165;
    this.vy = 0;
    this.dir = dir;
    this.t = 0;
    this.life = 5.2;
    this.dead = false;
    this.deathT = 0;
    this.parried = false;
  }

  update(dt, w) {
    this.t += dt;
    if (this.dead) { this.deathT += dt; return; }
    this.x += this.vx * dt;
    if (this.t > this.life) this.dead = true;
    // 撞墙 / 撞地消散
    const cx = this.x + this.w / 2, cy = this.y + this.h / 2;
    if (w.isSolid(Math.floor(cx / T), Math.floor(cy / T))) this.dead = true;
    if (w.particles && Math.random() < 0.35) {
      w.particles.add({
        x: cx - this.dir * 6, y: cy + rand(-4, 4), vx: -this.dir * rand(20, 70), vy: rand(-26, 26),
        life: 0.24, size: rand(1.6, 3), color: '#C9A6FF', gravity: 0, drag: 2.2,
      });
    }
  }

  parry(w) {
    if (this.dead) return;
    this.dead = true;
    this.parried = true;
    w.score += 30;
    w.popup(this.x + this.w / 2, this.y - 6, '+30', '#E6D4FF');
  }
}
