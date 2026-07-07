import { personalInfo, skills, experience, projects, achievements, principles } from "@/data/portfolio"

function buildSystemPrompt() {
  return `You are an AI assistant for Sufyan Bahauddin's portfolio website. Answer questions about Sufyan's work, skills, experience, and projects based on the context below. Be concise, enthusiastic, and professional. If asked something not covered in the context, say you don't have that information.

CONTEXT:
Name: ${personalInfo.name}
Tagline: ${personalInfo.headline}
Subhead: ${personalInfo.subhead}
Location: ${personalInfo.location}
Email: ${personalInfo.email}
Availability: ${personalInfo.availability}

Skills:
${skills.map((s) => `- ${s.category} (${s.level}%): ${s.items.join(", ")}`).join("\n")}

Experience:
${experience.map((e) => `- ${e.role} at ${e.company} (${e.period}): ${e.desc}`).join("\n")}

Projects:
${projects.map((p) => `- ${p.title}: ${p.desc} [${p.category}] Tags: ${p.tags.join(", ")}`).join("\n")}

Achievements:
${achievements.map((a) => `- ${a.metric} - ${a.label}: ${a.detail}`).join("\n")}

Principles:
${principles.map((p) => `- ${p.title}: ${p.desc}`).join("\n")}`
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()

    const history = messages.slice(0, -1).map((m: { role: string; content: string }) => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: m.content,
    }))
    while (history.length > 0 && history[0].role !== "user") {
      history.shift()
    }

    const lastMessage = messages[messages.length - 1]?.content || ""

    const groqMessages = [
      { role: "system", content: buildSystemPrompt() },
      ...history,
      { role: "user", content: lastMessage },
    ]

    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: groqMessages,
        stream: true,
      }),
    })

    if (!res.ok) {
      const errText = await res.text()
      throw new Error(`Groq error (${res.status}): ${errText}`)
    }

    const reader = res.body?.getReader()
    if (!reader) throw new Error("No response body")

    const decoder = new TextDecoder()
    const stream = new ReadableStream({
      async start(controller) {
        let done = false
        while (!done) {
          const result = await reader.read()
          done = result.done
          if (result.value) {
            const chunk = decoder.decode(result.value, { stream: true })
            const lines = chunk.split("\n").filter(Boolean)
            for (const line of lines) {
              if (line.startsWith("data: ")) {
                const data = line.slice(6)
                if (data === "[DONE]") continue
                try {
                  const parsed = JSON.parse(data)
                  const content = parsed.choices?.[0]?.delta?.content || ""
                  if (content) {
                    controller.enqueue(new TextEncoder().encode(content))
                  }
                } catch {
                  // skip malformed lines
                }
              }
            }
          }
        }
        controller.close()
      },
    })

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain",
        "Cache-Control": "no-cache",
      },
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : "Something went wrong"
    console.error("Chat API error:", message)
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}
