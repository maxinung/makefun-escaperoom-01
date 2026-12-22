/* Every sound is synthesised with WebAudio oscillators and filtered noise.
   No audio files, so the room can tick, creak and chime entirely offline. */
window.ER = window.ER || {};

ER.audio = { ctx: null, muted: false, tickTimer: null };

ER.ensureAudio = function ensureAudio() {
  if (!ER.audio.ctx) {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ER.audio.ctx = new AC();
  }
  if (ER.audio.ctx && ER.audio.ctx.state === 'suspended') ER.audio.ctx.resume();
  return ER.audio.ctx;
};

ER.tone = function tone(freq, seconds, type, gainValue, slideTo) {
  var ctx = ER.ensureAudio();
  if (!ctx || ER.audio.muted) return;
  var osc = ctx.createOscillator();
  var gain = ctx.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + seconds);
  gain.gain.setValueAtTime(gainValue || 0.12, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + seconds);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + seconds + 0.02);
};

ER.noiseBurst = function noiseBurst(seconds, filterFreq, gainValue) {
  var ctx = ER.ensureAudio();
  if (!ctx || ER.audio.muted) return;
  var frames = Math.floor(ctx.sampleRate * seconds);
  var buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
  var data = buffer.getChannelData(0);
  for (var i = 0; i < frames; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / frames);
  var source = ctx.createBufferSource();
  source.buffer = buffer;
  var filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = filterFreq;
  var gain = ctx.createGain();
  gain.gain.value = gainValue || 0.15;
  source.connect(filter).connect(gain).connect(ctx.destination);
  source.start();
};

ER.soundClick = function soundClick() { ER.tone(1900, 0.05, 'square', 0.04); };
ER.soundKeypad = function soundKeypad(digit) { ER.tone(620 + digit * 55, 0.11, 'sine', 0.1); };
ER.soundUnlock = function soundUnlock() {
  ER.noiseBurst(0.09, 2600, 0.2);
  setTimeout(function () { ER.tone(1320, 0.16, 'triangle', 0.12); }, 90);
};
ER.soundCreak = function soundCreak() { ER.tone(140, 0.55, 'sawtooth', 0.035, 88); };
ER.soundThunk = function soundThunk() { ER.tone(96, 0.22, 'sine', 0.22, 52); ER.noiseBurst(0.12, 320, 0.16); };
ER.soundChime = function soundChime() {
  [880, 1108, 1318, 1760].forEach(function (f, i) {
    setTimeout(function () { ER.tone(f, 0.7, 'sine', 0.09); }, i * 130);
  });
};
ER.soundMusicBox = function soundMusicBox() {
  [1568, 1318, 1175, 1568, 2093].forEach(function (f, i) {
    setTimeout(function () { ER.tone(f, 0.5, 'triangle', 0.08); }, i * 170);
  });
};
ER.soundRefuse = function soundRefuse() { ER.tone(196, 0.2, 'square', 0.06, 147); };

/* A soft tick once a second while playing; it stops being polite and
   speeds up in the last minute of a timed run. */
ER.startTicking = function startTicking() {
  ER.stopTicking();
  ER.audio.tickTimer = setInterval(function () {
    if (!ER.state.started || ER.state.won) return;
    ER.tone(ER.state.timed && ER.state.secondsLeft < 60 ? 2400 : 1750, 0.03, 'square', 0.018);
  }, 1000);
};
ER.stopTicking = function stopTicking() {
  if (ER.audio.tickTimer) clearInterval(ER.audio.tickTimer);
  ER.audio.tickTimer = null;
};
