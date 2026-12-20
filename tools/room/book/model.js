import * as T from 'three';
import { tau, solid, unlit, v } from '../kit.js';
import { paint, paper } from '../paint.js';
import { lettering } from './props.js';
import { trace } from './pen.js';
import { streets, cell, stepX, stepZ, stampLetters } from './town.js';

function coverArt() {
  return paint(1400, 1000, (c, w, h) => {
    c.fillStyle = '#185454';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#e7bd76';
    c.lineWidth = 4;
    for (const r of [39, 55]) c.strokeRect(r, r, w - r * 2, h - r * 2);
    c.fillStyle = '#ffffff09';
    for (let n = 0; n < w; n += 8) c.fillRect(n, 0, 2, h);
    lettering(c, 'C   O   R   N   E   R', 700, 224, 48, '#ffd796');
    c.lineWidth = 4;
    c.beginPath();
    c.arc(700, 500, 258, 0, tau);
    c.stroke();
    for (let i = 0; i < 12; i++) {
      c.save();
      c.translate(700, 500);
      c.rotate((tau * i) / 12);
      c.fillStyle = '#edca8b';
      c.fillRect(-3, -238, 6, 18);
      c.restore();
    }
    lettering(c, '19:51', 700, 539, 146, '#ffdf9f');
    lettering(c, '九 月 二 十 五 日', 700, 884, 56, '#ffd796');
    for (const side of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const base = side === 1 ? 976 : 120,
          x = base + i * 78,
          y = 530 - (((i + side + 2) * 87) % 180);
        c.strokeRect(x, y, 70, 693 - y);
        c.fillStyle = '#d4ad67';
        for (let row = 0; row < 4; row++)
          for (let j = 0; j < 2; j++) {
            if ((row + i * 2 + j) % 4 === 1) continue;
            c.fillRect(x + 13 + j * 28, y + 21 + row * 33, 14, 20);
          }
      }
    }
  });
}

function paperMap() {
  return paint(1536, 1100, (c, w, h) => {
    c.fillStyle = '#e9ca92';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#986946';
    c.lineWidth = 3;
    c.strokeRect(14, 14, w - 28, h - 28);
    for (let i = 0; i < 4; i++) {
      c.fillStyle = '#bf9967';
      const x = w / 2 + (i - 1.5) * 490,
        y = h / 2 + (i - 1.5) * 339;
      c.fillRect(x - 21, 17, 42, h - 34);
      c.fillRect(17, y - 21, w - 34, 42);
      c.strokeStyle = '#fff1cc';
      c.setLineDash([20, 12]);
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(x, 20);
      c.lineTo(x, h - 20);
      c.stroke();
      c.beginPath();
      c.moveTo(20, y);
      c.lineTo(w - 20, y);
      c.stroke();
    }
    c.setLineDash([]);
    for (let n = 1; n <= 9; n++) {
      const pt = cell(n),
        x = w / 2 + pt.x * 963,
        y = h / 2 + pt.z * 975;
      c.strokeStyle = '#9c7950';
      c.lineWidth = 2;
      c.strokeRect(x - 208, y - 122, 416, 245);
      for (let j = 0; j < 5; j++) {
        c.fillStyle = '#f8eac9';
        c.fillRect(x - 147 + j * 12, y + 153, 8, 32);
      }
    }
    c.fillStyle = '#8756341e';
    for (let y = 0; y < h; y += 7) c.fillRect(0, y, w, 1);
  });
}
function pawn(k, surface, her) {
  const { group, box, panel, cyl } = k;
  const token = group(surface, 0, 0.02, 0);
  const ink = her ? '#b64932' : '#134a53',
    paper = '#fff1c6';
  const skin = '#f9b96d',
    hair = '#30292a';
  const art = paint(240, 400, c => {
    function circle(x, y, r, col) {
      c.fillStyle = col;
      c.beginPath();
      c.arc(x, y, r, 0, tau);
      c.fill();
    }
    function rect(x, y, w, h, r, col) {
      c.fillStyle = col;
      c.beginPath();
      c.roundRect(x, y, w, h, r);
      c.fill();
    }
    circle(120, 109, 102, paper);
    rect(43, 151, 154, 229, 47, paper);
    rect(50, 326, 142, 61, 16, paper);
    rect(75, 273, 37, 97, 8, hair);
    rect(126, 273, 37, 97, 8, hair);
    rect(55, 181, 130, 106, 37, ink);
    if (her) rect(39, 63, 162, 149, 64, hair);
    circle(120, 111, 88, hair);
    circle(120, 120, 67, skin);
    circle(83, 69, 35, hair);
    circle(152, 56, 47, hair);
    circle(120, 54, 40, hair);
    circle(96, 126, 6, hair);
    circle(146, 126, 6, hair);
    if (!her) {
      c.lineWidth = 4;
      c.strokeStyle = hair;
      for (const x of [94, 147]) {
        c.beginPath();
        c.arc(x, 127, 21, 0, tau);
        c.stroke();
      }
      c.fillStyle = hair;
      c.fillRect(115, 124, 11, 4);
    }
    rect(104, 210, 55, 66, 6, hair);
    rect(109, 216, 45, 47, 4, '#87ded2');
    circle(100, 254, 17, skin);
    circle(158, 254, 17, skin);
    if (her) circle(178, 64, 13, '#ffba3c');
  });
  const card = panel(
    token,
    0,
    0.102,
    0,
    0.116,
    0.192,
    unlit(art, 0xffffff, { side: T.DoubleSide, alphaTest: 0.42 })
  );
  card.castShadow = true;
  cyl(token, 0, 0.006, 0, 0.053, 0.011, her ? 0xc85f3a : 0x1d595c, 0.055, 24);
  box(token, 0, 0.016, 0, 0.061, 0.012, 0.017, 0xc89d50, 0.002);
  return token;
}

