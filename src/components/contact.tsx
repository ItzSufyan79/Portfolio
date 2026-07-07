"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { personalInfo } from "@/data/portfolio"
import { Magnetic } from "@/components/magnetic"

const socials = [
  { label: "GitHub", url: personalInfo.socials.github },
  { label: "LinkedIn", url: personalInfo.socials.linkedin },
  { label: "X / Twitter", url: personalInfo.socials.twitter },
]

export function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-15%" })

  return (
    <section className="px-6 md:px-12 py-24 md:py-32 relative overflow-hidden" id="contact">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className="overflow-hidden mb-6">
          <motion.p
            className="text-xs text-muted-foreground font-new-title tracking-[0.2em] uppercase"
            initial={{ y: 20, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            / Connect
          </motion.p>
        </div>

        <h2 className="overflow-hidden">
          <motion.span
            className="text-[clamp(2.5rem,8vw,8rem)] font-semibold tracking-tight leading-[1.05] block font-display text-gradient"
            initial={{ y: "100%" }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
          >
            Let&apos;s build
          </motion.span>
          <motion.span
            className="text-[clamp(2rem,7vw,7rem)] font-normal leading-[1.1] text-accent block font-aktura"
            initial={{ y: "100%" }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.215, 0.61, 0.355, 1] }}
          >
            something iconic.
          </motion.span>
        </h2>

        <motion.div
          className="flex flex-wrap gap-10 md:gap-16 mt-12 md:mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
        >
          <Magnetic strength={0.2}>
            <a
              href={`mailto:${personalInfo.email}`}
              className="group relative text-sm font-mono tracking-wider uppercase"
              data-hover
            >
              <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                {personalInfo.email}
              </span>
              <span className="absolute -bottom-1 left-0 w-full h-px bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          </Magnetic>

          {socials.map((s) => (
            <Magnetic key={s.label} strength={0.2}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative text-sm font-mono tracking-wider uppercase"
                data-hover
              >
                <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                  {s.label}
                </span>
                <span className="absolute -bottom-1 left-0 w-full h-px bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </a>
            </Magnetic>
          ))}
        </motion.div>

        <motion.div
          className="mt-10 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
        >
          <Magnetic strength={0.2}>
            <a
              href="/cv"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground text-sm font-mono tracking-wider uppercase rounded-full hover:opacity-90 transition-all"
              data-hover
            >
              Download CV
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:translate-y-0.5 transition-transform">
                <path d="M7 1v9M3 7l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M1 11v2h12v-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </a>
          </Magnetic>
        </motion.div>

        <motion.div
          className="mt-16 pt-8 border-t border-border"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <p className="text-sm text-muted-foreground/40 font-new-title tracking-[0.1em]">
            {personalInfo.location} · {personalInfo.availability}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
