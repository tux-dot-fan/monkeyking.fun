import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { MonkeyPose } from './MonkeyModel';

/* ============================================================
   MonkeyModelGLTF —— 读取 Blender 生成的「带骨架 + 动画」模型
   models/wukong-rig.glb（Armature 22 根骨 + 蒙皮 + 8 个 clip）
   对外接口和旧 MonkeyModel 一致：group / scaleMul / update(pose) / dispose()

   节点：
     Rig (Armature)
       ├ WukongBody   （蒙皮：躯干/头/四肢/尾巴/围巾）
       ├ WukongArmor  （蒙皮到 chest：护甲，可整体显隐）
       └ WukongStaff  （蒙皮到 staff 骨：金箍棒，可整体显隐）
   Actions: Idle / Run / Jump / Fall / Flip / Attack / Hurt / Dead

   整机位移、朝向、前空翻旋转、跑动弹跳由外层 group 处理；
   肢体动作交给 AnimationMixer 播 clip，按状态 crossFade。
   ============================================================ */

const CLIP_NAMES = ['Idle', 'Run', 'Jump', 'Fall', 'Flip', 'Attack', 'Hurt', 'Dead'] as const;
type ClipName = typeof CLIP_NAMES[number];

export class MonkeyModel {
  group = new THREE.Group();
  scaleMul = 1.0;

  private mixer: THREE.AnimationMixer | null = null;
  private actions: Partial<Record<ClipName, THREE.AnimationAction>> = {};
  private current: ClipName | null = null;
  private rootObj: THREE.Object3D | null = null;
  private armorMeshes: THREE.Object3D[] = [];
  private staffMeshes: THREE.Object3D[] = [];
  private bodyMeshes: THREE.Object3D[] = [];
  private mats: THREE.MeshStandardMaterial[] = [];
  private loaded = false;
  private lastAnimT = 0;
  private lastAttackT = 0;
  private lastHurtT = 0;
  /** 调试台用：强制播放某个 clip（null = 按状态机自动选） */
  overrideClip: ClipName | null = null;
  private lastOverride: ClipName | null = null;

  constructor(url?: string) {
    this.group.name = 'MonkeyRig';
    const base = (import.meta as any).env?.BASE_URL ?? '/';
    const loader = new GLTFLoader();
    loader.load(
      url ?? `${base}models/wukong-rig.glb?v=7a819bc`,
      (gltf) => this.onLoad(gltf),
      undefined,
      (e) => console.warn('[MonkeyGLTF] 加载失败', e),
    );
  }

  private onLoad(gltf: any) {
    const root: THREE.Object3D = gltf.scene;
    const seen = new Set<THREE.Material>();
    root.traverse((o: any) => {
      if (o.isMesh || o.isSkinnedMesh) {
        o.castShadow = true;
        o.frustumCulled = false;
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of ms) {
          if (m && m.isMeshStandardMaterial && !seen.has(m)) {
            seen.add(m);
            this.mats.push(m);
          }
        }
        // glTF 会按材质把 mesh 拆成 WukongArmor_1 / WukongBody_3 …，按前缀归类
        if (o.name && o.name.startsWith('WukongArmor')) this.armorMeshes.push(o);
        else if (o.name && o.name.startsWith('WukongStaff')) this.staffMeshes.push(o);
        else if (o.name && o.name.startsWith('WukongBody')) this.bodyMeshes.push(o);
      }
    });

    // 归一化：脚底踩 y=0（脚底取 body 的 bbox，金箍棒垂得比脚低），整机高 2.35
    root.updateMatrixWorld(true);
    const fullBox = new THREE.Box3().setFromObject(root);
    const feetBox = new THREE.Box3();
    for (const m of this.bodyMeshes) feetBox.expandByObject(m);
    const bottomY = this.bodyMeshes.length ? feetBox.min.y : fullBox.min.y;
    const k = 2.35 / Math.max(0.01, fullBox.max.y - bottomY);
    root.scale.multiplyScalar(k);
    root.position.y -= bottomY * k;

    this.rootObj = root;
    this.group.add(root);

