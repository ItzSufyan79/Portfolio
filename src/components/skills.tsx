"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { skills } from "@/data/portfolio"

export function Skills() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-10%" })

  return (
    <section className="px-6 md:px-12 py-16 md:py-20">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className="overflow-hidden mb-8">
          <motion.p
            className="text-xs text-muted-foreground font-new-title tracking-[0.2em] uppercase"
            initial={{ y: 20, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            / Skills &amp; Expertise
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease: "easeOut" }}
            >
              <div className="flex justify-between items-baseline mb-2">
                <p className="text-sm font-semibold font-new-title tracking-[0.1em] uppercase">
                  {skill.category}
                </p>
                <span className="text-xs text-muted-foreground font-mono">{skill.level}%</span>
              </div>
              <div className="w-full h-px bg-border relative mb-3">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-accent"
                  initial={{ width: "0%" }}
                  animate={inView ? { width: `${skill.level}%` } : {}}
                  transition={{ duration: 1.2, delay: 0.3 + i * 0.1, ease: "easeOut" }}
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-mono tracking-[0.05em] px-2 py-0.5 border border-border rounded text-muted-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
