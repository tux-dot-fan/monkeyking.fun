import * as THREE from 'three';
import { MonkeyModel } from './render3d/MonkeyGLTF';
import type { MonkeyPose } from './render3d/MonkeyModel';
import {
  buildWalker, buildFlyer, buildPickup, buildCrate, buildCheckpoint,
  buildGoal, buildSign, buildNpc, buildDeco, buildMover,
} from './render3d/entities3d';
import { PALETTES, paletteOf, type Palette } from './render3d/theme';

/* ============================================================
   建模 / 动效调试台（?showcase）
   - 正交平视相机（跟游戏一致的伪 3D 视角）
   - 左边：放大的玩家猴子，键盘控制各种动作
   - 右边：模型廊（NPC / 敌人 / 道具 / 装饰），带名字标签
   ============================================================ */

const VIEW_H = 9;
const VIEW_CY = 3.0;
const cv = document.getElementById('cv') as HTMLCanvasElement;
const labelsEl = document.getElementById('labels')!;
const statusEl = document.getElementById('status')!;

const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-8, 8, 4.5, -4.5, 0.1, 200);
camera.position.set(0, VIEW_CY, 60);
camera.lookAt(0, VIEW_CY, 0);

const hemi = new THREE.HemisphereLight(0xffffff, 0x8a7a66, 1.05);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 1.35);
sun.position.set(4, 14, 12);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
const sc = sun.shadow.camera as THREE.OrthographicCamera;
sc.left = -16; sc.right = 16; sc.top = 12; sc.bottom = -8; sc.near = 1; sc.far = 60;
sun.target.position.set(0, 2, 0);
scene.add(sun, sun.target);

/* ---------------- 主题 ---------------- */
let themeName = 'mountain';
let pal: Palette = paletteOf(themeName);
const bgCanvas = document.createElement('canvas');
bgCanvas.width = 8; bgCanvas.height = 256;
const bgTex = new THREE.CanvasTexture(bgCanvas);
bgTex.colorSpace = THREE.SRGBColorSpace;
const matEarth = new THREE.MeshStandardMaterial({ color: pal.earth, roughness: 0.9 });
const matEarthD = new THREE.MeshStandardMaterial({ color: pal.earthDark, roughness: 0.92 });
const matGrass = new THREE.MeshStandardMaterial({ color: pal.grass, roughness: 0.85 });
const matPlank = new THREE.MeshStandardMaterial({ color: pal.plank, roughness: 0.85 });

function paintTheme() {
  pal = paletteOf(themeName);
  matEarth.color.set(pal.earth);
  matEarthD.color.set(pal.earthDark);
  matGrass.color.set(pal.grass);
  matPlank.color.set(pal.plank);
  const ctx = bgCanvas.getContext('2d')!;
  const g = ctx.createLinearGradient(0, 256, 0, 0);
  g.addColorStop(0, pal.skyBottom);
  g.addColorStop(0.42, pal.skyMid);
  g.addColorStop(1, pal.skyTop);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 8, 256);
  bgTex.needsUpdate = true;
  scene.background = bgTex;
}
paintTheme();

/* ---------------- 场景：地面 / 展架 ---------------- */
function box(w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  scene.add(m);
  return m;
}
// 主地面
box(40, 1.4, 1.6, matEarth, 0, -0.72);
box(40, 0.3, 1.7, matGrass, 0, 0.02);
// 展架（两层）
box(9.6, 0.22, 1.1, matPlank, 4.4, 2.0 - 0.11);
box(9.6, 0.22, 1.1, matPlank, 4.4, 4.4 - 0.11);
box(0.25, 2.0, 0.5, matPlank, 0.0, 1.0);
box(0.25, 2.4, 0.5, matPlank, 9.1, 2.0 + 1.2);

/* ---------------- 玩家猴子 ---------------- */
const monkey = new MonkeyModel();
monkey.scaleMul = 2.0;
monkey.group.traverse((o: any) => { if (o.material) o.material.needsUpdate = true; });
scene.add(monkey.group);

const pose: MonkeyPose = {
  x: -5.4, y: 0, facing: 1,
  animT: 0, runPhase: 0, onGround: true, vx: 0, vy: 0,
  attackT: 0, attackDur: 0.34, flipT: 0, hurtT: 0, invuln: 0,
  dead: false, blink: 0, hasStaff: true, armor: false,
};

