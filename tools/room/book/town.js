import * as T from 'three';
import { paint } from '../paint.js';
import { tau, unlit, standard, v, workshop } from '../kit.js';
import { lettering } from './props.js';

export const places = ['咖啡廳', '宿舍', '超商', '公司', '捷運站', '電影院', '飲料店', '學校門口', '阿哲家'];
export const stepX = 0.508,
  stepZ = 0.346;
export const cell = (n, h = 0) => v((((n - 1) % 3) - 1) * stepX, h, (Math.floor((n - 1) / 3) - 1) * stepZ);
export const stampLetters = ['A', 'B', 'C', '★'];

const red = 0xc95131,
  green = 0x1a7067,
  ink = 0x293a43,
  paper = 0xffe8b3,
  cream = 0xfff4d8,
  ochre = 0xd69339;
const sky = 0x6eabb0,
  wine = 0x84362b;
const light = unlit(null, 0xffdc83),
  panes = standard(0x304956, { roughness: 0.24 });
const sign = (name, bg = '#214449', fg = '#fff2c5') =>
  unlit(
    paint(384, 112, (c, w, h) => {
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);
      lettering(c, name, 192, 84, 74, fg);
    })
  );

function block(k, n) {
  const { group, box, panel, face, ring, cyl, oval, rod, fixed } = k;
  const b = group(fixed, cell(n).x, 0.012, 0);
  function slab(x, y, z, w, h, d, color, r = 0) {
    return box(b, x, y, z, w, h, d, color, r);
  }
  function roof(x, y, z, w, d, color) {
    slab(x, y, z, w, 0.019, d, color, 0.003);
    slab(x, y + 0.01, z, w - 0.024, 0.011, d - 0.024, paper);
  }
  function pane(x, y, z, w = 0.026, h = 0.026, on = false) {
    slab(x, y, z, w, h, 0.006, on ? light : panes);
    slab(x, y - h * 0.5, z, w + 0.003, 0.004, 0.009, cream);
  }
  function door(x, z, color) {
    slab(x, 0.036, z, 0.045, 0.073, 0.008, color);
    pane(x, 0.048, z + 0.004, 0.031, 0.033, true);
    face(b, x + 0.013, 0.024, z + 0.006, 0.003, 0.003, ochre, 7);
  }
  function awning(x, y, z, w, a, b) {
    for (let i = 0; i < 9; i++) {
      const color = i % 2 ? a : b,
        dx = x + ((i - 4) * w) / 9;
      slab(dx, y, z, w / 9, 0.007, 0.058, color).rotation.x = 0.43;
      slab(dx, y - 0.021, z + 0.026, w / 9, 0.019, 0.005, color, 0.002);
    }
  }
  function tree(x, z, h, color) {
    cyl(b, x, h * 0.33, z, 0.006, h * 0.65, wine, 0.009, 7);
    cyl(b, x, h * 0.7, z, 0.005, h * 0.92, color, h * 0.31, 7);
    cyl(b, x, h * 0.93, z, 0.001, h * 0.63, color, h * 0.25, 7);
  }
  function stripe(y, z, w, h, color) {
    slab(0, y, z, w, h, 0.004, color);
  }
  function letter(y, z, w, h, text, bg, fg) {
    panel(b, 0, y, z, w, h, sign(text, bg, fg));
  }
  function post(x, z) {
    cyl(b, x, 0.052, z, 0.005, 0.104, ink, 0.007, 8);
    cyl(b, x, 0.105, z, 0.011, 0.026, light, 0.009, 8);
    cyl(b, x, 0.122, z, 0.004, 0.013, green, 0.018, 8);
  }

  // Layered stock, brick edging and a folded lawn on each tab.
  slab(0, 0, 0, 0.413, 0.011, 0.236, [0xb1b784, 0xa5b6a0, 0xdad19b][n % 3], 0.005);
  slab(0, 0.005, 0.09, 0.379, 0.005, 0.035, paper);
  switch (n) {
    case 1: {
      slab(0, 0.065, -0.025, 0.237, 0.13, 0.132, 0xde985d);
      roof(0, 0.135, -0.025, 0.255, 0.155, wine);
      door(-0.064, 0.042, green);
      pane(0.04, 0.055, 0.042, 0.1, 0.067, true);
      slab(0.04, 0.05, 0.048, 0.005, 0.072, 0.005, green);
      awning(0, 0.102, 0.065, 0.24, red, cream);
      cyl(b, 0, 0.174, -0.025, 0.046, 0.056, cream, 0.031, 20);
      cyl(b, 0, 0.202, -0.025, 0.039, 0.004, 0x543528, 0.039, 20);
      ring(b, 0.043, 0.178, -0.025, 0.019, 0.006, cream);
      tree(-0.158, 0.006, 0.145, green);
      post(0.128, 0.055);
      break;
    }
    case 2: {
      slab(0, 0.093, -0.015, 0.243, 0.18, 0.132, 0xc78568);
      roof(0, 0.186, -0.015, 0.258, 0.15, ink);
      for (let i = 0; i < 5; i++)
        for (let j = 0; j < 3; j++) {
          pane((i - 2) * 0.045, 0.038 + j * 0.052, 0.053, 0.025, 0.034, (i + 2 * j) % 3 === 0);
        }
      for (let j = 0; j < 2; j++) slab(0, 0.06 + 0.05 * j, 0.058, 0.257, 0.009, 0.019, cream);
      door(-0.01, 0.064, green);
      cyl(b, 0.059, 0.225, -0.024, 0.027, 0.054, sky, 0.027, 16);
      cyl(b, 0.059, 0.256, -0.024, 0.002, 0.017, ink, 0.032, 16);
      tree(0.151, 0.012, 0.14, 0x669763);
      tree(-0.149, -0.034, 0.086, 0x5b826b);
      break;
    }
    case 3: {
      slab(-0.018, 0.064, -0.017, 0.249, 0.125, 0.138, cream);
      for (let i = 0; i < 5; i++) pane(-0.108 + i * 0.045, 0.046, 0.054, 0.041, 0.074, i === 1 || i === 3);
      stripe(0.112, 0.06, 0.3, 0.043, green);
      stripe(0.099, 0.065, 0.3, 0.01, red);
      slab(0, 0.137, -0.016, 0.296, 0.014, 0.175, green);
      letter(0.114, 0.069, 0.127, 0.032, '2 4 H', '#227a6b');
      tree(-0.166, 0.029, 0.108, 0x76914d);
      post(0.152, 0.036);
      break;
    }
    case 4: {
      slab(-0.043, 0.113, -0.017, 0.143, 0.221, 0.143, 0x44677a);
      slab(0.069, 0.063, -0.014, 0.083, 0.125, 0.147, sky);
      roof(-0.043, 0.225, -0.017, 0.154, 0.158, ink);
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 5; j++) {
          pane(-0.086 + i * 0.041, 0.029 + j * 0.041, 0.055, 0.026, 0.023, (i + j) % 3 === 1);
        }
      for (let i = 0; i < 5; i++) slab(-0.043, 0.046 + i * 0.041, -0.017, 0.147, 0.004, 0.146, sky);
      for (let i = 0; i < 2; i++) pane(0.065, 0.046 + i * 0.051, 0.062, 0.051, 0.032, true);
      cyl(b, -0.065, 0.253, -0.034, 0.003, 0.059, ink, 0.004, 7);
      tree(0.145, 0.033, 0.131, green);
      post(-0.149, 0.054);
      break;
    }
    case 5: {
      slab(0, 0.023, -0.025, 0.251, 0.038, 0.157, 0xd1b887);
      for (let j = 0; j < 4; j++) slab(0, 0.032 - j * 0.008, 0.042 + j * 0.012, 0.171, 0.012, 0.036, ink);
      for (let x of [-0.11, 0.11]) for (let z of [-0.075, 0.044]) slab(x, 0.077, z, 0.014, 0.132, 0.016, sky);
      slab(0, 0.138, -0.018, 0.297, 0.024, 0.183, green, 0.011);
      for (let j = 0; j < 5; j++) slab(0, 0.148, -0.078 + j * 0.029, 0.272, 0.008, 0.009, sky);
      letter(0.124, 0.079, 0.16, 0.044, 'M  2', '#126362');
      post(0.154, 0.046);
      tree(-0.163, 0.012, 0.116, 0x679571);
      break;
    }
    case 6: {
      slab(0, 0.085, -0.021, 0.237, 0.169, 0.127, wine);
      for (let x of [-0.106, 0.106]) slab(x, 0.098, 0.049, 0.015, 0.199, 0.024, ochre);
      for (let x of [-0.064, 0, 0.064]) door(x, 0.055, red);
      slab(0, 0.119, 0.062, 0.247, 0.065, 0.077, red, 0.005);
      letter(0.118, 0.103, 0.202, 0.049, 'CINE', '#ffe5ad', '#802e23');
      for (let i = 0; i < 11; i++)
        for (let y of [0.092, 0.146]) face(b, (i - 5) * 0.022, y, 0.103, 0.004, 0.002, light, 8);
      for (let x of [-0.038, 0.038]) {
        face(b, x, 0.192, 0.013, 0.036, 0.025, ink, 16);
        for (let i = 0; i < 5; i++)
          face(
            b,
            x + 0.021 * Math.cos((i * tau) / 5),
            0.192 + 0.021 * Math.sin((i * tau) / 5),
            0.027,
            0.008,
            0.005,
            paper,
            8
          );
      }
      tree(-0.16, 0.004, 0.126, green);
      post(0.139, 0.057);
      break;
    }
    case 7: {
      slab(0, 0.057, -0.013, 0.183, 0.112, 0.133, 0x58a493);
      pane(0, 0.057, 0.055, 0.14, 0.052, true);
      slab(0, 0.031, 0.067, 0.18, 0.01, 0.031, paper);
      awning(0, 0.102, 0.072, 0.214, green, cream);
      cyl(b, 0, 0.159, 0, 0.042, 0.086, ochre, 0.03, 16);
      cyl(b, 0, 0.201, 0, 0.046, 0.013, cream, 0.046, 16);
      rod(b, [0.011, 0.184, 0], [0.038, 0.246, 0], 0.005, red, 8);
      for (let i = 0; i < 4; i++) oval(b, -0.024 + i * 0.016, 0.13, 0.029, 0.006, 0.006, 0.005, ink);
      tree(0.15, -0.011, 0.144, 0x5d8963);
      post(-0.142, 0.056);
      break;
    }
    case 8: {
      for (let x of [-0.114, 0.114]) {
        slab(x, 0.066, 0.013, 0.036, 0.134, 0.074, red);
        slab(x, 0.137, 0.013, 0.048, 0.012, 0.085, cream);
        slab(x, 0.077, 0.051, 0.014, 0.066, 0.005, ochre);
        slab(x, 0.089, -0.072, 0.09, 0.182, 0.059, 0xd9a071);
        for (let j = 0; j < 3; j++) pane(x, 0.045 + j * 0.051, -0.04, 0.055, 0.021, j === 2);
      }
      slab(0, 0.146, 0, 0.29, 0.041, 0.071, paper);
      slab(0, 0.168, 0, 0.297, 0.011, 0.084, ink);
      letter(0.146, 0.037, 0.113, 0.033, '大 學', '#f4dbac', '#2c554c');
      face(b, 0, 0.2, -0.016, 0.038, 0.038, green, 22);
      face(b, 0, 0.2, 0.004, 0.03, 0.007, cream, 22);
      rod(b, [0, 0.201, 0.01], [0, 0.224, 0.01], 0.0025, ink, 6);
      rod(b, [0, 0.201, 0.01], [0.017, 0.192, 0.01], 0.0025, ink, 6);
      tree(-0.17, 0.039, 0.151, green);
      break;
    }
    case 9: {
      slab(-0.017, 0.077, -0.022, 0.222, 0.152, 0.148, 0xe8b273);
      door(-0.079, 0.056, green);
      for (let z of [-0.103, 0.058]) {
        slab(0.028, 0.077, z, 0.102, 0.076, 0.009, wine);
        slab(0.028, 0.076, z + (z > 0 ? 0.007 : -0.007), 0.087, 0.063, 0.004, panes);
      }
      for (let s of [-1, 1])
        slab(-0.018 + s * 0.065, 0.176, -0.023, 0.158, 0.021, 0.186, red).rotation.z = -s * 0.443;
      slab(-0.082, 0.198, -0.048, 0.032, 0.091, 0.03, wine);
      tree(0.12, -0.024, 0.143, 0x597e56);
      post(-0.151, 0.054);
      break;
    }
  }
  // The player sees the backs of the shops from the other side of the page.
  if (n === 5) {
    letterBack('M 2', -0.081, 0.109, 0, 0.12);
  } else if (n === 8) {
    for (const x of [-0.114, 0.114])
      for (let j = 0; j < 3; j++) {
        pane(x, 0.037 + 0.052 * j, -0.104, 0.048, 0.022, j === 0);
      }
    letterBack('校 門', -0.043, 0.145, 0, 0.115);
  } else if (n === 9) {
    slab(-0.077, 0.062, -0.103, 0.05, 0.102, 0.012, green);
    pane(-0.077, 0.084, -0.112, 0.036, 0.032, true);
    slab(-0.077, 0.016, -0.122, 0.061, 0.012, 0.032, cream);
    slab(-0.025, 0.153, -0.112, 0.205, 0.009, 0.023, cream);
  } else {
    const [z, x, width, rows, count] = {
      1: [-0.096, 0, 0.19, 1, 3],
      2: [-0.089, 0, 0.213, 3, 5],
      3: [-0.09, -0.018, 0.213, 1, 5],
      4: [-0.096, -0.043, 0.121, 5, 3],
      6: [-0.091, 0, 0.202, 1, 4],
      7: [-0.087, 0, 0.149, 1, 3],
    }[n];
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < count; i++) {
        pane(
          x + ((i - (count - 1) / 2) * width) / count,
          0.032 + (n === 4 ? 0.039 : 0.053) * j,
          z,
          (width / count) * 0.63,
          rows > 1 ? 0.024 : 0.045,
          (i + 2 * j + n) % 3 !== 1
        );
      }
    if (n === 4) {
      for (let i = 0; i < 2; i++) pane(0.068, 0.04 + i * 0.05, -0.091, 0.043, 0.028, i === 0);
      slab(0.07, 0.127, -0.017, 0.1, 0.006, 0.155, ink);
    } else if (n !== 2) {
      const title = { 1: 'CAFE', 3: '24 H', 6: 'CINE', 7: 'TEA' }[n];
      letterBack(title, z - 0.008, n === 6 ? 0.117 : 0.087, x, n === 6 ? 0.196 : 0.116);
      slab(x, 0.065, z - 0.01, width + 0.014, 0.008, 0.04, n === 6 ? ochre : red);
    }
  }
  function letterBack(text, z, y, x, w) {
    const plaque = panel(
      b,
      x,
      y,
      z,
      w,
      0.034,
      sign(text, n === 6 ? '#ffde8a' : '#244953', n === 6 ? '#6c2918' : '#fff0ca')
    );
    plaque.rotation.y = Math.PI;
  }
}

// Give every row a paper hinge. Batch its static geometry in local space
// while the row is still at the origin, then attach it to the moving book.
export function streets(surface) {
  const rows = [];
  for (let i = 0; i < 3; i++) {
    const root = new T.Group();
    const k = workshop(root);
    for (let n = 1; n <= 3; n++) block(k, n + 3 * i);
    k.bake();
    const hinge = new T.Group();
    surface.add(hinge);
    hinge.position.set(0, 0, (i - 1) * stepZ + 0.082);
    root.position.z = -0.082;
    hinge.add(root);
    rows.push(hinge);
  }
  return rows;
}
