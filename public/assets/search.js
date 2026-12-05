const normalize = (value) => value
  .normalize('NFD')
  .replace(/\p{Diacritic}/gu, '')
  .toLocaleLowerCase('es-AR')
  .replace(/[-\u2010-\u2014]/g, '')
  .trim();

export function searchTerms(query) {
  return normalize(query).split(/\s+/).filter(Boolean);
}

export function matchesSearch(text, terms) {
  const candidate = normalize(text);
  return terms.every((term) => candidate.includes(term));
}
