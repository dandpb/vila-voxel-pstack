// Exemplos de uso das 60 skills, escritos a partir do SKILL.md de cada uma.
// Os arquivos ficam separados por bairro para poderem ser gerados em paralelo.
import a from './exemplos/a.json' with { type: 'json' };
import b from './exemplos/b.json' with { type: 'json' };
import c from './exemplos/c.json' with { type: 'json' };
import d from './exemplos/d.json' with { type: 'json' };

export const EXEMPLOS = {...a, ...b, ...c, ...d};

export function exemplosDe(id) {
  return EXEMPLOS[id]?.exemplos || [];
}

export const TOTAL_EXEMPLOS = Object.values(EXEMPLOS).reduce((n, skill) => n + (skill.exemplos?.length || 0), 0);
