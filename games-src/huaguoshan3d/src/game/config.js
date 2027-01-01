// ============================================================
//  美猴王 · 花果山 —— 全局配置（手感参数集中在这里，方便调）
// ============================================================
export const CFG = {
  // 画布内部分辨率上限：逻辑画面固定 1024x576，高分屏若按 devicePixelRatio=2 渲染就是 2048x1152，
  // 每帧像素量 ×4，软件 Canvas 光栅化时 CPU 会直接吃满；1 = 只渲染 1024x576，交给 CSS 放大。
  MAX_DPR: 1,
  TILE: 32,
  W: 1024, H: 576,
  GRAVITY: 1250,
  MAX_FALL: 780,

  PLAYER: {
    W: 24, H: 32,
    SPEED: 200,
    ACCEL: 1700,
    FRICTION: 2000,      // 地面摩擦
    AIR_ACCEL: 1200,
    AIR_FRICTION: 320,
    JUMP_V: -455,        // 单跳高度 ≈ 83px (2.6 格)
    JUMP_CUT: 0.42,      // 松开跳跃键时保留的速度比例
    COYOTE: 0.10,        // 土狼时间
    BUFFER: 0.12,        // 跳跃缓冲
    AIR_JUMPS: 1,        // 筋斗云（二段跳）次数
    AIR_JUMP_V: -400,
    ATTACK_TIME: 0.30,   // 挥棒动画时长
    ATTACK_CD: 0.36,     // 挥棒冷却
    PUNCH_TIME: 0.24,    // 空手出拳（石猴形态）
    PUNCH_CD: 0.28,
    ATTACK_REACH: 50,
    ATTACK_H: 36,
    INVULN: 1.35,        // 受伤无敌时间
  },

  STOMP_V: -330,         // 踩妖怪后的弹起速度
  ENEMY_PATROL: 46,
  ENEMY_BOX: { W: 26, H: 24 },

  SCORE: {
    peach: 100,
    jade: 500,
    enemy: 200,
    heart: 60,
    timeBase: 120,       // 120 秒内通关有时间奖励
    timeBonus: 10,       // 每秒 10 分
    noDeathBonus: 500,
  },
};
