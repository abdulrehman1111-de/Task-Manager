const COLORS = [
  '#7b68ee',
  '#4ea1ff',
  '#3ecf8e',
  '#f5a524',
  '#f31260',
  '#b960f0',
  '#14b8a6',
]

export const colorFor = (id = '') =>
  COLORS[[...id].reduce((sum, character) => sum + character.charCodeAt(0), 0) % COLORS.length]

export function initialsOf(name = '') {
  const parts = name.trim().split(/\s+/)

  return (
    (parts[0]?.[0] ?? '?') +
    (parts.length > 1 ? parts.at(-1)[0] : '')
  ).toUpperCase()
}

export function formatDate(iso) {
  if (!iso) return 'Not available'

  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return 'Not available'

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  })
}

export function formatDateTime(iso) {
  if (!iso) return 'Not available'

  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return 'Not available'

  return date.toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}
