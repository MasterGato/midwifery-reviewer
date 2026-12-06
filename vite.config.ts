import path from "node:path"
import { defineConfig, type Plugin } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { ICONS, drawIcon } from "./scripts/pwa-icons.ts"

/** Draws the home-screen icons (see scripts/pwa-icons.ts) and adds them to the build. */
function pwaIcons(): Plugin {
  return {
    name: "pwa-icons",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const size = ICONS[req.url?.slice(1) ?? ""]
        if (!size) return next()
        res.setHeader("Content-Type", "image/png")
        res.end(drawIcon(size))
      })
    },
    generateBundle() {
      for (const [fileName, size] of Object.entries(ICONS)) {
        this.emitFile({ type: "asset", fileName, source: drawIcon(size) })
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), pwaIcons()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
})
