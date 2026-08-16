# Plant Disease Classifier

AI-powered plant leaf disease detection — a React frontend that uploads a leaf image to a FastAPI backend and displays disease name, confidence, severity, and treatment recommendations.

**Stack:** Vite · React 19 · TypeScript · Tailwind CSS · shadcn/ui-style components

## Quick start (local)

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

Create `.env.local` (never commit it):

| Variable | Description |
|----------|-------------|
| `VITE_API_BASE_URL` | Backend base URL, e.g. `https://your-api.onrender.com` (no trailing slash) |
| `VITE_USE_MOCK_DATA` | `true` = mock predictions + demo scenario switcher; `false` = live API |

**Offline UI development (no backend):**

```env
VITE_USE_MOCK_DATA=true
```

**Production / live API:**

```env
VITE_API_BASE_URL=https://your-backend-url.onrender.com
VITE_USE_MOCK_DATA=false
```

## Backend contract

`POST {VITE_API_BASE_URL}/predict`

- **Request:** `multipart/form-data` with field name `image` (jpg/jpeg/png)
- **Response:** JSON matching `PredictionResult` in `src/types.ts`

```typescript
interface PredictionResult {
  plant_type: string
  disease_name: string
  confidence: number        // 0–100
  severity: "Mild" | "Moderate" | "Severe" | null
  severity_note: string | null
  treatment: string
}
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server on port 3000 |
| `npm run build` | Typecheck + production build → `dist/` |
| `npm run preview` | Preview production build locally |

## Deploy

### Vercel

1. Import the repo in [Vercel](https://vercel.com).
2. Framework preset: **Vite**
3. Add environment variables in Project Settings → Environment Variables:
   - `VITE_API_BASE_URL`
   - `VITE_USE_MOCK_DATA` (`false` for production)
4. Deploy. SPA routing is handled by `vercel.json`.

### Netlify

1. Import the repo in [Netlify](https://netlify.com).
2. Build command: `npm run build` · Publish directory: `dist`
3. Add the same env vars in Site settings → Environment variables.
4. `netlify.toml` handles SPA redirects.

> **Note:** Vite embeds `VITE_*` variables at **build time**. Re-deploy after changing them.

## Project structure

```
src/
├── types.ts                 # Shared TypeScript interfaces
├── App.tsx                  # Main layout & prediction state
├── components/
│   ├── ImageUploadPanel.tsx
│   ├── PredictionResultCard.tsx
│   ├── PredictionSkeleton.tsx
│   ├── PredictionErrorCard.tsx
│   ├── SeverityBadge.tsx
│   ├── TreatmentCard.tsx
│   └── AIAssistantPanel.tsx
└── lib/
    ├── api.ts               # predictDisease() — swap mock/live via env
    ├── chat.ts              # sendChatMessage() — stub for future LLM
    ├── env.ts
    ├── mockData.ts
    └── prediction.ts        # Display helpers
```

## Wiring the AI Assistant later

Replace the body of `sendChatMessage()` in `src/lib/chat.ts` with your LLM API call. The UI in `AIAssistantPanel` is already built — one function change.
