"use client"

import { useEffect, useRef } from "react"

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const ambianceRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const dot = dotRef.current
    const ambiance = ambianceRef.current
    if (!cursor || !dot || !ambiance) return

    let mouseX = 0
    let mouseY = 0
    let cursorX = 0
    let cursorY = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const frame = () => {
      cursorX += (mouseX - cursorX) * 0.1
      cursorY += (mouseY - cursorY) * 0.1

      cursor.style.transform = `translate(${cursorX - 12}px, ${cursorY - 12}px)`
      dot.style.transform = `translate(${mouseX - 2}px, ${mouseY - 2}px)`
      ambiance.style.transform = `translate(${mouseX - 300}px, ${mouseY - 300}px)`

      requestAnimationFrame(frame)
    }

    window.addEventListener("mousemove", onMove)
    requestAnimationFrame(frame)

    return () => window.removeEventListener("mousemove", onMove)
  }, [])

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-6 h-6 border border-accent/40 rounded-full pointer-events-none z-[99999] hidden md:block"
        style={{ transition: "none" }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1 h-1 bg-accent rounded-full pointer-events-none z-[99999] hidden md:block"
      />
      <div
        ref={ambianceRef}
        className="fixed top-0 left-0 pointer-events-none z-[99998] hidden md:block"
        style={{
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
          opacity: 0.12,
        }}
      />
    </>
  )
}
