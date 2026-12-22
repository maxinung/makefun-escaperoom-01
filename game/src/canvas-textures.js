/* Painted surfaces, storybook art-deco edition: deep-navy wallpaper with
   gold fans, mahogany grain, herringbone parquet, a burgundy deco rug,
   the crooked painting, calendar, clock dial and night sky. Everything
   is drawn on 2D canvases at boot — no image files, no network. */
window.ER = window.ER || {};

function makeCanvas(w, h) {
  var c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}
function toTexture(canvas) {
  var tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  tex.encoding = THREE.sRGBEncoding;
  return tex;
}
/* Deterministic pseudo-random so the painted grain is stable per boot. */
function seeded(seed) {
  var s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return function () {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
/* Painterly speckle: thousands of short translucent dabs. */
function speckle(g, w, h, colors, count, rnd, maxLen) {
  for (var i = 0; i < count; i++) {
    g.strokeStyle = colors[Math.floor(rnd() * colors.length)];
    g.lineWidth = 1 + rnd() * 2.2;
    var x = rnd() * w, y = rnd() * h, a = rnd() * Math.PI;
    var len = 3 + rnd() * (maxLen || 14);
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len * 0.35);
    g.stroke();
  }
}

/* One deco fan / sunburst motif centred at (cx, cy). */
function decoFan(g, cx, cy, r, stroke, fill) {
  g.save();
  g.translate(cx, cy);
  for (var i = 0; i <= 8; i++) {
    var a = Math.PI + (i / 8) * Math.PI;
    g.strokeStyle = stroke;
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(Math.cos(a) * r * 0.18, Math.sin(a) * r * 0.18);
    g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    g.stroke();
  }
  [1, 0.72, 0.45].forEach(function (k) {
    g.strokeStyle = stroke;
    g.lineWidth = 2;
    g.beginPath();
    g.arc(0, 0, r * k, Math.PI, Math.PI * 2);
    g.stroke();
  });
  g.fillStyle = fill;
  g.beginPath();
  g.arc(0, 0, r * 0.16, Math.PI, Math.PI * 2);
  g.closePath();
  g.fill();
  g.restore();
}

/* Wallpaper: ink-navy field, gold deco fans in a diamond lattice,
   faint vertical stripe, painterly mottling. */
ER.wallTexture = function wallTexture() {
  var c = makeCanvas(512, 512);
  var g = c.getContext('2d');
  var rnd = seeded(114714);
  var grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#182a52');
  grad.addColorStop(0.55, '#111f42');
  grad.addColorStop(1, '#0c1734');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 512);
  for (var x = 0; x < 512; x += 64) {
    g.fillStyle = 'rgba(232,196,120,0.045)';
    g.fillRect(x, 0, 26, 512);
  }
  speckle(g, 512, 512,
    ['rgba(80,110,190,0.10)', 'rgba(8,14,34,0.16)', 'rgba(140,105,45,0.05)'],
    900, rnd, 18);
  /* Diamond lattice. */
  g.strokeStyle = 'rgba(201,164,92,0.20)';
  g.lineWidth = 1.6;
  for (var d = -512; d < 1024; d += 128) {
    g.beginPath(); g.moveTo(d, 0); g.lineTo(d + 512, 512); g.stroke();
    g.beginPath(); g.moveTo(d + 512, 0); g.lineTo(d, 512); g.stroke();
  }
  /* Gold fans at lattice crossings, offset rows. */
  for (var row = 0; row < 4; row++) {
    for (var col = 0; col < 4; col++) {
      var cx = col * 128 + (row % 2 ? 64 : 0);
      var cy = row * 128 + 96;
      decoFan(g, cx, cy, 34, 'rgba(216,178,102,0.46)', 'rgba(216,178,102,0.42)');
      decoFan(g, cx - 512, cy, 34, 'rgba(216,178,102,0.46)', 'rgba(216,178,102,0.42)');
      g.fillStyle = 'rgba(232,196,120,0.65)';
      g.save();
      g.translate(col * 128 + (row % 2 ? 0 : 64), row * 128 + 32);
      g.rotate(Math.PI / 4);
      g.fillRect(-4, -4, 8, 8);
      g.restore();
    }
  }
  var tex = toTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4.2, 1.9);
  return tex;
};

