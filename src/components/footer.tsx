export function Footer() {
  return (
    <footer className="px-6 md:px-12 py-8 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <p className="text-xs text-muted-foreground/40 font-new-title tracking-[0.1em] uppercase">
          &copy; {new Date().getFullYear()} Sufyan Bahauddin
        </p>
        <p className="text-xs text-muted-foreground/40 font-new-title tracking-[0.1em] uppercase">
          Design &amp; Engineering · AI · Security
        </p>
      </div>
    </footer>
  )
}
