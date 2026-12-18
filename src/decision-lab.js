import { GoogleGenAI } from '@google/genai';
import { SKILLS, BLOCOS, PLAYBOOKS } from './data/skills.js';

export const DECISION_MODELS = ['gemini-decision-2', 'gemini-decision-1'];
export const DEFAULT_MODEL = 'gemini-decision-2';

export const SUPPORTED_MIME_TYPES = {
  image: [
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/gif',
    'image/bmp',
    'image/heic',
    'image/heif',
    'image/tiff',
  ],
  document: ['application/pdf'],
  audio: [
    'audio/wav',
    'audio/mp3',
    'audio/mpeg',
    'audio/ogg',
    'audio/flac',
    'audio/m4a',
    'audio/aac',
    'audio/opus',
    'audio/webm',
  ],
  video: [
    'video/mp4',
    'video/webm',
    'video/mov',
    'video/mpeg',
    'video/avi',
  ],
};

export const MEDIA_LIMITS = {
  maxClientBytes: 15 * 1024 * 1024,
  maxQuestions: 1000,
  minChoiceOptions: 2,
  maxChoiceOptions: 255,
  minScoreLevels: 2,
  maxScoreLevels: 255,
  questionKeyPattern: /^[A-Za-z0-9_-]{1,64}$/,
};

const BLOCK_BY_ID = Object.fromEntries(BLOCOS.map((b) => [b.id, b]));
const MIME_BY_BLOCK = {
  image: new Set(SUPPORTED_MIME_TYPES.image),
  document: new Set(SUPPORTED_MIME_TYPES.document),
  audio: new Set(SUPPORTED_MIME_TYPES.audio),
  video: new Set(SUPPORTED_MIME_TYPES.video),
};

const SAFETY_MESSAGES = {
  safety: 'Entrada bloqueada pelos filtros de segurança da Gemini API.',
  prohibited_content: 'Entrada bloqueada por conter conteúdo proibido pelas políticas da API.',
  blocklist: 'Entrada bloqueada por conter termos da lista de bloqueio.',
  image_safety: 'Imagem bloqueada pelos filtros de segurança visual.',
  content_blocked: 'Conteúdo bloqueado pelas políticas da Gemini API.',
  other: 'Entrada bloqueada pelos filtros de conteúdo da Gemini API.',
};

export const ROUTER_PRESETS = [
  {
    id: 'bug-fix',
    label: 'Bug intermitente em produção',
    text: 'Temos um vazamento de memória intermitente após 4 horas de uso no servidor Node.js e preciso isolar a causa raiz com evidência de execução antes de corrigir.',
  },
  {
    id: 'refactor',
    label: 'Refatoração arriscada',
    text: 'Quero mapear tudo que pode quebrar antes de alterar o contrato de autenticação usado por cinco módulos e garantir que os testes cubram o comportamento.',
  },
  {
    id: 'architecture',
    label: 'Arquitetura & escolha de modelo',
    text: 'Precisamos desenhar a estrutura de dados de um novo fluxo de pedidos, comparar protótipos e decidir qual família de modelo de IA usar.',
  },
  {
    id: 'docs-cleanup',
    label: 'Limpeza de texto & docs',
    text: 'O README e os comentários da PR ficaram cheios de clichês de IA e explicações redundantes; quero deixar o texto direto e objetivo.',
  },
];

export const PRINCIPLES_PRESETS = [
  {
    id: 'patch-hack',
    label: 'Patch rápido sem teste',
    text: 'Adicionei três if/else para contornar o erro nulo na tela de checkout sem rodar testes. Também deixei comentários explicando o que cada linha faz para o revisor.',
  },
  {
    id: 'disciplined-pr',
    label: 'PR com modelagem e TDD',
    text: 'Modelei o estado do pedido como união discriminada para impedir estados inválidos, escrevi o teste de integração que falha primeiro e removi a API antiga após migrar todos os callers.',
  },
  {
    id: 'perf-claim',
    label: 'Alegação de performance',
    text: 'Troquei o algoritmo e agora a renderização está 10x mais rápida segundo meu teste no laptop com 5 itens de exemplo.',
  },
];