/* ---------------- 模型廊 ---------------- */
const gallery = new THREE.Group();
scene.add(gallery);
const labelNodes: { el: HTMLDivElement; obj: THREE.Object3D; oy: number }[] = [];
function putLabel(obj: THREE.Object3D, text: string, oy: number) {
  const el = document.createElement('div');
  el.className = 'lbl';
  el.textContent = text;
  labelsEl.appendChild(el);
  labelNodes.push({ el, obj, oy });
}
function put(obj: THREE.Object3D, x: number, y: number, name: string, oy: number, scale = 1) {
  obj.position.set(x, y, 0.1);
  obj.scale.setScalar(scale);
  gallery.add(obj);
  putLabel(obj, name, oy);
}

const row1: [THREE.Object3D, string, number][] = [
  [buildNpc('elder'), 'NPC 老猴', 1.35],
  [buildNpc('child'), 'NPC 小猴', 1.15],
  [buildNpc('earthgod'), 'NPC 土地公', 1.2],
  [buildWalker(), '小妖 walker', 0.75],
  [buildFlyer(), '蝙蝠精 flyer', 1.1],
  [buildCrate(), '木箱 crate', 0.85],
];
row1.forEach(([o, n, oy], i) => put(o, 0.9 + i * 1.45, 2.02, n, oy * 0.95));

const row2: [THREE.Object3D, string, number, number?][] = [
  [buildPickup('peach'), '仙桃', 0.55],
  [buildPickup('jade'), '灵石', 0.55],
  [buildPickup('heart'), '仙露', 0.55],
  [buildCheckpoint(), '存档旗', 1.45],
  [buildSign('水帘洞', 'zh'), '路牌', 1.45],
  [buildGoal(), '水帘洞 goal', 1.7, 0.62],
];
row2.forEach(([o, n, oy, s], i) => put(o, 0.9 + i * 1.45, 4.42, n, oy, s ?? 1));

const rowFloor: [THREE.Object3D, string, number, number, number?][] = [
  [buildDeco('tree', 0.5), '树', 3.0, -3.1],
  [buildDeco('bamboo', 0.5), '竹', 3.3, -1.85],
  [buildDeco('rock', 0.5), '石', 1.0, -0.7],
];
rowFloor.forEach(([o, n, oy, x, s]) => put(o, x, 0.02, n, oy, s ?? 0.85));

// 第二层的筋斗云放在高处
{
  const cloud = buildMover();
  put(cloud, 6.9, 2.1, '筋斗云', 0.5, 0.9);
}

