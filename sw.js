const CACHE = 'slagio-v1304';
const ASSETS = ['/', '/index.html', '/over-ons.html', '/faq.html', '/privacy.html', '/voorwaarden.html', '/styles.css', '/fonts/cinzel.woff2', '/fonts/alegreya.woff2', '/fonts/alegreya-sans-sc-700.woff2', '/fonts/alegreya-sans-sc-800.woff2', '/fonts/alegreya-sans-sc-900.woff2', '/data.js', '/data-havo.meta.js', '/foutenboek-uitleg-havo.js', '/data-vwo.meta.js', '/data-vmbo.meta.js', '/perf.js', '/state.js', '/mascotte.js', '/vonk-kleding.js', '/lottie.min.js', '/vonk-lottie.js', '/vonk.lottie.json', '/vonk-phys.js', '/vonk.js', '/vonk-pop.js', '/vonk-acts.js', '/vonk-eggs.js', '/cloud.js', '/profile.js', '/maatjes.js', '/vak.js', '/sam-formules.js', '/doelen.js', '/sam-mooi.js', '/quiz.js', '/tools.js', '/sim.js', '/lb.js', '/features.js', '/league.js', '/schedule.js', '/plus.js', '/foutenboek.js', '/herhalen.js', '/v4.js', '/zoek.js', '/examenbieb.js', '/mijnstof.js', '/arcade.js', '/arcade2d.js', '/kingdom.js', '/momenten.js', '/social/geluid.js', '/kingdom3d.js', '/clash.js', '/klas.js', '/notif-engine.js', '/onb.js', '/widget.js', '/init.js', '/hoewerkt.js', '/sam-anim.js', '/sam-clip.js', '/ico-swap.js', '/examens.js', '/ce_data.js', '/ce-oud.js', '/examens-2026.js', '/proefexamen-bi.js', '/proefexamen-ec.js', '/proefexamen-sk.js', '/proefexamen-na.js', '/proefexamen-nl.js', '/proefexamen-ak.js', '/proefexamen-wa.js', '/proefexamen-be.js', '/proefexamen-gs.js', '/proefexamen-wb.js', '/proefexamen-en.js', '/proefexamen-mw.js', '/proefexamen-vwo-bi.js', '/proefexamen-vwo-sk.js', '/proefexamen-vwo-na.js', '/proefexamen-vwo-ec.js', '/proefexamen-vwo-wa.js', '/proefexamen-vwo-ak.js', '/proefexamen-vwo-gs.js', '/proefexamen-vwo-wb.js', '/proefexamen-vwo-mw.js', '/proefexamen-vwo-nl.js', '/proefexamen-vwo-en.js', '/proefexamen-vwo-du.js', '/proefexamen-vwo-fr.js', '/proefexamen-vwo-la.js', '/proefexamen-vwo-gr.js', '/proefexamen-vwo-in.js', '/img/gs-koudeoorlog-west.webp', '/img/gs-koudeoorlog-oost.webp', '/img/gs-wo1-mobilisatie.webp', '/img/gs-crisis-jaren30.webp', '/img/gs-dekolonisatie.webp', '/manifest.json', '/widget/slagio-widget.json', '/widget/slagio-widget-data.json', '/icon-192.png', '/icon-512.png', '/logo.svg', '/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  // skipWaiting zodat de nieuwe SW direct overneemt (geen banner nodig).
  // Auto-reload is verwijderd uit init.js zodat er geen sessie-verlies optreedt.
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const { request } = e;
  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;
  // /stad/ is een los spel (Stadbouwer) met eigen bestanden: niet door de Slagio-cache laten lopen.
  if (url.pathname.startsWith('/stad/') || url.pathname === '/stad') return;

  if (request.mode === 'navigate') {
    const pathname = url.pathname.replace(/\/$/, '');
    const isSpaRoute = pathname === '/havo' || pathname === '/vwo' || pathname === '/vmbo';
    const target = isSpaRoute ? '/index.html' : request.url;
    e.respondWith(
      fetch(target)
        .then(res => {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(isSpaRoute ? '/index.html' : request, clone));
          return res;
        })
        .catch(() => caches.match(isSpaRoute ? '/index.html' : request))
    );
    return;
  }

  // Grote/zelden wijzigende bestanden (data + media) blijven cache-first: die
  // wil je niet elke load opnieuw downloaden (data-havo.js is ~800 KB).
  const DATA_FILES = ['/data.js', '/data-havo.meta.js', '/foutenboek-uitleg-havo.js', '/data-vwo.meta.js', '/sam-havo.js', '/sam-vwo.js', '/sam-vmbo.js', '/ce_data.js', '/examens.js'];
  // Per-vak vraagbestanden (/q/*.js) laden lui en wijzigen zelden: cache-first (SWR).
  // foutenboek-meta-*.js (verrijking, ~110 KB) idem: lui geladen, zelden gewijzigd.
  const isBigData = DATA_FILES.includes(url.pathname) || url.pathname.startsWith('/q/') || url.pathname.startsWith('/foutenboek-meta-') || url.pathname.startsWith('/foutenboek-uitleg-') || url.pathname.startsWith('/vendor/') || url.pathname.startsWith('/assets3d/');
  const isCode = !isBigData && (url.pathname.endsWith('.js') || url.pathname.endsWith('.css'));

  if (isCode) {
    // Network-first voor app-code (klein, wijzigt vaak): altijd de verse versie
    // wanneer online, cache als offline-fallback. Zo lopen updates nooit achter.
    e.respondWith(
      fetch(request)
        .then(res => {
          if (res.ok) { const clone = res.clone(); caches.open(CACHE).then(c => c.put(request, clone)); }
          return res;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // Stale-while-revalidate voor data/media: direct uit cache (snel + offline),
  // met een achtergrond-revalidatie zodat een verouderd bestand zich herstelt.
  e.respondWith(
    caches.match(request).then(cached => {
      const network = fetch(request).then(res => {
        if (res.ok) {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(request, clone));
        }
        return res;
      }).catch(() => cached || caches.match('/index.html'));
      return cached || network;
    })
  );
});

// â”€â”€ PUSH (server-side VAPID, voor toekomstige backend) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
self.addEventListener('push', e => {
  const data = e.data ? e.data.json() : {};
  e.waitUntil(self.registration.showNotification(data.title || 'Slagio ðŸ“š', {
    body: data.body || 'Tijd om te oefenen!',
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    data: { url: data.url || '/' },
    vibrate: [200, 100, 200],
    tag: data.tag || 'slagio',
    renotify: true,
    actions: [
      { action: 'open', title: 'ðŸŽ¯ Oefenen' },
      { action: 'dismiss', title: 'Later' }
    ]
  }));
});

// â”€â”€ PERIODIC BACKGROUND SYNC (Chrome PWA: dagelijks, ook als app dicht is) â”€â”€
self.addEventListener('periodicsync', e => {
  if (e.tag === 'slagio-daily') {
    e.waitUntil(_triggerDailyNotif());
  }
});

async function _triggerDailyNotif() {
  const cfg = await _readKV('notif');
  if (!cfg?.enabled) return;

  const now = Date.now();
  if (cfg.lastShown && now - cfg.lastShown < 20 * 3600000) return;

  let title = 'Slagio ðŸ“š';
  let body = 'Vergeet je dagelijkse oefening niet!';
  let url = '/';

  if (cfg.streak > 1) {
    body = `Je hebt een streak van ${cfg.streak} dagen! Oefen even om hem te bewaren. ðŸ”¥`;
  }
  if (cfg.examDays != null && cfg.examDays > 0 && cfg.examDays <= 14) {
    title = `â° Nog ${cfg.examDays} dag${cfg.examDays === 1 ? '' : 'en'}!`;
    body = `Je volgende examen is over ${cfg.examDays} dag${cfg.examDays === 1 ? '' : 'en'}. Vlug even oefenen?`;
    url = '/?start=quiz';
  }

  // Voorkeur: het slim vooraf berekende bericht van de app (notif-engine.js).
  // De SW is "dom" en toont precies wat het brein besliste; de teksten hierboven
  // zijn enkel fallback voor oude configs zonder payload.
  if (cfg.payload && cfg.payload.title) {
    title = cfg.payload.title;
    body = cfg.payload.body || body;
  }

  await self.registration.showNotification(title, {
    body,
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    data: { url },
    vibrate: [200, 100, 200],
    tag: 'slagio-daily',
    renotify: false,
    actions: [
      { action: 'open', title: 'ðŸŽ¯ Oefenen' },
      { action: 'dismiss', title: 'Later' }
    ]
  });

  await _writeKV('notif', { ...cfg, lastShown: now });
}

// â”€â”€ NOTIFICATION CLICK â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
self.addEventListener('notificationclick', e => {
  e.notification.close();
  if (e.action === 'dismiss') return;
  const url = e.notification.data?.url || '/';
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const c of list) {
        if (c.url.startsWith(self.location.origin) && 'focus' in c) return c.focus();
      }
      return clients.openWindow(url);
    })
  );
});

