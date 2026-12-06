import { lazy, Suspense, useEffect } from "react"
import { NavLink, Route, Routes, useLocation } from "react-router-dom"
import { BookOpen, ClipboardCheck, GalleryVerticalEnd, House, Microscope, Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/hooks/use-theme"
import { cn } from "@/lib/utils"
import HomePage from "@/pages/Home"
const NotesPage = lazy(() => import("@/pages/Notes"))
const FlashcardsPage = lazy(() => import("@/pages/Flashcards"))
const ExamPage = lazy(() => import("@/pages/Exam"))
const IdentifyPage = lazy(() => import("@/pages/Identify"))
const DrillPage = lazy(() => import("@/pages/Drill"))
const LifeCyclePage = lazy(() => import("@/pages/LifeCycle"))

const NAV = [
  { to: "/", label: "Home", icon: House, end: true },
  { to: "/notes", label: "Notes", icon: BookOpen },
  { to: "/flashcards", label: "Flashcards", icon: GalleryVerticalEnd },
  { to: "/exam", label: "Mock Exam", icon: ClipboardCheck },
  { to: "/identify", label: "Identify", icon: Microscope },
]

function Logo() {
  return (
    <NavLink to="/" className="flex items-center gap-2.5 font-extrabold tracking-tight">
      <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <Microscope className="size-5" />
      </span>
      <span className="leading-tight">
        MidwiferyMicro
        <span className="block text-xs font-medium text-muted-foreground">Exam reviewer</span>
      </span>
    </NavLink>
  )
}

function ThemeButton() {
  const { toggle } = useTheme()
  return (
    <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle dark mode">
      <Sun className="hidden dark:block" />
      <Moon className="dark:hidden" />
    </Button>
  )
}

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <div className="min-h-dvh md:grid md:grid-cols-[248px_1fr]">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh flex-col border-r bg-card/60 p-4 backdrop-blur md:flex">
        <div className="flex items-center justify-between px-2 py-1">
          <Logo />
        </div>
        <nav className="mt-8 flex flex-col gap-1">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground",
                  isActive && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                )
              }
            >
              <Icon className="size-4" /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto space-y-3 px-2">
          <div className="flex items-center justify-between rounded-lg bg-secondary px-3 py-2 text-sm">
            <span className="font-medium text-secondary-foreground">Theme</span>
            <ThemeButton />
          </div>
          <p className="text-xs text-muted-foreground">BS Midwifery • Medical Parasitology</p>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b bg-background/85 px-4 py-2.5 backdrop-blur md:hidden">
        <Logo />
        <ThemeButton />
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 pt-6 pb-28 sm:px-6 md:px-10 md:pt-10 md:pb-16">
        <Suspense fallback={<div className="py-24 text-center text-muted-foreground">Loading…</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/notes" element={<NotesPage />} />
          <Route path="/flashcards" element={<FlashcardsPage />} />
          <Route path="/exam" element={<ExamPage />} />
          <Route path="/identify" element={<IdentifyPage />} />
          <Route path="/drill" element={<DrillPage />} />
          <Route path="/life-cycles" element={<LifeCyclePage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
        </Suspense>
      </main>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn("flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-muted-foreground", isActive && "text-primary")
            }
          >
            <Icon className="size-5" />
            {label.replace("Mock ", "")}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
