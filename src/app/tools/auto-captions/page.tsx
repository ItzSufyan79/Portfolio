"use client"

import { useState, useRef } from "react"

export default function AutoCaptionsPage() {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [srt, setSrt] = useState("")
  const [text, setText] = useState("")
  const [error, setError] = useState("")
  const [dragOver, setDragOver] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = (f: File) => {
    setError("")
    setSrt("")
    setText("")
    if (!f.type.startsWith("video/") && !f.type.startsWith("audio/")) {
      setError("Please upload a video or audio file")
      return
    }
    if (f.size > 20 * 1024 * 1024) {
      setError("File too large (max 20MB)")
      return
    }
    setFile(f)
  }

  const generate = async () => {
    if (!file) return
    setLoading(true)
    setError("")

    try {
      const formData = new FormData()
      formData.append("file", file)

      const res = await fetch("/api/captions", {
        method: "POST",
        body: formData,
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Failed to generate captions")

      setSrt(data.srt)
      setText(data.text)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  const downloadSRT = () => {
    const blob = new Blob([srt], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = (file?.name || "captions").replace(/\.[^.]+$/, "") + ".srt"
    a.click()
    URL.revokeObjectURL(url)
  }

  const downloadVTT = () => {
    const vtt = srtToVTT(srt)
    const blob = new Blob([vtt], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = (file?.name || "captions").replace(/\.[^.]+$/, "") + ".vtt"
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <main className="min-h-screen pt-28 px-6 md:px-12 pb-16">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs text-muted-foreground font-new-title tracking-[0.2em] uppercase mb-2">
          / Tools
        </p>
        <h1 className="text-4xl md:text-5xl font-semibold font-display mb-4">
          Auto Captions
        </h1>
        <p className="text-sm text-muted-foreground font-body mb-10 max-w-xl">
          Upload a video or audio file and get SRT/VTT captions using AI. Supports MP4, MP3, WAV, M4A and more.
        </p>

        {/* Upload */}
        <div
          className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all ${
            dragOver ? "border-accent bg-accent/5" : "border-border hover:border-foreground/20"
          }`}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]) }}
          onClick={() => inputRef.current?.click()}
        >
          <input
            ref={inputRef}
            type="file"
            accept="audio/*,video/*"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          />
          {file ? (
            <div>
              <p className="text-sm font-medium font-display mb-1">{file.name}</p>
              <p className="text-xs text-muted-foreground font-mono">
                {(file.size / 1024 / 1024).toFixed(1)} MB
              </p>
              <button
                onClick={(e) => { e.stopPropagation(); setFile(null) }}
                className="text-xs text-muted-foreground hover:text-foreground underline mt-2"
              >
                Remove
              </button>
            </div>
          ) : (
            <div>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mx-auto mb-3 text-muted-foreground/50">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              <p className="text-sm text-muted-foreground font-body">
                Drop a file here or click to browse
              </p>
              <p className="text-xs text-muted-foreground/50 mt-1 font-mono">
                Max 20MB · MP4, MP3, WAV, M4A
              </p>
            </div>
          )}
        </div>

        {/* Error */}
        {error && (
          <p className="text-sm text-red-500 mt-4 font-body">{error}</p>
        )}

        {/* Generate */}
        {file && !loading && !srt && (
          <button
            onClick={generate}
            className="mt-6 w-full px-6 py-3 bg-accent text-accent-foreground rounded-lg text-sm font-mono tracking-[0.05em] hover:opacity-90 transition-all"
          >
            Generate Captions
          </button>
        )}

        {/* Loading */}
        {loading && (
          <div className="mt-8 p-8 rounded-xl border border-border bg-card text-center">
            <div className="flex justify-center gap-1 mb-3">
              <span className="w-2 h-2 rounded-full bg-accent/50 animate-bounce" style={{ animationDelay: "0s" }} />
              <span className="w-2 h-2 rounded-full bg-accent/50 animate-bounce" style={{ animationDelay: "0.15s" }} />
              <span className="w-2 h-2 rounded-full bg-accent/50 animate-bounce" style={{ animationDelay: "0.3s" }} />
            </div>
            <p className="text-sm text-muted-foreground font-mono tracking-[0.05em]">
              Transcribing & refining...
            </p>
            <p className="text-xs text-muted-foreground/50 mt-2 font-body">
              This may take a minute depending on file length
            </p>
          </div>
        )}

        {/* Result */}
        {srt && (
          <div className="mt-8 space-y-6">
            {/* Export buttons */}
            <div className="flex gap-3">
              <button
                onClick={downloadSRT}
                className="flex-1 px-4 py-3 bg-accent text-accent-foreground rounded-lg text-sm font-mono tracking-[0.05em] hover:opacity-90 transition-all"
              >
                Download SRT
              </button>
              <button
                onClick={downloadVTT}
                className="flex-1 px-4 py-3 border border-border rounded-lg text-sm font-mono tracking-[0.05em] hover:border-foreground/30 transition-all"
              >
                Download VTT
              </button>
            </div>

            {/* Preview */}
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                <p className="text-xs font-mono tracking-[0.1em] uppercase">Preview</p>
                <p className="text-[10px] text-muted-foreground font-mono">{srt.split("\n").filter(l => l.trim() && !l.match(/^\d+$/)).length} lines</p>
              </div>
              <div className="p-4 max-h-80 overflow-y-auto">
                <pre className="text-xs text-muted-foreground leading-relaxed whitespace-pre-wrap font-mono">{srt}</pre>
              </div>
            </div>

            {/* Full text */}
            {text && (
              <div className="rounded-xl border border-border bg-card overflow-hidden">
                <div className="px-4 py-3 border-b border-border">
                  <p className="text-xs font-mono tracking-[0.1em] uppercase">Full Transcription</p>
                </div>
                <div className="p-4 max-h-60 overflow-y-auto">
                  <p className="text-sm text-muted-foreground leading-relaxed font-body">{text}</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  )
}

function srtToVTT(srt: string): string {
  return "WEBVTT\n\n" + srt
    .replace(/(\d{2}):(\d{2}):(\d{2}),(\d{3})/g, "$1:$2:$3.$4")
}
