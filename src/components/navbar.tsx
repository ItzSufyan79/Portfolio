"use client"

import { useRef, useEffect, useState, useSyncExternalStore } from "react"
import { personalInfo } from "@/data/portfolio"
import { useTheme } from "next-themes"
import { Magnetic } from "@/components/magnetic"

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Captions", href: "/tools/auto-captions" },
  { label: "CV", href: "/cv" },
  { label: "Connect", href: "#contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { theme, setTheme } = useTheme()
  const navRef = useRef<HTMLElement>(null)
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 transition-all duration-500 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Magnetic strength={0.15}>
            <span className="text-sm font-mono tracking-[0.2em] uppercase text-foreground font-display">
              {personalInfo.name}
            </span>
          </Magnetic>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono tracking-[0.1em] uppercase px-2.5 py-1 rounded-full bg-accent/10 text-accent border border-accent/20">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Open
          </span>
        </div>

        <div className="flex items-center gap-6 md:gap-8">
          {navLinks.map((link) => (
            <Magnetic key={link.label} strength={0.15}>
              <a
                href={link.href}
                className="relative text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 font-new-title tracking-[0.15em] uppercase group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-full h-px bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </a>
            </Magnetic>
          ))}

          {mounted && (
            <Magnetic strength={0.15}>
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="relative text-sm font-new-title tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300 group"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? "Light" : "Dark"}
                <span className="absolute -bottom-1 left-0 w-full h-px bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </button>
            </Magnetic>
          )}
        </div>
      </div>
    </nav>
  )
}
