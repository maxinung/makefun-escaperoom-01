/* Shared game state: one plain object every other file reads and writes.
   The puzzle chain lives here as flags so each step can ask "what changed?"
   without hunting through the scene. */
window.ER = window.ER || {};

ER.ITEMS = {
  drawerKey: { icon: '🗝', name: 'Brass drawer key' },
  screwdriver: { icon: '🪛', name: 'Screwdriver' },
  note: { icon: '✉', name: 'Torn note' },
  crank: { icon: '⚙', name: 'Winding crank' },
  goldKey: { icon: '🔑', name: 'Golden door key' }
};

ER.freshState = function freshState() {
  return {
    started: false,
    won: false,
    timed: true,
    secondsLeft: 600,
    secondsPlayed: 0,
    score: 1000,
    hintsUsed: 0,
    lastProgressAt: 0,
    hintGlowShown: false,
    inventory: [],
    selectedItem: null,
    flags: {
      potSearched: false,
      drawerOpen: false,
      noteRead: false,
      paintingMoved: false,
      musicBoxOpen: false,
      safeOpen: false,
      crankFitted: false,
      panelOpen: false,
      chainReleased: false,
      doorUnlocked: false,
      phoneDialled: false
    },
    keypadEntry: '',
    clockMinutes: 11 * 60 + 47
  };
};

ER.state = ER.freshState();

/* The safe code is never written down anywhere in the room. It is the
   stopped clock's time followed by the calendar's circled day, which is
   exactly what the torn note tells the player to combine. */
ER.safeCode = function safeCode() { return '114714'; };

ER.hasItem = function hasItem(id) { return ER.state.inventory.indexOf(id) !== -1; };

ER.giveItem = function giveItem(id) {
  if (!ER.hasItem(id)) ER.state.inventory.push(id);
  ER.markProgress();
  if (ER.renderInventory) ER.renderInventory();
};

ER.markProgress = function markProgress() {
  ER.state.lastProgressAt = ER.state.secondsPlayed;
  ER.state.hintGlowShown = false;
  var btn = document.getElementById('hint-button');
  if (btn) btn.classList.remove('glow');
};

ER.formatClock = function formatClock(totalMinutes) {
  var m = ((totalMinutes % 720) + 720) % 720;
  var h = Math.floor(m / 60);
  var mm = m % 60;
  return (h === 0 ? 12 : h) + ':' + (mm < 10 ? '0' : '') + mm;
};

ER.formatCountdown = function formatCountdown(totalSeconds) {
  var s = Math.max(0, Math.ceil(totalSeconds));
  var mm = Math.floor(s / 60);
  var ss = s % 60;
  return mm + ':' + (ss < 10 ? '0' : '') + ss;
};
