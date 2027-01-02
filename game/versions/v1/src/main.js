// Game loop: input, shooting, waves, HUD, win and lose states.

import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ARENA, WEAPONS, WAVES } from './config.js';
import { buildArena, raycastArena, hasLineOfSight } from './arena.js';
import { loadSoldier } from './soldier.js';
import { Player } from './player.js';
import { Enemy, pickSpawnPoint } from './enemy.js';
import { Effects } from './effects.js';

const $ = (id) => document.getElementById(id);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
document.body.prepend(renderer.domElement);

const scene = new THREE.Scene();
// Metallic materials reflect the environment. Without one, the gun and the
// soldiers' kit render as black silhouettes. A dim room environment gives
// them something to reflect without flattening the dusk lighting.
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.35;
pmrem.dispose();

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.05, 600);
scene.add(camera);

buildArena(scene);

const player = new Player(camera);
const effects = new Effects(scene);
const enemies = [];

const game = {
  state: 'loading',   // loading | menu | playing | paused | over | won
  wave: 0,
  score: 0,
  kills: 0,
  headshots: 0,
  shotsFired: 0,
  shotsHit: 0,
  spawnQueue: [],
  spawnTimer: 0,
  waveBreak: 0,
  time: 0,
};

// Exposed for the automated smoke test and for debugging in the console.
window.__game = { game, player, enemies, scene, camera, renderer, THREE };

function setBanner(text, ms = 1800) {
  const el = $('banner');
  el.textContent = text;
  el.style.opacity = 1;
  clearTimeout(setBanner.timer);
  setBanner.timer = setTimeout(() => { el.style.opacity = 0; }, ms);
}

function showOverlay(title, text, button) {
  $('otitle').textContent = title;
  $('otext').textContent = text;
  $('obtn').textContent = button;
  $('overlay').classList.remove('hidden');
}

function hideOverlay() { $('overlay').classList.add('hidden'); }

// --- waves ---------------------------------------------------------------

function startWave(index) {
  game.wave = index + 1;
  const spec = WAVES[index];
  const queue = [];
  for (let i = 0; i < spec.count; i++) queue.push('grunt');
  for (let i = 0; i < (spec.heavies || 0); i++) queue.push('heavy');
  for (let i = 0; i < (spec.snipers || 0); i++) queue.push('sniper');
  game.spawnQueue = queue;
  game.spawnTimer = 0.5;
  setBanner(`Wave ${game.wave}`);
}

function spawnOne(typeName) {
  const at = pickSpawnPoint(player);
  const enemy = new Enemy(scene, typeName, at);
  enemies.push(enemy);
  return enemy;
}

function aliveCount() {
  let n = 0;
  for (const e of enemies) if (e.alive) n++;
  return n;
}

// --- shooting ------------------------------------------------------------

function fire() {
  const w = player.weapon;
  if (player.reloading > 0 || player.cooldown > 0) return;
  if (w.mag <= 0) {
    if (w.reserve > 0) player.startReload();
    else setBanner('Out of ammo', 700);
    return;
  }

  w.mag--;
  player.cooldown = w.def.fireInterval;
  game.shotsFired++;
  player.flashMuzzle();

  const spread = player.adsAmount > 0.5 ? w.def.adsSpread : w.def.spread;
  const pellets = w.def.pellets || 1;
  const origin = new THREE.Vector3();
  camera.getWorldPosition(origin);

  let anyHit = false;
  let headshot = false;
  for (let p = 0; p < pellets; p++) {
    const dir = player.aimDirection(spread);
    const wallDist = raycastArena(origin, dir, w.def.range);

    let bestEnemy = null;
    let bestDist = Math.min(wallDist, w.def.range);
    let bestHead = false;
    for (const e of enemies) {
      if (!e.alive) continue;
      const hit = e.raycast(origin, dir, bestDist);
      if (hit && hit.dist < bestDist) {
        bestDist = hit.dist;
        bestEnemy = e;
        bestHead = hit.head;
      }
    }

    const end = origin.clone().addScaledVector(dir, bestDist);
    // The view model sits below the eye, so start the tracer there.
    const muzzle = origin.clone().addScaledVector(dir, 0.9);
    muzzle.y -= 0.12;
    effects.tracer(muzzle, end);

    if (bestEnemy) {
      anyHit = true;
      if (bestHead) headshot = true;
      const dmg = w.def.damage * (bestHead ? w.def.headMultiplier : 1);
      const killed = bestEnemy.takeDamage(dmg, bestHead, dir.clone().negate());
      effects.puff(end, bestHead ? 0xffd9c9 : 0xe8dfd2, bestHead ? 1.3 : 0.9);
      if (killed) {
        game.kills++;
        if (bestHead) game.headshots++;
        game.score += bestEnemy.def.score + (bestHead ? 50 : 0);
      }
    } else if (wallDist !== Infinity) {
      effects.puff(end, 0xb9b2a6, 0.8);
    }
  }

  if (anyHit) {
    game.shotsHit++;
    flashHitmarker(headshot);
  }
  // Recoil after the shot, so the first round goes where the crosshair was.
  player.applyRecoil();
  if (w.mag === 0 && w.reserve > 0) player.startReload();
}

