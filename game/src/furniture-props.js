/* Furniture and lockable things, art-deco salon edition: mahogany desk
   with gold inlay and its padlocked drawer, midnight-iron safe with
   brass dial and keypad, chained mahogany door, glazed plant pot,
   gilt-framed painting, calendar, lacquered music box, rotary phone.
   Each builder registers one hotspot; positions match the puzzle. */
window.ER = window.ER || {};

var BURGUNDY = 0x641623;
var NAVY = 0x16264a;

function padlock(parent, x, y, z, scale) {
  var group = new THREE.Group();
  group.position.set(x, y, z);
  group.scale.setScalar(scale || 1);
  parent.add(group);
  var body = ER.box(group, 0.3, 0.34, 0.12, ER.brassMat(), 0, -0.12, 0);
  body.name = 'padlock-body';
  ER.box(group, 0.34, 0.05, 0.13, ER.goldMat(), 0, 0.06, 0);
  ER.box(group, 0.34, 0.05, 0.13, ER.goldMat(), 0, -0.3, 0);
  var shackle = new THREE.Mesh(
    new THREE.TorusGeometry(0.13, 0.035, 10, 24, Math.PI), ER.mat(0xd6dde2, 0.22, 0.92));
  shackle.position.set(0, 0.05, 0);
  shackle.castShadow = true;
  group.add(shackle);
  var esc = ER.cyl(group, 0.075, 0.075, 0.04, ER.goldMat(), 0, -0.1, 0.07);
  esc.rotation.x = Math.PI / 2;
  var hole = ER.cyl(group, 0.04, 0.04, 0.05, ER.mat(0x14100a, 0.6), 0, -0.09, 0.08);
  hole.rotation.x = Math.PI / 2;
  ER.box(group, 0.035, 0.09, 0.05, ER.mat(0x14100a, 0.6), 0, -0.17, 0.08);
  return group;
}
ER.makePadlock = padlock;

/* Thin gold molding frame on a front face, centred at (x, y, z). */
function goldFrame(parent, w, h, x, y, z) {
  var gold = ER.goldMat();
  ER.box(parent, w, 0.035, 0.03, gold, x, y + h / 2, z);
  ER.box(parent, w, 0.035, 0.03, gold, x, y - h / 2, z);
  ER.box(parent, 0.035, h, 0.03, gold, x - w / 2, y, z);
  ER.box(parent, 0.035, h, 0.03, gold, x + w / 2, y, z);
}

