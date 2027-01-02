# Isle of Ashlight

An open-world post-apocalyptic survival game built with Three.js and Vite — a drifter
on a motorcycle, a ruined town overgrown with weeds, a survivor camp, and freakers
(infected) that sleep in nests, hunt in packs and swarm in a horde.

Everything is procedural: geometry, textures, weather, sound. No image files, no
external assets.

## Run it

```bash
npm install
npm run dev     # development server with hot reload
npm run build   # production bundle into dist/
npm run preview # serve the production build
```

Open the printed URL, pick your map, time of day, biker outfit, motorcycle,
loadout and difficulty on the lobby screen, then press **START**.

## Lobby

| Option | Choices | Effect |
| --- | --- | --- |
| Map | Survivor Camp, Dead Town, Harbor Road | Where you spawn (your bike comes with you) |
| Time of day | Dawn, Overcast, Dusk, Night | The clock the run starts at (night = lamps, fires, headlamp) |
| Character | Drifter, Reaper, Ranger, Night Owl | Leather jacket colourway; shown on the rotating preview |
| Bike | Restorer, Copper, Scrapper | Motorcycle model (speed, acceleration, boost) |
| Colour | Rust, Matte Black, Olive Drab, Bone White, Harbor Navy, Crimson | Bike paint, shown on the rotating preview |
| Loadout | Sidearm, Scattergun, Hunter | Starting weapons and ammo |
| Difficulty | Easy, Normal, Hard | Freaker health and damage, loot rate, horde size (28 / 40 / 48) |
| Graphics | Low, Medium, High | Post-processing, shadows and night lamp lights |

Choices are remembered in `localStorage` (`ashlight.lobby.v1`), so the next
visit to the lobby shows the last picks.

**Start pose:** the bike you pick is placed *beside* you on the street, never on
top of you or another parked wreck — anything already sitting there is moved out
of the way or removed. You always start on clear ground and the third-person
boom starts at its full length.

## Controls

| Key | Action |
| --- | --- |
| `W` `A` `S` `D` | Move on foot · throttle / steer on the bike |
| `Mouse` | Look around (click the canvas to capture the pointer) |
| `Shift` | Sprint on foot · nitro boost on the bike (drains stamina + fuel) |
| `Space` | Jump on foot · handbrake / skid on the bike |
| `F` | Mount / dismount the motorcycle · interact fallback |
| `E` | Search cars, crates and houses · talk to camp NPCs · world interactables |
| `R` | Reload the current weapon |
| `1`–`4` (or `Q`) | Select weapon: bat, pistol, shotgun, crossbow |
| `Left click` | Fire / swing · throw a molotov |
| `Right click` (hold) | Aim down the sight and zoom |
| `B` | Use a bandage |
| `H` | Use a medkit |
| `Tab` | Inventory and workbench (craft bandages, molotovs, bolts, medkits) |
| `M` | Map screen with freaker nests, camp and objective markers |
| `V` | Toggle first / third person |
| `G` | Toggle the weapons |
| `Esc` | Pause menu |

## Survival systems

**Survival state** (`src/survival.js`): health, stamina, fuel, and an inventory
of ammo, scrap, fuel, bandages, medkits, food and molotovs. Health regenerates
from bandages and medkits; bleeding drains it until bandaged. Stamina is spent on
sprinting and nitro, and refills when resting. Fuel is a real tank in the bike —
it drains per metre travelled and a can refills it.

**Scavenging** (`src/scavenge.js`): wrecked cars, crates, ruined houses and fuel
cans are searchable with `E`. Each rolls its own loot table (see
`src/survivalData.js`). Containers are one-shot, with a pulsing ground ring until
searched.

**Crafting** (`Tab`): bandage = 2 scrap · molotov = 3 scrap + 1 fuel ·
crossbow bolts ×3 = 2 scrap · medkit = 2 bandage + 4 scrap.

**Freakers** (`src/freakers.js`): three kinds (normal, fast, brute). They sleep in
nests until the player is close enough to see, hear or smell, then sprint. They
climb low obstacles, melee in range, and stand off each other so a crowd never
stacks into one body. A 40-strong **horde** (28/40/48 by difficulty) roams the
town and homes in when roused. Every freaker is drawn from one instanced body
pool — a whole crowd is a handful of draw calls.

**Combat** (`src/combat.js`): hitscan pistol, 8-pellet shotgun, silent crossbow
and a melee bat, plus a thrown molotov. Headshots multiply damage. Shots kick
the view, flash the muzzle, throw a tracer and splash blood at the impact.

**Missions** (`src/missions.js`): three — clear a freaker nest, carry fuel back to
the camp, survive a horde chase to the bridge. Each advances through its steps
and pays out ammo, scrap and supplies.

