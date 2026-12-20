import * as T from 'three';
import { paint, screenMap } from '../paint.js';
import { half, unlit, solid, standard } from '../kit.js';
import { plotScreen, trace } from './pen.js';

export const clues = [
  { id: 'printer', letter: 'A', title: '出紙口', ink: '#237669', quote: '你明明住反方向', who: '小芸' },
  { id: 'cup', letter: 'B', title: '杯墊', ink: '#a04b32', quote: '第一個週三 ✅', who: '小芸' },
  { id: 'photos', letter: 'C', title: '佈告欄', ink: '#584982', quote: '你明明有打呼 😂', who: '小芸' },
];
// The close-up and the paper on the monitor carry the same handwriting.
export const memo = ['三張票根', '又忘了寫日期。', '她那幾句話，', '我倒是記得。'];
const font = 'Georgia, "Corner Serif", "Noto Serif CJK TC", serif';
export function lettering(c, s, x, y, size, color, face = font) {
  c.font = '600 ' + size + 'px ' + face;
  c.fillStyle = color;
  c.textAlign = 'center';
  c.fillText(s, x, y);
}

function ticket(clue, round = false) {
  return paint(512, 512, (c, w, h) => {
    c.fillStyle = '#f4e5c4';
    if (round) {
      c.beginPath();
      c.arc(256, 256, 256, 0, 2 * Math.PI);
      c.fill();
      c.clip();
    } else c.fillRect(0, 0, w, h);
    c.fillStyle = clue.ink;
    c.fillRect(0, 0, w, 88);
    lettering(c, 'C O R N E R    /    R – 03', 256, 62, 25, '#fff1d2');
    lettering(c, clue.letter, 256, 242, 142, clue.ink);
    lettering(c, clue.quote.replace(' ✅', ''), 256, 316, 41, '#382b25');
    c.fillStyle = clue.ink;
    for (let i = 0; i < 24; i++) c.fillRect(65 + 16 * i, 365, 9, 3);
    lettering(c, 'M M   /   D D', 256, 432, 30, clue.ink);
  });
}

export function props() {
  return {
    screens: [
      screenMap(false),
      paint(1024, 600, (c, w, h) => {
        c.fillStyle = '#102c2c';
        c.fillRect(0, 0, w, h);
        lettering(c, 'C O R N E R    /    R – 0 3', 312, 102, 30, '#92e2bc', 'monospace');
        lettering(c, 'A        B        C', 506, 290, 62, '#fff2c8', 'monospace');
        lettering(c, 'MMDD       MMDD       MMDD', 506, 362, 40, '#99d3c8', 'monospace');
        lettering(c, 'print  _', 186, 502, 38, '#ecb86a', 'monospace');
        c.fillStyle = '#04132634';
        for (let y = 0; y < h; y += 4) c.fillRect(0, y, w, 1);
      }),
    ],
    note: paint(472, 428, (c, w, h) => {
      c.fillStyle = '#f9d576';
      c.fillRect(0, 0, w, h);
      lettering(c, memo[0], 236, 90, 55, '#694119');
      c.fillStyle = '#bf643a';
      c.fillRect(50, 119, 370, 5);
      for (const [i, line] of memo.slice(1).entries()) {
        lettering(c, line, 236, 200 + 83 * i, 49, '#423328');
      }
    }),
    pin: ticket(clues[2]),
    coaster: ticket(clues[1], true),
  };
}

