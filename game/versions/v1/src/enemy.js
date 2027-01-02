// Enemies: rigged, animated soldiers that path around cover, take cover,
// shoot with an accuracy model, and die with a real ragdoll-style collapse.

import * as THREE from 'three';
import { ARENA, ENEMY_TYPES, OBSTACLES } from './config.js';
import { createSoldier, attachWeapon } from './soldier.js';
import { resolveCircle, raycastArena, hasLineOfSight } from './arena.js';
import { poseRifle } from './arms.js';

const HEAD_HEIGHT = 1.62;   // head centre above the feet, in metres at scale 1
const CHEST_HEIGHT = 1.22;
const BODY_RADIUS = 0.42;

const _v = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _aim = new THREE.Vector3();
const _fwd = new THREE.Vector3();

export class Enemy {
  constructor(scene, typeName, position, opts = {}) {
    this.typeName = typeName;
    this.def = ENEMY_TYPES[typeName];
    this.scene = scene;

    this.soldier = createSoldier(typeName, { tint: this.def.tint, scale: this.def.scale });
    this.root = this.soldier.model;
    // The model's own root carries a rotation from the export; keep it, and
    // rotate a parent so "facing" stays a simple Y rotation we control.
    this.pivot = new THREE.Group();
    this.pivot.add(this.root);
    // The rifle lives in the pivot's space, in metres, not on a bone.
    this.weaponHolder = attachWeapon(this.soldier) || new THREE.Group();
    this.pivot.add(this.weaponHolder);
    scene.add(this.pivot);

    this.pos = new THREE.Vector3().copy(position);
    this.pos.y = 0;
    this.vel = new THREE.Vector3();
    this.facing = Math.random() * Math.PI * 2;
    this.health = this.def.health;
    this.alive = true;
    this.dying = 0;
    this.removed = false;

    this.state = 'advance';
    this.repathTimer = 0;
    this.target = new THREE.Vector3().copy(this.pos);
    this.strafeDir = Math.random() < 0.5 ? -1 : 1;
    this.strafeTimer = 1 + Math.random() * 2;
    this.fireTimer = 0.6 + Math.random() * 1.4;
    this.burstLeft = 0;
    this.aimWeight = 0;
    this.stuckTimer = 0;
    this.lastPos = new THREE.Vector3().copy(this.pos);
    this.aimPitch = 0;
    // 0 holds the rifle across the chest, 1 shoulders it at the target.
    this.raise = 0;
    this.flinch = 0;
    this.lastShot = null;

    // Hit volumes, kept in world space each frame for ray tests.
    this.head = new THREE.Vector3();
    this.chest = new THREE.Vector3();
    this._updateHitPoints();

    this.soldier.play('Idle', 0);
    this._applyTransform();
  }

  _updateHitPoints() {
    const s = this.def.scale;
    const sin = Math.sin(this.facing), cos = Math.cos(this.facing);
    this.head.set(this.pos.x, this.pos.y + HEAD_HEIGHT * s, this.pos.z);
    this.chest.set(this.pos.x, this.pos.y + CHEST_HEIGHT * s, this.pos.z);
    // Body centre is offset slightly forward of the feet origin.
    this.body = this.body || new THREE.Vector3();
    this.body.set(this.pos.x + sin * 0.05, this.pos.y, this.pos.z + cos * 0.05);
    void cos;
  }

  _applyTransform() {
    this.pivot.position.copy(this.pos);
    // The exported model's own front is -Z, so a facing of 0 (meaning +Z in
    // world space) needs a half turn to line the chest up with the direction.
    this.pivot.rotation.y = this.facing + Math.PI;
  }

  // Ray against the enemy's hit volumes. Returns { dist, head } or null.
  raycast(origin, dir, maxDist) {
    if (!this.alive) return null;
    let best = null;

    const headR = 0.2 * this.def.scale;
    const tHead = raySphere(origin, dir, this.head, headR);
    if (tHead !== null && tHead <= maxDist) best = { dist: tHead, head: true };

    // Body: a capsule approximated by three spheres down the torso and legs.
    const r = 0.3 * this.def.scale;
    for (const h of [CHEST_HEIGHT, 0.85, 0.45]) {
      _v.set(this.pos.x, this.pos.y + h * this.def.scale, this.pos.z);
      const t = raySphere(origin, dir, _v, r);
      if (t !== null && t <= maxDist && (!best || t < best.dist)) best = { dist: t, head: false };
    }
    return best;
  }

