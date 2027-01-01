import * as THREE from 'three';

/* ============================================================
   MonkeyModel —— 程序化低模 3D 孙悟空（本地坐标：脚底 y=0，面向 +x）
   Q 版比例（总高约 1.75）：头大身小；特征：桃心脸 / 招风耳 / 金箍 /
   虎皮裙 + 护甲 + 凤翅（armor 开关）
   ============================================================ */

const FUR = 0xc8813f;
const FUR_D = 0x9c5f28;
const SKIN = 0xffe0bd;
const SKIN_D = 0xe9b78c;
const GOLD = 0xffd24a;
const RED = 0xd83a3a;
const DARK = 0x2a1a0c;
const WHITE = 0xfdfdf3;
const CLOTH = 0xf2b23a;
const BOOT = 0x3b2a1a;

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
  /** 调试台可调的整体缩放倍率 */
  scaleMul = 1.0;

  constructor() {
    const fur = mat(FUR);
    const furD = mat(FUR_D);
    const skin = mat(SKIN);
    const skinD = mat(SKIN_D);
    const gold = mat(GOLD, { metalness: 0.7, roughness: 0.3 });
    const red = mat(RED, { roughness: 0.62 });
    const white = mat(WHITE, { roughness: 0.4 });
    const dark = mat(DARK, { roughness: 0.35 });
    const cloth = mat(CLOTH, { roughness: 0.9, side: THREE.DoubleSide });
    const boot = mat(BOOT, { roughness: 0.8 });
    this.furMats = [fur, furD, skin, cloth];

    const add = (parent: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => {
      const mesh = new THREE.Mesh(geo, m);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      parent.add(mesh);
      return mesh;
    };

    /* ---------------- 躯干 ---------------- */
    const torso = add(this.body, new THREE.SphereGeometry(0.3, 20, 16), fur, 0, 0.92, 0);
    torso.scale.set(0.92, 1.08, 0.84);
    // 肚皮浅色
    add(this.body, new THREE.SphereGeometry(0.2, 16, 12), skin, 0.17, 0.86, 0).scale.set(0.62, 0.98, 0.72);
    // 脖子
    add(this.body, new THREE.CylinderGeometry(0.1, 0.13, 0.12, 10), fur, 0, 1.16, 0);

    /* ---------------- 头 ---------------- */
    this.head.position.set(0.03, 1.42, 0);
    this.body.add(this.head);
    add(this.head, new THREE.SphereGeometry(0.265, 22, 18), fur);
    // 桃心脸（浅色面罩）
    add(this.head, new THREE.SphereGeometry(0.21, 18, 14), skin, 0.105, -0.015, 0).scale.set(0.82, 0.94, 0.86);
    // 吻部
    add(this.head, new THREE.SphereGeometry(0.115, 14, 12), skin, 0.215, -0.085, 0).scale.set(1.05, 0.82, 0.92);
    // 鼻孔
    for (const s of [-1, 1]) add(this.head, new THREE.SphereGeometry(0.014, 8, 8), dark, 0.305, -0.062, s * 0.028);
    // 嘴
    add(this.head, new THREE.SphereGeometry(0.05, 10, 8), dark, 0.275, -0.135, 0).scale.set(0.45, 0.2, 1.5);
    // 眉毛
    for (const s of [-1, 1]) {
      const brow = add(this.head, new THREE.SphereGeometry(0.06, 10, 8), furD, 0.215, 0.10, s * 0.105);
      brow.scale.set(0.7, 0.32, 1.25);
      brow.rotation.x = s * 0.25;
    }
    // 眼睛（眼白 + 瞳孔 + 高光）
    for (const s of [-1, 1]) {
      const w = add(this.head, new THREE.SphereGeometry(0.062, 12, 10), white, 0.19, 0.02, s * 0.1);
      w.scale.set(0.85, 1.0, 0.92);
      const p = add(this.head, new THREE.SphereGeometry(0.034, 10, 8), dark, 0.235, 0.018, s * 0.1);
      const hl = add(this.head, new THREE.SphereGeometry(0.013, 8, 8), white, 0.262, 0.045, s * 0.092);
      this.eyeMeshes.push(w, p, hl);
    }
    // 招风耳
    for (const s of [-1, 1]) {
      add(this.head, new THREE.SphereGeometry(0.085, 12, 10), skin, 0.0, 0.0, s * 0.265).scale.set(0.5, 1.0, 0.85);
      add(this.head, new THREE.SphereGeometry(0.05, 10, 8), skinD, 0.02, 0.0, s * 0.275).scale.set(0.35, 0.85, 0.6);
    }
    // 顶毛（三撮）
    for (const [dx, dy, rz] of [[-0.03, 0.26, -0.35], [0.06, 0.29, 0.15], [-0.1, 0.27, -0.75]]) {
      const t = add(this.head, new THREE.ConeGeometry(0.055, 0.2, 6), furD, dx, dy, 0);
      t.rotation.z = rz;
    }
    // 金箍（常驻：紧箍）
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.028, 8, 26), gold);
    band.rotation.x = Math.PI / 2;
    band.position.set(0, 0.105, 0);
    band.castShadow = true;
    this.head.add(band);
    // 金箍正面的小卷云
    const curl = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), gold);
    curl.position.set(0.235, 0.12, 0);
    curl.scale.set(0.5, 1.1, 1.2);
    this.head.add(curl);

    /* ---------------- 护甲（armor 开关）：胸甲 / 肩甲 / 虎皮裙 / 凤翅 ---------------- */
    const plate = add(this.armorGroup, new THREE.SphereGeometry(0.3, 18, 14), gold, 0.03, 0.96, 0);
    plate.scale.set(0.9, 0.86, 0.88);
    add(this.armorGroup, new THREE.SphereGeometry(0.085, 12, 10), red, 0.27, 1.0, 0).scale.set(0.45, 1, 1);
    for (const s of [-1, 1]) {
      add(this.armorGroup, new THREE.SphereGeometry(0.135, 12, 10), gold, 0.02, 1.1, s * 0.33).scale.set(1.0, 0.78, 0.95);
      add(this.armorGroup, new THREE.SphereGeometry(0.05, 8, 8), red, 0.02, 1.2, s * 0.33);
    }
    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.045, 8, 24), gold);
    belt.rotation.x = Math.PI / 2;
    belt.position.set(0, 0.74, 0);
    belt.castShadow = true;
    this.armorGroup.add(belt);
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.4, 0.3, 14, 1, true), cloth);
    skirt.position.set(0, 0.6, 0);
    skirt.castShadow = true;
    this.armorGroup.add(skirt);
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const stripe = add(this.armorGroup, new THREE.BoxGeometry(0.02, 0.2, 0.07), dark,
        Math.sin(a) * 0.355, 0.58, Math.cos(a) * 0.355);
      stripe.rotation.y = a;
      stripe.rotation.x = Math.sin(a) * 0.22;
    }
    // 凤翅（两根长翎）
    for (const s of [-1, 1]) {
      const f = add(this.armorGroup, new THREE.ConeGeometry(0.035, 0.95, 6), gold, 0.02, 1.84, s * 0.14);
      f.rotation.z = 0.62;
      f.rotation.x = -s * 0.22;
      add(this.armorGroup, new THREE.SphereGeometry(0.045, 8, 8), red, -0.19, 2.16, s * 0.25);
    }
    this.body.add(this.armorGroup);
    this.armorGroup.visible = false;

    /* ---------------- 尾巴（卷成问号） ---------------- */
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.22, 0.82, 0),
      new THREE.Vector3(-0.48, 0.88, 0),
      new THREE.Vector3(-0.62, 1.1, 0),
      new THREE.Vector3(-0.56, 1.34, 0),
      new THREE.Vector3(-0.38, 1.4, 0),
      new THREE.Vector3(-0.3, 1.24, 0),
      new THREE.Vector3(-0.4, 1.14, 0),
    ]);
    this.tail = new THREE.Group();
    this.body.add(this.tail);
    const tailMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, 0.05, 8, false), furD);
    tailMesh.castShadow = true;
    this.tail.add(tailMesh);

    /* ---------------- 腿 ---------------- */
    const mkLeg = (z: number) => {
      const hip = new THREE.Group();
      hip.position.set(0, 0.66, z);
      this.body.add(hip);
      add(hip, new THREE.CapsuleGeometry(0.085, 0.18, 4, 10), fur, 0, -0.13, 0);
      const shin = new THREE.Group();
      shin.position.set(0, -0.27, 0);
      hip.add(shin);
      add(shin, new THREE.CapsuleGeometry(0.07, 0.15, 4, 10), furD, 0, -0.1, 0);
      add(shin, new THREE.CapsuleGeometry(0.08, 0.1, 4, 10), boot, 0.02, -0.23, 0).scale.set(1.05, 0.8, 1.05);
      add(shin, new THREE.SphereGeometry(0.085, 12, 10), boot, 0.09, -0.275, 0).scale.set(1.35, 0.55, 0.95);
      const trim = add(shin, new THREE.TorusGeometry(0.08, 0.018, 6, 12), gold, 0.01, -0.19, 0);
      trim.rotation.x = Math.PI / 2;
      return { hip, shin };
    };
    const l = mkLeg(-0.13);
    const r = mkLeg(0.13);
    this.thighL = l.hip; this.shinL = l.shin;
    this.thighR = r.hip; this.shinR = r.shin;

    /* ---------------- 手臂 ---------------- */
    const mkArm = (z: number) => {
      const sh = new THREE.Group();
      sh.position.set(0.02, 1.05, z);
      this.body.add(sh);
      add(sh, new THREE.CapsuleGeometry(0.065, 0.15, 4, 10), fur, 0, -0.1, 0);
      const fore = new THREE.Group();
      fore.position.set(0, -0.2, 0);
      sh.add(fore);
      add(fore, new THREE.CapsuleGeometry(0.06, 0.13, 4, 10), furD, 0, -0.08, 0);
      add(fore, new THREE.SphereGeometry(0.085, 12, 10), skin, 0.01, -0.19, 0).scale.set(0.95, 1.0, 0.9);
      add(fore, new THREE.SphereGeometry(0.04, 8, 8), skin, 0.07, -0.15, 0);
      return { sh, fore };
    };
    const al = mkArm(-0.3);
    const ar = mkArm(0.3);
    this.armL = al.sh;
    this.armR = ar.sh;
    this.forearmR = ar.fore;

    /* ---------------- 金箍棒（握在右手） ---------------- */
    this.staffPivot.position.set(0.02, -0.19, 0);
    this.forearmR.add(this.staffPivot);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 1.85, 10), gold);
    bar.position.set(0, 0.1, 0);
    bar.castShadow = true;
    this.staffPivot.add(bar);
    for (const yy of [0.98, -0.78]) {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.16, 10), red);
      cap.position.set(0, yy, 0);
      cap.castShadow = true;
      this.staffPivot.add(cap);
    }
    this.staff = this.staffPivot;

    this.group.add(this.body);
  }

  update(p: MonkeyPose) {
    const g = this.group;
    g.scale.setScalar(1.35 * this.scaleMul);
    g.position.set(p.x, p.y, 0.4);
    g.rotation.y = p.facing > 0 ? 0 : Math.PI;

    const speed = Math.abs(p.vx);
    const running = p.onGround && speed > 20;
    const phase = p.runPhase;

    // 身体整体：跑步弹跳 / 落地压缩 / 跳跃拉伸
    let bob = running ? Math.abs(Math.sin(phase)) * 0.085 : Math.sin(p.animT * 2.2) * 0.014;
    let lean = running ? -0.16 : 0;
    let flipRot = 0;
    if (p.flipT > 0) {
      const k = 1 - p.flipT / 0.44;
      flipRot = -k * Math.PI * 2 * p.facing;
    }
    if (!p.onGround && p.flipT <= 0) {
      bob = 0;
      lean = p.vy < 0 ? 0.1 : -0.07;
    }
    this.body.position.y = bob;
    this.body.rotation.z = lean;
    g.rotation.z = flipRot;
    if (p.dead) {
      g.rotation.z = -1.45 * p.facing;
      g.position.y -= 0.05;
    }

    // 腿
    const swing = running ? Math.sin(phase) * 0.9 : 0;
    const air = !p.onGround;
    this.thighL.rotation.x = air ? -0.55 : swing;
    this.thighR.rotation.x = air ? 0.4 : -swing;
    this.shinL.rotation.x = air ? 1.0 : Math.max(0, -swing) * 0.9;
    this.shinR.rotation.x = air ? 0.7 : Math.max(0, swing) * 0.9;

    // 手臂
    this.armL.rotation.x = running ? -swing * 0.95 : Math.sin(p.animT * 2.2) * 0.07;
    this.armL.rotation.z = 0.12;
    if (!p.hasStaff) {
      // 空手（石猴）出拳
      const ap = p.attackT > 0 ? 1 - p.attackT / Math.max(0.01, p.attackDur) : -1;
      this.armR.rotation.x = ap >= 0 ? 0 : (running ? swing * 0.95 : 0);
      this.armR.rotation.z = ap >= 0 ? -0.9 - Math.sin(ap * Math.PI) * 0.9 : -0.12;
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
        this.armR.rotation.x = running ? swing * 0.95 : 0;
        this.armR.rotation.z = 0.35;
        this.forearmR.rotation.z = 0.25;
      }
    }

    // 尾巴摆动
    this.tail.rotation.x = Math.sin(p.animT * 4) * 0.22;
    this.tail.rotation.z = Math.sin(p.animT * 3) * 0.14;

    // 头随呼吸轻微点动
    this.head.rotation.z = Math.sin(p.animT * 2.2) * 0.03 + (running ? 0.06 : 0);

    // 眨眼（缩放眼睛）
    const blinkK = p.blink > 0 ? 0.12 : 1;
    for (const m of this.eyeMeshes) m.scale.y = blinkK;

    // 护甲显隐
    this.armorGroup.visible = !!p.armor;

    // 受伤闪红 / 无敌闪烁
    const flash = p.hurtT > 0 || p.dead;
    for (const m of this.furMats) {
      m.emissive.setHex(flash ? 0x661111 : 0x000000);
      m.emissiveIntensity = flash ? 0.85 : 0;
    }
    g.visible = !(p.invuln > 0 && !p.dead && Math.floor(p.animT * 18) % 2 === 0);
  }

  dispose() {
    this.group.traverse((o: any) => {
      if (o.geometry) o.geometry.dispose?.();
    });
  }
}
