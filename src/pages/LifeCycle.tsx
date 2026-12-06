import { useMemo, useState } from "react"
import { ArrowLeft, ArrowRight, CheckCircle2, Delete, RotateCcw, Shuffle, XCircle } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LIFE_CYCLES, isCorrectOrder, type LifeCycle } from "@/data/lab"
import { cn, shuffle } from "@/lib/utils"

type Set = "all" | "Ex. 11" | "Ex. 12"

export default function LifeCyclePage() {
  const [set, setSet] = useState<Set>("all")
  const [order, setOrder] = useState<LifeCycle[]>(LIFE_CYCLES)
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<string[]>([])
  const [checked, setChecked] = useState(false)
  const [results, setResults] = useState<Record<string, boolean>>({})

  const list = useMemo(() => order.filter((c) => set === "all" || c.exercise === set), [order, set])
  const cycle = list[i]
  const done = i >= list.length
  const letters = cycle ? Object.keys(cycle.steps) : []
  const correct = cycle ? isCorrectOrder(cycle, picked) : false

  const reset = (nextSet = set, nextOrder = order) => { setSet(nextSet); setOrder(nextOrder); setI(0); setPicked([]); setChecked(false); setResults({}) }
  const pick = (l: string) => { if (!checked && !picked.includes(l)) setPicked((p) => [...p, l]) }
  const check = () => { setChecked(true); setResults((r) => ({ ...r, [cycle.id]: correct })) }
  const go = (d: number) => { setI((n) => Math.max(0, n + d)); setPicked([]); setChecked(false) }
  const score = Object.values(results).filter(Boolean).length

  return (
    <div>
      <PageHeader eyebrow="Lab manual · Exercises 11 and 12" title="Life-cycle sequencing">
        Tap the steps in the order they happen, like Part A of your lab exercises. For life cycles that loop back on themselves, any starting point is accepted.
      </PageHeader>

      <div className="mb-5 flex flex-wrap items-center gap-2">
        <Tabs value={set} onValueChange={(v) => reset(v as Set)} className="max-w-full">
          <TabsList className="h-10 max-w-full justify-start overflow-x-auto">
            <TabsTrigger value="all" className="px-3">All 20</TabsTrigger>
            <TabsTrigger value="Ex. 11" className="px-3">Ex. 11<span className="hidden sm:inline">: Protozoa &amp; nematodes</span></TabsTrigger>
            <TabsTrigger value="Ex. 12" className="px-3">Ex. 12<span className="hidden sm:inline">: Cestodes &amp; trematodes</span></TabsTrigger>
          </TabsList>
        </Tabs>
        <Button variant="outline" onClick={() => reset(set, shuffle(LIFE_CYCLES))}><Shuffle /> Shuffle</Button>
      </div>

      <div className="mb-2 flex justify-between text-sm text-muted-foreground">
        <span>{done ? "Finished" : `Parasite ${i + 1} of ${list.length}`}</span>
        <span className="font-semibold text-success">{score} correct</span>
      </div>
      <Progress value={(Math.min(i, list.length) / list.length) * 100} className="mb-6" />

      {done ? (
        <Card className="items-center gap-3 py-12 text-center">
          <p className="text-5xl font-extrabold">{score}/{list.length}</p>
          <p className="text-muted-foreground">life cycles sequenced correctly on the first check</p>
          <Button onClick={() => reset()}><RotateCcw /> Go again</Button>
        </Card>
      ) : (
        <Card className="gap-5">
          <CardContent className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{cycle.exercise}</Badge>
              <h2 className="text-2xl font-extrabold italic">{cycle.parasite}</h2>
            </div>

            <div className="space-y-2">
              {letters.map((l) => {
                const pos = picked.indexOf(l)
                return (
                  <button
                    key={l}
                    onClick={() => pick(l)}
                    disabled={checked || pos >= 0}
                    className={cn(
                      "flex w-full items-start gap-3 rounded-xl border-2 bg-card px-4 py-3 text-left text-[15px] transition-all",
                      pos < 0 && !checked && "cursor-pointer hover:border-primary/50 hover:bg-secondary/50",
                      pos >= 0 && "border-primary/40 bg-secondary/60 opacity-70"
                    )}
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg border text-sm font-bold">{l}</span>
                    <span className="flex-1 pt-1">{cycle.steps[l]}</span>
                    {pos >= 0 && <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{pos + 1}</span>}
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 rounded-xl bg-muted/60 p-3">
              <span className="text-sm font-semibold">Your sequence:</span>
              {picked.length === 0 ? (
                <span className="text-sm text-muted-foreground">tap the steps above</span>
              ) : (
                <span className="font-mono text-lg font-bold tracking-wider">{picked.join(" → ")}</span>
              )}
              {!checked && picked.length > 0 && (
                <div className="ml-auto flex gap-1">
                  <Button variant="ghost" size="sm" onClick={() => setPicked((p) => p.slice(0, -1))}><Delete /> Undo</Button>
                  <Button variant="ghost" size="sm" onClick={() => setPicked([])}>Clear</Button>
                </div>
              )}
            </div>

            {checked && (
              <div className={cn("space-y-2 rounded-xl p-4 text-sm", correct ? "bg-success/10" : "bg-destructive/10")}>
                <p className="flex items-center gap-2 text-base font-bold">
                  {correct ? <CheckCircle2 className="size-5 text-success" /> : <XCircle className="size-5 text-destructive" />}
                  {correct ? "Correct!" : "Not quite."} Answer: <span className="font-mono tracking-wider">{cycle.answer.join(" → ")}</span>
                </p>
                {cycle.cyclic && <p className="text-muted-foreground">This life cycle is a loop, so starting from any step in the same order also counts.</p>}
                <ol className="list-decimal space-y-1 pl-5">
                  {cycle.answer.map((l) => <li key={l}><b>{l}.</b> {cycle.steps[l]}</li>)}
                </ol>
                <div className="grid gap-1 pt-1 sm:grid-cols-2">
                  <p><span className="font-semibold">Infective stage:</span> {cycle.infective}</p>
                  <p><span className="font-semibold">Diagnostic stage:</span> {cycle.diagnostic}</p>
                </div>
              </div>
            )}

            <div className="flex justify-between gap-2">
              <Button variant="outline" onClick={() => go(-1)} disabled={i === 0}><ArrowLeft /> Previous</Button>
              {checked ? (
                <Button onClick={() => go(1)}>{i + 1 === list.length ? "See score" : "Next"} <ArrowRight /></Button>
              ) : (
                <Button onClick={check} disabled={picked.length !== letters.length}>Check sequence</Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
