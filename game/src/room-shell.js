/* The room itself, restyled as a storybook art-deco clockmaker's salon:
   ink-navy wallpaper with gold fans, mahogany wainscot, burgundy velvet
   curtains, a moon-blue window against warm lamplight, gold dust.
   Also the building helpers every prop file shares and the hotspot
   registry the raycaster walks. */
window.ER = window.ER || {};
ER.hotspots = [];
ER.parts = {};

ER.mat = function mat(color, roughness, metalness) {
  var m = new THREE.MeshStandardMaterial({
    color: color,
    roughness: roughness === undefined ? 0.82 : roughness,
    metalness: metalness === undefined ? 0.05 : metalness
  });
  m.envMapIntensity = 0.45;
  return m;
};

/* Shared rich materials: mahogany grain, polished brass, bright gold. */
ER.mahoganyMat = function mahoganyMat(repX, repY, tint) {
  var tex = ER.woodTexture();
  tex.repeat.set(repX || 1, repY || 1);
  var m = new THREE.MeshStandardMaterial({
    map: tex, color: tint || 0xffffff, roughness: 0.52, metalness: 0.04
  });
  m.envMapIntensity = 0.55;
  return m;
};
ER.brassMat = function brassMat() {
  var m = ER.mat(0xd8ab5e, 0.26, 0.88);
  m.envMapIntensity = 1.15;
  return m;
};
ER.goldMat = function goldMat() {
  var m = ER.mat(0xecc26e, 0.2, 0.92);
  m.envMapIntensity = 1.3;
  return m;
};

ER.box = function box(parent, w, h, d, material, x, y, z) {
  var mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
};

ER.cyl = function cyl(parent, rTop, rBottom, h, material, x, y, z, segments) {
  var mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(rTop, rBottom, h, segments || 28), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
};

/* Tag every mesh in a group with the hotspot it belongs to, so a click on
   any part of, say, the safe counts as a click on the safe. */
ER.registerHotspot = function registerHotspot(id, label, group) {
  group.traverse(function (node) {
    if (node.isMesh) node.userData.hotspotId = id;
  });
  ER.hotspots.push({ id: id, label: label, group: group });
};

/* A soft additive glow sprite (lamp halo, sconce, moon). */
ER.addGlow = function addGlow(parent, x, y, z, scale, color, opacity) {
  var sprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: ER.glowTexture(), color: color || 0xffc978, transparent: true,
    opacity: opacity === undefined ? 0.75 : opacity,
    blending: THREE.AdditiveBlending, depthWrite: false
  }));
  sprite.position.set(x, y, z);
  sprite.scale.set(scale, scale, 1);
  parent.add(sprite);
  return sprite;
};

