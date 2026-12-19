import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMultimodalInput, evaluateDecision, compareDecisions } from '../src/decision-lab.js';

const sampleQuestions = {
  is_ok: { type: 'noul', instructions: 'Everything ok?' },
  pick: { type: 'choice', instructions: 'Pick one', criteria: { a: 'A', b: 'B' } },
  rate: { type: 'score', instructions: 'Rate it', criteria: ['Low', 'High'] },
};

test('evaluateDecision validates input via shared schema and distinguishes external abort from timeout', async () => {
  await assert.rejects(
    () =>
      evaluateDecision({
        model: 'gemini-decision-2',
        input: '   ',
        questions: { is_ok: sampleQuestions.is_ok },
      }),
    /input/i
  );

  const prevFetch = globalThis.fetch;
  globalThis.fetch = (_url, { signal }) =>
    new Promise((_resolve, reject) => {
      signal.addEventListener('abort', () => {
        const err = new Error('Aborted');
        err.name = 'AbortError';
        reject(err);
      });
    });

  const external = new AbortController();
  setTimeout(() => external.abort(), 15);
  try {
    await assert.rejects(
      () =>
        evaluateDecision({
          model: 'gemini-decision-2',
          input: 'hello',
          questions: { is_ok: sampleQuestions.is_ok },
          timeoutMs: 5000,
          signal: external.signal,
        }),
      /cancelada/i
    );
  } finally {
    globalThis.fetch = prevFetch;
  }
});

test('buildMultimodalInput strips mime parameters before sending media blocks', () => {
  const blocks = buildMultimodalInput({
    text: 'clip',
    attachment: { mimeType: 'audio/webm; codecs=opus', data: 'AAAA' },
  });
  assert.equal(blocks[1].mime_type, 'audio/webm');
});

test('evaluateDecision aborts stalled JSON body reads and compareDecisions aborts sibling on failure', async () => {
  const prevFetch = globalThis.fetch;
  globalThis.fetch = async (_url, { signal }) => ({
    ok: true,
    headers: { get: () => 'application/json' },
    json: () =>
      new Promise((_resolve, reject) => {
        signal.addEventListener('abort', () => {
          const err = new Error('Aborted');
          err.name = 'AbortError';
          reject(err);
        });
      }),
  });

  try {
    await assert.rejects(
      () =>
        evaluateDecision({
          model: 'gemini-decision-2',
          input: 'hello',
          questions: { is_ok: sampleQuestions.is_ok },
          timeoutMs: 25,
        }),
      /excedeu o tempo limite/i
    );
  } finally {
    globalThis.fetch = prevFetch;
  }

  let siblingAborted = false;
  globalThis.fetch = async (_url, { body, signal }) => {
    const req = JSON.parse(body);
    if (req.model === 'gemini-decision-2') {
      return {
        ok: false,
        status: 500,
        headers: { get: () => 'application/json' },
        json: async () => ({ error: { code: 'boom', message: 'D2 failed' } }),
      };
    }
    return new Promise((_resolve, reject) => {
      signal.addEventListener('abort', () => {
        siblingAborted = true;
        const err = new Error('Aborted');
        err.name = 'AbortError';
        reject(err);
      });
    });
  };

  try {
    await assert.rejects(
      () => compareDecisions({ input: 'hello', questions: { is_ok: sampleQuestions.is_ok } }),
      /D2 failed/
    );
    assert.equal(siblingAborted, true);
  } finally {
    globalThis.fetch = prevFetch;
  }
});

test('evaluateDecision aborts hanging proxy requests after timeoutMs', async () => {
  const prevFetch = globalThis.fetch;
  globalThis.fetch = (_url, { signal }) =>
    new Promise((_resolve, reject) => {
      signal.addEventListener('abort', () => {
        const err = new Error('Aborted');
        err.name = 'AbortError';
        reject(err);
      });
    });

  try {
    await assert.rejects(
      () =>
        evaluateDecision({
          model: 'gemini-decision-2',
          input: 'hello',
          questions: { is_ok: sampleQuestions.is_ok },
          timeoutMs: 25,
        }),
      /excedeu o tempo limite/i
    );
  } finally {
    globalThis.fetch = prevFetch;
  }
});

test('compareDecisions computes noul, choice, and score deltas from both model responses', async () => {
  const prevFetch = globalThis.fetch;
  globalThis.fetch = async (_url, { body }) => {
    const req = JSON.parse(body);
    const isD2 = req.model === 'gemini-decision-2';
    return {
      ok: true,
      headers: { get: () => 'application/json; charset=utf-8' },
      json: async () => ({
        model: req.model,
        elapsedMs: isD2 ? 120 : 100,
        answers: {
          is_ok: { type: 'noul', noul: isD2 ? 0.8 : 0.6, confidence: isD2 ? 0.9 : 0.7 },
          pick: { type: 'choice', choice: isD2 ? 'a' : 'b', confidence: isD2 ? 0.75 : 0.55 },
          rate: { type: 'score', score: isD2 ? 1.5 : 1.0, confidence: isD2 ? 0.8 : 0.5 },
        },
        usage: { total_input_tokens: 10, total_output_tokens: 0 },
      }),
    };
  };

  try {
    const cmp = await compareDecisions({ input: 'hello', questions: sampleQuestions });
    assert.equal(cmp.latencyDeltaMs, 20);
    assert.equal(cmp.diffs.is_ok.noulDelta, 0.2);
    assert.equal(cmp.diffs.pick.sameChoice, false);
    assert.equal(cmp.diffs.pick.choice2, 'a');
    assert.equal(cmp.diffs.pick.choice1, 'b');
    assert.equal(cmp.diffs.rate.scoreDelta, 0.5);
  } finally {
    globalThis.fetch = prevFetch;
  }
});
