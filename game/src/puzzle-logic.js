/* The chain of locks, in the order the room teaches it:
   plant pot → drawer key → screwdriver + note → music box → crank;
   stopped time + circled day → safe → golden key;
   crank the clock to midnight → secret panel → chain lever → door. */
window.ER = window.ER || {};
ER.tweens = [];

/* Tiny tween helper: animate a numeric property over time with easing. */
ER.animateValue = function animateValue(from, to, seconds, apply, done) {
  ER.tweens.push({
    from: from, to: to, seconds: seconds, elapsed: 0,
    apply: apply, done: done || null
  });
};
ER.stepTweens = function stepTweens(dt) {
  for (var i = ER.tweens.length - 1; i >= 0; i--) {
    var tw = ER.tweens[i];
    tw.elapsed += dt;
    var t = Math.min(1, tw.elapsed / tw.seconds);
    var eased = 1 - Math.pow(1 - t, 3);
    tw.apply(tw.from + (tw.to - tw.from) * eased);
    if (t >= 1) {
      ER.tweens.splice(i, 1);
      if (tw.done) tw.done();
    }
  }
};

ER.runPuzzleAction = function runPuzzleAction(name) {
  ER.ensureAudio();
  if (ER.actions[name]) ER.actions[name]();
};

ER.actions = {
  digPlant: function digPlant() {
    ER.state.flags.potSearched = true;
    ER.noiseBurst(0.25, 700, 0.18);
    if (ER.parts.buriedKey) ER.parts.buriedKey.visible = false;
    ER.giveItem('drawerKey');
    ER.toast('Buried in the soil: a brass drawer key. Somebody hid it where only a plant-waterer would look.');
    ER.setObjective('A brass key. The padlocked desk drawer is the obvious home for it.');
    ER.refreshInspect();
  },

  unlockDrawer: function unlockDrawer() {
    if (!ER.hasItem('drawerKey')) {
      ER.soundRefuse();
      ER.toast('Locked fast. The padlock wants a small brass key — search the room, starting with anything that gets watered.');
      return;
    }
    ER.state.flags.drawerOpen = true;
    ER.soundUnlock();
    ER.parts.drawerPadlock.visible = false;
    ER.animateValue(0, 0.62, 0.8, function (v) { ER.parts.drawer.position.z = 0.55 + v; });
    ER.giveItem('screwdriver');
    ER.giveItem('note');
    ER.state.flags.noteRead = true;
    ER.toast('Inside: a screwdriver and a torn note. The note says the safe wants the stopped hour, the stopped minute, then the circled day.');
    ER.setObjective('Read the room: a stopped clock and a circled calendar make six figures.');
    ER.refreshInspect();
  },

  movePainting: function movePainting() {
    ER.state.flags.paintingMoved = true;
    ER.soundCreak();
    ER.animateValue(ER.parts.painting.rotation.z, 0, 0.7, function (v) {
      ER.parts.painting.rotation.z = v;
    });
    ER.animateValue(0, 1, 0.9, function (v) { ER.parts.chalkNote.material.opacity = v; });
    ER.markProgress();
    ER.toast('Behind the painting, chalk on the plaster: “wind me to MIDNIGHT”.');
    ER.refreshInspect();
  },

  openMusicBox: function openMusicBox() {
    if (!ER.hasItem('screwdriver')) {
      ER.soundMusicBox();
      ER.toast('It plays three notes and rattles. The base plate is screwed shut — you need a screwdriver.');
      return;
    }
    ER.state.flags.musicBoxOpen = true;
    ER.soundUnlock();
    setTimeout(ER.soundMusicBox, 250);
    ER.animateValue(0, -1.85, 0.9, function (v) { ER.parts.musicBoxLid.rotation.x = v; });
    ER.giveItem('crank');
    ER.toast('Under the dancer, screwed into a false bottom: a winding crank. The clock has been waiting for this.');
    ER.setObjective('Fit the crank to the clock — but read the chalk first, if you have not.');
    ER.refreshInspect();
  },

  playMusicBox: function playMusicBox() {
    ER.soundMusicBox();
    ER.toast('The dancer turns. For a moment the room feels less locked.');
  },

  fitCrank: function fitCrank() {
    if (!ER.hasItem('crank')) {
      ER.soundRefuse();
      ER.toast('The pendulum is stone still and the winding socket is empty. A crank is hidden somewhere in this room.');
      return;
    }
    ER.state.flags.crankFitted = true;
    ER.soundUnlock();
    ER.parts.fittedCrank.visible = true;
    ER.markProgress();
    ER.toast('The crank seats with a click. Now wind the hands to midnight — 12:00 exactly.');
    ER.setObjective('Wind the clock from 11:47 to 12:00. Thirteen minutes, no more.');
    ER.refreshInspect();
  },

  pullLever: function pullLever() {
    ER.state.flags.chainReleased = true;
    ER.soundCreak();
    setTimeout(ER.soundThunk, 350);
    ER.animateValue(ER.parts.chainLever.rotation.z, 0.55, 0.6, function (v) {
      ER.parts.chainLever.rotation.z = v;
    });
    ER.animateValue(0, -0.55, 0.9, function (v) {
      ER.parts.doorChain.position.y = v;
      ER.parts.doorChain.rotation.z = v * 0.35;
    });
    ER.markProgress();
    ER.toast('Somewhere inside the wall, a counterweight drops. The door chain sags loose.');
    ER.setObjective(ER.state.flags.doorUnlocked
      ? 'Both locks are beaten. Open the door.'
      : 'Chain released. The golden lock is all that is left.');
    ER.refreshInspect();
  },

  dialPhone: function dialPhone() {
    ER.state.flags.phoneDialled = true;
    [1, 1, 4, 7].forEach(function (digit, i) {
      setTimeout(function () { ER.soundKeypad(digit); }, i * 260);
    });
    setTimeout(function () {
      ER.soundChime();
      ER.toast('No dial tone — but the exchange bell chimes once, approving. 11:47 matters here.');
    }, 1150);
  },

  unlockDoor: function unlockDoor() {
    if (!ER.hasItem('goldKey')) {
      ER.soundRefuse();
      ER.toast('A golden lock wants a golden key. Heavy things in this room — like that safe — keep such keys.');
      return;
    }
    ER.state.flags.doorUnlocked = true;
    ER.soundUnlock();
    ER.markProgress();
    ER.toast(ER.state.flags.chainReleased
      ? 'The golden key turns sweetly. The door is yours.'
      : 'The golden lock opens — but the chain still holds. Something must release it.');
    ER.setObjective(ER.state.flags.chainReleased
      ? 'Open the door and step out.'
      : 'Golden lock open. Now the chain: what moves at midnight?');
    ER.refreshInspect();
  },

  escapeRoom: function escapeRoom() {
    ER.soundCreak();
    ER.animateValue(0, -1.5, 1.4, function (v) {
      ER.parts.doorSlabPivot.rotation.y = v;
    }, function () { ER.winGame(); });
  }
};

