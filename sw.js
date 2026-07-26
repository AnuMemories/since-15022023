const CACHE_NAME = 'anamika-memory-v1';
const ASSETS = [
    './', './index.html', './css/style.css', './css/animations.css', './css/responsive.css',
    './js/counter.js', './js/rain.js', './js/stars.js', './js/effects.js', './manifest.json'
];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))); });
self.addEventListener('fetch', (e) => { e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request))); });
