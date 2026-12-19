export const REL_TYPES = {
  invoca: 'INVOCA',
  alimenta: 'ALIMENTA',
  substitui: 'SUBSTITUI',
  exige: 'EXIGE',
};

export const ALL_REL_TYPES_PATTERN = [...new Set([...Object.values(REL_TYPES), 'OUTRA'])].join('|');

export function sanitizeFulltextTerm(raw) {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  if (/[*~:()]|\b(AND|OR|NOT)\b/.test(trimmed)) return trimmed;
  return trimmed
    .split(/\s+/)
    .map((w) => w.replace(/[^\p{L}\p{N}_-]/gu, ''))
    .filter(Boolean)
    .map((w) => `${w}*`)
    .join(' OR ');
}
