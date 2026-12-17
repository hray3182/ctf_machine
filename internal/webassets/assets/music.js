(() => {
  'use strict';
  const button = document.querySelector('[data-audio]');
  if (!button) return;
  const key = 'storyctf.music';
  let context, master, timer;
  let enabled = false;
  let beat = 0;
  const ending = document.documentElement.dataset.restored === 'true';
  const chords = [[45,52,60,64,71],[41,48,57,60,64],[48,55,59,64,67],[43,50,57,59,62],
                  [45,52,59,60,64],[41,48,55,60,69],[38,45,53,57,64],[43,50,55,59,62]];
  const pattern = [0,2,3,1,4,3,null,2,0,null,2,3,4,null,3,null];
  function note(pitch, at, amplitude) {
    for (const [ratio, gain] of [[1,1],[2.003,.17],[3.005,.036]]) {
      const voice = context.createOscillator();
      const level = context.createGain();
      voice.frequency.value = 440 * (2 ** ((pitch - 69) / 12)) * ratio;
      level.gain.setValueAtTime(0, at);
      level.gain.linearRampToValueAtTime(amplitude * gain, at + .025);
      level.gain.exponentialRampToValueAtTime(.00001, at + 3.7 / Math.sqrt(ratio));
      voice.connect(level).connect(master);
      voice.start(at);
      voice.stop(at + 4);
    }
  }
  function play() {
    const slot = pattern[beat % pattern.length];
    const chord = chords[Math.floor(beat / 8) % chords.length];
    if (slot !== null && !(ending && beat % 2)) note(chord[slot], context.currentTime, slot === 0 ? .14 : .08);
    beat++;
  }
  function render() {
    button.setAttribute('aria-pressed', String(enabled));
    button.title = enabled ? '關閉背景音樂' : '開啟背景音樂';
    button.setAttribute('aria-label', button.title);
  }
  async function toggle(on) {
    if (on === enabled) return;
    if (on) {
      if (!context) {
        context = new AudioContext();
        master = context.createGain();
        master.connect(context.destination);
      }
      await context.resume();
      master.gain.setTargetAtTime(.46, context.currentTime, .1);
      play();
      timer = setInterval(play, ending ? 555 : 475);
    } else {
      clearInterval(timer);
      master.gain.setTargetAtTime(0, context.currentTime, .045);
    }
    enabled = on;
    render();
    try { localStorage.setItem(key, on ? '1' : '0'); } catch { /* optional preference */ }
  }
  button.addEventListener('click', () => toggle(!enabled));
  window.addEventListener('pagehide', () => { clearInterval(timer); context?.suspend(); enabled = false; render(); });
  window.addEventListener('pageshow', () => {
    try {
      if (localStorage.getItem(key) === '1' && navigator.userActivation.hasBeenActive) toggle(true);
    } catch { /* optional preference */ }
  });
})();