ER.buildDeskWithLockedDrawer = function buildDeskWithLockedDrawer(scene) {
  var desk = new THREE.Group();
  desk.position.set(1.35, 0, -0.95);
  scene.add(desk);
  var wood = ER.mahoganyMat(2.2, 0.7);
  var woodDark = ER.mahoganyMat(1.6, 0.7, 0xc79a76);
  var brass = ER.brassMat();

  /* Top with gold inlay edge and a burgundy leather writing inset. */
  ER.box(desk, 3.7, 0.14, 1.35, wood, 0, 1.52, 0);
  ER.box(desk, 3.74, 0.035, 1.39, brass, 0, 1.46, 0);
  ER.box(desk, 3.5, 0.1, 1.18, woodDark, 0, 1.4, 0);
  var leather = ER.box(desk, 1.9, 0.025, 0.95, ER.mat(BURGUNDY, 0.85), 0.25, 1.6, 0.02);
  leather.castShadow = false;
  /* Gold tooling lines flat around the leather inset. */
  ER.box(desk, 1.94, 0.012, 0.035, brass, 0.25, 1.612, 0.51);
  ER.box(desk, 1.94, 0.012, 0.035, brass, 0.25, 1.612, -0.47);
  ER.box(desk, 0.035, 0.012, 0.98, brass, -0.72, 1.612, 0.02);
  ER.box(desk, 0.035, 0.012, 0.98, brass, 1.22, 1.612, 0.02);

  /* Pedestal sides with panel frames; turned front legs. */
  [-1.68, 1.68].forEach(function (x) {
    ER.box(desk, 0.16, 1.45, 1.15, woodDark, x, 0.73, 0);
    ER.box(desk, 0.2, 0.08, 1.2, brass, x, 0.1, 0);
  });
  [-1.55, 1.55].forEach(function (x) {
    var leg = ER.cyl(desk, 0.07, 0.1, 1.42, wood, x, 0.71, 0.52);
    leg.castShadow = true;
    ER.cyl(desk, 0.12, 0.12, 0.09, brass, x, 1.32, 0.52);
    ER.cyl(desk, 0.13, 0.15, 0.1, brass, x, 0.06, 0.52);
    var bun = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), wood);
    bun.position.set(x, 0.42, 0.52);
    bun.scale.y = 0.8;
    desk.add(bun);
  });
  ER.box(desk, 3.2, 0.85, 0.08, woodDark, 0, 0.95, -0.52);
  /* Carved apron: gold diamond row under the top front edge. */
  for (var ax = -1.5; ax <= 1.5; ax += 0.375) {
    var dia = ER.box(desk, 0.09, 0.09, 0.03, ER.goldMat(), ax, 1.34, 0.6);
    dia.rotation.z = Math.PI / 4;
    dia.castShadow = false;
  }

  /* The drawer front slides out when unlocked; its padlock is lock #1. */
  var drawer = new THREE.Group();
  drawer.position.set(-0.85, 1.08, 0.55);
  desk.add(drawer);
  ER.box(drawer, 1.55, 0.56, 0.09, wood, 0, 0, 0.06);
  ER.box(drawer, 1.36, 0.4, 0.04, woodDark, 0, 0, 0.12);
  goldFrame(drawer, 1.36, 0.4, 0, 0, 0.145);
  ER.box(drawer, 1.45, 0.08, 0.95, woodDark, 0, -0.26, -0.4);
  ER.box(drawer, 0.08, 0.44, 0.95, woodDark, -0.7, -0.04, -0.4);
  ER.box(drawer, 0.08, 0.44, 0.95, woodDark, 0.7, -0.04, -0.4);
  var knob = new THREE.Mesh(new THREE.SphereGeometry(0.07, 18, 14), ER.goldMat());
  knob.position.set(0, 0.1, 0.18);
  drawer.add(knob);
  var lock = padlock(drawer, 0, -0.22, 0.2, 1.05);
  ER.parts.drawer = drawer;
  ER.parts.drawerPadlock = lock;

  /* A second drawer front, papers, inkwell and a brass letter opener. */
  ER.box(desk, 1.35, 0.5, 0.08, wood, 0.95, 1.1, 0.62);
  goldFrame(desk, 1.16, 0.34, 0.95, 1.1, 0.67);
  var knob2 = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), ER.goldMat());
  knob2.position.set(0.95, 1.1, 0.7);
  desk.add(knob2);
  var paperMat = ER.mat(0xf4e7c8, 0.95);
  var sheet = ER.box(desk, 0.72, 0.02, 0.95, paperMat, 0.15, 1.63, 0.08);
  sheet.rotation.y = 0.24;
  var sheet2 = ER.box(desk, 0.66, 0.02, 0.88, paperMat, 0.32, 1.65, -0.02);
  sheet2.rotation.y = -0.14;
  var ink = ER.cyl(desk, 0.09, 0.11, 0.16, ER.mat(0x101a38, 0.3, 0.2), 0.78, 1.69, -0.3);
  ink.name = 'inkwell';
  ER.cyl(desk, 0.1, 0.1, 0.03, brass, 0.78, 1.78, -0.3);
  var opener = ER.box(desk, 0.5, 0.015, 0.05, brass, -0.35, 1.63, 0.38);
  opener.rotation.y = -0.5;

  /* Desk lamp: pleated amber shade, brass stem, warm halo. */
  var lamp = new THREE.Group();
  lamp.position.set(1.42, 1.59, -0.28);
  desk.add(lamp);
  ER.cyl(lamp, 0.2, 0.27, 0.07, brass, 0, 0.04, 0);
  ER.cyl(lamp, 0.13, 0.17, 0.09, ER.goldMat(), 0, 0.11, 0);
  var stem = ER.cyl(lamp, 0.035, 0.035, 0.85, brass, 0, 0.48, 0);
  stem.rotation.z = 0.16;
  var shade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21, 0.44, 0.44, 26, 1, true),
    new THREE.MeshStandardMaterial({
      color: 0xe09a44, emissive: 0xc46a16, emissiveIntensity: 0.72,
      roughness: 0.65, side: THREE.DoubleSide
    }));
  shade.position.set(-0.14, 1.02, 0);
  shade.rotation.z = 0.3;
  lamp.add(shade);
  var shadeRim = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.022, 8, 32), ER.goldMat());
  shadeRim.position.set(-0.205, 0.815, 0);
  shadeRim.rotation.x = Math.PI / 2;
  shadeRim.rotation.y = 0.3;
  lamp.add(shadeRim);
  var bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xffe9b0 }));
  bulb.position.set(-0.2, 0.92, 0);
  lamp.add(bulb);
  ER.addGlow(lamp, -0.2, 0.95, 0.05, 1.7, 0xffc978, 0.8);

  /* Chair: burgundy velvet, gold studs, curved crest rail. */
  var chair = new THREE.Group();
  chair.position.set(3.45, 0, 2.05);
  chair.scale.setScalar(0.88);
  chair.rotation.y = Math.PI + 0.35;
  scene.add(chair);
  var velvet = ER.mat(0x4a101c, 0.95);
  ER.box(chair, 0.88, 0.12, 0.82, velvet, 0, 0.82, 0);
  ER.box(chair, 0.92, 0.07, 0.86, wood, 0, 0.74, 0);
  ER.box(chair, 0.85, 1.05, 0.09, wood, 0, 1.45, -0.38);
  ER.box(chair, 0.66, 0.78, 0.06, velvet, 0, 1.48, -0.32);
  var crest = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.055, 10, 28, Math.PI), wood);
  crest.position.set(0, 1.94, -0.38);
  crest.scale.y = 0.55;
  chair.add(crest);
  var crestGem = new THREE.Mesh(new THREE.SphereGeometry(0.07, 14, 10), ER.goldMat());
  crestGem.position.set(0, 2.2, -0.38);
  chair.add(crestGem);
  for (var st = 0; st < 7; st++) {
    var stud = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), ER.goldMat());
    stud.position.set(-0.3 + st * 0.1, 1.12, -0.28);
    chair.add(stud);
    var stud2 = stud.clone();
    stud2.position.y = 1.84;
    chair.add(stud2);
  }
  [[-0.36, -0.32], [0.36, -0.32], [-0.36, 0.32], [0.36, 0.32]].forEach(function (p) {
    ER.cyl(chair, 0.045, 0.06, 0.82, wood, p[0], 0.41, p[1]);
    ER.cyl(chair, 0.065, 0.065, 0.05, brass, p[0], 0.05, p[1]);
  });

  ER.registerHotspot('drawer', 'Locked desk drawer', drawer);
  ER.parts.desk = desk;
};

