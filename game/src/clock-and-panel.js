/* The stopped wall clock and the secret panel it guards, deco salon
   edition: mahogany case, double gold rim, sunburst crest, elegant
   spade hands, pendulum behind glass with hanging weights.
   Hands are real meshes the player winds; at midnight the panel slides. */
window.ER = window.ER || {};

ER.buildWallClock = function buildWallClock(scene) {
  var clock = new THREE.Group();
  clock.position.set(-0.85, 3.78, -2.12);
  scene.add(clock);
  var wood = ER.mahoganyMat(1.6, 1.6);
  var brass = ER.brassMat();

  /* Sunburst crest fanning above the case. */
  for (var ri = 0; ri < 9; ri++) {
    var ra = (ri / 8 - 0.5) * 1.9;
    var ray = ER.box(clock, 0.055, 0.34, 0.05, ER.goldMat(),
      Math.sin(ra) * 1.25, Math.cos(ra) * 1.25, -0.06);
    ray.rotation.z = -ra;
    ray.castShadow = false;
    var tip = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), ER.goldMat());
    tip.position.set(Math.sin(ra) * 1.45, Math.cos(ra) * 1.45, -0.06);
    clock.add(tip);
  }

  var backDisc = ER.cyl(clock, 1.16, 1.16, 0.16, wood, 0, 0, -0.08, 56);
  backDisc.rotation.x = Math.PI / 2;
  var rimOuter = new THREE.Mesh(new THREE.TorusGeometry(1.13, 0.09, 14, 64), wood);
  rimOuter.castShadow = true;
  clock.add(rimOuter);
  var rimGold = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.045, 12, 64), ER.goldMat());
  rimGold.position.z = 0.05;
  clock.add(rimGold);
  var rimInner = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.025, 10, 64), brass);
  rimInner.position.z = 0.07;
  clock.add(rimInner);
  /* Gold studs around the rim at each hour. */
  for (var hs = 0; hs < 12; hs++) {
    var ha = hs * Math.PI / 6;
    var stud = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), ER.goldMat());
    stud.position.set(Math.sin(ha) * 1.13, Math.cos(ha) * 1.13, 0.08);
    clock.add(stud);
  }
  var face = new THREE.Mesh(
    new THREE.CircleGeometry(1.05, 64),
    new THREE.MeshStandardMaterial({ map: ER.clockFaceTexture(), roughness: 0.62 }));
  face.material.envMapIntensity = 0.35;
  face.position.z = 0.03;
  clock.add(face);

  /* Elegant spade hands: tapered shaft, diamond spade, counterweight. */
  function makeHand(length, width, color, tail) {
    var pivot = new THREE.Group();
    pivot.position.z = 0.09;
    var handMat = ER.mat(color, 0.32, 0.65);
    handMat.envMapIntensity = 0.9;
    var shaft = ER.box(pivot, width * 0.55, length, 0.03, handMat, 0, length / 2 - tail, 0);
    shaft.name = 'clock-hand';
    var spade = new THREE.Mesh(new THREE.ConeGeometry(width, length * 0.42, 4), handMat);
    spade.position.y = length - tail - length * 0.16;
    spade.rotation.y = Math.PI / 4;
    spade.scale.z = 0.32;
    spade.castShadow = true;
    pivot.add(spade);
    var counter = new THREE.Mesh(new THREE.TorusGeometry(width * 0.85, width * 0.3, 8, 20), handMat);
    counter.position.y = -tail - 0.02;
    pivot.add(counter);
    clock.add(pivot);
    return pivot;
  }
  ER.parts.hourHand = makeHand(0.62, 0.105, 0x16264a, 0.15);
  ER.parts.minuteHand = makeHand(0.94, 0.075, 0x8c1d2b, 0.19);
  var pin = ER.cyl(clock, 0.075, 0.075, 0.11, ER.goldMat(), 0, 0, 0.1);
  pin.rotation.x = Math.PI / 2;
  var pinGem = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 10), ER.mat(0x8c1d2b, 0.25, 0.3));
  pinGem.position.z = 0.16;
  clock.add(pinGem);

  /* Pendulum case below the dial: arched mahogany, gold trim, glass,
     rod and sunburst bob frozen mid-swing, weights on chains. */
  ER.box(clock, 0.78, 1.56, 0.3, wood, 0, -1.74, -0.08);
  var caseArch = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.06, 10, 32, Math.PI), wood);
  caseArch.position.set(0, -0.98, 0.02);
  clock.add(caseArch);
  ER.box(clock, 0.84, 0.09, 0.34, brass, 0, -2.52, -0.08);
  [-0.36, 0.36].forEach(function (x) {
    ER.box(clock, 0.045, 1.5, 0.04, ER.goldMat(), x, -1.74, 0.08);
  });
  var nicheBack = ER.box(clock, 0.56, 1.36, 0.03, ER.mat(0x4c0f1b, 0.95), 0, -1.74, -0.02);
  nicheBack.castShadow = false;
  var pendulum = new THREE.Group();
  pendulum.position.set(0, -1.16, 0.03);
  clock.add(pendulum);
  ER.cyl(pendulum, 0.022, 0.022, 1.05, brass, 0, -0.52, 0);
  var bob = ER.cyl(pendulum, 0.19, 0.19, 0.06, ER.goldMat(), 0, -1.08, 0, 36);
  bob.rotation.x = Math.PI / 2;
  var bobRing = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.028, 8, 36), brass);
  bobRing.position.set(0, -1.08, 0.03);
  pendulum.add(bobRing);
  var bobGem = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), ER.mat(0x8c1d2b, 0.25, 0.3));
  bobGem.position.set(0, -1.08, 0.06);
  pendulum.add(bobGem);
  pendulum.rotation.z = 0.14;
  ER.parts.pendulum = pendulum;
  [-0.24, 0.24].forEach(function (x) {
    ER.cyl(clock, 0.012, 0.012, 0.9, brass, x, -1.55, 0.0);
    var weight = ER.cyl(clock, 0.055, 0.055, 0.34, ER.goldMat(), x, -2.12, 0.0);
    weight.castShadow = false;
  });
  var pendulumGlass = ER.box(clock, 0.56, 1.38, 0.02, new THREE.MeshStandardMaterial({
    color: 0xbdd4ff, transparent: true, opacity: 0.16, roughness: 0.12, metalness: 0.2
  }), 0, -1.74, 0.1);
  pendulumGlass.castShadow = false;

  /* Winding square on the right flank — empty until the crank is fitted. */
  var socket = ER.box(clock, 0.15, 0.15, 0.15, ER.mat(0x14101e, 0.4, 0.6), 1.2, -0.25, 0);
  socket.name = 'crank-socket';
  var socketRing = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.028, 8, 24), brass);
  socketRing.position.set(1.2, -0.25, 0.09);
  clock.add(socketRing);
  var crank = new THREE.Group();
  crank.position.set(1.32, -0.25, 0.05);
  clock.add(crank);
  var crankShaft = ER.cyl(crank, 0.04, 0.04, 0.34, ER.mat(0xd6dde2, 0.25, 0.9), 0.14, 0, 0);
  crankShaft.rotation.z = Math.PI / 2;
  ER.box(crank, 0.05, 0.42, 0.05, brass, 0.3, -0.18, 0);
  var grip = ER.cyl(crank, 0.06, 0.06, 0.3, ER.mahoganyMat(0.4, 0.4), 0.3, -0.38, 0.12);
  grip.rotation.x = Math.PI / 2;
  var gripCap = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 10), ER.goldMat());
  gripCap.position.set(0.3, -0.38, 0.28);
  crank.add(gripCap);
  crank.visible = false;
  ER.parts.fittedCrank = crank;

  ER.registerHotspot('clock', 'Stopped wall clock — 11:47', clock);
  ER.parts.wallClock = clock;
  ER.syncClockHands();
};

