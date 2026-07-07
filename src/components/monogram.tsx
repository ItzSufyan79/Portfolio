"use client"

interface MonogramProps {
  className?: string
}

export function Monogram({ className = "" }: MonogramProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <rect x="10" y="10" width="80" height="80" rx="2" stroke="currentColor" strokeWidth="1" fill="none" />
      <text
        x="50"
        y="62"
        textAnchor="middle"
        fill="currentColor"
        fontSize="40"
        fontFamily="serif"
        fontWeight="bold"
      >
        S
      </text>
    </svg>
  )
}
