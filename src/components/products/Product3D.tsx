import { useEffect, useRef } from 'react';
import type { MotionValue } from 'framer-motion';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/**
 * Real 3D product scenes (three.js) — glossy physical materials, studio
 * lighting, soft shadows. Scroll progress drives the camera and the hero
 * object, so motion shows the product working. No flat cartoon shapes.
 */

export type Product3DVariant = 'chess' | 'classes' | 'crm' | 'games';

const NAVY = 0x141b34;
const VIOLET = 0x21104f;
const PURPLE = 0x7c3aed;
const ORANGE = 0xf97316;
const BLUE = 0x4285f4;
const INDIGO = 0x5b5bd6;
const IVORY = 0xf1e7d3;

function gloss(color: number, roughness = 0.16): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness,
    metalness: 0.05,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    envMapIntensity: 0.72,
  });
}

function mesh(
  geo: THREE.BufferGeometry,
  mat: THREE.Material,
  x = 0, y = 0, z = 0,
): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/* Lathe-turned chess piece profiles — real Staunton-like silhouettes. */
function lathe(points: [number, number][], mat: THREE.Material): THREE.Mesh {
  const pts = points.map(([x, y]) => new THREE.Vector2(x, y));
  return mesh(new THREE.LatheGeometry(pts, 48), mat);
}

const BASE: [number, number][] = [
  [0.001, 0], [0.34, 0], [0.36, 0.05], [0.30, 0.12], [0.24, 0.17],
];

function pawn(mat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  g.add(lathe([...BASE, [0.17, 0.34], [0.22, 0.42], [0.22, 0.50], [0.13, 0.56], [0.001, 0.58]], mat));
  g.add(mesh(new THREE.SphereGeometry(0.21, 40, 28), mat, 0, 0.76, 0));
  return g;
}

function rook(mat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  g.add(lathe([...BASE, [0.20, 0.55], [0.26, 0.66], [0.28, 0.92], [0.30, 0.98], [0.001, 0.98]], mat));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const crenel = mesh(new RoundedBoxGeometry(0.20, 0.20, 0.20, 3, 0.04), mat,
      Math.cos(a) * 0.19, 1.06, Math.sin(a) * 0.19);
    crenel.rotation.y = -a;
    g.add(crenel);
  }
  return g;
}

function bishop(mat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  g.add(lathe([...BASE, [0.18, 0.52], [0.24, 0.62], [0.20, 0.72], [0.10, 0.80], [0.001, 0.82]], mat));
  const mitre = mesh(new THREE.SphereGeometry(0.24, 40, 28), mat, 0, 1.06, 0);
  mitre.scale.set(1, 1.45, 1);
  g.add(mitre);
  g.add(mesh(new THREE.SphereGeometry(0.09, 24, 18), mat, 0, 1.46, 0));
  return g;
}

function queen(mat: THREE.Material, jewel: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  g.add(lathe([...BASE, [0.19, 0.62], [0.15, 0.92], [0.24, 1.12], [0.27, 1.30], [0.16, 1.40], [0.001, 1.42]], mat));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mesh(new THREE.SphereGeometry(0.065, 20, 14), mat,
      Math.cos(a) * 0.20, 1.48, Math.sin(a) * 0.20));
  }
  g.add(mesh(new THREE.SphereGeometry(0.11, 28, 20), jewel, 0, 1.58, 0));
  return g;
}

function king(mat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  g.add(lathe([...BASE, [0.20, 0.66], [0.16, 1.0], [0.25, 1.22], [0.26, 1.42], [0.15, 1.52], [0.001, 1.54]], mat));
  g.add(mesh(new RoundedBoxGeometry(0.09, 0.34, 0.09, 2, 0.03), mat, 0, 1.72, 0));
  g.add(mesh(new RoundedBoxGeometry(0.26, 0.09, 0.09, 2, 0.03), mat, 0, 1.76, 0));
  return g;
}

