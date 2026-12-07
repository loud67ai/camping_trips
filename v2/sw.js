/* Optional offline cache for the V2 site (stretch goal). Network-first for pages/code/data so edits show up; cached copy when offline. */
const CACHE = 'winter-loop-v2-18';
const CORE = ['./', 'index.html', 'trip.html', 'today.html', 'day.html', 'campgrounds.html', 'campground.html', 'routes.html', 'driving.html', 'fuel.html', 'weather.html', 'checklists.html', 'contacts.html', 'dogs.html', 'food.html', 'helpful.html', 'confirm.html', 'trails.html',
  'css/app.css', 'js/core.js', 'js/views.js', 'js/weather.js', 'js/checklists.js', 'js/pages.js', 'data/trip-data.js', 'data/weather-curves.js'];

self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return; // Google Docs, weather and maps stay live
  e.respondWith(fetch(req).then(res => { if (res.ok && !/\.(pdf|png)$/.test(url.pathname)) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; })
    .catch(() => caches.match(req, { ignoreSearch: true })));
});
