# Arena Shooter

A first-person wave shooter that runs in the browser. Enemies are real rigged,
animated human soldiers, not capsules.

Built with Three.js. No build step, no framework, no paid assets.

## Run it

```
node serve.mjs          # http://127.0.0.1:8080/
node serve.mjs 9000     # another port
```

Then open the address in a desktop browser and press **Start**. The click
captures the mouse; **Esc** releases it and pauses.

It must be served over HTTP — `file://` will not load ES modules or the model.

## Controls

| Key | Action |
|---|---|
| W A S D | move |
| Mouse | aim |
| Left click | fire |
| Right click | aim down sights |
| Shift | sprint |
| Space | jump |
| R | reload |
| 1 / 2 or wheel | rifle / shotgun |
| Esc or P | pause |

## What is in it

- **Arena** — a 60 m concrete yard with nine cover blocks, a painted ring,
  dusk lighting and four floodlights. Procedural textures, so there are no
  image files.
- **Enemies** — the `Soldier.glb` model from the three.js examples: a 49-joint
  skinned human with Idle, Walk and Run clips. Three types:

  | Type | Health | Behaviour |
  |---|---|---|
  | Grunt | 100 | closes to about 15 m, fires three-round bursts |
  | Heavy | 260 | slower, closes to about 9 m, fires five-round bursts |
  | Sniper | 70 | holds at about 26 m, one accurate shot every 2.6 s |

- **Five waves**, escalating from four grunts to grunts, heavies and snipers.
  Clearing a wave restores 35 health.
- **Weapons** — rifle (30-round mag, automatic, 24 damage, 2.2× headshot) and
  shotgun (8 pellets, 13 damage each). Both have recoil, spread, and a
  tighter cone when aiming down sights.
- **AI** — enemies path around cover, hold a preferred range, strafe while
  holding, separate from each other, lose the player when the line of sight is
  blocked, and switch to cover-seeking when hit.
- **Arms** — both of the enemy's arms are solved with two-bone IK onto the
  rifle every frame, so the barrel points exactly where the soldier is aiming
  while the legs keep playing the walk or run clip. The rifle rests low across
  the chest when the soldier has no target.
- **Death** — enemies collapse backwards away from the shot and are removed
  after six seconds.

## Layout

```
index.html            page, HUD and menu
serve.mjs             dependency-free static server
src/main.js           game loop, input, shooting, waves, HUD
src/config.js         arena size, cover, weapon and enemy tuning
src/arena.js          geometry, lighting, collision, ray tests
src/player.js         first-person movement, look and weapon view model
src/enemy.js          enemy state machine, movement, aiming, shooting
src/soldier.js        model loading, cloning, rifle mesh
src/arms.js           two-bone IK for holding the rifle
src/effects.js        tracers and impact puffs
assets/models/        Soldier.glb and Xbot.glb
test/smoke.mjs        headless test, 26 checks
test/shots/           screenshots written by the test
```

## Test

```
npm install
node test/smoke.mjs
```

Boots the game in headless Chromium with a software WebGL renderer and checks
26 things: the model loads, the rig has bones and clips, waves spawn, enemies
animate and navigate, body and head ray tests hit, damage and headshot
multipliers apply, kills are scored, enemy fire hurts the player, cover blocks
line of sight, weapons switch and reload, the HUD updates, the player gun and
the enemy rifle are actually drawn, and nothing throws or logs an error.

The simulation is stepped at a fixed 60 Hz through `window.__test.steps`, so
the result does not depend on how fast the renderer is. It writes two
screenshots to `test/shots/` for looking at rather than asserting on.

Set `CHROME_PATH` if Chromium is somewhere unusual.

## Tuning

Everything adjustable is in `src/config.js`: arena size, the cover layout,
weapon damage and timing, wave composition, and each enemy type's health,
speed, accuracy and preferred range.

## Assets and licences

- `assets/models/Soldier.glb` — from the
  [three.js examples](https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf),
  MIT licence. A Mixamo-derived character, originally from the Mixamo library.
- `assets/models/Xbot.glb` — same source, not currently used. Kept for a
  second character if the game grows one.
- `three` — MIT, installed from npm into `node_modules`.

The rifles, the arena and the textures are generated in code.
