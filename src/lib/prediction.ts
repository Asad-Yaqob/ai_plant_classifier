import type { PredictionResult } from "@/types"

export type { PredictionResult } from "@/types"

/**
 * Format a raw class label like "Late_blight" or "Apple___Black_rot"
 * into a human-readable disease name: "Late Blight".
 */
export function formatDiseaseName(raw: string): string {
  return raw
    .replace(/___/g, " ")
    .replace(/_/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ")
}

export function isHealthy(result: PredictionResult): boolean {
  return result.disease_name.toLowerCase().includes("healthy")
}
