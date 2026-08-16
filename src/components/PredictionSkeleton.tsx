export function PredictionSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading prediction results"
      className="flex flex-col gap-5 animate-pulse"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-2">
          <div className="h-9 w-3/4 rounded-lg bg-muted" />
          <div className="h-3 w-1/2 rounded bg-muted/80" />
        </div>
        <div className="space-y-2 text-right">
          <div className="ml-auto h-9 w-20 rounded-lg bg-muted" />
          <div className="ml-auto h-2.5 w-16 rounded bg-muted/80" />
        </div>
      </div>

      <hr className="border-border" />

      <div className="h-7 w-24 rounded-full bg-muted" />
      <div className="space-y-2">
        <div className="h-3 w-full rounded bg-muted/80" />
        <div className="h-3 w-4/5 rounded bg-muted/80" />
      </div>

      <div className="rounded-xl border border-border bg-muted/40 p-4 space-y-2">
        <div className="h-3 w-full rounded bg-muted/80" />
        <div className="h-3 w-full rounded bg-muted/80" />
        <div className="h-3 w-3/4 rounded bg-muted/80" />
      </div>

      <div className="flex justify-between border-t border-border pt-3">
        <div className="h-3 w-24 rounded bg-muted/80" />
        <div className="h-3 w-16 rounded bg-muted/80" />
      </div>
    </div>
  )
}
