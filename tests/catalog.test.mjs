import test from 'node:test'
import assert from 'node:assert/strict'
import { games, source, actions, availability } from '../src/catalog/games.ts'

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

test('only verified builds have actions and withdrawals return to source only', () => {
  assert.equal(games.filter(g => g.play).length, 4)
  assert.equal(games.filter(g => !actions(g).length).length, 5)
  for (const game of games) {
    const withdrawn = { ...game, play: undefined, release: undefined }
    assert.deepEqual(actions(withdrawn), [])
    assert.equal(availability(withdrawn), 'In development')
    for (const { label, href } of actions(game)) {
      if (label === 'Play in browser') {
        assert.equal(game.target, 'Browser')
        assert.match(href, /^https:\/\/[a-z]+\.kodade\.com\/$/)
      } else {
        assert.ok(href.startsWith(source(game) + '/releases/download/' + game.release.version + '/'))
        assert.ok(label.includes(game.release.version))
      }
    }
  }
  const mud = games.find(g => g.slug === 'mud-county')
  assert.equal(actions(mud).length, 3)
  assert.equal(availability(mud), 'macOS · Windows · Linux')
  assert.equal(actions(games[0])[0].label, 'Download self-hosted web ZIP · v0.6.0')
})
