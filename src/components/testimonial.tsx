"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { testimonial } from "@/data/portfolio"

export function Testimonial() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-10%" })

  return (
    <section className="px-6 md:px-12 py-16 md:py-20">
      <div ref={ref} className="max-w-4xl mx-auto text-center">
        <motion.p
          className="text-lg md:text-xl text-muted-foreground leading-relaxed italic font-light font-aktura"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          &ldquo;{testimonial.quote}&rdquo;
        </motion.p>
        <motion.div
          className="mt-6"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-sm font-medium font-new-title tracking-[0.1em] uppercase">
            {testimonial.author}
          </p>
          <p className="text-xs text-muted-foreground mt-1 font-mono">
            {testimonial.context}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