ER.buildSafeWithKeypad = function buildSafeWithKeypad(scene) {
  var safe = new THREE.Group();
  safe.position.set(-4.65, 0, -1.15);
  safe.rotation.y = 0.18;
  scene.add(safe);
  var iron = ER.mat(0x1a2440, 0.42, 0.72);
  iron.envMapIntensity = 0.8;
  var ironLight = ER.mat(0x2a3860, 0.38, 0.72);
  ironLight.envMapIntensity = 0.85;
  var brass = ER.brassMat();
  ER.box(safe, 1.65, 1.95, 1.15, iron, 0, 1.02, 0);
  ER.box(safe, 1.82, 0.14, 1.32, ironLight, 0, 2.05, 0);
  ER.box(safe, 1.86, 0.05, 1.36, brass, 0, 1.96, 0);
  ER.box(safe, 1.82, 0.16, 1.32, ironLight, 0, 0.1, 0);
  ER.box(safe, 1.86, 0.05, 1.36, brass, 0, 0.2, 0);
  /* Deco crest on top: stepped fan of gold rays. */
  for (var ri = 0; ri < 7; ri++) {
    var ra = (ri / 6 - 0.5) * 1.5;
    var ray = ER.box(safe, 0.045, 0.34, 0.045, ER.goldMat(),
      Math.sin(ra) * 0.3, 2.28 + Math.cos(ra) * 0.1, 0.3);
    ray.rotation.z = -ra;
    ray.castShadow = false;
  }
  var crestHub = ER.cyl(safe, 0.11, 0.11, 0.07, ER.goldMat(), 0, 2.18, 0.3);
  crestHub.rotation.x = Math.PI / 2;
  [[-0.68, -0.45], [0.68, -0.45], [-0.68, 0.45], [0.68, 0.45]].forEach(function (p) {
    var foot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), brass);
    foot.position.set(p[0], 0.03, p[1]);
    foot.scale.y = 0.7;
    safe.add(foot);
  });
  /* Rivets down both front edges. */
  for (var rv = 0; rv < 6; rv++) {
    [-0.78, 0.78].forEach(function (x) {
      var rivet = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), ER.goldMat());
      rivet.position.set(x, 0.35 + rv * 0.32, 0.58);
      safe.add(rivet);
    });
  }

  /* The door group pivots on its left hinge when the code lands. */
  var doorPivot = new THREE.Group();
  doorPivot.position.set(-0.72, 1.05, 0.6);
  safe.add(doorPivot);
  var door = ER.box(doorPivot, 1.44, 1.72, 0.14, ironLight, 0.72, 0, 0);
  door.name = 'safe-door';
  var doorFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.34, 1.62),
    new THREE.MeshStandardMaterial({ map: ER.safeDoorTexture(), roughness: 0.42, metalness: 0.55 }));
  doorFace.material.envMapIntensity = 0.8;
  doorFace.position.set(0.72, 0, 0.075);
  doorPivot.add(doorFace);
  /* Hinge barrels. */
  [-0.55, 0.55].forEach(function (y) {
    ER.cyl(doorPivot, 0.07, 0.07, 0.34, brass, -0.02, y, 0.02);
  });

  /* Combination dial: knurled brass wheel, ivory ticks, red pointer. */
  var dial = new THREE.Group();
  dial.position.set(0.72, 0.42, 0.18);
  doorPivot.add(dial);
  var dialRing = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.032, 10, 40), ER.goldMat());
  dialRing.position.z = -0.02;
  dial.add(dialRing);
  var wheel = ER.cyl(dial, 0.255, 0.255, 0.13, brass, 0, 0, 0, 36);
  wheel.rotation.x = Math.PI / 2;
  for (var kn = 0; kn < 24; kn++) {
    var ka = kn * Math.PI / 12;
    ER.box(dial, 0.03, 0.07, 0.14, ER.goldMat(),
      Math.sin(ka) * 0.255, Math.cos(ka) * 0.255, 0);
  }
  var hub = ER.cyl(dial, 0.1, 0.13, 0.2, ER.goldMat(), 0, 0, 0.03);
  hub.rotation.x = Math.PI / 2;
  var hubGem = new THREE.Mesh(new THREE.SphereGeometry(0.05, 14, 10), ER.mat(0x8c1d2b, 0.25, 0.3));
  hubGem.position.z = 0.15;
  dial.add(hubGem);
  ER.box(dial, 0.05, 0.13, 0.05, ER.mat(0xb02a20, 0.5), 0, 0.35, 0.02);
  for (var t = 0; t < 12; t++) {
    var a = t * Math.PI / 6;
    ER.box(dial, 0.035, 0.09, 0.03, ER.mat(0xf6e8c4, 0.6),
      Math.sin(a) * 0.365, Math.cos(a) * 0.365, -0.02);
  }
  ER.parts.safeDial = dial;

  /* Keypad plate: navy enamel, gold frame, brass buttons, green readout. */
  ER.box(doorPivot, 0.8, 0.94, 0.07, ER.mat(0x0d1730, 0.4, 0.5), 0.72, -0.42, 0.13);
  goldFrame(doorPivot, 0.8, 0.94, 0.72, -0.42, 0.17);
  var readout = ER.box(doorPivot, 0.62, 0.16, 0.04,
    new THREE.MeshStandardMaterial({ color: 0x06231a, emissive: 0x2fae7d, emissiveIntensity: 1.1 }),
    0.72, -0.1, 0.18);
  readout.name = 'keypad-readout';
  for (var r = 0; r < 4; r++) {
    for (var col = 0; col < 3; col++) {
      var btn = ER.cyl(doorPivot, 0.075, 0.085, 0.06, brass,
        0.5 + col * 0.22, -0.32 - r * 0.19, 0.18, 20);
      btn.rotation.x = Math.PI / 2;
    }
  }
  var plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(0.92, 0.4),
    new THREE.MeshStandardMaterial({
      map: ER.plaqueTexture(['VANE & SON', 'six figures'], '#2a1a08', '#e8c478'), roughness: 0.45
    }));
  plaque.position.set(0.72, 0.76, 0.1);
  doorPivot.add(plaque);

  /* Inside: burgundy velvet lining, shelf, golden key on a cushion. */
  ER.box(safe, 1.35, 1.6, 0.06, ER.mat(BURGUNDY, 0.95), 0, 1.05, 0.5);
  ER.box(safe, 1.3, 0.07, 0.8, ER.mahoganyMat(1, 0.4), 0, 0.72, 0.12);
  var cushion = ER.box(safe, 0.85, 0.14, 0.6, ER.mat(0x7d1f2b, 0.95), 0, 0.83, 0.18);
  cushion.name = 'key-cushion';
  goldFrame(safe, 0.85, 0.14, 0, 0.83, 0.49);
  var goldKey = ER.buildKeyMesh(1.5, 0xe8b84b);
  goldKey.position.set(-0.05, 0.95, 0.42);
  goldKey.rotation.set(-Math.PI / 2.3, 0, 0.5);
  safe.add(goldKey);
  ER.addGlow(safe, 0, 1.0, 0.55, 0.9, 0xffd98a, 0.35);
  ER.parts.goldKeyInSafe = goldKey;
  ER.parts.safeDoorPivot = doorPivot;
  ER.registerHotspot('safe', 'Safe — dial & keypad', safe);
};

