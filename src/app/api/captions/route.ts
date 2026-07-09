export async function POST(req: Request) {
  try {
    const formData = await req.formData()
    const file = formData.get("file") as File | null
    if (!file) throw new Error("No file provided")

    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Step 1: Transcribe with Groq Whisper
    const whisperForm = new FormData()
    whisperForm.append("file", new Blob([buffer], { type: file.type }), file.name)
    whisperForm.append("model", "whisper-large-v3-turbo")
    whisperForm.append("response_format", "verbose_json")
    whisperForm.append("timestamp_granularities", "segment")

    const whisperRes = await fetch("https://api.groq.com/openai/v1/audio/transcriptions", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}` },
      body: whisperForm,
    })

    if (!whisperRes.ok) {
      const err = await whisperRes.text()
      throw new Error(`Whisper error (${whisperRes.status}): ${err}`)
    }

    const whisperData = await whisperRes.json()

    // Step 2: Refine with Groq Llama
    const segments = whisperData.segments || []
    const rawText = segments.map((s: { text: string }) => s.text).join(" ")

    const refineRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "system",
            content: "You are a subtitle expert. Convert the following transcription into SRT format. Add proper punctuation, fix grammar, and split into readable chunks (max 42 chars per line, 2 lines per subtitle). Use the timestamps provided. Output ONLY the SRT content, no explanations.",
          },
          {
            role: "user",
            content: `Transcription with timestamps:\n${segments.map((s: { start: number; end: number; text: string }) =>
              `[${formatTime(s.start)} --> ${formatTime(s.end)}] ${s.text}`
            ).join("\n")}`,
          },
        ],
        temperature: 0.1,
      }),
    })

    if (!refineRes.ok) {
      const err = await refineRes.text()
      throw new Error(`Refine error (${refineRes.status}): ${err}`)
    }

    const refineData = await refineRes.json()
    const srtContent = refineData.choices?.[0]?.message?.content || rawText

    return Response.json({ srt: srtContent, text: rawText, segments })
  } catch (error) {
    const message = error instanceof Error ? error.message : "Something went wrong"
    console.error("Captions API error:", message)
    return Response.json({ error: message }, { status: 500 })
  }
}

function formatTime(seconds: number): string {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = Math.floor(seconds % 60)
  const ms = Math.floor((seconds % 1) * 1000)
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")},${String(ms).padStart(3, "0")}`
}
