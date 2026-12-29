// Loads the rigged soldier once and hands out independent, animated copies.
//
// The model is a real skinned human mesh with 49 joints and four clips:
// Idle, Walk, Run, TPose. Each copy gets its own skeleton and mixer through
// SkeletonUtils.clone, so ten enemies animate independently.

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

let source = null;

export async function loadSoldier(url = './assets/models/Soldier.glb') {
  if (source) return source;
  const gltf = await new GLTFLoader().loadAsync(url);
  source = gltf;
  return source;
}

// Bones the game drives: the spine for aiming, and both arms for the rifle.
const SPINE = ['mixamorigSpine', 'mixamorigSpine1', 'mixamorigSpine2', 'mixamorigNeck', 'mixamorigHead'];
const ARM = [
  'mixamorigRightArm', 'mixamorigRightForeArm', 'mixamorigRightHand',
  'mixamorigLeftArm', 'mixamorigLeftForeArm', 'mixamorigLeftHand',
];

function findBone(root, name) {
  let found = null;
  root.traverse((o) => {
    if (!found && o.isBone && o.name === name) found = o;
  });
  return found;
}

export function createSoldier(kind = 'grunt', opts = {}) {
  if (!source) throw new Error('loadSoldier() must resolve before createSoldier()');

  const model = SkeletonUtils.clone(source.scene);
  const scale = opts.scale ?? 1;
  model.scale.setScalar(scale);

  model.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = true;
    o.receiveShadow = true;
    o.frustumCulled = false; // skinned bounds are unreliable once clips move the rig
    if (opts.tint !== undefined && o.material && o.material.map) {
      // Clone so each enemy type can tint without touching the shared texture.
      o.material = o.material.clone();
      o.material.color.setHex(opts.tint);
    }
  });

  const mixer = new THREE.AnimationMixer(model);
  const actions = {};
  for (const clip of source.animations) {
    actions[clip.name] = mixer.clipAction(clip);
  }
  // Idle, Walk and Run are the ones used; TPose is left unloaded.
  if (actions.TPose) actions.TPose.enabled = false;

  const bones = {};
  for (const name of [...SPINE, ...ARM]) bones[name] = findBone(model, name);

  const soldier = {
    model,
    mixer,
    actions,
    bones,
    scale,
    current: null,
  };

  soldier.play = (name, fade = 0.25, timeScale = 1) => {
    const next = actions[name];
    if (!next) return;
    next.timeScale = timeScale;
    if (soldier.current === next) return;
    next.reset();
    next.setEffectiveWeight(1);
    next.play();
    if (soldier.current) soldier.current.crossFadeTo(next, fade, false);
    soldier.current = next;
  };

  soldier.play('Idle', 0);
  return soldier;
}

// A simple rifle built from primitives, in metres, with its grip at the origin
// and the barrel along -Z. Object3D.lookAt points +Z at a target for anything
// that is not a camera, so the group is turned half a turn to keep that
// convention: the outer group is what gets lookAt'd, and it carries a child
// built the other way round.
export function createWeaponMesh() {
  const outer = new THREE.Group();
  const g = new THREE.Group();
  g.rotation.y = Math.PI;
  outer.add(g);
  const dark = new THREE.MeshStandardMaterial({ color: 0x1b1d21, roughness: 0.55, metalness: 0.7 });
  const mid = new THREE.MeshStandardMaterial({ color: 0x2c2f34, roughness: 0.7, metalness: 0.4 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 0.5), mid);
  body.position.set(0, 0.02, -0.2);
  g.add(body);

  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.44, 10), dark);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.035, -0.66);
  g.add(barrel);

  const handguard = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.05, 0.26), dark);
  handguard.position.set(0, 0.02, -0.42);
  g.add(handguard);

  const stock = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.09, 0.24), mid);
  stock.position.set(0, 0.0, 0.14);
  g.add(stock);

  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.11, 0.05), dark);
  grip.position.set(0, -0.07, -0.02);
  grip.rotation.x = 0.25;
  g.add(grip);

  const mag = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.15, 0.065), dark);
  mag.position.set(0, -0.09, -0.2);
  mag.rotation.x = 0.18;
  g.add(mag);

  const sight = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.04, 0.12), dark);
  sight.position.set(0, 0.09, -0.3);
  g.add(sight);

  outer.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return outer;
}

// Give the soldier a rifle to hold. The rifle hangs off a holder in the
// soldier's own space, in metres; arms.js puts it where the soldier is aiming
// and solves both arms onto it each frame.
export function attachWeapon(soldier) {
  const weapon = createWeaponMesh();
  const holder = new THREE.Group();
  holder.add(weapon);
  soldier.weapon = weapon;
  soldier.weaponHolder = holder;
  return holder;
}
