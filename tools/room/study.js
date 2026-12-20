import * as T from 'three';
import { random, choose, city, paper, paint, caption } from './paint.js';
import { standard, solid, unlit, tau } from './kit.js';

function plant(k, root, x, y, z, scale) {
  const { group, mesh, cyl, ring, tube, contact } = k;
  const pot = group(root, x, y, z);
  pot.scale.setScalar(scale);
  contact(pot, 0, 0, 0, 0.68, 0.55);
  cyl(pot, 0, 0.183, 0, 0.228, 0.339, 0xbc6b45, 0.15);
  cyl(pot, 0, 0.354, 0, 0.244, 0.066, 0xce7d54);
  cyl(pot, 0, 0.39, 0, 0.225, 0.012, 0x3c2b22);
  ring(pot, 0, 0.114, 0, 0.178, 0.012, 0xe4c99c, true);
  const colors = [0x2e653b, 0x3e8055, 0x629142, 0x4a8542, 0x92aa5f, 0x33614c];
  for (let i = 0; i < 25; i++) {
    const angle = i * 2.399;
    const reach = 0.1 + random() * 0.45;
    const h = 0.47 + random() * 0.27 + (0.55 - reach) * 0.56;
    const length = 0.21 + random() * 0.24;
    const end = [Math.cos(angle) * reach, h, Math.sin(angle) * reach];
    const start = [end[0] * 0.48, 0.42 + (h - 0.42) * 0.68, end[2] * 0.48];
    tube(pot, [[0, 0.34, 0], [start[0] * 0.4, 0.52, start[2] * 0.4], start], 0.007, 0x637743, 8);
    const leaf = group(pot, ...start);
    leaf.rotation.y = -angle;
    leaf.rotation.z = 1.25 - reach * 3 + random() * 0.43;
    const vertices = [],
      indices = [],
      uv = [];
    const width = length * (random() * 0.13 + 0.2);
    for (let s = 0; s <= 7; s++) {
      const u = s / 7;
      const f = Math.pow(Math.sin(u * Math.PI), 0.72);
      vertices.push(
        u * length,
        f * 0.07 - u * u * 0.034,
        -f * width,
        u * length,
        f * 0.1 - u * u * 0.034,
        0,
        u * length,
        f * 0.07 - u * u * 0.034,
        f * width
      );
      uv.push(u, 0, u, 0.5, u, 1);
      if (s)
        for (let j = 0; j < 2; j++) {
          const base = (s - 1) * 3 + j;
          indices.push(base, base + 1, base + 3, base + 1, base + 4, base + 3);
        }
    }
    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
    geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    const mat = standard(choose(colors), { side: T.DoubleSide });
    mesh(leaf, geometry, mat, 0, 0, 0);
  }
}
function windowFrame(k) {
  const { fixed, palette: p, group, panel, box, rod, tube, add, scene } = k;
  const wall = solid(paper('#9a987a', 27));
  box(fixed, 0, 1.15, -1.257, 13, 8.5, 0.15, wall, 0, false);
  const window = group(fixed, -1.129, 0.424, -1.144);
  const trim = 0x312a25;
  panel(window, 0, 1.578, 0.016, 4.07, 3.16, unlit(city(), 0xe4f6ff));
  for (let y of [0, 3.2]) {
    box(window, 0, y, 0.04, 4.25, 0.106, 0.225, p.walnut, 0.012, false);
    box(window, 0, y + 0.016, 0.16, 4.3, 0.05, 0.055, trim);
  }
  box(window, 0, -0.036, 0.128, 4.387, 0.1, 0.462, p.oak, 0.016);
  for (let x of [-2.064, -0.72, 0.716, 2.064]) {
    box(window, x, 1.6, 0.048, 0.093, 3.22, 0.196, p.walnut, 0.009, false);
    box(window, x, 1.6, 0.15, 0.058, 3.22, 0.04, trim);
  }
  for (const y of [0.372, 2.585]) {
    box(window, 0, y, 0.061, 4.07, 0.054, 0.119, p.walnut, 0.009, false);
  }
  for (let i = 0; i < 10; i++) {
    const b = box(window, 0, 3.1 - i * 0.121, 0.178, 4.131, 0.035, 0.163, 0x564538, 0.005, false);
    b.rotation.x = 0.37;
  }
  for (let x of [-1.75, 0.065, 1.764]) rod(window, [x, 2.01, 0.255], [x, 3.178, 0.255], 0.007, 0xc5a176);
  tube(
    window,
    [
      [-1.65, 2.868, 0.237],
      [-1.66, 1.452, 0.255],
      [-1.64, 0.889, 0.261],
      [-1.59, 1.572, 0.231],
      [-1.58, 2.688, 0.22],
    ],
    0.007,
    0xb6a589
  );
  const glow = add(scene, new T.PointLight(0xa5d8ff, 1.15, 4.6), -1.342, 1.786, -0.78);
  glow.decay = 2;
  // The hanging cards use the same two photographs as the front of the blog.
  const board = group(fixed, 1.773, 1.92, -1.135);
  box(board, 0, 0, 0, 1.487, 1.367, 0.08, p.walnut, 0.023);
  box(board, 0, 0, 0.046, 1.385, 1.266, 0.026, solid(paper('#936040', 108)));
  for (let x of [-0.674, 0.674]) for (let y of [-0.606, 0.606]) k.face(board, x, y, 0.065, 0.017, 0.016, p.brass);
  const pin = (x, y, z, col) => k.oval(board, x, y, z, 0.029, 0.029, 0.034, col);
  const reminder = group(board, 0.325, 0.237, 0.074);
  if (k.book) {
    reminder.position.set(-.373,-.306,.167);
    reminder.scale.setScalar(.77);
  }
  reminder.rotation.z = -0.07;
  box(reminder, 0, 0, 0, 0.536, 0.56, 0.013, 0xede0c2);
  if (!k.book) panel(reminder, 0, 0.232, 0.01, 0.536, 0.1, solid(caption('NOV  •  2023', '#97482e', '#ffead0')));
  const days = paint(340, 240, (c, w, h) => {
    c.fillStyle = '#f5ecd0';
    c.fillRect(0, 0, w, h);
    c.font = 'bold 25px monospace';
    c.textAlign = 'center';
    for (let i = 3; i < 33; i++) {
      c.fillStyle = i % 7 === 0 ? '#ab5344' : '#4c4a3a';
      c.fillText(i - 2, 29 + (i % 7) * 47, 30 + Math.floor(i / 7) * 44);
    }
    c.strokeStyle = '#9b392c';
    c.lineWidth = 4;
    c.beginPath();
    c.ellipse(29, 110, 20, 17, 0.13, 0, tau);
    c.stroke();
  });
  if (k.book) {
    panel(reminder, 0, 0, 0.009, 0.536, 0.56, solid(k.book.pin));
    k.book.pinboard = reminder;
  } else panel(reminder, 0, -0.049, 0.008, 0.515, 0.392, solid(days));
  if (k.book) pin(-.373,-.127,.196,0xe2a93c)
  else pin(0.331, 0.468, 0.118, 0xe2a93c);
  const photo = (x, y, z, turn, image, label) => {
    const frame = group(board, x, y, z);
    frame.rotation.z = turn;
    box(frame, 0, 0, 0, 0.444, 0.53, 0.009, 0xffedcb, 0.002);
    const map = new T.TextureLoader().load('/photos/' + image + '.webp', () => windowReady());
    map.colorSpace = T.SRGBColorSpace;
    map.repeat.set(1, 0.755);
    map.offset.set(0, 0.116);
    map.anisotropy = 4;
    panel(frame, 0, 0.028, 0.007, 0.389, 0.391, solid(map, 0xffffff, { emissiveMap: map, emissive: 0x695344 }));
    panel(frame, 0, -0.213, 0.007, 0.282, 0.055, solid(caption(label, '#fff1d4', '#432919')));
    if (k.book?.cardBack && image === '0815-cafe-corner') {
      const back = k.book.cardBack;
      panel(frame, 0, 0, -0.006, 0.438, 0.524, solid(back, 0xffffff, {emissiveMap: back, emissive: 0xb6a28f})).rotation.y = Math.PI;
      scene.attach(frame);
      k.book.flipCard = frame;
    }
    pin(x, y + 0.231, z + 0.037, 0xaf4329);
  };
  const windowReady = () => scene.dispatchEvent({ type: 'repaint' });
  photo(-0.345, 0.155, 0.086, 0.145, '0815-cafe-corner', '08 / 15');
  photo(0.044, -0.237, 0.124, -0.138, '0828-cat', '404');
  box(board, -0.435, -0.36, 0.072, 0.284, 0.232, 0.014, 0xe4c17e).rotation.z = -0.23;
  pin(-0.414, -0.294, 0.105, 0x526754);
  k.pick(board, 'photos', [-0.1, 0, 0.14], [1.28, 1.22, 0.15], [0.036, -0.219, 0.201]);
}
function lamp(k) {
  const { fixed, scene, palette: p, group, cyl, ring, face, rod, oval, glow, tube, contact, add } = k;
  const lamp = group(fixed, -2.11, 0, -0.246);
  const metal = standard(0x1a302e, { metalness: 0.4, roughness: 0.37 });
  contact(lamp, 0, 0, 0, 0.968, 0.828, 0.86);
  cyl(lamp, 0, 0.056, 0, 0.269, 0.108, metal, 0.303);
  ring(lamp, 0, 0.095, 0, 0.269, 0.011, p.brass, true);
  cyl(lamp, 0, 0.143, 0, 0.096, 0.099, p.enamel, 0.161);
  const points = [
    [0, 0.16, 0.001],
    [-0.17, 1.06, -0.08],
    [0.466, 1.617, 0.208],
  ];
  for (const [x, y, z] of points) {
    face(lamp, x, y, z, 0.077, 0.15, metal);
    face(lamp, x, y, z + 0.082, 0.042, 0.031, p.brass);
  }
  for (let offset of [-0.039, 0.039]) {
    rod(lamp, [offset, 0.166, 0.0], [-0.17 + offset, 1.081, -0.085], 0.02, metal);
    rod(lamp, [-0.191, 1.066 + offset, -0.08], [0.47, 1.615 + offset, 0.21], 0.016, metal);
  }
  tube(
    lamp,
    [
      [0.013, 0.219, 0],
      [-0.307, 0.73, -0.097],
      [-0.226, 1.091, -0.095],
      [0.067, 1.385, 0.03],
      [0.4, 1.69, 0.217],
      [0.509, 1.56, 0.24],
    ],
    0.012,
    0x242524
  );
  const shade = group(lamp, 0.516, 1.418, 0.241);
  shade.rotation.z = 0.33;
  shade.rotation.x = -0.292;
  cyl(shade, 0, 0.155, 0, 0.113, 0.228, p.enamel, 0.111);
  cyl(shade, 0, 0.187, 0, 0.119, 0.044, p.brass);
  cyl(shade, 0, -0.014, 0, 0.133, 0.311, p.enamel, 0.344, 48, true).material.side = T.DoubleSide;
  ring(shade, 0, -0.167, 0, 0.34, 0.012, p.brass, true);
  const inner = unlit(null, 0xffda91, { side: T.DoubleSide });
  cyl(shade, 0, -0.03, 0, 0.118, 0.284, inner, 0.329, 48, true);
  cyl(shade, 0, -0.14, 0, 0.305, 0.013, unlit(null, 0xffdf93));
  oval(shade, 0, -0.133, 0, 0.129, 0.117, 0.126, unlit(null, 0xfffbd9));
  glow(shade, 0, -0.236, 0.082, 0.97, 0xffac44, 0.28);
  const spot = add(scene, new T.SpotLight(0xffbd67, 10.5, 5.6, 1.18, 0.79, 2), -1.526, 1.199, 0.059);
  spot.target = add(scene, new T.Object3D(), -0.954, 0.034, 0.633);
  spot.castShadow = true;
  spot.shadow.mapSize.set(1024, 1024);
  spot.shadow.camera.near = 0.095;
  spot.shadow.camera.far = 5.2;
  spot.shadow.bias = -0.00019;
  spot.shadow.normalBias = 0.004;
  spot.shadow.radius = 3;
  add(scene, new T.PointLight(0xffa955, 1.15, 2.72), -1.46, 1.125, 0.162);
  const fill = add(scene, new T.PointLight(0xffba78, 1.2, 4.5), 2.12, 1.9, 1.51);
  fill.decay = 1.85;
}
function coffee(k) {
  const { fixed, palette: p, group, cyl, ring, tube, contact, pick, panel } = k;
  const base = group(fixed, 1.678, 0, 0.872, 0.21);
  contact(base, 0.084, 0, 0.016, 0.966, 0.644, 0.83);
  cyl(base, 0, 0.021, 0, 0.282, 0.038, 0x79513a);
  ring(base, 0, 0.043, 0, 0.246, 0.011, 0xb4966e, true);
  const mug = k.book ? group(k.scene, 1.678, 0.013, 0.872, 0.21) : base;
  if (k.book) {
    k.book.mug = mug;
    panel(base, 0, 0.045, 0, 0.408, 0.408, solid(k.book.coaster, 0xffffff, { transparent: true }), true);
  }
  cyl(mug, 0, 0.054, 0, 0.148, 0.039, p.porcelain);
  cyl(mug, 0, 0.223, 0, 0.199, 0.308, p.porcelain, 0.168, 48, true).material.side = T.DoubleSide;
  ring(mug, 0, 0.376, 0, 0.197, 0.011, p.porcelain, true);
  ring(mug, 0, 0.131, 0, 0.176, 0.011, 0x44726c, true);
  ring(mug, 0, 0.158, 0, 0.179, 0.005, 0x44726c, true);
  tube(
    mug,
    [
      [0.172, 0.31, 0],
      [0.311, 0.297, 0],
      [0.342, 0.218, 0],
      [0.261, 0.121, 0],
      [0.159, 0.134, 0],
    ],
    0.024,
    p.porcelain
  );
  cyl(mug, 0, 0.312, 0, 0.189, 0.008, standard(0x2e1609, { roughness: 0.22 }));
  ring(mug, 0, 0.315, 0, 0.184, 0.006, 0x6d3a1d, true);
  pick(mug, 'cup', [0.038, 0.195, 0], [0.534, 0.396, 0.39], [-0.042, 0.279, 0.16]);
  const mark = solid(caption('C.', '#ffecd3', '#34554e', 168));
  panel(mug, 0, 0.237, 0.19, 0.081, 0.071, mark).rotation.x = 0.085;
}
function furniture(k) {
  const { fixed, palette: p, group, box, panel, face, contact, cyl } = k;
  box(fixed, 0, -0.084, 0.04, 5.818, 0.158, 2.601, p.oak, 0.038);
  panel(fixed, 0, 0, 0.04, 5.764, 2.545, p.desktop, true);
  for (let i = 1; i < 5; i++) box(fixed, 0, 0.0001, -1.233 + i * 0.507, 5.772, 0.001, 0.003, 0x613621, 0, false);
  box(fixed, 0, -0.126, 0.046, 5.836, 0.059, 2.605, p.walnut, 0.012);
  box(fixed, 0, -0.269, 0.779, 5.577, 0.217, 0.244, p.walnut);
  for (const x of [-2.231, 2.231]) {
    box(fixed, x, -1.059, 0.044, 1.126, 1.851, 2.125, p.walnut, 0.028);
    for (let i = 0; i < 3; i++) {
      const y = -0.491 - i * 0.603;
      box(fixed, x, y, 1.111, 1.023, 0.568, 0.091, p.oak, 0.018);
      box(fixed, x, y + 0.101, 1.189, 0.372, 0.043, 0.122, p.brass, 0.016);
    }
  }
  box(fixed, 0, -2.06, -0.225, 12, 0.1, 12, p.walnut, 0, false);
  box(fixed, 0.2, -2.004, 1, 3.427, 0.012, 2.553, 0x243733, 0, false);
  box(fixed, 0, -1.856, -1.125, 7, 0.293, 0.151, p.walnut, 0, false);
  const rack = group(fixed, 2.581, 0.003, -0.662, -0.17);
  box(rack, 0, 1.574, -0.282, 1.141, 3.156, 0.086, p.walnut);
  for (const x of [-0.532, 0.542]) box(rack, x, 1.59, 0, 0.066, 3.18, 0.613, p.oak, 0.01);
  for (let level = 0; level < 4; level++) {
    box(rack, 0, level * 0.894 + 0.048, 0.015, 1.04, 0.083, 0.65, p.oak, 0.013);
    let at = -0.49;
    for (let n = 0; n < 11; n++) {
      const wide = 0.047 + random() * 0.105;
      const high = 0.392 + random() * 0.368;
      if (at + wide > 0.485) break;
      const center = at + wide * 0.5;
      const y = level * 0.894 + 0.093;
      const b = group(rack, center, y, 0.03 + random() * 0.062);
      box(
        b,
        0,
        high * 0.5,
        0,
        wide,
        high,
        0.395,
        choose([0x345555, 0xb4834e, 0x92604a, 0xa8987e, 0x345144, 0x704843, 0x3b4551]),
        0.006
      );
      box(b, 0, high - 0.008, 0, wide * 0.77, 0.022, 0.352, 0xceb995);
      for (let h of [0.061, 0.079, high - 0.102]) box(b, 0, h, 0.2, wide, 0.007, 0.005, 0xb89053);
      if (n % 2 === 0) box(b, 0, high * 0.57, 0.203, wide * 0.41, 0.115, 0.004, 0xccc1a2);
      at += wide + 0.006;
    }
  }
  const stack = group(fixed, 2.437, 0, 0.338, -0.135);
  contact(stack, 0, 0, 0, 1.21, 1.07, 0.68);
  for (let i = 0; i < 3; i++) {
    const b = group(stack, 0, 0.05 + 0.106 * i, 0, (random() - 0.5) * 0.3);
    const cover = [0x365454, 0x93553a, 0xb58c55][i];
    box(b, 0, 0, 0, 0.676, 0.088, 0.472, 0xcdb998, 0.009);
    box(b, 0, -0.047, 0, 0.695, 0.016, 0.485, cover, 0.006);
    box(b, 0, 0.047, 0, 0.695, 0.016, 0.485, cover, 0.006);
    box(b, 0, 0, 0.238, 0.69, 0.1, 0.021, cover, 0.009);
    for (let x of [-0.28, 0.28]) box(b, x, 0, 0.25, 0.008, 0.089, 0.004, p.brass);
  }
  plant(k, fixed, 2.462, 0.322, 0.344, 0.957);
  plant(k, fixed, -2.567, 0, -0.428, 1.37);
  plant(k, fixed, -2.576, 0.441, -0.904, 0.87);
  const shelf = group(fixed, 1.855, 2.724, -1.003);
  box(shelf, 0, 0, 0, 1.84, 0.082, 0.486, p.oak, 0.012);
  plant(k, shelf, -0.471, 0.041, 0, 0.783);
  const holders = group(fixed, -2.395, 0, 0.551);
  cyl(holders, 0, 0.211, 0, 0.163, 0.417, 0x597065, 0.136);
  cyl(holders, 0, 0.425, 0, 0.15, 0.006, 0x29291e);
  for (let n = 0; n < 11; n++) {
    const x = random() * 0.216 - 0.108,
      z = random() * 0.2 - 0.1;
    const h = 0.564 + random() * 0.209;
    k.rod(
      holders,
      [x, 0.175, z],
      [x * 1.82, h, z * 1.75],
      0.018,
      choose([0x252833, 0xbc6737, 0xd29d4c, 0x456552, 0xaec1b6]),
      8
    );
  }
  contact(holders, 0, 0, 0, 0.571, 0.431, 0.8);
  const books = group(fixed, -1.448, 0.45, -0.922, 0.06);
  for (let i = 0; i < 3; i++) {
    const book = group(books, 0, 0.032 + i * 0.076, 0, random() * 0.086);
    box(book, 0, 0, 0, 0.952, 0.073, 0.352, choose([0x66483c, 0x6a835d, 0xac8062]));
    box(book, 0, 0, 0.182, 0.9, 0.054, 0.015, 0xdac9a9);
  }
  const radio = group(fixed, -1.263, 0.043, -0.754);
  box(radio, 0, 0.24, 0, 0.46, 0.412, 0.12, p.walnut, 0.023);
  face(radio, 0, 0.278, 0.093, 0.119, 0.053, p.brass);
}
export function furnish(kit) {
  windowFrame(kit);
  furniture(kit);
  coffee(kit);
  lamp(kit);
}
