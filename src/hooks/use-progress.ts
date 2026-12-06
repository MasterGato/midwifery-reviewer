import { useLocalStorage } from "./use-local-storage"
import type { TopicId } from "@/data/notes"

export type CardStatus = "know" | "learning"
export type ExamAttempt = { at: number; topic: TopicId | "all"; score: number; total: number; seconds: number }
export type IdAttempt = { at: number; score: number; total: number }

const EMPTY_CARDS: Record<string, CardStatus> = {}
const EMPTY_EXAMS: ExamAttempt[] = []
const EMPTY_IDS: IdAttempt[] = []

export function useCardProgress() {
  return useLocalStorage<Record<string, CardStatus>>("mr.cards", EMPTY_CARDS)
}
export function useExamHistory() {
  return useLocalStorage<ExamAttempt[]>("mr.exams", EMPTY_EXAMS)
}
export function useIdHistory() {
  return useLocalStorage<IdAttempt[]>("mr.ids", EMPTY_IDS)
}
