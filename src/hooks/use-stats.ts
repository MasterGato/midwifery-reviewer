import { useLocalStorage } from "./use-local-storage"
import { QUESTIONS, type Question } from "@/data/questions"
import { tagOf } from "@/data/question-tags"

/** How often each item was seen and missed. */
export type ItemStats = Record<string, { seen: number; wrong: number }>

const EMPTY: ItemStats = {}

/** Mock-exam answers, per question id. */
export function useQuestionStats() {
  return useLocalStorage<ItemStats>("mr.qstats", EMPTY)
}

/** Identification-drill answers, per item id. */
export function useDrillStats() {
  return useLocalStorage<ItemStats>("mr.dstats", EMPTY)
}

export function addResults(stats: ItemStats, results: { id: string; correct: boolean }[]): ItemStats {
  const next = { ...stats }
  for (const r of results) {
    const s = next[r.id] ?? { seen: 0, wrong: 0 }
    next[r.id] = { seen: s.seen + 1, wrong: s.wrong + (r.correct ? 0 : 1) }
  }
  return next
}

export type TagScore = { tag: string; seen: number; correct: number; pct: number }

/** Accuracy per subtopic, weakest first. Only subtopics answered at least twice. */
export function weakTags(stats: ItemStats): TagScore[] {
  const by = new Map<string, { seen: number; wrong: number }>()
  for (const q of QUESTIONS) {
    const s = stats[q.id]
    if (!s) continue
    const t = by.get(tagOf(q.id)) ?? { seen: 0, wrong: 0 }
    by.set(tagOf(q.id), { seen: t.seen + s.seen, wrong: t.wrong + s.wrong })
  }
  return [...by.entries()]
    .filter(([, v]) => v.seen >= 2)
    .map(([tag, v]) => ({ tag, seen: v.seen, correct: v.seen - v.wrong, pct: Math.round(((v.seen - v.wrong) / v.seen) * 100) }))
    .sort((a, b) => a.pct - b.pct || b.seen - a.seen)
}

/** Questions to practice: every question missed before, plus the rest of the weakest subtopics. */
export function weakQuestions(stats: ItemStats, max = 20): Question[] {
  const weak = new Set(weakTags(stats).filter((t) => t.pct < 75).slice(0, 4).map((t) => t.tag))
  const missRate = (q: Question) => (stats[q.id]?.wrong ?? 0) / Math.max(1, stats[q.id]?.seen ?? 1)
  const missed = QUESTIONS.filter((q) => (stats[q.id]?.wrong ?? 0) > 0).sort((a, b) => missRate(b) - missRate(a))
  const fromTags = QUESTIONS.filter((q) => weak.has(tagOf(q.id)) && !missed.includes(q))
  return [...missed, ...fromTags].slice(0, max)
}