/* A readable key shape: ornate bow ring, shaft, two teeth. */
ER.buildKeyMesh = function buildKeyMesh(scale, color) {
  var key = new THREE.Group();
  var metal = ER.mat(color, 0.22, 0.92);
  metal.envMapIntensity = 1.3;
  var bow = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.032, 10, 26), metal);
  bow.castShadow = true;
  key.add(bow);
  var bowInner = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.016, 8, 20), metal);
  key.add(bowInner);
  var collar = ER.cyl(key, 0.055, 0.055, 0.07, metal, 0.14, 0, 0);
  collar.rotation.z = Math.PI / 2;
  var shaft = ER.cyl(key, 0.032, 0.032, 0.42, metal, 0.32, 0, 0);
  shaft.rotation.z = Math.PI / 2;
  ER.box(key, 0.05, 0.13, 0.045, metal, 0.46, -0.07, 0);
  ER.box(key, 0.05, 0.1, 0.045, metal, 0.36, -0.055, 0);
  key.scale.setScalar(scale || 1);
  return key;
};

ER.buildChainedDoor = function buildChainedDoor(scene) {
  var doorGroup = new THREE.Group();
  doorGroup.position.set(5.35, 0, -2.18);
  scene.add(doorGroup);
  var wood = ER.mahoganyMat(1.2, 2.4);
  var woodDark = ER.mahoganyMat(1.2, 2.4, 0xc79a76);
  var brass = ER.brassMat();

  /* Stepped deco architrave: jambs only, so the opening can glow. */
  [-0.86, 0.86].forEach(function (x) {
    ER.box(doorGroup, 0.24, 4.45, 0.14, woodDark, x, 2.18, -0.08);
    ER.box(doorGroup, 0.16, 4.32, 0.15, wood, x * 0.94, 2.14, -0.04);
  });
  ER.box(doorGroup, 1.94, 0.3, 0.14, woodDark, 0, 4.32, -0.08);
  ER.box(doorGroup, 2.06, 0.16, 0.2, wood, 0, 4.42, -0.02);
  ER.box(doorGroup, 1.9, 0.05, 0.2, brass, 0, 4.3, -0.01);
  [-0.92, 0.92].forEach(function (x) {
    ER.box(doorGroup, 0.07, 4.3, 0.06, brass, x, 2.14, 0.03);
    var capital = ER.box(doorGroup, 0.24, 0.18, 0.16, ER.goldMat(), x, 4.18, 0.02);
    capital.castShadow = false;
  });
  /* Fanlight glow behind the slab edges: freedom is warm out there. */
  var glowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 4.05),
    new THREE.MeshBasicMaterial({ color: 0xffd9a0 }));
  glowPlane.position.set(0, 2.0, -0.14);
  doorGroup.add(glowPlane);

  var slabPivot = new THREE.Group();
  slabPivot.position.set(-0.72, 0, 0.06);
  doorGroup.add(slabPivot);
  var slab = ER.box(slabPivot, 1.44, 4.0, 0.12, wood, 0.72, 2.0, 0);
  slab.name = 'exit-door';
  [3.15, 2.0, 0.85].forEach(function (y) {
    ER.box(slabPivot, 1.08, 0.92, 0.05, woodDark, 0.72, y, 0.08);
    ER.box(slabPivot, 0.88, 0.72, 0.04, wood, 0.72, y, 0.11);
    goldFrame(slabPivot, 1.08, 0.92, 0.72, y, 0.11);
    var dia = ER.box(slabPivot, 0.12, 0.12, 0.03, ER.goldMat(), 0.72, y, 0.14);
    dia.rotation.z = Math.PI / 4;
    dia.castShadow = false;
  });
  var knob = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 16), ER.goldMat());
  knob.position.set(1.24, 2.02, 0.2);
  slabPivot.add(knob);
  var knobPlate = ER.cyl(slabPivot, 0.16, 0.16, 0.04, brass, 1.24, 2.02, 0.1);
  knobPlate.rotation.x = Math.PI / 2;
  /* Golden escutcheon: lock #3, waiting for the golden key. */
  var escutcheon = ER.cyl(slabPivot, 0.14, 0.14, 0.06, ER.goldMat(), 1.24, 1.68, 0.14);
  escutcheon.rotation.x = Math.PI / 2;
  var escRing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.025, 8, 28), brass);
  escRing.position.set(1.24, 1.68, 0.17);
  slabPivot.add(escRing);
  ER.cyl(slabPivot, 0.045, 0.045, 0.08, ER.mat(0x14100a, 0.6), 1.24, 1.7, 0.16).rotation.x = Math.PI / 2;
  ER.box(slabPivot, 0.04, 0.1, 0.08, ER.mat(0x14100a, 0.6), 1.24, 1.62, 0.16);
  ER.parts.doorSlabPivot = slabPivot;

  /* The chain: a sagging row of steel links from frame to door plate. */
  var chain = new THREE.Group();
  chain.position.set(0, 0, 0.24);
  doorGroup.add(chain);
  var linkMat = ER.mat(0xb8c4cc, 0.28, 0.92);
  linkMat.envMapIntensity = 1.1;
  for (var i = 0; i < 13; i++) {
    var t = i / 12;
    var link = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.024, 8, 18), linkMat);
    link.position.set(-0.78 + t * 1.62, 2.62 - Math.sin(t * Math.PI) * 0.22, 0);
    link.rotation.set(i % 2 ? Math.PI / 2 : 0.2, i % 2 ? 0.2 : Math.PI / 2, 0);
    link.castShadow = true;
    chain.add(link);
  }
  ER.box(chain, 0.22, 0.34, 0.07, ER.mat(0x1a2440, 0.45, 0.7), -0.85, 2.62, -0.04);
  ER.box(chain, 0.22, 0.34, 0.07, ER.mat(0x1a2440, 0.45, 0.7), 0.9, 2.62, -0.04);
  goldFrame(chain, 0.22, 0.34, -0.85, 2.62, 0.0);
  goldFrame(chain, 0.22, 0.34, 0.9, 2.62, 0.0);
  var chainLock = padlock(chain, 0.82, 2.32, 0.05, 0.95);
  ER.parts.doorChain = chain;
  ER.parts.chainPadlock = chainLock;

  var sign = new THREE.Mesh(
    new THREE.PlaneGeometry(1.12, 0.52),
    new THREE.MeshStandardMaterial({
      map: ER.plaqueTexture(['WORKSHOP', 'mind the hour'], '#2a1a08', '#f6e8c4'), roughness: 0.55
    }));
  sign.position.set(0, 4.72, 0.06);
  doorGroup.add(sign);
  ER.registerHotspot('door', 'Workshop door — chained & locked', doorGroup);
};

