import * as THREE from 'three';

/* ============================================================
   entities3d.ts —— 各类实体 / 装饰的 3D 低模工厂
   约定：每个工厂返回 THREE.Group，原点在「实体底部中心」，
   面向 +x；动画状态通过 group.userData 暴露给 render 循环。
   ============================================================ */

const gold = (c = 0xffd24a, m = 0.65) =>
  new THREE.MeshStandardMaterial({ color: c, metalness: m, roughness: 0.32 });
const std = (c: number, o: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  new THREE.MeshStandardMaterial({ color: c, roughness: 0.82, ...o });

function mesh(geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(geo, m);
  o.position.set(x, y, z);
  o.castShadow = true;
  return o;
}

/* ---------------- 小妖（walker）：绿皮小怪 ---------------- */
export function buildWalker() {
  const g = new THREE.Group();
  const skin = std(0x5fae3a);
  const skinD = std(0x3f7d27);
  const body = mesh(new THREE.SphereGeometry(0.3, 14, 10), skin, 0, 0.3, 0);
  body.scale.set(0.95, 1.05, 0.9);
  g.add(body);
  { const mm = mesh(new THREE.SphereGeometry(0.2, 12, 10), std(0xb6e08a), 0.08, 0.26, 0); mm.scale.set(0.85, 0.9, 0.75); g.add(mm); }
  const eyeW = std(0xffffff), eyeB = std(0x1a1208);
  for (const s of [-1, 1]) {
    g.add(mesh(new THREE.SphereGeometry(0.07, 10, 8), eyeW, 0.24, 0.42, s * 0.1));
    g.add(mesh(new THREE.SphereGeometry(0.032, 8, 8), eyeB, 0.29, 0.43, s * 0.1));
    const horn = mesh(new THREE.ConeGeometry(0.06, 0.2, 6), skinD, 0.08, 0.62, s * 0.16);
    horn.rotation.z = -0.2;
    g.add(horn);
    g.add(mesh(new THREE.SphereGeometry(0.06, 8, 8), skinD, 0.02, 0.12, s * 0.18));
  }
  g.userData.kind = 'walker';
  return g;
}

/* ---------------- 蝙蝠精（flyer） ---------------- */
export function buildFlyer() {
  const g = new THREE.Group();
  const body = mesh(new THREE.SphereGeometry(0.22, 12, 10), std(0x6b4a9c), 0, 0.2, 0);
  body.scale.set(1.1, 0.95, 0.9);
  g.add(body);
  for (const s of [-1, 1]) {
    g.add(mesh(new THREE.SphereGeometry(0.055, 8, 8), std(0xffe066, { emissive: 0xffc93c, emissiveIntensity: 0.7 }), 0.18, 0.26, s * 0.08));
    const wing = new THREE.Group();
    wing.position.set(0, 0.26, s * 0.18);
    const w = mesh(new THREE.BoxGeometry(0.5, 0.05, 0.34), std(0x4b2f78), -0.25, 0, s * 0.16);
    w.rotation.x = s * 0.2;
    wing.add(w);
    g.add(wing);
    wing.userData.side = s;
    if (s < 0) g.userData.wingL = wing; else g.userData.wingR = wing;
  }
  g.add(mesh(new THREE.ConeGeometry(0.05, 0.16, 5), std(0x4b2f78), -0.1, 0.42, 0.1));
  g.add(mesh(new THREE.ConeGeometry(0.05, 0.16, 5), std(0x4b2f78), -0.1, 0.42, -0.1));
  g.userData.kind = 'flyer';
  return g;
}

/* ---------------- 仙桃 / 灵石 / 仙露 ---------------- */
export function buildPickup(kind: string) {
  const g = new THREE.Group();
  if (kind === 'peach') {
    const p = mesh(new THREE.SphereGeometry(0.2, 14, 12), std(0xff9aa8, { roughness: 0.5 }), 0, 0.24, 0);
    p.scale.set(1, 1.05, 1);
    g.add(p);
    const tip = mesh(new THREE.ConeGeometry(0.1, 0.16, 10), std(0xffc0c8, { roughness: 0.5 }), 0, 0.44, 0);
    g.add(tip);
    const leaf = mesh(new THREE.SphereGeometry(0.1, 8, 6), std(0x58b845), -0.05, 0.5, 0.1);
    leaf.scale.set(1.4, 0.25, 0.6);
    leaf.rotation.z = 0.5;
    g.add(leaf);
  } else if (kind === 'jade') {
    const o = mesh(new THREE.OctahedronGeometry(0.2, 0), std(0x59e6d6, {
      metalness: 0.3, roughness: 0.2, emissive: 0x1ab6a8, emissiveIntensity: 0.55,
    }), 0, 0.28, 0);
    o.scale.set(0.85, 1.25, 0.85);
    g.add(o);
    g.userData.spin = o;
  } else {
    // 仙露：红心
    const s = new THREE.Shape();
    s.moveTo(0, 0.12);
    s.bezierCurveTo(0, 0.32, 0.3, 0.32, 0.3, 0.08);
    s.bezierCurveTo(0.3, -0.08, 0.1, -0.18, 0, -0.32);
    s.bezierCurveTo(-0.1, -0.18, -0.3, -0.08, -0.3, 0.08);
    s.bezierCurveTo(-0.3, 0.32, 0, 0.32, 0, 0.12);
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 8 });
    geo.center();
    const heart = mesh(geo, std(0xff4d6d, { emissive: 0x9b1230, emissiveIntensity: 0.4 }), 0, 0.3, 0);
    g.add(heart);
  }
  g.userData.kind = 'pickup';
  return g;
}

