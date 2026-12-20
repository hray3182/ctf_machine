import * as T from 'three';
import { workshop, v } from '../kit.js';
import { hardware } from '../hardware.js';
import { furnish } from '../study.js';
import { props, setProps } from './props.js';
import { cell } from './town.js';
import { buildBook } from './model.js';
import { staticView } from './still.js';

const clamp = T.MathUtils.clamp,
  mix = T.MathUtils.lerp;
const ease = t => t * t * (3 - 2 * t);
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const canvas = document.querySelector('#desk');
const viewport = document.querySelector('#viewport');
const wrap = document.querySelector('#targets');

export const onBook = name =>
  ['book', 'align', 'window', 'pull', 'reverse', 'compare', 'end', 'draft'].includes(name);
const reversed = name => ['reverse', 'compare', 'end'].includes(name);

export function makeView(choose, slide, scrub) {
  let last, room;
  const fallback = () => {
    if (room?.stop) room.stop();
    room = staticView(viewport, wrap, position);
    document.body.dataset.scene = 'still';
    if (last) room.refresh(last);
  };
  let gl;
  try {
    gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'low-power' });
  } catch {}
  if (gl) {
    try {
      room = renderDesk(gl);
      canvas.addEventListener(
        'webglcontextlost',
        e => {
          e.preventDefault();
          fallback();
        },
        { once: true }
      );
    } catch (err) {
      console.warn('Using the illustrated view.', err);
      fallback();
    }
  } else fallback();
  let drag;
  function hover(target) {
    if (!last) return;
    const direct = last.view === 'window' || (last.view === 'cup' && !last.lifted);
    canvas.style.cursor =
      target || direct
        ? 'pointer'
        : last.view === 'desk'
          ? 'grab'
          : last.view === 'align'
            ? 'move'
            : isTab()
              ? 'ew-resize'
              : 'default';
    for (const btn of wrap.querySelectorAll('[data-item]'))
      btn.classList.toggle('hover', btn.dataset.item === target);
  }
  function isTab() {
    return last?.view === 'pull' || last?.view === 'reverse';
  }
  function down(e) {
    if (
      !last ||
      drag ||
      e.button !== 0 ||
      !['align', 'desk', 'book', 'cup', 'window', 'pull', 'reverse'].includes(last.view)
    )
      return;
    drag = {
      x: e.clientX,
      y: e.clientY,
      id: e.pointerId,
      moved: false,
      view: last.view,
      aim: room.hit(e),
      progress: last.view === 'pull' ? last.walk : last.opposite,
    };
    room.anchor?.();
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e) {
    if (!drag) {
      if (e.pointerType === 'mouse') hover(room.hit(e));
      return;
    }
    if (e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (Math.hypot(dx, dy) < 7 && !drag.moved) return;
    drag.moved = true;
    canvas.style.cursor = 'grabbing';
    if (drag.view === 'desk') room.orbit?.(dx, dy);
    if (isTab()) {
      const reach = Math.min(viewport.clientWidth * 0.487, viewport.clientHeight * 0.693);
      scrub(clamp(drag.progress + dx / Math.max(80, reach), 0, 1));
    }
  }
  function up(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const { moved, x, y, aim, view } = drag;
    drag = null;
    hover();
    if (view !== last.view) return;
    if (view === 'window') {
      choose('draft');
      return;
    }
    if (view === 'cup' && !last.lifted) {
      choose('lift');
      return;
    }
    if (isTab()) return;
    if (!moved) {
      if (aim) choose(aim);
      return;
    }
    if (view === 'align') {
      const dx = e.clientX - x,
        dy = e.clientY - y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) > 16)
        slide(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up');
    } else if (view === 'book' && room.hit(e)) choose(room.hit(e));
  }
  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', () => {
    drag = null;
    hover();
  });
  canvas.addEventListener('pointerleave', () => hover());
  canvas.addEventListener(
    'wheel',
    e => {
      if (last?.view !== 'desk' || e.ctrlKey || !room.zoom) return;
      e.preventDefault();
      room.zoom(e.deltaY * (e.deltaMode ? 16 : 1));
    },
    { passive: false }
  );
  window.addEventListener('resize', () => room.resize());
  new ResizeObserver(() => room.resize()).observe(viewport);
  return {
    refresh(s, operation) {
      last = s;
      room.refresh(s, operation);
      hover();
    },
    reset() {
      room.reset?.();
    },
    project() {
      room.resize();
    },
  };
}

