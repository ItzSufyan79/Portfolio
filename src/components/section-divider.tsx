"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

interface SectionDividerProps {
  index: number
}

export function SectionDivider({ index }: SectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-20%" })

  return (
    <div ref={ref} className="px-6 md:px-12 py-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="flex items-center gap-4"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[10px] font-mono text-muted-foreground/30 tracking-[0.2em]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="flex-1 h-px bg-border" />
        </motion.div>
      </div>
    </div>
  )
}
