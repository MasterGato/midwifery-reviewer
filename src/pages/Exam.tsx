import { useEffect, useMemo, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Flag, ListChecks, Play, RotateCcw, Target, XCircle } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { TopicSelect, type TopicFilter } from "@/components/topic-select"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { QUESTIONS, type Question } from "@/data/questions"
import { TOPICS } from "@/data/notes"
import { useExamHistory } from "@/hooks/use-progress"
import { addResults, useQuestionStats, weakQuestions, weakTags } from "@/hooks/use-stats"
import { tagOf } from "@/data/question-tags"
import { cn, shuffle } from "@/lib/utils"

type Item = Question & { order: number[] }
type Phase = "setup" | "running" | "results"
const LETTERS = "ABCD"

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`

function build(pool: Question[], n: number): Item[] {
  return shuffle(pool).slice(0, n).map((q) => ({ ...q, order: shuffle(q.options.map((_, j) => j)) }))
}

export default function ExamPage() {
  const [phase, setPhase] = useState<Phase>("setup")
  const [topic, setTopic] = useState<TopicFilter>("all")
  const [count, setCount] = useState("30")
  const [timed, setTimed] = useState(true)
  const [practice, setPractice] = useState(false)
  const [items, setItems] = useState<Item[]>([])
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [flags, setFlags] = useState<Record<string, boolean>>({})
  const [cur, setCur] = useState(0)
  const [left, setLeft] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [confirm, setConfirm] = useState(false)
  const [review, setReview] = useState<"all" | "wrong" | "flagged">("all")
  const [history, setHistory] = useExamHistory()
  const submitted = useRef(false)
  const [qstats, setQstats] = useQuestionStats()
  const weak = useMemo(() => weakTags(qstats), [qstats])
  const weakSet = useMemo(() => weakQuestions(qstats), [qstats])

  useEffect(() => {
    if (window.location.hash === "#weak") setTimeout(() => document.getElementById("weak")?.scrollIntoView({ behavior: "smooth" }), 80)
  }, [])

  const pool = useMemo(() => QUESTIONS.filter((q) => topic === "all" || q.topic === topic), [topic])

  const start = (qs?: Question[]) => {
    const list = qs ? build(qs, qs.length) : build(pool, count === "all" ? pool.length : Number(count))
    setItems(list)
    setAnswers({}); setFlags({}); setCur(0); setElapsed(0); setReview("all")
    setLeft(list.length * 60)
    submitted.current = false
    setPhase("running")
    window.scrollTo({ top: 0 })
  }

  const finish = () => {
    if (submitted.current) return
    submitted.current = true
    setConfirm(false)
    const score = items.filter((q) => answers[q.id] === q.answer).length
    setHistory((h) => [...h.slice(-19), { at: Date.now(), topic, score, total: items.length, seconds: elapsed }])
    setQstats((s) => addResults(s, items.map((q) => ({ id: q.id, correct: answers[q.id] === q.answer }))))
    setPhase("results")
    window.scrollTo({ top: 0 })
  }

  // timer
  useEffect(() => {
    if (phase !== "running") return
    const t = setInterval(() => {
      setElapsed((e) => e + 1)
      if (timed) setLeft((l) => l - 1)
    }, 1000)
    return () => clearInterval(t)
  }, [phase, timed])
  useEffect(() => {
    if (phase === "running" && timed && left <= 0 && items.length) finish()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left])

  const choose = (q: Item, j: number) => {
    if (practice && answers[q.id] !== undefined) return
    setAnswers((a) => ({ ...a, [q.id]: j }))
  }

  // keyboard
  useEffect(() => {
    if (phase !== "running") return
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("[role=dialog], [role=combobox]")) return
      const q = items[cur]
      const k = e.key.toUpperCase()
      if (LETTERS.includes(k) && q && q.order[LETTERS.indexOf(k)] !== undefined) choose(q, q.order[LETTERS.indexOf(k)])
      else if (e.key === "ArrowRight") setCur((c) => Math.min(items.length - 1, c + 1))
      else if (e.key === "ArrowLeft") setCur((c) => Math.max(0, c - 1))
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  })

  const answered = Object.keys(answers).length
  const score = items.filter((q) => answers[q.id] === q.answer).length

  /* ---------------- SETUP ---------------- */
  if (phase === "setup") {
    const recent = history.slice().reverse().slice(0, 6)
    return (
      <div>
        <PageHeader eyebrow="Mock exam" title="Test yourself like it's exam day">
          Multiple choice, one question at a time. Flag the ones you're unsure of and come back before you submit.
        </PageHeader>
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Card>
            <CardHeader>
              <CardTitle>Set up your exam</CardTitle>
              <CardDescription>{pool.length} questions available for this coverage.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Coverage</Label>
                  <TopicSelect value={topic} onChange={(v) => setTopic(v as TopicFilter)} />
                </div>
                <div className="space-y-2">
                  <Label>Number of items</Label>
                  <Select value={count} onValueChange={setCount}>
                    <SelectTrigger className="w-full bg-card"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["10", "20", "30", "50"].map((n) => <SelectItem key={n} value={n}>{n} items</SelectItem>)}
                      <SelectItem value="all">All ({pool.length})</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-3 rounded-xl bg-muted/60 p-4">
                <label className="flex items-center justify-between gap-4">
                  <span>
                    <span className="block font-semibold">Timer</span>
                    <span className="text-sm text-muted-foreground">1 minute per item; submits automatically at zero.</span>
                  </span>
                  <Switch checked={timed} onCheckedChange={setTimed} />
                </label>
                <label className="flex items-center justify-between gap-4">
                  <span>
                    <span className="block font-semibold">Practice mode</span>
                    <span className="text-sm text-muted-foreground">Show the answer and explanation right after each item.</span>
                  </span>
                  <Switch checked={practice} onCheckedChange={setPractice} />
                </label>
              </div>
              <Button size="lg" className="w-full" onClick={() => start()}>
                <Play /> Start {count === "all" ? pool.length : Math.min(Number(count), pool.length)}-item exam
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-6">
          <Card id="weak" className="scroll-mt-24">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Target className="size-5 text-rose" /> Your weak spots</CardTitle>
              <CardDescription>Subtopics you get wrong most, from all your mock exams.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {weak.length === 0 ? (
                <p className="py-2 text-sm text-muted-foreground">Finish a mock exam and your weakest subtopics will show up here.</p>
              ) : (
                <>
                  <ul className="space-y-2.5">
                    {weak.slice(0, 5).map((w) => (
                      <li key={w.tag} className="space-y-1">
                        <div className="flex justify-between gap-2 text-sm">
                          <span className="font-medium">{w.tag}</span>
                          <span className={cn("font-bold tabular-nums", w.pct >= 75 ? "text-success" : "text-rose")}>{w.pct}%</span>
                        </div>
                        <Progress value={w.pct} className="h-1.5" />
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full" disabled={weakSet.length === 0} onClick={() => start(weakSet)}>
                    <Target /> {weakSet.length ? `Practice weak spots (${weakSet.length} questions)` : "No weak spots right now"}
                  </Button>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent attempts</CardTitle>
              <CardDescription>Saved on this device.</CardDescription>
            </CardHeader>
            <CardContent>
              {recent.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">Your scores will show up here.</p>
              ) : (
                <ul className="space-y-3">
                  {recent.map((a) => {
                    const pct = Math.round((a.score / a.total) * 100)
                    return (
                      <li key={a.at} className="space-y-1.5">
                        <div className="flex justify-between text-sm">
                          <span className="font-semibold">{a.topic === "all" ? "All topics" : TOPICS.find((t) => t.id === a.topic)?.short}</span>
                          <span className={cn("font-bold", pct >= 75 ? "text-success" : "text-rose")}>{a.score}/{a.total} • {pct}%</span>
                        </div>
                        <Progress value={pct} />
                        <p className="text-xs text-muted-foreground">{new Date(a.at).toLocaleString()} • {fmt(a.seconds)}</p>
                      </li>
                    )
                  })}
                </ul>
              )}
            </CardContent>
          </Card>
          </div>
        </div>
      </div>
    )
  }

  /* ---------------- RESULTS ---------------- */
  if (phase === "results") {
    const pct = Math.round((score / items.length) * 100)
    const wrong = items.filter((q) => answers[q.id] !== q.answer)
    const shown = items.filter((q) => review === "all" || (review === "wrong" ? answers[q.id] !== q.answer : flags[q.id]))
    const byTopic = TOPICS.map((t) => {
      const qs = items.filter((q) => q.topic === t.id)
      return { t, n: qs.length, ok: qs.filter((q) => answers[q.id] === q.answer).length }
    }).filter((x) => x.n)
    const ring = 2 * Math.PI * 52

    return (
      <div className="space-y-6">
        <Card className="overflow-hidden">
          <CardContent className="grid items-center gap-8 md:grid-cols-[auto_1fr]">
            <div className="relative mx-auto size-40">
              <svg viewBox="0 0 120 120" className="size-full -rotate-90">
                <circle cx="60" cy="60" r="52" fill="none" strokeWidth="12" className="stroke-muted" />
                <circle cx="60" cy="60" r="52" fill="none" strokeWidth="12" strokeLinecap="round"
                  className={pct >= 75 ? "stroke-success" : "stroke-rose"}
                  strokeDasharray={ring} strokeDashoffset={ring * (1 - pct / 100)} />
              </svg>
              <div className="absolute inset-0 grid place-items-center text-center">
                <div><p className="text-4xl font-extrabold">{pct}%</p><p className="text-sm text-muted-foreground">{score}/{items.length}</p></div>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <h1 className="text-3xl font-extrabold">{pct >= 90 ? "Excellent — exam-ready!" : pct >= 75 ? "Passed! Review what you missed." : "Keep going — you're building it."}</h1>
                <p className="text-muted-foreground">Finished in {fmt(elapsed)} • {answered} of {items.length} answered</p>
              </div>
              <div className="space-y-2">
                {byTopic.map(({ t, n, ok }) => (
                  <div key={t.id} className="grid grid-cols-[150px_1fr_auto] items-center gap-3 text-sm">
                    <span className="font-medium">{t.short}</span>
                    <Progress value={(ok / n) * 100} />
                    <span className="font-semibold tabular-nums">{ok}/{n}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => setPhase("setup")}><RotateCcw /> New exam</Button>
                {wrong.length > 0 && <Button variant="outline" onClick={() => start(wrong)}>Retake the {wrong.length} I missed</Button>}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Review answers</h2>
          <Tabs value={review} onValueChange={(v) => setReview(v as typeof review)}>
            <TabsList>
              <TabsTrigger value="all" className="px-3">All ({items.length})</TabsTrigger>
              <TabsTrigger value="wrong" className="px-3">Missed ({wrong.length})</TabsTrigger>
              <TabsTrigger value="flagged" className="px-3">Flagged ({Object.values(flags).filter(Boolean).length})</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="space-y-3">
          {shown.map((q) => {
            const n = items.indexOf(q) + 1
            const mine = answers[q.id]
            const ok = mine === q.answer
            return (
              <Card key={q.id} className="gap-3 py-5">
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-3">
                    {ok ? <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" /> : <XCircle className="mt-0.5 size-5 shrink-0 text-destructive" />}
                    <p className="font-semibold">{n}. {q.q}</p>
                  </div>
                  <div className="space-y-1 pl-8 text-sm">
                    {mine !== undefined && !ok && <p className="text-destructive">Your answer: {q.options[mine]}</p>}
                    {mine === undefined && <p className="text-muted-foreground">Not answered</p>}
                    <p className="font-semibold text-success">Correct: {q.options[q.answer]}</p>
                    <p className="text-muted-foreground">{q.why}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
          {shown.length === 0 && <p className="py-8 text-center text-muted-foreground">Nothing in this list.</p>}
        </div>
      </div>
    )
  }

  /* ---------------- RUNNING ---------------- */
  const q = items[cur]
  const mine = answers[q.id]
  const reveal = practice && mine !== undefined

  return (
    <div>
      <div className="sticky top-14 z-20 -mx-4 mb-6 border-b bg-background/90 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 md:top-0 md:-mx-10 md:px-10">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold">Question {cur + 1} <span className="text-muted-foreground">of {items.length}</span></p>
          <div className="flex items-center gap-3">
            {timed && (
              <span className={cn("flex items-center gap-1.5 rounded-md px-2.5 py-1 text-sm font-bold tabular-nums", left < 60 ? "bg-destructive/15 text-destructive" : "bg-secondary text-secondary-foreground")}>
                <Clock className="size-4" /> {fmt(Math.max(0, left))}
              </span>
            )}
            <Button size="sm" onClick={() => (answered < items.length ? setConfirm(true) : finish())}>Submit</Button>
          </div>
        </div>
        <Progress value={(answered / items.length) * 100} className="mt-3 h-1.5" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
        <Card className="gap-5">
          <CardHeader className="flex flex-row items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap gap-1.5"><Badge variant="secondary">{TOPICS.find((t) => t.id === q.topic)?.short}</Badge><Badge variant="outline">{tagOf(q.id)}</Badge></div>
              <CardTitle className="text-xl leading-snug sm:text-2xl">{q.q}</CardTitle>
            </div>
            <Button variant={flags[q.id] ? "default" : "outline"} size="sm" onClick={() => setFlags((f) => ({ ...f, [q.id]: !f[q.id] }))} className={cn(flags[q.id] && "bg-amber-500 text-white hover:bg-amber-500/90")}>
              <Flag /> {flags[q.id] ? "Flagged" : "Flag"}
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {q.order.map((j, k) => {
              const selected = mine === j
              const isRight = reveal && j === q.answer
              const isWrong = reveal && selected && j !== q.answer
              return (
                <button
                  key={j}
                  onClick={() => choose(q, j)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border-2 bg-card px-4 py-3.5 text-left text-[15px] transition-all hover:border-primary/50 hover:bg-secondary/50 cursor-pointer",
                    selected && !reveal && "border-primary bg-secondary",
                    isRight && "border-success bg-success/10",
                    isWrong && "border-destructive bg-destructive/10"
                  )}
                >
                  <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg border text-sm font-bold", selected && !reveal && "border-primary bg-primary text-primary-foreground", isRight && "border-success bg-success text-white", isWrong && "border-destructive bg-destructive text-white")}>
                    {LETTERS[k]}
                  </span>
                  {q.options[j]}
                </button>
              )
            })}
            {reveal && (
              <div className={cn("rounded-xl p-4 text-sm", mine === q.answer ? "bg-success/10" : "bg-destructive/10")}>
                <p className="font-bold">{mine === q.answer ? "Correct!" : `Answer: ${q.options[q.answer]}`}</p>
                <p className="text-muted-foreground">{q.why}</p>
              </div>
            )}
            <div className="flex justify-between pt-2">
              <Button variant="outline" onClick={() => setCur((c) => c - 1)} disabled={cur === 0}><ArrowLeft /> Previous</Button>
              {cur < items.length - 1 ? (
                <Button onClick={() => setCur((c) => c + 1)}>Next <ArrowRight /></Button>
              ) : (
                <Button onClick={() => (answered < items.length ? setConfirm(true) : finish())}><ListChecks /> Finish</Button>
              )}
            </div>
            <p className="hidden text-center text-xs text-muted-foreground sm:block">Keys: A–D to answer • ← → to move</p>
          </CardContent>
        </Card>

        <Card className="h-fit gap-4 lg:sticky lg:top-28">
          <CardHeader><CardTitle className="text-base">Question map</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-8 gap-1.5 lg:grid-cols-5">
              {items.map((it, n) => {
                const a = answers[it.id] !== undefined
                const showRes = practice && a
                return (
                  <button
                    key={it.id}
                    onClick={() => setCur(n)}
                    className={cn(
                      "relative grid aspect-square place-items-center rounded-md border text-xs font-bold transition-colors cursor-pointer",
                      a && !showRes && "border-primary bg-primary/15 text-primary",
                      showRes && (answers[it.id] === it.answer ? "border-success bg-success/15 text-success" : "border-destructive bg-destructive/15 text-destructive"),
                      n === cur && "ring-2 ring-ring ring-offset-2 ring-offset-card"
                    )}
                    aria-label={`Go to question ${n + 1}`}
                  >
                    {n + 1}
                    {flags[it.id] && <span className="absolute -top-1 -right-1 size-2.5 rounded-full bg-amber-500" />}
                  </button>
                )
              })}
            </div>
            <div className="space-y-1 text-xs text-muted-foreground">
              <p><span className="mr-1.5 inline-block size-2.5 rounded-sm bg-primary/40" />Answered: {answered}</p>
              <p><span className="mr-1.5 inline-block size-2.5 rounded-full bg-amber-500" />Flagged: {Object.values(flags).filter(Boolean).length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={confirm} onOpenChange={setConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Submit with {items.length - answered} unanswered?</DialogTitle>
            <DialogDescription>Unanswered items count as wrong. You can go back and finish them first.</DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => { setConfirm(false); setCur(items.findIndex((it) => answers[it.id] === undefined)) }}>Go to first unanswered</Button>
            <Button onClick={finish}>Submit anyway</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
