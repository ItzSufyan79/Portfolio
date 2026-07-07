"use client"

import { useRef, useState, type ReactNode } from "react"

interface MagneticProps {
  children: ReactNode
  strength?: number
  squish?: boolean
}

export function Magnetic({ children, strength = 0.2, squish = false }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    const scale = squish && hovered ? 0.97 : 1
    el.style.transform = `translate(${x * strength}px, ${y * strength}px) scale(${scale})`
  }

  const onEnter = () => {
    setHovered(true)
    const el = ref.current
    if (!el) return
    el.style.transition = "transform 0.15s ease-out"
    if (squish) {
      el.style.transform = "scale(0.97)"
    }
  }

  const onLeave = () => {
    setHovered(false)
    const el = ref.current
    if (!el) return
    el.style.transition = "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)"
    el.style.transform = "translate(0, 0) scale(1)"
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{ willChange: "transform" }}
    >
      {children}
    </div>
  )
}
