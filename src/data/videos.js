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
};

export function videoDe(id) {
  return VIDEOS[id] || null;
}
