"use client"

interface ClearCompletedProps {
  count: number
  onClear: () => void
}

export function ClearCompleted({ count, onClear }: ClearCompletedProps) {
  if (count === 0) return null

  return (
    <button
      onClick={onClear}
      className="w-full py-2 text-sm text-muted-foreground hover:text-destructive transition-colors hover:bg-destructive/10 rounded"
    >
      Limpar {count} {count === 1 ? "tarefa" : "tarefas"} concluída{count === 1 ? "" : "s"}
    </button>
  )
}
