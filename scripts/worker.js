// The build prepends the revision and the list of local assets.
const prefix = 'kodade-arcade-'
const current = prefix + revision

self.addEventListener('install', event => {
  event.waitUntil(caches.open(current).then(cache =>
    cache.addAll(paths.map(path => new Request(path, { cache: 'reload' })))
  ))
})

// Allow older tabs to finish using their matching HTML and bundles.
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(prefix) && key !== current).map(key => caches.delete(key))
  )))
})

self.addEventListener('fetch', event => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return
  const path = url.pathname === '/' ? '/index.html' : url.pathname
  if (!paths.includes(path)) return
  event.respondWith(caches.open(current)
    .then(cache => cache.match(path))
    .catch(() => undefined)
    .then(response => response || fetch(request)))
})
