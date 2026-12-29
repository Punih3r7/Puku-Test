// World constants shared by the arena, the player and the enemies.

export const ARENA = {
  half: 30,          // the playable square runs from -half to +half on x and z
  wallHeight: 6,
  playerEye: 1.68,
  playerRadius: 0.4,
};

// Solid boxes the player and enemies cannot walk through.
// Each is { x, z, w, d, h } with w and d as full extents along x and z.
export const OBSTACLES = [
  { x: -14, z: -14, w: 5, d: 5, h: 3.2 },
  { x: 14, z: -14, w: 5, d: 5, h: 3.2 },
  { x: -14, z: 14, w: 5, d: 5, h: 3.2 },
  { x: 14, z: 14, w: 5, d: 5, h: 3.2 },
  { x: 0, z: -22, w: 12, d: 2, h: 2.4 },
  { x: 0, z: 22, w: 12, d: 2, h: 2.4 },
  { x: -22, z: 0, w: 2, d: 12, h: 2.4 },
  { x: 22, z: 0, w: 2, d: 12, h: 2.4 },
  { x: 0, z: 0, w: 4, d: 4, h: 5.0 },
];

export const WEAPONS = {
  rifle: {
    name: 'Rifle',
    magSize: 30,
    reserve: 120,
    damage: 24,
    headMultiplier: 2.2,
    fireInterval: 0.095,
    automatic: true,
    spread: 0.012,
    adsSpread: 0.003,
    recoil: 0.011,
    range: 180,
    reloadTime: 1.6,
  },
  shotgun: {
    name: 'Shotgun',
    magSize: 6,
    reserve: 30,
    damage: 13,
    pellets: 8,
    headMultiplier: 1.6,
    fireInterval: 0.85,
    automatic: false,
    spread: 0.06,
    adsSpread: 0.045,
    recoil: 0.05,
    range: 45,
    reloadTime: 2.4,
  },
};

// Enemy counts per wave. Each wave spawns `count` soldiers of `kind`.
export const WAVES = [
  { count: 4, kind: 'grunt' },
  { count: 6, kind: 'grunt' },
  { count: 5, kind: 'grunt', heavies: 2 },
  { count: 8, kind: 'grunt', heavies: 3 },
  { count: 7, kind: 'grunt', heavies: 3, snipers: 2 },
];

export const ENEMY_TYPES = {
  grunt: {
    health: 100,
    speed: 3.3,
    accuracy: 0.55,
    damage: 7,
    fireInterval: 1.1,
    sightRange: 60,
    score: 100,
    tint: 0xffffff,
    scale: 1.0,
    aimOffset: 0.035,
  },
  heavy: {
    health: 260,
    speed: 2.2,
    accuracy: 0.5,
    damage: 11,
    fireInterval: 0.55,
    sightRange: 60,
    score: 250,
    tint: 0xb4b8c0,
    scale: 1.12,
    aimOffset: 0.05,
  },
  sniper: {
    health: 70,
    speed: 3.6,
    accuracy: 0.82,
    damage: 26,
    fireInterval: 2.6,
    sightRange: 90,
    score: 300,
    tint: 0xd8c8a8,
    scale: 0.98,
    aimOffset: 0.012,
  },
};