ER.buildPlantPot = function buildPlantPot(scene) {
  var plant = new THREE.Group();
  plant.position.set(-2.75, 0, -0.55);
  scene.add(plant);
  var wood = ER.mahoganyMat(1, 0.6);
  var brass = ER.brassMat();
  /* Ornate stand: round top, curved legs, lower ring shelf. */
  ER.cyl(plant, 0.46, 0.5, 0.08, wood, 0, 0.8, 0);
  var standRing = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.028, 8, 36), brass);
  standRing.position.y = 0.84;
  standRing.rotation.x = Math.PI / 2;
  plant.add(standRing);
  [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]].forEach(function (p) {
    var leg = ER.cyl(plant, 0.035, 0.05, 0.8, wood, p[0], 0.4, p[1]);
    leg.rotation.z = p[0] > 0 ? -0.08 : 0.08;
    var foot = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), brass);
    foot.position.set(p[0] * 1.12, 0.04, p[1]);
    plant.add(foot);
  });
  var lowerRing = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.025, 8, 32), brass);
  lowerRing.position.y = 0.28;
  lowerRing.rotation.x = Math.PI / 2;
  plant.add(lowerRing);
  /* Glazed burgundy pot with gold band and deco diamonds. */
  var glaze = ER.mat(0x57121f, 0.32, 0.1);
  glaze.envMapIntensity = 0.9;
  ER.cyl(plant, 0.46, 0.33, 0.62, glaze, 0, 1.14, 0);
  ER.cyl(plant, 0.5, 0.5, 0.12, ER.mat(0x420d18, 0.35, 0.1), 0, 1.48, 0);
  var potBand = new THREE.Mesh(new THREE.TorusGeometry(0.465, 0.028, 8, 40), ER.goldMat());
  potBand.position.y = 1.32;
  potBand.rotation.x = Math.PI / 2;
  plant.add(potBand);
  for (var pd = 0; pd < 10; pd++) {
    var pa = pd * Math.PI / 5;
    var pdia = ER.box(plant, 0.07, 0.07, 0.03, ER.goldMat(),
      Math.sin(pa) * 0.42, 1.08, Math.cos(pa) * 0.42);
    pdia.rotation.y = pa;
    pdia.rotation.z = Math.PI / 4;
    pdia.castShadow = false;
  }
  ER.cyl(plant, 0.43, 0.43, 0.06, ER.mat(0x2c1d10, 0.98), 0, 1.55, 0);
  /* Lush fern: layered leaves in three greens, tiny gold berries. */
  var leafMats = [ER.mat(0x175c34, 0.75), ER.mat(0x227544, 0.75), ER.mat(0x0f4526, 0.75), ER.mat(0x2c8a52, 0.7)];
  for (var i = 0; i < 26; i++) {
    var leaf = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.95, 7), leafMats[i % 4]);
    var a = i * 2.4;
    var ringR = i < 9 ? 0.08 : 0.24;
    leaf.position.set(Math.cos(a) * ringR, 2.0 + (i % 4) * 0.1 - (i < 9 ? 0 : 0.16), Math.sin(a) * ringR);
    leaf.rotation.set(Math.sin(a) * (i < 9 ? 0.42 : 0.95), 0, Math.cos(a) * (i < 9 ? 0.42 : 0.95));
    leaf.scale.set(1.7, 0.82 + (i % 5) * 0.12, 0.3);
    leaf.castShadow = true;
    plant.add(leaf);
  }
  for (var b = 0; b < 9; b++) {
    var ba = b * 2.8;
    var berry = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), ER.goldMat());
    berry.position.set(Math.cos(ba) * 0.3, 2.05 + (b % 3) * 0.14, Math.sin(ba) * 0.3);
    plant.add(berry);
  }
  /* The brass key glints in the soil until somebody digs for it. */
  var buried = ER.buildKeyMesh(0.95, 0xd8ab5e);
  buried.position.set(0.22, 1.6, 0.24);
  buried.rotation.set(-1.1, 0.4, 0.7);
  plant.add(buried);
  ER.addGlow(plant, 0.22, 1.66, 0.3, 0.4, 0xffd98a, 0.5);
  ER.parts.buriedKey = buried;
  ER.registerHotspot('plant', 'Plant pot', plant);
};

