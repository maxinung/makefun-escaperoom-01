/* Boot: build the scene, wire the buttons, run the render loop.
   The camera sits in the corner opposite the clock wall so the whole
   room — safe, clock, desk, door — reads in a single frame. */
window.ER = window.ER || {};

ER.bootGame = function bootGame() {
  var canvas = document.getElementById('room-canvas');
  var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  /* Filmic curve for the warm-lamp / cold-moon contrast. */
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  var scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a1226);
  scene.fog = new THREE.Fog(0x0a1226, 15, 28);

  var camera = new THREE.PerspectiveCamera(47, 16 / 9, 0.1, 60);
  var cameraHome = new THREE.Vector3(0, 3.15, 8.7);
  var lookTarget = new THREE.Vector3(0, 2.35, -1.6);
  camera.position.copy(cameraHome);
  camera.lookAt(lookTarget);
  ER.camera = camera;

  ER.lightTheRoom(scene);
  ER.buildRoomShell(scene);
  ER.buildPaintingAndCalendar(scene);
  ER.buildSecretPanel(scene);
  ER.buildWallClock(scene);
  ER.buildSafeWithKeypad(scene);
  ER.buildPlantPot(scene);
  ER.buildDeskWithLockedDrawer(scene);
  ER.buildMusicBoxAndPhone(scene);
  ER.buildChainedDoor(scene);

  ER.buildKeypad();
  ER.renderInventory();
  ER.renderHud();
  ER.setupInput(renderer, camera, scene);

  function fitCanvas() {
    var w = window.innerWidth;
    var h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', fitCanvas);
  fitCanvas();

  document.getElementById('start-button').addEventListener('click', ER.startRun);
  document.getElementById('again-button').addEventListener('click', function () {
    window.location.search = '';
  });
  document.getElementById('hint-button').addEventListener('click', ER.giveHint);
  document.getElementById('sound-button').addEventListener('click', function (event) {
    ER.audio.muted = !ER.audio.muted;
    event.target.textContent = ER.audio.muted ? 'Sound off' : 'Sound on';
    if (!ER.audio.muted) ER.soundClick();
  });

  var shotName = new URLSearchParams(window.location.search).get('shot');
  var inShotMode = ER.applyShotMode(shotName);

  var clock = new THREE.Clock();
  var secondAccumulator = 0;
  function renderFrame() {
    requestAnimationFrame(renderFrame);
    var dt = Math.min(clock.getDelta(), 0.05);
    var elapsed = clock.elapsedTime;
    ER.stepTweens(dt);

    /* Lamp flame breathing and dust on the move keep the room alive. */
    if (ER.parts.lampGlow) {
      ER.parts.lampGlow.intensity = 2.3 + Math.sin(elapsed * 7.3) * 0.09 + Math.sin(elapsed * 13.7) * 0.05;
    }
    if (ER.parts.dustMotes) {
      ER.parts.dustMotes.rotation.y = elapsed * 0.008;
      ER.parts.dustMotes.position.y = Math.sin(elapsed * 0.22) * 0.06;
    }
    if (ER.parts.musicDancer && ER.state.flags.musicBoxOpen) {
      ER.parts.musicDancer.rotation.y = elapsed * 1.4;
    }
    if (ER.parts.pendulum && ER.state.flags.panelOpen && !ER.state.won) {
      ER.parts.pendulum.rotation.z = Math.sin(elapsed * 2.2) * 0.22;
    }

    /* Slight parallax toward the pointer; frozen in screenshot mode. */
    if (!inShotMode && ER.parallax) {
      camera.position.x = cameraHome.x + ER.parallax.x * 0.34;
      camera.position.y = cameraHome.y - ER.parallax.y * 0.2;
      camera.lookAt(lookTarget);
    }

    secondAccumulator += dt;
    if (secondAccumulator >= 1) {
      secondAccumulator -= 1;
      ER.tickOneSecond();
    }
    renderer.render(scene, camera);
  }
  renderFrame();
};

ER.startRun = function startRun() {
  ER.ensureAudio();
  ER.state = ER.freshState();
  ER.state.started = true;
  ER.state.timed = document.getElementById('timer-checkbox').checked;
  document.getElementById('title-screen').classList.add('hidden');
  document.getElementById('hud').classList.remove('hidden');
  document.getElementById('inventory-bar').classList.remove('hidden');
  ER.renderInventory();
  ER.renderHud();
  ER.syncClockHands();
  ER.startTicking();
  ER.soundChime();
  ER.toast('Locked in. The clock stopped at 11:47 — thirteen minutes to midnight. Click anything that looks like it matters.');
  ER.setObjective('Find a way out before midnight. Start by searching the room.');
};

document.addEventListener('DOMContentLoaded', ER.bootGame);
