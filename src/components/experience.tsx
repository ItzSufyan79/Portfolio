"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { experience } from "@/data/portfolio"

export function Experience() {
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
            / Experience
          </motion.p>
        </div>

        <div className="space-y-10">
          {experience.map((exp, i) => (
            <motion.div
              key={`${exp.role}-${exp.company}`}
              className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-2 md:gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: "easeOut" }}
            >
              <p className="text-xs text-muted-foreground font-mono tracking-[0.05em] pt-0.5">
                {exp.period}
              </p>
              <div>
                <p className="text-base font-semibold font-display">
                  {exp.role}
                </p>
                <p className="text-sm text-muted-foreground font-new-title tracking-[0.05em] uppercase mt-0.5">
                  {exp.company}
                </p>
                <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                  {exp.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