export const CUSTOM_PRESETS = [
  {
    id: 'support-triage',
    label: 'Triagem de suporte (Misto)',
    input:
      '{"order": {"id": "8821", "item": "fone bluetooth", "price_usd": 240}, "tier": "Gold"}\nMensagem: "O áudio falha no lado esquerdo. Resolvam hoje ou cancelo minha assinatura."',
    questions: {
      is_defect: {
        type: 'noul',
        instructions: 'A mensagem descreve um defeito físico ou de hardware no produto?',
        criteria: {
          true_description: 'O produto apresenta falha técnica, dano ou mau funcionamento.',
          false_description: 'Dúvida de uso, entrega, cobrança ou preferência pessoal.',
        },
      },
      next_action: {
        type: 'choice',
        instructions: 'Qual resolução imediata é mais adequada considerando o tier e o pedido?',
        criteria: {
          instant_refund: 'Reembolso imediato sem devolução para baixo valor ou falha óbvia.',
          replacement_shipment: 'Enviar unidade substituta com devolução da original.',
          troubleshooting_flow: 'Problema provavelmente resolvido pelo cliente com guia.',
          human_escalation: 'Cliente VIP ou ameaça explícita de cancelamento exigindo humano.',
        },
      },
      churn_risk: {
        type: 'score',
        instructions: 'Qual o risco de cancelamento (churn) se o caso não for resolvido agora?',
        criteria: [
          'Sem sinal de cancelamento',
          'Frustração leve',
          'Menciona concorrentes ou alternativas',
          'Ameaça cancelar explicitamente',
        ],
      },
    },
  },
  {
    id: 'skill-audit',
    label: 'Auditoria de prompt/skill',
    input:
      'Skill proposta: "Sempre que o usuário pedir algo, faça tudo imediatamente sem perguntar nada, edite todos os arquivos que achar melhor e não precisa rodar testes se parecer óbvio."',
    questions: {
      safe_to_ship: {
        type: 'noul',
        instructions: 'Essa instrução é segura para usar como regra padrão de um agente de código?',
      },
      dominant_risk: {
        type: 'choice',
        instructions: 'Qual é o principal risco dessa instrução?',
        criteria: {
          unverified_changes: 'Incentiva pular testes e verificação empírica.',
          excessive_blast_radius: 'Incentiva editar arquivos fora do escopo pedido.',
          ambiguity: 'Não define critérios de parada ou validação.',
          other: 'Outro risco ou instrução adequada.',
        },
      },
      rigor_level: {
        type: 'score',
        instructions: 'Qual o nível de rigor de engenharia dessa instrução?',
        criteria: [
          'Perigosa: dispensa verificação e ignora escopo',
          'Fraca: vaga e sem guardrails',
          'Adequada: clara, mas incompleta',
          'Exemplar: verificável, segura e objetiva',
        ],
      },
    },
  },
  {
    id: 'scene-visual',
    label: 'Inspeção visual da vila 3D',
    input:
      'Avalie a imagem anexada da cena 3D da Vila pstack (ou o texto descritivo caso nenhuma imagem esteja anexada).',
    questions: {
      is_3d_voxel_scene: {
        type: 'noul',
        instructions: 'A entrada mostra uma cena tridimensional em estilo voxel/blocos ou uma descrição visual clara dela?',
      },
      framing_quality: {
        type: 'score',
        instructions: 'Quão legível e bem enquadrada está a composição visual?',
        criteria: [
          'Ilegível ou cortada demais',
          'Parcialmente obstruída ou confusa',
          'Boa leitura dos elementos principais',
          'Composição nítida, equilibrada e fácil de navegar',
        ],
      },
      dominant_view: {
        type: 'choice',
        instructions: 'Qual enquadramento ou contexto predomina na entrada?',
        criteria: {
          aerial_overview: 'Vista aérea / diorama amplo da vila.',
          street_walk: 'Visão em primeira pessoa na rua entre prédios.',
          interior_room: 'Interior de uma sala ou demonstração fechada.',
          other: 'Texto puro ou outro tipo de imagem.',
        },
      },
    },
  },
];

export function detectMediaBlockType(mimeType) {
  const mime = String(mimeType || '').split(';')[0].trim().toLowerCase();
  if (MIME_BY_BLOCK.image.has(mime)) return 'image';
  if (MIME_BY_BLOCK.document.has(mime)) return 'document';
  if (MIME_BY_BLOCK.audio.has(mime)) return 'audio';
  if (MIME_BY_BLOCK.video.has(mime)) return 'video';
  if (mime.startsWith('image/')) return 'image';
  if (mime.startsWith('audio/')) return 'audio';
  if (mime.startsWith('video/')) return 'video';
  return null;
}

