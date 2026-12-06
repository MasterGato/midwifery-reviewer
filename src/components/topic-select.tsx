import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TOPICS, type TopicId } from "@/data/notes"

export type TopicFilter = TopicId | "all"

export function TopicSelect({ value, onChange, allLabel = "All topics", extra }: { value: string; onChange: (v: string) => void; allLabel?: string; extra?: { value: string; label: string }[] }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="min-w-48 bg-card" aria-label="Topic">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">{allLabel}</SelectItem>
        {TOPICS.map((t) => (
          <SelectItem key={t.id} value={t.id}>{t.short}</SelectItem>
        ))}
        {extra?.map((e) => (
          <SelectItem key={e.value} value={e.value}>{e.label}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
