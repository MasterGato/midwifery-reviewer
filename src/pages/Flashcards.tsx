import { useCallback, useEffect, useMemo, useState } from "react"
import { ArrowLeft, ArrowRight, Check, Keyboard, PenLine, RotateCcw, Shuffle, Undo2 } from "lucide-react"
import { Link } from "react-router-dom"
import { PageHeader } from "@/components/page-header"
import { TopicSelect } from "@/components/topic-select"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { FLASHCARDS, type Flashcard } from "@/data/flashcards"
import { SPECIMENS, img } from "@/data/images"
import { TOPICS } from "@/data/notes"
import { useCardProgress } from "@/hooks/use-progress"
import { useLocalStorage } from "@/hooks/use-local-storage"
import { cn, shuffle } from "@/lib/utils"

const PICTURE_CARDS: Flashcard[] = SPECIMENS.map((s) => ({ id: `img-${s.key}`, topic: s.topic, term: s.name, def: s.hint, image: s.key }))

type Mode = "term" | "def"
type Filter = "all" | "learning" | "new"

function Face({ card, side, front }: { card: Flashcard; side: "term" | "def"; front: boolean }) {
  if (side === "term")
    return (
      <div className="flex flex-col items-center gap-4">
        {card.image && <img src={img(card.image)} alt="" className="h-40 w-56 rounded-xl object-cover shadow-md sm:h-48 sm:w-72" />}
        <p className={cn("font-extrabold tracking-tight", card.image ? "text-xl" : "text-2xl sm:text-3xl")}>
          {card.image && front ? "What is shown?" : card.term}
        </p>
      </div>
    )
  return (
    <div className="space-y-3">
      {card.image && front && <p className="text-2xl font-extrabold">{card.term}</p>}
      <p className={cn("leading-relaxed", card.image && front ? "text-base opacity-90" : "text-lg font-semibold sm:text-xl")}>
        {card.image && !front ? `Clue: ${card.def}` : card.def}
      </p>
    </div>
  )
}

