import * as THREE from 'three';
import { CFG } from '../game/config.js';
import { LEVELS, INTROS, OUTROS } from '../game/levels/index.js';
import { paletteOf, Palette } from './theme';
import { MonkeyModel } from './MonkeyModel';
import { buildWalker, buildFlyer, buildPickup, buildCrate, buildCheckpoint, buildGoal, buildSign, buildNpc, buildDeco, buildMover } from './entities3d';
import { buildScene } from './Story3D';

const U = CFG.TILE;           // 32 px = 1 unit
const VIEW_W = CFG.W / U;     // 32
const VIEW_H = CFG.H / U;     // 18
/* 相机：更近的 3/4 俯视 diorama 机位（原 18 单位一屏太远，角色只有 5% 屏高，地形像一堵墙） */
const VIEW_H_VISIBLE = 11;                     // 一屏覆盖的世界高度（地面 4 + 天空 7）
const FOV = 30;
const CAM_DIST = (VIEW_H_VISIBLE / 2) / Math.tan((FOV / 2) * Math.PI / 180); // ≈ 20.5
const CAM_YAW = 26 * Math.PI / 180;            // 向右前方偏转，露出地形顶面/侧面
const CAM_PITCH = 32 * Math.PI / 180;          // 俯视角
const CAM_DIR = new THREE.Vector3(
  Math.cos(CAM_PITCH) * Math.sin(CAM_YAW),
  Math.sin(CAM_PITCH),
  Math.cos(CAM_PITCH) * Math.cos(CAM_YAW),
);
const TILE_DEPTH = 2.6;                        // 地形厚度（z 方向）：让平台是「厚板」而不是一面墙
const GROUND_TOP = 4;                          // 第 14 行草皮顶的高度（18-14）
const wx = (px: number) => px / U;
const wy = (py: number) => VIEW_H - py / U;

function hash(x: number, y: number) {
  let h = (x * 374761393 + y * 668265263) ^ 0x5bf03635;
  h = (h ^ (h >> 13)) * 1274126177;
  return ((h ^ (h >> 16)) >>> 0) / 4294967295;
}

/* ---------------- 天空渐变 shader ---------------- */
const skyVert = /* glsl */`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;
const skyFrag = /* glsl */`
  uniform vec3 top; uniform vec3 mid; uniform vec3 bottom;
  varying vec2 vUv;
  void main() {
    vec3 c = mix(bottom, mid, smoothstep(0.22, 0.40, vUv.y));
    c = mix(c, top, smoothstep(0.40, 0.72, vUv.y));
    gl_FragColor = vec4(c, 1.0);
  }
