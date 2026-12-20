import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { grain, radial } from './paint.js';

export const v = (x, y, z) => new T.Vector3(x, y, z);
export const half = Math.PI / 2;
export const tau = Math.PI * 2;
export const standard = (color, options = {}) =>
  new T.MeshStandardMaterial({ color, roughness: 0.72, ...options });
export const unlit = (map, color = 0xffffff, options = {}) =>
  new T.MeshBasicMaterial({ map, color, toneMapped: false, ...options });
export const solid = (map, color = 0xffffff, options = {}) => standard(color, { map, ...options });

export function workshop(scene) {
  const fixed = new T.Group();
  scene.add(fixed);
  const objects = new Map();
  const hits = [];
  const materials = new Map();
  const wood = grain();
  const shade = radial('#190c09fb', 0.34);
  const palette = {
    desktop: solid(wood, 0xffefe0, { roughness: 0.57 }),
    walnut: solid(wood, 0x986f5c),
    oak: solid(wood, 0xecd6ad),
    ivory: standard(0xd4cead),
    black: standard(0x151917),
    enamel: standard(0x185348, { roughness: 0.33, metalness: 0.26 }),
    brass: standard(0xc58541, { metalness: 0.65, roughness: 0.4 }),
    steel: standard(0x858e89, { metalness: 0.5, roughness: 0.34 }),
    porcelain: standard(0xffecd3, { roughness: 0.25 }),
  };
  function add(parent, obj, x = 0, y = 0, z = 0) {
    parent.add(obj);
    obj.position.set(x, y, z);
    return obj;
  }
  function group(parent, x, y, z, rotation = 0) {
    const obj = add(parent, new T.Group(), x, y, z);
    obj.rotation.y = rotation;
    return obj;
  }
  function mesh(parent, geo, mat, x, y, z, cast = true) {
    if (!mat.isMaterial) {
      if (!materials.has(mat)) materials.set(mat, standard(mat));
      mat = materials.get(mat);
    }
    const item = add(parent, new T.Mesh(geo, mat), x, y, z);
    item.castShadow = cast && !mat.transparent && !mat.isMeshBasicMaterial;
    item.receiveShadow = !mat.transparent && !mat.isMeshBasicMaterial;
    return item;
  }
  function box(parent, x, y, z, w, h, d, mat, round = 0, cast = true) {
    const geo = round
      ? new RoundedBoxGeometry(w, h, d, 1, Math.min(round, w / 2, h / 2, d / 2))
      : new T.BoxGeometry(w, h, d);
    return mesh(parent, geo, mat, x, y, z, cast);
  }
  function panel(parent, x, y, z, w, h, mat, flat = false) {
    const o = mesh(parent, new T.PlaneGeometry(w, h), mat, x, y, z, false);
    if (flat) o.rotation.x = -half;
    return o;
  }
  function cyl(parent, x, y, z, r, h, mat, r2 = r, n = 32, open = false) {
    return mesh(parent, new T.CylinderGeometry(r, r2, h, n, 1, open), mat, x, y, z);
  }
  function face(parent, x, y, z, r, d, mat, n) {
    const out = cyl(parent, x, y, z, r, d, mat, r, n);
    out.rotation.x = half;
    return out;
  }
  function ring(parent, x, y, z, r, t, mat, flat = false) {
    const o = mesh(parent, new T.TorusGeometry(r, t, 8, 40), mat, x, y, z);
    if (flat) o.rotation.x = half;
    return o;
  }
  function oval(parent, x, y, z, w, h, d, mat) {
    const o = mesh(parent, new T.SphereGeometry(1, 22, 14), mat, x, y, z);
    o.scale.set(w, h, d);
    return o;
  }
  function rod(parent, p1, p2, r, mat, n = 14) {
    const a = v(...p1),
      b = v(...p2),
      vec = b.clone().sub(a);
    const center = a.clone().addScaledVector(vec, 0.5);
    const o = cyl(parent, center.x, center.y, center.z, r, vec.length(), mat, r, n);
    o.quaternion.setFromUnitVectors(v(0, 1, 0), vec.normalize());
    return o;
  }
  function tube(parent, points, r, mat, n = 28) {
    const curve = new T.CatmullRomCurve3(points.map(x => v(...x)));
    return mesh(parent, new T.TubeGeometry(curve, n, r, 8, false), mat, 0, 0, 0);
  }
  function contact(parent, x, y, z, w, d, alpha = 0.75) {
    const mat = unlit(shade, 0xffffff, { transparent: true, opacity: alpha, depthWrite: false });
    const o = panel(parent, x, y + 0.002, z, w, d, mat, true);
    o.renderOrder = 1;
    return o;
  }
  function glow(parent, x, y, z, size, color, opacity) {
    const mat = new T.SpriteMaterial({
      map: radial('#fffffffa'),
      color,
      blending: T.AdditiveBlending,
      opacity,
      depthWrite: false,
      transparent: true,
      toneMapped: false,
    });
    const obj = add(parent, new T.Sprite(mat), x, y, z);
    obj.scale.setScalar(size);
    obj.renderOrder = 5;
    return obj;
  }
  // Keep the pick volumes independent of decorative geometry and small cables.
  function pick(parent, id, center, size, anchor) {
    parent.updateWorldMatrix(true, false);
    const target = new T.Mesh(new T.BoxGeometry(...size), new T.MeshBasicMaterial({ side: T.DoubleSide }));
    target.position.set(...center);
    target.updateMatrix();
    target.matrixWorld.multiplyMatrices(parent.matrixWorld, target.matrix);
    target.name = id;
    hits.push(target);
    if (anchor) objects.set(id, v(...anchor).applyMatrix4(parent.matrixWorld));
  }
  // Merge repeated materials once, keeping only the screen and indicator
  // lamps dynamic. This avoids one draw call per key, screw or window slat.
  function bake() {
    fixed.updateMatrixWorld(true);
    const batches = new Map();
    fixed.traverse(o => {
      if (!o.isMesh) return;
      const key = o.material.uuid + '/' + o.castShadow;
      if (!batches.has(key)) batches.set(key, []);
      batches.get(key).push(o);
    });
    for (const group of batches.values()) {
      if (group.length < 2) continue;
      const geos = group.map(obj => {
        const geo = obj.geometry.index ? obj.geometry.toNonIndexed() : obj.geometry;
        geo.applyMatrix4(obj.matrixWorld);
        return geo;
      });
      const merged = mergeGeometries(geos);
      if (!merged) continue;
      const first = group[0];
      mesh(fixed, merged, first.material, 0, 0, 0, first.castShadow);
      for (const obj of group) obj.removeFromParent();
      for (const geo of geos) geo.dispose();
    }
  }
  return {
    scene,
    fixed,
    objects,
    hits,
    palette,
    add,
    group,
    mesh,
    box,
    panel,
    cyl,
    face,
    ring,
    oval,
    rod,
    tube,
    contact,
    glow,
    pick,
    bake,
  };
}
