"use client"

import { useRef, useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const layers = [
  { color: "var(--accent)", size: 300, top: "15%", left: "-5%", speed: 0.15 },
  { color: "var(--muted-foreground)", size: 200, top: "60%", right: "-3%", speed: 0.1 },
  { color: "var(--border)", size: 150, top: "30%", right: "10%", speed: 0.08 },
]

export function ParallaxDepth({ sectionId }: { sectionId: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const children = el.children
      Array.from(children).forEach((child) => {
        const speed = parseFloat((child as HTMLElement).dataset.speed || "0.1")
        gsap.fromTo(
          child,
          { y: 0 },
          {
            y: () => window.innerHeight * speed * 0.5,
            ease: "none",
            scrollTrigger: {
              trigger: `#${sectionId}`,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
            },
          }
        )
      })
    }, el)

    return () => ctx.revert()
  }, [sectionId])

  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none overflow-hidden -z-1" aria-hidden>
      {layers.map((layer, i) => (
        <div
          key={i}
          data-speed={layer.speed}
          className="absolute rounded-full opacity-[0.03] dark:opacity-[0.04]"
          style={{
            width: layer.size,
            height: layer.size,
            top: layer.top,
            left: layer.left,
            right: layer.right,
            background: `radial-gradient(circle, ${layer.color}, transparent)`,
          }}
        />
      ))}
    </div>
  )
}
