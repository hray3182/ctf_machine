import { places } from './town.js';
import { date } from './shared.js';
import { lettering } from './props.js';
import { trace } from './pen.js';

// Hand the player a copy of the print with their original pencil mark.
export function keep(g) {
  const canvas = document.createElement('canvas');
  canvas.width = 1360;
  canvas.height = 800;
  const c = canvas.getContext('2d');
  const bg = c.createLinearGradient(0, 0, 1360, 800);
  bg.addColorStop(0, '#203e42');
  bg.addColorStop(1, '#101922');
  c.fillStyle = bg;
  c.fillRect(0, 0, 1360, 800);
  c.fillStyle = '#efe2c0';
  c.beginPath();
  c.roundRect(71, 80, 1218, 640, 21);
  c.fill();
  c.fillStyle = '#1a3236';
  for (let i = 0; i < 21; i++)
    for (const x of [70, 1290]) {
      c.beginPath();
      c.arc(x, 100 + i * 30, 9, 0, Math.PI * 2);
      c.fill();
    }
  c.setLineDash([9, 12]);
  c.strokeStyle = '#b9976c';
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(900, 80);
  c.lineTo(900, 720);
  c.stroke();
  c.setLineDash([]);
  const color = '#244240',
    rust = '#a9472f',
    blue = '#556b74';
  const mono = 'monospace';
  lettering(c, 'C O R N E R    /    2 0 2 3 . 0 9 . 2 5', 482, 171, 27, color, mono);
  lettering(c, '19:51', 486, 347, 161, color);
  trace(c, g.page.ink, 710, 244, 90, rust, 3.7);
  lettering(c, g.page.start.lines[4].text, 486, 447, 62, rust);
  lettering(c, '鉛筆　' + places[g.proof.guess - 1] + '　　　壓印　' + places[g.pawn - 1], 484, 550, 33, blue);
  lettering(c, g.page.ticket, 484, 640, 31, color, mono);
  for (let i = 0; i < 3; i++) {
    const y = 224 + i * 181;
    c.strokeStyle = [color, rust, blue][i];
    c.lineWidth = 4;
    for (const r of [68, 76]) {
      c.beginPath();
      c.arc(1095, y, r, 0, Math.PI * 2);
      c.stroke();
    }
    lettering(c, 'ABC'[i], 1095, y - 4, 52, c.strokeStyle);
    lettering(c, date(g.proof.dates[i]), 1095, y + 34, 22, c.strokeStyle, mono);
  }
  const a = document.createElement('a');
  a.href = canvas.toDataURL('image/png');
  a.download = 'corner-1951.png';
  a.click();
}
