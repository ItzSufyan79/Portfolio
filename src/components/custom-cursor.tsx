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

      cursor.style.transform = `translate(${cursorX - 12}px, ${cursorY - 12}px)`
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
        className="fixed top-0 left-0 w-6 h-6 border border-accent/40 rounded-full pointer-events-none z-[99999] hidden md:block"
        style={{ transition: "none" }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1 h-1 bg-accent rounded-full pointer-events-none z-[99999] hidden md:block"
      />
    </>
  )
}
