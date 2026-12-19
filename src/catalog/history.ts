import { games, actions } from './games.ts'

export const historyKey = 'kodade.arcade.recent'

// Preserve unreadable or differently versioned saves until explicitly cleared.
function read(): string[] | null {
  const raw = localStorage.getItem(historyKey)
  if (raw === null) return []
  const data = JSON.parse(raw)
  if (data?.version !== 1 || !Array.isArray(data.slugs) ||
      !data.slugs.every((s: unknown) => typeof s === 'string')) return null
  return data.slugs
}

export function recentGames() {
  try {
    return [...new Set(read())].flatMap(slug =>
      games.filter(game => game.slug === slug && actions(game).length)
    ).slice(0, 4)
  } catch {
    return []
  }
}

export function remember(slug: string) {
  try {
    const previous = read()
    if (!previous) return
    const slugs = [...new Set([slug, ...previous])].slice(0, 4)
    localStorage.setItem(historyKey, JSON.stringify({ version: 1, slugs }))
  } catch {
    // Storage may be disabled, full or corrupt. Always allow navigation.
  }
}

export function clearRecent() {
  try {
    localStorage.removeItem(historyKey)
    return true
  } catch {
    return false
  }
}
