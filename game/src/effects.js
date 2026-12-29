// Short-lived visual effects: bullet tracers, impact puffs and blood-free hit sparks.

import * as THREE from 'three';

const TRACER_LIFE = 0.07;
const PUFF_LIFE = 0.35;

export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.tracers = [];
    this.puffs = [];

    this.tracerGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0, 1),
    ]);
    this.puffGeo = new THREE.SphereGeometry(0.06, 8, 6);
  }

  tracer(from, to, color = 0xffe2a8) {
    const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.85 });
    const line = new THREE.Line(this.tracerGeo, mat);
    line.position.copy(from);
    line.lookAt(to);
    line.scale.set(1, 1, from.distanceTo(to));
    this.scene.add(line);
    this.tracers.push({ line, mat, life: TRACER_LIFE });
  }

  puff(at, color = 0xcfc8bd, size = 1) {
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.7, depthWrite: false });
    const mesh = new THREE.Mesh(this.puffGeo, mat);
    mesh.position.copy(at);
    mesh.scale.setScalar(size);
    this.scene.add(mesh);
    this.puffs.push({ mesh, mat, life: PUFF_LIFE, size });
  }

  update(dt) {
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const t = this.tracers[i];
      t.life -= dt;
      t.mat.opacity = Math.max(0, (t.life / TRACER_LIFE) * 0.85);
      if (t.life <= 0) {
        this.scene.remove(t.line);
        t.mat.dispose();
        this.tracers.splice(i, 1);
      }
    }
    for (let i = this.puffs.length - 1; i >= 0; i--) {
      const p = this.puffs[i];
      p.life -= dt;
      const k = Math.max(0, p.life / PUFF_LIFE);
      p.mat.opacity = k * 0.7;
      p.mesh.scale.setScalar(p.size * (1 + (1 - k) * 2.2));
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        p.mat.dispose();
        this.puffs.splice(i, 1);
      }
    }
  }

  clear() {
    for (const t of this.tracers) { this.scene.remove(t.line); t.mat.dispose(); }
    for (const p of this.puffs) { this.scene.remove(p.mesh); p.mat.dispose(); }
    this.tracers.length = 0;
    this.puffs.length = 0;
  }
}
