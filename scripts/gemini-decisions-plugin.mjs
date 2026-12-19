import { GoogleGenAI } from '@google/genai';
import { loadEnv } from 'vite';
import {
  DECISION_MODELS,
  parseApiError,
  validateDecisionPayload,
} from '../src/decision-schema.js';

const MAX_BODY_BYTES = 25 * 1024 * 1024;
const SERVER_TIMEOUT_MS = 45_000;
const LOOPBACK_ADDRS = new Set(['127.0.0.1', '::1', '::ffff:127.0.0.1']);

function isLoopbackClient(req) {
  if (process.env.GEMINI_PROXY_ALLOW_LAN === '1') return true;
  const remote = String(req.socket?.remoteAddress || '').trim().toLowerCase();
  return LOOPBACK_ADDRS.has(remote);
}

function isAllowedOrigin(req) {
  const origin = req.headers?.origin;
  if (!origin) return true;
  const host = req.headers?.host;
  if (!host) return false;
  try {
    const parsed = new URL(origin);
    const expectedProtocol = req.socket?.encrypted ? 'https:' : 'http:';
    return parsed.protocol === expectedProtocol && parsed.host.toLowerCase() === String(host).toLowerCase();
  } catch {
    return false;
  }
}

function checkAccess(req, res) {
  if (!isLoopbackClient(req)) {
    sendJson(res, 403, {
      error: {
        code: 'forbidden_client',
        message: 'Proxy local restrito a loopback. Defina GEMINI_PROXY_ALLOW_LAN=1 para liberar na LAN.',
      },
    });
    return false;
  }
  if (!isAllowedOrigin(req)) {
    sendJson(res, 403, {
      error: { code: 'forbidden_origin', message: 'Origem não autorizada para o proxy local.' },
    });
    return false;
  }
  return true;
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

function readJsonBody(req, maxBytes = MAX_BODY_BYTES) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    let settled = false;
    req.on('data', (chunk) => {
      if (settled) return;
      total += chunk.length;
      if (total > maxBytes) {
        settled = true;
        const err = new Error('Payload excedeu o limite de 25 MB.');
        err.statusCode = 413;
        err.code = 'payload_too_large';
        reject(err);
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (settled) return;
      settled = true;
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        const err = new Error('JSON inválido no corpo da requisição.');
        err.statusCode = 400;
        err.code = 'invalid_json';
        reject(err);
      }
    });
    req.on('error', (err) => {
      if (settled) return;
      settled = true;
      reject(err);
    });
    const onDisconnect = () => {
      if (settled) return;
      settled = true;
      const err = new Error('Cliente desconectou antes de concluir o envio.');
      err.statusCode = 499;
      err.code = 'client_closed';
      reject(err);
    };
    req.on('aborted', onDisconnect);
    req.on('close', onDisconnect);
  });
}

export function geminiDecisionsPlugin(mode = 'development') {
  let cachedEnvLoaded = false;
  let cachedEnvKey = '';
  let cachedKey = '';
  let cachedClient = null;

  function loadFileEnvKey() {
    if (!cachedEnvLoaded) {
      cachedEnvLoaded = true;
      const env = loadEnv(mode, process.cwd(), '');
      cachedEnvKey = (env.GEMINI_API_KEY || '').trim();
    }
    return cachedEnvKey;
  }

  function resolveApiKey() {
    const envKey = (process.env.GEMINI_API_KEY || '').trim();
    const key = envKey || loadFileEnvKey();
    if (key !== cachedKey) {
      cachedKey = key;
      cachedClient = key ? new GoogleGenAI({ apiKey: key, apiVersion: 'v1beta' }) : null;
    }
    return { key: cachedKey, client: cachedClient };
  }

  function attachMiddleware(middlewares) {
    middlewares.use('/api/gemini-decisions/status', (req, res, next) => {
      const pathname = String(req.url || '').split('?')[0];
      if (pathname && pathname !== '/') return next();
      if (!checkAccess(req, res)) return;
      if (req.method !== 'GET') {
        sendJson(res, 405, { error: { code: 'method_not_allowed', message: 'Use GET.' } });
        return;
      }
      const { key } = resolveApiKey();
      sendJson(res, 200, {
        available: Boolean(key),
        models: [...DECISION_MODELS],
      });
    });

    middlewares.use('/api/gemini-decisions', async (req, res, next) => {
      const pathname = String(req.url || '').split('?')[0];
      if (pathname && pathname !== '/') return next();
      if (!checkAccess(req, res)) return;
      if (req.method !== 'POST') {
        sendJson(res, 405, { error: { code: 'method_not_allowed', message: 'Use POST.' } });
        return;
      }

      let body;
      try {
        body = await readJsonBody(req);
      } catch (err) {
        sendJson(res, err?.statusCode || 400, {
          error: { code: err?.code || 'bad_request', message: err?.message || 'Requisição inválida.' },
        });
        return;
      }

      const validationError = validateDecisionPayload(body);
      if (validationError) {
        sendJson(res, 400, {
          error: { code: 'invalid_argument', message: validationError },
        });
        return;
      }

      const { client } = resolveApiKey();
      if (!client) {
        sendJson(res, 503, {
          error: {
            code: 'missing_api_key',
            message: 'GEMINI_API_KEY não configurada no servidor.',
          },
        });
        return;
      }

      const t0 = performance.now();
      let timeoutId = null;
      let closed = false;
      const onResClose = () => {
        if (!res.writableEnded) closed = true;
      };
      res.on?.('close', onResClose);
      try {
        const timeoutPromise = new Promise((_resolve, reject) => {
          timeoutId = setTimeout(() => {
            const err = new Error(`Tempo limite do servidor excedido (${SERVER_TIMEOUT_MS} ms).`);
            err.statusCode = 504;
            err.code = 'gateway_timeout';
            reject(err);
          }, SERVER_TIMEOUT_MS);
        });
        const result = await Promise.race([
          client.decisions.create({
            model: body.model,
            input: body.input,
            questions: body.questions,
          }),
          timeoutPromise,
        ]);
        if (closed) return;
        const elapsedMs = Math.round(performance.now() - t0);
        sendJson(res, 200, {
          model: body.model,
          elapsedMs,
          answers: result.answers ?? {},
          usage: result.usage ?? null,
          prompt_feedback: result.prompt_feedback ?? null,
        });
      } catch (err) {
        if (closed) return;
        const parsed = parseApiError(err, 'Erro ao chamar Gemini Decisions API.');
        sendJson(res, parsed.status, {
          error: { code: parsed.code, message: parsed.message },
        });
      } finally {
        if (timeoutId) clearTimeout(timeoutId);
        res.off?.('close', onResClose);
      }
    });
  }

  return {
    name: 'gemini-decisions-proxy',
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    },
  };
}
