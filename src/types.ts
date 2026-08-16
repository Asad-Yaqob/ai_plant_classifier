export interface PredictionResult {
  plant_type: string
  disease_name: string
  confidence: number
  severity: "Mild" | "Moderate" | "Severe" | null
  severity_note: string | null
  treatment: string
}

export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
}

export interface UploadedImage {
  file: File
  url: string
  name: string
  width: number
  height: number
}

export type DemoScenarioKey =
  | "tomato-late-blight"
  | "apple-black-rot"
  | "healthy"
  | "low-confidence"

export interface DemoScenario {
  key: DemoScenarioKey
  label: string
  result: PredictionResult
}

export type PredictionStatus = "idle" | "loading" | "success" | "error"

export interface PredictResponse {
  result: PredictionResult
  inferenceMs: number
}
