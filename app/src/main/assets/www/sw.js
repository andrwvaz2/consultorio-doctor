// Service worker de la versión web (PWA). Sube VERSION cada vez que cambie cualquier archivo de la app.
const VERSION = '1.5.0';
const CACHE = 'consultorio-' + VERSION;
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'dibujos.js', 'sonidos.js', 'veterinario.js', 'oficio-doctor.svg', 'oficio-veterinario.svg', 'logo-csg.svg', 'logo.png', 'logo.svg', 'marca.svg', 'corazon.svg', 'kofi.gif', 'kofi-quieto.png', 'manifest.webmanifest',
  'icon-192.png', 'icon-512.png', 'icon-maskable-192.png', 'icon-maskable-512.png', 'apple-touch-icon.png',
  'fonts/GochiHand-Regular.ttf', 'fonts/PatrickHand-Regular.ttf'];
// un archivo faltante (404) no debe impedir instalar el resto
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('consultorio-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r)));
});