function acetate(k, surface) {
  const { group, panel } = k;
  const film = group(surface, 0, 0.012, 0);
  const template = paint(1040, 1040, (c, w, h) => {
    c.fillStyle = '#fff6baae';
    c.beginPath();
    c.roundRect(8, 8, w - 16, h - 16, 72);
    for (let i = 0; i < 4; i++) {
      c.moveTo((i % 2) * 520 + 494, Math.floor(i / 2) * 520 + 260);
      c.ellipse((i % 2) * 520 + 260, Math.floor(i / 2) * 520 + 260, 234, 234, 0, 0, tau);
    }
    c.fill('evenodd');
    c.strokeStyle = '#773e1e';
    c.lineWidth = 5;
    c.stroke();
    c.strokeStyle = '#ffeabc';
    c.lineWidth = 5;
    c.setLineDash([20, 14]);
    c.strokeRect(30, 30, w - 60, h - 60);
  });
  panel(
    film,
    0,
    0,
    0,
    stepX * 2,
    stepZ * 2,
    unlit(template, 0xffffff, { side: T.DoubleSide, transparent: true, depthWrite: false }),
    true
  );
  const marks = stampLetters.map((letter, i) => {
    const art = paint(512, 512, (c, w, h) => {
      const color = ['#146959', '#bd4c27', '#694684', '#9b3c1e'][i];
      c.beginPath();
      c.arc(w / 2, h / 2, 236, 0, tau);
      c.strokeStyle = color;
      c.lineWidth = 15;
      c.stroke();
      c.beginPath();
      c.arc(w / 2, 424, 70, 0, tau);
      c.fillStyle = color;
      c.fill();
      c.lineWidth = 6;
      c.strokeStyle = '#ffe8a7';
      c.stroke();
      lettering(c, letter, 256, 456, 87, '#fff3dc');
    });
    const decal = panel(
      film,
      0,
      0.002,
      0,
      stepX,
      stepZ,
      unlit(art, 0xffffff, { side: T.DoubleSide, transparent: true, depthWrite: false }),
      true
    );
    decal.renderOrder = 2;
    return decal;
  });
  const seal = paint(196, 196, () => {});
  const badge = panel(
    film,
    0,
    0.008,
    0,
    0.181,
    0.17,
    unlit(seal, 0xffffff, { side: T.DoubleSide, transparent: true, depthWrite: false }),
    true
  );
  badge.renderOrder = 3;
  let cached = '';
  function imprint(points) {
    if (!points?.length || cached === String(points)) return;
    cached = String(points);
    const c = seal.image.getContext('2d');
    c.clearRect(0, 0, 196, 196);
    c.fillStyle = '#fff1c9';
    c.beginPath();
    c.arc(98, 98, 94, 0, tau);
    c.fill();
    trace(c, points, 11, 11, 174, '#a74730', 5.6);
    seal.needsUpdate = true;
  }
  return { film, marks, imprint };
}

function sharedLight(k, surface) {
  const dot = k.group(surface, 0, 0, 0);
  k.oval(dot, 0, 0.035, 0, 0.023, 0.023, 0.023, unlit(null, 0xffefd4));
  k.ring(dot, 0, 0.02, 0, 0.052, 0.006, unlit(null, 0xf89a40), true);
  k.glow(dot, 0, 0.036, 0, 0.206, 0xffac49, 0.84);
  return dot;
}