/* ---------------- 粒子 ---------------- */
const PMAX = 200;
const pPos = new Float32Array(PMAX * 3);
const pCol = new Float32Array(PMAX * 3);
const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
const pMat = new THREE.PointsMaterial({ size: 0.16, vertexColors: true, transparent: true, depthWrite: false, sizeAttenuation: true });
const points = new THREE.Points(pGeo, pMat);
points.frustumCulled = false;
scene.add(points);
interface Part { x: number; y: number; vx: number; vy: number; t: number; life: number; r: number; g: number; b: number; grav: number }
const parts: Part[] = [];
function spawnParts(n: number, x: number, y: number, opt: { spread?: number; vy?: number; speed?: number; color?: number; life?: number; grav?: number } = {}) {
  const spread = opt.spread ?? 1;
  const col = new THREE.Color(opt.color ?? 0xffd76a);
  for (let i = 0; i < n; i++) {
    if (parts.length >= PMAX) break;
    const a = Math.random() * Math.PI * 2;
    const sp = (opt.speed ?? 2.4) * (0.35 + Math.random() * 0.9);
    parts.push({
      x: x + (Math.random() - 0.5) * spread, y: y + (Math.random() - 0.5) * spread * 0.4,
      vx: Math.cos(a) * sp, vy: (opt.vy ?? 1.8) + Math.sin(a) * sp * 0.6,
      t: 0, life: (opt.life ?? 0.55) * (0.6 + Math.random() * 0.7),
      r: col.r, g: col.g, b: col.b, grav: opt.grav ?? 5.5,
    });
  }
}
function updateParts(dt: number) {
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.t += dt;
    if (p.t >= p.life) { parts.splice(i, 1); continue; }
    p.vy -= p.grav * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (p.y < 0.02) { p.y = 0.02; p.vy *= -0.35; p.vx *= 0.7; }
  }
  const n = parts.length;
  for (let i = 0; i < PMAX; i++) {
    if (i < n) {
      const p = parts[i];
      const k = 1 - p.t / p.life;
      pPos[i * 3] = p.x; pPos[i * 3 + 1] = p.y; pPos[i * 3 + 2] = 0.6;
      pCol[i * 3] = p.r * k; pCol[i * 3 + 1] = p.g * k; pCol[i * 3 + 2] = p.b * k;
    } else {
      pPos[i * 3 + 1] = -999;
    }
  }
  (pGeo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
  (pGeo.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;
}

/* ---------------- 斩击弧 + 飘字 ---------------- */
const slash = new THREE.Mesh(
  new THREE.RingGeometry(0.75, 1.7, 26, 1, -1.15, 2.3),
  new THREE.MeshBasicMaterial({ color: 0xfff2a8, transparent: true, opacity: 0.9, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }),
);
slash.visible = false;
slash.renderOrder = 5;
scene.add(slash);
let slashT = 0;

function makePopup(text: string, color = '#FFF2A8') {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 96;
  const ctx = c.getContext('2d')!;
  ctx.font = '800 52px "PingFang SC", system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(20,12,4,0.85)';
  ctx.strokeText(text, 128, 50);
  ctx.fillStyle = color;
  ctx.fillText(text, 128, 50);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  sp.scale.set(1.7, 0.64, 1);
  return sp;
}
const popups: { sp: THREE.Sprite; t: number; life: number }[] = [];
function popup(text: string, x: number, y: number, color?: string) {
  const sp = makePopup(text, color);
  sp.position.set(x, y, 1.2);
  scene.add(sp);
  popups.push({ sp, t: 0, life: 1.0 });
}

/* ---------------- 输入 ---------------- */
const keys = new Set<string>();
let galleryOn = true;
const themes = Object.keys(PALETTES);

function doKey(k: string) {
  switch (k) {
    case ' ': {
      if (pose.dead) break;
      if (pose.onGround) {
        pose.vy = 420; pose.onGround = false;
        spawnParts(10, pose.x, pose.y + 0.1, { color: 0xf4ead2, speed: 1.6, vy: 1.1, life: 0.4 });
      } else if (pose.flipT <= 0) {
        pose.flipT = 0.44; pose.vy = 300;
        spawnParts(12, pose.x, pose.y + 1.2, { color: 0xffffff, speed: 3.2, vy: 0.6, grav: 1.2, life: 0.6 });
        popup('筋斗云', pose.x, pose.y + 2.3, '#dff4ff');
      }
      break;
    }
    case 'j': {
      if (pose.attackT <= 0 && !pose.dead) {
        pose.attackT = pose.attackDur;
        slashT = 0.22;
        slash.visible = true;
        slash.position.set(pose.x + pose.facing * 1.05, pose.y + 1.35, 0.8);
        slash.scale.setScalar(1);
        slash.rotation.z = pose.facing > 0 ? -0.5 : Math.PI + 0.5;
        (slash.material as THREE.MeshBasicMaterial).opacity = 0.9;
        spawnParts(16, pose.x + pose.facing * 1.3, pose.y + 1.35, { color: 0xffe066, speed: 3.4, vy: 0.8, life: 0.45 });
        popup('+100', pose.x + pose.facing * 1.2, pose.y + 2.2, '#ffe27a');
      }
      break;
    }
    case 'h': pose.hurtT = 0.3; pose.invuln = 1.6; spawnParts(12, pose.x, pose.y + 1.2, { color: 0xff5555, speed: 2.8, life: 0.45 }); break;
    case 'k': pose.dead = !pose.dead; break;
    case 'b': pose.blink = 0.16; break;
    case '1': pose.armor = !pose.armor; break;
    case '2': pose.hasStaff = !pose.hasStaff; break;
    case '[': monkey.scaleMul = Math.max(0.9, +(monkey.scaleMul - 0.15).toFixed(2)); break;
    case ']': monkey.scaleMul = Math.min(3.2, +(monkey.scaleMul + 0.15).toFixed(2)); break;
    case 'g': galleryOn = !galleryOn; gallery.visible = galleryOn; labelsEl.style.display = galleryOn ? '' : 'none'; break;
    case 't': themeName = themes[(themes.indexOf(themeName) + 1) % themes.length]; paintTheme(); break;
    case 'e': {
      spawnParts(40, pose.x + 1.2, pose.y + 1.4, { color: 0xffd24a, speed: 4.6, vy: 1.4, life: 0.8 });
      spawnParts(20, pose.x + 1.2, pose.y + 1.4, { color: 0xff7a5a, speed: 3.0, vy: 0.8, life: 0.7 });
      popup('特效!', pose.x + 1.2, pose.y + 2.6, '#ffd24a');
      break;
    }
    case 'r': {
      pose.x = -5.4; pose.y = 0; pose.vx = 0; pose.vy = 0; pose.facing = 1;
      pose.dead = false; pose.armor = false; pose.hasStaff = true; pose.hurtT = 0; pose.invuln = 0; pose.flipT = 0; pose.attackT = 0;
      monkey.scaleMul = 2.0;
      break;
    }
  }
}

window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (['arrowleft', 'arrowright', ' ', 'arrowup', 'arrowdown'].includes(k)) e.preventDefault();
  if (keys.has(k)) return;
  keys.add(k);
  doKey(k);
});
window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
window.addEventListener('blur', () => keys.clear());

