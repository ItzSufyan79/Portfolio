"use client"

import { useRef, useEffect, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { personalInfo, stats, techStack } from "@/data/portfolio"
import { TextReveal } from "@/components/text-reveal"
import { Counter } from "@/components/counter"
import { Marquee } from "@/components/marquee"
import { BlobBackground } from "@/components/blob-background"
import { FloatingElements } from "@/components/floating-elements"
import { Monogram } from "@/components/monogram"

gsap.registerPlugin(ScrollTrigger)

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const parallaxRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const [mounted] = useState(true)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(parallaxRef.current, {
        yPercent: -15,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const el = headlineRef.current
    if (!el) return

    const onMouse = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height
      el.style.transform = `perspective(1200px) rotateY(${x * 3}deg) rotateX(${y * -2}deg)`
    }

    const onLeave = () => {
      el.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg)"
    }

    window.addEventListener("mousemove", onMouse)
    el.addEventListener("mouseleave", onLeave)

    return () => {
      window.removeEventListener("mousemove", onMouse)
      el.removeEventListener("mouseleave", onLeave)
    }
  }, [])

  return (
    <>
      <section ref={sectionRef} id="hero" className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pb-8 overflow-hidden">
        <BlobBackground />
        <FloatingElements sectionId="hero" />
        <Monogram className="absolute top-8 right-8 md:right-12 w-16 h-16 md:w-20 md:h-20" />
        <div ref={parallaxRef} className="max-w-6xl pt-24 relative z-10">
          <div className="overflow-hidden mb-6">
            <p className="text-sm md:text-base text-muted-foreground font-new-title tracking-[0.2em] uppercase animate-[reveal-up_0.8s_0.2s_both]">
              {personalInfo.subhead}
            </p>
          </div>

          <div ref={headlineRef} style={{ transition: "transform 0.15s ease-out", willChange: "transform" }}>
            <TextReveal
              className="text-[clamp(2rem,6vw,7rem)] font-semibold leading-[1.05] tracking-tight font-display"
              delay={0.4}
              stagger={0.03}
            >
              {personalInfo.headline}
            </TextReveal>
          </div>

          <div className="flex flex-wrap gap-12 md:gap-16 lg:gap-24 mt-16 md:mt-24">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="animate-[reveal-up_0.6s_both]"
                style={{ animationDelay: `${0.8 + i * 0.15}s` }}
              >
                <div className="flex items-baseline gap-0.5">
                  <Counter
                    value={stat.value}
                    suffix={stat.suffix}
                    duration={2.5}
                    className="text-4xl md:text-6xl font-light text-accent tabular-nums"
                  />
                </div>
                <span className="text-xs md:text-sm text-muted-foreground font-new-title tracking-[0.15em] uppercase mt-1 block">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {mounted && <Marquee items={techStack} direction="left" speed={40} />}
    </>
  )
}
