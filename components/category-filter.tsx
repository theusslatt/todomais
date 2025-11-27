"use client"

interface CategoryFilterProps {
  categories: string[]
  selected: string[]
  onToggle: (category: string) => void
}

export function CategoryFilter({ categories, selected, onToggle }: CategoryFilterProps) {
  if (categories.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onToggle(category)}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
            selected.includes(category)
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          }`}
        >
          {category || "Sem categoria"}
        </button>
      ))}
    </div>
  )
}
