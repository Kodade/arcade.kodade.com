import { games, source } from './catalog/games.ts'
import './style.css'

const list = document.querySelector('#catalog')!
for (const game of games) {
  const item = document.createElement('li')
  const link = document.createElement('a')
  link.href = source(game)
  link.textContent = game.title
  const platform = document.createElement('span')
  platform.textContent = game.target
  item.append(link, platform)
  list.append(item)
}
