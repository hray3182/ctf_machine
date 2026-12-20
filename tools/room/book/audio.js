// Tiny mechanical cues. None carry information needed to solve the page.
let context;
export function sound(name) {
  try {
    context ??= new AudioContext();
    if (context.state === 'suspended') context.resume().catch(() => {});
    const at = context.currentTime;
    function chime(hz, when, len, volume, kind = 'sine', end = hz) {
      const node = context.createOscillator(),
        gain = context.createGain(),
        start = at + when;
      node.type = kind;
      node.frequency.setValueAtTime(hz, start);
      node.frequency.exponentialRampToValueAtTime(end, start + len);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + len);
      node.connect(gain).connect(context.destination);
      node.start(start);
      node.stop(start + len + 0.02);
    }
    function rustle(len, volume, cutoff) {
      const n = Math.floor(len * context.sampleRate);
      const buffer = context.createBuffer(1, n, context.sampleRate),
        data = buffer.getChannelData(0);
      for (let i = 0; i < n; i++)
        data[i] =
          (Math.random() * 2 - 1) * volume * Math.sin((i / n) * Math.PI) ** 3 * (0.61 + 0.39 * Math.sin(i / 768));
      const src = context.createBufferSource(),
        low = context.createBiquadFilter();
      low.frequency.value = cutoff;
      src.buffer = buffer;
      src.connect(low).connect(context.destination);
      src.start(at);
    }
    switch (name) {
      case 'paper':
        rustle(0.34, 0.094, 2800);
        break;
      case 'lift':
        chime(909, 0, 0.22, 0.04);
        chime(1327, 0.077, 0.35, 0.026);
        break;
      case 'stamp':
        chime(175, 0, 0.21, 0.18, 'triangle', 48);
        rustle(0.14, 0.14, 1100);
        chime(428, 0.14, 0.075, 0.047);
        break;
      case 'print':
        rustle(0.85, 0.12, 2600);
        for (let i = 0; i < 13; i++) chime(147 + i * 3, i * 0.05, 0.084, 0.031, 'triangle', 337);
        break;
      case 'turn':
        rustle(0.66, 0.09, 2400);
        chime(220, 0.41, 0.8, 0.04);
        chime(330, 0.61, 1, 0.03);
        break;
      case 'phone':
        chime(622, 0, 0.52, 0.051);
        chime(830, 0.13, 0.46, 0.026);
        break;
      case 'end':
        for (const [n, t] of [
          [220, 0],
          [329.6, 0.26],
          [392, 0.51],
          [493.9, 0.94],
          [440, 1.52],
        ])
          chime(n, t, 2.42, 0.031);
        break;
      default:
        chime(446, 0, 0.054, 0.052, 'triangle', 158);
    }
  } catch {
    /* Silent play remains available. */
  }
}
