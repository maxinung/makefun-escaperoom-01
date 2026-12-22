/* Bottom inventory bar: five slots, click to hold an item ready for a lock. */
window.ER = window.ER || {};

ER.renderInventory = function renderInventory() {
  var wrap = document.getElementById('inventory-slots');
  if (!wrap) return;
  wrap.innerHTML = '';
  var ids = Object.keys(ER.ITEMS);
  ids.forEach(function (id) {
    var slot = document.createElement('div');
    var owned = ER.hasItem(id);
    slot.className = 'slot' + (owned ? ' filled' : '') +
      (ER.state.selectedItem === id ? ' selected' : '');
    if (owned) {
      var icon = document.createElement('span');
      icon.className = 'slot-icon';
      icon.textContent = ER.ITEMS[id].icon;
      var name = document.createElement('span');
      name.className = 'slot-name';
      name.textContent = ER.ITEMS[id].name;
      slot.appendChild(icon);
      slot.appendChild(name);
      slot.title = 'Hold the ' + ER.ITEMS[id].name.toLowerCase();
      slot.addEventListener('click', function () { ER.selectItem(id); });
    } else {
      slot.textContent = '· · ·';
    }
    wrap.appendChild(slot);
  });
};

ER.selectItem = function selectItem(id) {
  ER.ensureAudio();
  ER.soundClick();
  if (id === 'note') {
    ER.state.selectedItem = null;
    ER.renderInventory();
    ER.showInspect('note');
    return;
  }
  ER.state.selectedItem = ER.state.selectedItem === id ? null : id;
  ER.renderInventory();
  if (ER.state.selectedItem) {
    ER.toast('Holding the ' + ER.ITEMS[id].name.toLowerCase() +
      '. Now click what it opens.');
  }
};

ER.setObjective = function setObjective(text) {
  var line = document.getElementById('objective-line');
  if (line) line.textContent = text;
};
