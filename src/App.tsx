import { useState } from "react"
import { ArrowRight, Loader2, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ImageUploadPanel } from "@/components/ImageUploadPanel"
import { PredictionResultCard } from "@/components/PredictionResultCard"
import { PredictionSkeleton } from "@/components/PredictionSkeleton"
import { PredictionErrorCard } from "@/components/PredictionErrorCard"
import { AIAssistantPanel } from "@/components/AIAssistantPanel"
import { predictDisease, ApiError } from "@/lib/api"
import { sendChatMessage } from "@/lib/chat"
import { env } from "@/lib/env"
import { DEMO_SCENARIOS } from "@/lib/mockData"
import type {
  ChatMessage,
  DemoScenarioKey,
  PredictionResult,
  PredictionStatus,
  UploadedImage,
} from "@/types"

export default function App() {
  const [image, setImage] = useState<UploadedImage | null>(null)
  const [scenario, setScenario] = useState<DemoScenarioKey>(
    "tomato-late-blight",
  )
  const [status, setStatus] = useState<PredictionStatus>("idle")
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [inferenceMs, setInferenceMs] = useState(0)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])

  const isPredicting = status === "loading"

  function handleImageChange(nextImage: UploadedImage) {
    setImage(nextImage)
    setStatus("idle")
    setResult(null)
    setErrorMessage(null)
    setMessages([])
  }

  function handleScenarioChange(key: DemoScenarioKey) {
    setScenario(key)
    setStatus("idle")
    setResult(null)
    setErrorMessage(null)
  }

  async function runPrediction() {
    if (!image || isPredicting) return

    setStatus("loading")
    setResult(null)
    setErrorMessage(null)

    try {
      const response = await predictDisease(image.file, {
        mockScenario: env.useMockData ? scenario : undefined,
      })
      setResult(response.result)
      setInferenceMs(response.inferenceMs)
      setStatus("success")
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : "Couldn't reach the server. Please try again."
      setErrorMessage(message)
      setStatus("error")
    }
  }

  async function handleSendMessage(message: string) {
    const userMessage = await sendChatMessage(message, result)
    setMessages((prev) => [...prev, userMessage])
  }

  return (
    <div className="min-h-dvh">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Leaf className="size-4" />
            </span>
            <span className="font-serif text-xl font-bold tracking-tight">
              Plant Disease Classifier
            </span>
          </div>
          <span className="hidden font-mono text-[10px] uppercase tracking-widest text-muted-foreground sm:block">
            Model: ResNet34-PlantVillage-V2
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        {env.useMockData && (
          <div className="mb-8 rounded-xl border border-dashed border-border bg-card/60 p-4">
            <p className="mb-2.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Demo scenarios (mock mode)
            </p>
            <div className="flex flex-wrap gap-2">
              {DEMO_SCENARIOS.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => handleScenarioChange(s.key)}
                  className={
                    "min-h-11 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors " +
                    (scenario === s.key
                      ? "border-accent bg-accent/15 text-foreground"
                      : "border-border bg-background text-muted-foreground hover:bg-muted")
                  }
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
          <ImageUploadPanel image={image} onImageChange={handleImageChange} />

          <section aria-labelledby="output-heading" className="flex flex-col gap-5">
            <h2 id="output-heading" className="sr-only">
              Prediction output
            </h2>

            <Button
              type="button"
              variant="accent"
              size="lg"
              className="w-full min-h-11"
              disabled={!image || isPredicting}
              onClick={runPrediction}
            >
              {isPredicting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Predicting…
                </>
              ) : (
                <>
                  Run Prediction
                  <ArrowRight className="size-4" />
                </>
              )}
            </Button>

            {status === "loading" && (
              <div
                aria-live="polite"
                className="rounded-2xl border border-border bg-card p-5 sm:p-6"
              >
                <PredictionSkeleton />
              </div>
            )}

            {status === "error" && errorMessage && (
              <PredictionErrorCard
                message={errorMessage}
                onRetry={runPrediction}
              />
            )}

            {status === "success" && result && (
              <div
                aria-live="polite"
                className="rounded-2xl border border-border bg-card p-5 sm:p-6"
              >
                <PredictionResultCard
                  result={result}
                  inferenceMs={inferenceMs}
                />
              </div>
            )}

            {status === "idle" && (
              <div className="flex min-h-[220px] flex-1 items-center justify-center rounded-2xl border border-dashed border-border bg-card/40 p-6 text-center">
                <p className="max-w-xs text-sm text-muted-foreground text-pretty">
                  {image
                    ? "Run a prediction to see the diagnosis, severity, and treatment recommendations."
                    : "Upload a leaf image, then run a prediction."}
                </p>
              </div>
            )}

            <AIAssistantPanel
              messages={messages}
              disabled={!result}
              onSendMessage={handleSendMessage}
            />
          </section>
        </div>
      </main>
    </div>
  )
}