/* Mahogany: layered grain waves, cathedral arcs, warm sheen bands. */
ER.woodTexture = function woodTexture() {
  var c = makeCanvas(512, 512);
  var g = c.getContext('2d');
  var rnd = seeded(4711);
  var grad = g.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0, '#522613');
  grad.addColorStop(0.35, '#6e371c');
  grad.addColorStop(0.62, '#5c2b15');
  grad.addColorStop(1, '#4c2310');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 512);
  for (var i = 0; i < 90; i++) {
    var y0 = rnd() * 512;
    var amp = 2 + rnd() * 7;
    var dark = rnd() > 0.42;
    g.strokeStyle = dark ? 'rgba(30,12,5,' + (0.16 + rnd() * 0.3) + ')'
                         : 'rgba(205,122,64,' + (0.10 + rnd() * 0.22) + ')';
    g.lineWidth = 0.8 + rnd() * 2.6;
    g.beginPath();
    for (var x = 0; x <= 512; x += 16) {
      var y = y0 + Math.sin(x * 0.018 + i) * amp + Math.sin(x * 0.004 + i * 2) * amp * 1.6;
      if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.stroke();
  }
  /* Cathedral grain arcs. */
  for (var k = 0; k < 5; k++) {
    var cx = 60 + rnd() * 392, cy = rnd() * 512;
    for (var r = 8; r < 74; r += 9) {
      g.strokeStyle = 'rgba(34,14,6,' + (0.30 - r * 0.003) + ')';
      g.lineWidth = 1.6;
      g.beginPath();
      g.ellipse(cx, cy, r * 1.9, r, 0, 0, Math.PI * 2);
      g.stroke();
    }
  }
  speckle(g, 512, 512, ['rgba(230,150,88,0.06)', 'rgba(20,8,3,0.10)'], 500, rnd, 22);
  var tex = toTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
};

/* Herringbone parquet: angled mahogany planks with bevel and grain. */
ER.floorTexture = function floorTexture() {
  var c = makeCanvas(512, 512);
  var g = c.getContext('2d');
  var rnd = seeded(90210);
  g.fillStyle = '#2e170b';
  g.fillRect(0, 0, 512, 512);
  var tones = ['#5a2e16', '#62341a', '#532a13', '#67381c', '#5d3016'];
  var L = 128, W = 32;
  function plank(x, y, vertical) {
    g.save();
    g.translate(x, y);
    if (vertical) g.rotate(Math.PI / 2);
    g.fillStyle = tones[Math.floor(rnd() * tones.length)];
    g.fillRect(0, 0, L, W);
    for (var i = 0; i < 7; i++) {
      g.strokeStyle = rnd() > 0.5 ? 'rgba(26,11,4,0.35)' : 'rgba(215,140,80,0.20)';
      g.lineWidth = 1 + rnd() * 1.4;
      var gy = 3 + rnd() * (W - 6);
      g.beginPath();
      g.moveTo(2, gy);
      g.bezierCurveTo(L * 0.3, gy + rnd() * 4 - 2, L * 0.7, gy + rnd() * 4 - 2, L - 2, gy);
      g.stroke();
    }
    g.strokeStyle = 'rgba(12,5,2,0.85)';
    g.lineWidth = 2;
    g.strokeRect(1, 1, L - 2, W - 2);
    g.strokeStyle = 'rgba(255,205,150,0.16)';
    g.lineWidth = 1;
    g.beginPath(); g.moveTo(2, W - 2); g.lineTo(L - 2, W - 2); g.stroke();
    g.restore();
  }
  /* Classic herringbone weave, tiled seamlessly enough at repeat 3x2. */
  for (var row = -1; row < 9; row++) {
    for (var col = -1; col < 5; col++) {
      var bx = col * 128 + (row % 2 ? 64 : 0);
      var by = row * 64;
      plank(bx, by, false);
      plank(bx + 96, by + 32, true);
    }
  }
  speckle(g, 512, 512, ['rgba(255,200,140,0.05)', 'rgba(10,4,1,0.12)'], 350, rnd, 16);
  var tex = toTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.4, 2.4);
  return tex;
};

