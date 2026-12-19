import test from 'node:test'
import assert from 'node:assert/strict'
import { recentGames, remember, clearRecent, historyKey } from '../src/catalog/history.ts'

test('local history is bounded, deduplicated and scoped to the arcade', () => {
  const store = new Map([['scores', 'keep']])
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
    getItem: key => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, value),
    removeItem: key => store.delete(key),
  } })
  assert.deepEqual(recentGames(), [])
  const ids = ['neon-heist', 'bankshot-bandit', 'runaway-rails', 'mud-county', 'eight-second-echo']
  ids.forEach(remember)
  remember(ids[2])
  assert.deepEqual(recentGames().map(g => g.slug), [ids[2], ids[4], ids[3], ids[1]])
  for (const raw of ['{', 'null', '{"version":0,"slugs":[]}', '{"version":1,"slugs":[1]}']) {
    store.set(historyKey, raw)
    assert.deepEqual(recentGames(), [])
    remember(ids[1])
    assert.equal(store.get(historyKey), raw)
  }
  assert.ok(clearRecent())
  assert.deepEqual([...store], [['scores', 'keep']])
})
