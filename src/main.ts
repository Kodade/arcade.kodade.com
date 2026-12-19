import { games, source, actions, availability, type Entry } from './catalog/games.ts'

import { recentGames, remember, clearRecent } from './catalog/history.ts'
import './style.css'

const $ = <T extends HTMLElement = HTMLElement>(selector: string) => document.querySelector<T>(selector)!
const dialog = $<HTMLDialogElement>('dialog')
const asset = (file: string) => '/' + file
const group = (game: Entry) => game.target.toLowerCase()
let shown = games
let previous: Entry | undefined

function icon(id: string) {
  return '<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24"><use href="' +
    asset('icons/navigation.svg') + '#' + id + '"/></svg>'
}

function photo(game: Entry, type: 'svg' | 'webp') {
  const img = document.createElement('img')
  img.alt = ''
  img.onerror = () => {
    if (type === 'svg') {
      img.replaceWith(document.createTextNode(game.title))
    } else {
      img.parentElement?.classList.add('missing')
      img.replaceWith(document.createTextNode(game.title))
    }
  }
  img.src = asset('cabinets/' + game.slug + '.' + type)
  return img
}

function metadata(game: Entry) {
  return '<span>' + icon(group(game)) + game.target + '</span><span class="status">' + availability(game) + '</span>'
}

function openGame(game: Entry, button: HTMLElement) {
  // Let the native dialog restore focus even for touch and pointer activation.
  button.focus({ preventScroll: true })
  previous = game
  $('#poster').classList.remove('missing')
  $('#poster').replaceChildren(photo(game, 'webp'))
  $('dialog .meta').innerHTML = metadata(game)
  $('#title').textContent = game.title
  $('#hook').textContent = game.hook
  $<HTMLAnchorElement>('#repo').href = source(game)
  $('#records').textContent = game.play
    ? 'Open the game to see your saved progress in this browser.'
    : game.release ? 'Records stay in the game on your device.' : ''
  const links = actions(game).map(action => {
    const link = document.createElement('a')
    link.href = action.href
    link.onclick = () => {
      remember(game.slug)
      dialog.onclose = () => {
        dialog.onclose = null
        showRecent()
        if (button.closest('#history') || !button.isConnected) {
          $('#history button')?.focus({ preventScroll: true })
        }
      }
    }
    link.textContent = action.label
    link.insertAdjacentHTML('beforeend', icon('external'))
    return link
  })
  $('#builds').replaceChildren(...links)
  dialog.showModal()
  $('#close').focus({ preventScroll: true })
  dialog.scrollTop = 0
}

function cabinet(game: Entry) {
  const li = document.createElement('li')
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'cabinet'
  button.dataset.slug = game.slug
  button.setAttribute('aria-haspopup', 'dialog')
  button.setAttribute('aria-label', game.title + ', ' + game.target + ', ' + availability(game) + '. View details')
  button.innerHTML = '<span class="sign"></span><span class="screen"></span>' +
    '<span class="deck" aria-hidden="true"><i class="stick"></i><i class="speaker"></i><i class="keys"></i></span>' +
    '<span class="meta">' + metadata(game) + '</span>'
  button.querySelector('.sign')!.append(photo(game, 'svg'))
  button.querySelector('.screen')!.append(photo(game, 'webp'))
  button.onclick = () => openGame(game, button)
  li.append(button)
  return li
}

function select(filter: string) {
  shown = games.filter(g => filter === 'All games' || g.target === filter)
  for (const b of document.querySelectorAll<HTMLButtonElement>('#filters button')) {
    b.setAttribute('aria-pressed', String(b.dataset.filter === filter))
  }
  $('#games').replaceChildren(...shown.map(cabinet))
  $('#count').textContent = shown.length + ' games, ' + filter + '.'
}

for (const [name, symbol] of [['All games','all'],['Browser','browser'],['Desktop','desktop']]) {
  const b = document.createElement('button')
  b.type = 'button'
  b.dataset.filter = name
  const count = games.filter(g => name === 'All games' || g.target === name).length
  b.setAttribute('aria-label', name + ', ' + count)
  b.innerHTML = icon(symbol) + name + '<span>' + count + '</span>'
  b.onclick = () => select(name)
  $('#filters').append(b)
}

$('#pick').insertAdjacentHTML('afterbegin', icon('dice'))
$('#pick').onclick = () => {
  const choices = shown.length > 1 ? shown.filter(g => g !== previous) : shown
  openGame(choices[Math.floor(Math.random() * choices.length)], $('#pick'))
}
$('#repo').insertAdjacentHTML('beforeend', icon('external'))
$('footer a').insertAdjacentHTML('beforeend', icon('external'))
$('#close').innerHTML = icon('close')
$('#close').onclick = () => dialog.close()
dialog.onclick = e => {
  const box = dialog.getBoundingClientRect()
  if (e.target === dialog && (e.clientX < box.left || e.clientX > box.right ||
    e.clientY < box.top || e.clientY > box.bottom)) dialog.close()
}
function showRecent() {
  const recent = recentGames()
  $('#recent').hidden = recent.length === 0
  $('#history').replaceChildren(...recent.map(game => {
    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = game.title
    button.setAttribute('aria-haspopup', 'dialog')
    button.onclick = () => openGame(game, button)
    return button
  }))
}

$('#clear').onclick = () => {
  if (clearRecent()) {
    showRecent()
    $('#count').textContent = 'Recent history cleared.'
    $('#filters [aria-pressed=true]').focus()
  } else {
    $('#count').textContent = 'Unable to clear history on this device.'
  }
}
// Refresh on browser Back, including returns from the back-forward cache.
window.addEventListener('pageshow', showRecent)
select('All games')

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => {
    // Private browsing and restrictive storage policies can prevent offline use.
  })
}