export function setProps(k) {
  const { book, box, group, scene, fixed, panel, pick, contact, face, glow, palette: p } = k;
  const phone = group(book.paper, -0.1, 0.085, 0.034, 0.11);
  contact(phone, 0, -0.022, 0, 0.75, 1, 0.82);
  box(phone, 0, 0.01, 0, 0.365, 0.049, 0.716, 0xbe8659, 0.023);
  box(phone, 0, 0.021, 0, 0.36, 0.042, 0.71, 0x0b181b, 0.021);
  const display = paint(400, 800, (c, w, h) => {
    const gradient = c.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, '#294757');
    gradient.addColorStop(1, '#b65335');
    c.fillStyle = gradient;
    c.fillRect(0, 0, w, h);
    lettering(c, '19:51', 200, 196, 112, '#ffe9bf');
    lettering(c, '9 月 25 日　星期一', 200, 250, 28, '#f5e2c9');
    c.fillStyle = '#fff9e7ee';
    c.beginPath();
    c.roundRect(15, 328, 370, 154, 16);
    c.fill();
    lettering(c, '小芸', 84, 385, 38, '#2b4849');
    lettering(c, '好 辛苦了 ❤️', 156, 446, 34, '#2a2821');
    c.fillStyle = '#fff3d7';
    c.fillRect(124, 768, 152, 7);
  });
  panel(phone, 0, 0.043, 0, 0.332, 0.666, unlit(display), true);
  box(phone, 0, 0.044, -0.307, 0.094, 0.003, 0.022, p.black, 0.001);
  pick(phone, 'phone', [0, 0.044, 0], [0.46, 0.126, 0.776], [0, 0.068, 0.095]);
  const top = book.pinboard;
  pick(top, 'photos', [0, 0, 0], [0.54, 0.58, 0.08], [0, 0, 0.02]);
  const base = book.slot;
  const tail = group(base, -0.042, 0.209, 0.351);
  tail.rotation.x = 0.62;
  box(tail, 0, 0, 0.051, 0.289, 0.003, 0.275, 0xefe4c9);
  panel(tail, 0, 0.002, 0.05, 0.285, 0.27, solid(ticket(clues[0])), true);
  pick(base, 'printer', [-0.02, 0.156, 0.421], [0.4, 0.19, 0.281], [0.185, 0.415, 0.112]);
  const housing = group(scene, -1.484, 0, -0.272, 0.158);
  const sheet = group(housing, 0, 0.23, 0.272);
  sheet.rotation.x = 0.123;
  const map = paint(640, 420, (c, w, h) => {
    c.fillStyle = '#fff6de';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#645333';
    c.lineWidth = 2;
    c.strokeRect(10, 10, w - 20, h - 20);
    for (let i = 0; i < 4; i++) {
      let x = i % 2 ? 445 : 195,
        y = i > 1 ? 303 : 117;
      c.beginPath();
      c.arc(x, y, 72, 0, 2 * Math.PI);
      c.stroke();
      lettering(c, 'ABC★'[i], x, y + 23, 63, '#965130');
    }
  });
  panel(
    sheet,
    0,
    0,
    0.21,
    0.555,
    0.42,
    unlit(map, 0xffedad, { transparent: true, opacity: 0.88, side: T.DoubleSide }),
    true
  );
  const beam = glow(base, 0.22, 0.22, 0.35, 0.28, 0xffc25e, 0.36);
  const clip = group(fixed, 0.935, 0, 0.477, -0.19);
  box(clip, 0, 0.1, 0, 0.15, 0.033, 0.43, standard(0x234440), 0.006);
  box(clip, 0, 0.12, 0, 0.118, 0.006, 0.366, 0xf4d894);
  for (let i = 0; i < 3; i++) {
    const badge = group(clip, 0, 0.124, -0.106 + i * 0.104);
    badge.rotation.x = -half;
    face(badge, 0, 0, 0, 0.032, 0.007, [0x39766e, 0xcc663e, 0x8d6b9c][i]);
  }
  pick(clip, 'book', [0, 0.12, 0], [0.17, 0.12, 0.46]);
  const screen = book.screens[1];
  const buffer = screen.image.getContext('2d').getImageData(0, 0, 1024, 600);
  const film = map.image.getContext('2d');
  const filmPaper = film.getImageData(0, 0, 640, 420);
  let prev = '';
  const refresh = s => {
    const active = ['bench', 'press'].includes(s.view) || s.printed;
    const points = s.ink || [];
    const mode = s.printed ? 'PRINTED' : s.view === 'press' ? 'SPOOL' : 'PLOT';
    const state = active ? mode + JSON.stringify(points) : '';
    if (state === prev) return;
    prev = state;
    const monitor = screen.image.getContext('2d');
    if (active) plotScreen(monitor, points, mode);
    else monitor.putImageData(buffer, 0, 0);
    screen.needsUpdate = true;
    film.putImageData(filmPaper, 0, 0);
    if (s.printed) trace(film, points, 251, 141, 138, '#ad3927', 4.3);
    map.needsUpdate = true;
  };
  return { sheet, beam, refresh };
}