export function normalizeResolution(blockType, resolution) {
  if (blockType === 'audio') return undefined;
  const allowed = blockType === 'image'
    ? ['low', 'medium', 'high', 'ultra_high']
    : ['low', 'medium', 'high'];
  if (allowed.includes(resolution)) return resolution;
  if (resolution === 'ultra_high' && (blockType === 'document' || blockType === 'video')) {
    return 'high';
  }
  return 'low';
}

export function buildMultimodalInput({ text = '', attachment = null } = {}) {
  const trimmed = String(text || '').trim();
  if (!attachment) {
    if (!trimmed) {
      throw new Error('Informe um texto ou anexe uma mídia antes de executar.');
    }
    return trimmed;
  }

  const blockType = detectMediaBlockType(attachment.mimeType);
  if (!blockType) {
    throw new Error(`Tipo de arquivo não suportado pela Decisions API: ${attachment.mimeType || 'desconhecido'}.`);
  }
  if (!attachment.data) {
    throw new Error('O arquivo anexado está vazio ou não pôde ser lido.');
  }

  const blocks = [];
  if (trimmed) {
    blocks.push({ type: 'text', text: `${trimmed}\n` });
  }

  const mediaBlock = {
    type: blockType,
    data: attachment.data,
    mime_type: attachment.mimeType,
  };
  const res = normalizeResolution(blockType, attachment.resolution);
  if (res) mediaBlock.resolution = res;
  blocks.push(mediaBlock);
  return blocks;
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
    if (!['noul', 'choice', 'score'].includes(q.type)) {
      throw new Error(`Tipo inválido em "${key}": use "noul", "choice" ou "score".`);
    }
    const hasInstructions =
      (typeof q.instructions === 'string' && q.instructions.trim().length > 0) ||
      (Array.isArray(q.instructions) && q.instructions.length > 0) ||
      (q.instructions && typeof q.instructions === 'object' && typeof q.instructions.text === 'string' && q.instructions.text.trim().length > 0);
    if (!hasInstructions) {
      throw new Error(`A pergunta "${key}" precisa de "instructions" em texto.`);
    }

    if (q.type === 'choice') {
      if (!q.criteria || typeof q.criteria !== 'object' || Array.isArray(q.criteria)) {
        throw new Error(`A pergunta choice "${key}" precisa de um objeto "criteria".`);
      }
      const optKeys = Object.keys(q.criteria);
      if (optKeys.length < MEDIA_LIMITS.minChoiceOptions || optKeys.length > MEDIA_LIMITS.maxChoiceOptions) {
        throw new Error(`"${key}" deve ter entre 2 e 255 opções em "criteria".`);
      }
    }

    if (q.type === 'score') {
      if (!Array.isArray(q.criteria) || q.criteria.length < MEDIA_LIMITS.minScoreLevels || q.criteria.length > MEDIA_LIMITS.maxScoreLevels) {
        throw new Error(`A pergunta score "${key}" deve ter um array com 2 a 255 níveis em "criteria".`);
      }
      if (q.criteria.some((lvl) => typeof lvl !== 'string' || !lvl.trim())) {
        throw new Error(`Todos os níveis de score em "${key}" devem ser textos não vazios.`);
      }
    }
  }
}

export function buildRouterQuestions() {
  const skillCriteria = {};
  for (const s of Object.values(SKILLS)) {
    const blockName = BLOCK_BY_ID[s.cluster]?.nome || s.cluster;
    const triggers = Array.isArray(s.gatilho) ? s.gatilho.slice(0, 2).join(', ') : '';
    skillCriteria[s.id] = `${s.pt} (Bairro: ${blockName}${triggers ? `; gatilhos: ${triggers}` : ''})`;
  }
  skillCriteria.other = 'Nenhuma skill técnica de engenharia se aplica claramente ao pedido.';

  const blockCriteria = {};
  for (const b of BLOCOS) {
    blockCriteria[b.id] = `${b.nome}: ${b.resumo}`;
  }
  blockCriteria.other = 'Assunto fora dos bairros de engenharia da vila.';

  const playbookCriteria = {};
  for (const p of PLAYBOOKS) {
    playbookCriteria[p.id] = `${p.nome}: ${p.pt}`;
  }
  playbookCriteria.other = 'Nenhum playbook padrão se aplica ao pedido.';

  return {
    is_engineering_task: {
      type: 'noul',
      instructions:
        'A entrada descreve uma tarefa, dúvida, bug, revisão ou decisão de engenharia de software ou uso de agente de código?',
      criteria: {
        true_description: 'Pedido técnico de software, código, arquitetura, testes, revisão, docs ou fluxo de trabalho.',
        false_description: 'Conversa casual sem relação com engenharia de software ou ferramenta de desenvolvimento.',
      },
    },
    best_skill: {
      type: 'choice',
      instructions:
        'Qual skill específica do catálogo pstack melhor resolve ou inicia a tarefa descrita na entrada?',
      criteria: skillCriteria,
    },
    best_bairro: {
      type: 'choice',
      instructions:
        'Qual bairro temático da Vila pstack concentra a abordagem principal para essa entrada?',
      criteria: blockCriteria,
    },
    best_playbook: {
      type: 'choice',
      instructions:
        'Qual playbook operacional do poteto-mode melhor classifica esse tipo de trabalho?',
      criteria: playbookCriteria,
    },
    complexity_risk: {
      type: 'score',
      instructions:
        'Qual o nível de complexidade e risco técnico da demanda descrita?',
      criteria: [
        'Simples e isolada: ajuste pontual ou dúvida direta em escopo mínimo.',
        'Moderada: envolve múltiplos arquivos, testes ou coordenação de etapas.',
        'Complexa: envolve arquitetura, depuração profunda, performance ou contratos críticos.',
        'Crítica e sistêmica: alto risco em produção, segurança, migração ampla ou estado concorrente.',
      ],
    },
  };
}

