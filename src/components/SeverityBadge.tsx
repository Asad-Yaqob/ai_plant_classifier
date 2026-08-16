import type { PredictionResult } from "@/types"

type Severity = NonNullable<PredictionResult["severity"]>

const SEVERITY_STYLES: Record<
  Severity,
  { bg: string; dot: string; label: string }
> = {
  Mild: { bg: "#D8F3DC", dot: "#2f9e44", label: "Mild" },
  Moderate: { bg: "#FFF3CD", dot: "#e6a817", label: "Moderate" },
  Severe: { bg: "#F8D7DA", dot: "#d64550", label: "Severe" },
}

interface SeverityBadgeProps {
  severity: Severity
}

export function SeverityBadge({ severity }: SeverityBadgeProps) {
  const style = SEVERITY_STYLES[severity]

  return (
    <span
      className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium text-foreground"
      style={{ backgroundColor: style.bg }}
    >
      <span
        aria-hidden="true"
        className="size-2 rounded-full"
        style={{ backgroundColor: style.dot }}
      />
      {style.label}
    </span>
  )
}