/* ---------------- 木箱 ---------------- */
export function buildCrate() {
  const g = new THREE.Group();
  const wood = std(0xb07a3e), edge = std(0x7a4f22);
  g.add(mesh(new THREE.BoxGeometry(0.86, 0.86, 0.86), wood, 0, 0.43, 0));
  // 木条边
  for (const t of [-0.36, 0.36]) {
    g.add(mesh(new THREE.BoxGeometry(0.9, 0.09, 0.9), edge, 0, 0.43 + t, 0));
  }
  g.add(mesh(new THREE.BoxGeometry(0.09, 0.9, 0.9), edge, 0, 0.43, 0));
  g.userData.kind = 'crate';
  return g;
}

/* ---------------- 存档点：旗杆 + 旗 ---------------- */
export function buildCheckpoint() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.035, 0.045, 1.7, 6), std(0x7c5a34), 0, 0.85, 0));
  const flag = mesh(new THREE.PlaneGeometry(0.62, 0.38, 6, 1), std(0xb9a48a, { side: THREE.DoubleSide }), 0.34, 1.42, 0);
  flag.material = (flag.material as THREE.MeshStandardMaterial).clone();
  g.add(flag);
  g.add(mesh(new THREE.SphereGeometry(0.06, 8, 8), gold(), 0, 1.74, 0));
  g.userData.flag = flag;
  g.userData.kind = 'checkpoint';
  return g;
}

/* ---------------- 终点：水帘洞 ---------------- */
export function buildGoal() {
  const g = new THREE.Group();
  const rock = std(0x6f6253), rockD = std(0x4e4539);
  // 洞门拱
  const arch = mesh(new THREE.TorusGeometry(1.25, 0.28, 10, 20, Math.PI), rock, 0, 1.3, 0);
  g.add(arch);
  for (const s of [-1, 1]) {
    g.add(mesh(new THREE.CylinderGeometry(0.28, 0.34, 1.5, 8), rockD, s * 1.25, 0.75, 0));
  }
  // 洞内发光
  const glow = mesh(new THREE.CircleGeometry(1.05, 24), new THREE.MeshBasicMaterial({ color: 0xffe6a8, transparent: true, opacity: 0.85 }), 0, 1.2, -0.2);
  g.add(glow);
  // 水帘
  const fall = mesh(
    new THREE.PlaneGeometry(2.2, 2.6, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xcfeeff, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }),
    0, 1.35, 0.35,
  );
  g.add(fall);
  // 顶部山石
  g.add(mesh(new THREE.DodecahedronGeometry(1.6, 0), rockD, 0, 3.0, -0.4));
  g.userData.fall = fall;
  g.userData.kind = 'goal';
  return g;
}

