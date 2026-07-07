import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { projects } from "@/data/portfolio"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) notFound()

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative px-6 md:px-12 pt-32 pb-16 md:pb-24">
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
          style={{ background: `radial-gradient(ellipse at 50% 0%, ${project.accent}, transparent 70%)` }}
        />
        <div className="max-w-4xl mx-auto relative z-10">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.1em] uppercase text-muted-foreground hover:text-foreground transition-colors mb-8 group"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
            Back to work
          </Link>

          <p className="text-xs font-mono tracking-[0.15em] uppercase mb-4" style={{ color: project.accent }}>
            {project.category}
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold leading-tight font-display mb-6">
            {project.title}
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl font-body">
            {project.longDesc || project.desc}
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono tracking-[0.1em] uppercase px-3.5 py-1.5 border border-border rounded-full text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          {project.links && (
            <div className="flex gap-3 mt-8">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.1em] uppercase px-5 py-3 border border-border rounded-lg hover:border-foreground/30 transition-all duration-300"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                  View on GitHub
                </a>
              )}
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.1em] uppercase px-5 py-3 rounded-lg transition-all duration-300"
                  style={{ backgroundColor: project.accent, color: "#fff" }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  Live Demo
                </a>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Image */}
      <section className="px-6 md:px-12 pb-16 md:pb-24">
        <div className="max-w-5xl mx-auto">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 80vw"
            />
          </div>
        </div>
      </section>

      {/* Highlights */}
      {project.highlights && project.highlights.length > 0 && (
        <section className="px-6 md:px-12 pb-16 md:pb-24">
          <div className="max-w-4xl mx-auto">
            <p className="text-xs text-muted-foreground font-new-title tracking-[0.2em] uppercase mb-8">
              Key Highlights
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {project.highlights.map((h, i) => (
                <div key={i} className="p-6 rounded-xl border border-border bg-card">
                  <span className="text-xs font-mono text-muted-foreground mb-3 block">0{i + 1}</span>
                  <p className="text-sm font-medium font-display">{h}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Next / Prev */}
      <section className="px-6 md:px-12 pb-16 md:pb-24">
        <div className="max-w-4xl mx-auto flex justify-between items-center border-t border-border pt-8">
          <Link href="/#work" className="text-xs font-mono tracking-[0.1em] uppercase text-muted-foreground hover:text-foreground transition-colors">
            ← All Projects
          </Link>
        </div>
      </section>
    </main>
  )
}