ER.buildPaintingAndCalendar = function buildPaintingAndCalendar(scene) {
  var painting = new THREE.Group();
  painting.position.set(-4.85, 3.85, -2.16);
  painting.rotation.z = 0.085;
  scene.add(painting);
  /* Ornate gilt frame: layered rails, corner rosettes, bead row. */
  ER.box(painting, 2.12, 1.62, 0.09, ER.mahoganyMat(1.4, 1), 0, 0, -0.02);
  ER.box(painting, 2.04, 1.54, 0.1, ER.brassMat(), 0, 0, 0.01);
  ER.box(painting, 1.92, 1.42, 0.11, ER.goldMat(), 0, 0, 0.02);
  var canvas = new THREE.Mesh(
    new THREE.PlaneGeometry(1.82, 1.32),
    new THREE.MeshStandardMaterial({ map: ER.paintingTexture(), roughness: 0.82 }));
  canvas.material.envMapIntensity = 0.3;
  canvas.position.z = 0.085;
  painting.add(canvas);
  [[-1.0, 0.75], [1.0, 0.75], [-1.0, -0.75], [1.0, -0.75]].forEach(function (p) {
    var rosette = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.035, 8, 20), ER.goldMat());
    rosette.position.set(p[0], p[1], 0.08);
    painting.add(rosette);
    var centre = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), ER.mat(0x8c1d2b, 0.3, 0.3));
    centre.position.set(p[0], p[1], 0.09);
    painting.add(centre);
  });
  for (var bead = -0.9; bead <= 0.9; bead += 0.15) {
    [0.72, -0.72].forEach(function (y) {
      var b = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), ER.goldMat());
      b.position.set(bead, y, 0.08);
      painting.add(b);
    });
  }
  /* Brass picture light above the frame, warm wash on the canvas. */
  var lightBar = ER.cyl(painting, 0.035, 0.035, 1.5, ER.brassMat(), 0, 0.95, 0.22);
  lightBar.rotation.z = Math.PI / 2;
  [-0.6, 0.6].forEach(function (x) {
    var armBar = ER.cyl(painting, 0.02, 0.02, 0.3, ER.brassMat(), x, 0.88, 0.1);
    armBar.rotation.x = Math.PI / 2.6;
  });
  ER.addGlow(painting, 0, 0.82, 0.24, 1.5, 0xffc978, 0.4);
  ER.parts.painting = painting;
  ER.registerHotspot('painting', 'Crooked painting', painting);

  /* Chalk writing hides on the wall behind the painting. */
  var chalk = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 0.95),
    new THREE.MeshStandardMaterial({
      map: ER.plaqueTexture(['wind me to', 'MIDNIGHT'], '#16264a', '#f6e8c4'),
      roughness: 0.95, transparent: true, opacity: 0
    }));
  chalk.position.set(-4.85, 3.85, -2.27);
  scene.add(chalk);
  ER.parts.chalkNote = chalk;

  var calendar = new THREE.Group();
  calendar.position.set(1.42, 3.78, -2.2);
  scene.add(calendar);
  ER.box(calendar, 1.06, 1.42, 0.05, ER.mahoganyMat(0.8, 1), 0, 0, -0.02);
  goldFrame(calendar, 1.06, 1.42, 0, 0, 0.01);
  var page = new THREE.Mesh(
    new THREE.PlaneGeometry(0.96, 1.3),
    new THREE.MeshStandardMaterial({ map: ER.calendarTexture(), roughness: 0.92 }));
  page.material.envMapIntensity = 0.25;
  page.position.z = 0.02;
  calendar.add(page);
  ER.box(calendar, 1.06, 0.09, 0.07, ER.brassMat(), 0, 0.73, 0.02);
  var pin = new THREE.Mesh(new THREE.SphereGeometry(0.05, 14, 10), ER.mat(0xb02a20, 0.35, 0.3));
  pin.position.set(0, 0.73, 0.08);
  calendar.add(pin);
  ER.registerHotspot('calendar', 'December calendar', calendar);

  /* Shelf of clock parts under the painting: gilt-spined books, gear,
     glass jar of screws, a tiny spare clock. */
  var shelf = new THREE.Group();
  shelf.position.set(-4.85, 2.55, -2.05);
  scene.add(shelf);
  ER.box(shelf, 2.14, 0.08, 0.44, ER.mahoganyMat(1.6, 0.3), 0, 0, 0);
  ER.box(shelf, 2.14, 0.035, 0.46, ER.brassMat(), 0, -0.055, 0);
  [-0.9, 0.9].forEach(function (x) {
    var bracket = ER.box(shelf, 0.07, 0.34, 0.07, ER.brassMat(), x, -0.22, -0.1);
    bracket.rotation.x = 0.5;
  });
  var bookColors = [0x7d1f2b, 0x1c2c58, 0xb98c3e, 0x1e5c3a, 0x4c1d4e, 0x8c4a22];
  bookColors.forEach(function (color, i) {
    var h = 0.58 + (i % 3) * 0.07;
    var book = ER.box(shelf, 0.16, h, 0.3, ER.mat(color, 0.8), -0.82 + i * 0.19, 0.04 + h / 2, 0);
    if (i === 5) book.rotation.z = -0.16;
    [0.16, 0.3, 0.44].forEach(function (by) {
      var band = ER.box(shelf, 0.17, 0.025, 0.31, ER.goldMat(), -0.82 + i * 0.19, by, 0);
      band.castShadow = false;
      if (i === 5) band.rotation.z = -0.16;
    });
  });
  var gear = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.055, 8, 24), ER.brassMat());
  gear.position.set(0.58, 0.3, 0.02);
  shelf.add(gear);
  for (var gI = 0; gI < 8; gI++) {
    var ga = gI * Math.PI / 4;
    var tooth = ER.box(shelf, 0.07, 0.12, 0.07, ER.brassMat(),
      0.58 + Math.sin(ga) * 0.26, 0.3 + Math.cos(ga) * 0.26, 0.02);
    tooth.rotation.z = -ga;
  }
  var gear2 = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.04, 8, 20), ER.goldMat());
  gear2.position.set(0.86, 0.2, 0.06);
  shelf.add(gear2);
  ER.cyl(shelf, 0.12, 0.12, 0.4, ER.mat(0xa8c8e8, 0.15, 0.1), 1.0, 0.26, -0.02);
  ER.cyl(shelf, 0.13, 0.13, 0.05, ER.brassMat(), 1.0, 0.48, -0.02);
};