function renderDesk(gl) {
  const renderer = new T.WebGLRenderer({ canvas, context: gl, antialias: true });
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.074;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  const scene = new T.Scene();
  scene.background = new T.Color(0x161f29);
  const camera = new T.PerspectiveCamera(38, 1, 0.015, 32);
  const k = workshop(scene);
  k.book = props();
  const hemi = new T.HemisphereLight(0xc3ddff, 0xd1745d, 0.63);
  scene.add(hemi);
  k.add(scene, new T.DirectionalLight(0x80bffb, 0.85), -3, 3, -3);
  k.add(scene, new T.DirectionalLight(0xffdfac, 0.48), 3, 2, 3);
  const power = hardware(k);
  furnish(k);
  const { sheet, beam, refresh: paintScreen } = setProps(k);
  const model = buildBook(k);
  const pool = k.add(scene, new T.PointLight(0xffdaad, 0.1, 2), 0, 1.15, 0.7);
  const amber = k.add(scene, new T.PointLight(0xff9f48, 0, 0.55), 0.48, 0.37, 1.095);
  k.bake();
  const ray = new T.Raycaster(),
    pointer = new T.Vector2(),
    plane = new T.Plane(v(0, 1, 0), -0.155);
  const defaults = { yaw: -0.053, pitch: 0.411, near: 1, pan: 0 };
  let tilt = { ...defaults },
    anchor;
  let width,
    height,
    frame = 0,
    dead = false,
    s,
    anim,
    now,
    op;
  let fence = null,
    submitted = 0,
    slow = 0;
  function pose() {
    const w = viewport.clientWidth,
      h = viewport.clientHeight;
    const a = w / h;
    const size = { w, h };
    function place(focus, offset, fov, extra = {}) {
      return { ...size, eye: focus.clone().add(offset), look: focus, fov, ...extra };
    }
    if (s.view === 'desk') {
      const { yaw, pitch, near, pan } = tilt;
      const narrow = clamp((1.11 - a) / 0.66, 0, 1);
      const span = 5.074 - 0.59 * narrow;
      const distance = Math.max(4.36, span / (1.175 * a)) / near;
      const center = v(pan, 0.615 + 0.38 * narrow, -0.016);
      const el = pitch - 0.097 * narrow;
      const axis = v(Math.sin(yaw) * Math.cos(el), Math.sin(el), Math.cos(yaw) * Math.cos(el));
      const fov = clamp((2 * Math.atan(span / (2 * 4.36 * a)) * 180) / Math.PI, 41, 62);
      return place(center, axis.multiplyScalar(distance), fov);
    }
    if (onBook(s.view)) {
      if (s.view === 'draft') {
        const focus = model.room.getWorldPosition(v(0, 0, 0)).add(v(0, 0, 0.066));
        return place(focus, v(0.031, 0.077, 0.357).multiplyScalar(Math.max(1, 0.94 / a)), 40);
      }
      const look = v(-0.045, 0.18, 0.645);
      const back = reversed(s.view);
      const zoom = back ? T.MathUtils.smoothstep(s.opposite, 0.065, 0.96) : 0;
      const d = mix(Math.max(2.07, 2.71 / a), Math.max(0.716, 0.915 / a), zoom);
      const tilt = mix(s.view === 'pull' ? 0.89 : back ? 0.831 : 1.018, 0.458, zoom);
      if (back) look.lerp(v(-0.585, 0.282, 0.339), zoom);
      return place(look, v(0, Math.sin(tilt) * d, Math.cos(tilt) * d), 41, { map: true, d, tilt });
    }
    const view = ['bench', 'press'].includes(s.view) ? 'console' : s.view;
    const spot = {
      phone: [
        [-1.61, 0.134, 0.59],
        [0.196, 1.189, 0.65],
      ],
      note: [
        [0.643, 0.524, -0.161],
        [0.055, 0.094, 0.998],
      ],
      cup: [
        [1.772, 0.096, 0.816],
        [-0.12, 1.15, 0.426],
      ],
      photos: [
        [1.448, 1.64, -0.966],
        [-0.418, 0.205, 1.12],
      ],
      printer: [
        [-1.418, 0.241, 0.057],
        [0.178, 0.627, 1.08],
      ],
      console: [
        [-0.047, 0.892, -0.25],
        [0.026, 0.273, 2.177],
      ],
      thread: [
        [-1.61, 0.134, 0.59],
        [0.196, 1.189, 0.65],
      ],
    }[view] || [
      [0, 0.74, 0],
      [0, 1.6, 3.9],
    ];
    return place(v(...spot[0]), v(...spot[1]).multiplyScalar(Math.max(1, 1.16 / a)), 40);
  }
  function goal() {
    const back = reversed(s.view);
    return {
      ...pose(),
      open: +onBook(s.view),
      lift: +s.lifted,
      print: +s.printed,
      turn: +back,
      dark: back ? 0.96 : s.view === 'pull' ? 0.58 : 0,
    };
  }
  function transition(ms, operation) {
    if (!s || !width || !height) return;
    const end = goal();
    if (!now || !ms || reduce.matches || slow >= 2) {
      now = end;
      anim = null;
    } else anim = { start: performance.now(), ms, from: now, to: end, operation };
    draw();
  }
  function refresh(state, operation) {
    const prev = s;
    s = state;
    power(s.powered);
    paintScreen(s);
    if (prev?.view !== 'desk' && s.view === 'desk') tilt = { ...defaults };
    op = operation;
    const switched = prev?.view !== s.view;
    if (switched) renderer.shadowMap.needsUpdate = true;
    if (!switched && operation === 'live') {
      transition(0);
      return;
    }
    transition(
      switched
        ? s.view === 'draft'
          ? 1040
          : s.view === 'reverse'
            ? 1250
            : 600
        : operation === 'flip' || operation === 'turn'
          ? 505
          : 340,
      operation
    );
  }
  function resize() {
    if (dead) return;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    if (w !== width || h !== height) {
      width = w;
      height = h;
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.86, Math.sqrt(3080000 / (w * h))));
      renderer.setSize(w, h, false);
      transition(0);
    } else if (s && (!anim || anim.to.w !== viewport.clientWidth || anim.to.h !== viewport.clientHeight)) {
      if (now?.w !== viewport.clientWidth || now?.h !== viewport.clientHeight) transition(0);
      else draw();
    }
  }
  function draw() {
    if (!frame && !dead) frame = requestAnimationFrame(render);
  }
  function render(time) {
    frame = 0;
    if (!s || !now || dead) return;
    // Keep at most one unfinished frame on slower GPUs. Drop obsolete
    // intermediate poses instead of making input wait behind them.
    if (fence) {
      const status = gl.clientWaitSync(fence, 0, 0);
      const wait = performance.now() - submitted;
      if (status === gl.TIMEOUT_EXPIRED && wait < 1400) {
        if (wait > 190 && anim) slow = Math.max(slow, 1);
        draw();
        return;
      }
      gl.deleteSync(fence);
      fence = null;
      if (anim && wait > 250 && time - anim.start > 200) slow = Math.min(2, slow + 1);
    }
    let f = 1,
      t = 1;
    if (anim) {
      const { start, ms, from, to } = anim;
      f = clamp((time - start) / ms, 0, 1);
      t = ease(f);
      now = { ...to, eye: from.eye.clone().lerp(to.eye, t), look: from.look.clone().lerp(to.look, t) };
      for (const key of ['fov', 'w', 'h', 'open', 'lift', 'print', 'turn', 'dark'])
        now[key] = mix(from[key], to[key], t);
      if (from.map && to.map) {
        const d = mix(from.d, to.d, t),
          el = mix(from.tilt, to.tilt, t);
        now.eye = now.look.clone().add(v(0, d * Math.sin(el), d * Math.cos(el)));
      }
      if (f < 1) draw();
      else {
        now = to;
        anim = null;
        renderer.shadowMap.needsUpdate = true;
      }
    }
    const arc = Math.sin(t * Math.PI);
    const { lift, open, turn } = now;
    camera.position.copy(now.eye);
    camera.lookAt(now.look);
    camera.fov = now.fov;
    camera.setViewOffset(now.w, now.h, 0, 0, width, height);
    const { mug } = k.book;
    mug.position.set(
      1.678 + lift * 0.414,
      0.013 + lift * 0.068 + Math.sin(lift * Math.PI) * 0.186,
      0.872 - lift * 0.019
    );
    mug.rotation.y = 0.21 - lift * 0.17;
    sheet.scale.z = 0.008 + 0.992 * now.print;
    sheet.visible = now.print > 0.002;
    beam.material.opacity = now.print * 0.61;
    hemi.intensity = 0.63 + open * 0.48 - now.dark * 0.89;
    pool.intensity = open * (1 - now.dark) * 0.97;
    const back = reversed(s.view);
    amber.position.set(back ? -0.617 : 0.48, 0.367, back ? 0.537 : 1.095);
    amber.intensity = s.stamped && s.view !== 'pull' ? (back ? 0.086 * s.opposite : 0.033) : 0;
    renderer.toneMappingExposure = 1.074 - now.dark * 0.394;
    const filmMove = op === 'turn' || op === 'flip' || op === 'slide';
    model.update(s, {
      open,
      land: op === 'place' ? arc : 0,
      shift: filmMove ? arc : 0,
      travel: op === 'turn' ? halfAngle(t) : 0,
      flip: op === 'flip' ? Math.PI * (1 - t) : 0,
      turn,
    });
    const sw = Math.min(width, Math.ceil(now.w) + 18);
    const sh = Math.min(height, Math.ceil(now.h) + 18);
    renderer.setScissorTest(sw < width || sh < height);
    renderer.setScissor(0, height - sh, sw, sh);
    renderer.render(scene, camera);
    if (!reduce.matches) {
      submitted = performance.now();
      fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
    }
    document.body.dataset.scene = 'live';
    wrap.classList.toggle('animating', !!anim && anim.from.w !== anim.to.w && t < 0.72);
    for (const b of wrap.querySelectorAll('[data-spot]')) {
      const key = b.dataset.spot;
      let pt;
      if (/^\d+$/.test(key)) pt = model.surface.localToWorld(cell(+key, 0.02).add(v(0, 0, 0.124)));
      else if (key === 'lit') pt = model.room.getWorldPosition(v(0, 0, 0)).add(v(0, 0.12, 0));
      else if (key === 'point') pt = model.surface.localToWorld(cell(9, 0.321).add(v(0.199, 0, -0.093)));
      else pt = k.objects.get(key)?.clone();
      if (!pt) continue;
      pt.project(camera);
      position(b, ((pt.x + 1) * width) / 2, ((1 - pt.y) * height) / 2);
    }
  }
  function halfAngle(t) {
    return Math.PI * 0.5 * (1 - t);
  }
  function hit(e) {
    if (!s || !width || !height) return;
    pointer.set((e.clientX / width) * 2 - 1, 1 - (e.clientY / height) * 2);
    ray.setFromCamera(pointer, camera);
    if (s.view === 'desk') {
      const name = ray.intersectObjects(k.hits, false)[0]?.object.name;
      return name === 'monitor' ? 'tower' : name;
    }
    if (s.view === 'book' || s.view === 'align') {
      const origin = model.surface.getWorldPosition(v(0, 0, 0));
      const hit = v(0, 0, 0);
      let nearest = Infinity,
        result;
      for (let n = 1; n <= 9; n++) {
        const center = cell(n, 0.1).add(origin);
        const bounds = new T.Box3().setFromCenterAndSize(center, v(0.31, 0.194, 0.21));
        if (ray.ray.intersectBox(bounds, hit)) {
          const distance = hit.distanceTo(camera.position);
          if (distance < nearest) {
            result = String(n);
            nearest = distance;
          }
        }
      }
      if (result) return result;
      const p = ray.ray.intersectPlane(plane, v(0, 0, 0));
      if (!p) return;
      model.surface.worldToLocal(p);
      const x = Math.round(p.x / 0.508) + 1,
        y = Math.round(p.z / 0.346) + 1;
      if (Math.max(x, y) < 3 && Math.min(x, y) >= 0) return String(1 + x + 3 * y);
    }
  }
  scene.addEventListener('repaint', draw);
  resize();
  return {
    refresh,
    resize,
    hit,
    stop() {
      dead = true;
      cancelAnimationFrame(frame);
    },
    reset() {
      tilt = { ...defaults };
      transition(380);
    },
    anchor() {
      anchor = { ...tilt };
    },
    orbit(dx, dy) {
      const w = clamp(width, 450, 1720);
      tilt.yaw = clamp(anchor.yaw - (dx * 1.45) / w, -0.56, 0.56);
      tilt.pitch = clamp(anchor.pitch + (dy * 0.77) / height, 0.148, 0.824);
      tilt.pan = clamp(anchor.pan - (dx * 2.41) / w, -1.03, 1.03);
      transition(0);
    },
    zoom(delta) {
      tilt.near = clamp(tilt.near - Math.sign(delta) * Math.min(0.133, Math.abs(delta) * 0.001), 0.82, 1.66);
      transition(0);
    },
  };
}

function position(node, x, y) {
  const w = viewport.clientWidth,
    h = viewport.clientHeight;
  node.style.left = Math.round(x) + 'px';
  node.style.top = Math.round(y) + 'px';
  node.style.setProperty('--offset', clamp(x, 45, w - 45) - x + 'px');
  node.hidden = x < 2 || x > w - 2 || y < 4 || y > h - 3;
}