`;

function makeGlowTexture() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const c = cv.getContext('2d')!;
  const g = c.createRadialGradient(64, 64, 2, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.45)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g; c.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeRidgeGeometry(span: number, baseY: number, amp: number, freqPx: number, seed: number) {
  // 复刻原版远山的正弦叠形（频率按像素定义，这里换算成 units：1 unit = 32 px）
  const shape = new THREE.Shape();
  shape.moveTo(0, -4);
  const step = 0.25;
  for (let x = 0; x <= span; x += step) {
    const wxPx = x * U + seed * 100;
    let h = Math.sin(wxPx * freqPx + seed) * 0.5 + Math.sin(wxPx * freqPx * 2.3 + seed * 1.7) * 0.28 + Math.sin(wxPx * freqPx * 0.51 + seed * 0.6) * 0.6;
    h = (h + 1.38) / 2.76;
    h = Math.pow(Math.max(0, Math.min(1, h)), 1.3);
    shape.lineTo(x, baseY - h * amp);
  }
  shape.lineTo(span, -4);
  shape.closePath();
  return new THREE.ShapeGeometry(shape, 2);
}

interface EntityView {
  group: THREE.Group;
  kind: string;
  meta?: any;
}

export class Renderer3D {
  canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private light: THREE.DirectionalLight;
  private hemi: THREE.HemisphereLight;
  private skyMat: THREE.ShaderMaterial;
  private skyPlane: THREE.Mesh;
  private sunGroup = new THREE.Group();
  private sunMesh: THREE.Mesh;
  private sunGlow: THREE.Sprite;
  private clouds!: THREE.InstancedMesh;
  private cloudData = Array.from({ length: 14 }, (_, i) => ({
    x: i * 6.6 + hash(i, 7) * 5.3,
    y: 8.2 + hash(i, 3) * 4.6,
    s: 0.5 + hash(i, 9) * 0.7,
    sp: 0.12 + hash(i, 11) * 0.28,
    par: 0.18 + hash(i, 13) * 0.12,
    a: 0.5 + hash(i, 17) * 0.35,
  }));
  private ridges: { mesh: THREE.Mesh; par: number }[] = [];

  private worldGroup = new THREE.Group();
  private entityViews = new Map<any, EntityView>();
  private tilesKey = '';
  private lastLevel: any = null;
  private lastGrid: any = null;
  private theme = '';
  private popupSprites: { sp: THREE.Sprite; p: any }[] = [];
  private bubbleEl: HTMLDivElement;

  // 粒子
  private points: THREE.Points;
  private pPos: Float32Array;
  private pCol: Float32Array;
  private readonly PMAX = 512;

  // 场景布景
  private storyGroup: THREE.Group | null = null;
  private storySceneKey = '';
  private storyAnimate: ((t: number) => void) | undefined;

  private viewW = VIEW_W;
  private viewH = VIEW_H;
  private camX = 0;
  private camLookY = 5.0;

  constructor(container: HTMLElement) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.canvas = this.renderer.domElement;
    this.canvas.id = 'game';
    container.appendChild(this.canvas);

    // 相机：透视 + 俯视 3/4 视角（z=0 平面上可见高度 = 18 单位，对应 1024×576 逻辑像素）
    this.camera = new THREE.PerspectiveCamera(FOV, 16 / 9, 0.5, 400);
    this.camera.position.copy(CAM_DIR).multiplyScalar(CAM_DIST).add(new THREE.Vector3(16, 5.0, 0));
    this.camera.lookAt(16, 5.0, 0);

    // 光照
    this.hemi = new THREE.HemisphereLight(0xcfe8ff, 0x4a3a2a, 1.15);
    this.scene.add(this.hemi);
    this.light = new THREE.DirectionalLight(0xfff4dc, 2.1);
    this.light.position.set(10, 22, 18);
    this.light.castShadow = true;
    this.light.shadow.mapSize.set(1024, 1024);
    const sc = this.light.shadow.camera as THREE.OrthographicCamera;
    sc.left = -22; sc.right = 22; sc.top = 20; sc.bottom = -20; sc.near = 1; sc.far = 90;
    this.light.shadow.bias = -0.0008;
    this.scene.add(this.light);
    this.scene.add(this.light.target);

    // 天空
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: {
        top: { value: new THREE.Color('#3f8fd6') },
        mid: { value: new THREE.Color('#8ecdf0') },
        bottom: { value: new THREE.Color('#ffe3bc') },
      },
      vertexShader: skyVert,
      fragmentShader: skyFrag,
      depthWrite: false,
    });
    this.skyPlane = new THREE.Mesh(new THREE.PlaneGeometry(240, 120), this.skyMat);
    this.skyPlane.position.set(0, 5, -90);
    this.scene.add(this.skyPlane);

    // 太阳 + 光晕
    this.sunMesh = new THREE.Mesh(new THREE.CircleGeometry(2.4, 32), new THREE.MeshBasicMaterial({ color: 0xfff6d6 }));
    this.sunGroup.add(this.sunMesh);
    this.sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeGlowTexture(), color: 0xffe9a8, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    this.sunGlow.scale.set(9, 9, 1);
    this.sunGlow.position.z = -0.5;
    this.sunGroup.add(this.sunGlow);
    this.sunGroup.position.set(0, 9, -80);
    this.scene.add(this.sunGroup);

    // 云（InstancedMesh 球团）
    const cloudGeo = new THREE.SphereGeometry(0.5, 10, 8);
    const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.82 });
    this.clouds = new THREE.InstancedMesh(cloudGeo, cloudMat, this.cloudData.length * 4);
    this.clouds.frustumCulled = false;
    this.scene.add(this.clouds);

    // 远山 4 层
    const ridgeSpec: [number, number, number, number, number, number][] = [
      // par, baseY(units), amp(units), freq(per px), seed, z
      [0.10, 7.3, 3.6, 0.0042, 1.0, -70],
      [0.22, 5.4, 3.7, 0.0054, 2.3, -56],
      [0.36, 3.7, 3.3, 0.0068, 3.9, -42],
      [0.56, 1.9, 2.3, 0.0090, 5.1, -28],
    ];
    ridgeSpec.forEach(([par, baseY, amp, freq, seed, z], i) => {
      const geo = makeRidgeGeometry(300, baseY, amp, freq, seed);
      const palette = paletteOf('mountain');
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: palette.ridges[i], fog: false }));
      m.position.set(-20, 0, z);
      m.renderOrder = -10 + i;
      this.scene.add(m);
      this.ridges.push({ mesh: m, par });
    });

    this.worldGroup = new THREE.Group();
    this.scene.add(this.worldGroup);

    // 粒子系统
    this.pPos = new Float32Array(this.PMAX * 3);
    this.pCol = new Float32Array(this.PMAX * 3);
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(this.pPos, 3));
    pg.setAttribute('color', new THREE.BufferAttribute(this.pCol, 3));
    this.points = new THREE.Points(pg, new THREE.PointsMaterial({
      size: 0.16, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false, sizeAttenuation: true,
    }));
    this.points.frustumCulled = false;
    this.scene.add(this.points);

    // NPC 对话气泡（DOM）
    this.bubbleEl = document.createElement('div');
    this.bubbleEl.className = 'bubble hidden';
    container.appendChild(this.bubbleEl);

    this.resize(container.clientWidth || 1024, container.clientHeight || 576);
  }

  resize(w: number, h: number) {
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h, false);
    const aspect = w / Math.max(1, h);
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.viewW = VIEW_H_VISIBLE * aspect;
    this.viewH = VIEW_H_VISIBLE;
  }

  /* ---------------- 主题 / 颜色 ---------------- */
  private applyTheme(theme: string) {
    if (this.theme === theme) return;
    this.theme = theme;
    const p = paletteOf(theme);
    (this.skyMat.uniforms.top.value as THREE.Color).set(p.skyTop);
    (this.skyMat.uniforms.mid.value as THREE.Color).set(p.skyMid);
    (this.skyMat.uniforms.bottom.value as THREE.Color).set(p.skyBottom);
    (this.sunMesh.material as THREE.MeshBasicMaterial).color.set(p.sun);
    (this.sunGlow.material as THREE.SpriteMaterial).color.set(p.sunGlow);
    this.clouds.material.color.set(p.cloud);
    this.ridges.forEach((r, i) => (r.mesh.material as THREE.MeshBasicMaterial).color.set(p.ridges[i]));
    this.hemi.color.set(theme === 'town' ? 0xffd9c0 : theme === 'underwater' ? 0x8fe4ff : 0xcfe8ff);
    this.hemi.groundColor.set(new THREE.Color(p.earth));
    this.light.color.set(theme === 'town' ? 0xffd2a0 : theme === 'underwater' ? 0xbfefff : 0xfff4dc);
    (this.scene.background as any) = new THREE.Color(p.skyBottom);
  }

  /* ---------------- 关卡瓦片 + 实体构建 ---------------- */
  private buildWorld(world: any) {
    // 清理旧视图
    for (const ev of this.entityViews.values()) this.disposeObject(ev.group);
    this.entityViews.clear();
    while (this.worldGroup.children.length) {
      const c: any = this.worldGroup.children.pop();
      this.disposeObject(c);
    }
    this.tilesKey = '';

    const pal = paletteOf(world.theme);
    const grid: string[][] = world.grid;
    const h = grid.length, w = grid[0].length;

    const buckets: Record<string, [number, number][]> = { '#': [], G: [], '=': [], '^': [], '~': [] };
    for (let ty = 0; ty < h; ty++) {
      for (let tx = 0; tx < w; tx++) {
        const c = grid[ty][tx];
        if (c in buckets) buckets[c].push([tx, ty]);
      }
    }

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    const addInstances = (
      geo: THREE.BufferGeometry, mat: THREE.Material, list: [number, number][],
      place: (o: THREE.Object3D, tx: number, ty: number) => void,
      vary = 0.12, cast = true, receive = true,
    ) => {
      if (!list.length) return null;
      const im = new THREE.InstancedMesh(geo, mat, list.length);
      im.castShadow = cast;
      im.receiveShadow = receive;
      list.forEach(([tx, ty], i) => {
        place(dummy, tx, ty);
        dummy.updateMatrix();
        im.setMatrixAt(i, dummy.matrix);
        const k = 1 - vary / 2 + hash(tx, ty) * vary;
        im.setColorAt(i, color.setRGB(k, k, k));
      });
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      this.worldGroup.add(im);
      return im;
    };

    const earthMat = new THREE.MeshStandardMaterial({ color: pal.earth, roughness: 0.95 });
    const grassMat = new THREE.MeshStandardMaterial({ color: pal.grass, roughness: 0.85 });
    const plankMat = new THREE.MeshStandardMaterial({ color: pal.plank, roughness: 0.85 });
    const spikeMat = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.4, metalness: 0.4 });
    const waterMat = new THREE.MeshStandardMaterial({
      color: pal.water, transparent: true, opacity: 0.66, roughness: 0.12, metalness: 0.15, depthWrite: false,
    });

    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const zMid = 0.5 - TILE_DEPTH / 2;   // 前表面贴齐 z=0.5，向后延伸 TILE_DEPTH
    addInstances(boxGeo, earthMat, buckets['#'], (o, tx, ty) => {
      o.position.set(tx + 0.5, VIEW_H - ty - 0.5, zMid);
      o.scale.set(1.01, 1.01, TILE_DEPTH);
      o.rotation.set(0, 0, 0);
    });
    addInstances(boxGeo, earthMat, buckets.G, (o, tx, ty) => {
      o.position.set(tx + 0.5, VIEW_H - ty - 0.5, zMid);
      o.scale.set(1.01, 1.01, TILE_DEPTH);
      o.rotation.set(0, 0, 0);
    });
    addInstances(new THREE.BoxGeometry(1, 0.32, 1), grassMat, buckets.G, (o, tx, ty) => {
      o.position.set(tx + 0.5, VIEW_H - ty - 0.15 + 0.13, zMid);
      o.scale.set(1.04, 1, TILE_DEPTH + 0.1);
      o.rotation.set(0, 0, 0);
    }, 0.16);
    addInstances(new THREE.BoxGeometry(1, 0.2, 1), plankMat, buckets['='], (o, tx, ty) => {
      o.position.set(tx + 0.5, VIEW_H - ty - 0.1, 0.5 - 1.3);
      o.scale.set(1.02, 1, 2.6);
      o.rotation.set(0, 0, 0);
    }, 0.14);
    addInstances(new THREE.ConeGeometry(0.34, 0.62, 4), spikeMat, buckets['^'], (o, tx, ty) => {
      o.position.set(tx + 0.5, VIEW_H - ty - 0.31, 0.2);
      o.rotation.set(0, Math.PI / 4, 0);
    }, 0.05);
    const waterMesh = addInstances(boxGeo, waterMat, buckets['~'], (o, tx, ty) => {
      // 水体填满整格（顶面比草地低 6/32 格），和地形同厚度
      o.position.set(tx + 0.5, VIEW_H - ty - 0.5 - 0.06, zMid);
      o.scale.set(1.01, 1.0, TILE_DEPTH);
      o.rotation.set(0, 0, 0);
    }, 0.05, false, false);
    if (waterMesh) waterMesh.userData.water = true;

    // 底层裙边：把最底下一行往下延伸，免得台地看起来悬空（画面下沿之外看不到底）
    const bottomRow = h - 1;
    const skirtCols: [number, number, string][] = [];
    for (let tx = 0; tx < w; tx++) {
      const c = grid[bottomRow][tx];
      if (c === '#' || c === 'G' || c === '~' || c === '=') skirtCols.push([tx, bottomRow, c]);
    }
    if (skirtCols.length) {
      const skirt = new THREE.InstancedMesh(boxGeo, earthMat, skirtCols.length);
      skirt.receiveShadow = true;
      skirtCols.forEach(([tx, ty, c], i) => {
        dummy.position.set(tx + 0.5, VIEW_H - ty - 1 - 7.0, zMid);
        dummy.scale.set(1.01, 14, TILE_DEPTH);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        skirt.setMatrixAt(i, dummy.matrix);
        const k = 0.78 + hash(tx, 91) * 0.14;
        skirt.setColorAt(i, color.setRGB(k, k, k));
      });
      skirt.instanceMatrix.needsUpdate = true;
      if (skirt.instanceColor) skirt.instanceColor.needsUpdate = true;
      this.worldGroup.add(skirt);
    }

    // 背景装饰层（远处的山丘/树影）：每关随机一排剪影，增加 3D 纵深
    const silhouetteMat = new THREE.MeshBasicMaterial({ color: pal.hill });
    for (let i = 0; i < 26; i++) {
      const x = (i / 26) * 200 - 20 + hash(i, 5) * 4;
      const hh = 3 + hash(i, 9) * 4;
      const cone = new THREE.Mesh(new THREE.ConeGeometry(2.2 + hash(i, 3) * 1.6, hh, 5), silhouetteMat);
      cone.position.set(x, hh / 2 - 0.4, -22 - hash(i, 11) * 10);
      this.worldGroup.add(cone);
    }

    this.worldGroup.userData.pal = pal;
  }

  private disposeObject(o: THREE.Object3D) {
    o.traverse((c: any) => {
      if (c.geometry) c.geometry.dispose?.();
      if (c.material) {
        const mats = Array.isArray(c.material) ? c.material : [c.material];
        for (const m of mats) {
          if (m.map) m.map.dispose?.();
          m.dispose?.();
        }
      }
    });
    o.parent?.remove(o);
  }

  /* ---------------- 实体视图 ---------------- */
  private viewFor(e: any, lang: 'zh' | 'en', theme: string): EntityView {
    let v = this.entityViews.get(e);
    if (v) return v;
    const pal = paletteOf(theme);
    let group: THREE.Group;
    switch (e.kind) {
      case 'walker': group = buildWalker(); break;
      case 'flyer': group = buildFlyer(); break;
      case 'peach': case 'jade': case 'heart': group = buildPickup(e.kind); break;
      case 'crate': group = buildCrate(); break;
      case 'checkpoint': group = buildCheckpoint(); break;
      case 'goal': group = buildGoal(); break;
      case 'sign': {
        const txt = typeof e.text === 'string' ? e.text : (e.text && (e.text[lang] || e.text.zh)) || '';
        group = buildSign(txt, lang);
        break;
      }
      case 'npc': group = buildNpc(e.variant); break;
      case 'deco': group = buildDeco(e.variant, e.seed ?? 0.5); break;
      case 'mover': group = buildMover(); break;
      default: group = new THREE.Group();
    }
    void pal;
    v = { kind: e.kind, group };
    this.entityViews.set(e, v);
    this.worldGroup.add(group);
    return v;
  }

  private syncEntities(game: any, lang: 'zh' | 'en', t: number) {
    const world = game.world;
    const alive = new Set<any>();
    const push = (e: any) => {
      alive.add(e);
      const v = this.viewFor(e, lang, world.theme);
      this.placeEntity(e, v, t, world);
    };
    for (const e of world.entities) push(e);
    for (const m of world.movers) push(m);

    // 清掉已经失效的视图（收集物/被杀的小妖/打碎的箱子）
    for (const [e, v] of this.entityViews) {
      if (!alive.has(e)) {
        this.disposeObject(v.group);
        this.entityViews.delete(e);
      }
    }
  }

  private placeEntity(e: any, v: EntityView, t: number, world: any) {
    const g = v.group;
    const T = U;
    const bx = (e.x + (e.w || 0) / 2) / T;         // 底部中心
    let by: number;
    let dead = false;

    if (e.kind === 'mover') {
      // 平台：实体顶部 y + 高 14px
      g.position.set(e.x / T + e.w / T / 2, wy(e.y + 0.4), 0.15);
      g.scale.set(e.w / T / 3.4, 1, 1);
      return;
    }
    if (e.kind === 'sign') {
      g.position.set(e.x / T, wy(e.y), 0.15);
      return;
    }
    if (e.kind === 'npc') {
      g.position.set(e.x / T, wy(e.y), 0.15);
      const s = e.variant === 'kid' ? 0.95 : 1.15;
      g.scale.setScalar(s);
      g.rotation.y = 0;
      (g as any).position.x += Math.sin(t * 2 + e.seed * 6) * 0.01;
      return;
    }
    if (e.kind === 'deco') {
      g.position.set(e.x / T, wy(e.y), -1.6 - (e.variant === 'bamboo' ? 0.5 : 0) - e.seed * 1.2);
      g.rotation.y = (e.seed - 0.5) * 0.8;
      const s = e.variant === 'rock' ? 0.8 : 1.0 + e.seed * 0.15;
      g.scale.setScalar(s);
      return;
    }
    if (e.kind === 'goal') {
      g.position.set(e.x / T + e.w / T / 2, wy(e.y + e.h), 0.1);
      const fall = g.userData.fall as THREE.Mesh;
      if (fall && fall.material) (fall.material as THREE.MeshBasicMaterial).opacity = 0.45 + Math.sin(t * 3) * 0.12;
      return;
    }

    if (e.kind === 'checkpoint') {
      g.position.set(e.x / T + e.w / T / 2, wy(e.y + e.h), 0.2);
      const flag = g.userData.flag as THREE.Mesh;
      if (flag) {
        const m = flag.material as THREE.MeshStandardMaterial;
        m.color.set(e.active ? 0xffd24a : 0xb9a48a);
        m.emissive.setHex(e.active ? 0x7a5a00 : 0x000000);
        m.emissiveIntensity = e.active ? 0.6 : 0;
        flag.rotation.y = Math.sin(t * 4) * 0.25;
      }
      return;
    }

    // 通用：底部中心对齐；多数实体高度用 e.h
    const bottomPx = (e.y ?? 0) + (e.h ?? 0);
    by = wy(bottomPx);
    g.position.set(bx, by, 0.4);
    g.rotation.set(0, 0, 0);

    switch (e.kind) {
      case 'walker': {
        if (e.dead) dead = true;
        g.rotation.y = e.dir > 0 ? 0 : Math.PI;
        const sq = 1 + Math.sin(t * 8 + e.animT) * 0.05;
        g.scale.set(1, sq, 1);
        break;
      }
      case 'flyer': {
        if (e.dead) dead = true;
        g.position.z = 0.9;
        g.rotation.y = e.facing > 0 ? 0 : Math.PI;
        const wl = g.userData.wingL, wr = g.userData.wingR;
        const flap = Math.sin(t * 16 + e.t * 3) * 0.8;
        if (wl) wl.rotation.z = flap;
        if (wr) wr.rotation.z = -flap;
        break;
      }
      case 'peach': case 'jade': case 'heart': {
        g.position.y += Math.sin(t * 2.4 + e.t) * 0.07;
        g.rotation.y = t * 1.6 + e.t;
        if (g.userData.spin) g.userData.spin.rotation.y = t * 2.2;
        break;
      }
      case 'crate': {
        if (e.dead) dead = true;
        g.position.set(e.x / T + 0.44, wy(e.y + e.h), 0.5);
        g.scale.setScalar(e.h / 32 * 1.0);
        break;
      }
      case 'sign': break;
    }
    if (dead) g.visible = false;
    else g.visible = true;
  }

  /* ---------------- 玩家 ---------------- */
  private playerModel: MonkeyModel | null = null;
  private syncPlayer(game: any, t: number) {
    const p = game.world.player;
    if (!this.playerModel) {
      this.playerModel = new MonkeyModel();
      this.worldGroup.add(this.playerModel.group);
    }
    const model = this.playerModel;
    model.group.visible = !!p;
    if (!p) return;
    model.update({
      x: (p.x + p.w / 2) / U,
      y: wy(p.y + p.h),
      facing: p.facing >= 0 ? 1 : -1,
      animT: p.animT ?? t,
      runPhase: p.runPhase ?? 0,
      onGround: p.onGround,
      vx: p.vx,
      vy: p.vy,
      attackT: p.attackT,
      attackDur: p.attackDur,
      flipT: p.flipT,
      hurtT: p.hurtT,
      invuln: p.invuln,
      dead: p.dead,
      blink: p.blink,
      hasStaff: p.hasStaff,
      armor: !!(p.form && p.form.armor),
    });
  }

  /* ---------------- 粒子 + 飘字 ---------------- */
  private syncParticles(world: any) {
    const list = world.particles.list as any[];
    const n = Math.min(list.length, this.PMAX);
    const c = new THREE.Color();
    for (let i = 0; i < this.PMAX; i++) {
      if (i < n) {
        const p = list[i];
        this.pPos[i * 3] = p.x / U;
        this.pPos[i * 3 + 1] = wy(p.y);
        this.pPos[i * 3 + 2] = 1.0;
        c.set(p.color);
        const k = Math.max(0, 1 - p.t / p.life);
        this.pCol[i * 3] = c.r * k;
        this.pCol[i * 3 + 1] = c.g * k;
        this.pCol[i * 3 + 2] = c.b * k;
      } else {
        this.pPos[i * 3 + 1] = -999;
      }
    }
    (this.points.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (this.points.geometry.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;

    // 飘字（+100 之类）
    const popups: any[] = world.popups || [];
    const used = new Set<any>();
    for (const f of popups) {
      used.add(f);
      let entry = this.popupSprites.find((s) => s.p === f);
      if (!entry) {
        const sp = this.makeTextSprite(f.text, f.color || '#FFF3B0');
        this.scene.add(sp);
        entry = { sp, p: f };
        this.popupSprites.push(entry);
      }
      const k = Math.min(1, f.t / f.life);
      entry.sp.position.set((f.x) / U, wy(f.y) + k * 0.9, 1.5);
      (entry.sp.material as THREE.SpriteMaterial).opacity = 1 - k;
    }
    for (let i = this.popupSprites.length - 1; i >= 0; i--) {
      const e = this.popupSprites[i];
      if (!used.has(e.p)) {
        this.scene.remove(e.sp);
        (e.sp.material as THREE.SpriteMaterial).map?.dispose();
        (e.sp.material as THREE.SpriteMaterial).dispose();
        this.popupSprites.splice(i, 1);
      }
    }
  }

  private textTexCache = new Map<string, THREE.CanvasTexture>();
  private makeTextSprite(text: string, color: string) {
    const key = text + '|' + color;
    let tex = this.textTexCache.get(key);
    if (!tex) {
      const cv = document.createElement('canvas');
      cv.width = 256; cv.height = 96;
      const c = cv.getContext('2d')!;
      c.font = '800 54px "PingFang SC","Microsoft YaHei",system-ui,sans-serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.lineWidth = 10; c.strokeStyle = 'rgba(30,18,6,0.85)';
      c.strokeText(text, 128, 50);
      c.fillStyle = color;
      c.fillText(text, 128, 50);
      tex = new THREE.CanvasTexture(cv);
      tex.colorSpace = THREE.SRGBColorSpace;
      this.textTexCache.set(key, tex);
    }
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(1.6, 0.6, 1);
    return sp;
  }

  /* ---------------- NPC 气泡 ---------------- */
  private syncBubble(game: any, lang: 'zh' | 'en') {
    const world = game.world;
    const p = world.player;
    let near: any = null;
    if (p && !p.dead) {
      for (const e of world.entities) {
        if (e.kind !== 'npc' || !e.lines) continue;
        const dx = Math.abs(e.x - (p.x + p.w / 2));
        const dy = Math.abs(e.y - (p.y + p.h));
        if (dx < 190 && dy < 150) { near = e; break; }
      }
    }
    if (!near) { this.bubbleEl.classList.add('hidden'); return; }
    const txt = typeof near.lines === 'string' ? near.lines : (near.lines[lang] || near.lines.zh);
    if (this.bubbleEl.textContent !== txt) this.bubbleEl.textContent = txt;
    this.bubbleEl.classList.remove('hidden');
    const pos = new THREE.Vector3(near.x / U, wy(near.y) + 1.95, 0.8);
    pos.project(this.camera);
    const rect = this.canvas.getBoundingClientRect();
    const x = (pos.x * 0.5 + 0.5) * rect.width;
    const y = (-pos.y * 0.5 + 0.5) * rect.height;
    this.bubbleEl.style.left = `${Math.max(8, Math.min(rect.width - 8, x))}px`;
    this.bubbleEl.style.top = `${Math.max(8, y)}px`;
  }

  /* ---------------- 场景布景（序幕 / 结局幕） ---------------- */
  private showStory(scene: string, theme: string) {
    const key = scene + '|' + theme;
    if (this.storySceneKey === key && this.storyGroup) return;
    if (this.storyGroup) {
      this.disposeObject(this.storyGroup);
      this.storyGroup = null;
    }
    const { group, animate } = buildScene(scene, theme);
    this.storyGroup = group;
    this.storyAnimate = animate;
    this.storySceneKey = key;
    this.scene.add(group);
  }
  private hideStory() {
    if (this.storyGroup) {
      this.disposeObject(this.storyGroup);
      this.storyGroup = null;
      this.storySceneKey = '';
      this.storyAnimate = undefined;
    }
  }

  /** 天空：挂在相机前方 120 单位处的公告板（透视俯视时远处平面会掉出视野，不能用固定世界坐标） */
  private placeSky() {
    const dir = new THREE.Vector3();
    this.camera.getWorldDirection(dir);
    this.skyPlane.position.copy(this.camera.position).addScaledVector(dir, 120);
    this.skyPlane.quaternion.copy(this.camera.quaternion);
  }

  /** 远山：按当前相机把这些 z<0 的剪影层摆到“屏幕视线中心 + 视差”位置（透视俯视时不能按世界 y 摆） */
  private updateRidges(cx: number) {
    const dir = new THREE.Vector3(-CAM_DIR.x, -CAM_DIR.y, -CAM_DIR.z);
    const halfTan = Math.tan((FOV / 2) * Math.PI / 180);
    for (const r of this.ridges) {
      const z = r.mesh.position.z;
      const t = (z - this.camera.position.z) / dir.z;
      const yc = this.camera.position.y + dir.y * t;
      const halfWorld = t * halfTan;
      const k = (VIEW_H_VISIBLE / 2) / halfWorld;   // 1 世界单位 = k 个屏幕单位
      const sy = (6.4 / k) / 15;                     // 剪影几何高 ~15 单位 → 屏幕上 6.4 单位
      r.mesh.scale.set(1 / k, sy, 1);
      r.mesh.position.x = cx - (70 + this.camX * r.par) / k;
      r.mesh.position.y = (yc - 0.6 / k) + 4 * sy;
    }
  }

  /* ---------------- 主渲染入口 ---------------- */
  render(game: any) {
    const state = game.state;
    const t = game.t;
    const world = game.world;
    const lang = game.lang || 'zh';

    if (state === 'intro' || state === 'outro') {
      const panels = state === 'intro' ? INTROS[game.introLevel] : OUTROS[game.levelIndex];
      const idx = state === 'intro' ? game.introIdx : game.outroIdx;
      const panel = panels && panels[Math.min(idx, panels.length - 1)];
      const sceneName = (panel && panel.scene) || 'default';
      const theme = LEVELS[state === 'intro' ? game.introLevel : game.levelIndex].theme || 'mountain';
      this.applyTheme(theme);
      this.worldGroup.visible = false;
      this.points.visible = false;
      this.bubbleEl.classList.add('hidden');
      this.showStory(sceneName, theme);
      // 相机居中
      this.camX = 0;
      const sx2 = this.viewW / 2;
      const lookS = new THREE.Vector3(sx2, 5.6, 0);
      this.camera.position.copy(lookS).addScaledVector(CAM_DIR, CAM_DIST * 1.18);
      this.camera.lookAt(lookS);
      this.placeSky();
      this.sunGroup.position.set(sx2 + 6.5, 9.5, -80);
      this.sunGroup.scale.setScalar(0.7);
      this.camX = 0;
      this.updateRidges(sx2);
      this.updateClouds(t, 0);
      if (this.storyAnimate) this.storyAnimate(t);
      this.renderer.render(this.scene, this.camera);
      return;
    }

    this.hideStory();
    this.worldGroup.visible = true;
    this.points.visible = true;
    this.applyTheme(world.theme);
    if (this.lastLevel !== world.level || this.lastGrid !== world.grid) {
      this.buildWorld(world);
      this.lastLevel = world.level;
      this.lastGrid = world.grid;
    }

    this.syncEntities(game, lang, t);
    this.syncPlayer(game, t);
    this.syncParticles(world);
    if (state === 'play' || state === 'win') this.syncBubble(game, lang);
    else this.bubbleEl.classList.add('hidden');

    // 相机：跟随玩家的 3/4 俯视 diorama 机位（近景、能看见地形顶面和厚度）
    const camX = ((world.cam && world.cam.x) || 0) / U;
    this.camX = camX;
    const cx = camX + this.viewW / 2;
    const pl = world.player;
    const targetLookY = pl
      ? Math.min(9.2, Math.max(GROUND_TOP + 0.9, wy(pl.y + pl.h) + 2.3))
      : GROUND_TOP + 1.2;
    this.camLookY += (targetLookY - this.camLookY) * 0.09;
    const lookY = this.camLookY;
    let sx = 0, sy = 0;
    if (world.shakeT > 0) {
      const k = world.shakeT / Math.max(0.001, world.shakePeak);
      const m = world.shakeMag * k / U;
      sx = (Math.random() * 2 - 1) * m;
      sy = (Math.random() * 2 - 1) * m;
    }
    const look = new THREE.Vector3(cx, lookY, 0);
    this.camera.position.copy(look).addScaledVector(CAM_DIR, CAM_DIST);
    this.camera.position.x += sx;
    this.camera.position.y += sy;
    this.camera.lookAt(look.x + sx, look.y + sy, 0);

    // 背景层
    this.placeSky();
    this.sunGroup.position.set(cx + 7.6 - camX * 0.04, lookY + 4.2, -80);
    this.sunGroup.scale.setScalar(0.7);
    this.updateRidges(cx);
    this.updateClouds(t, camX);

    // 阴影灯跟随镜头中心
    this.light.position.set(cx + 7, lookY + 17, 15);
    this.light.target.position.set(cx, 4, -1.5);
    this.light.target.updateMatrixWorld();

    this.renderer.render(this.scene, this.camera);
  }

  private updateClouds(t: number, camX: number) {
    const dummy = new THREE.Object3D();
    const wrap = this.viewW + 26;
    const halfW = this.viewW / 2;
    let i = 0;
    for (const c of this.cloudData) {
      // 云在世界坐标里（z=-46），随相机做慢速视差 + 缓慢漂移
      const xr = (((c.x * 1.7 - camX * c.par + t * 0.35 * c.sp) % wrap) + wrap) % wrap - 8;
      const wx = camX + halfW + (xr - halfW);
      const wyc = c.y;
      for (let k = 0; k < 4; k++) {
        const ox = [0, -1.1, 1.2, 0.25][k] * c.s;
        const oy = [0, 0.18, 0.16, 0.62][k] * c.s;
        const r = [1.9, 1.25, 1.35, 1.15][k] * c.s;
        dummy.position.set(wx + ox, wyc + oy, -46);
        dummy.scale.set(r * 1.9, r * 0.75, r * 0.9);
        dummy.updateMatrix();
        this.clouds.setMatrixAt(i++, dummy.matrix);
      }
    }
    this.clouds.instanceMatrix.needsUpdate = true;
  }
}
