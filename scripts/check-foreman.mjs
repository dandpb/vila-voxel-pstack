import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { ref, cases, initial, nextStage, route, outcome, steps } from '../src/data/foreman-casos.js';
import { lessonFor } from '../src/data/foreman-aula.js';
import { conceptGroups } from '../src/data/foreman-conceitos.js';

const paths = new Set();
const concepts = conceptGroups.flatMap(group => group.items);
assert.equal(concepts.length, 24);
for (const item of concepts) {
  assert.ok(item.name && item.simple && item.example && (item.docs || item.path));
  if (item.path) paths.add(item.path);
  if (item.docs) assert.match(item.docs, /^https:\/\/eve\.dev\/docs\//);
}
assert.deepEqual(cases.map(item => route(item.signals)), ['pipeline', 'clarify', 'answer', 'duplicate', 'pipeline']);

function simulate(item, evidence, sequence) {
  const state = initial();
  const visited = [];
  while (!['end', 'handoff', 'stopped', 'rejected'].includes(state.stage)) {
    assert.ok(visited.length < 14);
    visited.push(state.stage);
    assert.ok(steps[state.stage]);
    if (state.stage === 'review') state.evidence = evidence[state.revision];
    const lesson = lessonFor(item, state, 'DEMO-42');
    assert.ok(lesson.options[lesson.correct] && lesson.hint && lesson.why && lesson.path);
    if (state.stage === 'triage') assert.equal(lesson.correct, route(item.signals));
    for (const path of [lesson.path, lesson.extraPath]) if (path) paths.add(path);
    const next = nextStage(item, state);
    if (state.stage === 'review' && next === 'implement') state.revision++;
    state.stage = next;
  }
  assert.ok(outcome[state.stage === 'end' ? route(item.signals) : state.stage]);
  assert.equal([...visited, state.stage].join(' '), 'intake triage ' + sequence);
}
simulate(cases[0], ['missing','pass'], 'analysis implement review implement review draft handoff');
simulate(cases[0], ['missing','missing','missing'], 'analysis implement review implement review implement review stopped');
simulate(cases[0], ['wrong'], 'analysis implement review rejected');
simulate(cases[1], [], 'clarify end');
simulate(cases[2], [], 'answer end');
simulate(cases[3], [], 'duplicate end');
simulate(cases[4], ['pass'], 'research analysis implement review draft handoff');
console.log('Foreman: 24 conceitos, 5 pedidos e 7 caminhos verificados.');

// Opcional. Execute somente com uma cópia local confiável do template.
if (process.argv[2]) {
  const root = resolve(process.argv[2]);
  assert.equal(execFileSync('git', ['rev-parse','HEAD'], { cwd: root, encoding: 'utf8' }).trim(), ref);
  for (const path of paths) assert.ok(existsSync(resolve(root, path.split('#')[0])), path);
  const { createServer } = await import('vite');
  const server = await createServer({
    root, configFile: false, envFile: false, appType: 'custom', optimizeDeps: { noDiscovery: true },
    server: { middlewareMode: true, hmr: false, watch: null },
  });
  try {
    const { laneFor, WORK_ITEM_TYPES } = await server.ssrLoadModule('/agent/lib/triage/decisions.ts');
    let count = 0;
    for (const type of WORK_ITEM_TYPES) for (const actionable of [true, false]) {
      for (const duplicates of [[], [17]]) for (const needs_clarification of [true, false]) {
        const signals = { type, actionable, duplicates, needs_clarification };
        assert.equal(route(signals), laneFor(signals));
        count++;
      }
    }
    for (const item of cases) console.log(item.name + ' → ' + laneFor(item.signals));
    console.log('laneFor oficial: ' + count + ' combinações coincidem com a simulação. Revisão ' + ref.slice(0,7));
  } finally {
    await server.close();
  }
}
