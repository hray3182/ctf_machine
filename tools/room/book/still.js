// The fallback uses projections baked from the same 3D model, including
// the points for each building. No guessed percentages or separate puzzle.
import frames from '../../../internal/book/www/stills/frames.json';

function frame(s, aspect) {
  switch (s.view) {
    case 'desk':
      return aspect > 1.23 ? 'desk' : aspect > 0.69 ? 'square' : 'portrait';
    case 'thread':
      return 'phone';
    case 'press':
    case 'bench':
      return 'console';
    case 'cup':
      return s.lifted ? 'lift' : 'cup';
    case 'printer':
      return s.printed ? 'sheet' : 'printer';
    case 'reverse':
      return s.opposite > 0.57 ? 'close' : 'back';
    case 'compare':
    case 'end':
      return 'close';
    case 'align':
    case 'book':
    case 'pull':
      return 'town';
    default:
      return s.view;
  }
}

export function staticView(viewport, wrap, position) {
  let s,
    latest,
    spots = [];
  const paper = document.querySelector('#still');
  const make = (style, x, y) => {
    const node = document.createElement('i');
    node.className = style;
    node.style.left = x + 'px';
    node.style.top = y + 'px';
    paper.append(node);
    return node;
  };
  function resize() {
    if (!s) return;
    const w = viewport.clientWidth,
      h = viewport.clientHeight;
    const name = frame(s, w / h);
    const { w: pw, h: ph, points } = frames[name];
    const r = Math.min(w / pw, h / ph),
      mx = (w - pw * r) / 2,
      my = (h - ph * r) / 2;
    const url = 'url("/stills/' + name + '.jpg")';
    if (name !== latest) paper.style.setProperty('--frame', url);
    latest = name;
    paper.style.width = w + 'px';
    paper.style.height = h + 'px';
    paper.replaceChildren();
    const picture = make('poster', mx, my);
    picture.style.width = pw * r + 'px';
    picture.style.height = ph * r + 'px';
    const at = key => {
      const [x, y] = points[key] || [pw / 2, ph / 2];
      return [mx + r * x, my + r * y];
    };
    spots = [];
    for (const button of wrap.querySelectorAll('[data-spot]')) {
      const key = button.dataset.spot,
        [x, y] = at(key);
      position(button, x, y);
      spots.push({ key, x, y: y - (/^[1-9]$/.test(key) ? r * 83 : 0) });
    }
    if (name !== 'town') return;
    const dim = Math.round(122 * r);
    paper.style.setProperty('--size', dim + 'px');
    if (s.view === 'align')
      s.pins.forEach((n, i) => {
        const [x, y] = at(n);
        make('ink ring' + i, x, y - dim * 0.59);
      });
    if (s.view === 'pull') {
      const [x, y] = at(8),
        [, end] = at(2);
      make('tracker', x + dim * 0.69, y + dim * -0.56 + s.walk * (end - y));
    } else if (s.pawn) {
      const [x, y] = at(s.pawn);
      const p = make('cutout', x + dim * 0.67, y - dim * 0.78);
      p.textContent = '哲';
    }
  }
  function hit(e) {
    let pick,
      min = Infinity;
    for (const { x, y, key } of spots) {
      const d = Math.hypot(e.clientX - x, e.clientY - y);
      if (d < min && d < Math.max(36, viewport.clientWidth / 10)) {
        min = d;
        pick = key;
      }
    }
    return pick;
  }
  return {
    resize,
    hit,
    refresh(state) {
      s = state;
      resize();
    },
  };
}
