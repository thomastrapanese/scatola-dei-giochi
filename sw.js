/* Fa funzionare l'app installata anche senza internet. Con la rete si usano sempre i file nuovi, senza rete le copie.
   Non c'è un elenco da tenere aggiornato: i giochi vengono da giochi.js e i loro file si leggono dalle pagine. */
importScripts('giochi.js');
const COPIE = 'scatola-dei-giochi-1', ATTESA = 4000;
const nostro = u => u.origin === location.origin || /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);

async function copia(url, viste) {
  const u = new URL(url, registration.scope); u.hash = '';
  if (!nostro(u) || viste.has(u.href)) return; viste.add(u.href);
  try {
    const r = await fetch(u.href, { cache: 'no-cache' }); if (!r.ok) return;
    const tipo = r.headers.get('content-type') || '', testo = /html|css/.test(tipo) || u.pathname.endsWith('/gioco.js') ? await r.clone().text() : '';
    await (await caches.open(COPIE)).put(u.href, r);
    const altri = [...testo.matchAll(/(?:src|href)="([^"$]+)"|url\((https:[^)]+)\)|copertina:\s*'([^']+)'/g)].map(m => m[1] || m[2] || m[3]);
    await Promise.all(altri.map(a => copia(new URL(a.replace(/&amp;/g, '&'), u.href), viste)));
  } catch (e) { } // un file che manca non blocca gli altri
}
function copiaTutto() { const viste = new Set(); return Promise.all(['./', 'index.html', ...GIOCHI.flatMap(id => [`giochi/${id}/gioco.js`, `giochi/${id}/index.html`])].map(f => copia(f, viste))); }

addEventListener('install', e => { skipWaiting(); e.waitUntil(copiaTutto()); });
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('message', e => { if (e.data === 'aggiorna') e.waitUntil(copiaTutto()); });
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !nostro(new URL(e.request.url))) return;
  e.respondWith((async () => {
    const c = await caches.open(COPIE), salvata = await c.match(e.request, { ignoreVary: true });
    const rete = fetch(e.request).then(r => { if (r.status === 200) e.waitUntil(c.put(e.request, r.clone())); return r; });
    if (!salvata) return rete;
    const lenta = new Promise(ok => setTimeout(ok, ATTESA, salvata)); // rete troppo lenta: meglio la copia
    return Promise.race([rete.then(r => r.ok || r.type === 'opaque' ? r : salvata, () => salvata), lenta]);
  })());
});
