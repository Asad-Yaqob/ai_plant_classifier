import type { ChatMessage, PredictionResult } from "@/types"

/**
 * Stub for future LLM integration. Replace the body of this function with a
 * real API call — the UI already handles loading/error states via callbacks.
 */
export async function sendChatMessage(
  message: string,
  _context?: PredictionResult | null,
): Promise<ChatMessage> {
  // UI-only: return the user message. No assistant reply until an LLM is wired.
  return {
    id: crypto.randomUUID(),
    role: "user",
    content: message,
  }
}
