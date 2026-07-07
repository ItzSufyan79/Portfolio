"use client"

import { useRef, useEffect, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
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
        <div className="absolute top-6 left-6 md:left-12 z-20 flex items-center gap-4">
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
              key={project.slug}
              className="min-w-[85vw] md:min-w-[60vw] lg:min-w-[45vw] h-screen flex items-center px-6 md:px-12 relative"
            >
              <div
                className="absolute -right-10 md:-right-20 top-1/2 -translate-y-1/2 w-48 h-48 md:w-72 md:h-72 rounded-full opacity-[0.04] dark:opacity-[0.06] pointer-events-none"
                style={{ backgroundColor: project.accent, filter: "blur(40px)" }}
              />
              <div
                className="absolute -right-5 md:-right-10 top-1/3 w-24 h-24 rounded-full opacity-[0.03] pointer-events-none"
                style={{ backgroundColor: project.accent, filter: "blur(30px)" }}
              />

              <motion.div
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full relative z-10"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.215, 0.61, 0.355, 1] }}
              >
                {/* Text content */}
                <div>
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

                  <Link href={`/work/${project.slug}`}>
                    <h3 className="text-2xl md:text-4xl lg:text-5xl font-semibold mb-5 leading-tight font-display hover:opacity-70 transition-opacity">
                      {project.title}
                    </h3>
                  </Link>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-md font-body">
                    {project.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <Magnetic key={tag} strength={0.15}>
                        <span className="text-xs font-mono tracking-[0.1em] uppercase px-3.5 py-1.5 border border-border rounded-full text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-300 cursor-default inline-block">
                          {tag}
                        </span>
                      </Magnetic>
                    ))}
                  </div>

                  {project.links && (
                    <div className="flex gap-3">
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group relative inline-flex items-center gap-2 text-xs font-mono tracking-[0.1em] uppercase px-4 py-2.5 border border-border rounded-lg hover:border-foreground/30 transition-all duration-300"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                          GitHub
                          <span className="absolute inset-0 rounded-lg bg-foreground/0 group-hover:bg-foreground/[0.02] transition-colors"/>
                        </a>
                      )}
                      {project.links.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group relative inline-flex items-center gap-2 text-xs font-mono tracking-[0.1em] uppercase px-4 py-2.5 rounded-lg transition-all duration-300"
                          style={{ backgroundColor: project.accent + "15", color: project.accent, borderColor: project.accent + "30" }}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                          Live
                        </a>
                      )}
                    </div>
                  )}

                  <Link
                    href={`/work/${project.slug}`}
                    className="group inline-flex items-center gap-2 text-xs font-mono tracking-[0.1em] uppercase mt-4 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Case Study
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </Link>
                </div>

                {/* Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                  <div
                    className="absolute inset-0 opacity-20 dark:opacity-30"
                    style={{ background: `radial-gradient(ellipse at center, ${project.accent}22, transparent)` }}
                  />
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 85vw, 45vw"
                  />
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