function flashHitmarker(head) {
  const el = $('hitmarker');
  el.classList.toggle('head', !!head);
  el.style.opacity = 1;
  clearTimeout(flashHitmarker.timer);
  flashHitmarker.timer = setTimeout(() => { el.style.opacity = 0; }, 110);
}

// --- input ---------------------------------------------------------------

const keymap = {
  KeyW: 'forward', ArrowUp: 'forward', KeyS: 'back', ArrowDown: 'back',
  KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right',
  ShiftLeft: 'sprint', ShiftRight: 'sprint', Space: 'jump',
};

window.addEventListener('keydown', (e) => {
  if (game.state !== 'playing') {
    if (e.code === 'Enter' && game.state !== 'loading') begin();
    return;
  }
  const mapped = keymap[e.code];
  if (mapped) { player.input[mapped] = true; e.preventDefault(); return; }
  if (e.code === 'KeyR') player.startReload();
  else if (e.code === 'Digit1') player.switchWeapon('rifle');
  else if (e.code === 'Digit2') player.switchWeapon('shotgun');
  else if (e.code === 'Escape' || e.code === 'KeyP') pause();
});

window.addEventListener('keyup', (e) => {
  const mapped = keymap[e.code];
  if (mapped) player.input[mapped] = false;
});

window.addEventListener('mousemove', (e) => {
  if (game.state === 'playing' && document.pointerLockElement) {
    player.onMouseMove(e.movementX, e.movementY);
  }
});

window.addEventListener('mousedown', (e) => {
  if (game.state !== 'playing') return;
  if (!document.pointerLockElement) { renderer.domElement.requestPointerLock(); return; }
  if (e.button === 0) player.input.fire = true;
  if (e.button === 2) player.input.ads = true;
});

window.addEventListener('mouseup', (e) => {
  if (e.button === 0) player.input.fire = false;
  if (e.button === 2) player.input.ads = false;
});

window.addEventListener('contextmenu', (e) => e.preventDefault());

window.addEventListener('wheel', (e) => {
  if (game.state !== 'playing') return;
  player.switchWeapon(player.currentKey === 'rifle' ? 'shotgun' : 'rifle');
  e.preventDefault();
}, { passive: false });

