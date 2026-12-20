import * as T from 'three';
import { workshop, v } from './kit.js';
import { hardware } from './hardware.js';
import { furnish } from './study.js';

const canvas = document.getElementById('desk');
const body = document.body;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const controls = Array.from(document.querySelectorAll('.markers [data-object]'));
const still = () => {
  body.dataset.scene = 'still';
  for (const button of controls) {
    button.hidden = false;
    button.style.removeProperty('left');
    button.style.removeProperty('top');
  }
};
const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'low-power' });
if (!gl) still();
else
  try {
    init();
  } catch (error) {
    still();
    console.warn('3D room unavailable.', error);
  }

function init() {
  const renderer = new T.WebGLRenderer({ canvas, context: gl, antialias: true });
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.042;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  const scene = new T.Scene();
  scene.background = new T.Color(0x18202c);
  const camera = new T.PerspectiveCamera(38, 1, 0.044, 30);
  const kit = workshop(scene);
  const hemi = new T.HemisphereLight(0xaecfff, 0x975856, 0.56);
  scene.add(hemi);
  kit.add(scene, new T.DirectionalLight(0x80bffb, 0.87), -3, 3, -3);
  kit.add(scene, new T.DirectionalLight(0xffce96, 0.31), 3, 2, 3);
  const power = hardware(kit);
  furnish(kit);
  kit.bake();
  power(body.dataset.power === 'on');

  const home = { yaw: -0.042, pitch: 0.36, near: 1, pan: 0 };
  let controlsState = { ...home };
  let goal = null;
  let nextFrame = 0;
  let transition = null;
  let width = 0,
    height = 0;
  let isStill = false;
  const ray = new T.Raycaster();
  const pointer = new T.Vector2();
  const target = new T.Vector3();
  const spare = new T.Vector3();
  const clamp = T.MathUtils.clamp;

  function config() {
    const { yaw, pitch, near, pan } = controlsState;
    const a = camera.aspect;
    const narrow = clamp((1.02 - a) / 0.57, 0, 1);
    const span = 5.16 - 0.66 * narrow;
    const dist = Math.max(4.36, span / (1.192 * a)) / near;
    const short = clamp((570 - height) / 175, 0, 1) * (a > 1.15 ? 1 : 0);
    const center = v(pan, 0.641 + 0.55 * narrow + 0.205 * short, -0.04);
    const elevation = pitch - 0.109 * narrow;
    const axis = v(Math.sin(yaw) * Math.cos(elevation), Math.sin(elevation), Math.cos(yaw) * Math.cos(elevation));
    const fov = clamp((2 * Math.atan(span / (2 * 4.36 * a)) * 180) / Math.PI, 39 + 3.8 * short, 61.6);
    return { eye: center.clone().addScaledVector(axis, dist), focus: center, fov };
  }
  function to(view, duration) {
    if (reduce.matches || !duration) {
      transition = null;
      target.copy(view.focus);
      camera.position.copy(view.eye);
      camera.fov = view.fov;
    } else {
      transition = {
        start: performance.now(),
        duration,
        from: { eye: camera.position.clone(), focus: target.clone(), fov: camera.fov },
        to: view,
      };
    }
    draw();
  }
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.8, Math.sqrt(3100000 / (width * height)));
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    to(config(), 0);
  }
  function view(name) {
    if (name === 'reset') controlsState = { ...home };
    const pos = kit.objects.get(name);
    if (!pos || name === 'back' || name === 'reset') {
      goal = null;
      to(config(), 405);
      return;
    }
    goal = name;
    const monitor = name === 'tower';
    if (monitor) power(true);
    const ctr = monitor ? v(-0.075, 0.918, -0.27) : pos.clone();
    const close = {
      tower: [0.16, 0.19, 1.72],
      sample: [0.26, 1.18, 0.65],
      printer: [0.34, 0.73, 1.24],
      note: [0.104, 0.103, 0.86],
      cup: [-0.23, 0.54, 0.96],
      photos: [-0.31, -0.147, 1.38],
    };
    const diff = v(...close[name]).multiplyScalar(Math.max(1, Math.min(1 / camera.aspect, 1.5)));
    to({ eye: ctr.clone().add(diff), focus: ctr, fov: 39 }, monitor ? 555 : 290);
  }
  function draw() {
    if (!nextFrame && !isStill) nextFrame = requestAnimationFrame(render);
  }
  function render(now) {
    nextFrame = 0;
    if (isStill) return;
    if (transition) {
      const { start, duration, from, to } = transition;
      const f = clamp((now - start) / duration, 0, 1);
      const t = f * f * (3 - 2 * f);
      camera.position.lerpVectors(from.eye, to.eye, t);
      target.lerpVectors(from.focus, to.focus, t);
      camera.fov = T.MathUtils.lerp(from.fov, to.fov, t);
      if (f < 1) draw();
      else transition = null;
    }
    camera.lookAt(target);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    if (body.dataset.scene !== 'ready') body.dataset.scene = 'ready';
    if (goal) return;
    for (const button of controls) {
      spare.copy(kit.objects.get(button.dataset.object)).project(camera);
      const x = (spare.x + 1) * width * 0.5,
        y = (1 - spare.y) * height * 0.5;
      button.hidden = x < 10 || x > width - 10 || y < 47 || y > height - 45 || spare.z > 1;
      button.style.left = Math.round(x) + 'px';
      button.style.top = Math.round(y) + 'px';
      button.style.setProperty('--shift', clamp(x, 82, width - 82) - x + 'px');
    }
  }
  function hit(e) {
    pointer.set((e.clientX / width) * 2 - 1, 1 - (e.clientY / height) * 2);
    ray.setFromCamera(pointer, camera);
    return ray.intersectObjects(kit.hits, false)[0]?.object.name;
  }
  function hover(id) {
    canvas.style.cursor = id ? 'pointer' : 'grab';
    for (const button of controls) button.classList.toggle('hover', button.dataset.object === id);
  }
  let drag = null;
  canvas.addEventListener('pointerdown', e => {
    if (e.button !== 0 || drag || goal) return;
    drag = { pointer: e.pointerId, x: e.clientX, y: e.clientY, start: { ...controlsState }, moved: false };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', e => {
    if (!drag) {
      if (e.pointerType === 'mouse') hover(hit(e));
      return;
    }
    if (drag.pointer !== e.pointerId) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    drag.moved = true;
    hover();
    canvas.style.cursor = 'grabbing';
    const sw = clamp(width, 440, 1900);
    controlsState.yaw = clamp(drag.start.yaw - (dx * 1.26) / sw, -0.62, 0.57);
    controlsState.pitch = clamp(drag.start.pitch + (dy * 0.67) / height, 0.105, 0.69);
    controlsState.pan = clamp(drag.start.pan - (dx * 2.62) / sw, -1.11, 1.11);
    to(config(), 0);
  });
  canvas.addEventListener('pointerup', e => {
    if (drag?.pointer !== e.pointerId) return;
    const id = drag.moved ? null : hit(e);
    drag = null;
    hover();
    if (id) window.dispatchEvent(new CustomEvent('corner:inspect', { detail: id }));
  });
  canvas.addEventListener('pointercancel', () => {
    drag = null;
    hover();
  });
  canvas.addEventListener('pointerleave', () => hover());
  canvas.addEventListener(
    'wheel',
    e => {
      if (goal || e.ctrlKey) return;
      e.preventDefault();
      const d = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
      controlsState.near = clamp(
        controlsState.near - Math.sign(d) * Math.min(0.138, Math.abs(d) * 0.0011),
        0.83,
        1.77
      );
      to(config(), 0);
    },
    { passive: false }
  );
  scene.addEventListener('repaint', draw);
  window.addEventListener('corner:focus', event => view(event.detail));
  window.addEventListener('resize', resize);
  window.addEventListener('pageshow', draw);
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    isStill = true;
    still();
  });
  canvas.addEventListener('webglcontextrestored', () => {
    isStill = false;
    renderer.shadowMap.needsUpdate = true;
    resize();
  });
  body.dataset.scene = 'building';
  resize();
}
