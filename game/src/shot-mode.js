/* Reproducible screenshot states. Opening the game with ?shot=cover,
   ?shot=keypad, ?shot=panel or ?shot=win arranges the exact scene the
   entry screenshots were rendered from — no compositing, just state. */
window.ER = window.ER || {};

ER.applyShotMode = function applyShotMode(name) {
  if (!name) return false;
  var s = ER.state;
  s.started = true;
  s.timed = true;
  document.getElementById('title-screen').classList.add('hidden');
  document.getElementById('hud').classList.remove('hidden');
  document.getElementById('inventory-bar').classList.remove('hidden');

  function stockInventory(ids) {
    s.inventory = ids.slice();
    ER.renderInventory();
  }
  function openDrawerVisually() {
    s.flags.potSearched = true;
    s.flags.drawerOpen = true;
    s.flags.noteRead = true;
    ER.parts.buriedKey.visible = false;
    ER.parts.drawerPadlock.visible = false;
    ER.parts.drawer.position.z = 1.17;
  }

  if (name === 'cover') {
    openDrawerVisually();
    s.flags.musicBoxOpen = true;
    ER.parts.musicBoxLid.rotation.x = -1.85;
    stockInventory(['drawerKey', 'screwdriver', 'note', 'crank']);
    s.secondsLeft = 452;
    s.score = 940;
    ER.setObjective('Six figures for the safe: the stopped time, then the circled day.');
    ER.toast('The clock stopped at 11:47. The calendar circles the 14th. The safe wants six figures.', true);
  } else if (name === 'keypad') {
    openDrawerVisually();
    stockInventory(['drawerKey', 'screwdriver', 'note']);
    s.secondsLeft = 505;
    s.score = 965;
    s.keypadEntry = '1147';
    ER.setObjective('Stopped hour, stopped minute, circled day — in that order.');
    ER.showInspect('safe');
  } else if (name === 'panel') {
    openDrawerVisually();
    s.flags.musicBoxOpen = true;
    s.flags.safeOpen = true;
    s.flags.crankFitted = true;
    s.flags.panelOpen = true;
    s.flags.paintingMoved = true;
    ER.parts.musicBoxLid.rotation.x = -1.85;
    ER.parts.safeDoorPivot.rotation.y = -1.9;
    ER.parts.fittedCrank.visible = true;
    ER.parts.painting.rotation.z = 0;
    ER.parts.chalkNote.material.opacity = 1;
    ER.parts.panelCoverPivot.rotation.y = -1.7;
    s.clockMinutes = 720;
    ER.syncClockHands();
    stockInventory(['drawerKey', 'screwdriver', 'note', 'crank', 'goldKey']);
    s.secondsLeft = 288;
    s.score = 905;
    ER.setObjective('Midnight opened the panel. Pull the lever to drop the chain.');
    ER.showInspect('panel');
  } else if (name === 'win') {
    openDrawerVisually();
    s.flags.musicBoxOpen = true;
    s.flags.safeOpen = true;
    s.flags.crankFitted = true;
    s.flags.panelOpen = true;
    s.flags.chainReleased = true;
    s.flags.doorUnlocked = true;
    ER.parts.musicBoxLid.rotation.x = -1.85;
    ER.parts.safeDoorPivot.rotation.y = -1.9;
    ER.parts.fittedCrank.visible = true;
    ER.parts.panelCoverPivot.rotation.y = -2.05;
    ER.parts.chainLever.rotation.z = 0.55;
    ER.parts.doorChain.position.y = -0.55;
    ER.parts.doorSlabPivot.rotation.y = -1.5;
    s.clockMinutes = 720;
    ER.syncClockHands();
    stockInventory(['drawerKey', 'screwdriver', 'note', 'crank', 'goldKey']);
    s.secondsLeft = 214;
    s.secondsPlayed = 386;
    s.hintsUsed = 1;
    s.score = 880;
    ER.winGame();
  } else {
    return false;
  }
  ER.renderHud();
  return true;
};
