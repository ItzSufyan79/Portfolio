"use client"

import { useEffect, useMemo, useState } from "react"

export function SectionCounter() {
  const [activeSection, setActiveSection] = useState(0)
  const sections = useMemo(() => ["Hero", "Skills", "Principles", "Work", "Process", "Experience", "Contact"], [])

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY
      const windowHeight = window.innerHeight

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i] === "Work" ? "work" : sections[i].toLowerCase())
        if (el && el.offsetTop - windowHeight / 3 <= scrollY) {
          setActiveSection(i)
          break
        }
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [sections])

  const total = String(sections.length).padStart(2, "0")

  return (
    <div className="fixed bottom-6 right-6 md:right-12 z-40 flex items-center gap-3">
      <div className="flex flex-col items-end">
        <span className="text-xs font-mono text-muted-foreground tracking-[0.1em]">
          {String(activeSection + 1).padStart(2, "0")}
        </span>
        <div className="w-8 h-px bg-border my-1" />
        <span className="text-[10px] font-mono text-muted-foreground/50 tracking-[0.1em]">
          {total}
        </span>
      </div>
    </div>
  )
}
