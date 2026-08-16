import { env } from "@/lib/env"
import { DEMO_SCENARIOS } from "@/lib/mockData"
import type { DemoScenarioKey, PredictResponse, PredictionResult } from "@/types"

const REQUEST_TIMEOUT_MS = 15_000
const FORM_FIELD_NAME = "image"

export class ApiError extends Error {
  readonly status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.name = "ApiError"
    this.status = status
  }
}

function isSeverity(value: unknown): value is PredictionResult["severity"] {
  return value === "Mild" || value === "Moderate" || value === "Severe" || value === null
}

function parsePredictionResult(data: unknown): PredictionResult {
  if (!data || typeof data !== "object") {
    throw new ApiError("Received an invalid response from the server.")
  }

  const record = data as Record<string, unknown>

  if (typeof record.plant_type !== "string" || !record.plant_type.trim()) {
    throw new ApiError("Received an invalid response from the server.")
  }
  if (typeof record.disease_name !== "string" || !record.disease_name.trim()) {
    throw new ApiError("Received an invalid response from the server.")
  }
  if (typeof record.confidence !== "number" || Number.isNaN(record.confidence)) {
    throw new ApiError("Received an invalid response from the server.")
  }
  if (!isSeverity(record.severity)) {
    throw new ApiError("Received an invalid response from the server.")
  }
  if (
    record.severity_note !== null &&
    typeof record.severity_note !== "string"
  ) {
    throw new ApiError("Received an invalid response from the server.")
  }
  if (typeof record.treatment !== "string") {
    throw new ApiError("Received an invalid response from the server.")
  }

  return {
    plant_type: record.plant_type,
    disease_name: record.disease_name,
    confidence: record.confidence,
    severity: record.severity,
    severity_note: record.severity_note,
    treatment: record.treatment,
  }
}

async function mockPredict(scenario: DemoScenarioKey): Promise<PredictResponse> {
  const delay = 1200 + Math.floor(Math.random() * 400)
  await new Promise((resolve) => window.setTimeout(resolve, delay))

  const found =
    DEMO_SCENARIOS.find((s) => s.key === scenario) ?? DEMO_SCENARIOS[0]

  return {
    result: found.result,
    inferenceMs: 280 + Math.floor(Math.random() * 220),
  }
}

async function livePredict(imageFile: File): Promise<PredictResponse> {
  if (!env.apiBaseUrl) {
    throw new ApiError(
      "API URL is not configured. Set VITE_API_BASE_URL in your environment.",
    )
  }

  const formData = new FormData()
  formData.append(FORM_FIELD_NAME, imageFile)

  const controller = new AbortController()
  const timeoutId = window.setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT_MS,
  )

  const start = performance.now()

  try {
    const response = await fetch(`${env.apiBaseUrl}/predict`, {
      method: "POST",
      body: formData,
      signal: controller.signal,
    })

    let payload: unknown
    try {
      payload = await response.json()
    } catch {
      throw new ApiError(
        response.ok
          ? "Received an invalid response from the server."
          : "Couldn't reach the server. Please try again.",
        response.status,
      )
    }

    if (!response.ok) {
      const message =
        payload &&
        typeof payload === "object" &&
        "detail" in payload &&
        typeof (payload as { detail: unknown }).detail === "string"
          ? (payload as { detail: string }).detail
          : "Couldn't reach the server. Please try again."
      throw new ApiError(message, response.status)
    }

    return {
      result: parsePredictionResult(payload),
      inferenceMs: Math.round(performance.now() - start),
    }
  } catch (error) {
    if (error instanceof ApiError) throw error

    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ApiError(
        "The request timed out. The server may be starting up — please try again.",
      )
    }

    throw new ApiError("Couldn't reach the server. Please try again.")
  } finally {
    window.clearTimeout(timeoutId)
  }
}

export interface PredictOptions {
  mockScenario?: DemoScenarioKey
}

export async function predictDisease(
  imageFile: File,
  options?: PredictOptions,
): Promise<PredictResponse> {
  if (env.useMockData) {
    return mockPredict(options?.mockScenario ?? "tomato-late-blight")
  }

  return livePredict(imageFile)
}