// ---- 触屏按钮（手机）----
document.querySelectorAll<HTMLButtonElement>('[data-key]').forEach((btn) => {
  const k = btn.dataset.key!;
  const down = (ev: Event) => {
    ev.preventDefault();
    if (keys.has(k)) return;
    keys.add(k);
    btn.classList.add('on');
    doKey(k);
  };
  const up = (ev: Event) => {
    ev.preventDefault();
    keys.delete(k);
    btn.classList.remove('on');
  };
  btn.addEventListener('pointerdown', down);
  btn.addEventListener('pointerup', up);
  btn.addEventListener('pointercancel', up);
  btn.addEventListener('pointerleave', up);
  btn.addEventListener('contextmenu', (e) => e.preventDefault());
});
// ---- 单个动画 clip 选择器 ----
let clipOverride: string | null = null;
const clipBtns = document.querySelectorAll<HTMLButtonElement>('[data-clip]');
clipBtns.forEach((b) => {
  b.addEventListener('click', () => {
    const c = b.dataset.clip!;
    clipOverride = c === 'auto' ? null : c;
    (monkey as any).overrideClip = clipOverride;
    clipBtns.forEach((x) => x.classList.toggle('on', x === b));
  });
});

// 折叠说明面板（小屏默认折叠）
const panelEl = document.getElementById('panel')!;
const foldBtn = document.getElementById('fold');
if (foldBtn) {
  foldBtn.addEventListener('click', () => panelEl.classList.toggle('folded'));
  if (window.innerWidth < 700) panelEl.classList.add('folded');
}

/* ---------------- 循环 ---------------- */
let last = performance.now();
let blinkTimer = 2.4;

