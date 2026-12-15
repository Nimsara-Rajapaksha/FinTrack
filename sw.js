const prefix = 'fintrack-local-' + self.registration.scope + '-'
const cacheName = prefix + 'v1'
const assets = [
  './',
  './index.html',
  './styles/app.css',
  './src/domain/finance.js',
  './src/domain/validate.js',
  './src/state.js',
  './src/data/storage.js',
  './src/data/demo.js',
  './src/data/pin.js',
  './src/data/exports.js',
  './src/ui/icons.js',
  './src/ui/nav.js',
  './src/ui/helpers.js',
  './src/ui/charts.js',
  './src/pages/dashboard.js',
  './src/pages/ledger.js',
  './src/pages/settings.js',
  './src/app.js',
]
self.addEventListener('install', (event) =>
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(assets))),
)
self.addEventListener('activate', (event) =>
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith(prefix) && key !== cacheName)
          await caches.delete(key)
      await self.clients.claim()
    })(),
  ),
)
self.addEventListener('fetch', (event) => {
  const target = new URL(event.request.url)
  target.hash = ''
  if (
    event.request.method !== 'GET' ||
    !assets.some(
      (path) => new URL(path, self.registration.scope).href === target.href,
    )
  )
    return
  event.respondWith(
    caches
      .open(cacheName)
      .then(
        async (cache) =>
          (await cache.match(target.href)) || fetch(event.request),
      ),
  )
})
