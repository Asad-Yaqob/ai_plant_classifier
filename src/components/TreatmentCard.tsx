import { Leaf, CheckCircle2 } from "lucide-react"

interface TreatmentCardProps {
  treatment: string
  healthy: boolean
}

export function TreatmentCard({ treatment, healthy }: TreatmentCardProps) {
  if (healthy) {
    return (
      <div
        className="flex items-start gap-3 rounded-xl border p-4"
        style={{ backgroundColor: "#D8F3DC", borderColor: "#b7e4c7" }}
      >
        <CheckCircle2
          className="mt-0.5 size-5 shrink-0"
          style={{ color: "#2f7d4f" }}
        />
        <p className="text-sm font-medium" style={{ color: "#1b4332" }}>
          No treatment needed. Your plant looks healthy!
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2">
        <Leaf className="size-4 text-accent" />
        <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Treatment &amp; Recommendation
        </h4>
      </div>
      <div className="rounded-xl border border-border bg-muted/50 p-4">
        <p className="text-sm leading-relaxed text-foreground/90">{treatment}</p>
      </div>
    </div>
  )
}