export function buildBook(k) {
  const { group, box, panel, scene, contact, pick } = k;
  const pivot = group(scene, -0.045, 0.04, 0.633);
  const base = group(pivot, 0, 0, 0);
  contact(base, 0, -0.014, 0, 2.32, 1.617, 0.96);
  box(base, 0, 0.009, 0, 1.671, 0.023, 1.171, 0x17413d, 0.012);
  box(base, 0, 0.043, 0, 1.632, 0.061, 1.13, solid(paper('#edddbc')), 0.006);
  for (let i = 0; i < 5; i++) box(base, 0, 0.024 + i * 0.01, 0.567, 1.6, 0.002, 0.001, 0xae875a);
  panel(base, 0, 0.075, 0, 1.594, 1.13, solid(paperMap()), true);
  pick(base, 'book', [0, 0.08, 0], [1.638, 0.144, 1.15], [0, 0.113, 0.064]);
  const surface = group(pivot, 0, 0.076, 0);
  const lid = group(surface, 0, 0.013, -0.571);
  box(lid, 0, 0, 0.574, 1.664, 0.023, 1.157, 0x164845, 0.011);
  panel(lid, 0, 0.0122, 0.574, 1.61, 1.135, solid(coverArt()), true);
  const rows = streets(surface);
  const zhe = pawn(k, surface, false),
    yun = pawn(k, surface, true);
  const { film, marks, imprint } = acetate(k, surface);
  const dot = sharedLight(k, surface);
  const oldMark = panel(
    surface,
    0,
    0.028,
    0,
    0.157,
    0.115,
    unlit(
      paint(200, 200, c => {
        c.strokeStyle = '#ffe6a1';
        c.setLineDash([20, 9]);
        c.lineWidth = 6;
        c.beginPath();
        c.ellipse(100, 100, 89, 86, 0.15, 0, tau);
        c.stroke();
      }),
      0xffffff,
      { transparent: true }
    ),
    true
  );
  const room = group(surface, cell(9).x + 0.028, 0.1, cell(9).z);
  // A second, tiny copy of the desk sits in the bay window. Its monitor
  // reuses the standby texture from the full-size desktop.
  for (const side of [1, -1]) {
    const nook = group(room, 0, 0, side > 0 ? 0.071 : -0.116, side > 0 ? 0 : Math.PI);
    const trim = 0x743520,
      glaze = unlit(null, 0xffe3a1),
      shelf = 0x784122;
    box(nook, 0, 0, 0, 0.108, 0.081, 0.005, trim);
    panel(nook, 0, 0, 0.0027, 0.101, 0.074, glaze);
    for (const x of [-0.051, 0.051]) {
      box(nook, x, 0, 0.012, 0.005, 0.078, 0.024, trim);
      box(nook, x, 0.011, 0.025, 0.004, 0.053, 0.006, 0xd3a565);
    }
    for (const y of [-0.039, 0.04]) box(nook, 0, y, 0.013, 0.111, 0.005, 0.03, trim);
    box(nook, 0, -0.026, 0.013, 0.104, 0.004, 0.025, shelf);
    box(nook, 0, -0.013, 0.009, 0.005, 0.022, 0.003, 0x272321);
    box(nook, 0, 0.001, 0.011, 0.039, 0.028, 0.003, 0x252829);
    panel(nook, 0, 0.001, 0.0127, 0.035, 0.024, unlit(k.book.screens[0]));
    box(nook, 0, -0.023, 0.019, 0.031, 0.003, 0.01, 0x36312b);
    box(nook, 0.032, -0.005, 0.012, 0.016, 0.038, 0.013, 0xe7cca2);
    box(nook, 0.032, -0.011, 0.019, 0.013, 0.021, 0.002, 0x4a3b2a);
    k.face(nook, 0.032, -0.005, 0.02, 0.0021, 0.001, glaze, 10);
    const viridian = 0x195452;
    k.cyl(nook, -0.037, -0.023, 0.014, 0.008, 0.002, viridian, 0.008, 12);
    k.rod(nook, [-0.037, -0.023, 0.013], [-0.043, 0.001, 0.013], 0.0012, viridian, 6);
    k.rod(nook, [-0.043, 0.001, 0.013], [-0.03, 0.02, 0.013], 0.0012, viridian, 6);
    k.cyl(nook, -0.03, 0.012, 0.013, 0.003, 0.009, viridian, 0.011, 12).rotation.z = 0.21;
    k.oval(nook, -0.029, 0.008, 0.013, 0.005, 0.005, 0.005, unlit(null, 0xfff5cd));
    k.cyl(nook, 0.022, -0.018, 0.022, 0.004, 0.009, 0xfaf2d5, 0.003, 12);
    k.cyl(nook, 0.022, -0.019, 0.022, 0.0041, 0.0017, viridian, 0.004, 12);
  }
  const shine = k.glow(room, 0, 0.002, 0.104, 0.202, 0xffbb4c, 0.21);
  const reflected = k.glow(room, 0, 0.002, -0.15, 0.201, 0xffbb4c, 0.3);
  const slit = group(surface, 0, 0.016, 0.538);
  const ribbon = solid(
    paint(640, 128, (c, w, h) => {
      c.fillStyle = '#ad4029';
      c.fillRect(0, 0, w, h);
      lettering(c, '◀　 0 9  /  1 8　 ▶', 320, 86, 56, '#fff1c1');
    })
  );
  panel(slit, 0, 0, 0, 0.52, 0.077, ribbon, true);
  const tab = group(surface, 0, 0.016, -0.54, Math.PI);
  panel(
    tab,
    0,
    0,
    0,
    0.52,
    0.077,
    solid(
      paint(640, 128, (c, w, h) => {
        c.fillStyle = '#ad4029';
        c.fillRect(0, 0, w, h);
        lettering(c, '◀　 0 9  /  2 5　 ▶', 320, 86, 56, '#fff1c1');
      })
    ),
    true
  );
  const crumbs = [];
  for (let i = 0; i < 13; i++)
    crumbs.push(k.cyl(surface, 0, 0.025, 0, 0.01, 0.006, unlit(null, 0xffb553), 0.01, 10));
  const route = new T.CatmullRomCurve3([
    v(0.152, 0.024, 0.39),
    v(0.248, 0.024, 0.341),
    v(0.252, 0.024, 0.176),
    v(0.25, 0.024, -0.172),
    v(0.243, 0.024, -0.293),
    v(0.143, 0.024, -0.299),
  ]);
  const placement = n => cell(n, 0.023).add(v(0.151, 0, 0.068));
  function update(s, m) {
    const { step, walk, opposite, pawn: place, guess, pins, stamped } = s;
    const { open, flip, shift, land, travel, turn } = m;
    pivot.rotation.y = -Math.PI * turn;
    pivot.position.y = 0.04 + 0.17 * Math.sin(turn * Math.PI);
    lid.rotation.x = open * 3.07;
    lid.visible = open < 0.67;
    lid.position.y = 0.013 + 0.105 * Math.sin(open * Math.PI);
    const back = step === 'reverse' || step === 'end';
    rows.forEach((o, i) => {
      const fold = back && i < 2 ? 1 - T.MathUtils.smoothstep(opposite, 0.18 + i * 0.15, 0.58 + i * 0.2) : 1;
      const t = T.MathUtils.clamp((open - 0.13 - i * 0.084) * 1.6, 0, 1) * fold;
      o.visible = t > 0.025;
      o.rotation.x = -1.37 * (1 - t);
      o.scale.y = 0.15 + 0.85 * t;
    });
    const track = step === 'pull';
    const placed = open > 0.78;
    zhe.visible = !!place && placed && !track && (!back || opposite > 0.35);
    zhe.position.copy(placement(place || 1));
    zhe.position.y += land * 0.145;
    if (back) {
      zhe.position.z -= 0.161 * turn;
      zhe.position.x += 0.048 * turn;
      zhe.scale.setScalar(T.MathUtils.smoothstep(opposite, 0.35, 0.67));
    } else zhe.scale.setScalar(1);
    zhe.rotation.y = turn * Math.PI - 0.105;
    oldMark.visible = placed && !!guess && guess !== place && !track;
    oldMark.position.copy(placement(guess || 1));
    oldMark.position.y = 0.031;
    film.visible = placed && step === 'align';
    if (film.visible) imprint(s.ink);
    const center = cell(pins[0]).lerp(cell(pins[3]), 0.5);
    film.position.copy(center);
    film.position.y = 0.023 + 0.307 * shift;
    film.rotation.z = flip;
    film.rotation.y = travel;
    marks.forEach((o, i) => {
      o.position.copy(cell(pins[i]).sub(center));
      o.position.y = 0.003;
    });
    room.visible = stamped && (!back || opposite > 0.35) && !track;
    shine.material.opacity = back ? 0.12 : 0.22;
    reflected.material.opacity = 0.2;
    slit.visible = placed && track;
    slit.position.x = -0.46 + walk * 0.92;
    tab.visible = placed && back;
    tab.position.x = 0.46 - opposite * 0.92;
    yun.visible = placed && track;
    yun.position.copy(route.getPointAt(walk));
    yun.rotation.y = -0.404 + 0.64 * walk;
    dot.visible = placed && (track || (back && opposite > 0.33));
    dot.position.copy(track ? yun.position : zhe.position);
    dot.position.y = track ? 0.235 : 0.241;
    dot.scale.setScalar(track ? 1 : T.MathUtils.smoothstep(opposite, 0.33, 0.64));
    crumbs.forEach((o, i) => {
      o.visible = placed && track && i / 13 < walk;
      o.position.copy(route.getPointAt(i / 13));
    });
  }
  return { surface, room, update };
}
