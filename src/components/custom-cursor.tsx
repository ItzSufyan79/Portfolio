"use client"

import { useEffect, useRef } from "react"

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const dot = dotRef.current
    if (!cursor || !dot) return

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

      cursor.style.transform = `translate(${cursorX - 16}px, ${cursorY - 16}px)`
      dot.style.transform = `translate(${mouseX - 2}px, ${mouseY - 2}px)`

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
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[99999] hidden md:block"
        style={{
          border: "1px solid var(--accent)",
          opacity: 0.5,
          boxShadow: "0 0 12px 2px var(--accent), 0 0 40px 8px var(--accent)",
          transition: "none",
        }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-[99999] hidden md:block"
        style={{
          backgroundColor: "var(--accent)",
          boxShadow: "0 0 6px 2px var(--accent)",
        }}
      />
    </>
  )
}
