const CACHE = 'nam-v3.9.40'; // same number as APP_VERSION in index.html
const NUDGE_CACHE = 'nam-nudge-state', NUDGE_URL = './__nudge_state.json';
// Not ./index.html: Cloudflare redirects it to ./, and a browser refuses a saved redirect as a page.
const ASSETS = ['./','./manifest.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  // Don't skipWaiting automatically — let the client decide when to activate
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE && k !== NUDGE_CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  // Only our own GET files go through the worker. Cross-origin calls (Sheets, Anthropic, and the NAS
  // backup server on the tailnet) and any POST/HEAD are left to the browser: proxying them through
  // the worker can fail Chrome's local-network checks before the request is even sent.
  if(e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request.mode === 'navigate' ? './' : e.request))
  );
});

// Client sends {type:'SKIP_WAITING'} when user taps "Reload" on the update banner
self.addEventListener('message', e => {
  if(e.data?.type === 'SKIP_WAITING') self.skipWaiting();
});

// ── Nudges ─────────────────────────────────────────────────
// The page writes the next 10 days of nudges into NUDGE_CACHE. Periodic Background Sync
// (Android Chrome, installed app) wakes this worker now and then; it shows the nudge for
// the current part of the day once, and never during quiet hours or while the app is open.
function nudgePart(d) {
  const m = d.getHours() * 60 + d.getMinutes();
  if(m >= 7*60 && m < 17*60) return 'day';
  if(m >= 17*60 && m < 21*60 + 30) return 'evening';
  return null;
}
async function maybeNudge() {
  if(!self.Notification || Notification.permission !== 'granted') return;
  const cache = await caches.open(NUDGE_CACHE);
  const res = await cache.match(NUDGE_URL);
  if(!res) return;
  const st = await res.json();
  if(!st.enabled) return;
  const wins = await self.clients.matchAll({ type:'window' });
  if(wins.some(w => w.visibilityState === 'visible')) return;
  const now = new Date(), part = nudgePart(now);
  if(!part) return;
  const ds = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  const item = (st.plan || []).find(p => p.date === ds && p.part === part);
  if(!item || (st.shown || []).includes(item.id)) return;
  await self.registration.showNotification(item.title, { body:item.body, tag:'nam-nudge', icon:'icon-192.png', badge:'icon-192.png' });
  st.shown = [...(st.shown || []), item.id].slice(-60);
  await cache.put(NUDGE_URL, new Response(JSON.stringify(st), { headers:{'Content-Type':'application/json'} }));
}
self.addEventListener('periodicsync', e => {
  if(e.tag === 'nam-nudge') e.waitUntil(maybeNudge());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type:'window' }).then(wins => {
    const w = wins.find(c => 'focus' in c);
    return w ? w.focus() : self.clients.openWindow('./index.html');
  }));
});
