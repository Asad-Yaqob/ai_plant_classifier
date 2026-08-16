import { AlertTriangle, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PredictionErrorCardProps {
  message: string
  onRetry: () => void
}

export function PredictionErrorCard({
  message,
  onRetry,
}: PredictionErrorCardProps) {
  return (
    <div
      role="alert"
      aria-live="polite"
      className="flex flex-col gap-4 rounded-2xl border p-5 sm:p-6"
      style={{ backgroundColor: "#F8D7DA", borderColor: "#f1aeb5" }}
    >
      <div className="flex items-start gap-3">
        <AlertTriangle
          className="mt-0.5 size-5 shrink-0"
          style={{ color: "#842029" }}
        />
        <div className="min-w-0 space-y-1">
          <p className="font-medium" style={{ color: "#842029" }}>
            Prediction failed
          </p>
          <p className="text-sm" style={{ color: "#58151c" }}>
            {message}
          </p>
        </div>
      </div>
      <Button
        type="button"
        variant="outline"
        className="w-full sm:w-auto"
        onClick={onRetry}
      >
        <RotateCcw className="size-4" />
        Try again
      </Button>
    </div>
  )
}
