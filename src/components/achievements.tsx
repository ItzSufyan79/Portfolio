"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { achievements } from "@/data/portfolio"

export function Achievements() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-10%" })

  return (
    <section className="px-6 md:px-12 py-16 md:py-20">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {achievements.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
            >
              <p className="text-2xl md:text-3xl font-semibold text-accent font-display">
                {item.metric}
              </p>
              <p className="text-sm font-medium mt-1 font-new-title tracking-[0.05em] uppercase">
                {item.label}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
