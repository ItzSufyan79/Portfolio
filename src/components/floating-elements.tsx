"use client"

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function FloatingElements({ sectionId }: { sectionId: string }) {

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-20 left-[10%] w-1 h-1 bg-accent/30 rounded-full animate-pulse" />
      <div className="absolute top-40 right-[15%] w-2 h-2 bg-accent/20 rounded-full animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="absolute bottom-40 left-[20%] w-1.5 h-1.5 bg-accent/20 rounded-full animate-pulse" style={{ animationDelay: "2s" }} />
    </div>
  )
}
