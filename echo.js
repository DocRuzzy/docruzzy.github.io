// Press the mark: one skank chord goes into a tape echo, and each repeat prints the mark again, fainter and further off.
{
  const button = document.getElementById('throw');
  const stage = button.querySelector('.stage');
  const BEAT = 0.36, REPEATS = 7, KEEP = 0.68;
  const CHORDS = [[220, 261.6, 329.6], [293.7, 349.2, 440], [196, 246.9, 293.7], [164.8, 196, 246.9]];
  let audio, bus, turn = 0;

  function start() {
    audio = new (window.AudioContext || window.webkitAudioContext)();
    const out = audio.createDynamicsCompressor(), delay = audio.createDelay(2);
    const back = audio.createGain(), dull = audio.createBiquadFilter(), thin = audio.createBiquadFilter();
    bus = audio.createGain();
    delay.delayTime.value = BEAT; back.gain.value = KEEP;
    dull.type = 'lowpass'; dull.frequency.value = 1700;
    thin.type = 'highpass'; thin.frequency.value = 260;
    bus.connect(out); bus.connect(delay);
    delay.connect(dull).connect(thin).connect(back).connect(delay);
    thin.connect(out); out.connect(audio.destination);
  }

  function chord() {
    const t = audio.currentTime + 0.01;
    for (const f of CHORDS[turn++ % CHORDS.length]) for (const [type, times, level] of [['sawtooth', 1, 0.07], ['square', 2, 0.03]]) {
      const osc = audio.createOscillator(), amp = audio.createGain(), tone = audio.createBiquadFilter();
      osc.type = type; osc.frequency.value = f * times;
      tone.type = 'lowpass'; tone.frequency.setValueAtTime(3200, t); tone.frequency.exponentialRampToValueAtTime(500, t + 0.13);
      amp.gain.setValueAtTime(0, t); amp.gain.linearRampToValueAtTime(level, t + 0.004); amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      osc.connect(tone).connect(amp).connect(bus); osc.start(t); osc.stop(t + 0.2);
    }
  }

  function prints() {
    const way = turn % 2 ? 1 : -1;
    for (let i = REPEATS; i > 0; i--) {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), use = document.createElementNS(g.namespaceURI, 'use');
      use.setAttribute('href', '#print'); g.append(use); g.classList.add('ghost');
      g.style.cssText = `color:${['#36699e', '#cc3300', '#14285f'][i % 3]};--at:${i * BEAT}s;--loud:${KEEP ** (i - 1)};--x:${way * i * 5}%;--y:${i * 1.6}%`;
      g.addEventListener('animationend', () => g.remove());
      stage.prepend(g);
    }
  }

  button.addEventListener('click', () => {
    prints();
    try { if (!audio) start(); audio.resume(); chord(); } catch (e) { /* no sound here: the picture still echoes */ }
  });
}
