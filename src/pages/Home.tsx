import { Link } from "react-router-dom"
import { ArrowRight, BookOpen, ClipboardCheck, GalleryVerticalEnd, Microscope, PenLine, RefreshCw, Target, Trophy } from "lucide-react"
import { ID_ITEMS } from "@/data/identification"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { FLASHCARDS } from "@/data/flashcards"
import { QUESTIONS } from "@/data/questions"
import { SPECIMENS, img } from "@/data/images"
import { TOPICS } from "@/data/notes"
import { useCardProgress, useExamHistory, useIdHistory } from "@/hooks/use-progress"

const MODES = [
  { to: "/notes", icon: BookOpen, title: "Study notes", desc: "Every table from your handout and slides, searchable." },
  { to: "/flashcards", icon: GalleryVerticalEnd, title: "Flashcards", desc: `${FLASHCARDS.length + SPECIMENS.length} cards. Term-first or definition-first.` },
  { to: "/exam", icon: ClipboardCheck, title: "Mock exam", desc: `${QUESTIONS.length} exam-style questions with explanations.` },
  { to: "/identify", icon: Microscope, title: "Identify & label", desc: "Name the organism and label its parts on the picture." },
  { to: "/drill", icon: PenLine, title: "Type-the-answer drill", desc: `${ID_ITEMS.length} identification items. Spell the term from its description.` },
  { to: "/exam#weak", icon: Target, title: "Weak-spot practice", desc: "A quiz built from the subtopics and questions you miss most." },
  { to: "/life-cycles", icon: RefreshCw, title: "Life-cycle sequencing", desc: "Put the stages of 20 parasite life cycles in order (Lab Ex. 11–12)." },
]

export default function HomePage() {
  const [cards] = useCardProgress()
  const [exams] = useExamHistory()
  const [ids] = useIdHistory()

  const known = Object.values(cards).filter((s) => s === "know").length
  const totalCards = FLASHCARDS.length + SPECIMENS.length
  const best = exams.length ? Math.max(...exams.map((e) => Math.round((e.score / e.total) * 100))) : null
  const last = exams.at(-1)
  const idBest = ids.length ? Math.max(...ids.map((e) => Math.round((e.score / e.total) * 100))) : null

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[oklch(0.3_0.09_300)] via-[oklch(0.4_0.15_310)] to-[oklch(0.58_0.19_355)] p-6 text-white shadow-lg sm:p-10">
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-5">
            <Badge className="bg-white/15 text-white">BS Midwifery • Exam reviewer</Badge>
            <h1 className="text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl">
              Medical Parasitology &amp; Protozoology
            </h1>
            <p className="max-w-lg text-white/85">
              Know the parasite, its infective stage, how it spreads, and what it means for mother and baby. Study, drill and test yourself in one place.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-white text-[oklch(0.35_0.12_300)] hover:bg-white/90">
                <Link to="/exam">Take a mock exam <ArrowRight /></Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="text-white hover:bg-white/15 hover:text-white">
                <Link to="/flashcards">Study flashcards</Link>
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {["giardia", "plasmodium", "toxoplasma", "trichomonas", "virus", "candida"].map((k, i) => (
              <div key={k} className={`overflow-hidden rounded-2xl border-2 border-white/25 shadow-xl ${i % 2 ? "translate-y-4" : ""}`}>
                <img src={img(k)} alt="" className="aspect-square w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Progress */}
      <section className="grid gap-4 sm:grid-cols-3">
        <Card className="gap-3">
          <CardHeader>
            <CardDescription className="flex items-center gap-2"><GalleryVerticalEnd className="size-4" /> Flashcards mastered</CardDescription>
            <CardTitle className="text-3xl font-extrabold">{known}<span className="text-base font-medium text-muted-foreground"> / {totalCards}</span></CardTitle>
          </CardHeader>
          <CardContent><Progress value={(known / totalCards) * 100} /></CardContent>
        </Card>
        <Card className="gap-3">
          <CardHeader>
            <CardDescription className="flex items-center gap-2"><Trophy className="size-4" /> Best mock exam</CardDescription>
            <CardTitle className="text-3xl font-extrabold">{best === null ? "—" : `${best}%`}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {last ? `Last: ${last.score}/${last.total} • ${exams.length} attempt${exams.length > 1 ? "s" : ""}` : "No attempts yet"}
          </CardContent>
        </Card>
        <Card className="gap-3">
          <CardHeader>
            <CardDescription className="flex items-center gap-2"><Target className="size-4" /> Best identification round</CardDescription>
            <CardTitle className="text-3xl font-extrabold">{idBest === null ? "—" : `${idBest}%`}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">{ids.length ? `${ids.length} round${ids.length > 1 ? "s" : ""} played` : "No rounds yet"}</CardContent>
        </Card>
      </section>

      {/* Modes */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Ways to review</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {MODES.map(({ to, icon: Icon, title, desc }) => (
            <Link key={to} to={to} className="group">
              <Card className="h-full flex-row items-center gap-4 px-5 py-5 transition-all group-hover:-translate-y-0.5 group-hover:border-primary/40 group-hover:shadow-md">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                  <Icon className="size-6" />
                </span>
                <div className="flex-1">
                  <p className="font-bold">{title}</p>
                  <p className="text-sm text-muted-foreground">{desc}</p>
                </div>
                <ArrowRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Coverage */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold">What's covered</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOPICS.map((t) => (
            <Card key={t.id} className="gap-2">
              <CardHeader>
                <CardTitle>{t.title}</CardTitle>
                <CardDescription>From: {t.source}</CardDescription>
              </CardHeader>
              <CardContent className="flex gap-2 text-sm text-muted-foreground">
                <span>{FLASHCARDS.filter((c) => c.topic === t.id).length} cards</span>•
                <span>{QUESTIONS.filter((q) => q.topic === t.id).length} questions</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
