/* Guerrero: funciona sin conexión.
   La página se pide primero a la red (para recibir las mejoras) y, si no hay conexión
   o tarda más de 4 segundos, se abre la copia guardada. Iconos y tipografías salen de la copia.
   Tus datos no pasan por aquí: se guardan en el propio móvil (localStorage). */
const CACHE = 'guerrero-v1';
const CORE = ['./', './index.html', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './icon-maskable.png',
  './fonts/anton-400.woff2', './fonts/barlow-400.woff2', './fonts/barlow-500.woff2', './fonts/barlow-600.woff2', './fonts/barlow-700.woff2',
  './fonts/barlow-condensed-600.woff2', './fonts/barlow-condensed-700.woff2', './fonts/eb-garamond-500i.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // Solo borra copias antiguas de Guerrero: Mi Agenda comparte dominio y tiene las suyas
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('guerrero-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const INDEX = new URL('./index.html', self.registration.scope).href;

function fromNetwork(req) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('lenta')), 4000);
    fetch(req).then(res => {
      clearTimeout(t);
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(INDEX, copy)); }
      resolve(res);
    }, err => { clearTimeout(t); reject(err); });
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return;

  // La página: red primero, copia si no hay conexión o va lenta
  if (req.mode === 'navigate' || url.href.split(/[?#]/)[0] === INDEX) {
    e.respondWith(fromNetwork(req).catch(() => caches.match(INDEX).then(hit => hit || fetch(req))));
    return;
  }

  // Iconos, manifiesto y tipografías: copia primero, y se guarda lo nuevo
  e.respondWith(caches.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req).then(res => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
