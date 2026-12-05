/**
 * FOV vertical do modo caminhada. Em tela larga fica em 70 graus. Em tela estreita o FOV
 * horizontal encolhe junto com a proporção, e a 7,5 m do prédio o beiral e a base saem
 * cortados dos lados: entao o FOV vertical abre ate o horizontal voltar a caber 58 graus,
 * com teto de 102. Com 52 graus dois prédios (poteto-mode e automate-me) ficavam 7 % cortados
 * nas laterais em 9:19,5; com 58 graus a silhueta inteira cabe.
 */
export function walkFov(aspect, {base = 70, minHorizontal = 58, max = 102} = {}) {
  if (!(aspect > 0)) return base;
  const rad = deg => deg * Math.PI / 180;
  const horizontal = 2 * Math.atan(Math.tan(rad(base) / 2) * aspect) * 180 / Math.PI;
  if (horizontal >= minHorizontal) return base;
  const vertical = 2 * Math.atan(Math.tan(rad(minHorizontal) / 2) / aspect) * 180 / Math.PI;
  return Math.min(max, vertical);
}
