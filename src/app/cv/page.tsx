"use client"

import { useRef } from "react"
import { personalInfo, skills, experience, projects, achievements } from "@/data/portfolio"

export default function CvPage() {
  const ref = useRef<HTMLDivElement>(null)

  return (
    <div className="min-h-screen bg-background">
      {/* Download button */}
      <div className="sticky top-0 z-50 flex justify-end px-6 py-4 print:hidden">
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.1em] uppercase px-5 py-3 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-all"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Download PDF
        </button>
      </div>

      {/* CV Content */}
      <div ref={ref} className="max-w-4xl mx-auto px-6 md:px-12 py-12 md:py-16">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-semibold font-display mb-3">{personalInfo.name}</h1>
          <p className="text-base text-muted-foreground font-body max-w-2xl">{personalInfo.headline}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-1 mt-4 text-sm text-muted-foreground font-mono">
            <span>{personalInfo.location}</span>
            <span>{personalInfo.email}</span>
            <span>{personalInfo.availability}</span>
          </div>
        </div>

        {/* About */}
        <section className="mb-12">
          <h2 className="text-xs text-muted-foreground font-new-title tracking-[0.2em] uppercase mb-4">About</h2>
          <p className="text-sm text-muted-foreground leading-relaxed font-body">
            CSE (AI/ML) student at JG University &apos;28. Building at the intersection of artificial intelligence, offensive security, and UI/UX design. Open to opportunities in AI/ML engineering, security research, and full-stack development.
          </p>
        </section>

        {/* Experience */}
        <section className="mb-12">
          <h2 className="text-xs text-muted-foreground font-new-title tracking-[0.2em] uppercase mb-6">Experience</h2>
          <div className="space-y-6">
            {experience.map((exp) => (
              <div key={`${exp.role}-${exp.company}`} className="grid grid-cols-[100px_1fr] gap-4">
                <p className="text-xs text-muted-foreground font-mono pt-0.5">{exp.period}</p>
                <div>
                  <p className="text-sm font-semibold font-display">{exp.role}</p>
                  <p className="text-xs text-muted-foreground font-mono uppercase tracking-[0.05em] mb-1">{exp.company}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed font-body">{exp.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mb-12">
          <h2 className="text-xs text-muted-foreground font-new-title tracking-[0.2em] uppercase mb-6">Education</h2>
          <div className="grid grid-cols-[100px_1fr] gap-4">
            <p className="text-xs text-muted-foreground font-mono pt-0.5">Class of &apos;28</p>
            <div>
              <p className="text-sm font-semibold font-display">B.Tech in Computer Science Engineering (AI/ML)</p>
              <p className="text-xs text-muted-foreground font-mono uppercase tracking-[0.05em]">JG University</p>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="mb-12">
          <h2 className="text-xs text-muted-foreground font-new-title tracking-[0.2em] uppercase mb-6">Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill) => (
              <div key={skill.category}>
                <div className="flex justify-between items-center mb-2">
                  <p className="text-sm font-medium font-display">{skill.category}</p>
                  <p className="text-xs text-muted-foreground font-mono">{skill.level}%</p>
                </div>
                <div className="w-full h-px bg-border mb-2" />
                <p className="text-xs text-muted-foreground leading-relaxed font-body">
                  {skill.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mb-12">
          <h2 className="text-xs text-muted-foreground font-new-title tracking-[0.2em] uppercase mb-6">Projects</h2>
          <div className="space-y-4">
            {projects.map((p) => (
              <div key={p.title}>
                <p className="text-sm font-semibold font-display">{p.title}</p>
                <p className="text-xs text-muted-foreground font-mono uppercase tracking-[0.05em] mb-1">{p.category}</p>
                <p className="text-sm text-muted-foreground leading-relaxed font-body">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section>
          <h2 className="text-xs text-muted-foreground font-new-title tracking-[0.2em] uppercase mb-6">Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((a) => (
              <div key={a.label} className="p-4 rounded-lg border border-border bg-card">
                <p className="text-lg font-semibold font-display" style={{ color: "var(--accent)" }}>{a.metric}</p>
                <p className="text-xs font-medium font-display mt-1">{a.label}</p>
                <p className="text-xs text-muted-foreground mt-1 font-body">{a.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-border text-center">
          <p className="text-[10px] text-muted-foreground/40 font-mono tracking-[0.1em] uppercase">
            {personalInfo.name} · {personalInfo.email} · {personalInfo.location}
          </p>
        </div>
      </div>

      {/* Print styles */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 1.5cm;
          }
          body {
            background: white !important;
            color: black !important;
          }
          .print\\:hidden {
            display: none !important;
          }
        }
      `}</style>
    </div>
  )
}
