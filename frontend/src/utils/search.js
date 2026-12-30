// Lower-case and remove accents so "Müller" matches "muller".
export const normalize = (text) =>
  (text ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export const matches = (query, ...fields) => {
  const q = normalize(query.trim())
  return !q || fields.some((field) => normalize(field).includes(q))
}
