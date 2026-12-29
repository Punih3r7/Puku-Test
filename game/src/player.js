// First-person player: movement, look, jump, and the weapon view model.

import * as THREE from 'three';
import { ARENA, WEAPONS } from './config.js';
import { resolveCircle } from './arena.js';

const GRAVITY = 22;
const WALK_SPEED = 5.2;
const SPRINT_SPEED = 8.0;
const ADS_SPEED = 2.8;
const JUMP_SPEED = 7.2;
const MOUSE_SENSITIVITY = 0.0022;

export class Player {
  constructor(camera) {
    this.camera = camera;
    this.pos = new THREE.Vector3(0, 0, 24);
    this.vel = new THREE.Vector3();
    // A camera with no rotation looks down -Z, which is into the arena from
    // the south edge. Yaw of PI would face the wall behind the player.
    this.yaw = 0;
    this.pitch = 0;
    this.onGround = true;
    this.health = 100;
    this.maxHealth = 100;
    this.alive = true;
    this.radius = ARENA.playerRadius;

    this.input = {
      forward: false, back: false, left: false, right: false,
      sprint: false, jump: false, fire: false, ads: false,
    };

    this.weapons = {};
    for (const [key, w] of Object.entries(WEAPONS)) {
      this.weapons[key] = { def: w, mag: w.magSize, reserve: w.reserve };
    }
    this.currentKey = 'rifle';
    this.cooldown = 0;
    this.reloading = 0;
    this.recoilPitch = 0;
    this.recoilYaw = 0;
    this.bobTime = 0;
    this.adsAmount = 0;
    this.damageTaken = 0;

    this._buildViewModel();
  }

  get weapon() { return this.weapons[this.currentKey]; }