ER.buildRoomShell = function buildRoomShell(scene) {
  var wallMat = new THREE.MeshStandardMaterial({ map: ER.wallTexture(), roughness: 0.94 });
  wallMat.envMapIntensity = 0.22;
  var floorMat = new THREE.MeshStandardMaterial({ map: ER.floorTexture(), roughness: 0.5 });
  floorMat.envMapIntensity = 0.6;
  var mahogany = ER.mahoganyMat(3, 0.5);
  var mahoganyDark = ER.mahoganyMat(2, 0.5, 0xb98a6a);
  var brass = ER.brassMat();

  var backWall = new THREE.Mesh(new THREE.PlaneGeometry(13.4, 5.9), wallMat);
  backWall.position.set(0, 2.95, -2.3);
  backWall.receiveShadow = true;
  scene.add(backWall);

  [-6.7, 6.7].forEach(function (x) {
    /* Side walls run past the camera so no void shows at the edges. */
    var side = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 5.9), wallMat);
    side.position.set(x, 2.95, 3.1);
    side.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2;
    side.receiveShadow = true;
    scene.add(side);
    /* Mahogany wainscot + gold chair rail along each side wall. */
    var wains = ER.box(scene, 0.08, 1.15, 11.4, mahogany, x + (x < 0 ? 0.04 : -0.04), 0.58, 3.1);
    wains.castShadow = false;
    ER.box(scene, 0.12, 0.07, 11.4, brass, x + (x < 0 ? 0.06 : -0.06), 1.19, 3.1);
  });

  /* Parquet reaches under the camera so boards fill the frame bottom. */
  var floor = new THREE.Mesh(new THREE.PlaneGeometry(13.4, 12.6), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, 3.6);
  floor.receiveShadow = true;
  scene.add(floor);

  var ceiling = new THREE.Mesh(new THREE.PlaneGeometry(13.4, 12.6), ER.mat(0x101d3c, 0.95));
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, 5.9, 3.6);
  scene.add(ceiling);

  /* Back-wall wainscot: mahogany panels with raised frames, gold rail. */
  ER.box(scene, 13.4, 1.15, 0.08, mahogany, 0, 0.58, -2.26);
  for (var px = -6; px <= 6; px += 1.5) {
    ER.box(scene, 1.14, 0.78, 0.045, mahoganyDark, px, 0.58, -2.21);
    ER.box(scene, 0.96, 0.6, 0.03, mahogany, px, 0.58, -2.19);
  }
  ER.box(scene, 13.4, 0.07, 0.13, brass, 0, 1.19, -2.23);
  ER.box(scene, 13.4, 0.16, 0.11, mahoganyDark, 0, 0.08, -2.23);

  /* Stepped deco crown: burgundy frieze band, gold lines, mahogany cap. */
  ER.box(scene, 13.4, 0.34, 0.07, ER.mat(0x4c0f1b, 0.9), 0, 5.52, -2.26);
  ER.box(scene, 13.4, 0.045, 0.1, brass, 0, 5.36, -2.24);
  ER.box(scene, 13.4, 0.045, 0.1, brass, 0, 5.68, -2.24);
  for (var dx = -6.3; dx <= 6.3; dx += 0.7) {
    var diamond = ER.box(scene, 0.11, 0.11, 0.04, ER.goldMat(), dx, 5.52, -2.21);
    diamond.rotation.z = Math.PI / 4;
    diamond.castShadow = false;
  }
  ER.box(scene, 13.4, 0.16, 0.2, mahogany, 0, 5.82, -2.2);

  /* Burgundy deco rug with a gold fringe at the near edge. */
  var rug = new THREE.Mesh(
    new THREE.PlaneGeometry(7.3, 4.0),
    new THREE.MeshStandardMaterial({ map: ER.rugTexture(), roughness: 0.97 }));
  rug.material.envMapIntensity = 0.18;
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(-0.2, 0.015, 1.2);
  rug.receiveShadow = true;
  scene.add(rug);
  for (var fx = -3.7; fx <= 3.7; fx += 0.16) {
    ER.box(scene, 0.05, 0.012, 0.22, ER.mat(0xc9a45c, 0.9), -0.2 + fx, 0.012, 3.3);
  }

  ER.buildMoonWindow(scene);
  ER.buildSconces(scene);
  ER.buildDustMotes(scene);
};

/* Arched window: painted indigo night sky and haloed moon behind deco
   sunburst muntins, burgundy velvet drapes with gold tiebacks — the
   cold blue counterpoint to the warm room. */