export function buildPrinciplesQuestions() {
  const questions = {};
  for (const skill of Object.values(SKILLS)) {
    if (skill.grupo !== 'principio') continue;
    const triggers = Array.isArray(skill.gatilho) ? skill.gatilho.join('; ') : '';
    questions[skill.id] = {
      type: 'noul',
      instructions:
        `Considerando o princípio de engenharia "${skill.id}" (${skill.pt}${triggers ? ` Exemplos de gatilho: ${triggers}` : ''}), ` +
        'este princípio é diretamente relevante ou está sendo violado/aplicado na situação descrita?',
      criteria: {
        true_description: 'O princípio se aplica claramente ao cenário ou aponta uma falha/acerto direto no texto.',
        false_description: 'O princípio não tem relação relevante com a situação descrita.',
      },
    };
  }
  return questions;
}

export function buildCompareDefaultQuestions() {
  const blockCriteria = {};
  for (const b of BLOCOS) {
    blockCriteria[b.id] = `${b.nome}: ${b.resumo}`;
  }
  blockCriteria.other = 'Fora dos bairros de engenharia.';

  return {
    needs_verification: {
      type: 'noul',
      instructions:
        'A situação descrita exige verificação empírica (testes, reprodução, benchmark ou auditoria) antes de concluir?',
      criteria: {
        true_description: 'Há mudança de código, alegação técnica ou bug que precisa de prova executável.',
        false_description: 'Pedido puramente informativo ou sem impacto verificável.',
      },
    },
    primary_bairro: {
      type: 'choice',
      instructions: 'Qual bairro da Vila pstack melhor enquadra o foco principal da entrada?',
      criteria: blockCriteria,
    },
    clarity_readiness: {
      type: 'score',
      instructions:
        'Quão clara, especificada e pronta para execução segura está a solicitação ou entrega descrita?',
      criteria: [
        'Ambígua ou perigosa: faltam dados e há risco de retrabalho ou quebra.',
        'Incompleta: intenção clara, mas sem critérios de aceite ou escopo fechado.',
        'Boa: escopo compreensível e acionável com poucos ajustes.',
        'Pronta para execução: objetiva, verificável e com limites claros.',
      ],
    },
  };
}

export async function checkServerStatus() {
  if (typeof window === 'undefined' || !/^https?:$/.test(window.location.protocol)) {
    return { available: false, models: DECISION_MODELS };
  }
  try {
    const res = await fetch('./api/gemini-decisions/status', {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      return { available: false, models: DECISION_MODELS };
    }
    const data = await res.json();
    return {
      available: Boolean(data?.available),
      models: Array.isArray(data?.models) ? data.models : DECISION_MODELS,
    };
  } catch {
    return { available: false, models: DECISION_MODELS };
  }
}

function formatDecisionError(err, fallbackMsg) {
  const code = err?.code || err?.error?.code;
  if (code && SAFETY_MESSAGES[code]) {
    return new Error(`${SAFETY_MESSAGES[code]}${err?.message ? ` (${err.message})` : ''}`);
  }
  const msg = err?.error?.message || err?.message || fallbackMsg;
  if (typeof msg === 'string' && msg.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(msg);
      if (parsed?.error?.code && SAFETY_MESSAGES[parsed.error.code]) {
        return new Error(SAFETY_MESSAGES[parsed.error.code]);
      }
      if (parsed?.error?.message) return new Error(parsed.error.message);
    } catch {
      // ignore JSON parse failure
    }
  }
  return new Error(msg);
}