document.addEventListener('pointerlockchange', () => {
  // Losing the lock while playing means the player pressed Esc.
  if (!document.pointerLockElement && game.state === 'playing' && !window.__noAutoPause) pause();
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

$('obtn').addEventListener('click', begin);
$('overlay').addEventListener('click', (e) => { if (e.target === $('overlay')) begin(); });

// --- state changes -------------------------------------------------------

function begin() {
  if (game.state === 'loading') return;
  if (game.state === 'over' || game.state === 'won') resetGame();
  hideOverlay();
  game.state = 'playing';
  renderer.domElement.requestPointerLock?.();
  if (game.wave === 0) startWave(0);
}

function pause() {
  if (game.state !== 'playing') return;
  game.state = 'paused';
  showOverlay('Paused', 'Take your time.', 'Resume');
}

function resetGame() {
  for (const e of enemies) e.dispose();
  enemies.length = 0;
  effects.clear();
  player.reset();
  game.wave = 0;
  game.score = 0;
  game.kills = 0;
  game.headshots = 0;
  game.shotsFired = 0;
  game.shotsHit = 0;
  game.spawnQueue = [];
  game.waveBreak = 0;
}

function endGame(won) {
  game.state = won ? 'won' : 'over';
  document.exitPointerLock?.();
  const acc = game.shotsFired ? Math.round((game.shotsHit / game.shotsFired) * 100) : 0;
  const text = won
    ? `All ${WAVES.length} waves cleared. ${game.kills} down, ${game.headshots} headshots, ${acc}% accuracy, ${game.score} points.`
    : `You reached wave ${game.wave} of ${WAVES.length}. ${game.kills} down, ${game.headshots} headshots, ${acc}% accuracy, ${game.score} points.`;
  showOverlay(won ? 'Arena cleared' : 'You went down', text, 'Play again');
}

// --- HUD -----------------------------------------------------------------

function updateHud() {
  const hp = Math.round(player.health);
  $('hp').textContent = hp;
  const pct = Math.max(0, (player.health / player.maxHealth) * 100);
  const bar = $('hpbar');
  bar.style.width = `${pct}%`;
  bar.style.background = pct > 55 ? '#57d38c' : (pct > 25 ? '#e2b33d' : '#e2543d');

  const w = player.weapon;
  $('mag').textContent = player.reloading > 0 ? '--' : w.mag;
  $('reserve').textContent = w.reserve;
  $('weapon').textContent = player.reloading > 0 ? 'Reloading' : w.def.name;

  $('wave').textContent = `Wave ${Math.max(1, game.wave)} of ${WAVES.length}`;
  const left = aliveCount() + game.spawnQueue.length;
  $('left').textContent = left > 0 ? `${left} hostile${left === 1 ? '' : 's'}` : 'Wave clear';
  $('score').textContent = game.score;

  // Damage vignette fades as health recovers.
  const hurt = Math.min(1, player.damageTaken / 40) * 0.9;
  $('vignette').style.opacity = Math.max(hurt, 1 - player.health / 45 > 0 ? 0.5 : 0);
  player.damageTaken = Math.max(0, player.damageTaken - 0.5);
}

// --- loop ----------------------------------------------------------------

let last = performance.now();

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  tick(dt);
  renderer.render(scene, camera);
}

// One step of the simulation. The render loop calls this with the real frame
// time; the headless test calls it directly with a fixed step, so the test
// does not depend on how fast a software renderer happens to be.
function tick(dt) {
  if (game.state !== 'playing') return;

  game.time += dt;
  player.update(dt);

  if (player.input.fire && player.weapon.def.automatic) fire();
  else if (player.input.fire && player.cooldown <= 0 && !player._fireHeld) {
    fire();
    player._fireHeld = true;
  }
  if (!player.input.fire) player._fireHeld = false;

  // Spawn the queue a few at a time so a wave arrives rather than pops in.
  if (game.spawnQueue.length > 0) {
    game.spawnTimer -= dt;
    if (game.spawnTimer <= 0) {
      spawnOne(game.spawnQueue.shift());
      game.spawnTimer = 0.45;
    }
  }

  for (const e of enemies) {
    e.update(dt, player, enemies, game.time);
    if (e.lastShot) {
      effects.tracer(e.lastShot.from, e.lastShot.to, 0xff9a7a);
      effects.puff(e.lastShot.to, e.lastShot.hit ? 0xff6a5a : 0xb9b2a6, 0.7);
      e.lastShot = null;
    }
  }

  // Remove finished corpses.
  for (let i = enemies.length - 1; i >= 0; i--) {
    if (enemies[i].removed) enemies.splice(i, 1);
  }

  effects.update(dt);

  // Wave and game state.
  if (!player.alive) endGame(false);
  else if (game.spawnQueue.length === 0 && aliveCount() === 0) {
    if (game.wave >= WAVES.length) endGame(true);
    else if (game.waveBreak <= 0) {
      game.waveBreak = 3;
      setBanner('Wave clear', 1600);
      player.health = Math.min(player.maxHealth, player.health + 35);
    } else {
      game.waveBreak -= dt;
      if (game.waveBreak <= 0) startWave(game.wave);
    }
  }

  updateHud();
}

// --- boot ----------------------------------------------------------------

loadSoldier().then(() => {
  game.state = 'menu';
  showOverlay('ARENA', 'Five waves. Real rigged soldiers. Do not stop moving.', 'Start');
  // Draw a first frame so the menu sits over the arena, not a black page.
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}).catch((err) => {
  console.error(err);
  showOverlay('Could not load', `The soldier model failed to load: ${err.message}`, 'Retry');
});

// Test hooks used by the headless smoke test. Harmless in normal play.
window.__test = {
  begin() { window.__noAutoPause = true; begin(); },
  // Empty the arena and stop wave spawning, so a test controls its own enemies.
  clear() {
    for (const e of enemies) e.dispose();
    enemies.length = 0;
    game.spawnQueue = [];
    game.spawnTimer = 1e9;
    effects.clear();
  },
  spawn(type = 'grunt', x = 0, z = 0) {
    const e = new Enemy(scene, type, new THREE.Vector3(x, 0, z));
    enemies.push(e);
    return e;
  },
  fire,
  // Bring the camera in line with the player after a test moves it by hand.
  // fire() reads the camera's world matrix, which only updates on render.
  syncCamera() {
    player.update(0);
    camera.updateMatrixWorld(true);
  },
  step(dt = 1 / 60) { tick(dt); },
  steps(n, dt = 1 / 60) { for (let i = 0; i < n; i++) tick(dt); },
  render() { renderer.render(scene, camera); },
  hasLineOfSight,
  ARENA,
};
