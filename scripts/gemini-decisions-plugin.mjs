import { GoogleGenAI } from '@google/genai';
import { loadEnv } from 'vite';

const ALLOWED_MODELS = new Set(['gemini-decision-2', 'gemini-decision-1']);
const KEY_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;
const MAX_BODY_BYTES = 25 * 1024 * 1024;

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
  });
}

function validateDecisionPayload(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return 'Corpo da requisição deve ser um objeto JSON.';
  }
  if (!ALLOWED_MODELS.has(body.model)) {
    return 'Modelo inválido. Use "gemini-decision-2" ou "gemini-decision-1".';
  }
  const hasInput =
    (typeof body.input === 'string' && body.input.trim().length > 0) ||
    (Array.isArray(body.input) && body.input.length > 0) ||
    (body.input && typeof body.input === 'object' && !Array.isArray(body.input));
  if (!hasInput) {
    return 'Campo "input" obrigatório e não pode estar vazio.';
  }
  if (!body.questions || typeof body.questions !== 'object' || Array.isArray(body.questions)) {
    return 'Campo "questions" deve ser um mapa de perguntas.';
  }
  const keys = Object.keys(body.questions);
  if (keys.length < 1 || keys.length > 1000) {
    return 'Informe entre 1 e 1.000 perguntas em "questions".';
  }
  for (const key of keys) {
    if (!KEY_PATTERN.test(key)) {
      return `Chave de pergunta inválida: "${key}".`;
    }
  }
  return null;
}

function extractApiError(err) {
  const status = Number(err?.status || err?.statusCode || 500);
  const code = err?.error?.code || err?.code || 'api_error';
  let message = err?.error?.message || err?.message || 'Erro ao chamar Gemini Decisions API.';
  if (typeof message === 'string' && message.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(message);
      if (parsed?.error?.message) {
        return {
          status: Number.isInteger(status) && status >= 400 ? status : 500,
          code: parsed.error.code || code,
          message: parsed.error.message,
        };
      }
    } catch {
      // Keep raw message if JSON parsing fails
    }
  }
  return {
    status: Number.isInteger(status) && status >= 400 && status < 600 ? status : 500,
    code,
    message,
  };
}

export function geminiDecisionsPlugin(mode = 'development') {
  let cachedKey = '';
  let cachedClient = null;

  function resolveApiKey() {
    const env = loadEnv(mode, process.cwd(), '');
    const key = (process.env.GEMINI_API_KEY || env.GEMINI_API_KEY || '').trim();
    if (key !== cachedKey) {
      cachedKey = key;
      cachedClient = key ? new GoogleGenAI({ apiKey: key, apiVersion: 'v1beta' }) : null;
    }
    return { key: cachedKey, client: cachedClient };
  }

  function attachMiddleware(middlewares) {
    middlewares.use('/api/gemini-decisions/status', (req, res, next) => {
      if (req.method !== 'GET') return next();
      const { key } = resolveApiKey();
      sendJson(res, 200, {
        available: Boolean(key),
        models: [...ALLOWED_MODELS],
      });
    });

    middlewares.use('/api/gemini-decisions', async (req, res, next) => {
      if (req.url && req.url !== '/' && req.url !== '') return next();
      if (req.method !== 'POST') {
        sendJson(res, 405, { error: { code: 'method_not_allowed', message: 'Use POST.' } });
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

      const t0 = performance.now();
      try {
        const result = await client.decisions.create({
          model: body.model,
          input: body.input,
          questions: body.questions,
        });
        const elapsedMs = Math.round(performance.now() - t0);
        sendJson(res, 200, {
          model: body.model,
          elapsedMs,
          answers: result.answers ?? {},
          usage: result.usage ?? null,
          prompt_feedback: result.prompt_feedback ?? null,
        });
      } catch (err) {
        const parsed = extractApiError(err);
        sendJson(res, parsed.status, {
          error: { code: parsed.code, message: parsed.message },
        });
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