/* Knight — extruded horse-head profile with bevel, on a turned pedestal. */
function knight(mat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  g.add(lathe([...BASE, [0.26, 0.24], [0.30, 0.32], [0.001, 0.34]], mat));

  const s = new THREE.Shape();
  s.moveTo(-0.34, 0);
  s.lineTo(0.40, 0);
  s.bezierCurveTo(0.50, 0.30, 0.52, 0.62, 0.42, 0.92);   // back of neck
  s.bezierCurveTo(0.36, 1.10, 0.30, 1.20, 0.24, 1.30);   // mane to poll
  s.lineTo(0.06, 1.58);                                    // ear tip
  s.lineTo(-0.02, 1.26);                                   // ear back
  s.bezierCurveTo(-0.20, 1.20, -0.32, 1.06, -0.38, 0.90); // forehead
  s.bezierCurveTo(-0.54, 0.72, -0.64, 0.58, -0.63, 0.44); // face to nose
  s.bezierCurveTo(-0.62, 0.33, -0.52, 0.29, -0.42, 0.31); // muzzle
  s.bezierCurveTo(-0.30, 0.33, -0.22, 0.42, -0.14, 0.50); // mouth / jaw
  s.bezierCurveTo(-0.22, 0.30, -0.26, 0.12, -0.34, 0);    // throat to chest

  const eye = new THREE.Path();
  eye.absarc(-0.16, 1.02, 0.045, 0, Math.PI * 2, true);
  s.holes.push(eye);

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.40, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.06,
    bevelSegments: 4, curveSegments: 24,
  });
  geo.center();
  const head = mesh(geo, mat, 0, 1.02, 0);
  head.rotation.y = 0.06;
  g.add(head);
  const eyeBall = mesh(new THREE.SphereGeometry(0.05, 20, 14), gloss(NAVY, 0.25), -0.17, 1.30, 0.27);
  eyeBall.scale.z = 0.45;
  g.add(eyeBall);

  // Mane ridges — glossy beads down the back of the neck.
  for (let i = 0; i < 4; i++) {
    const t = i / 3;
    const bead = mesh(new THREE.SphereGeometry(0.11 - t * 0.02, 24, 18), mat,
      0.30 + t * 0.14, 1.52 - t * 0.62, -0.10);
    bead.scale.set(0.75, 1.25, 0.75);
    bead.rotation.z = -0.35;
    g.add(bead);
  }
  return g;
}