export default function FlashcardsPage() {
  const [deckKey, setDeckKeyRaw] = useLocalStorage<string>("mr.fc.deck", "all")
  const [mode, setMode] = useLocalStorage<Mode>("mr.fc.mode", "term")
  const [filter, setFilterRaw] = useState<Filter>("all")
  const [progress, setProgress] = useCardProgress()
  const [order, setOrderRaw] = useState<string[] | null>(null)
  const [i, setI] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const restart = () => { setI(0); setFlipped(false) }
  const setFilter = (f: Filter) => { setFilterRaw(f); restart() }
  const setOrder = (o: string[] | null) => { setOrderRaw(o); restart() }
  const setDeckKey = (k: string) => { setDeckKeyRaw(k); setOrderRaw(null); restart() }

  const base = useMemo(() => {
    if (deckKey === "pictures") return PICTURE_CARDS
    return deckKey === "all" ? FLASHCARDS : FLASHCARDS.filter((c) => c.topic === deckKey)
  }, [deckKey])

  const deck = useMemo(() => {
    let d = base
    if (filter === "learning") d = d.filter((c) => progress[c.id] === "learning")
    if (filter === "new") d = d.filter((c) => progress[c.id] !== "know")
    if (order) {
      const pos = new Map(order.map((id, n) => [id, n]))
      d = d.slice().sort((a, b) => (pos.get(a.id) ?? 0) - (pos.get(b.id) ?? 0))
    }
    return d
    // progress is read on purpose only when the deck is (re)built
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [base, filter, order])


  const card = deck[i]
  const done = i >= deck.length
  const known = base.filter((c) => progress[c.id] === "know").length
  const learning = base.filter((c) => progress[c.id] === "learning").length

  const go = useCallback((d: number) => {
    setFlipped(false)
    setI((n) => Math.max(0, Math.min(deck.length, n + d)))
  }, [deck.length])

  const mark = useCallback((s: "know" | "learning") => {
    if (!card) return
    setProgress((p) => ({ ...p, [card.id]: s }))
    go(1)
  }, [card, go, setProgress])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea, [role=combobox], [role=listbox]")) return
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); setFlipped((f) => !f) }
      else if (e.key === "ArrowRight") go(1)
      else if (e.key === "ArrowLeft") go(-1)
      else if (e.key === "1") mark("learning")
      else if (e.key === "2") mark("know")
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [go, mark])

  const front = mode === "term"
  const status = card ? progress[card.id] : undefined


  return (
    <div>
      <PageHeader eyebrow="Flashcards" title="Flip, recall, repeat" actions={<Button asChild variant="outline"><Link to="/drill"><PenLine /> Type-the-answer drill</Link></Button>}>
        Choose whether you see the term or the definition first. Mark each card, and your progress is saved on this device.
      </PageHeader>

      <div className="mb-5 flex flex-wrap items-center gap-2">
        <TopicSelect value={deckKey} onChange={setDeckKey} allLabel="All decks" extra={[{ value: "pictures", label: "Picture cards" }]} />
        <Tabs value={mode} onValueChange={(v) => { setMode(v as Mode); setFlipped(false) }}>
          <TabsList className="h-9">
            <TabsTrigger value="term" className="px-3">Term first</TabsTrigger>
            <TabsTrigger value="def" className="px-3">Definition first</TabsTrigger>
          </TabsList>
        </Tabs>
        <Select value={filter} onValueChange={(v) => setFilter(v as Filter)}>
          <SelectTrigger className="bg-card" aria-label="Which cards"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All cards</SelectItem>
            <SelectItem value="new">Not mastered yet</SelectItem>
            <SelectItem value="learning">Still learning only</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" onClick={() => setOrder(shuffle(base.map((c) => c.id)))}><Shuffle /> Shuffle</Button>
        {order && <Button variant="ghost" onClick={() => setOrder(null)}><Undo2 /> In order</Button>}
      </div>

      <div className="mb-2 flex items-center justify-between text-sm text-muted-foreground">
        <span>{deck.length ? `Card ${Math.min(i + 1, deck.length)} of ${deck.length}` : "No cards"}</span>
        <span className="flex gap-3">
          <span className="text-success font-semibold">✓ {known} mastered</span>
          <span className="text-rose font-semibold">{learning} still learning</span>
        </span>
      </div>
      <Progress value={deck.length ? (Math.min(i, deck.length) / deck.length) * 100 : 0} className="mb-6" />

      {deck.length === 0 ? (
        <Card className="items-center gap-3 py-14 text-center">
          <p className="font-semibold">No cards here yet.</p>
          <p className="text-sm text-muted-foreground">
            {filter === "learning" ? "Mark cards as “Still learning” and they'll show up here." : "You've mastered every card in this deck. 🎉"}
          </p>
          <Button variant="outline" onClick={() => setFilter("all")}>Show all cards</Button>
        </Card>
      ) : done ? (
        <Card className="items-center gap-4 py-14 text-center">
          <p className="text-4xl">🎉</p>
          <p className="text-2xl font-extrabold">Round complete</p>
          <p className="text-muted-foreground">{known} mastered • {learning} still learning in this deck</p>
          <div className="flex flex-wrap justify-center gap-2">
            <Button onClick={() => { setI(0); setFlipped(false) }}><RotateCcw /> Go again</Button>
            {learning > 0 && <Button variant="outline" onClick={() => setFilter("learning")}>Review “still learning”</Button>}
          </div>
        </Card>
      ) : (
        <>
          <div className="flip-scene mx-auto max-w-2xl">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className={cn("flip-card relative grid h-[340px] w-full cursor-pointer sm:h-[380px]", flipped && "is-flipped")}
              aria-label="Flip card"
            >
              <div className="flip-face absolute inset-0 flex flex-col items-center justify-center rounded-3xl border bg-card p-8 text-center shadow-lg">
                <Badge variant="secondary" className="absolute top-4 left-4">
                  {deckKey === "pictures" ? "Picture" : TOPICS.find((t) => t.id === card.topic)?.short}
                </Badge>
                {status && (
                  <Badge className={cn("absolute top-4 right-4", status === "know" ? "bg-success" : "bg-rose")}>
                    {status === "know" ? "Mastered" : "Still learning"}
                  </Badge>
                )}
                <Face card={card} side={front ? "term" : "def"} front={front} />
                <span className="absolute bottom-4 text-xs text-muted-foreground">Tap or press Space to flip</span>
              </div>
              <div className="flip-face flip-back absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-[oklch(0.36_0.12_300)] to-[oklch(0.56_0.19_355)] p-8 text-center text-white shadow-lg">
                <span className="absolute top-4 left-4 text-xs font-semibold tracking-wide text-white/70">{front ? "Definition" : "Term"}</span>
                <Face card={card} side={front ? "def" : "term"} front={front} />
              </div>
            </button>
          </div>

          <div className="mx-auto mt-6 grid max-w-2xl grid-cols-[auto_1fr_1fr_auto] gap-2">
            <Button variant="outline" size="lg" onClick={() => go(-1)} disabled={i === 0} aria-label="Previous card"><ArrowLeft /></Button>
            <Button size="lg" variant="outline" className="border-rose/40 px-2 text-sm text-rose hover:bg-rose/10 hover:text-rose sm:text-base" onClick={() => mark("learning")}>
              Still learning
            </Button>
            <Button size="lg" className="bg-success px-2 text-sm text-white hover:bg-success/90 has-[>svg]:px-2 sm:text-base" onClick={() => mark("know")}>
              <Check /> I know it
            </Button>
            <Button variant="outline" size="lg" onClick={() => go(1)} aria-label="Next card"><ArrowRight /></Button>
          </div>
          <p className="mt-4 hidden items-center justify-center gap-2 text-xs text-muted-foreground sm:flex">
            <Keyboard className="size-4" /> Space flip • ← → move • 1 still learning • 2 I know it
          </p>
        </>
      )}

      <div className="mt-10 flex justify-center">
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground"
          onClick={() => setProgress((p) => Object.fromEntries(Object.entries(p).filter(([id]) => !base.some((c) => c.id === id))))}
        >
          <RotateCcw /> Reset progress for this deck
        </Button>
      </div>
    </div>
  )
}
