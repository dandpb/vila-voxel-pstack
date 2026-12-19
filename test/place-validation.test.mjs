import test from 'node:test';
import assert from 'node:assert/strict';
import { validatePlace } from '../src/place-validation.js';
import { walkFov } from '../src/fov.js';

function makeValidPlace() {
  return {
    title: 'Vila Teste',
    group: { isObject3D: true },
    bounds: { minX: -10, maxX: 10, minZ: -10, maxZ: 10 },
    isWalkable: () => true,
    groundHeight: () => 0,
    spawn: { x: 0, z: 0, yaw: 0 },
    pois: [{ id: 'p1', name: 'Ponto 1', x: 1, z: 1, yaw: 0 }],
    overview: { position: [0, 10, 10], target: [0, 0, 0], minDistance: 2, maxDistance: 40 },
    tour: {
      duration: 10,
      keys: [
        { t: 0, position: [0, 5, 5], target: [0, 0, 0] },
        { t: 10, position: [2, 5, 5], target: [0, 0, 0] },
      ],
      chapters: [{ start: 0, kicker: 'A', title: 'B' }],
    },
    navigation: { radius: 0.28, speed: 3.6, maxStep: 0.45 },
    colliders: [{ minX: 2, maxX: 3, minZ: 2, maxZ: 3 }],
    walkSurfaces: [{ minX: -2, maxX: 2, minZ: -2, maxZ: 2, y: 0.1 }],
    map: {
      polygons: [{ points: [[0, 0], [1, 0], [1, 1]] }],
      paths: [{ points: [[0, 0], [1, 1]] }],
      points: [{ x: 0, z: 0 }],
    },
  };
}

test('validatePlace accepts a minimal valid place and catches contract violations', () => {
  assert.deepEqual(validatePlace(makeValidPlace()), []);

  const broken = makeValidPlace();
  broken.title = '  ';
  broken.bounds = { minX: 10, maxX: 10, minZ: 0, maxZ: 5 };
  broken.tour.keys[1].t = 9;
  broken.pois.push({ id: 'p1', name: '', x: 0, z: 0, yaw: 0 });
  broken.colliders.push({ minX: 4, maxX: 4, minZ: 0, maxZ: 1 });
  const errors = validatePlace(broken);
  assert.ok(errors.length >= 5, `Expected multiple contract errors, got ${errors.length}: ${errors.join('; ')}`);
});

test('walkFov preserves base FOV on widescreen and widens narrow viewports up to max', () => {
  assert.equal(walkFov(16 / 9), 70);
  assert.equal(walkFov(0), 70);
  const portrait = walkFov(9 / 19.5);
  assert.ok(portrait > 70 && portrait <= 102, `Expected widened portrait FOV, got ${portrait}`);
  assert.equal(walkFov(0.05), 102);
});
