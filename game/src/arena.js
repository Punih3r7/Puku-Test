// The arena: floor, walls, cover blocks, lighting and sky.
// Everything here is static geometry built from boxes and procedural textures.

import * as THREE from 'three';
import { ARENA, OBSTACLES } from './config.js';

// Builds a tiling texture on a canvas so the project ships no image files.
function canvasTexture(size, draw, repeatX, repeatY) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  draw(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Deterministic pseudo-random so the arena looks the same on every load.
function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function concreteTexture(repeatX, repeatY, base = 118, seed = 7) {
  return canvasTexture(512, (ctx, n) => {
    const rnd = seeded(seed);
    ctx.fillStyle = `rgb(${base},${base},${base + 4})`;
    ctx.fillRect(0, 0, n, n);
    // Broad blotches, then fine grain.
    for (let i = 0; i < 90; i++) {
      const x = rnd() * n, y = rnd() * n, r = 20 + rnd() * 90;
      const shade = Math.round((rnd() - 0.5) * 34);
      ctx.fillStyle = `rgba(${base + shade},${base + shade},${base + shade + 4},0.16)`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    const img = ctx.getImageData(0, 0, n, n);
    for (let i = 0; i < img.data.length; i += 4) {
      const g = (rnd() - 0.5) * 22;
      img.data[i] += g;
      img.data[i + 1] += g;
      img.data[i + 2] += g;
    }
    ctx.putImageData(img, 0, 0);
    // Panel seams.
    ctx.strokeStyle = 'rgba(20,22,26,0.5)';
    ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, n, n);
    ctx.strokeStyle = 'rgba(0,0,0,0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(n / 2, 0); ctx.lineTo(n / 2, n);
    ctx.moveTo(0, n / 2); ctx.lineTo(n, n / 2);
    ctx.stroke();
  }, repeatX, repeatY);
}

function wallTexture(repeatX, repeatY) {
  return canvasTexture(512, (ctx, n) => {
    const rnd = seeded(23);
    ctx.fillStyle = 'rgb(72,76,84)';
    ctx.fillRect(0, 0, n, n);
    const rows = 8;
    const rowH = n / rows;
    for (let r = 0; r < rows; r++) {
      const cols = 4;
      const colW = n / cols;
      const shift = (r % 2) * colW * 0.5;
      for (let c = -1; c <= cols; c++) {
        const shade = Math.round((rnd() - 0.5) * 26);
        ctx.fillStyle = `rgb(${72 + shade},${76 + shade},${84 + shade})`;
        ctx.fillRect(c * colW + shift + 2, r * rowH + 2, colW - 4, rowH - 4);
      }
    }
    // Weathering streaks running down.
    for (let i = 0; i < 60; i++) {
      const x = rnd() * n, y = rnd() * n, h = 30 + rnd() * 160;
      ctx.fillStyle = `rgba(15,17,20,${0.05 + rnd() * 0.1})`;
      ctx.fillRect(x, y, 2 + rnd() * 5, h);
    }
  }, repeatX, repeatY);
}

export function buildArena(scene) {
  const group = new THREE.Group();
  group.name = 'arena';
  const size = ARENA.half * 2;

  // Floor.
  const floorMat = new THREE.MeshStandardMaterial({
    map: concreteTexture(size / 6, size / 6, 112, 3),
    roughness: 0.88,
    metalness: 0.04,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(size, size), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  group.add(floor);

  // Painted lane markings so the ground reads as a place, not a plane.
  const paintMat = new THREE.MeshStandardMaterial({ color: 0xc9a227, roughness: 0.7 });
  const ring = new THREE.Mesh(new THREE.RingGeometry(9.6, 9.9, 96), paintMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.011;
  ring.receiveShadow = true;
  group.add(ring);
  for (let i = 0; i < 4; i++) {
    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.25, size * 0.9), paintMat);
    stripe.rotation.x = -Math.PI / 2;
    stripe.rotation.z = (i * Math.PI) / 2;
    stripe.position.y = 0.011;
    stripe.receiveShadow = true;
    group.add(stripe);
  }

  // Perimeter walls.
  const wallMat = new THREE.MeshStandardMaterial({
    map: wallTexture(size / 4, 1.5),
    roughness: 0.82,
    metalness: 0.05,
  });
  const wallSpecs = [
    { x: 0, z: -ARENA.half - 0.5, w: size + 2, d: 1 },
    { x: 0, z: ARENA.half + 0.5, w: size + 2, d: 1 },
    { x: -ARENA.half - 0.5, z: 0, w: 1, d: size + 2 },
    { x: ARENA.half + 0.5, z: 0, w: 1, d: size + 2 },
  ];
  for (const s of wallSpecs) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(s.w, ARENA.wallHeight, s.d), wallMat);
    mesh.position.set(s.x, ARENA.wallHeight / 2, s.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  // Cover blocks.
  const blockMat = new THREE.MeshStandardMaterial({
    map: concreteTexture(2, 1, 140, 11),
    roughness: 0.78,
    metalness: 0.08,
  });
  const capMat = new THREE.MeshStandardMaterial({ color: 0x30343a, roughness: 0.6, metalness: 0.3 });
  for (const o of OBSTACLES) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(o.w, o.h, o.d), blockMat);
    mesh.position.set(o.x, o.h / 2, o.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(o.w + 0.12, 0.14, o.d + 0.12), capMat);
    cap.position.set(o.x, o.h + 0.07, o.z);
    cap.castShadow = true;
    group.add(cap);
  }

  scene.add(group);

  // Sky dome: a vertical gradient, dusk over a concrete yard.
  const skyGeo = new THREE.SphereGeometry(400, 32, 16);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      top: { value: new THREE.Color(0x2c4468) },
      horizon: { value: new THREE.Color(0xe0a070) },
      bottom: { value: new THREE.Color(0x2a2622) },
    },
    vertexShader: `
      varying vec3 vPos;
      void main() {
        vPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      uniform vec3 top; uniform vec3 horizon; uniform vec3 bottom;
      varying vec3 vPos;
      void main() {
        float h = normalize(vPos).y;
        vec3 c = h > 0.0
          ? mix(horizon, top, pow(clamp(h, 0.0, 1.0), 0.42))
          : mix(horizon, bottom, clamp(-h * 6.0, 0.0, 1.0));
        gl_FragColor = vec4(c, 1.0);
        // The uniforms are THREE.Color, so they arrive in linear space. Without
        // this conversion the sky is written straight to the framebuffer and
        // looks far darker and redder than the colours chosen above.
        #include <colorspace_fragment>
      }`,
  });
  const sky = new THREE.Mesh(skyGeo, skyMat);
  sky.name = 'sky';
  scene.add(sky);

  // Light: a low warm sun plus cool sky fill, matching the dusk gradient.
  const hemi = new THREE.HemisphereLight(0x8fa9d8, 0x3a342c, 1.15);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xffc48a, 3.1);
  sun.position.set(34, 30, 18);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera;
  sc.left = -42; sc.right = 42; sc.top = 42; sc.bottom = -42;
  sc.near = 1; sc.far = 120;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  scene.add(sun);

  // Floodlights on the four corners for readable enemies in shadow.
  for (const [x, z] of [[-27, -27], [27, -27], [-27, 27], [27, 27]]) {
    const lamp = new THREE.PointLight(0xbfd6ff, 60, 46, 1.8);
    lamp.position.set(x, ARENA.wallHeight + 1.5, z);
    scene.add(lamp);
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.09, 1.6, 10),
      new THREE.MeshStandardMaterial({ color: 0x22252a, roughness: 0.5, metalness: 0.6 }),
    );
    post.position.set(x, ARENA.wallHeight + 0.8, z);
    group.add(post);
    const head = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.22, 0.5),
      new THREE.MeshStandardMaterial({ color: 0x111316, emissive: 0x9fc4ff, emissiveIntensity: 2.2 }),
    );
    head.position.set(x, ARENA.wallHeight + 1.7, z);
    head.lookAt(0, ARENA.wallHeight + 1.7, 0);
    group.add(head);
  }

  scene.fog = new THREE.Fog(0x8a7468, 55, 190);
  return group;
}

