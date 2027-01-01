import assert from 'node:assert/strict';
import { canRecordDemo42Receipt, demo42Defaults, demo42Options, simulateDemo42 } from '../src/data/demo42.js';

const expected = {
  ausente: { verdict: 'BLOQUEADA', receipt: null },
  falhou: { verdict: 'BLOQUEADA', receipt: { candidate: 3, code: 1 } },
  aprovado: { verdict: 'PRONTA PARA REVISÃO', receipt: { candidate: 3, code: 0 } },
  antigo: { verdict: 'BLOQUEADA', receipt: { candidate: 2, code: 0 } },
};

assert.deepEqual(simulateDemo42(), simulateDemo42(demo42Defaults));
let checked = 0;

for (const { value: document } of demo42Options.document) {
  for (const { value: mcp } of demo42Options.mcp) {
    for (const { value: cli } of demo42Options.cli) {
      for (const { value: receipt } of demo42Options.receipt) {
        const outcome = simulateDemo42({ document, mcp, cli, receipt });
        const reference = cli === 'disponivel' ? expected[receipt] : { verdict: 'INCONCLUSIVA', receipt: null };
        assert.equal(outcome.verdict, reference.verdict);
        assert.deepEqual(outcome.stages.map(({ id }) => id), ['eve', 'mcp', 'openrag', 'cli', 'review']);
        assert.equal(outcome.stages.at(-1).body, outcome.next);
        assert.ok(outcome.stages.at(-1).detail.endsWith(outcome.verdict));
        if (reference.receipt) {
          assert.equal(outcome.receipt.candidate, reference.receipt.candidate);
          assert.equal(outcome.receipt.code, reference.receipt.code);
          assert.match(outcome.receipt.path, /^evidencias\/.*-AC-2\.json$/);
        } else {
          assert.equal(outcome.receipt, null);
        }
        if (mcp === 'indisponivel') assert.match(outcome.stages[2].detail, /Sem resposta/);
        if (cli === 'indisponivel') assert.match(outcome.stages[3].detail, /sem retorno/);
        const canRecord = cli === 'disponivel' && ['ausente', 'antigo'].includes(receipt);
        assert.equal(canRecordDemo42Receipt({ cli, receipt }), canRecord);
        checked += 1;
      }
    }
  }
}

console.log(`DEMO-42: ${checked} combinações de fontes, disponibilidade e recibos verificadas.`);
