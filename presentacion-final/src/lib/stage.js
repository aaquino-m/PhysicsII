import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer.js';
export { THREE, CSS2DObject };
export function webglOK() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } }
export function makeStage(el, { cam = [10, 8, 10], target = [0, 0, 0], fov = 40, bg = 0x07080c, fog = null } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  el.prepend(renderer.domElement);
  const labels = new CSS2DRenderer(); labels.domElement.style.cssText = 'position:absolute;inset:0;pointer-events:none';
  el.appendChild(labels.domElement);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(bg); if (fog) scene.fog = new THREE.Fog(bg, fog[0], fog[1]);
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.05, 2000); camera.position.set(...cam);
  const controls = new OrbitControls(camera, renderer.domElement); controls.target.set(...target); controls.enableDamping = true; controls.dampingFactor = 0.08;
  controls.maxPolarAngle = Math.PI * 0.49;
  const home = { cam: camera.position.clone(), target: controls.target.clone() };
  const frames = []; let running = false, raf = 0, last = performance.now(), fly = null;
  function resize() { const w = el.clientWidth || 800, h = el.clientHeight || 500; renderer.setSize(w, h, false); labels.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  new ResizeObserver(resize).observe(el); resize();
  function loop(t) {
    if (!running) return; raf = requestAnimationFrame(loop);
    const dt = Math.max(0, Math.min(0.05, (t - last) / 1000)); last = t;
    if (fly) { fly.k = Math.min(1, fly.k + dt / fly.dur); const e = 1 - Math.pow(1 - fly.k, 3);
      camera.position.lerpVectors(fly.c0, fly.c1, e); controls.target.lerpVectors(fly.t0, fly.t1, e); if (fly.k >= 1) fly = null; }
    frames.forEach(f => f(dt, t / 1000)); controls.update(); renderer.render(scene, camera); labels.render(scene, camera);
  }
  return {
    scene, camera, renderer, controls, el, THREE,
    onFrame: f => frames.push(f),
    start() { if (running) return; running = true; last = performance.now(); resize(); raf = requestAnimationFrame(loop); },
    stop() { running = false; cancelAnimationFrame(raf); },
    flyTo(cam, target, dur = 1.2) { fly = { c0: camera.position.clone(), t0: controls.target.clone(), c1: new THREE.Vector3(...cam), t1: new THREE.Vector3(...target), k: 0, dur }; },
    home() { this.flyTo(home.cam.toArray(), home.target.toArray()); },
    label(text, pos, cls = '', onClick) { const d = document.createElement('div'); d.className = 'lbl3d ' + cls; d.textContent = text; if (onClick) { d.style.pointerEvents = 'auto'; d.addEventListener('click', e => { e.stopPropagation(); onClick(); }); } const o = new CSS2DObject(d); o.position.set(...pos); scene.add(o); return o; },
    lights(intensity = 1) { scene.add(new THREE.HemisphereLight(0xbfd4ff, 0x1a1410, 0.9 * intensity)); const s = new THREE.DirectionalLight(0xfff1dd, 2.2 * intensity); s.position.set(12, 20, 8); s.castShadow = true; s.shadow.mapSize.set(2048, 2048); const c = s.shadow.camera; c.left = c.bottom = -20; c.right = c.top = 20; scene.add(s); return s; }
  };
}
export const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.1, ...o });
// Partículas que recorren una curva (flujo)
export function flowParticles(curve, { n = 40, color = 0xffffff, size = 0.12, speed = 0.15 } = {}) {
  const g = new THREE.SphereGeometry(size, 8, 6), m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95 });
  const inst = new THREE.InstancedMesh(g, m, n); const off = Array.from({ length: n }, (_, i) => i / n); const M = new THREE.Matrix4();
  inst.userData.speed = speed; inst.userData.running = true;
  inst.userData.tick = dt => { if (!inst.userData.running) return; for (let i = 0; i < n; i++) { off[i] = (off[i] + dt * inst.userData.speed) % 1; M.makeTranslation(curve.getPointAt(off[i])); inst.setMatrixAt(i, M); } inst.instanceMatrix.needsUpdate = true; };
  inst.userData.tick(0); return inst;
}