**Camp** (`src/camp.js`): a fire, tents, a radio mast and three NPCs (Bosco, Mira,
Yuri) to talk to. Death shows a game-over screen and a respawn button that puts
you back at the camp fire.

## HUD

Health, stamina and fuel bars bottom-left; weapon and ammo bottom-right; bike
speed in the top-left; a compass strip at the top; the objective line on the
left; and a corner minimap marking freakers, nests (red rings), the camp (green),
and the objective (yellow diamond). `Tab` opens the inventory and craft list, `M`
the full map screen.


## Pause menu

- **Start with guns** — whether the pistol is already in hand when you begin. The
  choice is saved, and pressing `G` in the menu flips it too.
- **Graphics** — quality preset, also pickable in the lobby:
  - **Low** — the cheap path: no bloom/AO, no shadow maps, no night lamp lights.
    Keeps the sky, clouds, lit windows, leafed trees, props and the detailed car
    and character. Use it on integrated GPUs or a software renderer.
  - **Medium** — bloom + vignette, soft shadows, six lamp lights.
  - **High** — all of the above with ten lamp lights.
- **Shadows**, **Render scale**, **Day length** — performance and lighting options.
- **Reset save** — clears the discovered landmarks and interaction flags.

## What is in the world

| Feature | Where |
| --- | --- |
| Ruined town grid: boarded and broken windows, collapsed walls, fallen trees, barricades, debris and overgrowth | `src/world/decay.js` |
| Abandoned rusted wrecks, parked cars, drivable cars | `src/vehicles.js` |
| Motorcycle: mount/dismount, lean, nitro, fuel, damage | `src/bike.js` |
| Freakers: normal, fast, brute; nests; 40-strong instanced horde | `src/freakers.js` |
| Combat: bat, pistol, shotgun, crossbow, molotov | `src/combat.js` |
| Survival: health, stamina, fuel, inventory, crafting, loot | `src/survival.js`, `src/survivalData.js` |
| Scavenging: searchable cars, crates, houses, fuel cans | `src/scavenge.js` |
| Survivor camp: fire, tents, radio, three NPCs | `src/camp.js` |
| Missions: clear the nest, bring the fuel, run for the bridge | `src/missions.js` |
| Rain: instanced streak field wrapped around the camera | `src/world/rain.js` |
| Third-person body, walk cycle, biker jacket and club patch | `src/character.js` |
| HUD: vitals, ammo, compass, objective, minimap, map screen | `src/hud.js` |
| Drifter survival HUD, inventory and craft panel | `src/hud.js`, `index.html` |
| Pistol with raycast hits, recoil and viewmodel (legacy path) | `src/weapons.js` |
| Knock-over targets (cans and crates) with respawn | `src/targets.js` |
| Sidewalk pedestrians and AI traffic | `src/life.js` |
| Corner minimap with player, freakers, nests and objective | `src/minimap.js` |

## Look

| Element | Detail |
| --- | --- |
| Procedural textures | `src/textures.js` draws asphalt, paving slabs, brick, plaster, roof tiles and a grass detail map on canvases at load — colour map, bump map and (for asphalt) a roughness map, no image files |
| UV scale | walls tile in world metres (`face width / tile metres`), so brick courses are the same physical size on every building |
| Wet asphalt | the road's roughness map pools mirror-smooth puddle patches into damp tarmac, so the street catches the sky and the low sun |
| Environment | `src/environment.js` builds a PMREM from `RoomEnvironment`; reflections dim with the day/night clock |
| Sky | `src/world/sky.js`: cold, desaturated overcast palette — zenith and horizon close in value, a weak warm band only at dawn and dusk, drifting fbm cloud deck, stars at night, a weak cold key light plus heavy ambient fill |
| Rain | `src/world/rain.js`: one instanced streak field of ~2400 drops wrapped around the camera; intensity rises and falls over time so showers come and go |
| Ruin | `src/world/decay.js`: boarded and broken windows on every street face, collapsed wall sections with rubble, fallen trees across the verges, plank-and-sandbag barricades, debris heaps and overgrowth reclaiming the kerbs — all merged through the shared `Batcher` |
| Lights | overcast key light with a soft penumbra, moon, flat hemisphere fill; warm low sun at the band of dawn and dusk |
| Night | lamp heads glow and the nearest ten cast light, lit windows and shop signs come up, the rider's bike throws a headlamp beam, camp fire flickers |
| Glass and paint | window glass and car paint are `MeshPhysicalMaterial` with clearcoat; lit panes use a second emissive glass material |
| Car | extruded, bevelled side profile, side glass, raked screens, bumpers, rims, door seams and handles, seats and dash visible through the glass, treaded tyres, engine sound and tyre screech, wheel smoke |
| Human | capsule limbs, sphere head with hair, ears, eyes, brows, nose, mouth, hands, shoes, collar and cuffs |
| Pedestrians | their own shirt, trousers, hair, skin and height, with a bob-and-twist walk cycle |
| Town detail | raised kerbs, cast-iron manhole covers, asphalt repair patches, cornices, string courses, plinths, awnings, shop signs, balconies, AC units, rooftop tanks and vents |
| Street props | litter bins, fire hydrants, street signs and traffic lights |
| Foliage | trees are a crown of many leaf clusters; forest canopies and grass sway in a vertex-shader wind |
| Post | `src/post.js`: ground-truth ambient occlusion, subtle bloom on highlights, a soft vignette and ACES filmic tone mapping (Medium/High quality) |
| Camera | third-person boom orbits: mouse down lifts the camera and stops short of walls, props and the road surface |

