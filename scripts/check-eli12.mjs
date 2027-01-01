import assert from 'node:assert/strict';
import { districts } from '../src/data/eve-openrag.js';
import { eveEli12 } from '../src/data/eli12-eve.js';
import { openragEli12 } from '../src/data/eli12-openrag.js';
import { fabricaEli12 } from '../src/data/eli12-fabrica.js';

const activities = { eve: eveEli12, openrag: openragEli12, fabrica: fabricaEli12 };
const totals = { lessons: 0, steps: 0, choices: 0, examples: 0 };

function requireText(record, keys, context) {
  for (const key of keys) {
    assert.ok(typeof record[key] === 'string' && record[key].trim(), context + ': ' + key);
  }
}

for (const district of districts) {
  const content = activities[district.id];
  assert.deepEqual(new Set(Object.keys(content)), new Set(district.lessons.map(lesson => lesson.id)));
  for (const [id, entry] of Object.entries(content)) {
    requireText(entry, ['simple', 'analogy', 'boundary'], id);
    requireText(entry.diagram, ['title'], id);
    assert.ok(entry.diagram.steps.length >= 3 && entry.diagram.steps.length <= 5, id + ': etapas');
    for (const step of entry.diagram.steps) requireText(step, ['label', 'detail', 'artifact'], id);
    requireText(entry.experiment, ['prompt'], id);
    assert.ok(entry.experiment.options.length >= 2, id + ': alternativas');
    assert.equal(new Set(entry.experiment.options.map(option => option.label)).size, entry.experiment.options.length);
    for (const option of entry.experiment.options) {
      requireText(option, ['label', 'result', 'reason'], id);
      assert.ok(['good', 'warn', 'info'].includes(option.tone), id + ': tom');
    }
    assert.ok(entry.examples.length >= 2, id + ': exemplos');
    for (const example of entry.examples) requireText(example, ['title', 'situation', 'action', 'evidence'], id);
    totals.lessons += 1;
    totals.steps += entry.diagram.steps.length;
    totals.choices += entry.experiment.options.length;
    totals.examples += entry.examples.length;
  }
}

console.log('ELI12: ' + totals.lessons + ' aulas, ' + totals.steps + ' etapas, '
  + totals.choices + ' situações comparáveis e ' + totals.examples + ' aplicações verificadas.');
