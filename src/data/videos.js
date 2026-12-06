// Catálogo de vídeos curtos (9:16) por skill.
// Para adicionar novos vídeos, coloque o MP4 em public/videos/<id>.mp4 e registre aqui.
export const VIDEOS = {
  tdd: {
    src: './videos/tdd.mp4',
    poster: './videos/tdd-poster.jpg',
    title: 'TDD na prática · O centavo que sumiu',
    note: 'Curta animado (9:16) mostrando como usar /tdd: escrever um teste barato que falha pelo motivo exato, corrigir o cálculo e travar a regressão em verde.',
    aspect: '9/16',
  },
  'poteto-mode': {
    src: './videos/poteto-mode.mp4',
    poster: './videos/poteto-mode-poster.jpg',
    title: 'poteto-mode · Sem chute no escuro',
    note: 'Curta animado (9:16) mostrando como /poteto-mode escolhe o playbook certo, exige evidência real antes de editar e entrega respostas curtas e verificadas.',
    aspect: '9/16',
  },
  architect: {
    src: './videos/architect.mp4',
    poster: './videos/architect-poster.jpg',
    title: 'architect · Desenha antes de codar',
    note: 'Curta animado (9:16) mostrando como /architect compara duas formas de módulo antes da implementação para evitar condicionais espalhadas no checkout.',
    aspect: '9/16',
  },
  'blast-radius': {
    src: './videos/blast-radius.mp4',
    poster: './videos/blast-radius-poster.jpg',
    title: 'blast-radius · O que quebra fora do diff',
    note: 'Curta animado (9:16) mostrando como /blast-radius descobre efeitos colaterais fora do diff e prova o fato de segurança com execução real.',
    aspect: '9/16',
  },
  unslop: {
    src: './videos/unslop.mp4',
    poster: './videos/unslop-poster.jpg',
    title: 'unslop · Tira a cara de IA do texto',
    note: 'Curta animado (9:16) mostrando como /unslop remove jargão vazio, elogio de robô e travessões em excesso mantendo o sentido real do texto.',
    aspect: '9/16',
  },
  swarm: {
    src: './videos/swarm.mp4',
    poster: './videos/swarm-poster.jpg',
    title: 'swarm · Trabalhadores paralelos com relatório único',
    note: 'Curta animado (9:16) mostrando como /swarm define o critério de pronto, divide 12 rotas da API em fatias paralelas e consolida tudo numa única tabela.',
    aspect: '9/16',
  },
  arena: {
    src: './videos/arena.mp4',
    poster: './videos/arena-poster.jpg',
    title: 'arena · Compete, avalia e enxerta o melhor',
    note: 'Curta animado (9:16) mostrando como /arena cria critérios claros, compara soluções em pastas separadas e combina as melhores partes numa base vencedora.',
    aspect: '9/16',
  },
  interrogate: {
    src: './videos/interrogate.mp4',
    poster: './videos/interrogate-poster.jpg',
    title: 'interrogate · Stress test com prova real',
    note: 'Curta animado (9:16) mostrando como /interrogate coloca adversários para tentar quebrar uma mudança e só aceita falhas reproduzidas com comando real.',
    aspect: '9/16',
  },
  'figure-it-out': {
    src: './videos/figure-it-out.mp4',
    poster: './videos/figure-it-out-poster.jpg',
    title: 'figure-it-out · Playbook sob medida com rigor',
    note: 'Curta animado (9:16) mostrando como /figure-it-out separa decisões irreversíveis de passos simples e cria um fluxo verificável com trilha de decisões.',
    aspect: '9/16',
  },
  how: {
    src: './videos/how.mp4',
    poster: './videos/how-poster.jpg',
    title: 'how · Modelo mental do subsistema',
    note: 'Curta animado (9:16) mostrando como /how mapeia rota, serviço, banco e sessão para explicar como um subsistema funciona e onde cada código deve morar.',
    aspect: '9/16',
  },
  why: {
    src: './videos/why.mp4',
    poster: './videos/why-poster.jpg',
    title: 'why · História real em commits e PRs',
    note: 'Curta animado (9:16) mostrando como /why rastreia commits e PRs para explicar por que uma regra existe e separar fato registrado de inferência.',
    aspect: '9/16',
  },
  teach: {
    src: './videos/teach.mp4',
    poster: './videos/teach-poster.jpg',
    title: 'teach · Diagrama simples e sem palestra',
    note: 'Curta animado (9:16) mostrando como /teach combina como e por que funciona para ensinar um subsistema em etapas visuais e conversa sob demanda.',
    aspect: '9/16',
  },
};

export function videoDe(id) {
  return VIDEOS[id] || null;
}
