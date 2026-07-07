"use client"

import { useRef, useEffect, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"
import { projects } from "@/data/portfolio"
import { Magnetic } from "@/components/magnetic"

gsap.registerPlugin(ScrollTrigger)

export function Projects() {
  const containerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const container = containerRef.current
    const track = trackRef.current
    if (!container || !track) return

    const ctx = gsap.context(() => {
      const scrollWidth = track.scrollWidth - container.offsetWidth

      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: () => `+=${scrollWidth}`,
        pin: true,
        pinSpacing: true,
        scrub: 1.5,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const idx = Math.min(
            Math.floor((self.progress || 0) * projects.length),
            projects.length - 1
          )
          setActiveIndex(idx)
        },
      })

      gsap.to(track, {
        x: -scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: () => `+=${scrollWidth}`,
          scrub: 1.5,
          invalidateOnRefresh: true,
        },
      })
    }, container)

    return () => ctx.revert()
  }, [])

  return (
    <section id="work">
      <div ref={containerRef} className="relative overflow-hidden bg-card">
        <div className="absolute top-6 left-6 md:left-12 z-10 flex items-center gap-4">
          <p className="text-xs text-muted-foreground font-new-title tracking-[0.2em] uppercase">
            / Selected Work
          </p>
          <span className="text-xs text-muted-foreground font-aktura">
            {String(activeIndex + 1).padStart(2, "0")}/{String(projects.length).padStart(2, "0")}
          </span>
        </div>

        <div ref={trackRef} className="flex will-change-transform" style={{ gap: "0" }}>
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="min-w-[85vw] md:min-w-[60vw] lg:min-w-[45vw] h-screen flex items-center px-6 md:px-12 relative"
            >
              {/* Accent shape */}
              <div
                className="absolute -right-10 md:-right-20 top-1/2 -translate-y-1/2 w-48 h-48 md:w-72 md:h-72 rounded-full opacity-[0.04] dark:opacity-[0.06] pointer-events-none"
                style={{ backgroundColor: project.accent, filter: "blur(40px)" }}
              />
              <div
                className="absolute -right-5 md:-right-10 top-1/3 w-24 h-24 rounded-full opacity-[0.03] pointer-events-none"
                style={{ backgroundColor: project.accent, filter: "blur(30px)" }}
              />

              <motion.div
                className="max-w-lg relative z-10"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.215, 0.61, 0.355, 1] }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <p className="text-xs text-muted-foreground font-mono tracking-[0.15em]">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <span
                    className="w-6 h-px"
                    style={{ backgroundColor: project.accent }}
                  />
                  <p className="text-xs font-mono tracking-[0.15em] uppercase" style={{ color: project.accent }}>
                    {project.category}
                  </p>
                </div>

                <h3 className="text-2xl md:text-4xl lg:text-5xl font-semibold mb-5 leading-tight font-display">
                  {project.title}
                </h3>

                <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-md">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Magnetic key={tag} strength={0.15}>
                      <span className="text-xs font-mono tracking-[0.1em] uppercase px-3.5 py-1.5 border border-border rounded-full text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-300 cursor-default inline-block">
                        {tag}
                      </span>
                    </Magnetic>
                  ))}
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        <div className="absolute bottom-6 left-6 md:left-12 z-10 flex gap-1.5">
          {projects.map((_, i) => (
            <div
              key={i}
              className={`w-8 h-px transition-all duration-500 ${
                i <= activeIndex ? "bg-accent" : "bg-border"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
