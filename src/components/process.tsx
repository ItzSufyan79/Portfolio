"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { process } from "@/data/portfolio"

export function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-10%" })

  return (
    <section className="px-6 md:px-12 py-16 md:py-20">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className="overflow-hidden mb-10">
          <motion.p
            className="text-xs text-muted-foreground font-new-title tracking-[0.2em] uppercase"
            initial={{ y: 20, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            / Process
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {process.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: "easeOut" }}
            >
              <p className="text-3xl font-light text-accent/30 font-aktura mb-2">{step.step}</p>
              <p className="text-base font-semibold font-display mb-2">{step.title}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