interface Built {
  group: THREE.Group;
  update: (p: number, t: number) => void;
  camFrom: THREE.Vector3;
  camTo: THREE.Vector3;
  look: THREE.Vector3;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = THREE.MathUtils.lerp;

function buildChess(): Built {
  const group = new THREE.Group();
  const ivory = gloss(IVORY, 0.14);
  const violet = gloss(VIOLET, 0.18);
  const orange = gloss(0xe85d04, 0.38); orange.envMapIntensity = 0.32;
  const purple = gloss(0x6d28d9, 0.28); purple.envMapIntensity = 0.45;
  const navy = gloss(NAVY, 0.2);

  // Board frame + glossy tiles.
  const frame = mesh(new RoundedBoxGeometry(8.7, 0.34, 8.7, 4, 0.10), navy, 0, -0.18, 0);
  group.add(frame);
  const tileGeo = new RoundedBoxGeometry(0.97, 0.16, 0.97, 2, 0.03);
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const dark = (r + c) % 2 === 1;
      group.add(mesh(tileGeo, dark ? violet : ivory, c - 3.5, 0.06, r - 3.5));
    }
  }

  const place = (piece: THREE.Group, c: number, r: number, s = 1) => {
    piece.position.set(c - 3.5, 0.14, r - 3.5);
    piece.scale.setScalar(s);
    group.add(piece);
    return piece;
  };

  // Back rank drama + pawns. Hero knight starts front-left.
  place(king(violet), 5.6, 0.7, 1.35);
  place(queen(ivory, orange), 4.2, 0.5, 1.3);
  place(rook(navy), 7.0, 1.6, 1.25);
  place(bishop(violet), 2.6, 0.9, 1.2);
  place(rook(ivory), 0.6, 1.8, 1.15);
  place(pawn(ivory), 1.6, 3.4, 1.1);
  place(pawn(violet), 6.2, 3.2, 1.1);
  place(pawn(purple), 3.1, 2.7, 0.95);
  const hero = place(knight(orange), 2.3, 5.2, 1.28);
  hero.rotation.y = -0.08;

  // Glowing landing square for the knight's L-move.
  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.94, 0.94),
    new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0 }),
  );
  glow.rotation.x = -Math.PI / 2;
  glow.position.set(4.3 - 3.5, 0.16, 4.2 - 3.5);
  group.add(glow);

  // More Games companions — generic arcade motion, deliberately not chess:
  // joystick, dice, target rings and bouncing play shapes around the board.
  const arcade = new THREE.Group();
  const joyBase = mesh(new THREE.CylinderGeometry(0.72, 0.88, 0.34, 40), navy, -3.95, 0.18, 3.9);
  const joyStick = mesh(new THREE.CylinderGeometry(0.11, 0.14, 1.25, 20), gloss(IVORY, 0.18), -3.95, 0.92, 3.9);
  joyStick.rotation.z = -0.18;
  const joyBall = mesh(new THREE.SphereGeometry(0.42, 40, 30), gloss(ORANGE, 0.10), -4.17, 1.62, 3.9);
  const dice = mesh(new RoundedBoxGeometry(1.05, 1.05, 1.05, 4, 0.16), gloss(BLUE, 0.14), 4.15, 0.72, 3.9);
  const ringA = mesh(new THREE.TorusGeometry(0.78, 0.17, 24, 56), gloss(PURPLE, 0.12), 4.35, 2.9, 2.4);
  const ringB = mesh(new THREE.TorusGeometry(0.52, 0.14, 24, 48), gloss(ORANGE, 0.12), -4.15, 3.35, 1.9);
  const playBall = mesh(new THREE.SphereGeometry(0.52, 40, 30), gloss(INDIGO, 0.10), 3.65, 1.15, 4.6);
  const blockA = mesh(new RoundedBoxGeometry(0.72, 0.72, 0.72, 3, 0.12), gloss(PURPLE, 0.14), -3.35, 1.05, 4.7);
  const blockB = mesh(new RoundedBoxGeometry(0.56, 0.56, 0.56, 3, 0.10), gloss(0xffc46b, 0.14), 4.7, 1.9, 4.4);
  arcade.add(joyBase, joyStick, joyBall, dice, ringA, ringB, playBall, blockA, blockB);
  group.add(arcade);

  // Soft shadow catcher under the board.
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 30),
    new THREE.ShadowMaterial({ opacity: 0.16 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.36;
  ground.receiveShadow = true;
  group.add(ground);

  return {
    group,
    camFrom: new THREE.Vector3(-3.0, 7.4, 13.6),
    camTo: new THREE.Vector3(2.6, 6.2, 12.4),
    look: new THREE.Vector3(0.7, 0.2, 0),
    update: (p, t) => {
      const move = ease(seg(p, 0.18, 0.78));
      // Knight L-move: two squares across, one forward, with a real arc.
      hero.position.x = lerp(2.3 - 3.5, 4.3 - 3.5, move);
      hero.position.z = lerp(5.2 - 3.5, 4.2 - 3.5, move);
      hero.position.y = 0.14 + Math.sin(move * Math.PI) * 1.15;
      hero.rotation.y = -0.08 + Math.sin(move * Math.PI) * -0.45;
      (glow.material as THREE.MeshBasicMaterial).opacity =
        0.38 * seg(p, 0.35, 0.6) * (1 - seg(p, 0.85, 1));
      group.rotation.y = lerp(-0.14, 0.10, ease(p)) + Math.sin(t * 0.25) * 0.012;
      // Arcade companions keep moving on their own rhythm.
      joyStick.rotation.z = -0.18 + Math.sin(t * 1.7) * 0.16;
      joyBall.position.x = -4.17 + Math.sin(t * 1.7) * 0.20;
      joyBall.position.y = 1.62 + Math.abs(Math.sin(t * 1.7)) * 0.06;
      dice.rotation.set(t * 0.45, t * 0.62, t * 0.28);
      dice.position.y = 0.72 + Math.abs(Math.sin(t * 1.45)) * 0.34;
      ringA.rotation.set(t * 0.7, t * 0.5, 0); ringA.position.y = 2.9 + Math.sin(t * 1.25) * 0.22;
      ringB.rotation.set(t * 0.55, t * 0.8, 0); ringB.position.y = 3.3 + Math.sin(t * 1.5 + 1) * 0.20;
      playBall.position.y = 1.15 + Math.abs(Math.sin(t * 2.0)) * 0.62;
      blockA.rotation.set(t * 0.5, t * 0.7, 0); blockA.position.y = 1.05 + Math.sin(t * 1.6) * 0.18;
      blockB.rotation.set(t * 0.65, t * 0.45, 0); blockB.position.y = 1.9 + Math.sin(t * 1.35 + 2) * 0.20;
    },
  };
}

function buildClasses(): Built {
  const group = new THREE.Group();
  const blue = gloss(BLUE, 0.15);
  const orange = gloss(ORANGE, 0.14);
  const purple = gloss(PURPLE, 0.16);
  const ivory = gloss(IVORY, 0.18);
  const navy = gloss(NAVY, 0.2);

  // Big glass board slab.
  const board = mesh(new RoundedBoxGeometry(4.6, 3.1, 0.22, 5, 0.12), navy, 0, 1.9, -1.2);
  group.add(board);
  const screen = mesh(new RoundedBoxGeometry(4.25, 2.75, 0.06, 4, 0.08),
    new THREE.MeshPhysicalMaterial({
      color: 0x1d3f7d, roughness: 0.08, clearcoat: 1, envMapIntensity: 1.4,
      emissive: 0x0d2a5e, emissiveIntensity: 0.55,
    }), 0, 1.9, -1.06);
  group.add(screen);
  // Attendance rows on the board — glossy pills, one orange tick sphere.
  const rows: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const row = mesh(new RoundedBoxGeometry(3.2 - i * 0.55, 0.34, 0.10, 3, 0.15),
      i === 0 ? ivory : blue, -0.35 + i * 0.28, 2.62 - i * 0.72, -0.98);
    rows.push(row);
    group.add(row);
  }
  const tick = mesh(new THREE.SphereGeometry(0.30, 36, 26), orange, 1.72, 2.62, -0.92);
  group.add(tick);

  // Student desks: capsule bodies with sphere heads, three depth rows.
  const students: THREE.Group[] = [];
  const mats = [blue, orange, purple, gloss(INDIGO, 0.16)];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      const s = new THREE.Group();
      const desk = mesh(new RoundedBoxGeometry(1.05, 0.16, 0.62, 3, 0.06), ivory, 0, 0.52, 0.12);
      const legL = mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.52, 12), navy, -0.42, 0.26, 0.12);
      const legR = legL.clone(); legR.position.x = 0.42;
      const body = mesh(new THREE.CapsuleGeometry(0.24, 0.34, 8, 20), mats[(r + c) % 4], 0, 0.78, -0.28);
      const head = mesh(new THREE.SphereGeometry(0.21, 32, 24), gloss(0xf2c49b, 0.35), 0, 1.28, -0.28);
      s.add(desk, legL, legR, body, head);
      s.position.set((c - 1.5) * 1.55, 0, 1.9 - r * 1.15);
      s.scale.setScalar(1 - r * 0.14);
      students.push(s);
      group.add(s);
    }
  }

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 30),
    new THREE.ShadowMaterial({ opacity: 0.15 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.02;
  ground.receiveShadow = true;
  group.add(ground);

  return {
    group,
    camFrom: new THREE.Vector3(-3.4, 3.6, 9.6),
    camTo: new THREE.Vector3(2.6, 2.9, 8.8),
    look: new THREE.Vector3(0, 1.35, 0),
    update: (p, t) => {
      rows.forEach((row, i) => {
        const k = ease(seg(p, 0.12 + i * 0.16, 0.5 + i * 0.16));
        row.scale.x = 0.25 + 0.75 * k;
      });
      const tk = ease(seg(p, 0.45, 0.75));
      tick.scale.setScalar(0.01 + tk * (1 + Math.sin(t * 2.2) * 0.05));
      students.forEach((s, i) => {
        s.position.y = Math.abs(Math.sin(t * 1.6 + i * 0.9)) * 0.05 * seg(p, 0.3, 0.8);
      });
      group.rotation.y = lerp(-0.16, 0.12, ease(p));
    },
  };
}

function buildCrm(): Built {
  const group = new THREE.Group();
  const cols = [0x4a4ac8, 0x6d28d9, 0x2f6fe4, 0xe85d04];
  const heights = [1.7, 2.5, 3.3, 4.3];
  const pillars: THREE.Mesh[] = [];

  cols.forEach((c, i) => {
    const mat = gloss(c, 0.30); mat.envMapIntensity = 0.42;
    const pillar = mesh(new RoundedBoxGeometry(1.25, heights[i], 1.25, 5, 0.16),
      mat, (i - 1.5) * 1.95, heights[i] / 2, 0);
    pillars.push(pillar);
    group.add(pillar);
    // Glossy cap sphere on each pillar.
    group.add(mesh(new THREE.SphereGeometry(0.34, 36, 26), gloss(IVORY, 0.12),
      (i - 1.5) * 1.95, heights[i] + 0.34, 0));
  });

  // The customer — a glowing sphere travelling the pipeline.
  const customer = mesh(new THREE.SphereGeometry(0.52, 44, 32),
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff, roughness: 0.08, clearcoat: 1, envMapIntensity: 1.5,
      emissive: ORANGE, emissiveIntensity: 0.35,
    }));
  group.add(customer);
  const ring = mesh(new THREE.TorusGeometry(0.78, 0.07, 20, 56), gloss(ORANGE, 0.14));
  group.add(ring);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 30),
    new THREE.ShadowMaterial({ opacity: 0.15 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.02;
  ground.receiveShadow = true;
  group.add(ground);

  return {
    group,
    camFrom: new THREE.Vector3(-3.4, 4.0, 11.4),
    camTo: new THREE.Vector3(2.8, 3.3, 10.4),
    look: new THREE.Vector3(0, 1.9, 0),
    update: (p, t) => {
      pillars.forEach((pillar, i) => {
        const k = ease(seg(p, 0.05 + i * 0.15, 0.5 + i * 0.15));
        pillar.scale.y = 0.22 + 0.78 * k;
        pillar.position.y = (heights[i] * pillar.scale.y) / 2;
      });
      const travel = ease(seg(p, 0.15, 0.88));
      const x = lerp(-1.5 * 1.95, 1.18 * 1.95, travel);
      const baseY = lerp(heights[0], heights[3], travel) + 0.95;
      customer.position.set(x, baseY + Math.sin(travel * Math.PI * 3) * 0.28, 0.9);
      ring.position.copy(customer.position);
      ring.rotation.set(t * 0.7, t * 0.9, 0);
      group.rotation.y = lerp(-0.13, 0.11, ease(p));
    },
  };
}

function buildGames(): Built {
  const group = new THREE.Group();
  const knot = mesh(new THREE.TorusKnotGeometry(1.15, 0.38, 220, 36), gloss(ORANGE, 0.12), 0, 2.1, 0);
  const gem = mesh(new THREE.IcosahedronGeometry(0.85, 0), gloss(PURPLE, 0.10), -2.7, 3.3, -0.6);
  const ball = mesh(new THREE.SphereGeometry(0.72, 44, 32), gloss(BLUE, 0.10), 2.8, 1.1, 0.4);
  const ring = mesh(new THREE.TorusGeometry(1.05, 0.30, 28, 64), gloss(INDIGO, 0.13), 2.55, 3.6, -0.8);
  const joyBase = mesh(new THREE.CylinderGeometry(0.78, 0.96, 0.36, 40), gloss(NAVY, 0.16), -2.8, 0.18, 0.9);
  const joyStick = mesh(new THREE.CylinderGeometry(0.12, 0.15, 1.35, 20), gloss(IVORY, 0.16), -2.8, 0.98, 0.9);
  const joyBall = mesh(new THREE.SphereGeometry(0.46, 40, 30), gloss(ORANGE, 0.10), -3.02, 1.76, 0.9);
  const dice = mesh(new RoundedBoxGeometry(1.0, 1.0, 1.0, 4, 0.16), gloss(BLUE, 0.13), 2.9, 0.72, 1.5);
  const target = mesh(new THREE.TorusGeometry(0.72, 0.16, 24, 56), gloss(PURPLE, 0.12), -2.9, 3.8, -0.5);
  const small = mesh(new THREE.SphereGeometry(0.42, 36, 26), gloss(0xffc46b, 0.12), -1.4, 0.85, 1.2);
  group.add(knot, gem, ball, ring, joyBase, joyStick, joyBall, dice, target, small);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 30),
    new THREE.ShadowMaterial({ opacity: 0.15 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.02;
  ground.receiveShadow = true;
  group.add(ground);

  return {
    group,
    camFrom: new THREE.Vector3(-2.6, 3.4, 10.4),
    camTo: new THREE.Vector3(2.4, 2.8, 9.4),
    look: new THREE.Vector3(0, 2.0, 0),
    update: (p, t) => {
      knot.rotation.set(t * 0.32, t * 0.45, 0);
      knot.position.y = 2.1 + Math.sin(t * 1.1) * 0.16;
      gem.rotation.set(t * 0.5, t * 0.7, 0);
      gem.position.y = 3.3 + Math.sin(t * 1.3 + 1) * 0.22;
      ball.position.y = 1.1 + Math.abs(Math.sin(t * 1.8)) * 0.55;
      ring.rotation.set(t * 0.6, t * 0.4, 0);
      ring.position.y = 3.6 + Math.sin(t * 1.2 + 2) * 0.18;
      small.position.y = 0.85 + Math.abs(Math.sin(t * 2.3 + 0.6)) * 0.4;
      joyStick.rotation.z = -0.16 + Math.sin(t * 1.8) * 0.17;
      joyBall.position.x = -3.02 + Math.sin(t * 1.8) * 0.22;
      dice.rotation.set(t * 0.5, t * 0.68, t * 0.3);
      dice.position.y = 0.72 + Math.abs(Math.sin(t * 1.5)) * 0.36;
      target.rotation.set(t * 0.65, t * 0.5, 0);
      target.position.y = 3.8 + Math.sin(t * 1.3) * 0.2;
      group.rotation.y = lerp(-0.15, 0.15, ease(p));
    },
  };
}

const BUILDERS: Record<Product3DVariant, () => Built> = {
  chess: buildChess,
  classes: buildClasses,
  crm: buildCrm,
  games: buildGames,
};

export default function Product3D({
  variant,
  progress,
  className = '',
}: {
  variant: Product3DVariant;
  progress: MotionValue<number>;
  className?: string;
}) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);

    // Cinematic studio lighting: warm key, purple rim, orange fill.
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd9d2f2, 0.32));
    const key = new THREE.DirectionalLight(0xfff2e2, 2.6);
    key.position.set(6, 11, 7);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -8; key.shadow.camera.right = 8;
    key.shadow.camera.top = 8; key.shadow.camera.bottom = -8;
    key.shadow.bias = -0.0004;
    key.shadow.radius = 6;
    scene.add(key);
    const rim = new THREE.PointLight(PURPLE, 24, 40);
    rim.position.set(-8, 5, -6);
    scene.add(rim);
    const fill = new THREE.PointLight(ORANGE, 11, 34);
    fill.position.set(8, 2.5, 5);
    scene.add(fill);

    const built = BUILDERS[variant]();
    scene.add(built.group);

    // Mouse parallax — depth you can feel.
    let mouseX = 0;
    let mouseY = 0;
    const onMouse = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMouse, { passive: true });

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    let raf = 0;
    const clock = new THREE.Clock();
    const camPos = new THREE.Vector3();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const rect = mount.getBoundingClientRect();
      if (rect.bottom < -80 || rect.top > window.innerHeight + 80) return;
      const p = progress.get();
      const t = clock.getElapsedTime();
      built.update(p, t);
      const aspect = camera.aspect;
      built.group.position.x = variant === 'chess' ? (aspect > 1.15 ? 1.15 : 0.25) : 0;
      built.group.position.y = variant === 'chess' ? (aspect < 0.8 ? -1.85 : -1.12) : 0;
      const distScale = aspect < 0.8 ? 1.16 : aspect < 1.15 ? 1.14 : 1;
      camPos.lerpVectors(built.camFrom, built.camTo, ease(clamp01(p)));
      camPos.multiplyScalar(distScale);
      camPos.x += mouseX * 0.55;
      camPos.y += -mouseY * 0.35;
      if (camera.position.lengthSq() === 0) camera.position.copy(camPos);
      else camera.position.lerp(camPos, 0.08);
      camera.lookAt(built.look);
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMouse);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mat = obj.material as THREE.Material | THREE.Material[];
          (Array.isArray(mat) ? mat : [mat]).forEach((m) => m.dispose());
        }
      });
      pmrem.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, [variant, progress]);

  return <div ref={mountRef} aria-hidden="true" className={className} />;
}
