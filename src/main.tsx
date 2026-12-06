import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import "./index.css"
import App from "./App"
import { SPECIMENS, img } from "@/data/images"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Offline mode: register the service worker, then download every page and
// picture once so the whole reviewer works without internet afterwards.
if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register("/sw.js")
      await navigator.serviceWorker.ready
      // On the very first visit the page isn't controlled yet; wait until the
      // service worker takes over so the downloads below get saved.
      if (!navigator.serviceWorker.controller) {
        await new Promise((resolve) => {
          navigator.serviceWorker.addEventListener("controllerchange", resolve, { once: true })
          setTimeout(resolve, 5000)
        })
      }
      // Files the page already loaded before the service worker took over
      // (main script, styles, fonts): request them again so they get saved.
      const loaded = performance
        .getEntriesByType("resource")
        .map((e) => e.name)
        .filter((u) => u.startsWith(location.origin) || /fonts\.(googleapis|gstatic)\.com/.test(u))
      await Promise.allSettled([
        ...loaded.map((u) => fetch(u)),
        import("@/pages/Notes"),
        import("@/pages/Flashcards"),
        import("@/pages/Exam"),
        import("@/pages/Identify"),
        import("@/pages/Drill"),
        import("@/pages/LifeCycle"),
        ...SPECIMENS.map((s) => fetch(img(s.key))),
      ])
    } catch {
      /* offline support is optional */
    }
  })
}