**Third-person camera:** looking down raises the camera over the character's
shoulder so the road stays in view; looking up lowers it but never below the
ground, and the boom stops short of walls and parked cars.

## Checks

```bash
node scripts/polish.mjs        # lobby, bike, horde, combat, night + PNG captures
```

`scripts/polish.mjs` runs once over the finished build and writes
`screenshots/lobby.png`, `bike.png`, `freaker-horde.png`, `combat.png` and
`night.png`. It checks the lobby picks, the start pose (a bike parked beside the
spawn, third-person boom at full length), mounting and riding the bike, the
horde, combat, scavenging and crafting, the HUD and the first mission step.

The script opens the game with `?quality=low`, the render path that completes
on a software GL driver; the game itself defaults to **Medium**.

## Glitch audit

Stability pass over the whole game. Each entry is a glitch that was reproduced
or read out of the code, and what changed.

**Camera**

- *Third-person boom snapped and shook when a wall or parked car blocked it* —
  the boom length is now solved by bisection against an obstruction predicate
  and eased with a spring damper (fast in, slow out, never past the limit),
  instead of jumping to the hit distance on one frame.
- *Boom treated your own car as a wall, so the view jammed at zero length* —
  the boom only tests static footprints plus a live obstacle getter that skips
  the vehicle you are driving.
- *Camera collapsed onto the player's head when looking down while standing
  next to a parked car* — the padded car box already contained the character,
  so every point on the boom tested as blocked. A box that contains the
  character is no longer an obstruction; only boxes entered along the boom
  count.
- *Chase camera jittered and rolled on every steering input* — `chaseYaw` and
  `chaseY` are smoothed and initialised on entering the car, the look-at target
  is a fixed offset, and a slight roll is applied in one place.
- *Per-frame `new THREE.Vector3()` allocations* — replaced with module-level
  scratch vectors in the camera, chase and vehicle paths.

**Surfaces / z-fighting**

- *Road markings, crosswalks, kerbs, manholes and patches flickered against
  the road* — every flat decal was lifted to a distinct height band
  (lane paint, crosswalk, patch, kerb, cover) instead of sharing one plane,
  and the decal polygons were offset to match their band.
- *Window panes, doors and sign boards z-fought with their walls* — panes are
  offset 4.5 cm from the wall plane, doors 4 cm and sign boards 11 cm, so each
  sits clear of the facade.
- *Feet sank ~22 cm into the sidewalk / sidewalk edges clipped the road* — a
  single `walkHeightAt(x, z, heightAt)` resolves the sidewalk top (0.22 m) and
  `pointOnSidewalk` keeps props and pedestrians on it; the kerb block now
  covers its 0.15 m rise.

**Shadows**

- *Shadow shimmer when the camera moved* — the sun's shadow centre is snapped
  to the shadow-map texel grid, so the map only re-rasterises after the camera
  has travelled a whole texel.
- *Shadow acne and peter-panning* — bias `-0.0005`, normal bias `0.22`, and the
  frustum `far` reduced to 320 m; the moon light no longer casts a second
  shadow map, and shadow radius / blur samples were raised for a soft edge.

**Player and traffic grounding**

- *Player wedged on props and at corners* — `resolveCollisions` runs two
  passes so a push-out that lands inside a neighbouring footprint settles
  instead of sticking; sliding along the free axis is preserved.
- *Cars floated and sank on slopes* — car ground height comes from
  `walkHeightAt`, the same function the player and pedestrians use.
- *Player got stuck against a wall when reversing* — an anti-jam nudge fires
  when throttle is applied but speed stays under 0.4 m/s for 0.35 s.

**Character and pedestrians**

