interface TodoStatsProps {
  todos: Array<{
    completed: boolean
    priority: "Alta" | "Média" | "Baixa"
  }>
}

export function TodoStats({ todos }: TodoStatsProps) {
  const byPriority = {
    Alta: todos.filter((t) => t.priority === "Alta" && !t.completed).length,
    Média: todos.filter((t) => t.priority === "Média" && !t.completed).length,
    Baixa: todos.filter((t) => t.priority === "Baixa" && !t.completed).length,
  }

  return (
    <div className="grid grid-cols-3 gap-2 text-sm">
      <div className="p-2 rounded bg-destructive/10">
        <p className="text-xs text-muted-foreground">Alta prioridade</p>
        <p className="font-semibold text-destructive">{byPriority.Alta}</p>
      </div>
      <div className="p-2 rounded bg-primary/10">
        <p className="text-xs text-muted-foreground">Média prioridade</p>
        <p className="font-semibold text-primary">{byPriority.Média}</p>
      </div>
      <div className="p-2 rounded bg-muted/50">
        <p className="text-xs text-muted-foreground">Baixa prioridade</p>
        <p className="font-semibold text-muted-foreground">{byPriority.Baixa}</p>
      </div>
    </div>
  )
}