ER.buildMoonWindow = function buildMoonWindow(scene) {
  var group = new THREE.Group();
  group.position.set(3.35, 3.72, -2.24);
  scene.add(group);
  var frameMat = ER.mahoganyMat(1, 1);
  var brass = ER.brassMat();

  var sky = new THREE.Mesh(
    new THREE.PlaneGeometry(1.3, 2.5),
    new THREE.MeshBasicMaterial({ map: ER.nightSkyTexture() }));
  sky.position.set(0, 0.08, -0.03);
  group.add(sky);
  ER.parts.windowGlass = sky;
  ER.addGlow(group, 0.32, 0.82, 0.05, 1.15, 0xbdd4ff, 0.55);

  /* Frame: mahogany uprights, sill, stepped arch with gold inner line. */
  ER.box(group, 0.13, 2.5, 0.11, frameMat, -0.71, 0.02, 0.03);
  ER.box(group, 0.13, 2.5, 0.11, frameMat, 0.71, 0.02, 0.03);
  ER.box(group, 1.62, 0.13, 0.2, frameMat, 0, -1.28, 0.06);
  ER.box(group, 1.5, 0.05, 0.13, brass, 0, -1.2, 0.05);
  var arch = new THREE.Mesh(new THREE.TorusGeometry(0.71, 0.075, 12, 40, Math.PI), frameMat);
  arch.position.set(0, 1.24, 0.03);
  arch.castShadow = true;
  group.add(arch);
  var archGold = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.028, 8, 40, Math.PI), ER.goldMat());
  archGold.position.set(0, 1.24, 0.05);
  group.add(archGold);
  /* Sunburst muntins fanning through the arch. */
  for (var i = 0; i <= 6; i++) {
    var a = (i / 6) * Math.PI;
    var bar = ER.box(group, 0.04, 0.62, 0.05, brass,
      Math.cos(a) * 0.3, 1.24 + Math.sin(a) * 0.3, 0.04);
    bar.rotation.z = a - Math.PI / 2;
  }
  var hub = ER.cyl(group, 0.09, 0.09, 0.06, ER.goldMat(), 0, 1.24, 0.05);
  hub.rotation.x = Math.PI / 2;
  /* Straight muntins below. */
  ER.box(group, 0.05, 2.45, 0.06, brass, 0, 0.02, 0.04);
  ER.box(group, 1.3, 0.05, 0.06, brass, 0, 0.42, 0.04);
  ER.box(group, 1.3, 0.05, 0.06, brass, 0, -0.42, 0.04);

  /* Velvet drapes: tapered, flattened cylinders with fold texture,
     gathered by gold tiebacks; scalloped valance across the top. */
  var curtainMat = new THREE.MeshStandardMaterial({
    map: ER.curtainTexture(), roughness: 0.96, side: THREE.DoubleSide
  });
  curtainMat.envMapIntensity = 0.15;
  [-1, 1].forEach(function (side) {
    var drape = new THREE.Mesh(
      new THREE.CylinderGeometry(0.17, 0.3, 2.95, 20, 1, true), curtainMat);
    drape.position.set(side * 0.88, 0.12, 0.16);
    drape.scale.set(1, 1, 0.42);
    drape.rotation.z = side * 0.05;
    drape.castShadow = true;
    group.add(drape);
    var tie = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 8, 24), ER.goldMat());
    tie.position.set(side * 0.86, -0.35, 0.17);
    tie.rotation.x = Math.PI / 2.4;
    tie.scale.set(1, 0.55, 1);
    group.add(tie);
    var tassel = ER.cyl(group, 0.015, 0.06, 0.22, ER.goldMat(), side * 0.7, -0.55, 0.22);
    tassel.castShadow = false;
  });
  var valance = ER.box(group, 2.05, 0.34, 0.14, curtainMat, 0, 1.62, 0.16);
  valance.castShadow = true;
  for (var vx = -0.9; vx <= 0.9; vx += 0.225) {
    var scallop = new THREE.Mesh(new THREE.SphereGeometry(0.115, 14, 10), curtainMat);
    scallop.position.set(vx, 1.45, 0.16);
    scallop.scale.set(1, 0.75, 0.6);
    group.add(scallop);
  }
  ER.box(group, 2.1, 0.05, 0.16, brass, 0, 1.82, 0.16);
  [-1.08, 1.08].forEach(function (x) {
    var finial = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 12), ER.goldMat());
    finial.position.set(x, 1.82, 0.16);
    group.add(finial);
  });

  /* Faint cold shaft slanting from the window into the room. */
  var shaft = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 4.6),
    new THREE.MeshBasicMaterial({
      map: ER.glowTexture(), color: 0x7fa8e8, transparent: true, opacity: 0.13,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
    }));
  shaft.position.set(2.75, 2.5, -0.7);
  shaft.rotation.set(0.9, 0.15, 0.32);
  scene.add(shaft);
};

