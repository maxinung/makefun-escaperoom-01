/* The inspect panel: name, description, contextual action buttons, and the
   two special controls (safe keypad, clock winding) that live inside it. */
window.ER = window.ER || {};
ER.currentInspect = null;

ER.toast = function toast(message, sticky) {
  var el = document.getElementById('toast');
  el.textContent = message;
  el.classList.remove('hidden');
  clearTimeout(ER.toastTimer);
  if (!sticky) {
    ER.toastTimer = setTimeout(function () { el.classList.add('hidden'); }, 4200);
  }
};

ER.hideToast = function hideToast() {
  document.getElementById('toast').classList.add('hidden');
};

/* Content for every inspectable thing, written from the player's side of
   the glass: what it looks like, and what can be done with it right now. */
ER.inspectContent = function inspectContent(id) {
  var f = ER.state.flags;
  switch (id) {
    case 'plant':
      return {
        name: 'Plant pot',
        text: f.potSearched
          ? 'Just soil and roots now. The brass key was buried shallow, like somebody meant it to be found by the right person.'
          : 'A leggy fern in a terracotta pot. Something brass glints in the soil, half-buried beside the stem.',
        actions: f.potSearched ? [] : [{ label: 'Dig in the soil', run: 'digPlant' }]
      };
    case 'drawer':
      return {
        name: 'Desk drawer',
        text: f.drawerOpen
          ? 'Open. Inside were a screwdriver and a torn note — both in your pockets now.'
          : 'A deep desk drawer, held shut by a stout brass padlock. The keyhole is small and old-fashioned.',
        actions: f.drawerOpen ? [] : [{
          label: ER.hasItem('drawerKey') ? 'Unlock with the brass key' : 'Try the padlock',
          run: 'unlockDrawer'
        }]
      };
    case 'note':
      return {
        name: 'Torn note',
        text: '“Safe keeps six figures: the hour we stopped, the minute we stopped, ' +
          'then the day I circled. In that order. — E.V.” The rest is torn away.',
        actions: []
      };
    case 'calendar':
      return {
        name: 'December calendar',
        text: 'A wall calendar, open at December. One date is circled twice in red ink: ' +
          'the 14th. Underneath, in a shaky hand: “the day it stopped”.',
        actions: []
      };
    case 'painting':
      return {
        name: 'Crooked painting',
        text: f.paintingMoved
          ? 'Straightened at last. The chalk writing behind it says: “wind me to MIDNIGHT”.'
          : 'A deco sunrise over rooftops, hanging noticeably crooked. Nobody who framed ' +
            'pictures for a living would leave it like that by accident.',
        actions: f.paintingMoved ? [] : [{ label: 'Straighten the painting', run: 'movePainting' }]
      };
    case 'musicbox':
      return {
        name: 'Music box',
        text: f.musicBoxOpen
          ? 'Open, dancer turning slowly. The winding crank was screwed into a false bottom underneath her.'
          : 'A lacquered music box with a dancer under the lid. The base plate is held by four ' +
            'small cross-head screws, and something rattles faintly inside.',
        actions: f.musicBoxOpen
          ? [{ label: 'Wind the dancer', run: 'playMusicBox' }]
          : [{
              label: ER.hasItem('screwdriver') ? 'Unscrew the base plate' : 'Shake it gently',
              run: 'openMusicBox'
            }]
      };
    case 'safe':
      return {
        name: 'Vane & Son safe',
        text: f.safeOpen
          ? 'Open. The golden door key lay on a red cushion inside, exactly where a careful man would keep it.'
          : 'A squat iron safe: combination dial above, six-figure keypad below. ' +
            'The plaque reads “SIX FIGURES”. Whatever opens this room is probably in here.',
        actions: [],
        keypad: !f.safeOpen
      };
    case 'clock':
      return {
        name: 'Stopped wall clock',
        text: f.crankFitted
          ? 'The crank is fitted and the hands move freely now. Chalk behind the painting ' +
            'said to wind it to midnight — 12:00 exactly.'
          : 'A regulator clock, pendulum frozen mid-swing. The hands stopped at 11:47. ' +
            'On its right flank is an empty square winding socket, waiting for a crank.',
        actions: f.crankFitted ? [] : [{
          label: ER.hasItem('crank') ? 'Fit the winding crank' : 'Touch the still pendulum',
          run: 'fitCrank'
        }],
        clockControls: f.crankFitted && !f.panelOpen
      };
    case 'panel':
      return {
        name: f.panelOpen ? 'Secret panel' : 'Wall panel',
        text: f.panelOpen
          ? (f.chainReleased
              ? 'The lever is thrown and the door chain hangs slack. One lock left: the golden one.'
              : 'Behind the wallpaper panel: a brass lever labelled CHAIN. It must release the door chain.')
          : 'A rectangle of wallpaper with a hairline seam and a small brass rosette. ' +
            'It does not budge. Something else in the room must move it.',
        actions: f.panelOpen && !f.chainReleased
          ? [{ label: 'Pull the chain lever', run: 'pullLever' }] : []
      };
    case 'phone':
      return {
        name: 'Rotary telephone',
        text: 'A heavy bakelite telephone. The line is dead, but the dial still turns ' +
          'with a satisfying whirr. Some numbers are worth dialling anyway.',
        actions: [{ label: 'Dial 1-1-4-7', run: 'dialPhone' }]
      };
    case 'door':
      return {
        name: 'Workshop door',
        text: doorDescription(),
        actions: doorActions()
      };
    default:
      return { name: 'Object', text: '', actions: [] };
  }

  function doorDescription() {
    if (f.doorUnlocked && f.chainReleased) return 'Unlocked and unchained. Midnight air is on the other side.';
    if (!f.chainReleased && !f.doorUnlocked) {
      return 'The way out, held by two things: a sagging steel chain with its own padlock, ' +
        'and a golden lock under the knob. Neither looks pickable.';
    }
    if (!f.chainReleased) return 'The golden lock is open, but the chain still holds the door fast.';
    return 'The chain hangs slack. Only the golden lock under the knob remains.';
  }
  function doorActions() {
    var list = [];
    if (!f.doorUnlocked) {
      list.push({
        label: ER.hasItem('goldKey') ? 'Turn the golden key' : 'Try the golden lock',
        run: 'unlockDoor'
      });
    }
    if (f.doorUnlocked && f.chainReleased) list.push({ label: 'Step out into the night', run: 'escapeRoom' });
    return list;
  }
};

