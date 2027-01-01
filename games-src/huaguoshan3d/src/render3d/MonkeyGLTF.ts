import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { MonkeyPose } from './MonkeyModel';

/* ============================================================
   MonkeyModelGLTF —— 读取 Blender 生成的 models/wukong.glb
   节点：MonkeyRoot > Body > { Head, ArmL/R, ForearmL/R, Staff,
                              ThighL/R, ShinL/R, Tail, Armor }
   对外接口和旧 MonkeyModel 一致：group / scaleMul / update(pose) / dispose()
   坐标：模型面向 +X，脚底 y=0；肢体摆动绕 z 轴（前后方向）
   ============================================================ */

const NODE_NAMES = [
  'Body', 'Head', 'ArmL', 'ArmR', 'ForearmL', 'ForearmR', 'Staff',
  'ThighL', 'ThighR', 'ShinL', 'ShinR', 'Tail', 'Armor',
];

export class MonkeyModel {
  group = new THREE.Group();
  scaleMul = 1.0;

  private nodes: Record<string, THREE.Object3D | undefined> = {};
  private restPos: Record<string, THREE.Vector3> = {};
  private restRot: Record<string, THREE.Euler> = {};
  private eyeParts: { obj: THREE.Object3D; sy: number }[] = [];
  private mats: THREE.MeshStandardMaterial[] = [];
  private rootObj: THREE.Object3D | null = null;
  private baseScale = 1;
  private loaded = false;

  constructor(url?: string) {
    this.group.name = 'MonkeyRig';
    const base = (import.meta as any).env?.BASE_URL ?? '/';
    const loader = new GLTFLoader();
    loader.load(
      url ?? `${base}models/wukong.glb`,
      (gltf) => this.onLoad(gltf.scene),
      undefined,
      (e) => console.warn('[MonkeyGLTF] 加载失败，使用空模型占位', e),
    );
  }

  private onLoad(root: THREE.Object3D) {
    const seenMat = new Set<THREE.Material>();
    root.traverse((o: any) => {
      if (o.isMesh) {
        o.castShadow = true;
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of ms) {
          if (m && m.isMeshStandardMaterial && !seenMat.has(m)) {
            seenMat.add(m);
            this.mats.push(m);
          }
        }
      }
      // 记住眨眼用的眼部网格（名字以 EyeWhite / Pupil / Glint 开头）
      if (o.name && /^(EyeWhite|Pupil|Glint)/.test(o.name)) {
        this.eyeParts.push({ obj: o, sy: o.scale.y });
      }
    });

    for (const n of NODE_NAMES) {
      const node = root.getObjectByName(n);
      if (!node) { console.warn('[MonkeyGLTF] 缺少节点', n); continue; }
      this.nodes[n] = node;
      this.restPos[n] = node.position.clone();
      this.restRot[n] = node.rotation.clone();
    }

    // 按 bbox 高度归一化到 2.3 世界单位，脚底对齐 y=0
    root.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(root);
    const h = Math.max(0.01, box.max.y - box.min.y);
    this.baseScale = 2.3 / h;
    root.scale.multiplyScalar(this.baseScale);
    root.position.y -= box.min.y * this.baseScale;
    root.position.x -= ((box.min.x + box.max.x) / 2) * this.baseScale * 0.35;