  _buildViewModel() {
    // Two guns built from primitives, held in front of the camera.
    this.viewRoot = new THREE.Group();
    this.camera.add(this.viewRoot);

    const dark = new THREE.MeshStandardMaterial({ color: 0x34383f, roughness: 0.55, metalness: 0.3 });
    const mid = new THREE.MeshStandardMaterial({ color: 0x565c66, roughness: 0.7, metalness: 0.2 });
    const grip = new THREE.MeshStandardMaterial({ color: 0x6b5844, roughness: 0.9, metalness: 0.0 });

    const rifle = new THREE.Group();
    const rBody = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.085, 0.46), mid);
    rBody.position.set(0, 0, -0.2);
    rifle.add(rBody);
    const rBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 10), dark);
    rBarrel.rotation.x = Math.PI / 2;
    rBarrel.position.set(0, 0.012, -0.62);
    rifle.add(rBarrel);
    const rGuard = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.05, 0.3), dark);
    rGuard.position.set(0, 0.0, -0.5);
    rifle.add(rGuard);
    const rMag = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.15, 0.065), dark);
    rMag.position.set(0, -0.11, -0.18);
    rMag.rotation.x = 0.2;
    rifle.add(rMag);
    // No stock on either view model: in first person it sits behind the near
    // plane and fills the bottom of the screen when aiming down sights.
    const rSight = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.035, 0.09), dark);
    rSight.position.set(0, 0.062, -0.24);
    rifle.add(rSight);
    const rRear = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.02), dark);
    rRear.position.set(0, 0.058, -0.05);
    rifle.add(rRear);
    this.rifleModel = rifle;

    const shotgun = new THREE.Group();
    const sBody = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.08, 0.4), mid);
    sBody.position.set(0, 0, -0.16);
    shotgun.add(sBody);
    const sBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.52, 12), dark);
    sBarrel.rotation.x = Math.PI / 2;
    sBarrel.position.set(0, 0.018, -0.6);
    shotgun.add(sBarrel);
    const sTube = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.44, 12), dark);
    sTube.rotation.x = Math.PI / 2;
    sTube.position.set(0, -0.022, -0.55);
    shotgun.add(sTube);
    const sPump = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.16), grip);
    sPump.position.set(0, -0.028, -0.46);
    shotgun.add(sPump);
    const sBead = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.02, 0.014), dark);
    sBead.position.set(0, 0.045, -0.84);
    shotgun.add(sBead);
    this.shotgunModel = shotgun;

    this.viewRoot.add(rifle, shotgun);
    shotgun.visible = false;

    // Muzzle flash: an additive sprite that is shown for a couple of frames.
    const flashMat = new THREE.MeshBasicMaterial({
      color: 0xffc46b, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false,
    });
    this.flash = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), flashMat);
    this.flash.position.set(0, 0.015, -0.85);
    this.viewRoot.add(this.flash);
    this.flashLight = new THREE.PointLight(0xffb866, 0, 9, 2);
    this.flashLight.position.set(0, 0.05, -0.8);
    this.viewRoot.add(this.flashLight);
    this.flashTimer = 0;

    // The view model is close to the camera, so it must not clip into the near
    // plane. It also needs its own light, or it sits in the shade of whatever
    // the player is standing behind and reads as a black silhouette.
    this.viewRoot.traverse((o) => { if (o.isMesh) o.frustumCulled = false; });
    const gunLight = new THREE.PointLight(0xffe2c4, 1.4, 2.5, 1.2);
    gunLight.position.set(-0.25, 0.35, 0.1);
    this.viewRoot.add(gunLight);
  }

  switchWeapon(key) {
    if (!this.weapons[key] || key === this.currentKey || this.reloading > 0) return;
    this.currentKey = key;
    this.rifleModel.visible = key === 'rifle';
    this.shotgunModel.visible = key === 'shotgun';
    this.cooldown = Math.max(this.cooldown, 0.25);
  }

  startReload() {
    const w = this.weapon;
    if (this.reloading > 0 || w.mag === w.def.magSize || w.reserve === 0) return false;
    this.reloading = w.def.reloadTime;
    return true;
  }

  // Called by the game once per frame with the direction a shot travels.
  // The direction comes from the camera itself, so a shot always goes exactly
  // where the crosshair is drawn. Recoil moves the camera for the next shot.
  aimDirection(spread) {
    const dir = new THREE.Vector3(0, 0, -1);
    const yawSpread = (Math.random() - 0.5) * 2 * spread;
    const pitchSpread = (Math.random() - 0.5) * 2 * spread;
    dir.applyEuler(new THREE.Euler(pitchSpread, yawSpread, 0, 'YXZ'));
    dir.applyQuaternion(this.camera.quaternion);
    return dir.normalize();
  }

  onMouseMove(dx, dy) {
    if (!this.alive) return;
    const scale = MOUSE_SENSITIVITY * (1 - this.adsAmount * 0.55);
    this.yaw -= dx * scale;
    this.pitch -= dy * scale;
    const limit = Math.PI / 2 - 0.05;
    this.pitch = Math.max(-limit, Math.min(limit, this.pitch));
  }

  applyRecoil() {
    const r = this.weapon.def.recoil * (1 - this.adsAmount * 0.35);
    this.recoilPitch += r;
    this.recoilYaw += (Math.random() - 0.5) * r * 0.9;
    this.pitch = Math.min(Math.PI / 2 - 0.05, this.pitch + r);
    this.yaw += (Math.random() - 0.5) * r * 0.9;
  }

  takeDamage(amount) {
    if (!this.alive) return;
    this.health = Math.max(0, this.health - amount);
    this.damageTaken += amount;
    if (this.health <= 0) this.alive = false;
  }

  reset() {
    this.pos.set(0, 0, 24);
    this.vel.set(0, 0, 0);
    this.yaw = 0;
    this.pitch = 0;
    this.health = this.maxHealth;
    this.alive = true;
    this.reloading = 0;
    this.cooldown = 0;
    for (const [key, w] of Object.entries(WEAPONS)) {
      this.weapons[key] = { def: w, mag: w.magSize, reserve: w.reserve };
    }
    this.currentKey = 'rifle';
    this.rifleModel.visible = true;
    this.shotgunModel.visible = false;
  }

  update(dt) {
    const input = this.input;
    if (this.cooldown > 0) this.cooldown -= dt;
    if (this.reloading > 0) {
      this.reloading -= dt;
      if (this.reloading <= 0) {
        const w = this.weapon;
        const needed = w.def.magSize - w.mag;
        const take = Math.min(needed, w.reserve);
        w.mag += take;
        w.reserve -= take;
      }
    }

    // Movement on the ground plane, relative to yaw.
    const forward = (input.forward ? 1 : 0) - (input.back ? 1 : 0);
    const strafe = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    const moving = forward !== 0 || strafe !== 0;
    let speed = WALK_SPEED;
    if (input.ads) speed = ADS_SPEED;
    else if (input.sprint && forward > 0) speed = SPRINT_SPEED;

    const sin = Math.sin(this.yaw), cos = Math.cos(this.yaw);
    // Forward is -Z rotated by yaw; right is +X rotated by yaw.
    let wx = -sin * forward + cos * strafe;
    let wz = -cos * forward - sin * strafe;
    const len = Math.hypot(wx, wz);
    if (len > 1e-6) { wx /= len; wz /= len; }

    // Smooth acceleration so starts and stops do not feel instant.
    const accel = this.onGround ? 14 : 4;
    const targetX = wx * speed, targetZ = wz * speed;
    this.vel.x += (targetX - this.vel.x) * Math.min(1, accel * dt);
    this.vel.z += (targetZ - this.vel.z) * Math.min(1, accel * dt);

    if (input.jump && this.onGround) {
      this.vel.y = JUMP_SPEED;
      this.onGround = false;
    }
    this.vel.y -= GRAVITY * dt;

    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.z * dt;
    this.pos.y += this.vel.y * dt;
    if (this.pos.y <= 0) {
      this.pos.y = 0;
      this.vel.y = 0;
      this.onGround = true;
    }
    resolveCircle(this.pos, this.radius);

    // Aim down sights.
    const adsTarget = input.ads && this.reloading <= 0 ? 1 : 0;
    this.adsAmount += (adsTarget - this.adsAmount) * Math.min(1, 12 * dt);

    // Recoil settles back toward zero.
    this.recoilPitch += (0 - this.recoilPitch) * Math.min(1, 9 * dt);
    this.recoilYaw += (0 - this.recoilYaw) * Math.min(1, 9 * dt);

    // Head bob and view-model sway.
    const speedNow = Math.hypot(this.vel.x, this.vel.z);
    if (this.onGround && moving) this.bobTime += dt * speedNow * 1.7;
    const bob = Math.sin(this.bobTime) * 0.035 * Math.min(1, speedNow / WALK_SPEED);
    const bobSide = Math.cos(this.bobTime * 0.5) * 0.02 * Math.min(1, speedNow / WALK_SPEED);

    this.camera.position.set(this.pos.x, this.pos.y + ARENA.playerEye + bob, this.pos.z);
    this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');

    // At the hip the gun sits low and to the right. Aiming down sights brings
    // the rear sight just under the crosshair, so the barrel runs away from
    // the eye along the view axis instead of crossing the screen.
    const hipX = 0.16, hipY = -0.15, hipZ = -0.3;
    const adsX = 0.0, adsY = -0.085, adsZ = -0.32;
    const t = this.adsAmount;
    this.viewRoot.position.set(
      hipX + (adsX - hipX) * t + bobSide,
      hipY + (adsY - hipY) * t - Math.abs(bob) * 0.5 - (this.reloading > 0 ? Math.sin(Math.min(1, this.reloading / this.weapon.def.reloadTime) * Math.PI) * 0.12 : 0),
      hipZ + (adsZ - hipZ) * t + this.recoilPitch * 0.8,
    );
    this.viewRoot.rotation.set(this.recoilPitch * 1.6, this.recoilYaw * 1.2, this.reloading > 0 ? -0.35 : 0);

    // Muzzle flash decay.
    if (this.flashTimer > 0) {
      this.flashTimer -= dt;
      const k = Math.max(0, this.flashTimer / 0.05);
      this.flash.material.opacity = k;
      this.flash.scale.setScalar(0.6 + k * 1.1);
      this.flashLight.intensity = k * 14;
    } else {
      this.flash.material.opacity = 0;
      this.flashLight.intensity = 0;
    }
  }

  flashMuzzle() { this.flashTimer = 0.05; }
}
