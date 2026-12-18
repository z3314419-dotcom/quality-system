/* قشرة الصفحة: تفتح من الكاش لو النت واقع، وبتتجاب من الشبكة الأول لو النت شغال
   عشان أي تحديث ينزل على طول من غير نسخة قديمة عالقة. */
var CACHE = 'qs-shell-v1';

self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) {
        return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;   /* الـ API على script.google.com مش بنلمسه */

  var isPage = req.mode === 'navigate';
  var key = isPage ? self.registration.scope + 'index.html' : req;

  event.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(key, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(key).then(function (hit) {
        if (hit) return hit;
        return caches.match(self.registration.scope + 'index.html').then(function (h2) {
          return h2 || Response.error();
        });
      });
    })
  );
});
