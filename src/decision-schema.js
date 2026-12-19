export const DECISION_MODELS = ['gemini-decision-2', 'gemini-decision-1'];
export const DEFAULT_MODEL = 'gemini-decision-2';

export const MEDIA_LIMITS = {
  maxClientBytes: 15 * 1024 * 1024,
  maxQuestions: 1000,
  minChoiceOptions: 2,
  maxChoiceOptions: 255,
  minScoreLevels: 2,
  maxScoreLevels: 255,
  questionKeyPattern: /^[A-Za-z0-9_-]{1,64}$/,
};

export const SAFETY_MESSAGES = {
  safety: 'Entrada bloqueada pelos filtros de segurança da Gemini API.',
  prohibited_content: 'Entrada bloqueada por conter conteúdo proibido pelas políticas da API.',
  blocklist: 'Entrada bloqueada por conter termos da lista de bloqueio.',
  image_safety: 'Imagem bloqueada pelos filtros de segurança visual.',
  content_blocked: 'Conteúdo bloqueado pelas políticas da Gemini API.',
  other: 'Entrada bloqueada pelos filtros de conteúdo da Gemini API.',
};

const ALLOWED_MODELS = new Set(DECISION_MODELS);
const QUESTION_TYPES = new Set(['noul', 'choice', 'score']);

export function parseApiError(
  err,
  fallbackMsg = 'Erro ao chamar Gemini Decisions API.',
  safetyMessages = SAFETY_MESSAGES
) {
  const rawStatus = Number(err?.status || err?.statusCode || 500);
  const status = Number.isInteger(rawStatus) && rawStatus >= 400 && rawStatus < 600 ? rawStatus : 500;
  const code = err?.error?.code || err?.code || 'api_error';
  const rawMessage = err?.error?.message || err?.message || fallbackMsg;

  if (code && safetyMessages && Object.hasOwn(safetyMessages, code)) {
    const detail = err?.message && err.message !== safetyMessages[code] ? ` (${err.message})` : '';
    return { status, code, message: `${safetyMessages[code]}${detail}` };
  }

  if (typeof rawMessage === 'string' && rawMessage.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(rawMessage);
      const parsedCode = parsed?.error?.code || code;
      if (parsedCode && safetyMessages && Object.hasOwn(safetyMessages, parsedCode)) {
        const detail =
          parsed?.error?.message && parsed.error.message !== safetyMessages[parsedCode]
            ? ` (${parsed.error.message})`
            : '';
        return { status, code: parsedCode, message: `${safetyMessages[parsedCode]}${detail}` };
      }
      if (parsed?.error?.message) {
        return { status, code: parsedCode, message: parsed.error.message };
      }
    } catch {
      // Keep rawMessage when JSON parsing fails
    }
  }

  return { status, code, message: rawMessage };
}

function hasValidInstructions(instructions) {
  return (
    (typeof instructions === 'string' && instructions.trim().length > 0) ||
    (Array.isArray(instructions) &&
      instructions.length > 0 &&
      instructions.every((item) => item && (typeof item === 'string' ? item.trim().length > 0 : typeof item === 'object'))) ||
    (instructions &&
      typeof instructions === 'object' &&
      !Array.isArray(instructions) &&
      typeof instructions.text === 'string' &&
      instructions.text.trim().length > 0)
  );
}

export function validateQuestions(questions) {
  if (!questions || typeof questions !== 'object' || Array.isArray(questions)) {
    throw new Error('O mapa de perguntas deve ser um objeto JSON.');
  }
  const entries = Object.entries(questions);
  if (entries.length < 1 || entries.length > MEDIA_LIMITS.maxQuestions) {
    throw new Error(`Informe entre 1 e ${MEDIA_LIMITS.maxQuestions} perguntas.`);
  }

  for (const [key, q] of entries) {
    if (!MEDIA_LIMITS.questionKeyPattern.test(key)) {
      throw new Error(`Chave "${key}" inválida. Use apenas [A-Za-z0-9_-] com até 64 caracteres.`);
    }
    if (!q || typeof q !== 'object' || Array.isArray(q)) {
      throw new Error(`A pergunta "${key}" deve ser um objeto.`);
    }
    if (!QUESTION_TYPES.has(q.type)) {
      throw new Error(`Tipo inválido em "${key}": use "noul", "choice" ou "score".`);
    }
    if (!hasValidInstructions(q.instructions)) {
      throw new Error(`A pergunta "${key}" precisa de "instructions" em texto.`);
    }

    if (q.type === 'choice') {
      if (!q.criteria || typeof q.criteria !== 'object' || Array.isArray(q.criteria)) {
        throw new Error(`A pergunta choice "${key}" precisa de um objeto "criteria".`);
      }
      const optKeys = Object.keys(q.criteria);
      if (optKeys.length < MEDIA_LIMITS.minChoiceOptions || optKeys.length > MEDIA_LIMITS.maxChoiceOptions) {
        throw new Error(`"${key}" deve ter entre ${MEDIA_LIMITS.minChoiceOptions} e ${MEDIA_LIMITS.maxChoiceOptions} opções em "criteria".`);
      }
      if (optKeys.some((optKey) => typeof q.criteria[optKey] !== 'string' || !q.criteria[optKey].trim())) {
        throw new Error(`Todas as opções de choice em "${key}" devem ser textos não vazios.`);
      }
    }

    if (q.type === 'score') {
      if (
        !Array.isArray(q.criteria) ||
        q.criteria.length < MEDIA_LIMITS.minScoreLevels ||
        q.criteria.length > MEDIA_LIMITS.maxScoreLevels
      ) {
        throw new Error(
          `A pergunta score "${key}" deve ter um array com ${MEDIA_LIMITS.minScoreLevels} a ${MEDIA_LIMITS.maxScoreLevels} níveis em "criteria".`
        );
      }
      if (q.criteria.some((lvl) => typeof lvl !== 'string' || !lvl.trim())) {
        throw new Error(`Todos os níveis de score em "${key}" devem ser textos não vazios.`);
      }
    }
  }
}

export function validateDecisionPayload(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return 'Corpo da requisição deve ser um objeto JSON.';
  }
  if (!ALLOWED_MODELS.has(body.model)) {
    return 'Modelo inválido. Use "gemini-decision-2" ou "gemini-decision-1".';
  }
  const hasInput =
    (typeof body.input === 'string' && body.input.trim().length > 0) ||
    (Array.isArray(body.input) &&
      body.input.length > 0 &&
      body.input.every((item) => item && (typeof item === 'string' ? item.trim().length > 0 : typeof item === 'object'))) ||
    (body.input &&
      typeof body.input === 'object' &&
      !Array.isArray(body.input) &&
      Object.keys(body.input).length > 0);
  if (!hasInput) {
    return 'Campo "input" obrigatório e não pode estar vazio.';
  }
  try {
    validateQuestions(body.questions);
  } catch (err) {
    return err.message;
  }
  return null;
}
