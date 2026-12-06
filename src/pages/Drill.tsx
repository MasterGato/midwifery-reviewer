import { useEffect, useMemo, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowLeft, ArrowRight, CheckCircle2, CornerDownLeft, Eye, RotateCcw, XCircle } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { TopicSelect } from "@/components/topic-select"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ID_ITEMS, checkAnswer, type CheckResult, type IdItem } from "@/data/identification"
import { TOPICS } from "@/data/notes"
import { addResults, useDrillStats } from "@/hooks/use-stats"
import { cn, shuffle } from "@/lib/utils"

type Which = "all" | "missed" | "new"
type Answer = { item: IdItem; typed: string; result: CheckResult | "skipped" }

export default function DrillPage() {
  const [topic, setTopic] = useState("all")
  const [which, setWhich] = useState<Which>("all")
  const [count, setCount] = useState("20")
  const [stats, setStats] = useDrillStats()
  const [round, setRound] = useState<IdItem[] | null>(null)
  const [i, setI] = useState(0)
  const [typed, setTyped] = useState("")
  const [answers, setAnswers] = useState<Answer[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  const pool = useMemo(() => {
    let p = ID_ITEMS.filter((it) => topic === "all" || it.topic === topic)
    if (which === "missed") p = p.filter((it) => (stats[it.id]?.wrong ?? 0) > 0)
    if (which === "new") p = p.filter((it) => !stats[it.id])
    return p
  }, [topic, which, stats])

  const start = (items?: IdItem[]) => {
    const list = items ?? shuffle(pool).slice(0, count === "all" ? pool.length : Number(count))
    setRound(shuffle(list)); setI(0); setTyped(""); setAnswers([])
  }

  const item = round?.[i]
  const current = answers[i]
  const finished = round !== null && i >= round.length

  useEffect(() => {
    if (item && !current) inputRef.current?.focus()
  }, [item, current])

  const submit = (skip = false) => {
    if (!item || current) return
    const result: Answer["result"] = skip ? "skipped" : checkAnswer(typed, item.answers)
    const next = [...answers]; next[i] = { item, typed, result }
    setAnswers(next)
    setStats((s) => addResults(s, [{ id: item.id, correct: result === "exact" || result === "close" }]))
  }
  const next = () => { setI((n) => n + 1); setTyped("") }

  const missedCount = ID_ITEMS.filter((it) => (stats[it.id]?.wrong ?? 0) > 0).length

  /* ---------- setup ---------- */
  if (!round) {
    return (
      <div>
        <PageHeader eyebrow="Identification drill" title="Type the answer" actions={<Button variant="outline" asChild><Link to="/flashcards"><ArrowLeft /> Flashcards</Link></Button>}>
          Read the description, then type the term, the way identification items appear on the exam. Small spelling slips are accepted, but you'll see the correct spelling.
        </PageHeader>
        <Card>
          <CardContent className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <p className="text-sm font-medium">Coverage</p>
                <TopicSelect value={topic} onChange={setTopic} />
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Which items</p>
                <Select value={which} onValueChange={(v) => setWhich(v as Which)}>
                  <SelectTrigger className="w-full bg-card"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All items</SelectItem>
                    <SelectItem value="missed">Ones I've missed ({missedCount})</SelectItem>
                    <SelectItem value="new">Not tried yet</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Number of items</p>
                <Select value={count} onValueChange={setCount}>
                  <SelectTrigger className="w-full bg-card"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["10", "20", "30"].map((n) => <SelectItem key={n} value={n}>{n} items</SelectItem>)}
                    <SelectItem value="all">All ({pool.length})</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button size="lg" className="w-full" disabled={pool.length === 0} onClick={() => start()}>
              {pool.length === 0 ? (which === "missed" ? "Nothing missed yet" : "No items here") : `Start ${count === "all" ? pool.length : Math.min(Number(count), pool.length)}-item drill`}
            </Button>
            <p className="text-center text-sm text-muted-foreground">{ID_ITEMS.length} items across {TOPICS.length} topics • results are saved on this device</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  /* ---------- results ---------- */
  if (finished) {
    const right = answers.filter((a) => a.result === "exact" || a.result === "close").length
    const missed = answers.filter((a) => a.result === "wrong" || a.result === "skipped")
    const close = answers.filter((a) => a.result === "close")
    const pct = Math.round((right / round.length) * 100)
    return (
      <div className="space-y-6">
        <Card className="items-center gap-3 py-10 text-center">
          <p className="text-5xl font-extrabold">{pct}%</p>
          <p className="text-lg font-semibold">{right} of {round.length} correct{close.length ? ` • ${close.length} with a spelling slip` : ""}</p>
          <div className="flex flex-wrap justify-center gap-2">
            {missed.length > 0 && <Button onClick={() => start(missed.map((m) => m.item))}><RotateCcw /> Retry the {missed.length} I missed</Button>}
            <Button variant="outline" onClick={() => setRound(null)}>New drill</Button>
          </div>
        </Card>
        {(missed.length > 0 || close.length > 0) && (
          <div className="space-y-3">
            <h2 className="text-xl font-bold">Review</h2>
            {[...missed, ...close].map((a) => (
              <Card key={a.item.id} className="gap-2 py-4">
                <CardContent className="space-y-1 text-sm">
                  <p className="font-medium">{a.item.prompt}</p>
                  <p className="font-bold text-success">{a.item.answers[0]}</p>
                  <p className="text-muted-foreground">
                    {a.result === "skipped" ? "Skipped" : a.result === "close" ? `You typed “${a.typed}” — check the spelling` : `You typed “${a.typed || "—"}”`}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    )
  }

  /* ---------- running ---------- */
  const it = item!
  const ok = current && (current.result === "exact" || current.result === "close")
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-2 flex items-center justify-between text-sm text-muted-foreground">
        <Button variant="ghost" size="sm" onClick={() => setRound(null)}><ArrowLeft /> End</Button>
        <span>Item {i + 1} of {round.length} • {answers.filter((a) => a && (a.result === "exact" || a.result === "close")).length} correct</span>
      </div>
      <Progress value={(i / round.length) * 100} className="mb-6" />
      <Card className="gap-6">
        <CardContent className="space-y-6">
          <Badge variant="secondary">{TOPICS.find((t) => t.id === it.topic)?.short}</Badge>
          <p className="text-xl leading-snug font-bold sm:text-2xl">{it.prompt}</p>
          <form onSubmit={(e) => { e.preventDefault(); submit() }} className="flex gap-2">
            <Input
              ref={inputRef}
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              disabled={!!current}
              placeholder="Type your answer"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              className="h-12 bg-card text-base"
            />
            {!current && <Button type="submit" size="lg" className="h-12" disabled={!typed.trim()}><CornerDownLeft /> Check</Button>}
          </form>

          {current ? (
            <div className={cn("flex gap-3 rounded-xl p-4", ok ? "bg-success/10" : "bg-destructive/10")}>
              {ok ? <CheckCircle2 className="size-5 shrink-0 text-success" /> : <XCircle className="size-5 shrink-0 text-destructive" />}
              <div className="space-y-1">
                <p className="font-bold">
                  {current.result === "exact" ? "Correct!" : current.result === "close" ? "Correct — watch the spelling" : current.result === "skipped" ? "The answer is" : "Not quite. The answer is"}
                </p>
                <p className="text-lg font-extrabold">{it.answers[0]}</p>
                {it.answers.length > 1 && <p className="text-sm text-muted-foreground">Also accepted: {it.answers.slice(1).join(", ")}</p>}
              </div>
            </div>
          ) : (
            <Button variant="ghost" onClick={() => submit(true)}><Eye /> I don't know — show me</Button>
          )}

          {current && (
            <Button size="lg" className="w-full" onClick={next} autoFocus>
              {i + 1 === round.length ? "See results" : "Next"} <ArrowRight />
            </Button>
          )}
        </CardContent>
      </Card>
      <p className="mt-4 hidden text-center text-xs text-muted-foreground sm:block">Enter to check • Enter again for the next item</p>
    </div>
  )
}