/* Brass wall sconces on the side walls: amber shades, warm halos. */
ER.buildSconces = function buildSconces(scene) {
  [-1, 1].forEach(function (side) {
    var g = new THREE.Group();
    g.position.set(side * 6.58, 3.85, 0.4);
    scene.add(g);
    var plate = ER.box(g, 0.07, 0.62, 0.2, ER.brassMat(), 0, 0, 0);
    plate.rotation.y = 0;
    var arm = ER.cyl(g, 0.03, 0.03, 0.42, ER.brassMat(), -side * 0.2, 0.12, 0);
    arm.rotation.z = Math.PI / 2.3 * side;
    var shade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.24, 0.3, 22, 1, true),
      new THREE.MeshStandardMaterial({
        color: 0xd98a3a, emissive: 0xb85e14, emissiveIntensity: 0.6,
        roughness: 0.6, side: THREE.DoubleSide
      }));
    shade.position.set(-side * 0.38, 0.34, 0);
    g.add(shade);
    var bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.07, 14, 10),
      new THREE.MeshBasicMaterial({ color: 0xffe2ae }));
    bulb.position.set(-side * 0.38, 0.3, 0);
    g.add(bulb);
    ER.addGlow(g, -side * 0.38, 0.32, 0, 1.25, 0xffbe6e, 0.6);
    var light = new THREE.PointLight(0xffb45e, 0.85, 7.5, 1.8);
    light.position.set(-side * 0.55, 0.35, 0);
    g.add(light);
  });
};

/* Gold dust drifting in the lamplight, two sizes, additive sparkle. */
ER.buildDustMotes = function buildDustMotes(scene) {
  function layer(count, size, opacity) {
    var positions = new Float32Array(count * 3);
    for (var i = 0; i < count; i++) {
      positions[i * 3] = -5.8 + Math.random() * 11.6;
      positions[i * 3 + 1] = 0.35 + Math.random() * 4.9;
      positions[i * 3 + 2] = -2 + Math.random() * 4.6;
    }
    var geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    var motes = new THREE.Points(geometry, new THREE.PointsMaterial({
      color: 0xffd98a, size: size, map: ER.glowTexture(), transparent: true,
      opacity: opacity, depthWrite: false, blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    }));
    scene.add(motes);
    return motes;
  }
  ER.parts.dustMotes = layer(340, 0.05, 0.75);
  layer(90, 0.11, 0.5);
};

/* Painted equirect environment so brass and gold have something warm
   and navy to reflect; plus the room's warm/cold lighting rig. */
ER.lightTheRoom = function lightTheRoom(scene) {
  var c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  var g = c.getContext('2d');
  var grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#16264a');
  grad.addColorStop(0.45, '#3a2c3a');
  grad.addColorStop(0.62, '#8c5a30');
  grad.addColorStop(1, '#2a1408');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 256);
  function blob(x, y, r, color) {
    var rg = g.createRadialGradient(x, y, 2, x, y, r);
    rg.addColorStop(0, color);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  blob(120, 120, 90, 'rgba(255,190,110,0.95)');
  blob(400, 110, 80, 'rgba(255,170,90,0.8)');
  blob(300, 70, 70, 'rgba(160,200,255,0.85)');
  var env = new THREE.CanvasTexture(c);
  env.mapping = THREE.EquirectangularReflectionMapping;
  env.encoding = THREE.sRGBEncoding;
  scene.environment = env;

  scene.add(new THREE.HemisphereLight(0x33509e, 0x54301a, 0.62));
  scene.add(new THREE.AmbientLight(0x2a3a6e, 0.34));

  /* Cold moonlight raking in from the window side. */
  var moonlight = new THREE.DirectionalLight(0xa8c8ff, 0.95);
  moonlight.position.set(5.2, 5.4, 0.6);
  moonlight.castShadow = true;
  moonlight.shadow.mapSize.set(1024, 1024);
  moonlight.shadow.radius = 4;
  scene.add(moonlight);

  /* The desk lamp: the room's warm heart, soft shadows. */
  var lampGlow = new THREE.PointLight(0xffb45e, 2.3, 11, 1.65);
  lampGlow.position.set(2.55, 2.68, -0.8);
  lampGlow.castShadow = true;
  lampGlow.shadow.mapSize.set(1024, 1024);
  lampGlow.shadow.radius = 5;
  scene.add(lampGlow);
  ER.parts.lampGlow = lampGlow;

  /* A gentle gold wash so the clock dial reads as the hero. */
  var clockFill = new THREE.SpotLight(0xffd9a0, 0.85, 12, 0.62, 0.65, 1.4);
  clockFill.position.set(-0.4, 4.6, 2.6);
  clockFill.target.position.set(-0.85, 3.6, -2.1);
  scene.add(clockFill);
  scene.add(clockFill.target);

  var safeFill = new THREE.PointLight(0xffc978, 0.5, 6, 1.8);
  safeFill.position.set(-4.4, 3.1, 0.9);
  scene.add(safeFill);
};
