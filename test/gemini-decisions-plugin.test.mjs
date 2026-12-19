import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { geminiDecisionsPlugin } from '../scripts/gemini-decisions-plugin.mjs';

function collectMiddlewares() {
  const handlers = new Map();
  const plugin = geminiDecisionsPlugin('test');
  plugin.configureServer({
    middlewares: {
      use(route, fn) {
        handlers.set(route, fn);
      },
    },
  });
  return handlers;
}

function invoke(
  handler,
  { method = 'POST', url = '', headers = {}, body = '', remoteAddress = '127.0.0.1' } = {}
) {
  return new Promise((resolve) => {
    const req = new EventEmitter();
    req.method = method;
    req.url = url;
    req.headers = headers;
    req.socket = remoteAddress === null ? undefined : { remoteAddress };
    req.destroy = () => {};

    const resHeaders = {};
    const res = {
      statusCode: 200,
      setHeader(k, v) {
        resHeaders[k.toLowerCase()] = v;
      },
      end(chunk) {
        resolve({
          statusCode: res.statusCode,
          headers: resHeaders,
          body: chunk ? JSON.parse(chunk) : null,
        });
      },
    };

    Promise.resolve(handler(req, res, () => resolve({ nextCalled: true })));
    process.nextTick(() => {
      if (body) req.emit('data', Buffer.from(body));
      req.emit('end');
    });
  });
}

test('GET /api/gemini-decisions/status enforces loopback and origin, reports availability and allowed models', async () => {
  const prevKey = process.env.GEMINI_API_KEY;
  const prevLan = process.env.GEMINI_PROXY_ALLOW_LAN;
  delete process.env.GEMINI_API_KEY;
  delete process.env.GEMINI_PROXY_ALLOW_LAN;
  try {
    const statusHandler = collectMiddlewares().get('/api/gemini-decisions/status');
    const out = await invoke(statusHandler, {
      method: 'GET',
      headers: { host: '127.0.0.1:5173', origin: 'http://127.0.0.1:5173' },
    });
    assert.equal(out.statusCode, 200);
    assert.equal(typeof out.body.available, 'boolean');
    assert.deepEqual(out.body.models, ['gemini-decision-2', 'gemini-decision-1']);

    const lanBlocked = await invoke(statusHandler, {
      method: 'GET',
      remoteAddress: '192.168.1.25',
      headers: { host: '192.168.1.5:5173' },
    });
    assert.equal(lanBlocked.statusCode, 403);
    assert.equal(lanBlocked.body.error.code, 'forbidden_client');

    const crossOrigin = await invoke(statusHandler, {
      method: 'GET',
      headers: { host: 'localhost:5173', origin: 'https://evil.example' },
    });
    assert.equal(crossOrigin.statusCode, 403);
    assert.equal(crossOrigin.body.error.code, 'forbidden_origin');

    const postStatus = await invoke(statusHandler, { method: 'POST' });
    assert.equal(postStatus.statusCode, 405);

    const subpathStatus = await invoke(statusHandler, { method: 'GET', url: '/extra' });
    assert.equal(subpathStatus.nextCalled, true);

    const schemeMismatch = await invoke(statusHandler, {
      method: 'GET',
      headers: { host: '127.0.0.1:5173', origin: 'https://127.0.0.1:5173' },
    });
    assert.equal(schemeMismatch.statusCode, 403);
    assert.equal(schemeMismatch.body.error.code, 'forbidden_origin');

    const lanPost = await invoke(statusHandler, {
      method: 'POST',
      remoteAddress: '192.168.1.25',
      headers: { host: '192.168.1.5:5173' },
    });
    assert.equal(lanPost.statusCode, 403);
    assert.equal(lanPost.body.error.code, 'forbidden_client');
  } finally {
    if (prevKey !== undefined) process.env.GEMINI_API_KEY = prevKey;
    if (prevLan !== undefined) process.env.GEMINI_PROXY_ALLOW_LAN = prevLan;
  }
});

