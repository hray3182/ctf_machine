import * as T from 'three';

// The grain, sky and paper are repeatable across devices and never need a CDN.
let seed = 731097;
export const random = () => (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296;
export const choose = items => items[Math.floor(random() * items.length)];

export function paint(w, h, draw, repeat) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  draw(ctx, w, h);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  if (repeat) {
    map.wrapS = map.wrapT = T.RepeatWrapping;
    map.repeat.set(...repeat);
  }
  return map;
}
function noise(ctx, w, h, amount) {
  const data = ctx.getImageData(0, 0, w, h);
  const d = data.data;
  for (let i = 0; i < d.length; i += 4) {
    const a = (random() - 0.5) * amount;
    d[i] += a;
    d[i + 1] += a;
    d[i + 2] += a;
  }
  ctx.putImageData(data, 0, 0);
}
export function paper(bg, strength = 20) {
  return paint(256, 256, (c, w, h) => {
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    noise(c, w, h, strength);
  });
}
export function grain() {
  return paint(1536, 768, (c, w, h) => {
    const grad = c.createLinearGradient(0, 0, 0, h);
    ['#9a5e3a', '#a86540', '#a36138', '#ac6943', '#7f472b'].forEach((color, i) =>
      grad.addColorStop(i / 4, color)
    );
    c.fillStyle = grad;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 3300; i++) {
      let x = random() * w - 180,
        y = random() * h,
        wide = 140 + random() * 720;
      c.beginPath();
      c.moveTo(x, y);
      const off = Math.sin(y * 0.024) * 9 + Math.cos(y * 0.05) * 3;
      c.bezierCurveTo(x + wide * 0.35, y + off, x + wide * 0.64, y - off, x + wide, y - 3);
      c.lineWidth = i % 8 === 0 ? random() * 4 : 0.2 + random() * 1.25;
      c.strokeStyle =
        random() > 0.45
          ? 'rgba(65,19,6,' + (0.04 + random() * 0.15) + ')'
          : 'rgba(251,192,108,' + (0.02 + random() * 0.09) + ')';
      c.stroke();
    }
    for (let i = 0; i < 5; i++) {
      const x = random() * w,
        y = random() * h;
      for (let n = 0; n < 18; n++) {
        c.beginPath();
        c.ellipse(x, y, 5 + random() * 70, 1 + random() * 9, 0.025, 0, Math.PI * 2);
        c.strokeStyle = 'rgba(60,22,7,.07)';
        c.stroke();
      }
    }
    noise(c, w, h, 15);
  });
}
export function leather() {
  return paint(1024, 512, (c, w, h) => {
    c.fillStyle = '#24413f';
    c.fillRect(0, 0, w, h);
    c.lineWidth = 2;
    c.strokeStyle = '#8b9275';
    c.setLineDash([5, 5]);
    c.strokeRect(9, 9, w - 18, h - 18);
    c.setLineDash([]);
    c.fillStyle = '#c8b993';
    c.font = '600 12px monospace';
    c.fillText('C O R N E R   /   0 8', w - 184, 33);
    noise(c, w, h, 27);
  });
}
export function city() {
  return paint(1536, 960, (c, w, h) => {
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#0c142a');
    sky.addColorStop(0.48, '#264968');
    sky.addColorStop(0.76, '#4f8d9c');
    sky.addColorStop(1, '#ac8175');
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);
    const glow = (x, y, r, color) => {
      const g = c.createRadialGradient(x, y, 1, x, y, r);
      g.addColorStop(0, color);
      g.addColorStop(1, '#b8ecf400');
      c.fillStyle = g;
      c.fillRect(x - r, y - r, r * 2, r * 2);
    };
    glow(437, 394, 361, '#a9eeff27');
    glow(424, 317, 100, '#f0f5e327');
    c.fillStyle = '#cbe2df';
    c.beginPath();
    c.arc(424, 317, 31, 0, Math.PI * 2);
    c.fill();
    for (let i = 0; i < 220; i++) {
      c.fillStyle = choose(['#d0edff66', '#edf5f777', '#447fac']);
      c.fillRect(random() * w, random() * 560, 1 + random() * 2, 1);
    }
    for (let i = 0; i < 72; i++) {
      const x = random() * w,
        y = 220 + random() * 420;
      c.fillStyle = choose(['#6b9bb412', '#0c2d4215', '#b5cbcc0c']);
      c.beginPath();
      c.ellipse(x, y, 20 + random() * 210, 5 + random() * 28, -0.06, 0, Math.PI * 2);
      c.fill();
    }
    for (let layer = 0; layer < 4; layer++) {
      for (let x = -24; x < w;) {
        const width = (0.6 + random()) * (36 + layer * 25);
        const y = 430 + layer * 115 + (random() - 0.58) * 190;
        const shade = ['#32546c', '#1f394f', '#132739', '#0b1726'][layer];
        c.fillStyle = shade;
        c.fillRect(x, y, width, h - y);
        c.fillRect(x + 0.24 * width, y - 15, width * 0.52, 16);
        c.fillStyle = '#06131f40';
        c.fillRect(x, y, width * 0.29, h - y);
        if (random() > 0.46) {
          c.fillStyle = shade;
          c.fillRect(x + width * 0.36, y - 55, 2, 45);
          c.fillStyle = '#ff9c84';
          c.fillRect(x + width * 0.36 - 1, y - 55, 4, 3);
          glow(x + width * 0.36, y - 55, 8, '#fc563887');
        }
        const dx = 9 + layer * 6,
          dy = 12 + layer * 6;
        for (let wy = y + 10; wy < h; wy += dy)
          for (let wx = x + 6; wx < x + width - dx; wx += dx) {
            if (random() < 0.6) continue;
            c.fillStyle = choose([
              '#85c8dacc',
              '#8fc6ce66',
              '#41739399',
              '#5088a1',
              '#f2c285',
              '#f7b669',
              '#ebd7b2',
              '#f39e70ab',
            ]);
            c.fillRect(wx, wy, dx * 0.58, dy * 0.38);
            if (random() > 0.55) glow(wx + dx * 0.26, wy + dy * 0.17, dy * 0.9, '#ffd69830');
          }
        x += width + 2;
      }
    }
    for (let i = 0; i < 3; i++) {
      c.strokeStyle = '#071926ad';
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(0, 338 + i * 19);
      c.quadraticCurveTo(900, 715 + i * 40, w, 225 + i * 14);
      c.stroke();
    }
    const copy = document.createElement('canvas');
    copy.width = w;
    copy.height = h;
    copy.getContext('2d').drawImage(c.canvas, 0, 0);
    c.filter = 'blur(3px)';
    c.drawImage(copy, 0, 0);
    c.filter = 'none';
    for (let i = 0; i < 730; i++) {
      const x = random() * w,
        y = random() * h,
        d = 0.7 + random() * 2;
      c.fillStyle = '#0e203441';
      c.beginPath();
      c.ellipse(x, y, d, 1.4 * d, 0.11, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#c3e1ed4a';
      c.fillRect(x - 1, y + d, d, 1);
      if (random() > 0.92) {
        c.strokeStyle = '#d6eff70d';
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x + 3, y - 35 - random() * 50);
        c.stroke();
      }
    }
    noise(c, w, h, 8);
  });
}
export function screenMap(powered) {
  return paint(1024, 600, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    if (powered) {
      g.addColorStop(0, '#0e2021');
      g.addColorStop(1, '#182d2b');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#89dfbe';
      c.font = 'bold 33px monospace';
      c.fillText('CORNER  /  R-03', 68, 95);
      c.font = '24px monospace';
      c.fillStyle = '#cdf6cc';
      c.fillText('PAPER TAPE READER    [ READY ]', 68, 148);
      c.fillStyle = '#e6cb92';
      c.fillText('press $  _', 68, 220);
    } else {
      g.addColorStop(0, '#0f2132');
      g.addColorStop(0.52, '#3b5863');
      g.addColorStop(0.9, '#f78a58');
      g.addColorStop(1, '#fda55c');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 175; i++) {
        c.fillStyle = choose(['#ffeaafaa', '#88cbcbaa', '#74addbbb']);
        c.fillRect(random() * w, random() * 330, 2, 2);
      }
      c.fillStyle = '#ffd192';
      c.beginPath();
      c.arc(510, 398, 77, 0, Math.PI * 2);
      c.fill();
      for (let j = 0; j < 4; j++) {
        c.fillStyle = ['#46606a', '#2d4858', '#233844', '#101f2b'][j];
        let d = (random() - 0.5) * 20;
        for (let x = 0; x < w; x += 4) {
          d = Math.max(-14, Math.min(14, d + (random() - 0.5) * 11));
          const y =
            390 +
            Math.sin(x * 0.0131 + j * 2) * 29 +
            Math.sin(x * 0.0256 - j * 2) * 13 +
            j * 49 -
            Math.abs(x - 512) * 0.145 +
            d;
          c.fillRect(x, Math.round(y / 4) * 4, 4, h);
        }
      }
      c.textAlign = 'center';
      c.fillStyle = '#f7e5bd';
      c.font = '600 52px Georgia,serif';
      c.fillText('C O R N E R', 512, 220);
      c.fillStyle = '#ffd795';
      c.font = '22px monospace';
      c.fillText('•   S T A N D B Y   •', 512, 274);
      c.fillStyle = '#ffd69f88';
      c.fillRect(425, 300, 174, 2);
      c.fillStyle = '#ffffff06';
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(512, 0);
      c.lineTo(282, 600);
      c.lineTo(0, 600);
      c.fill();
    }
    c.fillStyle = '#05192325';
    for (let y = 0; y < h; y += 4) c.fillRect(0, y, w, 1);
    noise(c, w, h, 6);
  });
}
export function caption(text, bg, fg, dimension = 512) {
  return paint(dimension, 128, (c, w, h) => {
    if (bg) {
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);
    }
    c.fillStyle = fg;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'bold ' + Math.floor(Math.min(82, (1.37 * w) / text.length)) + 'px monospace';
    c.fillText(text, w / 2, h / 2);
  });
}
export function slip() {
  return paint(448, 672, (c, w, h) => {
    c.fillStyle = '#fff5d8';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#453c31';
    c.font = 'bold 30px monospace';
    c.fillText('R-03 / TEST', 48, 74);
    c.fillStyle = '#614f43';
    c.fillRect(48, 94, w - 96, 4);
    c.textAlign = 'center';
    c.font = 'bold 31px monospace';
    const sample = document.querySelector('[data-test-proof]').textContent.trim().split(/\n/);
    sample.forEach((line, i) => c.fillText(line, w / 2, 153 + i * 63));
    c.fillRect(48, 513, w - 96, 3);
    c.font = '24px monospace';
    c.fillText('CORNER   *   2023', w / 2, 567);
    for (let i = 0; i < 65; i++) {
      const x = 54 + 4.9 * i;
      c.fillRect(x, 591, random() * 4, 34);
    }
    for (let y = 23; y < h; y += 38) {
      for (let x of [14, w - 14]) {
        c.fillStyle = '#6a482b';
        c.beginPath();
        c.arc(x, y, 6, 0, Math.PI * 2);
        c.fill();
      }
    }
    noise(c, w, h, 18);
  });
}
export function sticky() {
  return paint(384, 336, (c, w, h) => {
    c.fillStyle = '#ffe37c';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ecc567';
    c.fillRect(0, 0, w, 46);
    c.translate(35, 60);
    c.rotate(-0.087);
    c.fillStyle = '#5c4121';
    c.font = '600 40px "Microsoft JhengHei", sans-serif';
    c.fillText('下禮拜三', 10, 64);
    c.font = '500 32px sans-serif';
    c.fillText('印完就走！', 12, 202);
    c.strokeStyle = '#a43d2e';
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(6, 83);
    c.lineTo(181, 78);
    c.stroke();
    c.strokeStyle = '#65442e';
    c.lineWidth = 5;
    c.beginPath();
    c.arc(220, 136, 50, 0, Math.PI * 2);
    c.stroke();
    c.beginPath();
    c.moveTo(220, 96);
    c.lineTo(220, 136);
    c.lineTo(242, 144);
    c.stroke();
    c.beginPath();
    c.arc(190, 84, 15, 2.85, 5.84);
    c.stroke();
    c.beginPath();
    c.arc(256, 87, 16, 3.4, 6.45);
    c.stroke();
    noise(c, w, h, 18);
  });
}
export function notebook() {
  return paint(512, 672, (c, w, h) => {
    c.fillStyle = '#ebe4d4';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#9baaa3';
    for (let y = 65; y < 650; y += 31) c.fillRect(22, y, 460, 1.6);
    c.fillStyle = '#bd8a6f';
    c.fillRect(72, 25, 2, 615);
    c.fillStyle = '#554b40';
    c.font = 'bold 25px monospace';
    c.fillText('CORNER / index', 95, 110);
    for (let y = 186; y < 559; y += 62) {
      let x = 86;
      c.strokeStyle = '#655348';
      c.lineWidth = 1.4;
      for (let n = 0; n < 3; n++) {
        c.beginPath();
        c.moveTo(x, y);
        for (let i = 0; i < 8 + random() * 10; i++) {
          x += 3 + random() * 5;
          c.lineTo(x, y - 15 * random());
        }
        c.stroke();
        x += 18;
      }
    }
    noise(c, w, h, 16);
  });
}
export function radial(color, edge = 0) {
  return paint(128, 128, (c, w, h) => {
    const g = c.createRadialGradient(64, 64, edge * 64, 64, 64, 64);
    g.addColorStop(0, color);
    g.addColorStop(1, color.substring(0, 7) + '00');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
}
