import test from 'node:test';
import assert from 'node:assert/strict';
import { createOverlayController } from '../src/overlay-controller.js';

test('overlay controller keeps at most one active panel and closes idempotently', () => {
  const events = [];
  const overlays = createOverlayController({
    panels: {
      map: {
        open: () => events.push('map:open'),
        close: () => events.push('map:close'),
      },
      graph: {
        open: (focus) => events.push(`graph:open:${focus ?? ''}`),
        close: () => events.push('graph:close'),
      },
    },
    onChange: (next, prev) => events.push(`change:${prev ?? 'none'}->${next ?? 'none'}`),
  });

  assert.equal(overlays.active, null);
  assert.equal(overlays.close(), false);

  overlays.open('map');
  assert.equal(overlays.active, 'map');
  assert.equal(overlays.isOpen('map'), true);
  assert.equal(overlays.close('graph'), false);
  assert.equal(overlays.active, 'map');

  overlays.open('graph', 'tdd');
  assert.equal(overlays.active, 'graph');
  assert.equal(overlays.isOpen('map'), false);

  assert.equal(overlays.toggle('graph'), false);
  assert.equal(overlays.active, null);
  assert.equal(overlays.isOpen(), false);

  assert.deepEqual(events, [
    'map:open',
    'change:none->map',
    'map:close',
    'graph:open:tdd',
    'change:map->graph',
    'graph:close',
    'change:graph->none',
  ]);
});

test('overlay controller resets active state and notifies onChange if switching open handler throws', () => {
  const changes = [];
  const overlays = createOverlayController({
    panels: {
      map: {
        open() {},
        close() {},
      },
      broken: {
        open() {
          throw new Error('boom');
        },
        close() {},
      },
    },
    onChange: (next, prev) => changes.push(`${prev ?? 'none'}->${next ?? 'none'}`),
  });

  overlays.open('map');
  assert.throws(() => overlays.open('broken'), /boom/);
  assert.equal(overlays.active, null);
  assert.equal(overlays.isOpen(), false);
  assert.deepEqual(changes, ['none->map', 'map->none']);
});
