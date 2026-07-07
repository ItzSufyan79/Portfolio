"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { principles } from "@/data/portfolio"

export function Principles() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-10%" })

  return (
    <section className="px-6 md:px-12 py-16 md:py-20 bg-muted/20">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className="overflow-hidden mb-10">
          <motion.p
            className="text-xs text-muted-foreground font-new-title tracking-[0.2em] uppercase"
            initial={{ y: 20, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            / Principles
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {principles.map((p, i) => (
            <motion.div
              key={p.number}
              className="border-t border-border pt-6"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease: "easeOut" }}
            >
              <div className="flex items-start gap-4">
                <span className="text-xs text-muted-foreground font-mono tracking-[0.1em] pt-1">
                  {p.number}
                </span>
                <div>
                  <p className="text-lg font-semibold font-display mb-2">{p.title}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
