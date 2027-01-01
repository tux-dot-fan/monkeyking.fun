import * as THREE from 'three';

/* ============================================================
   MonkeyModel —— 程序化低模 3D 孙悟空（本地坐标：脚底 y=0，面向 +x）
   ============================================================ */

const FUR = 0xd4904a;
const FUR_D = 0xa8692e;
const SKIN = 0xffe8cd;
const GOLD = 0xffd24a;
const RED = 0xe23c42;
const DARK = 0x2b1a0c;

function mat(color: number, opts: Partial<THREE.MeshStandardMaterialParameters> = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.0, ...opts });
}

export interface MonkeyPose {
  x: number;            // 脚底中心 x（世界单位）
  y: number;            // 脚底 y
  facing: number;       // 1 / -1
  animT: number;
  runPhase: number;
  onGround: boolean;
  vx: number;
  vy: number;
  attackT: number;
  attackDur: number;
  flipT: number;
  hurtT: number;
  invuln: number;
  dead: boolean;
  blink: number;
  hasStaff: boolean;
  armor: boolean;
}

export class MonkeyModel {
  group = new THREE.Group();
  private body = new THREE.Group();
  private thighL!: THREE.Object3D;
  private thighR!: THREE.Object3D;
  private shinL!: THREE.Object3D;
  private shinR!: THREE.Object3D;
  private armL!: THREE.Object3D;
  private armR!: THREE.Object3D;
  private forearmR!: THREE.Object3D;
  private tail!: THREE.Object3D;
  private head = new THREE.Group();
  private staffPivot = new THREE.Group();
  private staff!: THREE.Object3D;
  private furMats: THREE.MeshStandardMaterial[] = [];
  private armorGroup = new THREE.Group();
  private eyeMeshes: THREE.Mesh[] = [];

  constructor() {
    const fur = mat(FUR);
    const furD = mat(FUR_D);
    const skin = mat(SKIN);
    const gold = mat(GOLD, { metalness: 0.65, roughness: 0.32 });
    const red = mat(RED, { roughness: 0.6 });
    this.furMats = [fur, furD, skin];

    const add = (parent: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => {
      const mesh = new THREE.Mesh(geo, m);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      parent.add(mesh);
      return mesh;
    };

    // ---- 躯干 ----
    add(this.body, new THREE.SphereGeometry(0.24, 16, 12), fur, 0, 0.46, 0).scale.set(0.95, 1.15, 0.92);
    add(this.body, new THREE.SphereGeometry(0.15, 12, 10), skin, 0.12, 0.45, 0).scale.set(0.85, 1.05, 0.8);

    // ---- 头 ----
    this.head.position.set(0.03, 0.86, 0);
    this.body.add(this.head);
    add(this.head, new THREE.SphereGeometry(0.2, 18, 14), fur);
    add(this.head, new THREE.SphereGeometry(0.15, 14, 12), skin, 0.07, -0.02, 0).scale.set(1.0, 0.95, 0.95);
    add(this.head, new THREE.SphereGeometry(0.085, 12, 10), skin, 0.2, -0.04, 0).scale.set(0.95, 0.8, 0.9);
    for (const sz of [-1, 1]) {
      add(this.head, new THREE.SphereGeometry(0.065, 10, 8), skin, 0.03, 0.03, sz * 0.2).scale.set(0.6, 1, 0.5);
      const eye = add(this.head, new THREE.SphereGeometry(0.028, 8, 8), mat(DARK, { roughness: 0.3 }), 0.16, 0.045, sz * 0.075);
      this.eyeMeshes.push(eye);
    }
    // 顶毛
    const tuft = add(this.head, new THREE.ConeGeometry(0.05, 0.14, 6), furD, -0.02, 0.2, 0);
    tuft.rotation.z = 0.3;
    // 金箍（有甲时）
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.022, 8, 20), gold);
    band.rotation.x = Math.PI / 2;
    band.position.set(0, 0.05, 0);
    this.armorGroup.add(band);

    // 胸甲
    const plate = new THREE.Mesh(new THREE.SphereGeometry(0.245, 14, 10), gold);
    plate.scale.set(0.9, 1.0, 0.85);
    plate.position.set(0.01, 0.5, 0);
    this.armorGroup.add(plate);
    this.body.add(this.armorGroup);
    this.armorGroup.visible = false;