  takeDamage(amount, headshot, dirFrom) {
    if (!this.alive) return false;
    this.health -= amount;
    if (this.health <= 0) {
      this.alive = false;
      this.dying = 0.0001;
      this.deathDir = dirFrom ? dirFrom.clone().normalize() : new THREE.Vector3(0, 0, 1);
      this.deathHeadshot = headshot;
      return true;
    }
    // Being hit breaks the current plan and pushes the soldier into cover.
    this.state = 'cover';
    this.repathTimer = 0;
    this.flinch = 0.25;
    return false;
  }

  update(dt, player, allEnemies, time) {
    if (this.removed) return;

    if (!this.alive) {
      this._updateDeath(dt);
      return;
    }

    if (this.flinch > 0) this.flinch -= dt;

    const toPlayer = _v.set(player.pos.x - this.pos.x, 0, player.pos.z - this.pos.z);
    const dist = toPlayer.length();
    const eye = new THREE.Vector3(this.pos.x, this.pos.y + HEAD_HEIGHT * this.def.scale, this.pos.z);
    const playerEye = new THREE.Vector3(player.pos.x, player.pos.y + ARENA.playerEye, player.pos.z);
    const sees = dist < this.def.sightRange && hasLineOfSight(eye, playerEye);

    // Decide where to go.
    this.repathTimer -= dt;
    if (this.repathTimer <= 0) {
      this.repathTimer = 1.2 + Math.random() * 1.2;
      this._chooseTarget(player, sees, dist);
    }

    // Move.
    const speed = this.def.speed * (this.state === 'cover' ? 1.15 : 1);
    const dx = this.target.x - this.pos.x;
    const dz = this.target.z - this.pos.z;
    const dTarget = Math.hypot(dx, dz);
    let moving = false;
    if (dTarget > 0.35) {
      let mx = dx / dTarget, mz = dz / dTarget;
      // Sidestep around cover rather than walking into it.
      const probe = { x: this.pos.x + mx * 1.1, z: this.pos.z + mz * 1.1 };
      const before = { x: probe.x, z: probe.z };
      resolveCircle(probe, BODY_RADIUS);
      if (Math.hypot(probe.x - before.x, probe.z - before.z) > 0.25) {
        const side = this.strafeDir;
        const sx = -mz * side, sz = mx * side;
        mx = mx * 0.25 + sx;
        mz = mz * 0.25 + sz;
        const l = Math.hypot(mx, mz) || 1;
        mx /= l; mz /= l;
      }
      this.vel.x += (mx * speed - this.vel.x) * Math.min(1, 8 * dt);
      this.vel.z += (mz * speed - this.vel.z) * Math.min(1, 8 * dt);
      moving = true;
    } else {
      this.vel.x += (0 - this.vel.x) * Math.min(1, 10 * dt);
      this.vel.z += (0 - this.vel.z) * Math.min(1, 10 * dt);
      // Hold position, and shuffle sideways so the soldier is not a static target.
      this.strafeTimer -= dt;
      if (this.strafeTimer <= 0) {
        this.strafeTimer = 1.4 + Math.random() * 2.2;
        this.strafeDir *= -1;
      }
      if (this.state !== 'cover' || sees) {
        this.vel.x += -Math.sin(this.facing) * this.strafeDir * speed * 0.35;
        this.vel.z += -Math.cos(this.facing) * this.strafeDir * speed * 0.35;
        moving = true;
      }
    }

    // Separation from other soldiers.
    for (const other of allEnemies) {
      if (other === this || !other.alive) continue;
      const ox = this.pos.x - other.pos.x, oz = this.pos.z - other.pos.z;
      const od = Math.hypot(ox, oz);
      if (od < 1.1 && od > 1e-4) {
        const push = (1.1 - od) * 3;
        this.vel.x += (ox / od) * push * dt * 10;
        this.vel.z += (oz / od) * push * dt * 10;
      }
    }

    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.z * dt;
    resolveCircle(this.pos, BODY_RADIUS);

    // If wedged against something, flip the sidestep direction.
    this.stuckTimer += dt;
    if (this.stuckTimer > 1.0) {
      const moved = Math.hypot(this.pos.x - this.lastPos.x, this.pos.z - this.lastPos.z);
      if (moving && moved < 0.25) this.strafeDir *= -1;
      this.lastPos.copy(this.pos);
      this.stuckTimer = 0;
    }

    // Face the player when it can see them, otherwise face the way it walks.
    const speedNow = Math.hypot(this.vel.x, this.vel.z);
    let wantFacing = this.facing;
    if (sees || dist < 6) {
      wantFacing = Math.atan2(toPlayer.x, toPlayer.z);
    } else if (speedNow > 0.4) {
      wantFacing = Math.atan2(this.vel.x, this.vel.z);
    }
    this.facing = lerpAngle(this.facing, wantFacing, Math.min(1, 7 * dt));

    // Animation: run when moving fast, walk when slow, idle when holding.
    if (speedNow > 2.6) this.soldier.play('Run', 0.25, Math.min(1.25, speedNow / 3.4));
    else if (speedNow > 0.5) this.soldier.play('Walk', 0.25, Math.min(1.4, speedNow / 1.5));
    else this.soldier.play('Idle', 0.3);
    this.soldier.mixer.update(dt);

    // Upper body aims at the player when it has a line.
    const aimTarget = sees ? 1 : 0;
    this.aimWeight += (aimTarget - this.aimWeight) * Math.min(1, 6 * dt);
    this.raise += (aimTarget - this.raise) * Math.min(1, 7 * dt);
    const pitch = Math.atan2(playerEye.y - eye.y, Math.max(1, dist));
    this.aimPitch += (pitch - this.aimPitch) * Math.min(1, 8 * dt);
    this._applyTransform();
    this._applyAim(playerEye);

    // Shooting.
    this.fireTimer -= dt;
    if (sees && player.alive && this.fireTimer <= 0 && this.flinch <= 0) {
      if (this.burstLeft <= 0) this.burstLeft = this.typeName === 'heavy' ? 5 : (this.typeName === 'sniper' ? 1 : 3);
      this.burstLeft--;
      this.fireTimer = this.burstLeft > 0
        ? 0.13
        : this.def.fireInterval * (0.8 + Math.random() * 0.6);
      this._shoot(player, dist, playerEye);
    }

    this._updateHitPoints();
  }

