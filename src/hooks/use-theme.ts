import { useEffect } from "react"
import { useLocalStorage } from "./use-local-storage"

export type Theme = "light" | "dark" | "system"

export function useTheme() {
  const [theme, setTheme] = useLocalStorage<Theme>("mr.theme", "system")
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)")
    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && mq.matches)
      document.documentElement.classList.toggle("dark", dark)
    }
    apply()
    mq.addEventListener("change", apply)
    return () => mq.removeEventListener("change", apply)
  }, [theme])
  const isDark = () => document.documentElement.classList.contains("dark")
  return { theme, setTheme, toggle: () => setTheme(isDark() ? "light" : "dark") }
}
