import * as T from 'three';
import { workshop, v } from '../kit.js';
import { hardware } from '../hardware.js';
import { furnish } from '../study.js';
import { setup, details } from './props.js';

const canvas = document.querySelector('#scene');
const spots = Array.from(document.querySelectorAll('#markers [data-hit]'));
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = T.MathUtils.clamp;
const still = () => {
  document.body.dataset.scene = 'still';
  for (const s of spots) {
    s.style.left = '';
    s.style.top = '';
    s.hidden = false;
  }
};
try {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'low-power' });
  if (!gl) still();
  else start(gl);
} catch (err) {
  console.warn('Fixed camera', err);
  still();
}

function start(gl) {
  const renderer = new T.WebGLRenderer({ canvas, context: gl, antialias: true });
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.055;
  Object.assign(renderer.shadowMap, {
    enabled: true,
    type: T.PCFShadowMap,
    autoUpdate: false,
    needsUpdate: true,
  });
  const scene = new T.Scene();
  scene.background = new T.Color(0x192332);
  const camera = new T.PerspectiveCamera(41, 1, 0.04, 35);
  const k = workshop(scene);
  scene.add(new T.HemisphereLight(0xb3d4ff, 0x975856, 0.57));
  k.add(scene, new T.DirectionalLight(0x80bffd, 0.91), -3, 3, -3);
  k.add(scene, new T.DirectionalLight(0xffce96, 0.32), 3, 2, 3);
  setup(k);
  const power = hardware(k);
  furnish(k);
  const paint = details(k, power, draw);
  k.bake();
  const ray = new T.Raycaster(),
    pointer = new T.Vector2(),
    focus = v(0, 0, 0),
    spare = v(0, 0, 0);
  const origin = { yaw: -0.057, pitch: 0.375, pan: 0, zoom: 1 };
  let state = { ...origin },
    width,
    height,
    track,
    drag,
    off = false,
    scheduled = false;
  let target = document.body.dataset.focus || 'desk',
    done = document.body.dataset.stage === 'done';
  let print = +done,
    lift = 0,
    flip = 0;
  function free() {
    const { pitch, yaw, zoom, pan } = state;
    const a = camera.aspect,
      portrait = clamp((1.1 - a) / 0.68, 0, 1);
    const span = 5.35 - 0.9 * portrait;
    const distance = Math.max(4.3, span / (1.165 * a)) / zoom;
    const fov = clamp((2 * Math.atan(span / (8.6 * a)) * 180) / Math.PI, 43, 61.6);
    const center = v(pan, 0.724 + 0.39 * portrait, -0.055),
      el = pitch - 0.082 * portrait;
    const axis = v(Math.sin(yaw) * Math.cos(el), Math.sin(el), Math.cos(yaw) * Math.cos(el));
    return { eye: center.clone().addScaledVector(axis, distance), center, fov };
  }
  function cameraView() {
    const a = camera.aspect;
    const map = {
      monitor: [-0.02, 0.3, 2.25],
      tower: [-0.5, 0.34, 1.85],
      phone: [-0.04, 1.15, 0.56],
      printer: [0.03, 0.48, 1.12],
      cup: [-0.13, 1, 0.36],
      note: [0.15, 0.1, 0.94],
      photos: [-0.65, 0.14, 1.75],
    };
    const key = target === 'reverse' ? 'photos' : target;
    if (!map[key]) return free();
    let center = k.objects.get(key).clone();
    if (target === 'printer') center.set(-1.46, 0.183, 0.15);
    if (target === 'cup') center.set(1.678, 0.04, 0.872);
    if (target === 'monitor') center.y = 0.915;
    const portrait = clamp((0.94 - a) / 0.45, 0, 1);
    if (key === 'photos') center.y -= 0.138 * portrait;
    const eye = center
      .clone()
      .add(v(...map[key]).multiplyScalar(clamp(1.2 / a, 0.95, key === 'photos' ? 1.48 : 2.1)));
    return { center, eye, fov: 39 };
  }
  function move(ms) {
    const view = cameraView();
    if (!ms || reduce.matches) {
      track = null;
      camera.position.copy(view.eye);
      camera.fov = view.fov;
      focus.copy(view.center);
      lift = +(target === 'cup');
      print = +done;
      flip = +(target === 'reverse');
    } else {
      track = {
        view,
        at: performance.now(),
        ms,
        eye: camera.position.clone(),
        center: focus.clone(),
        fov: camera.fov,
        print,
        lift,
        flip,
      };
    }
    draw();
  }
  function draw() {
    if (!off && !scheduled) {
      scheduled = true;
      requestAnimationFrame(render);
    }
  }
  function render(now) {
    scheduled = false;
    if (off) return;
    if (track) {
      const from = track,
        to = from.view;
      const u = clamp((now - from.at) / from.ms, 0, 1),
        t = u * u * (3 - 2 * u);
      camera.position.lerpVectors(from.eye, to.eye, t);
      focus.lerpVectors(from.center, to.center, t);
      camera.fov = T.MathUtils.lerp(from.fov, to.fov, t);
      lift = T.MathUtils.lerp(from.lift, +(target === 'cup'), t);
      flip = T.MathUtils.lerp(from.flip, +(target === 'reverse'), t);
      print = T.MathUtils.lerp(from.print, +done, clamp(2 * t - 0.9, 0, 1));
      if (u < 1) draw();
      else track = null;
    }
    paint(print, lift, target === 'tower', done, flip);
    camera.lookAt(focus);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    if (document.body.dataset.scene !== 'ready') document.body.dataset.scene = 'ready';
    if (target === 'desk')
      for (const s of spots) {
        spare.copy(k.objects.get(s.dataset.hit)).project(camera);
        const x = ((spare.x + 1) * width) / 2,
          y = ((1 - spare.y) * height) / 2;
        s.hidden = x < 10 || x > width - 10 || y < 55 || y > height - 77 || spare.z > 1;
        s.style.left = Math.round(x) + 'px';
        s.style.top = Math.round(y) + 'px';
        s.style.setProperty('--nudged', clamp(x, 58, width - 58) - x + 'px');
      }
  }
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.8, Math.sqrt(2750000 / (width * height))));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    move(0);
  }
  function pick(e) {
    const b = canvas.getBoundingClientRect();
    pointer.set(((e.clientX - b.left) / width) * 2 - 1, 1 - ((e.clientY - b.top) / height) * 2);
    ray.setFromCamera(pointer, camera);
    if (target !== 'desk') {
      if (target === 'printer' && done && print > 0.7 && ray.intersectObject(k.book.printout, true).length)
        return 'receipt';
      if ((target === 'photos' || target === 'reverse') && ray.intersectObject(k.book.flipCard, true).length)
        return target === 'photos' ? 'reverse' : 'photos';
      return;
    }
    return ray.intersectObjects(k.hits, false)[0]?.object.name;
  }
  function hover(id) {
    canvas.style.cursor = id ? 'pointer' : target === 'desk' ? 'grab' : 'default';
    for (const s of spots) s.classList.toggle('hover', s.dataset.hit === id);
  }
  canvas.onpointerdown = (e) => {
    if (drag || e.button !== 0) return;
    if (target !== 'desk' && !pick(e)) return;
    canvas.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, state: { ...state }, moved: false };
  };
  canvas.onpointermove = (e) => {
    if (!drag) {
      if (e.pointerType === 'mouse') hover(pick(e));
      return;
    }
    if (drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    drag.moved = true;
    hover();
    if (target !== 'desk') return;
    canvas.style.cursor = 'grabbing';
    state.yaw = clamp(drag.state.yaw - (dx * 1.2) / width, -0.64, 0.57);
    state.pitch = clamp(drag.state.pitch + (dy * 0.76) / height, 0.08, 0.77);
    state.pan = clamp(drag.state.pan - (dx * 2.65) / width, -1.23, 1.23);
    move(0);
  };
  canvas.onpointerup = (e) => {
    if (drag?.id !== e.pointerId) return;
    const hit = drag.moved ? null : pick(e);
    drag = null;
    hover();
    if (hit) window.dispatchEvent(new CustomEvent('desk:hit', { detail: hit }));
  };
  canvas.onpointercancel = () => {
    drag = null;
    hover();
  };
  canvas.onpointerleave = () => hover();
  canvas.addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey || target !== 'desk') return;
      e.preventDefault();
      state.zoom = clamp(state.zoom * Math.exp(-Math.sign(e.deltaY) * 0.105), 0.88, 1.75);
      move(0);
    },
    { passive: false },
  );
  window.addEventListener('desk:focus', (e) => {
    const { view, finished } = e.detail;
    const fresh = finished && !done;
    target = view === 'reset' ? 'desk' : view;
    if (view === 'reset') state = { ...origin };
    done = !!finished;
    drag = null;
    hover();
    move(fresh ? 1300 : target === 'reverse' ? 640 : target === 'desk' ? 510 : 430);
  });
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    off = true;
    still();
  });
  window.addEventListener('resize', resize);
  scene.addEventListener('repaint', draw);
  window.addEventListener('pageshow', draw);
  resize();
}