    this.rootObj = root;
    this.group.add(root);
    this.loaded = true;
  }

  private setRot(name: string, x: number, y: number, z: number) {
    const n = this.nodes[name];
    if (!n) return;
    const r = this.restRot[name];
    n.rotation.set(r.x + x, r.y + y, r.z + z);
  }

  update(p: MonkeyPose) {
    const g = this.group;
    g.scale.setScalar(this.scaleMul * (this.loaded ? 1 : 0.001));
    g.position.set(p.x, p.y, 0.4);
    g.rotation.order = 'YXZ';
    g.rotation.y = p.facing > 0 ? 0 : Math.PI;

    if (!this.loaded) return;

    const speed = Math.abs(p.vx);
    const running = p.onGround && speed > 20;
    const phase = p.runPhase;

    // ---- 整体：前空翻 / 倒地 ----
    let flipRot = 0;
    if (p.flipT > 0) {
      const k = 1 - p.flipT / 0.44;
      flipRot = -k * Math.PI * 2 * p.facing;
    }
    g.rotation.z = flipRot;
    if (p.dead) g.rotation.z = -1.45 * p.facing;
    g.position.y -= p.dead ? 0.12 : 0;

    // ---- 身体：呼吸 / 跑动弹跳 / 前倾 ----
    let bob = running ? Math.abs(Math.sin(phase)) * 0.085 : Math.sin(p.animT * 2.2) * 0.014;
    let lean = running ? -0.16 : 0;
    if (!p.onGround && p.flipT <= 0) { bob = 0; lean = p.vy < 0 ? 0.1 : -0.07; }
    const body = this.nodes.Body;
    if (body) {
      body.position.y = this.restPos.Body.y + bob;
      this.setRot('Body', 0, 0, lean);
    }

    // ---- 腿（绕 z 轴前后摆）----
    const swing = running ? Math.sin(phase) * 0.85 : 0;
    const air = !p.onGround;
    if (air) {
      this.setRot('ThighL', 0, 0, 0.55);
      this.setRot('ThighR', 0, 0, -0.40);
      this.setRot('ShinL', 0, 0, -0.25);
      this.setRot('ShinR', 0, 0, -0.85);
    } else {
      this.setRot('ThighL', 0, 0, swing);
      this.setRot('ThighR', 0, 0, -swing);
      this.setRot('ShinL', 0, 0, -Math.max(0, -swing) * 0.9);
      this.setRot('ShinR', 0, 0, -Math.max(0, swing) * 0.9);
    }

    // ---- 手臂 ----
    const armSwing = running ? -swing * 0.9 : Math.sin(p.animT * 2.2) * 0.06;
    this.setRot('ArmL', 0, 0, armSwing);
    this.setRot('ForearmL', 0, 0, 0.15);

    const ap = p.attackT > 0 ? 1 - p.attackT / Math.max(0.01, p.attackDur) : -1;
    const staffNode = this.nodes.Staff;
    if (!p.hasStaff) {
      if (staffNode) staffNode.visible = false;
      if (ap >= 0) {
        // 空手出拳：从后往前打
        const k = Math.min(1, ap / 0.5);
        this.setRot('ArmR', 0, 0, -0.6 + 1.9 * k);
        this.setRot('ForearmR', 0, 0, 0.2 - 0.5 * k);
      } else {
        this.setRot('ArmR', 0, 0, armSwing);
        this.setRot('ForearmR', 0, 0, 0.2);
      }
    } else {
      if (staffNode) staffNode.visible = true;
      if (ap >= 0) {
        // 挥棒：从后上方扫到前下方
        const k = Math.min(1, ap / 0.55);
        this.setRot('ArmR', 0, 0, -1.35 + 2.0 * k);
        this.setRot('ForearmR', 0, 0, -0.55 + 1.05 * k);
      } else {
        this.setRot('ArmR', 0, 0, (running ? armSwing : 0) + 0.30);
        this.setRot('ForearmR', 0, 0, 0.30);
      }
    }

    // ---- 尾巴 / 头 ----
    this.setRot('Tail', 0, Math.sin(p.animT * 3) * 0.16, Math.sin(p.animT * 4) * 0.22);
    this.setRot('Head', 0, 0, Math.sin(p.animT * 2.2) * 0.03 + (running ? 0.05 : 0));

    // ---- 护甲显隐 ----
    const armor = this.nodes.Armor;
    if (armor) armor.visible = !!p.armor;

    // ---- 眨眼 ----
    const blinkK = p.blink > 0 ? 0.12 : 1;
    for (const e of this.eyeParts) e.obj.scale.y = e.sy * blinkK;

    // ---- 受伤闪红 / 无敌闪烁 ----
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
  }
}
