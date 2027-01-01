import * as THREE from 'three';
import { paletteOf } from './theme';
import { buildDeco, buildGoal, buildNpc } from './entities3d';
import { MonkeyModel } from './MonkeyModel';

/* ============================================================
   Story3D —— 序幕 / 结局幕的 3D 立体布景（每个 scene 名字搭一个 diorama）
   原点：地面 y=0，画面 32×18 单位；返回 Group，由 Renderer3D 放进场景
   ============================================================ */

const std = (c: number, o: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, ...o });

function mesh(geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(geo, m);
  o.position.set(x, y, z);
  o.castShadow = true;
  return o;
}

function mountain(g: THREE.Group, x: number, z: number, w: number, h: number, color: number) {
  const m = mesh(new THREE.ConeGeometry(w, h, 7, 1), std(color), x, h / 2, z);
  g.add(m);
  return m;
}

function monkey(g: THREE.Group, x: number, y: number, z: number, scale = 1, opts: any = {}) {
  const m = new MonkeyModel();
  m.group.scale.setScalar(scale);
  m.group.position.set(x, y, z);
  if (opts.rotY) m.group.rotation.y = opts.rotY;
  g.add(m.group);
  m.update({
    x: 0, y: 0, facing: 1, animT: 0, runPhase: 0, onGround: true, vx: 0, vy: 0,
    attackT: 0, attackDur: 0.3, flipT: 0, hurtT: 0, invuln: 0, dead: false, blink: 0,
    hasStaff: !!opts.staff, armor: !!opts.armor,
  });
  return m;
}

function waterPlane(g: THREE.Group, color: number, y = 0.02, z = 8) {
  const w = mesh(
    new THREE.PlaneGeometry(200, 80),
    new THREE.MeshStandardMaterial({ color, transparent: true, opacity: 0.82, roughness: 0.35, metalness: 0.1 }),
    0, y, -z,
  );
  w.rotation.x = -Math.PI / 2;
  g.add(w);
  return w;
}

function starField(g: THREE.Group, n: number, z: number, color: number) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 40;
    pos[i * 3 + 1] = 4 + Math.random() * 19;
    pos[i * 3 + 2] = z - Math.random() * 8;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size: 0.16, sizeAttenuation: true, transparent: true, opacity: 0.9 }));
  g.add(pts);
  return pts;
}

function waterfall(g: THREE.Group, x: number, z: number, h = 9) {
  const f = mesh(
    new THREE.PlaneGeometry(3.4, h, 4, 12),
    new THREE.MeshBasicMaterial({ color: 0xcfeeff, transparent: true, opacity: 0.62, side: THREE.DoubleSide, depthWrite: false }),
    x, h / 2, z,
  );
  g.add(f);
  return f;
}

