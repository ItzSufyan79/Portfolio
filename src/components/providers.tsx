"use client"

import { type ReactNode } from "react"
import { ThemeProvider } from "next-themes"
import { SmoothScroll } from "@/components/smooth-scroll"
import { CustomCursor } from "@/components/custom-cursor"

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <SmoothScroll>
        <CustomCursor />
        <div className="noise-overlay" />
        {children}
      </SmoothScroll>
    </ThemeProvider>
  )
}
