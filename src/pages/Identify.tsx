import { useMemo, useState } from "react"
import { ArrowRight, Eye, EyeOff, Lightbulb, RotateCcw, Tags } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ALL_LABELS, LABEL_ITEMS, SPECIMENS, img, type Specimen } from "@/data/images"
import { useIdHistory } from "@/hooks/use-progress"
import { cn, shuffle } from "@/lib/utils"

/* ---------------- Name the organism ---------------- */
function NameQuiz() {
  const [round, setRound] = useState(() => shuffle(SPECIMENS))
  const [i, setI] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [hint, setHint] = useState(false)
  const [, setHistory] = useIdHistory()

  const it = round[i] as Specimen | undefined
  const options = useMemo(
    () => (it ? shuffle([it, ...shuffle(SPECIMENS.filter((s) => s.key !== it.key && s.topic === it.topic)).slice(0, 3)]) : []),
    [it]
  )

  const pick = (k: string) => {
    if (picked || !it) return
    setPicked(k)
    if (k === it.key) setScore((s) => s + 1)
  }
  const next = () => {
    const n = i + 1
    if (n >= round.length) setHistory((h) => [...h.slice(-19), { at: Date.now(), score, total: round.length }])
    setI(n); setPicked(null); setHint(false)
  }
  const restart = () => { setRound(shuffle(SPECIMENS)); setI(0); setScore(0); setPicked(null); setHint(false) }

  if (!it) {
    const pct = Math.round((score / round.length) * 100)
    return (
      <Card className="items-center gap-3 py-14 text-center">
        <p className="text-5xl font-extrabold">{pct}%</p>
        <p className="text-lg font-semibold">{score} of {round.length} identified correctly</p>
        <Button onClick={restart}><RotateCcw /> Play again</Button>
      </Card>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,420px)_1fr]">
      <div className="overflow-hidden rounded-2xl border bg-black shadow-lg">
        <img src={img(it.key)} alt="Identify this" className="aspect-square w-full object-contain" />
      </div>
      <Card className="gap-5">
        <CardHeader>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Item {i + 1} of {round.length}</span>
            <span className="font-semibold text-foreground">Score {score}</span>
          </div>
          <Progress value={(i / round.length) * 100} className="h-1.5" />
          <CardTitle className="pt-2 text-xl">What is shown in the picture?</CardTitle>
          <CardDescription>Picture from: {it.source}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2.5">
          {options.map((o) => {
            const right = picked && o.key === it.key
            const wrong = picked === o.key && o.key !== it.key
            return (
              <button
                key={o.key}
                onClick={() => pick(o.key)}
                className={cn(
                  "w-full rounded-xl border-2 bg-card px-4 py-3 text-left font-medium transition-all hover:border-primary/50 hover:bg-secondary/50 cursor-pointer",
                  right && "border-success bg-success/10",
                  wrong && "border-destructive bg-destructive/10"
                )}
              >
                {o.name}
              </button>
            )
          })}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            {!picked ? (
              <Button variant="ghost" onClick={() => setHint(true)} disabled={hint}><Lightbulb /> {hint ? it.hint : "Show a hint"}</Button>
            ) : (
              <p className={cn("text-sm font-semibold", picked === it.key ? "text-success" : "text-destructive")}>
                {picked === it.key ? "Correct!" : `It's ${it.name}.`} <span className="font-normal text-muted-foreground">{it.hint}.</span>
              </p>
            )}
            {picked && <Button onClick={next}>{i + 1 === round.length ? "See score" : "Next"} <ArrowRight /></Button>}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

/* ---------------- Label the parts ---------------- */
function LabelQuiz() {
  const [idx, setIdx] = useState(0)
  const [choice, setChoice] = useState<Record<number, string>>({})
  const [checked, setChecked] = useState(false)
  const item = LABEL_ITEMS[idx]

  const options = useMemo(() => {
    const own = item.pins.map((p) => p.label)
    return shuffle([...own, ...shuffle(ALL_LABELS.filter((l) => !own.includes(l))).slice(0, 2)])
  }, [item])

  const select = (n: number) => { setIdx(n); setChoice({}); setChecked(false) }
  const correct = item.pins.filter((p, n) => choice[n] === p.label).length

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {LABEL_ITEMS.map((x, n) => (
          <Button key={x.key} variant={n === idx ? "default" : "outline"} size="sm" onClick={() => select(n)}>{x.short}</Button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-[minmax(0,420px)_1fr]">
        <div className="relative overflow-hidden rounded-2xl border bg-black shadow-lg">
          <img src={img(item.key)} alt={item.title} className="w-full" />
          {item.pins.map((p, n) => {
            const state = checked ? (choice[n] === p.label ? "ok" : "no") : choice[n] ? "set" : "empty"
            return (
              <span
                key={n}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                className={cn(
                  "absolute grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-[oklch(0.24_0.05_300)] text-sm font-extrabold text-[oklch(0.24_0.05_300)] shadow-lg",
                  state === "empty" && "bg-amber-300",
                  state === "set" && "bg-white",
                  state === "ok" && "bg-emerald-400",
                  state === "no" && "bg-rose-400"
                )}
              >
                {n + 1}
              </span>
            )
          })}
        </div>
        <Card className="gap-5">
          <CardHeader>
            <CardTitle className="text-xl">{item.title}</CardTitle>
            <CardDescription>Choose the right label for each numbered pin.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {item.pins.map((p, n) => (
              <div key={n} className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-amber-300 text-sm font-extrabold text-[oklch(0.24_0.05_300)]">{n + 1}</span>
                  <Select value={choice[n] ?? ""} onValueChange={(v) => { setChoice((c) => ({ ...c, [n]: v })); setChecked(false) }}>
                    <SelectTrigger className="w-full bg-card"><SelectValue placeholder="Choose a label" /></SelectTrigger>
                    <SelectContent>{options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                {checked && (
                  <p className={cn("pl-11 text-sm", choice[n] === p.label ? "text-success" : "text-destructive")}>
                    {choice[n] === p.label ? "Correct" : <>Answer: <b>{p.label}</b></>}
                  </p>
                )}
              </div>
            ))}
            <div className="flex flex-wrap gap-2 pt-2">
              <Button onClick={() => setChecked(true)}><Tags /> Check labels</Button>
              <Button variant="outline" onClick={() => { setChoice(Object.fromEntries(item.pins.map((p, n) => [n, p.label]))); setChecked(true) }}>Show answers</Button>
              <Button variant="ghost" onClick={() => { setChoice({}); setChecked(false) }}>Clear</Button>
            </div>
            {checked && (
              <div className="rounded-xl border border-teal/30 bg-teal/10 p-3 text-sm">
                <p className="font-bold">{correct} / {item.pins.length} correct</p>
                <p className="text-muted-foreground">{item.note}</p>
              </div>
            )}
            <p className="text-xs text-muted-foreground">Pin positions on the slide illustrations are approximate.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

/* ---------------- Gallery ---------------- */
function Gallery() {
  const [hide, setHide] = useState(false)
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})
  return (
    <div className="space-y-4">
      <label className="flex w-fit items-center gap-3 rounded-lg bg-muted/60 px-3 py-2 text-sm font-medium">
        {hide ? <EyeOff className="size-4" /> : <Eye className="size-4" />} Hide names (tap a name to reveal it)
        <Switch checked={hide} onCheckedChange={(v) => { setHide(v); setRevealed({}) }} />
      </label>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {SPECIMENS.map((s) => {
          const show = !hide || revealed[s.key]
          return (
            <Card key={s.key} className="gap-0 overflow-hidden py-0">
              <Dialog>
                <DialogTrigger asChild>
                  <button className="block cursor-zoom-in" aria-label="Enlarge picture">
                    <img src={img(s.key)} alt={show ? s.name : "Hidden specimen"} className="aspect-square w-full object-cover transition-transform hover:scale-105" />
                  </button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-xl">
                  <DialogHeader>
                    <DialogTitle>{show ? s.name : "Which organism is this?"}</DialogTitle>
                    <DialogDescription>From: {s.source}{show ? ` • ${s.hint}` : ""}</DialogDescription>
                  </DialogHeader>
                  <img src={img(s.key)} alt="" className="w-full rounded-lg" />
                </DialogContent>
              </Dialog>
              <button
                onClick={() => hide && setRevealed((r) => ({ ...r, [s.key]: !r[s.key] }))}
                className={cn("space-y-1 p-3 text-left", hide && "cursor-pointer")}
              >
                <p className={cn("text-sm font-bold", !show && "rounded bg-muted text-transparent select-none")}>{s.name}</p>
                <Badge variant="outline" className="text-[10px]">{s.source}</Badge>
              </button>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

export default function IdentifyPage() {
  return (
    <div>
      <PageHeader eyebrow="Identify & label" title="Know it on sight">
        Pictures come from your slides and the Mycology &amp; Virology infographic. Name the organism, label its parts, or browse the gallery.
      </PageHeader>
      <Tabs defaultValue="name" className="gap-6">
        <TabsList className="h-11 w-full sm:w-fit">
          <TabsTrigger value="name" className="px-4">Name it</TabsTrigger>
          <TabsTrigger value="label" className="px-4">Label the parts</TabsTrigger>
          <TabsTrigger value="gallery" className="px-4">Gallery</TabsTrigger>
        </TabsList>
        <TabsContent value="name"><NameQuiz /></TabsContent>
        <TabsContent value="label"><LabelQuiz /></TabsContent>
        <TabsContent value="gallery"><Gallery /></TabsContent>
      </Tabs>
    </div>
  )
}