// Collision helpers shared by the player and the enemies. The arena is flat, so
// every test is a 2D circle against a set of axis-aligned rectangles.
export function resolveCircle(pos, radius) {
  const limit = ARENA.half - radius;
  for (let pass = 0; pass < 2; pass++) {
    for (const o of OBSTACLES) {
      const hx = o.w / 2, hz = o.d / 2;
      const cx = Math.max(o.x - hx, Math.min(pos.x, o.x + hx));
      const cz = Math.max(o.z - hz, Math.min(pos.z, o.z + hz));
      let dx = pos.x - cx, dz = pos.z - cz;
      const distSq = dx * dx + dz * dz;
      if (distSq >= radius * radius) continue;
      if (distSq > 1e-8) {
        const dist = Math.sqrt(distSq);
        const push = radius - dist;
        pos.x += (dx / dist) * push;
        pos.z += (dz / dist) * push;
      } else {
        // Inside the box: push out along the shallowest axis.
        const px = hx + radius - Math.abs(pos.x - o.x);
        const pz = hz + radius - Math.abs(pos.z - o.z);
        if (px < pz) pos.x += pos.x >= o.x ? px : -px;
        else pos.z += pos.z >= o.z ? pz : -pz;
      }
    }
  }
  pos.x = Math.max(-limit, Math.min(limit, pos.x));
  pos.z = Math.max(-limit, Math.min(limit, pos.z));
}

