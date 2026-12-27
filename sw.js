/* 외국어학습 서비스 워커: 앱 파일은 네트워크 우선(오프라인이면 캐시), 언어 묶음(pack, 버전 쿼리 포함)과 글꼴은 캐시 우선 */
const CACHE = 'fl-v9';
const SHELL = ['./', 'index.html', 'css/app.css', 'js/ll.js', 'js/state.js', 'js/fsrs.js', 'js/units.js', 'js/defs.js', 'js/courses.js', 'js/terms.js', 'js/morph.js', 'js/manifest.js', 'js/vocab.js', 'js/ui.js', 'js/app.js', 'js/v_today.js', 'js/v_course.js', 'js/v_vocab.js', 'js/v_speak.js', 'js/v_more.js', 'firebase-config.js', 'js/sync.js', 'icon.svg', 'manifest.webmanifest'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== 'fl-packs').map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const immutable = (u.origin === location.origin && u.pathname.includes('/pack/')) || /fonts\.(googleapis|gstatic)\.com/.test(u.host);
  if (immutable) {
    e.respondWith(caches.open('fl-packs').then((c) => c.match(e.request).then((hit) => hit || fetch(e.request).then((r) => {
      if (r.ok) { c.put(e.request, r.clone()); if (u.pathname.includes('/pack/')) c.keys().then((ks) => ks.forEach((k) => { const p = new URL(k.url); if (p.pathname === u.pathname && p.search !== u.search) c.delete(k); })); }
      return r; }))));
    return;
  }
  if (u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); } return r; }).catch(() => caches.match(e.request).then((h) => h || caches.match('index.html'))));
});
