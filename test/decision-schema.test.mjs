import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MEDIA_LIMITS,
  SAFETY_MESSAGES,
  parseApiError,
  validateQuestions,
  validateDecisionPayload,
} from '../src/decision-schema.js';
import {
  buildRouterQuestions,
  buildPrinciplesQuestions,
  buildCompareDefaultQuestions,
  buildMultimodalInput,
  normalizeResolution,
} from '../src/decision-lab.js';

test('built-in question suites pass shared schema validation within API bounds', () => {
  for (const build of [buildRouterQuestions, buildPrinciplesQuestions, buildCompareDefaultQuestions]) {
    const questions = build();
    assert.doesNotThrow(() => validateQuestions(questions));
    assert.equal(
      validateDecisionPayload({ model: 'gemini-decision-2', input: 'test input', questions }),
      null
    );
    for (const q of Object.values(questions)) {
      if (q.type === 'choice') {
        assert.ok(Object.keys(q.criteria).length <= MEDIA_LIMITS.maxChoiceOptions);
      }
      if (q.type === 'score') {
        assert.ok(q.criteria.length <= MEDIA_LIMITS.maxScoreLevels);
      }
    }
  }
});

test('client and server validators reject the same malformed question payloads', () => {
  const cases = [
    { q1: { type: 'banana', instructions: 'ok' } },
    { q1: { type: 'noul', instructions: '   ' } },
    { q1: { type: 'choice', instructions: 'pick', criteria: { only: 'one' } } },
    { q1: { type: 'score', instructions: 'rate', criteria: ['low', ''] } },
    { q1: 'not-an-object' },
    { 'bad key!': { type: 'noul', instructions: 'ok' } },
  ];

  for (const questions of cases) {
    assert.throws(() => validateQuestions(questions));
    const serverErr = validateDecisionPayload({
      model: 'gemini-decision-2',
      input: 'hello',
      questions,
    });
    assert.equal(typeof serverErr, 'string');
    assert.ok(serverErr.length > 0);
  }
});

test('multimodal input builder strips resolution on audio and caps ultra_high on video', () => {
  assert.equal(normalizeResolution('audio', 'high'), undefined);
  assert.equal(normalizeResolution('video', 'ultra_high'), 'high');
  assert.equal(normalizeResolution('image', 'ultra_high'), 'ultra_high');

  const input = buildMultimodalInput({
    text: 'Check this clip',
    attachment: { mimeType: 'video/mp4', data: 'AAAA', resolution: 'ultra_high' },
  });
  assert.equal(input.length, 2);
  assert.equal(input[1].type, 'video');
  assert.equal(input[1].resolution, 'high');
});

test('parseApiError unwraps nested JSON errors, maps safety codes, and clamps HTTP status', () => {
  const nested = parseApiError(
    { status: 429, message: JSON.stringify({ error: { code: 'rate_limit', message: 'Quota hit' } }) },
    'Fallback'
  );
  assert.deepEqual(nested, { status: 429, code: 'rate_limit', message: 'Quota hit' });

  const safety = parseApiError(
    { code: 'safety', message: 'blocked reason' },
    'Fallback',
    SAFETY_MESSAGES
  );
  assert.equal(safety.code, 'safety');
  assert.ok(safety.message.includes(SAFETY_MESSAGES.safety));
  assert.ok(safety.message.includes('blocked reason'));

  const clamped = parseApiError({ status: 999, message: 'boom' }, 'Fallback');
  assert.equal(clamped.status, 500);
  assert.equal(clamped.message, 'boom');

  const protoCode = parseApiError({ code: 'toString', message: 'real err' }, 'Fallback', SAFETY_MESSAGES);
  assert.equal(protoCode.message, 'real err');

  const wrappedSafety = parseApiError(
    { message: JSON.stringify({ error: { code: 'safety', message: 'detail' } }) },
    'Fallback',
    SAFETY_MESSAGES
  );
  assert.ok(wrappedSafety.message.includes(SAFETY_MESSAGES.safety));
  assert.ok(wrappedSafety.message.includes('detail'));
});

test('validation rejects empty object input, null array items, and blank choice descriptions', () => {
  assert.ok(validateDecisionPayload({ model: 'gemini-decision-2', input: {}, questions: { q: { type: 'noul', instructions: 'ok' } } }));
  assert.ok(validateDecisionPayload({ model: 'gemini-decision-2', input: [null], questions: { q: { type: 'noul', instructions: 'ok' } } }));
  assert.throws(() => validateQuestions({ q: { type: 'noul', instructions: [null] } }));
  assert.throws(() => validateQuestions({ q: { type: 'choice', instructions: 'pick', criteria: { a: 'ok', b: '   ' } } }));
});