/* Burgundy wine rug: stepped deco borders, sunburst medallion,
   corner fans, worn painterly pile. */
ER.rugTexture = function rugTexture() {
  var c = makeCanvas(768, 504);
  var g = c.getContext('2d');
  var rnd = seeded(1214);
  var grad = g.createRadialGradient(384, 252, 60, 384, 252, 520);
  grad.addColorStop(0, '#7d1f2b');
  grad.addColorStop(0.6, '#641623');
  grad.addColorStop(1, '#4c0f1b');
  g.fillStyle = grad;
  g.fillRect(0, 0, 768, 504);
  speckle(g, 768, 504,
    ['rgba(160,50,60,0.14)', 'rgba(40,6,12,0.18)', 'rgba(220,170,110,0.05)'],
    1600, rnd, 12);
  function steppedRect(inset, color, width) {
    g.strokeStyle = color;
    g.lineWidth = width;
    var x0 = inset, y0 = inset, x1 = 768 - inset, y1 = 504 - inset, s = 26;
    g.beginPath();
    g.moveTo(x0 + s, y0); g.lineTo(x1 - s, y0); g.lineTo(x1 - s, y0 + s);
    g.lineTo(x1, y0 + s); g.lineTo(x1, y1 - s); g.lineTo(x1 - s, y1 - s);
    g.lineTo(x1 - s, y1); g.lineTo(x0 + s, y1); g.lineTo(x0 + s, y1 - s);
    g.lineTo(x0, y1 - s); g.lineTo(x0, y0 + s); g.lineTo(x0 + s, y0 + s);
    g.closePath();
    g.stroke();
  }
  steppedRect(18, '#c9a45c', 6);
  steppedRect(38, '#1c2c58', 16);
  steppedRect(58, 'rgba(232,196,120,0.85)', 3);
  steppedRect(76, 'rgba(201,164,92,0.45)', 2);
  /* Diamond chain inside the navy band. */
  g.fillStyle = '#e8c478';
  for (var x = 70; x < 720; x += 44) {
    [46, 458].forEach(function (y) {
      g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillRect(-5, -5, 10, 10); g.restore();
    });
  }
  for (var y = 90; y < 440; y += 44) {
    [46, 722].forEach(function (xx) {
      g.save(); g.translate(xx, y); g.rotate(Math.PI / 4); g.fillRect(-5, -5, 10, 10); g.restore();
    });
  }
  /* Central sunburst medallion. */
  g.save();
  g.translate(384, 252);
  for (var i = 0; i < 36; i++) {
    var a = (i / 36) * Math.PI * 2;
    g.strokeStyle = i % 2 ? 'rgba(232,196,120,0.75)' : 'rgba(201,164,92,0.4)';
    g.lineWidth = i % 2 ? 4 : 2;
    g.beginPath();
    g.moveTo(Math.cos(a) * 46, Math.sin(a) * 34);
    g.lineTo(Math.cos(a) * (i % 2 ? 168 : 128), Math.sin(a) * (i % 2 ? 122 : 94));
    g.stroke();
  }
  g.strokeStyle = '#e8c478'; g.lineWidth = 4;
  g.beginPath(); g.ellipse(0, 0, 178, 130, 0, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = 'rgba(28,44,88,0.9)'; g.lineWidth = 10;
  g.beginPath(); g.ellipse(0, 0, 58, 44, 0, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#e8c478';
  g.beginPath(); g.ellipse(0, 0, 40, 30, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#641623';
  g.save(); g.rotate(Math.PI / 4); g.fillRect(-16, -16, 32, 32); g.restore();
  g.restore();
  /* Corner fans. */
  [[118, 150], [650, 150], [118, 354], [650, 354]].forEach(function (p) {
    decoFan(g, p[0], p[1], 44, 'rgba(232,196,120,0.7)', 'rgba(232,196,120,0.75)');
  });
  return toTexture(c);
};

/* Velvet curtain folds, burgundy with gold-shadowed pleats. */
ER.curtainTexture = function curtainTexture() {
  var c = makeCanvas(256, 512);
  var g = c.getContext('2d');
  var rnd = seeded(777);
  for (var x = 0; x < 256; x++) {
    var t = 0.5 + 0.5 * Math.sin(x * 0.11) * Math.sin(x * 0.031 + 1.2);
    var r = Math.floor(36 + t * 58);
    var gg = Math.floor(7 + t * 15);
    var b = Math.floor(13 + t * 19);
    g.fillStyle = 'rgb(' + r + ',' + gg + ',' + b + ')';
    g.fillRect(x, 0, 1, 512);
  }
  speckle(g, 256, 512, ['rgba(255,190,140,0.07)', 'rgba(20,2,6,0.16)'], 500, rnd, 10);
  var tex = toTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
};

/* Soft radial glow sprite for lamp, sconces and moon. */
ER.glowTexture = function glowTexture() {
  var c = makeCanvas(128, 128);
  var g = c.getContext('2d');
  var grad = g.createRadialGradient(64, 64, 2, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,236,190,1)');
  grad.addColorStop(0.25, 'rgba(255,205,120,0.55)');
  grad.addColorStop(0.6, 'rgba(255,170,80,0.16)');
  grad.addColorStop(1, 'rgba(255,160,70,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  return toTexture(c);
};

/* The calendar is half of the safe code: one day circled hard in red.
   Aged parchment, burgundy deco header, gold rules. */
ER.calendarTexture = function calendarTexture() {
  var c = makeCanvas(384, 512);
  var g = c.getContext('2d');
  var rnd = seeded(1412);
  var grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#f4e7c8');
  grad.addColorStop(1, '#e6d3ab');
  g.fillStyle = grad;
  g.fillRect(0, 0, 384, 512);
  speckle(g, 384, 512, ['rgba(160,120,60,0.10)', 'rgba(255,250,230,0.12)'], 420, rnd, 12);
  g.fillStyle = '#5e1420';
  g.fillRect(0, 0, 384, 92);
  g.fillStyle = '#c9a45c';
  g.fillRect(0, 92, 384, 5);
  g.fillRect(0, 103, 384, 2);
  decoFan(g, 40, 78, 26, 'rgba(232,196,120,0.9)', 'rgba(232,196,120,0.9)');
  decoFan(g, 344, 78, 26, 'rgba(232,196,120,0.9)', 'rgba(232,196,120,0.9)');
  g.fillStyle = '#f6e8c4';
  g.font = '700 42px Cinzel, Georgia, serif';
  g.textAlign = 'center';
  g.fillText('DECEMBER', 192, 60);
  g.font = '600 21px Cinzel, Georgia, serif';
  g.fillStyle = '#7a5a28';
  var days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  days.forEach(function (d, i) { g.fillText(d, 42 + i * 50, 140); });
  g.strokeStyle = 'rgba(122,90,40,0.5)';
  g.lineWidth = 1.5;
  g.beginPath(); g.moveTo(24, 154); g.lineTo(360, 154); g.stroke();
  var day = 1;
  for (var row = 0; row < 5 && day <= 31; row++) {
    for (var col = 0; col < 7 && day <= 31; col++) {
      var x = 42 + col * 50;
      var y = 196 + row * 58;
      g.fillStyle = day === 14 ? '#8c1d18' : '#33304a';
      g.font = (day === 14 ? '700 37px' : '600 30px') + ' "Cormorant Garamond", Georgia, serif';
      g.fillText(String(day), x, y);
      if (day === 14) {
        g.strokeStyle = '#b02a20';
        g.lineWidth = 6;
        g.beginPath(); g.ellipse(x, y - 12, 27, 24, -0.18, 0, Math.PI * 2); g.stroke();
        g.lineWidth = 3.5;
        g.beginPath(); g.ellipse(x, y - 12, 31, 27, 0.12, 0, Math.PI * 2); g.stroke();
      }
      day++;
    }
  }
  g.fillStyle = '#7e1f1a';
  g.font = 'italic 600 25px "Cormorant Garamond", Georgia, serif';
  g.fillText('the day it stopped', 192, 496);
  return toTexture(c);
};

/* Storybook painting: a gold deco sun rising over navy rooftops,
   clock tower, lit windows, painterly dabs and a crescent moon. */
ER.paintingTexture = function paintingTexture() {
  var c = makeCanvas(640, 480);
  var g = c.getContext('2d');
  var rnd = seeded(1897);
  var sky = g.createLinearGradient(0, 0, 0, 480);
  sky.addColorStop(0, '#0d1b42');
  sky.addColorStop(0.5, '#1b3268');
  sky.addColorStop(0.78, '#5a3a5e');
  sky.addColorStop(1, '#8c4a3a');
  g.fillStyle = sky;
  g.fillRect(0, 0, 640, 480);
  /* Stars. */
  for (var s = 0; s < 130; s++) {
    g.fillStyle = 'rgba(246,238,218,' + (0.25 + rnd() * 0.7) + ')';
    var sx = rnd() * 640, sy = rnd() * 250, sr = rnd() * 1.8 + 0.5;
    g.beginPath(); g.arc(sx, sy, sr, 0, Math.PI * 2); g.fill();
  }
  /* Crescent moon, top left. */
  g.fillStyle = '#f6e8c4';
  g.beginPath(); g.arc(88, 76, 30, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#12245a';
  g.beginPath(); g.arc(104, 66, 26, 0, Math.PI * 2); g.fill();
  /* Sunburst rays from behind the rooftops. */
  g.save();
  g.translate(320, 352);
  for (var i = 0; i < 28; i++) {
    g.rotate(Math.PI / 14);
    g.fillStyle = i % 2 ? 'rgba(232,184,75,0.34)' : 'rgba(246,232,196,0.16)';
    g.beginPath();
    g.moveTo(0, 0); g.lineTo(-16, -380); g.lineTo(16, -380);
    g.closePath(); g.fill();
  }
  g.restore();
  var sun = g.createRadialGradient(320, 352, 8, 320, 352, 96);
  sun.addColorStop(0, '#ffe9b0');
  sun.addColorStop(0.7, '#e8b84b');
  sun.addColorStop(1, 'rgba(232,150,60,0.85)');
  g.fillStyle = sun;
  g.beginPath(); g.arc(320, 352, 88, 0, Math.PI * 2); g.fill();
  g.strokeStyle = 'rgba(246,232,196,0.8)';
  g.lineWidth = 3;
  g.beginPath(); g.arc(320, 352, 104, 0, Math.PI * 2); g.stroke();
  /* Rooftops with a clock tower. */
  g.fillStyle = '#0a1230';
  var roofs = [[-10, 392, 120], [96, 416, 130], [212, 384, 104], [402, 400, 118], [506, 420, 144]];
  roofs.forEach(function (r) {
    g.fillRect(r[0], r[1], r[2], 480 - r[1]);
    g.beginPath();
    g.moveTo(r[0] - 8, r[1]);
    g.lineTo(r[0] + r[2] / 2, r[1] - 42);
    g.lineTo(r[0] + r[2] + 8, r[1]);
    g.closePath(); g.fill();
  });
  g.fillRect(306, 300, 52, 180);
  g.beginPath();
  g.moveTo(298, 302); g.lineTo(332, 238); g.lineTo(366, 302);
  g.closePath(); g.fill();
  g.fillStyle = '#f6e8c4';
  g.beginPath(); g.arc(332, 332, 17, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#0a1230'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(332, 332); g.lineTo(332, 320); g.stroke();
  g.beginPath(); g.moveTo(332, 332); g.lineTo(342, 336); g.stroke();
  /* Lit windows. */
  for (var w = 0; w < 44; w++) {
    g.fillStyle = rnd() > 0.25 ? 'rgba(255,205,110,0.95)' : 'rgba(160,200,255,0.8)';
    g.fillRect(14 + rnd() * 600, 398 + rnd() * 64, 8, 12);
  }
  speckle(g, 640, 480,
    ['rgba(120,150,230,0.08)', 'rgba(255,210,140,0.06)', 'rgba(6,10,30,0.10)'],
    900, rnd, 16);
  return toTexture(c);
};

/* Ivory deco dial: gold sunburst centre, navy roman numerals,
   burgundy minute track, stepped outer rings. */
ER.clockFaceTexture = function clockFaceTexture() {
  var c = makeCanvas(640, 640);
  var g = c.getContext('2d');
  var rnd = seeded(1147);
  var grad = g.createRadialGradient(320, 300, 40, 320, 320, 320);
  grad.addColorStop(0, '#fbf3dc');
  grad.addColorStop(0.75, '#f0e0ba');
  grad.addColorStop(1, '#dfc896');
  g.fillStyle = grad;
  g.beginPath(); g.arc(320, 320, 318, 0, Math.PI * 2); g.fill();
  speckle(g, 640, 640, ['rgba(170,130,70,0.07)', 'rgba(255,252,240,0.10)'], 500, rnd, 12);
  /* Sunburst behind the hands. */
  g.save();
  g.translate(320, 320);
  for (var i = 0; i < 36; i++) {
    g.rotate(Math.PI / 18);
    g.fillStyle = i % 2 ? 'rgba(201,164,92,0.20)' : 'rgba(201,164,92,0.07)';
    g.beginPath();
    g.moveTo(0, 0); g.lineTo(-13, -238); g.lineTo(13, -238);
    g.closePath(); g.fill();
  }
  g.restore();
  function ring(r, color, width) {
    g.strokeStyle = color; g.lineWidth = width;
    g.beginPath(); g.arc(320, 320, r, 0, Math.PI * 2); g.stroke();
  }
  ring(304, '#8a6d3b', 8);
  ring(290, '#7e1f2b', 5);
  ring(248, '#1c2c58', 3);
  ring(150, 'rgba(138,109,59,0.55)', 2);
  for (var t = 0; t < 60; t++) {
    var a = t * Math.PI / 30;
    var r1 = t % 5 === 0 ? 256 : 272;
    g.strokeStyle = t % 5 === 0 ? '#1c2c58' : '#8a7a5c';
    g.lineWidth = t % 5 === 0 ? 7 : 2.5;
    g.beginPath();
    g.moveTo(320 + Math.sin(a) * r1, 320 - Math.cos(a) * r1);
    g.lineTo(320 + Math.sin(a) * 286, 320 - Math.cos(a) * 286);
    g.stroke();
  }
  /* Gold diamonds between numerals. */
  g.fillStyle = '#b98c3e';
  for (var dI = 0; dI < 12; dI++) {
    var da = dI * Math.PI / 6 + Math.PI / 12;
    g.save();
    g.translate(320 + Math.sin(da) * 208, 320 - Math.cos(da) * 208);
    g.rotate(Math.PI / 4);
    g.fillRect(-6, -6, 12, 12);
    g.restore();
  }
  var numerals = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  g.fillStyle = '#16264a';
  g.font = '700 56px Cinzel, Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  numerals.forEach(function (n, idx) {
    var na = idx * Math.PI / 6;
    g.fillText(n, 320 + Math.sin(na) * 205, 320 - Math.cos(na) * 205);
  });
  decoFan(g, 320, 452, 44, 'rgba(126,31,43,0.85)', 'rgba(126,31,43,0.85)');
  g.font = 'italic 600 31px "Cormorant Garamond", Georgia, serif';
  g.fillStyle = '#7e1f2b';
  g.fillText('E. Vane · 1897', 320, 486);
  return toTexture(c);
};

/* Brass plaque lettering with stepped deco corners. */
ER.plaqueTexture = function plaqueTexture(lines, bg, fg) {
  var c = makeCanvas(448, 224);
  var g = c.getContext('2d');
  var rnd = seeded(3141);
  g.fillStyle = bg;
  g.fillRect(0, 0, 448, 224);
  speckle(g, 448, 224, ['rgba(255,230,180,0.06)', 'rgba(0,0,0,0.14)'], 260, rnd, 10);
  g.strokeStyle = fg;
  g.lineWidth = 4;
  g.strokeRect(14, 14, 420, 196);
  g.lineWidth = 1.6;
  g.strokeRect(26, 26, 396, 172);
  /* Stepped corners. */
  g.fillStyle = fg;
  [[14, 14, 1, 1], [434, 14, -1, 1], [14, 210, 1, -1], [434, 210, -1, -1]].forEach(function (p) {
    g.fillRect(p[0], p[1], 34 * p[2], 7 * p[3]);
    g.fillRect(p[0], p[1], 7 * p[2], 34 * p[3]);
    g.save();
    g.translate(p[0] + 20 * p[2], p[1] + 20 * p[3]);
    g.rotate(Math.PI / 4);
    g.fillRect(-5, -5, 10, 10);
    g.restore();
  });
  g.fillStyle = fg;
  g.textAlign = 'center';
  lines.forEach(function (line, i) {
    g.font = (i === 0 ? '700 46px Cinzel, Georgia, serif'
                      : 'italic 600 32px "Cormorant Garamond", Georgia, serif');
    g.fillText(line, 224, 92 + i * 58);
  });
  return toTexture(c);
};

/* Night sky for the window: indigo gradient, stars, haloed moon,
   drifting cloud bands and a rooftop silhouette at the sill. */
ER.nightSkyTexture = function nightSkyTexture() {
  var c = makeCanvas(384, 640);
  var g = c.getContext('2d');
  var rnd = seeded(2359);
  var sky = g.createLinearGradient(0, 0, 0, 640);
  sky.addColorStop(0, '#0a1a4a');
  sky.addColorStop(0.5, '#16306e');
  sky.addColorStop(0.85, '#2a4a8c');
  sky.addColorStop(1, '#3a5f9e');
  g.fillStyle = sky;
  g.fillRect(0, 0, 384, 640);
  for (var s = 0; s < 220; s++) {
    g.fillStyle = 'rgba(240,246,255,' + (0.3 + rnd() * 0.7) + ')';
    g.beginPath();
    g.arc(rnd() * 384, rnd() * 520, rnd() * 1.7 + 0.4, 0, Math.PI * 2);
    g.fill();
  }
  /* Moon with halo, upper right where the old disc sat. */
  var halo = g.createRadialGradient(268, 128, 10, 268, 128, 150);
  halo.addColorStop(0, 'rgba(220,235,255,0.85)');
  halo.addColorStop(0.35, 'rgba(170,200,255,0.30)');
  halo.addColorStop(1, 'rgba(140,180,255,0)');
  g.fillStyle = halo;
  g.fillRect(90, 0, 294, 320);
  var moonGrad = g.createRadialGradient(252, 112, 6, 268, 128, 52);
  moonGrad.addColorStop(0, '#ffffff');
  moonGrad.addColorStop(0.8, '#e8eefc');
  moonGrad.addColorStop(1, '#c4d2ee');
  g.fillStyle = moonGrad;
  g.beginPath(); g.arc(268, 128, 50, 0, Math.PI * 2); g.fill();
  g.fillStyle = 'rgba(160,178,215,0.5)';
  [[248, 108, 9], [286, 142, 12], [262, 152, 7], [292, 104, 6]].forEach(function (p) {
    g.beginPath(); g.arc(p[0], p[1], p[2], 0, Math.PI * 2); g.fill();
  });
  /* Cloud bands. */
  for (var cl = 0; cl < 7; cl++) {
    var cy = 70 + rnd() * 420;
    g.fillStyle = 'rgba(190,212,250,' + (0.08 + rnd() * 0.12) + ')';
    for (var b = 0; b < 6; b++) {
      g.beginPath();
      g.ellipse(rnd() * 384, cy + rnd() * 16 - 8, 44 + rnd() * 70, 9 + rnd() * 8, 0, 0, Math.PI * 2);
      g.fill();
    }
  }
  /* Rooftops along the bottom. */
  g.fillStyle = '#081233';
  var roofs = [[-6, 572, 110], [92, 592, 120], [200, 566, 96], [288, 588, 104]];
  roofs.forEach(function (r) {
    g.fillRect(r[0], r[1], r[2], 640 - r[1]);
    g.beginPath();
    g.moveTo(r[0] - 6, r[1]);
    g.lineTo(r[0] + r[2] / 2, r[1] - 34);
    g.lineTo(r[0] + r[2] + 6, r[1]);
    g.closePath(); g.fill();
  });
  for (var w = 0; w < 16; w++) {
    g.fillStyle = 'rgba(255,205,110,0.9)';
    g.fillRect(16 + rnd() * 350, 592 + rnd() * 36, 7, 10);
  }
  speckle(g, 384, 640, ['rgba(150,190,255,0.07)', 'rgba(4,8,30,0.10)'], 400, rnd, 14);
  return toTexture(c);
};

/* Brushed midnight-iron for the safe door, with gold pinstripe inlay. */
ER.safeDoorTexture = function safeDoorTexture() {
  var c = makeCanvas(448, 544);
  var g = c.getContext('2d');
  var rnd = seeded(6006);
  var grad = g.createLinearGradient(0, 0, 448, 544);
  grad.addColorStop(0, '#232c44');
  grad.addColorStop(0.5, '#182138');
  grad.addColorStop(1, '#101830');
  g.fillStyle = grad;
  g.fillRect(0, 0, 448, 544);
  for (var i = 0; i < 240; i++) {
    g.strokeStyle = rnd() > 0.5 ? 'rgba(170,195,240,0.05)' : 'rgba(0,0,0,0.16)';
    g.lineWidth = 1;
    var x = rnd() * 448;
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x + rnd() * 8 - 4, 544); g.stroke();
  }
  g.strokeStyle = 'rgba(216,178,102,0.85)';
  g.lineWidth = 4;
  g.strokeRect(26, 26, 396, 492);
  g.lineWidth = 1.6;
  g.strokeRect(42, 42, 364, 460);
  decoFan(g, 224, 96, 40, 'rgba(216,178,102,0.8)', 'rgba(216,178,102,0.8)');
  g.fillStyle = 'rgba(216,178,102,0.9)';
  [[26, 26], [422, 26], [26, 518], [422, 518]].forEach(function (p) {
    g.save(); g.translate(p[0], p[1]); g.rotate(Math.PI / 4); g.fillRect(-7, -7, 14, 14); g.restore();
  });
  return toTexture(c);
};
