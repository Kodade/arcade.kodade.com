import { games, source } from '../../src/catalog/games.ts'

// Preview-only presentation notes. Titles, platforms and destinations come from the catalog.
const notes = {
  'rebound-reactor': 'Smash reactor bricks, dodge boss lasers and upgrade your paddle between chambers.',
  'orbital-salvage': 'Thread a towline through a drone field and bring your haul home in one piece.',
  'redlight-racing': 'Stage at the line, time the launch and chase a perfect run down the drag strip.',
  'mud-county': 'Winch stranded trucks out of the Florida swamp without bogging down your own rig.',
  'friday-night-clay': 'Race a dirt modified under the lights. Follow the fast line as the clay changes lap by lap.',
  'neon-heist': 'Steal the cartridge, reroute security doors and shake the drones before the maze shifts.',
  'bankshot-bandit': 'Three shots per table. Bank around brass posts and set off barrels on a tour of frontier saloons.',
  'runaway-rails': 'Route opposing freight trains through a single siding. Watch the last car clear the switch.',
  'eight-second-echo': 'Record eight seconds of movement. Let an echo hold the plate while you race for the gate.',
  'dead-frequency': 'Take a sub into a sunken freighter. One ping might find the recorder and give away your position.',
  'gulf-rescue': 'Hold a helicopter steady in the crosswind and lower a rescue basket to a stranded family.'
}
const $ = s => document.querySelector(s)
const dialog = $('dialog')
const asset = file => '/' + file
const group = game => game.target.toLowerCase()
let shown = games
let previous

function icon(id) {
  return '<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24"><use href="' +
    asset('icons/navigation.svg') + '#' + id + '"/></svg>'
}

function photo(game, type) {
  const img = document.createElement('img')
  img.alt = ''
  img.onerror = () => {
    if (type === 'svg') {
      img.replaceWith(document.createTextNode(game.title))
    } else {
      img.hidden = true
      img.parentElement?.classList.add('missing')
    }
  }
  img.src = asset('cabinets/' + game.slug + '.' + type)
  return img
}

function metadata(game) {
  return '<span>' + icon(group(game)) + game.target + '</span><span class="status">In development</span>'
}

function openGame(game, button) {
  // Let the native dialog restore focus even for touch and pointer activation.
  button.focus({ preventScroll: true })
  previous = game
  $('#poster').classList.remove('missing')
  $('#poster').replaceChildren(photo(game, 'webp'))
  $('dialog .meta').innerHTML = metadata(game)
  $('#title').textContent = game.title
  $('#hook').textContent = notes[game.slug]
  $('#repo').href = source(game)
  dialog.showModal()
  dialog.scrollTop = 0
}

function cabinet(game) {
  const li = document.createElement('li')
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'cabinet'
  button.dataset.slug = game.slug
  button.setAttribute('aria-haspopup', 'dialog')
  button.setAttribute('aria-label', game.title + ', ' + game.target + ', in development. View details')
  button.innerHTML = '<span class="sign"></span><span class="screen"></span>' +
    '<span class="deck" aria-hidden="true"><i class="stick"></i><i class="speaker"></i><i class="keys"></i></span>' +
    '<span class="meta">' + metadata(game) + '</span>'
  button.querySelector('.sign').append(photo(game, 'svg'))
  button.querySelector('.screen').append(photo(game, 'webp'))
  button.onclick = () => openGame(game, button)
  li.append(button)
  return li
}

function select(filter) {
  shown = games.filter(g => filter === 'All games' || g.target === filter)
  for (const b of $('#filters').children) b.setAttribute('aria-pressed', String(b.dataset.filter === filter))
  $('#games').replaceChildren(...shown.map(cabinet))
  $('#count').textContent = shown.length + ' games, ' + filter + '. All in development.'
}

for (const [name, symbol] of [['All games','all'],['Browser','browser'],['Desktop','desktop']]) {
  const b = document.createElement('button')
  b.type = 'button'
  b.dataset.filter = name
  const count = games.filter(g => name === 'All games' || g.target === name).length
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
select('All games')
