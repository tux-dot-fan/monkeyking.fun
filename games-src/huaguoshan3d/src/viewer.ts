import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

/* ============================================================
   悟空模型 360° 查看器（viewer.html）
   - OrbitControls：拖拽旋转 / 滚轮·双指缩放 / 右键·双指平移
   - 可切换 8 个动画 clip、护甲显隐、线框、自动旋转
   ============================================================ */

const cv = document.getElementById('cv') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x161d28);

const camera = new THREE.PerspectiveCamera(35, 1, 0.05, 100);
const HOME = new THREE.Vector3(0.0, 1.45, 5.0);
camera.position.copy(HOME);

const controls = new OrbitControls(camera, cv);
controls.target.set(0, 1.24, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.minDistance = 0.9;
controls.maxDistance = 12;
controls.update();

// 灯光
const hemi = new THREE.HemisphereLight(0xffffff, 0x40485a, 1.1);
scene.add(hemi);
const key = new THREE.DirectionalLight(0xffffff, 2.0);
key.position.set(3, 5, 4);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
const sc = key.shadow.camera as THREE.OrthographicCamera;
sc.left = -3; sc.right = 3; sc.top = 4; sc.bottom = -1; sc.near = 0.5; sc.far = 16;
scene.add(key);
const fill = new THREE.DirectionalLight(0xaac4ff, 0.7);
fill.position.set(-4, 2, -2);
scene.add(fill);
const rim = new THREE.DirectionalLight(0xffd8a0, 1.0);
rim.position.set(-1.5, 3, -4);
scene.add(rim);

// 地面：圆盘 + 网格
const disc = new THREE.Mesh(
  new THREE.CircleGeometry(2.6, 48),
  new THREE.MeshStandardMaterial({ color: 0x27303f, roughness: 0.95, metalness: 0 }),
);
disc.rotation.x = -Math.PI / 2;
disc.receiveShadow = true;
scene.add(disc);
const grid = new THREE.GridHelper(5.2, 26, 0x35435a, 0x263040);
(grid.material as THREE.Material).transparent = true;
(grid.material as THREE.Material).opacity = 0.55;
grid.position.y = 0.002;
scene.add(grid);

// 模型
let model: THREE.Object3D | null = null;
let mixer: THREE.AnimationMixer | null = null;
const actions: Record<string, THREE.AnimationAction> = {};
let currentClip = 'Idle';

const armorMeshes: THREE.Object3D[] = [];
const staffMeshes: THREE.Object3D[] = [];
const bodyMeshes: THREE.Object3D[] = [];
const mats: THREE.MeshStandardMaterial[] = [];
let armorOn = true;
let wireOn = false;
let autoSpin = false;

const loader = new GLTFLoader();
loader.load(
  `${(import.meta as any).env?.BASE_URL ?? '/'}models/wukong-rig.glb?v=7a819bc`,
  (gltf) => {
    model = gltf.scene;
    model.traverse((o: any) => {
      if (o.isMesh || o.isSkinnedMesh) {
        o.castShadow = true;
        o.receiveShadow = false;
        o.frustumCulled = false;
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of ms) {
          if (m && m.isMeshStandardMaterial) {
            m.metalness = Math.min(m.metalness ?? 0, 0.35);
            m.roughness = Math.max(m.roughness ?? 0.6, 0.45);
            mats.push(m);
          }
        }
        if (o.name && o.name.startsWith('WukongArmor')) armorMeshes.push(o);
        else if (o.name && o.name.startsWith('WukongStaff')) staffMeshes.push(o);
        else if (o.name && o.name.startsWith('WukongBody')) bodyMeshes.push(o);
      }
    });
    // 归一化：脚底贴 0、整机高约 2.35（含凤翅）、面向 +Z
    // 注意：脚底高度取 WukongBody 的 bbox（金箍棒垂下来比脚更低，不能用整机 bbox）
    model.updateMatrixWorld(true);
    const fullBox = new THREE.Box3().setFromObject(model);
    const feetBox = new THREE.Box3();
    for (const m of bodyMeshes) feetBox.expandByObject(m);
    if (bodyMeshes.length === 0) feetBox.copy(fullBox);
    const topY = fullBox.max.y;
    const bottomY = feetBox.min.y;
    const k = 2.35 / Math.max(0.01, topY - bottomY);
    model.scale.multiplyScalar(k);
    model.position.set(0, -bottomY * k, 0);
    model.rotation.y = -Math.PI / 2; // 模型面向 +X → 转到面向 +Z（默认相机在 +Z 侧）
    scene.add(model);

    mixer = new THREE.AnimationMixer(model);
    for (const c of gltf.animations ?? []) {
      const a = mixer.clipAction(c);
      a.setLoop(THREE.LoopRepeat, Infinity);
      actions[c.name] = a;
    }
    (window as any).__viewer = { scene, camera, controls, model };
    if (actions[currentClip]) actions[currentClip].play();
    (document.getElementById('hint')!).textContent =
      `模型 360° 查看器 · ${gltf.animations?.length ?? 0} 个动作 · 拖动旋转 / 滚轮缩放`;
  },
  undefined,
  (e) => {
    (document.getElementById('hint')!).textContent = '模型加载失败：' + String(e);
  },
);

// ---- UI ----
const clipBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-clip]'));
clipBtns.forEach((b) => {
  b.addEventListener('click', () => {
    const name = b.dataset.clip!;
    if (!actions[name]) return;
    for (const key of Object.keys(actions)) actions[key].stop();
    const a = actions[name];
    a.reset();
    a.setLoop(THREE.LoopRepeat, Infinity);
    a.play();
    currentClip = name;
    clipBtns.forEach((x) => x.classList.toggle('on', x === b));
  });
});

const btnArmor = document.getElementById('btnArmor')!;
btnArmor.classList.add('on');
btnArmor.addEventListener('click', () => {
  armorOn = !armorOn;
  for (const m of armorMeshes) m.visible = armorOn;
  btnArmor.classList.toggle('on', armorOn);
});

const btnWire = document.getElementById('btnWire')!;
btnWire.addEventListener('click', () => {
  wireOn = !wireOn;
  for (const m of mats) m.wireframe = wireOn;
  btnWire.classList.toggle('on', wireOn);
});

const btnSpin = document.getElementById('btnSpin')!;
btnSpin.addEventListener('click', () => {
  autoSpin = !autoSpin;
  btnSpin.classList.toggle('on', autoSpin);
});

document.getElementById('btnReset')!.addEventListener('click', () => {
  camera.position.copy(HOME);
  controls.target.set(0, 1.24, 0);
  controls.update();
});

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / Math.max(1, h);
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

let lastT = performance.now();
function frame() {
  const now = performance.now();
  const dt = Math.min(0.05, (now - lastT) / 1000);
  lastT = now;
  if (mixer) mixer.update(dt);
  if (autoSpin && model) model.rotation.y += dt * 0.8;
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
