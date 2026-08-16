function parseBool(value: string | undefined): boolean {
  return value === "true" || value === "1"
}

export const env = {
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, ""),
  useMockData: parseBool(import.meta.env.VITE_USE_MOCK_DATA),
} as const