/* ---------------- 路牌 ---------------- */
export function buildSign(text: string, lang: 'zh' | 'en') {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.9, 6), std(0x7a5230), 0, 0.45, 0));
  const cv = document.createElement('canvas');
  cv.width = 512; cv.height = 288;
  const c = cv.getContext('2d')!;
  c.fillStyle = '#c9a06a'; c.fillRect(0, 0, 512, 288);
  c.strokeStyle = '#6e4a22'; c.lineWidth = 18; c.strokeRect(9, 9, 494, 270);
  c.fillStyle = '#2e1a08';
  c.font = '600 44px "PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif';
  c.textAlign = 'center'; c.textBaseline = 'middle';
  // 简单换行
  const lines: string[] = [];
  let cur = '';
  for (const ch of text) {
    cur += ch;
    if (c.measureText(cur).width > 440) { lines.push(cur); cur = ''; }
  }
  if (cur) lines.push(cur);
  const lh = 54;
  const y0 = 144 - ((lines.length - 1) * lh) / 2;
  lines.slice(0, 4).forEach((l, i) => c.fillText(l, 256, y0 + i * lh));
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  const board = mesh(new THREE.BoxGeometry(0.95, 0.54, 0.06), [
    std(0x8a6134), std(0x8a6134), std(0x8a6134), std(0x8a6134),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }),
    std(0x7a552c),
  ] as any, 0, 1.08, 0);
  g.add(board);
  g.userData.kind = 'sign';
  return g;
}

/* ---------------- NPC：老猴 / 小猴 / 土地公 ---------------- */
export function buildNpc(variant: string) {
  const g = new THREE.Group();
  if (variant === 'elder') {
    const robe = std(0x8b6b45);
    g.add(mesh(new THREE.CylinderGeometry(0.22, 0.32, 0.72, 10), robe, 0, 0.36, 0));
    g.add(mesh(new THREE.SphereGeometry(0.19, 12, 10), std(0xd9b48c), 0, 0.86, 0));
    g.add(mesh(new THREE.SphereGeometry(0.06, 8, 8), std(0x3a2a1a), 0.17, 0.88, 0.07));
    g.add(mesh(new THREE.SphereGeometry(0.06, 8, 8), std(0x3a2a1a), 0.17, 0.88, -0.07));
    const beard = mesh(new THREE.ConeGeometry(0.1, 0.34, 8), std(0xf2f2f2), 0.14, 0.66, 0);
    beard.rotation.x = 0; g.add(beard);
    const staff = mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.25, 6), std(0x7c5a34), 0.3, 0.62, 0);
    staff.rotation.z = 0.08;
    g.add(staff);
    g.userData.kind = 'npc';
  } else if (variant === 'earthgod') {
    g.add(mesh(new THREE.CylinderGeometry(0.24, 0.34, 0.6, 10), std(0x3f7a4a), 0, 0.3, 0));
    g.add(mesh(new THREE.SphereGeometry(0.2, 12, 10), std(0xe7c39c), 0, 0.76, 0));
    g.add(mesh(new THREE.ConeGeometry(0.26, 0.2, 10), std(0xd7b25a), 0, 0.96, 0));
    g.add(mesh(new THREE.ConeGeometry(0.07, 0.3, 8), std(0xf4f4f4), 0.14, 0.58, 0));
    g.userData.kind = 'npc';
  } else {
    // 小猴
    const fur = std(0x9a6634);
    { const mm = mesh(new THREE.SphereGeometry(0.24, 12, 10), fur, 0, 0.46, 0); mm.scale.set(0.9, 1.05, 0.85); g.add(mm); }
    g.add(mesh(new THREE.SphereGeometry(0.19, 12, 10), fur, 0.02, 0.84, 0));
    { const mm = mesh(new THREE.SphereGeometry(0.13, 10, 8), std(0xffdcb5), 0.08, 0.82, 0); mm.scale.set(1, 0.95, 0.9); g.add(mm); }
    for (const s of [-1, 1]) {
      { const mm = mesh(new THREE.SphereGeometry(0.05, 8, 8), std(0xffdcb5), 0.0, 0.88, s * 0.19); mm.scale.set(0.6, 1, 0.5); g.add(mm); }
      g.add(mesh(new THREE.SphereGeometry(0.025, 8, 8), std(0x2a1a0c), 0.18, 0.87, s * 0.07));
    }
    g.add(mesh(new THREE.CapsuleGeometry(0.055, 0.16, 4, 6), fur, 0.02, 0.16, 0.1));
    g.add(mesh(new THREE.CapsuleGeometry(0.055, 0.16, 4, 6), fur, 0.02, 0.16, -0.1));
    g.userData.kind = 'npc';
  }
  return g;
}

