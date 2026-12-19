import test from 'node:test';
import assert from 'node:assert/strict';
import {
  REL_TYPES,
  ALL_REL_TYPES_PATTERN,
  sanitizeFulltextTerm,
} from '../src/relate-helpers.js';

test('relate relationship pattern includes every mapped type plus OUTRA fallback', () => {
  const parts = ALL_REL_TYPES_PATTERN.split('|');
  for (const type of Object.values(REL_TYPES)) {
    assert.ok(parts.includes(type), `Missing ${type} in ${ALL_REL_TYPES_PATTERN}`);
  }
  assert.ok(parts.includes('OUTRA'));
});

test('sanitizeFulltextTerm formats plain words safely and keeps explicit Lucene syntax', () => {
  assert.equal(sanitizeFulltextTerm(''), '');
  assert.equal(sanitizeFulltextTerm('   '), '');
  assert.equal(sanitizeFulltextTerm('teste bug'), 'teste* OR bug*');
  assert.equal(sanitizeFulltextTerm('codigo OR test*'), 'codigo OR test*');
  assert.equal(sanitizeFulltextTerm('a!b c?'), 'ab* OR c*');
});
