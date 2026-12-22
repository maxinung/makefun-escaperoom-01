/* Mouse and keyboard: raycast clicks on room objects, hover labels with a
   gentle highlight, camera parallax, and the H / Esc / number shortcuts. */
window.ER = window.ER || {};

ER.setupInput = function setupInput(renderer, camera, scene) {
  var raycaster = new THREE.Raycaster();
  var pointer = new THREE.Vector2();
  var hoveredId = null;
  var label = document.getElementById('hover-label');
  var canvas = renderer.domElement;
  ER.parallax = { x: 0, y: 0 };

  function pickHotspot(event) {
    var rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    var meshes = [];
    ER.hotspots.forEach(function (spot) {
      spot.group.traverse(function (node) { if (node.isMesh && node.visible) meshes.push(node); });
    });
    if (ER.parts.panelNiche) {
      ER.parts.panelNiche.traverse(function (node) { if (node.isMesh) meshes.push(node); });
    }
    var hits = raycaster.intersectObjects(meshes, false);
    for (var i = 0; i < hits.length; i++) {
      if (hits[i].object.userData.hotspotId) return hits[i].object.userData.hotspotId;
    }
    return null;
  }

  function labelFor(id) {
    for (var i = 0; i < ER.hotspots.length; i++) {
      if (ER.hotspots[i].id === id) return ER.hotspots[i].label;
    }
    return '';
  }

  canvas.addEventListener('pointermove', function (event) {
    var rect = canvas.getBoundingClientRect();
    ER.parallax.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    ER.parallax.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    if (!ER.state.started || ER.state.won) return;
    hoveredId = pickHotspot(event);
    if (hoveredId) {
      label.textContent = labelFor(hoveredId);
      label.style.left = event.clientX + 'px';
      label.style.top = event.clientY + 'px';
      label.classList.remove('hidden');
      canvas.style.cursor = 'pointer';
    } else {
      label.classList.add('hidden');
      canvas.style.cursor = 'default';
    }
  });

  canvas.addEventListener('click', function (event) {
    if (!ER.state.started || ER.state.won) return;
    ER.ensureAudio();
    var id = pickHotspot(event);
    if (!id) return;
    ER.soundClick();
    ER.hideToast();
    ER.showInspect(id);
    /* Holding the right item and clicking its lock just works. */
    var held = ER.state.selectedItem;
    if (held === 'drawerKey' && id === 'drawer' && !ER.state.flags.drawerOpen) ER.actions.unlockDrawer();
    if (held === 'screwdriver' && id === 'musicbox' && !ER.state.flags.musicBoxOpen) ER.actions.openMusicBox();
    if (held === 'crank' && id === 'clock' && !ER.state.flags.crankFitted) ER.actions.fitCrank();
    if (held === 'goldKey' && id === 'door' && !ER.state.flags.doorUnlocked) ER.actions.unlockDoor();
  });

  document.addEventListener('keydown', function (event) {
    if (!ER.state.started) return;
    if (event.key === 'Escape') ER.closeInspect();
    if (event.key === 'h' || event.key === 'H') ER.giveHint();
    var digit = parseInt(event.key, 10);
    if (digit >= 1 && digit <= ER.state.inventory.length) {
      ER.selectItem(ER.state.inventory[digit - 1]);
    }
    if (ER.currentInspect === 'safe' && /^[0-9]$/.test(event.key)) ER.pressKeypad(event.key);
    if (ER.currentInspect === 'safe' && event.key === 'Backspace') ER.pressKeypad('⌫');
  });
};