/* Point the hands at whatever time the state says. */
ER.syncClockHands = function syncClockHands() {
  if (!ER.parts.hourHand) return;
  var minutes = ER.state.clockMinutes;
  ER.parts.minuteHand.rotation.z = -((minutes % 60) / 60) * Math.PI * 2;
  ER.parts.hourHand.rotation.z = -(((minutes % 720) / 720) * Math.PI * 2);
  var readout = document.getElementById('clock-readout');
  if (readout) readout.textContent = ER.formatClock(minutes);
};

/* Wallpaper panel left of the clock. It looks like wall until midnight,
   then slides aside to show the chain-release lever in its velvet niche. */
ER.buildSecretPanel = function buildSecretPanel(scene) {
  var niche = new THREE.Group();
  niche.position.set(-2.95, 3.62, -2.27);
  scene.add(niche);
  var brass = ER.brassMat();
  ER.box(niche, 1.3, 2.0, 0.1, ER.mat(0x360a14, 0.95), 0, 0, -0.03);
  ER.box(niche, 1.48, 0.11, 0.15, ER.mahoganyMat(1, 0.3), 0, 1.05, 0.02);
  ER.box(niche, 1.48, 0.11, 0.15, ER.mahoganyMat(1, 0.3), 0, -1.05, 0.02);
  ER.box(niche, 0.11, 2.16, 0.15, ER.mahoganyMat(0.3, 1.4), -0.72, 0, 0.02);
  ER.box(niche, 0.11, 2.16, 0.15, ER.mahoganyMat(0.3, 1.4), 0.72, 0, 0.02);
  ER.box(niche, 1.34, 0.04, 0.05, ER.goldMat(), 0, 0.97, 0.06);
  ER.box(niche, 1.34, 0.04, 0.05, ER.goldMat(), 0, -0.97, 0.06);
  ER.box(niche, 0.04, 1.98, 0.05, ER.goldMat(), -0.64, 0, 0.06);
  ER.box(niche, 0.04, 1.98, 0.05, ER.goldMat(), 0.64, 0, 0.06);

  var leverBase = ER.cyl(niche, 0.19, 0.23, 0.15, brass, 0, -0.25, 0.1);
  leverBase.rotation.x = Math.PI / 2;
  var baseRing = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.03, 8, 28), ER.goldMat());
  baseRing.position.set(0, -0.25, 0.17);
  niche.add(baseRing);
  var lever = new THREE.Group();
  lever.position.set(0, -0.25, 0.02);
  niche.add(lever);
  ER.cyl(lever, 0.04, 0.05, 0.85, brass, 0, 0.4, 0);
  ER.cyl(lever, 0.065, 0.065, 0.08, ER.goldMat(), 0, 0.68, 0);
  var knob = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 16), ER.mat(0xa62b25, 0.28, 0.25));
  knob.material.envMapIntensity = 1.0;
  knob.position.y = 0.9;
  knob.castShadow = true;
  lever.add(knob);
  lever.rotation.z = -0.5;
  ER.parts.chainLever = lever;
  ER.addGlow(niche, 0, 0.1, 0.3, 1.3, 0xffc978, 0.35);

  var plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(1.02, 0.46),
    new THREE.MeshStandardMaterial({
      map: ER.plaqueTexture(['CHAIN', 'pull at midnight'], '#2a1a08', '#f6e8c4'), roughness: 0.55
    }));
  plaque.position.set(0, 0.7, 0.04);
  niche.add(plaque);

  /* The sliding cover wears the same wallpaper, framed like a deco
     wall panel with a gold rosette — pretty enough to hide in plain sight. */
  var coverPivot = new THREE.Group();
  coverPivot.position.set(-3.62, 3.62, -2.12);
  scene.add(coverPivot);
  var cover = new THREE.Group();
  cover.position.set(0.67, 0, 0);
  coverPivot.add(cover);
  ER.parts.panelCoverPivot = coverPivot;
  var coverTex = ER.wallTexture();
  coverTex.repeat.set(0.55, 0.85);
  var coverFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.32, 2.02),
    new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.94 }));
  coverFace.material.envMapIntensity = 0.22;
  cover.add(coverFace);
  ER.box(cover, 1.4, 0.07, 0.05, ER.mahoganyMat(1, 0.2), 0, 1.04, 0.01);
  ER.box(cover, 1.4, 0.07, 0.05, ER.mahoganyMat(1, 0.2), 0, -1.04, 0.01);
  ER.box(cover, 0.07, 2.14, 0.05, ER.mahoganyMat(0.2, 1.4), -0.69, 0, 0.01);
  ER.box(cover, 0.07, 2.14, 0.05, ER.mahoganyMat(0.2, 1.4), 0.69, 0, 0.01);
  ER.box(cover, 1.26, 0.035, 0.03, ER.goldMat(), 0, 0.94, 0.03);
  ER.box(cover, 1.26, 0.035, 0.03, ER.goldMat(), 0, -0.94, 0.03);
  ER.box(cover, 0.035, 1.9, 0.03, ER.goldMat(), -0.6, 0, 0.03);
  ER.box(cover, 0.035, 1.9, 0.03, ER.goldMat(), 0.6, 0, 0.03);
  var rosette = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.04, 10, 28), ER.goldMat());
  rosette.position.set(0, 0, 0.04);
  cover.add(rosette);
  for (var rp = 0; rp < 8; rp++) {
    var rpa = rp * Math.PI / 4;
    var petal = ER.box(cover, 0.045, 0.13, 0.03, brass,
      Math.sin(rpa) * 0.24, Math.cos(rpa) * 0.24, 0.03);
    petal.rotation.z = -rpa;
    petal.castShadow = false;
  }
  var rosetteGem = new THREE.Mesh(new THREE.SphereGeometry(0.06, 14, 10), ER.mat(0x8c1d2b, 0.28, 0.3));
  rosetteGem.position.set(0, 0, 0.06);
  cover.add(rosetteGem);
  ER.parts.panelCover = cover;
  ER.parts.panelNiche = niche;

  /* One hotspot group spanning cover + niche so clicks land either way. */
  var both = new THREE.Group();
  scene.add(both);
  ER.registerHotspot('panel', 'Wall panel', cover);
  niche.traverse(function (node) { if (node.isMesh) node.userData.hotspotId = 'panel'; });
};
