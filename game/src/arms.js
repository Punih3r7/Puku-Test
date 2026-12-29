// Two-bone arm IK, so the soldiers hold a rifle in a ready pose while their
// legs and torso keep playing the walk, run and idle clips.
//
// The rifle is not parented to a hand bone. It is placed in world space each
// frame, and both arms are solved to reach its grip and foregrip. That keeps
// the barrel pointing exactly where the soldier is aiming, which a
// hand-parented weapon cannot do while an animation swings the arm.

import * as THREE from 'three';

const UP = new THREE.Vector3(0, 1, 0);

const _from = new THREE.Vector3();
const _child = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _cur = new THREE.Vector3();
const _shoulder = new THREE.Vector3();
const _elbow = new THREE.Vector3();
const _wrist = new THREE.Vector3();
const _toTarget = new THREE.Vector3();
const _pole = new THREE.Vector3();
const _elbowTarget = new THREE.Vector3();
const _handTarget = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _qp = new THREE.Quaternion();

const _d = new THREE.Vector3();
const _r = new THREE.Vector3();
const _u = new THREE.Vector3();
const _grip = new THREE.Vector3();
const _gripLocal = new THREE.Vector3();
const _fore = new THREE.Vector3();
const _look = new THREE.Vector3();

// Rotate a bone so that the line from it to its child points at a target.
// The rotation is the smallest one that does it, so the bone keeps most of
// the twist the animation gave it.
function aimBone(bone, child, target) {
  bone.getWorldPosition(_from);
  child.getWorldPosition(_child);
  _dir.subVectors(target, _from);
  if (_dir.lengthSq() < 1e-10) return;
  _dir.normalize();
  _cur.subVectors(_child, _from).normalize();
  _q.setFromUnitVectors(_cur, _dir);
  bone.getWorldQuaternion(_qp);
  _q.multiply(_qp);                 // new world rotation
  bone.parent.getWorldQuaternion(_qp);
  bone.quaternion.copy(_qp.invert()).multiply(_q);
  bone.updateWorldMatrix(false, true);
}

// Bend a two-bone chain so the hand lands on a target, with the elbow pushed
// toward a pole direction.
function solveArm(upper, fore, hand, target, pole) {
  upper.getWorldPosition(_shoulder);
  fore.getWorldPosition(_elbow);
  hand.getWorldPosition(_wrist);

  const l1 = _shoulder.distanceTo(_elbow);
  const l2 = _elbow.distanceTo(_wrist);
  _toTarget.subVectors(target, _shoulder);
  let dist = _toTarget.length();
  if (dist < 1e-6) return;
  const maxReach = (l1 + l2) * 0.999;
  const minReach = Math.abs(l1 - l2) * 1.05 + 1e-4;
  dist = Math.min(maxReach, Math.max(minReach, dist));
  _toTarget.normalize();

  // Law of cosines: how far along the shoulder-to-hand line the elbow sits,
  // and how far it is pushed sideways.
  const a = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist);
  const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  _pole.copy(pole).addScaledVector(_toTarget, -pole.dot(_toTarget));
  if (_pole.lengthSq() < 1e-8) _pole.set(0, -1, 0);
  _pole.normalize();

  _elbowTarget.copy(_shoulder).addScaledVector(_toTarget, a).addScaledVector(_pole, h);
  aimBone(upper, fore, _elbowTarget);

  _handTarget.copy(_shoulder).addScaledVector(_toTarget, dist);
  aimBone(fore, hand, _handTarget);
}

// Place the rifle and solve both arms onto it.
//   holder  an Object3D that is a child of the soldier's pivot, in metres
//   dir     world-space unit vector the barrel should point along
export function poseRifle(soldier, holder, pivot, dir, scale = 1) {
  const b = soldier.bones;
  if (!b.mixamorigRightArm || !b.mixamorigRightForeArm || !b.mixamorigRightHand) return;
  if (!b.mixamorigLeftArm || !b.mixamorigLeftForeArm || !b.mixamorigLeftHand) return;

  _d.copy(dir).normalize();
  _r.crossVectors(_d, UP);
  if (_r.lengthSq() < 1e-6) _r.set(1, 0, 0);
  _r.normalize();                 // the character's right-hand side
  _u.crossVectors(_r, _d).normalize();

  b.mixamorigRightArm.getWorldPosition(_shoulder);
  // Grip: in front of the right shoulder, drawn in toward the chest and
  // dropped below the shoulder line.
  _grip.copy(_shoulder)
    .addScaledVector(_d, 0.27 * scale)
    .addScaledVector(_u, -0.11 * scale)
    .addScaledVector(_r, -0.09 * scale);

  // worldToLocal writes into its argument, so the holder gets a copy. _grip
  // itself has to stay in world space: it is the IK target below.
  pivot.updateWorldMatrix(true, false);
  _gripLocal.copy(_grip);
  holder.position.copy(pivot.worldToLocal(_gripLocal));
  _look.copy(_grip).add(_d);
  holder.lookAt(_look);
  holder.updateWorldMatrix(false, true);

  // The support hand holds the forestock further down the barrel.
  _fore.copy(_grip).addScaledVector(_d, 0.31 * scale).addScaledVector(_u, -0.03 * scale);

  solveArm(b.mixamorigRightArm, b.mixamorigRightForeArm, b.mixamorigRightHand,
    _grip, _pole.set(0, -0.75, 0).addScaledVector(_r, 0.65));
  solveArm(b.mixamorigLeftArm, b.mixamorigLeftForeArm, b.mixamorigLeftHand,
    _fore, _pole.set(0, -0.85, 0).addScaledVector(_r, -0.35));
}
