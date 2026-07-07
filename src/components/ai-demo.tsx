"use client"

import { useState } from "react"
import { personalInfo } from "@/data/portfolio"

const prompts = [
  "What kind of AI/ML projects has Sufyan built?",
  "How does Sufyan combine design with engineering?",
  "What's Sufyan's approach to security?",
]

export function AiDemo() {
  const [input, setInput] = useState("")
  const [response, setResponse] = useState("")
  const [loading, setLoading] = useState(false)

  const ask = async (text: string) => {
    if (!text.trim() || loading) return
    setInput(text)
    setLoading(true)
    setResponse("")

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{ role: "user", content: text }],
        }),
      })

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Request failed" }))
        throw new Error(err.error || "Request failed")
      }

      const reader = res.body?.getReader()
      if (!reader) return

      const decoder = new TextDecoder()
      let textAccum = ""

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        textAccum += decoder.decode(value, { stream: true })
        setResponse(textAccum)
      }
    } catch (error) {
      const msg = error instanceof Error ? error.message : "Sorry, something went wrong"
      setResponse(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="px-6 md:px-12 py-16 md:py-20 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <div className="overflow-hidden mb-6">
          <p className="text-xs text-muted-foreground font-new-title tracking-[0.2em] uppercase">
            / AI Demo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className="text-lg font-semibold font-display mb-6">
              Ask the AI about my work
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              This demo uses Google Gemini to answer questions about {personalInfo.name}
              &apos;s portfolio in real time. Try a suggested question or type your own.
            </p>

            <div className="space-y-2 mb-6">
              {prompts.map((p) => (
                <button
                  key={p}
                  onClick={() => ask(p)}
                  disabled={loading}
                  className="block w-full text-left text-sm text-muted-foreground hover:text-foreground px-4 py-2.5 rounded-lg border border-border hover:border-foreground/20 transition-all disabled:opacity-30"
                >
                  {p}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => { e.preventDefault(); ask(input) }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything..."
                className="flex-1 bg-card text-foreground text-sm rounded-lg px-3 py-2.5 outline-none placeholder:text-muted-foreground/50 border border-border focus:border-foreground/30 transition-colors"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="px-4 py-2.5 bg-accent text-accent-foreground rounded-lg text-sm font-mono tracking-[0.05em] disabled:opacity-30 transition-all"
              >
                Ask
              </button>
            </form>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 min-h-[300px]">
            {loading && !response && (
              <div className="flex items-center justify-center h-full">
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-accent/50 animate-bounce" style={{ animationDelay: "0s" }} />
                  <span className="w-2 h-2 rounded-full bg-accent/50 animate-bounce" style={{ animationDelay: "0.15s" }} />
                  <span className="w-2 h-2 rounded-full bg-accent/50 animate-bounce" style={{ animationDelay: "0.3s" }} />
                </div>
              </div>
            )}
            {response && (
              <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">{response}</p>
            )}
            {!loading && !response && (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <p className="text-sm text-muted-foreground/50 font-mono tracking-[0.05em]">
                  Ask a question to see Gemini in action
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-[10px] text-muted-foreground/30 font-mono tracking-[0.1em]">
            Powered by Groq (Llama 3.1 8B) &middot; Responses are generated live
          </p>
        </div>
      </div>
    </section>
  )
}
