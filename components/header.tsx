import { ThemeToggle } from "./theme-toggle"

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground font-bold">
            ✓
          </div>
          <h1 className="text-2xl font-bold text-foreground">ToDo+</h1>
        </div>
        <ThemeToggle />
      </div>
    </header>
  )
}
