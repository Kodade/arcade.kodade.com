import test from 'node:test'
import assert from 'node:assert/strict'
import { games, source } from '../src/catalog/games.ts'

test('the two collections contain eleven distinct games', () => {
  assert.equal(games.length, 11)
  assert.equal(new Set(games.map(game => game.slug)).size, games.length)
  assert.equal(games.filter(game => game.target === 'Desktop').length, 4)
})

test('each title has a source link within the organization', () => {
  for (const game of games) {
    assert.ok(game.title.trim())
    assert.match(source(game), /^https:\/\/github\.com\/Kodade\/[a-z0-9-]+$/)
  }
})
