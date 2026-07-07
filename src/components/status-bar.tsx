"use client"

import { personalInfo } from "@/data/portfolio"

export function StatusBar() {
  return (
    <div className="px-6 md:px-12 py-3 border-y border-border bg-muted/20">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-[10px] font-mono tracking-[0.1em] uppercase text-muted-foreground">
            {personalInfo.availability}
          </span>
        </div>
        <span className="text-[10px] font-mono tracking-[0.1em] uppercase text-muted-foreground/50">
          {personalInfo.location}
        </span>
      </div>
    </div>
  )
}