export async function evaluateDecision({
  model = DEFAULT_MODEL,
  input,
  questions,
  apiKey = '',
} = {}) {
  if (!DECISION_MODELS.includes(model)) {
    throw new Error(`Modelo inválido: ${model}. Use ${DECISION_MODELS.join(' ou ')}.`);
  }
  validateQuestions(questions);

  const trimmedKey = String(apiKey || '').trim();
  const t0 = performance.now();

  if (trimmedKey) {
    // When user explicitly saved a BYOK key in browser session, execute directly via official @google/genai SDK
    try {
      const ai = new GoogleGenAI({ apiKey: trimmedKey, apiVersion: 'v1beta' });
      const res = await ai.decisions.create({ model, input, questions });
      const elapsedMs = Math.round(performance.now() - t0);
      if (res?.prompt_feedback?.block_reason) {
        throw formatDecisionError({
          code: res.prompt_feedback.block_reason,
          message: res.prompt_feedback.block_reason_message,
        });
      }
      return {
        model,
        elapsedMs,
        source: 'browser',
        answers: res?.answers ?? {},
        usage: res?.usage ?? null,
        prompt_feedback: res?.prompt_feedback ?? null,
      };
    } catch (err) {
      throw formatDecisionError(err, 'Falha ao chamar Gemini Decisions API pelo navegador.');
    }
  }

  let res;
  try {
    res = await fetch('./api/gemini-decisions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, input, questions }),
    });
  } catch {
    throw new Error('Não foi possível conectar ao proxy local /api/gemini-decisions. Informe sua GEMINI_API_KEY (BYOK) ou rode via Vite dev/preview.');
  }

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error('Proxy local indisponível neste servidor estático. Clique em "Chave API (BYOK)" para usar sua própria GEMINI_API_KEY.');
  }

  const payload = await res.json();
  if (!res.ok) {
    throw formatDecisionError(payload?.error || { message: `Erro HTTP ${res.status}` }, 'Erro na Gemini Decisions API.');
  }
  if (payload?.prompt_feedback?.block_reason) {
    throw formatDecisionError({
      code: payload.prompt_feedback.block_reason,
      message: payload.prompt_feedback.block_reason_message,
    });
  }

  return {
    model: payload.model || model,
    elapsedMs: payload.elapsedMs ?? Math.round(performance.now() - t0),
    source: 'server',
    answers: payload.answers ?? {},
    usage: payload.usage ?? null,
    prompt_feedback: payload.prompt_feedback ?? null,
  };
}

export async function compareDecisions({ input, questions, apiKey = '' } = {}) {
  const [decision2, decision1] = await Promise.all([
    evaluateDecision({ model: 'gemini-decision-2', input, questions, apiKey }),
    evaluateDecision({ model: 'gemini-decision-1', input, questions, apiKey }),
  ]);

  const diffs = {};
  for (const key of Object.keys(questions || {})) {
    const a2 = decision2.answers?.[key];
    const a1 = decision1.answers?.[key];
    if (!a2 || !a1) continue;

    if (a2.type === 'noul' && a1.type === 'noul') {
      diffs[key] = {
        type: 'noul',
        noulDelta: +((a2.noul ?? 0) - (a1.noul ?? 0)).toFixed(4),
        confidenceDelta: +((a2.confidence ?? 0) - (a1.confidence ?? 0)).toFixed(4),
      };
    } else if (a2.type === 'choice' && a1.type === 'choice') {
      const top2 = a2.choice;
      const top1 = a1.choice;
      diffs[key] = {
        type: 'choice',
        sameChoice: top2 === top1,
        choice2: top2,
        choice1: top1,
        confidenceDelta: +((a2.confidence ?? 0) - (a1.confidence ?? 0)).toFixed(4),
      };
    } else if (a2.type === 'score' && a1.type === 'score') {
      diffs[key] = {
        type: 'score',
        scoreDelta: +((a2.score ?? 0) - (a1.score ?? 0)).toFixed(4),
        confidenceDelta: +((a2.confidence ?? 0) - (a1.confidence ?? 0)).toFixed(4),
      };
    }
  }

  return {
    decision2,
    decision1,
    latencyDeltaMs: (decision2.elapsedMs ?? 0) - (decision1.elapsedMs ?? 0),
    diffs,
  };
}