ER.showInspect = function showInspect(id) {
  ER.currentInspect = id;
  var content = ER.inspectContent(id);
  document.getElementById('inspect-name').textContent = content.name;
  document.getElementById('inspect-text').textContent = content.text;
  var actions = document.getElementById('inspect-actions');
  actions.innerHTML = '';
  content.actions.forEach(function (action) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = action.label;
    btn.addEventListener('click', function () { ER.runPuzzleAction(action.run); });
    actions.appendChild(btn);
  });
  document.getElementById('keypad').classList.toggle('hidden', !content.keypad);
  document.getElementById('clock-controls').classList.toggle('hidden', !content.clockControls);
  if (content.keypad) ER.renderKeypadDisplay();
  if (content.clockControls) ER.syncClockHands();
  document.getElementById('inspect-panel').classList.remove('hidden');
};

ER.closeInspect = function closeInspect() {
  ER.currentInspect = null;
  document.getElementById('inspect-panel').classList.add('hidden');
};

ER.refreshInspect = function refreshInspect() {
  if (ER.currentInspect) ER.showInspect(ER.currentInspect);
};

/* Build the twelve keypad buttons once; digits feed the puzzle logic. */
ER.buildKeypad = function buildKeypad() {
  var grid = document.getElementById('keypad-grid');
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].forEach(function (key) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = key;
    btn.addEventListener('click', function () { ER.pressKeypad(key); });
    grid.appendChild(btn);
  });
  document.querySelectorAll('[data-clock-step]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      ER.windClockBy(parseInt(btn.getAttribute('data-clock-step'), 10));
    });
  });
  document.getElementById('inspect-close').addEventListener('click', function () {
    ER.soundClick();
    ER.closeInspect();
  });
};

ER.renderKeypadDisplay = function renderKeypadDisplay() {
  var entry = ER.state.keypadEntry;
  var cells = [];
  for (var i = 0; i < 6; i++) cells.push(entry[i] || '·');
  document.getElementById('keypad-display').textContent = cells.join(' ');
};