// â”€â”€ MESSAGE (app stuurt streak/examen-data naar SW) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
self.addEventListener('message', e => {
  if (e.data?.type === 'SKIP_WAITING') self.skipWaiting(); // veilige update: alleen op verzoek
  if (e.data?.type === 'NOTIF_CONFIG') _writeKV('notif', e.data.config);
  if (e.data?.type === 'WIDGET_DATA') { _lastWidgetData = e.data.data || {}; e.waitUntil(_renderWidgets(_lastWidgetData)); }
});

// ── PWA WIDGETS (waar ondersteund, bv. het Windows-widgetbord) ─────────────
// De telefoon-home-screen-badge draait via de Badging API in de app zelf
// (widget.js). Dit is de standaard-widgetplumbing: de app stuurt verse data via
// een WIDGET_DATA-bericht; wij renderen die in het Adaptive-Card-sjabloon.
// Volledig guarded → een no-op op platformen zonder widget-ondersteuning.
let _lastWidgetData = null;
async function _renderWidgets(data) {
  if (!self.widgets || !data) return;
  try {
    const installed = await self.widgets.matchAll({});
    for (const w of installed) {
      const tmplUrl = w.definition && w.definition.msAcTemplate;
      if (!tmplUrl) continue;
      const template = await (await fetch(tmplUrl)).text();
      await self.widgets.updateByTag(w.definition.tag, { template, data: JSON.stringify(data) });
    }
  } catch (e) {}
}
self.addEventListener('widgetinstall', e => { e.waitUntil(_renderWidgets(_lastWidgetData || {})); });
self.addEventListener('widgetresize', e => { e.waitUntil(_renderWidgets(_lastWidgetData || {})); });

// â”€â”€ IndexedDB helpers â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function _openDB() {
  return new Promise((res, rej) => {
    const r = indexedDB.open('slagio-sw', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
async function _readKV(key) {
  try {
    const db = await _openDB();
    return new Promise(res => {
      const r = db.transaction('kv', 'readonly').objectStore('kv').get(key);
      r.onsuccess = () => res(r.result || null);
      r.onerror = () => res(null);
    });
  } catch { return null; }
}
async function _writeKV(key, val) {
  try {
    const db = await _openDB();
    return new Promise(res => {
      const tx = db.transaction('kv', 'readwrite');
      tx.objectStore('kv').put(val, key);
      tx.oncomplete = res; tx.onerror = res;
    });
  } catch {}
}
