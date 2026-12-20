import * as T from 'three';
import { caption, sticky, screenMap, leather, slip, notebook, paint } from './paint.js';
import { standard, solid, unlit, half, tau } from './kit.js';

export function hardware(kit) {
  const { scene, fixed, palette: p, add, group, box, panel, cyl, face, ring, tube, contact, glow, pick } = kit;
  const black = p.black;
  const coal = 0x262d2d;
  const darkMetal = standard(0x333632, { metalness: 0.38, roughness: 0.42 });
  const backdrop = solid(leather(), 0xffffff, { roughness: 0.9 });
  box(fixed, 0.042, 0.012, 0.368, 2.45, 0.024, 1.42, 0x172726, 0.012);
  panel(fixed, 0.042, 0.025, 0.368, 2.422, 1.389, backdrop, true);
  // Monitor and stand
  const pc = group(fixed, -0.065, 0, -0.345, -0.028);
  const head = group(pc, 0, 0.906, 0.05);
  contact(pc, 0, 0.026, 0.1, 1.16, 0.87, 0.92);
  contact(pc, 0, 0.027, 0.07, 0.99, 0.62, 0.88);
  box(pc, 0, 0.061, 0.09, 0.81, 0.064, 0.48, darkMetal, 0.031);
  box(pc, 0, 0.099, 0.084, 0.74, 0.015, 0.404, coal, 0.004);
  box(pc, 0, 0.356, -0.053, 0.15, 0.552, 0.136, black, 0.026);
  box(pc, 0, 0.36, -0.003, 0.096, 0.51, 0.068, darkMetal, 0.015);
  ring(pc, 0, 0.184, 0.04, 0.032, 0.009, p.brass);
  box(head, 0, 0, -0.11, 1.51, 0.837, 0.175, black, 0.075);
  box(head, 0, 0, -0.008, 1.954, 1.224, 0.114, coal, 0.042);
  box(head, 0, 0.015, 0.043, 1.891, 1.133, 0.04, black, 0.02);
  const maps = kit.book?.screens ?? [screenMap(false), screenMap(true)];
  const picture = unlit(maps[0], 0xe5e2da);
  panel(head, 0, 0.015, 0.065, 1.827, 1.075, picture);
  const brand = solid(caption('C O R N E R', '#292d2d', '#e3e5da'), 0xffffff);
  panel(head, 0, -0.57, 0.052, 0.17, 0.042, brand);
  const status = unlit(null, 0xffbf63);
  face(head, 0.877, -0.57, 0.052, 0.009, 0.009, status);
  for (let x = 0.575; x < 0.8; x += 0.05) box(head, x, -0.61, 0.027, 0.031, 0.008, 0.021, black, 0.003);
  pick(head, 'monitor', [0, 0, 0], [1.95, 1.22, 0.18]);
  const post = group(head, 0.709, -0.412, 0.093);
  post.rotation.z = -0.095;
  post.rotation.x = -0.145;
  box(post, 0, 0, 0, 0.369, 0.335, 0.004, 0xffde72);
  panel(post, 0, 0, 0.003, 0.369, 0.335, solid(kit.book?.note ?? sticky()));
  pick(post, 'note', [0, 0, 0.02], [0.396, 0.355, 0.09], [0.087, 0.04, 0.07]);
  // Distinct side panel, filter, feet and an accessible front switch.
  const tower = group(fixed, 1.551, 0, -0.162, 0.115);
  const champagne = standard(0xdcd6b7, { metalness: 0.12, roughness: 0.45 });
  const shadowTint = 0x847d69;
  contact(tower, 0, 0, 0, 1.35, 1.81, 0.88);
  contact(tower, 0, 0.004, 0.05, 0.98, 1.56, 0.96);
  for (const x of [-0.23, 0.23]) for (const z of [-0.36, 0.36]) cyl(tower, x, 0.042, z, 0.07, 0.084, black);
  box(tower, 0, 0.763, 0, 0.694, 1.386, 1.05, 0x9c9b89, 0.045);
  box(tower, -0.347, 0.762, -0.021, 0.012, 1.26, 0.935, 0x6e7065, 0.005);
  box(tower, -0.357, 0.766, -0.022, 0.017, 1.242, 0.92, 0xb9b8a2, 0.008);
  for (let j = 0; j < 17; j++) {
    box(tower, -0.368, 0.272 + j * 0.035, -0.247, 0.008, 0.015, 0.33, black, 0.004);
  }
  for (const y of [0.19, 1.337])
    for (const z of [-0.424, 0.384]) {
      cyl(tower, -0.372, y, z, 0.015, 0.008, darkMetal).rotation.z = half;
    }
  box(tower, 0, 0.761, 0.49, 0.708, 1.412, 0.143, shadowTint, 0.031);
  box(tower, 0, 0.769, 0.534, 0.705, 1.395, 0.126, champagne, 0.035);
  box(tower, 0, 1.299, 0.599, 0.573, 0.174, 0.023, 0x646154, 0.01);
  box(tower, 0, 1.306, 0.612, 0.558, 0.145, 0.01, 0xc5c3aa, 0.004);
  box(tower, -0.007, 1.325, 0.62, 0.494, 0.016, 0.008, black, 0.004);
  box(tower, 0.192, 1.27, 0.621, 0.073, 0.023, 0.013, 0x817d6d, 0.005);
  face(tower, -0.209, 1.272, 0.622, 0.006, 0.006, black);
  for (let i = 0; i < 2; i++) {
    const x = -0.19 + i * 0.112;
    box(tower, x, 1.116, 0.6, 0.073, 0.037, 0.016, darkMetal, 0.005);
    box(tower, x, 1.115, 0.61, 0.062, 0.021, 0.008, black);
    box(tower, x, 1.113, 0.614, 0.05, 0.006, 0.005, 0x7d9689);
  }
  for (let x of [0.162, 0.231]) {
    ring(tower, x, 1.116, 0.604, 0.019, 0.005, p.steel);
    face(tower, x, 1.116, 0.602, 0.016, 0.007, black);
  }
  panel(tower, 0, 0.999, 0.6, 0.545, 0.046, solid(caption('CORNER  •  R03', '#494e46', '#f1d8a3', 750)));
  box(tower, 0, 0.545, 0.598, 0.552, 0.7, 0.022, 0x8a8069, 0.01);
  box(tower, 0, 0.545, 0.607, 0.528, 0.675, 0.014, 0x323b34, 0.005);
  const filter = paint(384, 512, (c, w, h) => {
    c.fillStyle = '#7e7969';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#161c1a';
    for (let i = 0; i < 44; i++)
      for (let j = 0; j < 30; j++) {
        c.beginPath();
        c.arc(6 + j * 13 + (i % 2) * 6.5, 4 + i * 12, 4.6, 0, tau);
        c.fill();
      }
  });
  panel(tower, 0, 0.545, 0.617, 0.508, 0.656, solid(filter));
  for (let i = 0; i < 5; i++) box(tower, 0, 0.301 + 0.076 * i, 0.625, 0.53, 0.009, 0.013, 0x9a9278, 0.004);
  face(tower, 0, 0.774, 0.628, 0.109, 0.039, darkMetal);
  ring(tower, 0, 0.774, 0.655, 0.081, 0.012, status);
  face(tower, 0, 0.774, 0.649, 0.068, 0.024, 0x3a443b);
  ring(tower, 0, 0.77, 0.665, 0.032, 0.0035, status);
  box(tower, 0, 0.807, 0.668, 0.017, 0.037, 0.004, 0x363d34);
  box(tower, 0, 0.806, 0.67, 0.008, 0.039, 0.005, status);
  face(tower, 0.069, 0.134, 0.605, 0.009, 0.01, unlit(null, 0x77d6a8));
  face(tower, 0.115, 0.134, 0.605, 0.009, 0.01, status);
  const led = glow(scene, 1.63, 0.78, 0.56, 0.47, 0xeb9b3c, 0.22);
  const backlight = add(scene, new T.PointLight(0x89cbea, 0.48, 1.78, 2), -0.1, 0.64, 0.096);
  pick(tower, 'tower', [0, 0.75, 0.055], [0.75, 1.48, 1.185], [-0.127, 0.971, 0.667]);
  // Cables are part of the scene, never part of the picking surface.
  tube(
    fixed,
    [
      [-0.11, 0.65, -0.511],
      [-0.11, 0.13, -0.635],
      [0.52, 0.045, -0.63],
      [1.03, 0.1, -0.728],
      [1.42, 0.33, -0.737],
    ],
    0.017,
    black
  );
  tube(
    fixed,
    [
      [1.36, 0.56, -0.71],
      [1.04, 0.25, -0.645],
      [0.92, 0.078, -0.556],
      [0.544, 0.03, -0.657],
      [0.255, 0.03, -0.97],
    ],
    0.018,
    black
  );
  tube(
    fixed,
    [
      [-1.54, 0.177, -0.42],
      [-1.01, 0.098, -0.57],
      [-0.56, 0.04, -0.557],
      [-0.5, 0.05, -0.92],
    ],
    0.016,
    black
  );
  if (!kit.book || kit.book.keyboard) keyboard(kit);
  printer(kit);
  return on => {
    picture.map = maps[+on];
    status.color.set(on ? 0x9af6d4 : 0xffb45d);
    led.material.color.set(on ? 0x68ffc1 : 0xeb9b3c);
    backlight.color.set(on ? 0x5cf9cc : 0x7ab1d9);
    backlight.intensity = on ? 0.46 : 0.255;
  };
}
function keyboard(kit) {
  const { fixed, group, box, oval, panel, tube, contact, pick } = kit;
  const board = group(fixed, -0.166, 0.03, 0.703, -0.064);
  contact(board, 0, 0, 0.023, 1.85, 0.92, 0.85);
  contact(board, 0, 0.001, 0, 1.7, 0.73, 0.9);
  box(board, 0, 0.038, 0, 1.48, 0.069, 0.558, 0xadaf9f, 0.027);
  box(board, 0, 0.074, 0, 1.42, 0.02, 0.505, 0x242a26, 0.01);
  const keyRows = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2],
    [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
    [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25],
    [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.75],
    [1.25, 1.25, 1.25, 6.25, 1.25, 1, 1, 1.75],
  ];
  const labels = [
    ['ESC', ...'1234567890-=', 'DEL'],
    ['TAB', ...'QWERTYUIOP[]', '|'],
    ['CAPS', ...'ASDFGHJKL;', "'", 'ENTER'],
    ['SHIFT', ...'ZXCVBNM,./', 'SHIFT'],
    ['CTRL', 'WIN', 'ALT', '', 'ALT', '◀', '▼', '▶'],
  ];
  const legends = [];
  keyRows.forEach((row, y) => {
    let x = -0.6975;
    row.forEach((units, i) => {
      const width = units * 0.093;
      const center = x + width * 0.5;
      const z = -0.19 + y * 0.095;
      x += width;
      const color =
        (y === 0 && !i) || (y === 2 && i === row.length - 1)
          ? 0xd37846
          : (units > 1 && units < 5) || (y === 4 && i > 4)
            ? 0x537b72
            : 0xe2decd;
      box(board, center, 0.106, z, width - 0.009, 0.051, 0.083, color, 0.012);
      legends.push({ text: labels[y][i], x: center, z, accent: color !== 0xe2decd });
    });
  });
  // One transparent label atlas sits just above the sculpted keycaps.
  const legendMap = paint(1440, 530, (ctx, w, h) => {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const { text, x, z, accent } of legends) {
      ctx.fillStyle = accent ? '#fff3db' : '#2b3937';
      ctx.font = 'bold ' + (text.length > 1 ? 23 : 34) + 'px monospace';
      ctx.fillText(text, w / 2 + x * 1000, h / 2 + z * 1000);
    }
  });
  panel(
    board,
    0,
    0.1325,
    0,
    1.44,
    0.53,
    solid(legendMap, 0xffffff, { transparent: true, depthWrite: false }),
    true
  );
  pick(board, 'monitor', [0, 0.08, 0], [1.51, 0.16, 0.59]);
  tube(
    fixed,
    [
      [-0.436, 0.104, 0.442],
      [-0.549, 0.055, 0.32],
      [-0.494, 0.046, 0.14],
      [-0.702, 0.046, 0.05],
      [-0.682, 0.046, -0.586],
    ],
    0.011,
    0x202422
  );
  const mouse = group(fixed, 0.877, 0.026, 0.637, -0.116);
  contact(mouse, 0, 0, 0.01, 0.44, 0.61, 0.87);
  oval(mouse, 0, 0.062, 0.011, 0.128, 0.076, 0.204, 0x1d2120);
  oval(mouse, 0, 0.078, 0.021, 0.129, 0.077, 0.202, 0xbac1ab);
  box(mouse, 0, 0.132, -0.082, 0.007, 0.04, 0.135, 0x353932, 0.003, false);
  oval(mouse, 0, 0.158, -0.052, 0.016, 0.014, 0.033, 0x303431);
  tube(
    fixed,
    [
      [0.897, 0.102, 0.45],
      [0.9, 0.061, 0.33],
      [0.809, 0.043, 0.222],
      [0.837, 0.048, 0.043],
      [0.994, 0.046, -0.166],
      [1.05, 0.052, -0.582],
    ],
    0.009,
    0x20221e
  );
  pick(mouse, 'monitor', [0, 0.07, 0], [0.27, 0.17, 0.414]);
}