// Ray against the arena geometry. Returns the hit distance or Infinity.
// Used for line of sight and to stop bullets at walls and cover.
export function raycastArena(origin, dir, maxDist) {
  let best = Infinity;

  // Floor and walls.
  if (dir.y < -1e-6) {
    const t = -origin.y / dir.y;
    if (t > 0 && t < best) best = t;
  }
  const planes = [
    { axis: 'x', value: ARENA.half }, { axis: 'x', value: -ARENA.half },
    { axis: 'z', value: ARENA.half }, { axis: 'z', value: -ARENA.half },
  ];
  for (const p of planes) {
    const d = dir[p.axis];
    if (Math.abs(d) < 1e-6) continue;
    const t = (p.value - origin[p.axis]) / d;
    if (t <= 0 || t >= best) continue;
    const y = origin.y + dir.y * t;
    if (y < 0 || y > ARENA.wallHeight) continue;
    best = t;
  }

  // Cover blocks, as slabs.
  for (const o of OBSTACLES) {
    const t = rayBox(origin, dir, o.x - o.w / 2, 0, o.z - o.d / 2, o.x + o.w / 2, o.h, o.z + o.d / 2);
    if (t !== null && t < best) best = t;
  }

  return best <= maxDist ? best : Infinity;
}

function rayBox(origin, dir, minX, minY, minZ, maxX, maxY, maxZ) {
  let tmin = 0, tmax = Infinity;
  const axes = [
    ['x', minX, maxX], ['y', minY, maxY], ['z', minZ, maxZ],
  ];
  for (const [axis, lo, hi] of axes) {
    const o = origin[axis], d = dir[axis];
    if (Math.abs(d) < 1e-9) {
      if (o < lo || o > hi) return null;
      continue;
    }
    let t1 = (lo - o) / d, t2 = (hi - o) / d;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return null;
  }
  return tmin;
}

// True when nothing in the arena blocks the straight line between two points.
export function hasLineOfSight(from, to) {
  const dx = to.x - from.x, dy = to.y - from.y, dz = to.z - from.z;
  const dist = Math.hypot(dx, dy, dz);
  if (dist < 1e-4) return true;
  const dir = { x: dx / dist, y: dy / dist, z: dz / dist };
  return raycastArena(from, dir, dist) === Infinity;
}