    // ---- 尾巴 ----
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.18, 0.4, 0),
      new THREE.Vector3(-0.42, 0.5, 0),
      new THREE.Vector3(-0.5, 0.75, 0),
      new THREE.Vector3(-0.38, 0.92, 0),
      new THREE.Vector3(-0.28, 0.84, 0),
    ]);
    this.tail = new THREE.Group();
    this.tail.position.set(0, 0, 0);
    this.body.add(this.tail);
    const tailMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.028, 6, false), furD);
    tailMesh.castShadow = true;
    this.tail.add(tailMesh);

    // ---- 腿 ----
    const mkLeg = (z: number) => {
      const hip = new THREE.Group();
      hip.position.set(0, 0.3, z);
      this.body.add(hip);
      add(hip, new THREE.CapsuleGeometry(0.062, 0.16, 4, 8), fur, 0, -0.1, 0);
      const shin = new THREE.Group();
      shin.position.set(0, -0.2, 0);
      hip.add(shin);
      add(shin, new THREE.CapsuleGeometry(0.055, 0.14, 4, 8), furD, 0, -0.08, 0);
      add(shin, new THREE.SphereGeometry(0.075, 10, 8), skin, 0.04, -0.17, 0).scale.set(1.2, 0.6, 0.9);
      return { hip, shin };
    };
    const l = mkLeg(-0.11);
    const r = mkLeg(0.11);
    this.thighL = l.hip; this.shinL = l.shin;
    this.thighR = r.hip; this.shinR = r.shin;

    // ---- 手臂 ----
    const mkArm = (z: number) => {
      const sh = new THREE.Group();
      sh.position.set(0.02, 0.66, z);
      this.body.add(sh);
      add(sh, new THREE.CapsuleGeometry(0.05, 0.15, 4, 8), fur, 0, -0.09, 0);
      const fore = new THREE.Group();
      fore.position.set(0, -0.18, 0);
      sh.add(fore);
      add(fore, new THREE.CapsuleGeometry(0.045, 0.13, 4, 8), furD, 0, -0.08, 0);
      add(fore, new THREE.SphereGeometry(0.06, 8, 8), skin, 0.02, -0.16, 0);
      return { sh, fore };
    };
    const al = mkArm(-0.22);
    const ar = mkArm(0.22);
    this.armL = al.sh;
    this.armR = ar.sh;
    this.forearmR = ar.fore;

    // ---- 金箍棒（握在右手）----
    this.staffPivot.position.set(0.02, -0.16, 0);
    this.forearmR.add(this.staffPivot);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.5, 8), gold);
    bar.position.set(0, 0.05, 0);
    bar.castShadow = true;
    this.staffPivot.add(bar);
    for (const yy of [0.78, -0.68]) {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.14, 8), red);
      cap.position.set(0, yy, 0);
      this.staffPivot.add(cap);
    }
    this.staff = this.staffPivot;

    this.group.add(this.body);
  }

  update(p: MonkeyPose) {
    const g = this.group;
    g.scale.setScalar(1.35);
    g.position.set(p.x, p.y, 0.4);
    g.rotation.y = p.facing > 0 ? 0 : Math.PI;

    const speed = Math.abs(p.vx);
    const running = p.onGround && speed > 20;
    const phase = p.runPhase;

    // 身体整体：跑步弹跳 / 落地压缩 / 跳跃拉伸
    let bob = running ? Math.abs(Math.sin(phase)) * 0.07 : Math.sin(p.animT * 2.2) * 0.012;
    let lean = running ? -0.14 : 0;
    let flipRot = 0;
    if (p.flipT > 0) {
      const k = 1 - p.flipT / 0.44;
      flipRot = -k * Math.PI * 2 * p.facing;
    }
    if (!p.onGround && p.flipT <= 0) {
      bob = 0;
      lean = p.vy < 0 ? 0.1 : -0.06;
    }
    this.body.position.y = bob;
    this.body.rotation.z = lean;
    g.rotation.z = flipRot;
    if (p.dead) {
      g.rotation.z = -1.45 * p.facing;
      g.position.y -= 0.05;
    }

    // 腿
    const swing = running ? Math.sin(phase) * 0.85 : 0;
    const air = !p.onGround;
    this.thighL.rotation.x = air ? -0.5 : swing;
    this.thighR.rotation.x = air ? 0.35 : -swing;
    this.shinL.rotation.x = air ? 0.9 : Math.max(0, -swing) * 0.8;
    this.shinR.rotation.x = air ? 0.6 : Math.max(0, swing) * 0.8;

    // 手臂
    this.armL.rotation.x = running ? -swing * 0.9 : Math.sin(p.animT * 2.2) * 0.06;
    if (!p.hasStaff) {
      // 空手（石猴）出拳
      const ap = p.attackT > 0 ? 1 - p.attackT / Math.max(0.01, p.attackDur) : -1;
      this.armR.rotation.x = ap >= 0 ? 0 : (running ? swing * 0.9 : 0);
      this.armR.rotation.z = ap >= 0 ? -0.9 - Math.sin(ap * Math.PI) * 0.9 : 0;
      this.forearmR.rotation.z = 0;
      this.staff.visible = false;
    } else {
      this.staff.visible = true;
      const ap = p.attackT > 0 ? 1 - p.attackT / Math.max(0.01, p.attackDur) : -1;
      if (ap >= 0) {
        // 挥棒：从后上方扫到前下方
        const ang = -1.55 + (0.36 + 1.55) * Math.min(1, ap / 0.55);
        this.armR.rotation.x = 0;
        this.armR.rotation.z = -0.5;
        this.forearmR.rotation.z = -ang;
      } else {
        this.armR.rotation.x = running ? swing * 0.9 : 0;
        this.armR.rotation.z = 0.35;
        this.forearmR.rotation.z = 0.25;
      }
    }

    // 尾巴摆动
    this.tail.rotation.x = Math.sin(p.animT * 4) * 0.25;
    this.tail.rotation.z = Math.sin(p.animT * 3) * 0.15;

    // 眨眼（简单缩放眼睛）
    const blinkK = p.blink > 0 ? 0.15 : 1;
    for (const m of this.eyeMeshes) m.scale.y = blinkK;

    // 护甲显隐
    this.armorGroup.visible = !!p.armor;

    // 受伤闪红 / 无敌闪烁
    const flash = p.hurtT > 0 || p.dead;
    for (const m of this.furMats) {
      m.emissive.setHex(flash ? 0x661111 : 0x000000);
      m.emissiveIntensity = flash ? 0.8 : 0;
    }
    g.visible = !(p.invuln > 0 && !p.dead && Math.floor(p.animT * 18) % 2 === 0);
  }

  dispose() {
    this.group.traverse((o: any) => {
      if (o.geometry) o.geometry.dispose?.();
    });
  }
}
