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
      await Promise.allSettled([
        import("@/pages/Notes"),
        import("@/pages/Flashcards"),
        import("@/pages/Exam"),
        import("@/pages/Identify"),
        ...SPECIMENS.map((s) => fetch(img(s.key))),
      ])
    } catch {
      /* offline support is optional */
    }
  })
}
