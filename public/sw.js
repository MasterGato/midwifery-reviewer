/* Offline support for the MidwiferyMicro reviewer.
 * - Pages: network first, fall back to the cached app shell when offline.
 * - Built JS/CSS, pictures, fonts: cache first (file names change on every build).
 */
const VERSION = "v3"
const SHELL = `shell-${VERSION}`
const ASSETS = `assets-${VERSION}`

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL).then((c) => c.addAll(["/", "/favicon.svg", "/manifest.webmanifest", "/apple-touch-icon.png", "/icon-192.png", "/icon-512.png"])).then(() => self.skipWaiting())
  )
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== SHELL && k !== ASSETS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener("fetch", (event) => {
  const req = event.request
  if (req.method !== "GET") return
  const url = new URL(req.url)

  // Page loads (/, /notes, /exam …): try the network, else the cached app shell.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone()
          caches.open(SHELL).then((c) => c.put("/", copy))
          return res
        })
        .catch(() => caches.match("/", { ignoreVary: true }))
    )
    return
  }

  const sameOrigin = url.origin === self.location.origin
  const isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com"
  if (!sameOrigin && !isFont) return

  // Everything else: cache first, then network (and remember it).
  event.respondWith(
    caches.match(req, { ignoreVary: true, ignoreSearch: false }).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok || res.type === "opaque") {
            const copy = res.clone()
            caches.open(ASSETS).then((c) => c.put(req, copy))
          }
          return res
        })
    )
  )
})