ER.buildMusicBoxAndPhone = function buildMusicBoxAndPhone(scene) {
  var musicBox = new THREE.Group();
  musicBox.position.set(-0.15, 1.59, -0.85);
  musicBox.rotation.y = 0.35;
  scene.add(musicBox);
  /* Burgundy lacquer with gold inlay and little bun feet. */
  var lacquer = ER.mat(0x47101b, 0.3, 0.12);
  lacquer.envMapIntensity = 0.9;
  ER.box(musicBox, 0.78, 0.34, 0.56, lacquer, 0, 0.19, 0);
  goldFrame(musicBox, 0.66, 0.24, 0, 0.19, 0.29);
  var inlayDia = ER.box(musicBox, 0.1, 0.1, 0.03, ER.goldMat(), 0, 0.19, 0.3);
  inlayDia.rotation.z = Math.PI / 4;
  ER.box(musicBox, 0.84, 0.07, 0.62, ER.brassMat(), 0, 0.39, 0);
  [[-0.32, -0.22], [0.32, -0.22], [-0.32, 0.22], [0.32, 0.22]].forEach(function (p) {
    var foot = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), ER.goldMat());
    foot.position.set(p[0], 0.02, p[1]);
    musicBox.add(foot);
  });
  var lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.42, -0.28);
  musicBox.add(lidPivot);
  ER.box(lidPivot, 0.78, 0.06, 0.56, lacquer, 0, 0.03, 0.28);
  ER.box(lidPivot, 0.66, 0.02, 0.44, ER.mat(0xf6e8c4, 0.6), 0, 0.005, 0.28);
  var lidDia = ER.box(lidPivot, 0.12, 0.03, 0.12, ER.goldMat(), 0, 0.07, 0.28);
  lidDia.rotation.y = Math.PI / 4;
  ER.parts.musicBoxLid = lidPivot;
  /* The dancer: burgundy tutu, gold bodice, raised arms. */
  var dancer = new THREE.Group();
  dancer.position.set(0, 0.42, 0);
  musicBox.add(dancer);
  ER.cyl(dancer, 0.16, 0.2, 0.05, ER.goldMat(), 0, 0.03, 0);
  var skirt = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.3, 20), ER.mat(0x641623, 0.7));
  skirt.position.y = 0.2;
  dancer.add(skirt);
  var skirtTrim = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.018, 8, 24), ER.goldMat());
  skirtTrim.position.y = 0.07;
  skirtTrim.rotation.x = Math.PI / 2;
  dancer.add(skirtTrim);
  var torso = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), ER.goldMat());
  torso.position.y = 0.42;
  torso.scale.y = 1.25;
  dancer.add(torso);
  var head = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 10), ER.mat(0xe8b898, 0.65));
  head.position.y = 0.58;
  dancer.add(head);
  var bun = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), ER.mat(0x2c1a0e, 0.7));
  bun.position.set(0, 0.64, -0.02);
  dancer.add(bun);
  [-1, 1].forEach(function (side) {
    var arm = ER.cyl(dancer, 0.016, 0.016, 0.24, ER.mat(0xe8b898, 0.65), side * 0.11, 0.52, 0);
    arm.rotation.z = side * 2.25;
  });
  ER.parts.musicDancer = dancer;
  /* Screws on the base plate: the reason a screwdriver matters. */
  [[-0.3, -0.2], [0.3, -0.2], [-0.3, 0.2], [0.3, 0.2]].forEach(function (p) {
    var screw = ER.cyl(musicBox, 0.035, 0.035, 0.03, ER.mat(0xd6dde2, 0.25, 0.9), p[0], 0.06, 0.29);
    screw.rotation.x = Math.PI / 2;
  });
  ER.registerHotspot('musicbox', 'Music box', musicBox);

  var phone = new THREE.Group();
  phone.position.set(2.35, 1.59, -0.72);
  phone.rotation.y = -0.4;
  scene.add(phone);
  var bakelite = ER.mat(0x14101e, 0.32, 0.15);
  bakelite.envMapIntensity = 0.9;
  ER.box(phone, 0.62, 0.3, 0.55, bakelite, 0, 0.15, 0);
  ER.box(phone, 0.66, 0.05, 0.59, ER.brassMat(), 0, 0.03, 0);
  var dialRing = ER.cyl(phone, 0.24, 0.24, 0.04, ER.brassMat(), 0, 0.33, 0.1);
  dialRing.rotation.x = 0.7;
  var dialDisc = ER.cyl(phone, 0.21, 0.21, 0.05, ER.mat(0xf6e8c4, 0.5), 0, 0.35, 0.11);
  dialDisc.rotation.x = 0.7;
  for (var d = 0; d < 10; d++) {
    var da = d * Math.PI / 5;
    var holeDot = ER.cyl(phone, 0.032, 0.032, 0.03, bakelite,
      Math.sin(da) * 0.15, 0.41 + Math.cos(da) * 0.045, 0.11 + Math.cos(da) * 0.1);
    holeDot.rotation.x = 0.7;
    var dot = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), ER.goldMat());
    dot.position.set(Math.sin(da) * 0.185, 0.42 + Math.cos(da) * 0.055, 0.12 + Math.cos(da) * 0.12);
    phone.add(dot);
  }
  var handset = new THREE.Group();
  handset.position.set(0, 0.54, -0.08);
  phone.add(handset);
  var bar = ER.cyl(handset, 0.045, 0.045, 0.72, bakelite, 0, 0, 0);
  bar.rotation.z = Math.PI / 2;
  [-0.34, 0.34].forEach(function (x) {
    ER.cyl(handset, 0.11, 0.13, 0.16, bakelite, x, -0.05, 0);
    var cupRing = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.02, 8, 22), ER.brassMat());
    cupRing.position.set(x, -0.12, 0);
    cupRing.rotation.x = Math.PI / 2;
    handset.add(cupRing);
  });
  [-0.22, 0.22].forEach(function (x) {
    ER.cyl(phone, 0.025, 0.035, 0.22, ER.brassMat(), x, 0.42, -0.08);
  });
  ER.parts.phoneHandset = handset;
  ER.registerHotspot('phone', 'Rotary telephone', phone);
};