function printer(kit) {
  const { fixed, palette: p, group, box, cyl, face, panel, ring, contact, pick, rod } = kit;
  const base = group(fixed, -1.484, 0, -0.272, 0.158);
  contact(base, 0, 0, 0, 1.22, 0.92, 0.72);
  box(base, 0, 0.172, 0, 0.799, 0.313, 0.513, 0x27403c, 0.045);
  box(base, 0, 0.324, -0.009, 0.821, 0.075, 0.543, 0xa6a08c, 0.03);
  box(base, 0, 0.375, -0.015, 0.742, 0.033, 0.415, 0x3a443f, 0.014);
  for (let n = 0; n < 3; n++) {
    const x = (n - 1) * 0.233;
    cyl(base, x, 0.41, -0.041, 0.102, 0.04, [0xe49e54, 0x65a393, 0xa8563c][n]);
    ring(base, x, 0.431, -0.041, 0.083, 0.008, 0xe3d7ae, true);
    cyl(base, x, 0.437, -0.041, 0.038, 0.025, p.black);
    cyl(base, x, 0.454, -0.041, 0.017, 0.014, p.steel);
    panel(base, x, 0.395, 0.115, 0.108, 0.063, solid(caption('ABC'[n], '#343d35', '#f5e6c1', 188)), true);
  }
  box(base, 0, 0.223, 0.259, 0.621, 0.056, 0.02, 0x17231d, 0.009);
  box(base, 0, 0.198, 0.295, 0.591, 0.014, 0.088, 0x4f5a4d, 0.006);
  if (kit.book) kit.book.slot = base;
  else box(base, -0.029, 0.204, 0.329, 0.414, 0.003, 0.118, 0xeeebd9).rotation.x = 0.08;
  panel(base, -0.101, 0.102, 0.26, 0.32, 0.084, solid(caption(kit.book?.badge || 'R-03', '#213530', '#e1dbb9')));
  for (const x of [0.196, 0.27]) face(base, x, 0.104, 0.261, 0.025, 0.018, x > 0.21 ? 0xc87549 : 0x81a794);
  pick(base, 'printer', [0, 0.222, 0], [0.88, 0.46, 0.61], [0.29, 0.48, 0.042]);
  const paper = group(fixed, -1.56, 0.005, 0.57, 0.192);
  contact(paper, 0.07, 0, 0.03, 1.19, 1.25, 0.47);
  const book = group(paper, -0.15, 0, 0.014, 0.09);
  box(book, 0, 0.019, 0.027, 0.612, 0.035, 0.787, 0x425a52, 0.014);
  box(book, 0, 0.049, 0.026, 0.584, 0.028, 0.759, 0xd8cbb7, 0.005);
  panel(book, 0, 0.064, 0.026, 0.578, 0.755, solid(notebook()), true);
  for (let i = 0; i < 10; i++) ring(book, -0.283, 0.05, -0.27 + 0.064 * i, 0.033, 0.006, p.steel);
  if (kit.book) {
    kit.book.paper = paper;
    return;
  }
  const roll = group(paper, 0.034, 0.067, 0, -0.19);
  box(roll, 0, 0.006, 0, 0.475, 0.012, 0.741, 0xffedcf, 0.004);
  panel(roll, 0, 0.013, 0, 0.475, 0.741, solid(slip()), true);
  rod(paper, [-0.477, 0.064, 0.389], [-0.282, 0.092, -0.22], 0.018, 0x2f615a);
  rod(paper, [-0.495, 0.061, 0.441], [-0.473, 0.064, 0.38], 0.009, p.brass);
  pick(roll, 'sample', [0, 0.01, 0], [0.619, 0.097, 0.831], [0, 0.05, 0.125]);
}