- *Legs swung backwards and the hip was detached from the body* — the swing is
  clamped to `0.62 × swing` at the hip so the leg never tears out of the pelvis.
- *Pedestrians walked through each other and the player* — each one looks
  0.9 m ahead and steers laterally around the others.
- *Traffic cars drove through each other at junctions* — a per-car
  `heldJunction` token is released when the car clears, instead of being held
  for the lifetime of the car.
- *Lobby figure and car previews glitched on resize* — the preview compares
  the requested size against the backing store, caps the pixel ratio at 2 and
  only resizes when it actually changed.

**Audio**

- *Clicks and pops on engine and tyre sound* — engine gain and screech gain
  are ramped, redundant writes are skipped, and the engine state resets in
  `stopCar`.

**Draw calls, lights, memory**

- *Frame stutter from thousands of draw calls* — static town geometry (facade
  trim, awnings, signs, balconies, AC units, tanks, vents, panes, road paint,
  kerbs, covers, patches, crosswalks, lamps, street props, tree crowns, plaza
  benches) is merged per material with `BufferGeometryUtils.mergeGeometries`
  in `src/batch.js`. Measured on the running game: **3298 → 737 meshes** and
  **515 → 222 materials**.
- *Pedestrians were dozens of meshes each* — torso and head are merged and
  materials are shared across the crowd.
- *Car and wheel geometry rebuilt per car* — tyres, tread lugs and sidewalls
  are one merged wheel mesh, rims separate, static body parts batched, and the
  paint/material set is a shared cache.
- *Too many live lights* — night lamps come from a pool (`setMaxLights`):
  **0 on Low, 6 on Medium, 10 on High**. Only the car you are driving keeps
  its headlight spotlights; traffic car spots are forced off.
- *Pixel ratio ran away on hidpi panels* — capped at 2 in both the game and
  the lobby preview, and the render-scale setting cannot push it past the cap.
- *Leaks when cars are removed* — `removeCar` disposes geometry and private
  materials and skips the shared ones; the lobby preview disposes its whole
  subtree.

### Not fixed

- *Real-GPU frame rate is unmeasured.* The whole audit ran on SwiftShader
  (software GL), which cannot prove the 30+ FPS target. What is measurable was
  measured: draw calls fell from 3298 to 737 meshes and 515 to 222 materials,
  live lamps are pooled (0 / 6 / 10 by preset), the pixel ratio is capped at 2,
  and Low disables post, shadows and lamp lights. Frame timing on a real GPU
  still needs a human sitting in front of it.
- *`verify.mjs` reports `P8: shooting hits and breaks a target` as a known
  issue.* It is order-dependent: the target list is rebuilt when the lobby
  choices change, so the check only holds if it runs first.
- *The three lobby "maps" are three spawn points on one island,* not three
  separate worlds.
- *Headless captures can still wedge.* `Page.captureScreenshot` on SwiftShader
  occasionally hangs after the first capture; the harness retries once and then
  logs `SKIPPED` rather than looping.

## Known issues

- **Real-GPU frame rate is unmeasured.** All checks ran on SwiftShader (software
  GL), which cannot prove the 30+ FPS target. What is measurable was measured:
  the freaker crowd is one instanced pool, the town ruin is merged into ~11
  meshes, live lamps are pooled (0 / 6 / 10 by preset), the pixel ratio is capped
  at 2, and Low disables post, shadows and lamp lights.
- **The freaker horde does not path around buildings.** It homes straight at the
  player and slides around blockers with a simple side-step, so a large pack can
  bunch up on a corner. Lone nest freakers do the same on a smaller scale.
- **Climbing low obstacles is approximate.** A freaker steps over a low prop
  when the blocker test lets it slide, rather than playing a climb animation;
  there is no vault clip.
- **The lobby "maps" are three spawn points on one island,** not three separate
  worlds.
- **`scripts/verify.mjs`, `verify-lobby.mjs`, `shots.mjs` and `shot-lobby.mjs`
  predate the DAYS GONE conversion** (they still look for the old car-based
  lobby). `scripts/polish.mjs` is the current harness.
- Under the headless software renderer (SwiftShader) a long screenshot run can
  stall on `Page.captureScreenshot`; `scripts/polish.mjs` pauses the loop and
  draws one frame before each capture, retries once, then logs `SKIPPED` for
  that shot rather than looping.
- A real pointer click on **START** can wedge after a capture on SwiftShader;
  the harness falls back to a synthetic click.
- **Motorcycle physics is arcade, not simulated:** lean is cosmetic roll tied to
  steering, there is no suspension or wheel contact model, and collisions are a
  2-D box test like the cars use.