  _chooseTarget(player, sees, dist) {
    // Advance until there is a shot, then hold a firing position with some
    // distance. Snipers keep far back, heavies close in.
    const preferred = this.typeName === 'sniper' ? 26 : (this.typeName === 'heavy' ? 9 : 15);
    if (!sees) {
      this.state = 'advance';
      this.target.set(player.pos.x, 0, player.pos.z);
      return;
    }
    if (dist > preferred + 4) {
      this.state = 'advance';
      // Move toward a point short of the player rather than onto them.
      const dx = this.pos.x - player.pos.x, dz = this.pos.z - player.pos.z;
      const d = Math.hypot(dx, dz) || 1;
      this.target.set(player.pos.x + (dx / d) * preferred, 0, player.pos.z + (dz / d) * preferred);
    } else if (dist < preferred - 5 && this.typeName !== 'heavy') {
      this.state = 'advance';
      const dx = this.pos.x - player.pos.x, dz = this.pos.z - player.pos.z;
      const d = Math.hypot(dx, dz) || 1;
      this.target.set(player.pos.x + (dx / d) * preferred, 0, player.pos.z + (dz / d) * preferred);
    } else {
      // Hold, but pick a nearby spot that keeps the line of sight.
      this.state = 'hold';
      this.target.copy(this.pos);
      this.target.x += -Math.sin(this.facing) * this.strafeDir * 2.5;
      this.target.z += -Math.cos(this.facing) * this.strafeDir * 2.5;
    }
  }

  // Put the rifle where the soldier is aiming and solve both arms onto it.
  // At rest the rifle lies across the chest, barrel down and to the left;
  // when the soldier has a target it comes up to the shoulder.
  _applyAim(playerEye) {
    const b = this.soldier.bones;
    const s = this.def.scale;
    const sin = Math.sin(this.facing), cos = Math.cos(this.facing);

    // Forward along the facing, plus the aim pitch.
    const cp = Math.cos(this.aimPitch), sp = Math.sin(this.aimPitch);
    _fwd.set(sin * cp, sp, cos * cp);

    // Low ready: barrel forward and down, angled across the body.
    const lowX = sin * 0.75 - cos * 0.45;
    const lowZ = cos * 0.75 + sin * 0.45;
    _aim.set(lowX, -0.62, lowZ).normalize();
    _aim.lerp(_fwd, this.raise).normalize();

    this.pivot.updateWorldMatrix(true, true);
    poseRifle(this.soldier, this.weaponHolder, this.pivot, _aim, s);
    void b;
  }

