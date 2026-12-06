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
};

export function videoDe(id) {
  return VIDEOS[id] || null;
}