/** 搭一个场景布景（group 坐标已对齐 32×18 画面，地面 y≈0） */
export function buildScene(scene: string, theme: string): { group: THREE.Group; animate?: (t: number) => void } {
  const pal = paletteOf(theme);
  const g = new THREE.Group();
  let animate: ((t: number) => void) | undefined;

  switch (scene) {
    case 'chaos': {
      g.add(mesh(new THREE.PlaneGeometry(260, 140), std(0x08060f), 0, 8, -34));
      const stars = starField(g, 120, -26, 0xb9a8ff);
      const blobs: THREE.Mesh[] = [];
      for (let i = 0; i < 9; i++) {
        const b = mesh(new THREE.SphereGeometry(2 + (i % 3), 10, 8), new THREE.MeshStandardMaterial({
          color: i % 2 ? 0x2a2050 : 0x120c24, transparent: true, opacity: 0.5, roughness: 1,
        }), -14 + i * 3.6, 4 + (i % 4) * 2.4, -6 - (i % 3) * 3);
        g.add(b);
        blobs.push(b);
      }
      animate = (t) => {
        blobs.forEach((b, i) => {
          b.position.x += Math.sin(t * 0.25 + i) * 0.004;
          b.position.y += Math.cos(t * 0.2 + i * 1.7) * 0.004;
          b.rotation.y = t * 0.1 * (i % 2 ? 1 : -1);
        });
        stars.rotation.z = t * 0.01;
      };
      break;
    }
    case 'split': {
      g.add(mesh(new THREE.PlaneGeometry(260, 80), new THREE.MeshBasicMaterial({ color: 0x2b3f6b, transparent: true, opacity: 0.85 }), 0, 34, -30));
      g.add(mesh(new THREE.CircleGeometry(0.9, 24), new THREE.MeshBasicMaterial({ color: 0xfff2c8 }), 0, 15.5, -20));
      // 开天光柱
      const beam = mesh(new THREE.ConeGeometry(5.5, 20, 20, 1, true), new THREE.MeshBasicMaterial({
        color: 0xffe9b0, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false,
      }), 0, 10, -10);
      g.add(beam);
      mountain(g, -11, -6, 5, 5, 0x3c2a1c);
      mountain(g, -5.5, -6, 3.6, 3.2, pal.earthDark ? parseInt(pal.earthDark.slice(1), 16) : 0x6b4529);
      mountain(g, 6, -6, 4.4, 4, 0x3c2a1c);
      mountain(g, 12, -6, 5.4, 5.4, 0x4b3120);
      g.add(mesh(new THREE.CylinderGeometry(30, 30, 0.6, 24), std(0x35271a), 0, -0.3, -4));
      animate = (t) => { beam.rotation.y = t * 0.3; };
      break;
    }
    case 'fourlands': {
      const sea = waterPlane(g, 0x2f7fc4, -0.2, 6);
      g.add(mesh(new THREE.CylinderGeometry(90, 90, 0.4, 32), std(0x2f7fc4), 0, 0.2, 2));
      const isles: [number, number, number][] = [[-11, 3, 1.1], [-3, 5.2, 0.9], [6, 3.6, 1.2], [13, 5.4, 0.85]];
      isles.forEach(([x, h, s], i) => {
        mountain(g, x, 0, 3.4 * s, 2.4 * h, i % 2 ? 0x4f8f56 : 0x5aa05c);
        mountain(g, x + 0.8, -1, 2 * s, 1.4 * h, 0x3d7a48);
      });
      animate = () => { sea.position.z += 0; };
      break;
    }
    case 'huaguo':
    case 'birth': {
      g.add(mesh(new THREE.CylinderGeometry(90, 90, 0.5, 32), std(0x4e7a45), 0, -0.25, -2));
      mountain(g, -10, -8, 7, 7, 0x5b8a63);
      mountain(g, 1, -9, 8, 9, 0x4d7c57);
      mountain(g, 12, -8, 7, 7.5, 0x57875f);
      if (scene === 'huaguo') {
        // 山顶仙石 + 古塔
        const stone = mesh(new THREE.DodecahedronGeometry(1.1, 0), std(0x9aa3ad, { roughness: 0.5 }), 0, 11.4, 0);
        stone.scale.set(1, 1.5, 1);
        g.add(stone);
        const tower = new THREE.Group();
        for (let i = 0; i < 4; i++) {
          tower.add(mesh(new THREE.CylinderGeometry(0.9 - i * 0.16, 1 - i * 0.16, 0.8, 8), std(0x9b6b4a), 0, i * 1.1, 0));
          tower.add(mesh(new THREE.ConeGeometry(1.12 - i * 0.16, 0.5, 8), std(0x5b3f2a), 0, i * 1.1 + 0.65, 0));
        }
        tower.position.set(-9, 6, 2);
        g.add(tower);
      } else {
        // 石裂猴出
        const s1 = mesh(new THREE.DodecahedronGeometry(1.5, 0), std(0x9aa3ad, { roughness: 0.5 }), -1.4, 1.3, 1);
        const s2 = mesh(new THREE.DodecahedronGeometry(1.4, 0), std(0x8b95a0, { roughness: 0.5 }), 1.5, 1.2, 1);
        s1.scale.set(0.8, 1.4, 1); s2.scale.set(0.8, 1.4, 1);
        s1.rotation.z = 0.25; s2.rotation.z = -0.32;
        g.add(s1, s2);
        const glow = mesh(new THREE.SphereGeometry(1.1, 16, 12), new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: 0.75 }), 0, 1.5, 0);
        g.add(glow);
        monkey(g, 0, 0, 2.2, 1.5, {});
        animate = (t) => { glow.scale.setScalar(1 + Math.sin(t * 2) * 0.12); };
      }
      break;
    }
    case 'troop':
    case 'waterfall':
    case 'leap': {
      g.add(mesh(new THREE.CylinderGeometry(90, 90, 0.5, 32), std(0x4e7a45), 0, -0.25, -2));
      mountain(g, -12, -9, 8, 8, 0x5b8a63);
      mountain(g, 10, -9, 8, 9, 0x4d7c57);
      // 水帘洞岩壁
      const rockWall = mesh(new THREE.BoxGeometry(7, 11, 2), std(0x6f6253), 8, 5.5, -1);
      g.add(rockWall);
      const fall = waterfall(g, 8, 0.4, 9);
      const cave = mesh(new THREE.CircleGeometry(1.9, 22), new THREE.MeshBasicMaterial({ color: 0xffe8a8 }), 8, 3.2, 0.55);
      g.add(cave);
      const kids = [-6, -4.4, -2.8];
      kids.forEach((x, i) => {
        const k = buildNpc('kid');
        k.position.set(x, 0, 2 + (i % 2) * 0.6);
        k.scale.setScalar(1.15);
        g.add(k);
      });
      const elder = buildNpc('elder');
      elder.position.set(-7.4, 0, 1.2);
      g.add(elder);
      if (scene === 'leap') {
        const m = monkey(g, 0, 1.8, 2.4, 1.3, {});
        animate = (t) => {
          const k = (t * 0.25) % 1;
          m.group.position.x = -1 + k * 8;
          m.group.position.y = 2.5 + Math.sin(k * Math.PI) * 5.5;
          m.group.rotation.z = -k * 0.9;
        };
      } else {
        monkey(g, 0.4, 0, 2.6, 1.25, {});
      }
      break;
    }
    case 'caveInside': {
      g.add(mesh(new THREE.PlaneGeometry(200, 100), std(0x241a10), 0, 8, -8));
      const arch = mesh(new THREE.TorusGeometry(6.5, 1.2, 10, 24, Math.PI), std(0x4a3b2a), 0, 0, -2);
      g.add(arch);
      const glow = mesh(new THREE.CircleGeometry(5.5, 30), new THREE.MeshBasicMaterial({ color: 0xffe9b0, transparent: true, opacity: 0.9 }), 0, 0.2, -3);
      g.add(glow);
      // 宝座
      g.add(mesh(new THREE.BoxGeometry(3.4, 0.8, 2), std(0x6a4a2a), 0, 0.4, 1));
      g.add(mesh(new THREE.BoxGeometry(0.6, 2.4, 1.6), std(0x6a4a2a), -1.5, 1.2, 1));
      g.add(mesh(new THREE.BoxGeometry(0.6, 2.4, 1.6), std(0x6a4a2a), 1.5, 1.2, 1));
      monkey(g, 0, 0.8, 1.4, 1.9, { armor: true, staff: true });
      for (let i = 0; i < 6; i++) {
        const k = buildNpc('kid');
        k.position.set(-11 + i * 4.4, 0, 3);
        g.add(k);
      }
      animate = (t) => { glow.material.opacity = 0.75 + Math.sin(t * 1.6) * 0.12; };
      break;
    }
    case 'fear': {
      const sky = mesh(new THREE.PlaneGeometry(260, 140), std(0x1b2233), 0, 8, -30);
      g.add(sky);
      g.add(mesh(new THREE.CylinderGeometry(90, 90, 0.5, 32), std(0x4e7a45), 0, -0.25, -2));
      mountain(g, -11, -8, 7, 7, 0x3e6a52);
      mountain(g, 11, -8, 7, 8, 0x3e6a52);
      monkey(g, -3, 0, 2.4, 1.5, {});
      const elder = buildNpc('elder');
      elder.position.set(1.6, 0, 2.4);
      elder.scale.setScalar(1.3);
      g.add(elder);
      const cloud = mesh(new THREE.SphereGeometry(3.2, 12, 10), new THREE.MeshStandardMaterial({ color: 0x3a4358, transparent: true, opacity: 0.85 }), 0, 12, -4);
      cloud.scale.set(2.2, 0.6, 1);
      g.add(cloud);
      animate = (t) => { cloud.position.x = Math.sin(t * 0.3) * 2; };
      break;
    }
    case 'raft':
    case 'launch':
    case 'voyage':
    case 'sea':
    case 'landfall': {
      waterPlane(g, 0x2f7fc4, -0.1, 4);
      g.add(mesh(new THREE.CylinderGeometry(90, 90, 0.3, 32), std(0x2f7fc4, { transparent: true, opacity: 0.9 }), 0, -0.15, 0));
      // 木筏
      const raft = new THREE.Group();
      for (let i = 0; i < 6; i++) {
        const log = mesh(new THREE.CylinderGeometry(0.22, 0.22, 3.2, 8), std(0x9a6b3c), 0, 0.2, (i - 2.5) * 0.42);
        log.rotation.z = Math.PI / 2;
        raft.add(log);
      }
      raft.position.set(0, 0.1, 2);
      g.add(raft);
      const m = monkey(g, 0, 0.35, 2, 1.35, { staff: true });
      m.group.position.set(0, 0.4, 2);
      if (scene === 'launch' || scene === 'raft') {
        const k1 = buildNpc('kid'); k1.position.set(-3.4, 0, 1); g.add(k1);
        const k2 = buildNpc('kid'); k2.position.set(3.4, 0, 1); g.add(k2);
      }
      if (scene === 'landfall') {
        mountain(g, 11, -8, 6, 7, 0x4a7a55);
      }
      animate = (t) => {
        raft.position.y = 0.1 + Math.sin(t * 1.4) * 0.12;
        m.group.position.y = 0.4 + Math.sin(t * 1.4) * 0.12;
        raft.rotation.z = Math.sin(t * 1.1) * 0.04;
      };
      break;
    }
    case 'humanrealm':
    case 'woodcutter':
    case 'naming':
    case 'learn': {
      g.add(mesh(new THREE.CylinderGeometry(90, 90, 0.5, 32), std(0x6a7a4a), 0, -0.25, -2));
      mountain(g, -13, -9, 8, 8, 0x4d7c57);
      mountain(g, 13, -9, 8, 9, 0x5b8a63);
      // 屋子
      for (const [x, s] of [[-5, 1], [4.5, 1.15], [11, 0.9]] as [number, number][]) {
        const house = new THREE.Group();
        house.add(mesh(new THREE.BoxGeometry(3.4 * s, 2.2 * s, 2.4 * s), std(0xd8c7a8), 0, 1.1 * s, 0));
        house.add(mesh(new THREE.ConeGeometry(2.8 * s, 1.5 * s, 4), std(0x7a4a3a), 0, 2.95 * s, 0).rotateY(Math.PI / 4));
        house.add(mesh(new THREE.BoxGeometry(0.9 * s, 1.3 * s, 0.2), std(0x4a3020), 0, 0.65 * s, 1.2 * s));
        house.position.set(x, 0, -1);
        g.add(house);
      }
      if (scene === 'learn') {
        // 灵台方寸山 斜月三星洞
        const wall = mesh(new THREE.BoxGeometry(12, 6, 2), std(0x9a8f7a), 0, 3, -6);
        g.add(wall);
        const door = mesh(new THREE.BoxGeometry(2.6, 4, 2.2), std(0x2a1f14), 0, 2, -5.6);
        g.add(door);
        monkey(g, -1, 0, 1.4, 1.6, { armor: true, staff: true });
      } else if (scene === 'naming') {
        monkey(g, -2, 0, 2, 1.4, {});
        const elder = buildNpc('elder'); elder.position.set(1.6, 0, 2); g.add(elder);
      } else if (scene === 'woodcutter') {
        const man = buildNpc('elder'); man.position.set(-1, 0, 2); g.add(man);
        monkey(g, 2.2, 0, 2.2, 1.3, {});
        monkey(g, 3.8, 0, 2.6, 1.2, {});
      } else {
        monkey(g, 0, 0, 2.2, 1.4, {});
      }
      break;
    }
    default: {
      // 兜底：主题山景 + 小猴
      g.add(mesh(new THREE.CylinderGeometry(90, 90, 0.5, 32), std(parseInt(pal.hill.slice(1), 16)), 0, -0.25, -2));
      mountain(g, -11, -8, 8, 7, parseInt(pal.ridges[2].slice(1), 16));
      mountain(g, 10, -8, 8, 8, parseInt(pal.ridges[3].slice(1), 16));
      monkey(g, 0, 0, 2, 1.4, {});
    }
  }
  void buildGoal;
  void buildDeco;
  return { group: g, animate };
}
