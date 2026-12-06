import { useMemo, useState } from "react"
import { Lightbulb, Search, X } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { NOTES, ORGANISMS, TOPICS, type NoteSection, type Organism } from "@/data/notes"
import { img } from "@/data/images"

function NoteTable({ t }: { t: { head: string[]; rows: string[][] } }) {
  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full text-sm">
        <thead className="bg-secondary text-secondary-foreground">
          <tr>{t.head.map((h) => <th key={h} className="px-3 py-2 text-left font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody>
          {t.rows.map((r, i) => (
            <tr key={i} className="border-t align-top even:bg-muted/40">
              {r.map((c, j) => <td key={j} className={`px-3 py-2 ${j === 0 ? "font-semibold" : ""}`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function SectionBody({ s }: { s: NoteSection }) {
  return (
    <div className="space-y-4 text-[15px] leading-relaxed">
      {s.text && <p>{s.text}</p>}
      {s.table && <NoteTable t={s.table} />}
      {s.bullets && (
        <ul className="list-disc space-y-1.5 pl-5 marker:text-rose">
          {s.bullets.map((b) => <li key={b}>{b}</li>)}
        </ul>
      )}
      {s.table2 && <NoteTable t={s.table2} />}
      {s.tip && (
        <div className="flex gap-3 rounded-lg border border-teal/30 bg-teal/10 p-3 text-sm">
          <Lightbulb className="mt-0.5 size-4 shrink-0 text-teal" />
          <p><span className="font-semibold">Remember: </span>{s.tip}</p>
        </div>
      )}
    </div>
  )
}

function OrganismCard({ o }: { o: Organism }) {
  return (
    <Card className="gap-4 overflow-hidden pt-0">
      {o.image ? (
        <Dialog>
          <DialogTrigger asChild>
            <button className="block cursor-zoom-in" aria-label={`Enlarge picture of ${o.name}`}>
              <img src={img(o.image)} alt={o.name} className="h-44 w-full object-cover" />
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-xl">
            <DialogHeader>
              <DialogTitle>{o.name}</DialogTitle>
              <DialogDescription>{o.group}</DialogDescription>
            </DialogHeader>
            <img src={img(o.image)} alt={o.name} className="w-full rounded-lg" />
          </DialogContent>
        </Dialog>
      ) : (
        <div className="grid h-14 place-items-center bg-secondary text-xs font-medium text-secondary-foreground">No picture in the slides</div>
      )}
      <CardHeader>
        <Badge variant="secondary">{o.group}</Badge>
        <CardTitle className="text-lg italic">{o.name}</CardTitle>
        {o.aka && <p className="text-xs text-muted-foreground">Also: {o.aka}</p>}
      </CardHeader>
      <CardContent>
        <dl className="space-y-2 text-sm">
          {o.facts.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[110px_1fr] gap-2">
              <dt className="font-semibold text-muted-foreground">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  )
}

export default function NotesPage() {
  const [topic, setTopic] = useState<string>("intro")
  const [q, setQ] = useState("")
  const query = q.trim().toLowerCase()

  const sections = useMemo(
    () => NOTES.filter((s) => (query ? JSON.stringify(s).toLowerCase().includes(query) : s.topic === topic)),
    [query, topic]
  )
  const organisms = useMemo(
    () => ORGANISMS.filter((o) => (query ? JSON.stringify(o).toLowerCase().includes(query) : topic === "proto")),
    [query, topic]
  )

  return (
    <div>
      <PageHeader eyebrow="Study notes" title="Read, then drill">
        Condensed from your handout and slides. Search across everything, or browse one topic at a time.
      </PageHeader>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search notes, e.g. axostyle, vector, B12" className="h-11 bg-card pl-9" />
          {q && (
            <Button variant="ghost" size="icon" className="absolute top-1/2 right-1 -translate-y-1/2" onClick={() => setQ("")} aria-label="Clear search">
              <X />
            </Button>
          )}
        </div>
        {!query && (
          <Tabs value={topic} onValueChange={setTopic} className="max-w-full">
            <TabsList className="h-11 max-w-full justify-start overflow-x-auto">
              {TOPICS.map((t) => <TabsTrigger key={t.id} value={t.id} className="px-3">{t.short}</TabsTrigger>)}
            </TabsList>
          </Tabs>
        )}
      </div>

      {query && (
        <p className="mb-4 text-sm text-muted-foreground">
          {sections.length + organisms.length} result{sections.length + organisms.length === 1 ? "" : "s"} for “{q}”
        </p>
      )}

      {sections.length > 0 && (
        <Card className="mb-8 py-2">
          <CardContent>
            <Accordion type="multiple" defaultValue={[sections[0].id]} key={topic + query}>
              {sections.map((s) => (
                <AccordionItem key={s.id} value={s.id}>
                  <AccordionTrigger className="text-base font-bold">
                    <span className="flex flex-wrap items-center gap-2">
                      {s.title}
                      {query && <Badge variant="outline">{TOPICS.find((t) => t.id === s.topic)?.short}</Badge>}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent><SectionBody s={s} /></AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      )}

      {organisms.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold">Organism profiles</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {organisms.map((o) => <OrganismCard key={o.id} o={o} />)}
          </div>
        </section>
      )}

      {query && sections.length + organisms.length === 0 && (
        <Card className="items-center py-12 text-center text-muted-foreground">Nothing matches “{q}”. Try a shorter word.</Card>
      )}
    </div>
  )
}