test('POST /api/gemini-decisions enforces loopback, opt-in LAN flag, method, origin, query path, and full schema', async () => {
  const prevKey = process.env.GEMINI_API_KEY;
  const prevLan = process.env.GEMINI_PROXY_ALLOW_LAN;
  delete process.env.GEMINI_API_KEY;
  delete process.env.GEMINI_PROXY_ALLOW_LAN;
  const validBody = JSON.stringify({
    model: 'gemini-decision-2',
    input: 'hi',
    questions: { q1: { type: 'noul', instructions: 'Is this a test?' } },
  });

  try {
    const handler = collectMiddlewares().get('/api/gemini-decisions');

    const getRes = await invoke(handler, { method: 'GET' });
    assert.equal(getRes.statusCode, 405);

    const lanNoOriginRes = await invoke(handler, {
      method: 'POST',
      remoteAddress: '192.168.1.25',
      headers: { host: '192.168.1.5:5173' },
      body: validBody,
    });
    assert.equal(lanNoOriginRes.statusCode, 403);
    assert.equal(lanNoOriginRes.body.error.code, 'forbidden_client');

    const missingSocketRes = await invoke(handler, {
      method: 'POST',
      remoteAddress: null,
      headers: { host: 'localhost:5173' },
      body: validBody,
    });
    assert.equal(missingSocketRes.statusCode, 403);
    assert.equal(missingSocketRes.body.error.code, 'forbidden_client');

    const lanSameOriginRes = await invoke(handler, {
      method: 'POST',
      remoteAddress: '192.168.1.25',
      headers: { host: '192.168.1.5:5173', origin: 'http://192.168.1.5:5173' },
      body: validBody,
    });
    assert.equal(lanSameOriginRes.statusCode, 403);
    assert.equal(lanSameOriginRes.body.error.code, 'forbidden_client');

    const corsRes = await invoke(handler, {
      method: 'POST',
      headers: { host: 'localhost:5173', origin: 'https://evil.example' },
      body: validBody,
    });
    assert.equal(corsRes.statusCode, 403);
    assert.equal(corsRes.body.error.code, 'forbidden_origin');

    const badJsonRes = await invoke(handler, {
      method: 'POST',
      headers: { host: 'localhost:5173' },
      body: '{invalid',
    });
    assert.equal(badJsonRes.statusCode, 400);
    assert.equal(badJsonRes.body.error.code, 'invalid_json');

    const abortedRes = await new Promise((resolve) => {
      const req = new EventEmitter();
      req.method = 'POST';
      req.url = '';
      req.headers = { host: 'localhost:5173' };
      req.socket = { remoteAddress: '127.0.0.1' };
      req.destroy = () => {};
      const res = {
        statusCode: 200,
        setHeader() {},
        end(chunk) {
          resolve({ statusCode: res.statusCode, body: JSON.parse(chunk) });
        },
      };
      Promise.resolve(handler(req, res, () => {}));
      process.nextTick(() => req.emit('close'));
    });
    assert.equal(abortedRes.statusCode, 499);
    assert.equal(abortedRes.body.error.code, 'client_closed');

    const badQuestionRes = await invoke(handler, {
      method: 'POST',
      headers: { host: 'localhost:5173', origin: 'http://localhost:5173' },
      body: JSON.stringify({
        model: 'gemini-decision-2',
        input: 'hi',
        questions: { q1: { type: 'choice', instructions: 'pick', criteria: { only: 'one' } } },
      }),
    });
    assert.equal(badQuestionRes.statusCode, 400);
    assert.equal(badQuestionRes.body.error.code, 'invalid_argument');

    const queryStringRes = await invoke(handler, {
      method: 'POST',
      url: '/?probe=1',
      remoteAddress: '::ffff:127.0.0.1',
      headers: { host: '127.0.0.1:5173' },
      body: validBody,
    });
    assert.equal(queryStringRes.nextCalled, undefined);
    assert.equal(queryStringRes.statusCode, 503);
    assert.equal(queryStringRes.body.error.code, 'missing_api_key');

    const ipv6LoopbackRes = await invoke(handler, {
      method: 'POST',
      remoteAddress: '::1',
      headers: { host: '[::1]:5173', origin: 'http://[::1]:5173' },
      body: validBody,
    });
    assert.equal(ipv6LoopbackRes.statusCode, 503);

    process.env.GEMINI_PROXY_ALLOW_LAN = '1';
    const lanOptInRes = await invoke(handler, {
      method: 'POST',
      remoteAddress: '192.168.1.25',
      headers: { host: '192.168.1.5:5173', origin: 'http://192.168.1.5:5173' },
      body: validBody,
    });
    assert.equal(lanOptInRes.statusCode, 503);
    assert.equal(lanOptInRes.body.error.code, 'missing_api_key');
  } finally {
    if (prevKey !== undefined) process.env.GEMINI_API_KEY = prevKey;
    else delete process.env.GEMINI_API_KEY;
    if (prevLan !== undefined) process.env.GEMINI_PROXY_ALLOW_LAN = prevLan;
    else delete process.env.GEMINI_PROXY_ALLOW_LAN;
  }
});
