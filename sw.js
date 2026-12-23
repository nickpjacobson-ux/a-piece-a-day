/*
  Keeps a copy of the page on the iPad so it still opens when there is no internet.
  It always asks the network first, so a saved copy is only ever used as a fallback.
*/
var CACHE = "todays-piece-1";

self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (event) { event.waitUntil(self.clients.claim()); });

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;          /* YouTube and the rest go straight through */
  if (/\.(mp3|m4a|ogg|wav)$/i.test(url.pathname)) return;    /* audio streams in pieces; leave it to the browser */

  /* One saved copy per file, whatever is after the "?" */
  var key = url.origin + url.pathname;

  event.respondWith(
    fetch(req).then(function (res) {
      if (res && res.status === 200 && res.type === "basic") {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { return c.put(key, copy); }).catch(function () {});
      }
      return res;
    }).catch(function () {
      return caches.open(CACHE).then(function (c) {
        return c.match(key).then(function (hit) {
          if (hit) return hit;
          if (req.mode === "navigate") return c.match(self.registration.scope);
          return Response.error();
        });
      });
    })
  );
});