/* ---------------- 装饰：树 / 竹 / 石 ---------------- */
export function buildDeco(variant: string, seed = 0.5) {
  const g = new THREE.Group();
  if (variant === 'tree') {
    g.add(mesh(new THREE.CylinderGeometry(0.13, 0.22, 1.5 + seed * 0.5, 8), std(0x6b4a2a), 0, 0.75, 0));
    const leaf1 = std(0x3f9a4a), leaf2 = std(0x56bd5a);
    const spheres: [number, number, number, number, THREE.Material][] = [
      [0, 1.8, 0, 0.78, leaf1],
      [0.42, 1.55, 0.2, 0.56, leaf2],
      [-0.45, 1.62, -0.15, 0.6, leaf2],
      [0.05, 2.28, 0.1, 0.52, leaf2],
    ];
    for (const [x, y, z, r, m] of spheres) g.add(mesh(new THREE.SphereGeometry(r, 12, 10), m, x, y, z));
    // 桃子点缀
    g.add(mesh(new THREE.SphereGeometry(0.09, 8, 8), std(0xff9aa8), 0.5, 1.6, 0.45));
    g.add(mesh(new THREE.SphereGeometry(0.09, 8, 8), std(0xff9aa8), -0.42, 1.4, 0.5));
  } else if (variant === 'bamboo') {
    const stalk = std(0x63b04a), stalkD = std(0x3f8a34);
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 0.28;
      const h = 2.2 + seed * 1.2 - i * 0.25;
      const s = mesh(new THREE.CylinderGeometry(0.06, 0.07, h, 6), i === 1 ? stalk : stalkD, x, h / 2, (i - 1) * 0.12);
      g.add(s);
      for (let k = 0; k < 3; k++) {
        const leaf = mesh(new THREE.SphereGeometry(0.2, 8, 6), stalk, x + 0.14, h - 0.2 - k * 0.42, (i - 1) * 0.12);
        leaf.scale.set(1.5, 0.22, 0.6);
        leaf.rotation.z = 0.45;
        g.add(leaf);
      }
    }
  } else {
    const rock = std(0x8a8578), rockD = std(0x6e6a5f);
    { const mm = mesh(new THREE.DodecahedronGeometry(0.62, 0), rock, 0, 0.45, 0); mm.scale.set(1.15, 0.9, 1); g.add(mm); }
    g.add(mesh(new THREE.DodecahedronGeometry(0.4, 0), rockD, 0.55, 0.28, 0.2));
    g.add(mesh(new THREE.DodecahedronGeometry(0.3, 0), rock, -0.5, 0.2, -0.15));
  }
  g.userData.kind = 'deco';
  return g;
}

/* ---------------- 移动平台（筋斗云） ---------------- */
export function buildMover() {
  const g = new THREE.Group();
  const cloud = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, transparent: true, opacity: 0.95 });
  const parts: [number, number, number, number][] = [
    [0, 0.12, 0, 0.55], [0.7, 0.1, 0.2, 0.42], [-0.7, 0.1, -0.1, 0.45], [0.3, 0.16, -0.3, 0.35], [-0.3, 0.14, 0.3, 0.38],
  ];
  for (const [x, y, z, r] of parts) {
    const m = mesh(new THREE.SphereGeometry(r, 10, 8), cloud, x, y, z);
    m.scale.set(1.25, 0.55, 1);
    m.castShadow = false;
    g.add(m);
  }
  g.userData.kind = 'mover';
  return g;
}
