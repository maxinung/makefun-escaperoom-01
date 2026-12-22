/* Timer, score and the stall hint: help arrives only once the room has
   gone quiet for a while, and asking early costs points. */
window.ER = window.ER || {};

ER.nextHint = function nextHint() {
  var f = ER.state.flags;
  if (!f.potSearched) return 'Something brass glints in the plant pot soil. Dig there first.';
  if (!f.drawerOpen) return 'The brass key fits the padlocked desk drawer.';
  if (!f.paintingMoved) return 'That painting hangs crooked for a reason. Straighten it and read the wall.';
  if (!f.musicBoxOpen) return 'The music box base plate has screws, and you own a screwdriver now.';
  if (!f.safeOpen) return 'Six figures: the clock stopped at 11:47, and the calendar circles the 14th. Type them in that order.';
  if (!f.crankFitted) return 'Fit the winding crank to the socket on the clock\u2019s right flank.';
  if (!f.panelOpen) return 'Wind the clock to exactly 12:00. From 11:47 that is thirteen minutes forward.';
  if (!f.chainReleased) return 'Pull the CHAIN lever inside the secret panel.';
  if (!f.doorUnlocked) return 'Turn the golden key in the door\u2019s golden lock.';
  return 'Both locks are beaten. Open the door.';
};

ER.giveHint = function giveHint() {
  if (!ER.state.started || ER.state.won) return;
  ER.ensureAudio();
  ER.state.hintsUsed++;
  ER.state.score = Math.max(0, ER.state.score - 60);
  ER.soundChime();
  ER.toast('Hint: ' + ER.nextHint(), true);
  ER.markProgress();
  ER.renderHud();
};

ER.renderHud = function renderHud() {
  var clockEl = document.getElementById('hud-clock');
  clockEl.textContent = ER.state.timed
    ? ER.formatCountdown(ER.state.secondsLeft)
    : ER.formatCountdown(ER.state.secondsPlayed);
  clockEl.classList.toggle('urgent', ER.state.timed && ER.state.secondsLeft < 60);
  document.getElementById('hud-score').textContent = 'Score ' + ER.state.score;
};

/* Called once a second from the render loop. */
ER.tickOneSecond = function tickOneSecond() {
  if (!ER.state.started || ER.state.won) return;
  ER.state.secondsPlayed++;
  if (ER.state.timed) {
    ER.state.secondsLeft--;
    if (ER.state.secondsLeft === 60) ER.toast('One minute to midnight. The ticking is not helping.');
    if (ER.state.secondsLeft <= 0) {
      ER.state.secondsLeft = 0;
      ER.state.timed = false;
      ER.toast('Midnight strikes — but the locks do not care. Keep going; the score will remember.');
      ER.state.score = Math.max(0, ER.state.score - 200);
    }
  }
  if (ER.state.secondsPlayed % 20 === 0 && ER.state.score > 0) ER.state.score -= 5;
  /* Stalled for 45 seconds: the hint button starts to glow. */
  if (ER.state.secondsPlayed - ER.state.lastProgressAt >= 45 && !ER.state.hintGlowShown) {
    ER.state.hintGlowShown = true;
    document.getElementById('hint-button').classList.add('glow');
    ER.toast('Stuck? The Hint button (or H) knows the next step. It costs 60 points.');
  }
  ER.renderHud();
};

ER.winGame = function winGame() {
  ER.state.won = true;
  ER.stopTicking();
  ER.soundChime();
  var timeBonus = ER.state.timed ? Math.round(ER.state.secondsLeft) : 0;
  ER.state.score += timeBonus;
  var minutes = Math.floor(ER.state.secondsPlayed / 60);
  var seconds = ER.state.secondsPlayed % 60;
  document.getElementById('win-summary').textContent =
    'You read the stopped clock, the circled day and the chalk behind the painting, ' +
    'and the workshop let you go. The pendulum, somewhere behind you, starts to swing.';
  document.getElementById('win-stats').innerHTML =
    '<div class="stat"><b>' + minutes + ':' + (seconds < 10 ? '0' : '') + seconds + '</b><span>TIME</span></div>' +
    '<div class="stat"><b>' + ER.state.hintsUsed + '</b><span>HINTS</span></div>' +
    '<div class="stat"><b>' + ER.state.score + '</b><span>SCORE</span></div>';
  ER.closeInspect();
  ER.hideToast();
  document.getElementById('win-screen').classList.remove('hidden');
};
