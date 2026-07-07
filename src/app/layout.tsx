import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Providers } from "@/components/providers"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Sufyan Bahauddin | AI/ML Engineer & UI/UX Designer",
  description:
    "Building at the intersection of AI, design, cybersecurity, and content. Portfolio of Sufyan Bahauddin.",
  openGraph: {
    title: "Sufyan Bahauddin",
    description: "AI/ML Engineer & UI/UX Designer",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-background text-foreground font-sans">
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect x='10' y='10' width='80' height='80' rx='4' stroke='%23a78a75' stroke-width='2' fill='none'/><text x='50' y='64' text-anchor='middle' fill='%23a78a75' font-size='42' font-family='serif' font-weight='bold'>S</text></svg>" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=clash-display@200,300,400,500,600,700,800&f[]=aktura@400&f[]=chillax@200,300,400,500,600,700,800&f[]=outfit@200,300,400,500,600,700,800&display=swap" />
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
