import { useCallback, useEffect, useState } from "react"

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

/** useState that survives reloads. Fails quietly when storage is unavailable. */
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => read(key, initial))

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
      window.dispatchEvent(new CustomEvent("ls-change", { detail: key }))
    } catch {
      /* storage unavailable */
    }
  }, [key, value])

  useEffect(() => {
    const sync = (e: Event) => {
      if ((e as CustomEvent).detail === key) {
        const next = read(key, initial)
        setValue((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next))
      }
    }
    window.addEventListener("ls-change", sync)
    return () => window.removeEventListener("ls-change", sync)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const reset = useCallback(() => setValue(initial), [initial])
  return [value, setValue, reset] as const
}
