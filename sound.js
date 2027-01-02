/* Calm 432 Hz background sound */
(function () {
  const back = document.getElementById('backBtn');
  const button = (id, html, label) => {
    const b = document.createElement('button');
    b.type = 'button'; b.id = id; b.className = 'tool'; b.innerHTML = html; b.setAttribute('aria-label', label);
    return b;
  };

  /* ---------- calm sound: soft 432 Hz tone, generated in the browser ---------- */
  const sound = button('soundBtn', '🔇 <span class="word">Sound</span>', 'Turn calm sound on');
  sound.setAttribute('aria-pressed', 'false');
  back.after(sound);
  let ctx, master, on = false, timer;
  function build() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    ctx = new Audio();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    // 432 Hz with a quieter lower octave and fifth; each one swells slowly
    [[432, .05, .07], [216, .06, .05], [324, .018, .11], [432.6, .02, .03]].forEach(([freq, level, swell]) => {
      const tone = ctx.createOscillator(), gain = ctx.createGain(), lfo = ctx.createOscillator(), depth = ctx.createGain();
      tone.frequency.value = freq; gain.gain.value = level;
      lfo.frequency.value = swell; depth.gain.value = level * .45;
      lfo.connect(depth); depth.connect(gain.gain);
      tone.connect(gain); gain.connect(master); tone.start(); lfo.start();
    });
  }
  sound.onclick = () => {
    try { if (!ctx) build(); } catch (e) { sound.textContent = 'No sound'; return; }
    on = !on; clearTimeout(timer);
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now); master.gain.setValueAtTime(master.gain.value, now);
    if (on) { ctx.resume(); master.gain.linearRampToValueAtTime(1, now + 2); }
    else { master.gain.linearRampToValueAtTime(0, now + .6); timer = setTimeout(() => ctx.suspend(), 700); }
    sound.innerHTML = (on ? '🔊' : '🔇') + ' <span class="word">Sound</span>';
    sound.setAttribute('aria-pressed', on);
    sound.setAttribute('aria-label', on ? 'Turn calm sound off' : 'Turn calm sound on');
    window.bvSound = { ctx, master };
  };
})();
