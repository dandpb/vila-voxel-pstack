import {SKILLS, ARESTAS, PLAYBOOKS} from '../src/data/skills.js';
import {writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const BLOCKS = [
  {id: 'principios', nome: 'Praça dos Princípios', icone: '🏛️', cor: '#e0a33e',
   resumo: 'Doze regras de como pensar antes de escrever: tipos, domínio, premissas e experiência.',
   skills: ['principle-foundational-thinking', 'principle-model-the-domain', 'principle-type-system-discipline',
     'principle-attack-the-premise', 'principle-redesign-from-first-principles', 'principle-exhaust-the-design-space',
     'principle-experience-first', 'principle-never-block-on-the-human', 'principle-laziness-protocol',
     'principle-subtract-before-you-add', 'principle-minimize-reader-load', 'principle-fix-root-causes']},
  {id: 'execucao', nome: 'Bairro da Execução', icone: '⚙️', cor: '#5b9bd5',
   resumo: 'Doze regras de como entregar: provar, sequenciar, construir a ferramenta e poupar o contexto.',
   skills: ['principle-prove-it-works', 'principle-sequence-verifiable-units', 'principle-build-the-lever',
     'principle-encode-lessons-in-structure', 'principle-guard-the-context-window', 'principle-make-operations-idempotent',
     'principle-separate-before-serializing-shared-state', 'principle-migrate-callers-then-delete-legacy-apis',
     'principle-outcome-oriented-execution', 'principle-boundary-discipline', 'principle-explain-the-number',
     'principle-test-behavior-not-implementation']},
  {id: 'modo', nome: 'Torre do Modo', icone: '🗼', cor: '#6fbf73',
   resumo: 'Como o agente trabalha: o modo poteto, o guia, a configuração de modelos e o aprendizado com a conversa.',
   skills: ['poteto-mode', 'poteto-help', 'setup-pstack', 'automate-me', 'reflect', 'correct', 'sharpen']},
  {id: 'verificacao', nome: 'Laboratório de Verificação', icone: '🔬', cor: '#c96f9b',
   resumo: 'Provar que funciona de verdade: testes, skills de verificação, prova formal e medição de performance.',
   skills: ['create-verification-skill', 'maintain-verification-skill', 'create-formal-verification-skill',
     'maintain-formal-verification-skill', 'statechart', 'benchmark-checklist', 'tdd', 'blast-radius']},
  {id: 'oficina', nome: 'Oficina de Código e Texto', icone: '✍️', cor: '#8f7bd9',
   resumo: 'O acabamento: tipos do TypeScript, texto sem cara de IA, docs padronizadas e revisão de comentários.',
   skills: ['typescript-best-practices', 'technical-writing', 'unslop', 'no-prose', 'no-comments', 'make-bot-ui']},
  {id: 'paralelismo', nome: 'Ponte do Paralelismo', icone: '🌉', cor: '#e8825a',
   resumo: 'Várias tentativas ao mesmo tempo: desenho de módulos, arena, enxame e revisão adversarial.',
   skills: ['architect', 'arena', 'swarm', 'figure-it-out', 'interrogate']},
  {id: 'explicacao', nome: 'Casa de Explicação e Contexto', icone: '📚', cor: '#4fb3bf',
   resumo: 'Entender e retomar: como funciona, por que foi assim, ensinar, traduzir jargão e reconstruir o contexto.',
   skills: ['how', 'why', 'teach', 'bro', 'in-your-own-words', 'reframe', 'ketchup', 'ketchup-video', 'recall', 'show-me-your-work']}
];

const ids = Object.keys(SKILLS);
const placed = BLOCKS.flatMap(b => b.skills);
const missing = ids.filter(id => !placed.includes(id));
const dupes = placed.filter((id, i) => placed.indexOf(id) !== i);
const unknown = placed.filter(id => !SKILLS[id]);
if (missing.length || dupes.length || unknown.length) {
  console.error(JSON.stringify({missing, dupes, unknown}, null, 2));
  process.exit(1);
}

const skills = {};
for (const block of BLOCKS) {
  for (const id of block.skills) skills[id] = {...SKILLS[id], cluster: block.id};
}
const counts = {sim: 0, parcial: 0, nao: 0};
for (const s of Object.values(skills)) counts[s.funciona] = (counts[s.funciona] || 0) + 1;

const file = `// Catálogo das 60 skills do pstack (plugin local em ~/.minimax/plugins/pstack).
// Textos em português e classificação "funciona no MiniMax Code" revisados skill a skill.
export const SKILLS = ${JSON.stringify(skills, null, 2)};

export const BLOCOS = ${JSON.stringify(BLOCKS.map(({skills: list, ...rest}) => ({...rest, skills: list})), null, 2)};

export const ARESTAS = ${JSON.stringify(ARESTAS, null, 2)};

export const PLAYBOOKS = ${JSON.stringify(PLAYBOOKS, null, 2)};

export const RESUMO = ${JSON.stringify({total: ids.length, ...counts, blocos: BLOCKS.length, arestas: ARESTAS.length}, null, 2)};
`;
writeFileSync(fileURLToPath(new URL('../src/data/skills.js', import.meta.url)), file, 'utf8');
console.log(JSON.stringify({blocos: BLOCKS.map(b => b.nome + ':' + b.skills.length), counts, arestas: ARESTAS.length}, null, 2));
