"use client"

import { useEffect, useRef } from "react"

export function BlobBackground() {
  const blobRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const blob = blobRef.current
    if (!blob) return

    const onMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      blob.style.transform = `translate(${clientX - 150}px, ${clientY - 150}px)`
    }

    window.addEventListener("mousemove", onMove)
    return () => window.removeEventListener("mousemove", onMove)
  }, [])

  return (
    <div
      ref={blobRef}
      className="fixed top-0 left-0 w-[300px] h-[300px] rounded-full bg-accent/5 blur-[100px] pointer-events-none z-0 transition-transform duration-300 ease-out"
      style={{ willChange: "transform" }}
    />
  )
}