    // 动画
    const clips: THREE.AnimationClip[] = gltf.animations ?? [];
    this.mixer = new THREE.AnimationMixer(root);
    for (const c of clips) {
      const name = c.name as ClipName;
      if (!(CLIP_NAMES as readonly string[]).includes(name)) continue;
      const a = this.mixer.clipAction(c);
      if (name === 'Dead' || name === 'Attack' || name === 'Hurt') {
        a.setLoop(THREE.LoopOnce, 1);
        a.clampWhenFinished = true;
      } else {
        a.setLoop(THREE.LoopRepeat, Infinity);
      }
      this.actions[name] = a;
    }
    this.loaded = true;
    console.log('[MonkeyGLTF] rig ready, clips:', clips.map((c) => `${c.name}(${c.duration.toFixed(2)}s)`).join(' '));
  }

  private play(name: ClipName, fade = 0.12, restart = false) {
    const next = this.actions[name];
    if (!next) return;
    if (this.current === name && !restart) return;
    const prev = this.current ? this.actions[this.current] : undefined;
    const once = !this.overrideClip && (name === 'Dead' || name === 'Attack' || name === 'Hurt');
    if (once) {
      next.setLoop(THREE.LoopOnce, 1);
      next.clampWhenFinished = true;
    } else {
      next.setLoop(THREE.LoopRepeat, Infinity);
    }
    if (restart || !next.isRunning()) {
      next.reset();
      next.enabled = true;
      next.setEffectiveWeight(1);
      next.play();
    }
    if (prev && prev !== next) prev.crossFadeTo(next, fade, false);
    this.current = name;
  }

  update(p: MonkeyPose) {
    const g = this.group;
    g.scale.setScalar(this.scaleMul * (this.loaded ? 1 : 0.001));
    g.position.set(p.x, p.y, 0.4);
    g.rotation.order = 'YXZ';
    g.rotation.y = p.facing > 0 ? 0 : Math.PI;

    if (!this.loaded || !this.mixer) return;

    const dtRaw = p.animT - this.lastAnimT;
    const dt = dtRaw > 0 && dtRaw < 0.2 ? dtRaw : 0.016;
    this.lastAnimT = p.animT;

    // ---- 外层：前空翻旋转 / 倒地倾斜 / 跑动上下弹跳 ----
    let flipRot = 0;
    if (p.flipT > 0) {
      // 筋斗云二段跳：不再整圈翻跟头，只给个小前倾，动作交给 Flip clip 的四肢姿态
      const k = 1 - p.flipT / 0.44;
      flipRot = -Math.sin(Math.PI * k) * 0.45 * p.facing;
    }
    g.rotation.z = p.dead ? -1.45 * p.facing : flipRot;
    const running = p.onGround && Math.abs(p.vx) > 20;
    const bob = running ? Math.abs(Math.sin(p.runPhase)) * 0.085 : 0;
    g.position.y = p.y + bob - (p.dead ? 0.10 : 0);

    // ---- 状态 → clip ----
    let want: ClipName = 'Idle';
    if (p.dead) want = 'Dead';
    else if (!p.onGround) want = p.flipT > 0 ? 'Flip' : (p.vy > 0 ? 'Jump' : 'Fall');
    else if (p.attackT > 0) want = 'Attack';
    else if (p.hurtT > 0) want = 'Hurt';
    else if (running) want = 'Run';

    const newAttack = p.attackT > this.lastAttackT + 1e-3;
    const newHurt = p.hurtT > this.lastHurtT + 1e-3;
    this.lastAttackT = p.attackT;
    this.lastHurtT = p.hurtT;

    const ovChanged = this.overrideClip !== this.lastOverride;
    this.lastOverride = this.overrideClip;
    let restart = (want === 'Attack' && newAttack) || (want === 'Hurt' && newHurt);
    if (this.overrideClip) {
      want = this.overrideClip;
      restart = restart || ovChanged;
    }
    const fade = want === 'Attack' || want === 'Flip' ? 0.06 : 0.12;
    this.play(want, fade, restart);

    // 单次动作按游戏时长压缩/拉伸
    const act = this.actions[want];
    if (act) {
      const clipDur = act.getClip().duration || 1;
      if (want === 'Attack') act.setEffectiveTimeScale(clipDur / Math.max(0.05, p.attackDur));
      else if (want === 'Flip') act.setEffectiveTimeScale(clipDur / 0.44);
      else if (want === 'Hurt') act.setEffectiveTimeScale(clipDur / 0.30);
      else if (want === 'Dead') act.setEffectiveTimeScale(clipDur / 0.45);
      else act.setEffectiveTimeScale(1.0);
    }

    this.mixer.update(dt);

    // ---- 护甲 / 金箍棒显隐 ----
    for (const m of this.armorMeshes) m.visible = !!p.armor;
    for (const m of this.staffMeshes) m.visible = !!p.hasStaff;

    // ---- 受击闪红 / 无敌闪烁 ----
    const flash = p.hurtT > 0 || p.dead;
    for (const m of this.mats) {
      m.emissive.setHex(flash ? 0x661111 : 0x000000);
      m.emissiveIntensity = flash ? 0.9 : 0;
    }
    g.visible = !(p.invuln > 0 && !p.dead && Math.floor(p.animT * 18) % 2 === 0);
  }

  dispose() {
    this.rootObj?.traverse((o: any) => {
      if (o.geometry) o.geometry.dispose?.();
    });
    this.mixer?.stopAllAction();
  }
}
