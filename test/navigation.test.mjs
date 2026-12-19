import test from 'node:test';
import assert from 'node:assert/strict';
import { createNavigation } from '../src/navigation.js';

function makePlace(colliders = []) {
  return {
    bounds: { minX: -10, maxX: 10, minZ: -10, maxZ: 10 },
    isWalkable: (x, z) => Math.abs(x) <= 9.5 && Math.abs(z) <= 9.5,
    groundHeight: () => 0,
    colliders,
    walkSurfaces: [],
  };
}

test('navigation rejects invalid bounds and blocks movement into colliders with sliding', () => {
  assert.throws(
    () =>
      createNavigation({
        bounds: { minX: 5, maxX: 5, minZ: -5, maxZ: 5 },
        isWalkable: () => true,
        groundHeight: () => 0,
      }),
    TypeError
  );

  const nav = createNavigation(
    makePlace([{ minX: 2, maxX: 4, minZ: -2, maxZ: 2 }])
  );
  assert.equal(nav.valid(0, 0), true);
  assert.equal(nav.valid(3, 0), false);

  const player = { x: 1.5, z: 0 };
  nav.move(player, 2, 1.5);
  assert.ok(player.x < 2 - nav.radius + 1e-3, `Expected X blocked before collider, got ${player.x}`);
  assert.ok(player.z > 1.0, `Expected Z sliding to continue, got ${player.z}`);
});
