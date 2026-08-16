import { useState, type FormEvent, type KeyboardEvent } from "react"
import { Sparkles, SendHorizontal, MessageCircleQuestion } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ChatMessage } from "@/types"

interface AIAssistantPanelProps {
  messages: ChatMessage[]
  disabled?: boolean
  onSendMessage: (message: string) => void
}

export function AIAssistantPanel({
  messages,
  disabled = false,
  onSendMessage,
}: AIAssistantPanelProps) {
  const [draft, setDraft] = useState("")

  function submit() {
    const trimmed = draft.trim()
    if (!trimmed || disabled) return
    onSendMessage(trimmed)
    setDraft("")
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    submit()
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    if (e.key === "Enter") {
      e.preventDefault()
      submit()
    }
  }

  return (
    <section
      aria-labelledby="assistant-heading"
      className="flex flex-col rounded-2xl border border-border bg-card"
    >
      <header className="flex items-center gap-3 border-b border-border px-5 py-4">
        <span className="flex size-9 items-center justify-center rounded-lg bg-accent/15 text-accent">
          <Sparkles className="size-4" />
        </span>
        <div>
          <h2
            id="assistant-heading"
            className="font-serif text-lg font-semibold leading-tight"
          >
            AI Assistant
          </h2>
          <p className="text-xs text-muted-foreground">
            Ask follow-up questions about this diagnosis.
          </p>
        </div>
      </header>

      <div className="border-b border-border bg-muted/30 px-5 py-2.5">
        <p className="text-xs text-muted-foreground">
          Coming soon — connect an LLM API to enable conversational follow-ups.
        </p>
      </div>

      <div className="flex min-h-[220px] flex-1 flex-col gap-3 overflow-y-auto p-5">
        {messages.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <MessageCircleQuestion className="size-6" />
            </span>
            <p className="max-w-xs text-sm text-muted-foreground text-pretty">
              {disabled
                ? "Run a prediction first, then ask about the diagnosis, treatment, or prevention."
                : "Ask me anything about this disease, treatment options, or prevention tips."}
            </p>
          </div>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className={cn(
                "flex",
                m.role === "user" ? "justify-end" : "justify-start",
              )}
            >
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                  m.role === "user"
                    ? "rounded-br-sm bg-primary text-primary-foreground"
                    : "rounded-bl-sm border border-border bg-muted/60 text-foreground",
                )}
              >
                {m.content}
              </div>
            </div>
          ))
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-border p-3"
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            disabled
              ? "Run a prediction to enable chat…"
              : "Ask about this diagnosis…"
          }
          aria-label="Message the AI assistant"
          disabled={disabled}
          className="h-11 min-h-11 flex-1 rounded-xl border border-input bg-background px-4 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
        />
        <button
          type="submit"
          aria-label="Send message"
          disabled={disabled || !draft.trim()}
          className="flex size-11 min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-all hover:bg-accent/90 focus-visible:ring-2 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-40 active:translate-y-px"
        >
          <SendHorizontal className="size-4" />
        </button>
      </form>
    </section>
  )
}