/* Safe keypad: six figures, checked the moment the sixth lands. */
ER.pressKeypad = function pressKeypad(key) {
  ER.ensureAudio();
  if (key === 'C') {
    ER.state.keypadEntry = '';
    ER.soundClick();
  } else if (key === '⌫') {
    ER.state.keypadEntry = ER.state.keypadEntry.slice(0, -1);
    ER.soundClick();
  } else if (ER.state.keypadEntry.length < 6) {
    ER.state.keypadEntry += key;
    ER.soundKeypad(parseInt(key, 10));
    var dial = ER.parts.safeDial;
    if (dial) {
      var start = dial.rotation.z;
      ER.animateValue(start, start - 0.6, 0.25, function (v) { dial.rotation.z = v; });
    }
  }
  ER.renderKeypadDisplay();
  if (ER.state.keypadEntry.length === 6) {
    if (ER.state.keypadEntry === ER.safeCode()) ER.openSafe();
    else {
      ER.soundRefuse();
      ER.toast('A dull clunk. Six figures, but not those. The note: stopped hour, stopped minute, circled day.');
      ER.state.keypadEntry = '';
      setTimeout(ER.renderKeypadDisplay, 350);
    }
  }
};

ER.openSafe = function openSafe() {
  ER.state.flags.safeOpen = true;
  ER.soundUnlock();
  setTimeout(ER.soundThunk, 500);
  ER.animateValue(0, -1.9, 1.2, function (v) {
    ER.parts.safeDoorPivot.rotation.y = v;
  });
  ER.giveItem('goldKey');
  ER.toast('11:47 and the 14th. The safe sighs open: a golden door key on a red cushion.');
  ER.setObjective('Golden key in hand. The door still wears its chain, though.');
  ER.refreshInspect();
};

/* Winding: hands move, pendulum stirs, and midnight trips the panel. */
ER.windClockBy = function windClockBy(stepMinutes) {
  ER.ensureAudio();
  ER.soundClick();
  ER.state.clockMinutes += stepMinutes;
  ER.syncClockHands();
  var crank = ER.parts.fittedCrank;
  if (crank) {
    var start = crank.rotation.x;
    ER.animateValue(start, start + stepMinutes * 0.45, 0.35, function (v) {
      crank.rotation.x = v;
    });
  }
  var pendulum = ER.parts.pendulum;
  if (pendulum) {
    ER.animateValue(pendulum.rotation.z, Math.sin(ER.state.clockMinutes) * 0.2, 0.4,
      function (v) { pendulum.rotation.z = v; });
  }
  if (((ER.state.clockMinutes % 720) + 720) % 720 === 0 && !ER.state.flags.panelOpen) {
    ER.openSecretPanel();
  }
};

ER.openSecretPanel = function openSecretPanel() {
  ER.state.flags.panelOpen = true;
  ER.soundChime();
  setTimeout(ER.soundCreak, 300);
  ER.animateValue(0, -1.7, 1.3, function (v) {
    ER.parts.panelCoverPivot.rotation.y = v;
  });
  ER.markProgress();
  ER.toast('Midnight. Behind you, wallpaper slides aside: a secret panel with a brass CHAIN lever.');
  ER.setObjective('Pull the lever in the secret panel to drop the door chain.');
  ER.refreshInspect();
};
