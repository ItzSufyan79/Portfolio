"use client"

import { useRef } from "react"

interface MarqueeProps {
  items: string[]
  direction?: "left" | "right"
  speed?: number
}

export function Marquee({ items, direction = "left", speed = 40 }: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden py-4 border-y border-border bg-muted/30"
    >
      <div
        className="flex whitespace-nowrap gap-8"
        style={{
          animation: `marquee ${speed}s linear infinite`,
          animationDirection: direction === "right" ? "reverse" : "normal",
        }}
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="text-sm font-mono tracking-[0.15em] uppercase text-muted-foreground/60"
          >
            {item}
            <span className="ml-8 text-accent/30">{"//"}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