function frame(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  pose.animT += dt;

  // 输入 → 速度（px/s，和游戏里一致：|vx| > 20 算跑动）
  const left = keys.has('a') || keys.has('arrowleft');
  const right = keys.has('d') || keys.has('arrowright');
  const want = (right ? 1 : 0) - (left ? 1 : 0);
  if (!pose.dead) {
    if (want !== 0) pose.facing = want;
    const target = want * 230;
    const accel = (want !== 0 ? 2200 : 2600) * dt;
    pose.vx += Math.max(-accel, Math.min(accel, target - pose.vx));
  } else {
    pose.vx *= 0.9;
  }
  // 重力 / 跳跃 / 前空翻
  if (!pose.onGround) {
    pose.vy -= 1500 * dt;
    if (pose.flipT > 0) pose.flipT = Math.max(0, pose.flipT - dt);
  }
  pose.x += (pose.vx / 32) * dt;
  pose.y += (pose.vy / 32) * dt;
  if (pose.y <= 0) {
    if (!pose.onGround && pose.vy < -80) {
      spawnParts(12, pose.x, 0.05, { color: 0xf0e4cc, speed: 2.0, vy: 0.9, life: 0.4 });
    }
    pose.y = 0; pose.vy = 0; pose.onGround = true; pose.flipT = 0;
  } else {
    pose.onGround = false;
  }
  if (pose.x < -9.5) { pose.x = -9.5; pose.vx = 0; }
  if (pose.x > 12) { pose.x = 12; pose.vx = 0; }

  // runPhase 与位移同步
  pose.runPhase += (Math.abs(pose.vx) / 32) * 3.4 * dt;
  // 计时器
  if (pose.attackT > 0) pose.attackT = Math.max(0, pose.attackT - dt);
  if (pose.hurtT > 0) pose.hurtT = Math.max(0, pose.hurtT - dt);
  if (pose.invuln > 0) pose.invuln = Math.max(0, pose.invuln - dt);
  if (pose.blink > 0) pose.blink = Math.max(0, pose.blink - dt);
  blinkTimer -= dt;
  if (blinkTimer <= 0) { pose.blink = 0.13; blinkTimer = 2.4 + Math.random() * 1.8; }

  monkey.update(pose);

  // 斩击弧动画
  if (slashT > 0) {
    slashT -= dt;
    const k = 1 - Math.max(0, slashT) / 0.22;
    slash.scale.setScalar(0.9 + k * 0.7);
    slash.rotation.z += dt * 6 * -pose.facing;
    (slash.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - k);
    if (slashT <= 0) slash.visible = false;
  }

  // 粒子
  updateParts(dt);

  // 飘字
  for (let i = popups.length - 1; i >= 0; i--) {
    const pu = popups[i];
    pu.t += dt;
    const k = pu.t / pu.life;
    pu.sp.position.y += dt * 0.9;
    (pu.sp.material as THREE.SpriteMaterial).opacity = Math.max(0, 1 - k * k);
    if (k >= 1) {
      scene.remove(pu.sp);
      (pu.sp.material as THREE.SpriteMaterial).map?.dispose();
      (pu.sp.material as THREE.SpriteMaterial).dispose();
      popups.splice(i, 1);
    }
  }

  // 模型廊里的小动画（道具浮空旋转 / 蝙蝠扇翅 / 存档旗飘）
  const t = pose.animT;
  gallery.traverse((o: any) => {
    if (o.userData.kind === 'flyer') {
      o.position.y += Math.sin(t * 2.2 + o.position.x) * 0.0035;
      if (o.userData.wingL) o.userData.wingL.rotation.z = Math.sin(t * 14 + o.position.x) * 0.7;
      if (o.userData.wingR) o.userData.wingR.rotation.z = -Math.sin(t * 14 + o.position.x) * 0.7;
    }
    if (o.userData.kind === 'pickup') o.rotation.y = t * 1.6 + o.position.x;
  });

  // 标签跟随
  if (galleryOn) {
    const v = new THREE.Vector3();
    for (const { el, obj, oy } of labelNodes) {
      obj.getWorldPosition(v);
      v.y += oy * obj.scale.y;
      v.project(camera);
      const sx = (v.x * 0.5 + 0.5) * cv.clientWidth;
      const sy = (1 - (v.y * 0.5 + 0.5)) * cv.clientHeight;
      el.style.transform = `translate(-50%, 0) translate(${sx.toFixed(0)}px, ${(sy - 22).toFixed(0)}px)`;
    }
  }

  // 状态面板
  statusEl.innerHTML =
    `体型 <b>x${monkey.scaleMul.toFixed(2)}</b>　护甲 <b>${pose.armor ? 'ON' : 'off'}</b>　金箍棒 <b>${pose.hasStaff ? 'ON' : 'off'}</b><br>` +
    `主题 <b>${themeName}</b>　模型廊 <b>${galleryOn ? 'ON' : 'off'}</b>　${clipOverride ? `单播 <b>${clipOverride}</b>` : (pose.dead ? '倒地' : pose.onGround ? (Math.abs(pose.vx) > 20 ? '跑动' : '待机') : pose.flipT > 0 ? '筋斗云' : '空中')}`;

  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h, false);
  const aspect = w / Math.max(1, h);
  let viewW: number, viewH: number;
  if (aspect >= 1.55) { viewW = VIEW_H * aspect; viewH = VIEW_H; }
  else { viewW = 14; viewH = 14 / aspect; }
  camera.left = -viewW / 2; camera.right = viewW / 2;
  camera.top = viewH / 2; camera.bottom = -viewH / 2;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();
requestAnimationFrame((n) => { last = n; frame(n); });
