"use client"

interface SearchTodosProps {
  onSearch: (query: string) => void
  placeholder?: string
}

export function SearchTodos({ onSearch, placeholder = "Pesquisar tarefas..." }: SearchTodosProps) {
  return (
    <div className="relative">
      <input
        type="text"
        placeholder={placeholder}
        onChange={(e) => onSearch(e.target.value)}
        className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
      />
      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">🔍</span>
    </div>
  )
}