  _shoot(player, dist, playerEye) {
    // The bullet leaves from the muzzle of the held rifle, so the tracer and
    // the model agree.
    const from = new THREE.Vector3(0, 0.035, -0.9 * this.def.scale);
    this.weaponHolder.updateWorldMatrix(true, false);
    this.weaponHolder.localToWorld(from);
    const to = _v.copy(playerEye);
    to.y -= 0.25; // aim centre mass
    const dir = to.sub(from).normalize();

    // Accuracy degrades with distance and while the shooter is moving.
    const moving = Math.hypot(this.vel.x, this.vel.z) > 1 ? 0.6 : 1;
    const spread = this.def.aimOffset * (1 + dist / 22) / moving;
    dir.x += (Math.random() - 0.5) * 2 * spread;
    dir.y += (Math.random() - 0.5) * 2 * spread;
    dir.z += (Math.random() - 0.5) * 2 * spread;
    dir.normalize();

    // The bullet is stopped by the arena before it can reach the player.
    const block = raycastArena(from, dir, 200);
    const toPlayer = playerEye.distanceTo(from);
    let hitPlayer = false;
    if (block === Infinity || block > toPlayer - 0.4) {
      // Chance to miss entirely, so being behind cover and moving both matter.
      if (Math.random() < this.def.accuracy * moving) {
        hitPlayer = true;
        player.takeDamage(this.def.damage);
      }
    }
    this.lastShot = {
      from: from.clone(),
      to: hitPlayer
        ? new THREE.Vector3(player.pos.x, player.pos.y + ARENA.playerEye - 0.25, player.pos.z)
        : (block === Infinity
          ? from.clone().addScaledVector(dir, 60)
          : from.clone().addScaledVector(dir, block)),
      hit: hitPlayer,
      time: 0,
    };
  }

  _updateDeath(dt) {
    this.dying += dt;
    const t = Math.min(1, this.dying / 0.9);
    // Collapse backwards away from the shot, then settle.
    const ease = 1 - Math.pow(1 - t, 3);
    this.pivot.rotation.x = -ease * (Math.PI / 2 - 0.12);
    this.pivot.position.y = ease * 0.18;
    this.soldier.mixer.update(dt * (1 - ease));
    if (this.dying > 6) {
      this.scene.remove(this.pivot);
      this.removed = true;
    }
  }

  dispose() {
    this.scene.remove(this.pivot);
    this.soldier.mixer.stopAllAction();
    this.removed = true;
  }
}

function raySphere(origin, dir, centre, radius) {
  const ox = origin.x - centre.x, oy = origin.y - centre.y, oz = origin.z - centre.z;
  const b = ox * dir.x + oy * dir.y + oz * dir.z;
  const c = ox * ox + oy * oy + oz * oz - radius * radius;
  const disc = b * b - c;
  if (disc < 0) return null;
  const s = Math.sqrt(disc);
  const t = -b - s;
  if (t > 0) return t;
  const t2 = -b + s;
  return t2 > 0 ? t2 : null;
}

function lerpAngle(a, b, t) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

// Spawn points around the edge, away from the player and out of cover.
export function pickSpawnPoint(player) {
  const limit = ARENA.half - 2.5;
  for (let attempt = 0; attempt < 60; attempt++) {
    const p = new THREE.Vector3(
      (Math.random() * 2 - 1) * limit,
      0,
      (Math.random() * 2 - 1) * limit,
    );
    if (p.distanceTo(player.pos) < 16) continue;
    let blocked = false;
    for (const o of OBSTACLES) {
      if (Math.abs(p.x - o.x) < o.w / 2 + 1 && Math.abs(p.z - o.z) < o.d / 2 + 1) { blocked = true; break; }
    }
    if (!blocked) return p;
  }
  return new THREE.Vector3(0, 0, -limit);
}
