import { useState } from "react"
import { AlertTriangle, X } from "lucide-react"
import {
  formatDiseaseName,
  isHealthy,
} from "@/lib/prediction"
import type { PredictionResult } from "@/types"
import { SeverityBadge } from "@/components/SeverityBadge"
import { TreatmentCard } from "@/components/TreatmentCard"

interface PredictionResultCardProps {
  result: PredictionResult
  inferenceMs: number
}

function confidenceColor(confidence: number): string {
  if (confidence >= 80) return "var(--color-conf-high)"
  if (confidence >= 60) return "var(--color-conf-med)"
  return "var(--color-conf-low)"
}

export function PredictionResultCard({
  result,
  inferenceMs,
}: PredictionResultCardProps) {
  const [warningDismissed, setWarningDismissed] = useState(false)
  const healthy = isHealthy(result)
  const lowConfidence = result.confidence < 60
  const displayName = healthy
    ? "Healthy"
    : formatDiseaseName(result.disease_name)

  return (
    <div className="flex flex-col gap-5">
      {/* Low-confidence warning */}
      {lowConfidence && !warningDismissed && (
        <div
          role="alert"
          className="flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm"
          style={{ backgroundColor: "#FFF3CD", borderColor: "#ffe69c" }}
        >
          <span
            className="flex items-start gap-2"
            style={{ color: "#664d03" }}
          >
            <AlertTriangle className="mt-0.5 size-4 shrink-0" />
            Model is less certain about this prediction — consider consulting an
            expert.
          </span>
          <button
            type="button"
            aria-label="Dismiss warning"
            onClick={() => setWarningDismissed(true)}
            style={{ color: "#664d03" }}
          >
            <X className="size-4" />
          </button>
        </div>
      )}

      {/* Disease name + confidence */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-serif text-3xl font-semibold leading-tight text-foreground text-balance">
            {displayName}
          </h3>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            {result.plant_type}
            {!healthy && ` — ${formatDiseaseName(result.disease_name)}`} ·
            predicted class
          </p>
        </div>
        <div className="shrink-0 text-right">
          <div
            className="font-serif text-3xl font-semibold leading-none tabular-nums"
            style={{ color: confidenceColor(result.confidence) }}
          >
            {result.confidence.toFixed(1)}%
          </div>
          <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            confidence
          </div>
        </div>
      </div>

      <hr className="border-border" />

      {/* Severity badge + note */}
      {result.severity && (
        <div className="space-y-2">
          <SeverityBadge severity={result.severity} />
          {result.severity_note && (
            <p className="text-sm italic text-muted-foreground">
              {result.severity_note}
            </p>
          )}
        </div>
      )}

      {/* Treatment */}
      <TreatmentCard treatment={result.treatment} healthy={healthy} />

      {/* Meta row */}
      <div className="flex items-center justify-between border-t border-border pt-3 font-mono text-[11px] text-muted-foreground">
        <span>inference: {inferenceMs}ms</span>
        <span>device: cpu</span>
      </div>
    </div>
  )
}
