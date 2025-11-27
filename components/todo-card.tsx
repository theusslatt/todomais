"use client"

import type { Todo } from "@/hooks/use-todos"

interface TodoCardProps extends Todo {
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onUpdate: (id: string, updates: Partial<Todo>) => void
  onAddTag: (tag: string) => void
  onRemoveTag: (tag: string) => void
  onAddSubtask: (title: string) => void
  onToggleSubtask: (subtaskId: string) => void
  onDeleteSubtask: (subtaskId: string) => void
  onOpenDetails: () => void
  isDragging?: boolean
}

export function TodoCard({
  id,
  title,
  category,
  priority,
  completed,
  dueDate,
  subtasks,
  onToggle,
  onDelete,
  onOpenDetails,
  isDragging,
}: TodoCardProps) {
  const priorityColor = {
    Alta: "bg-destructive/10 text-destructive",
    Média: "bg-primary/10 text-primary",
    Baixa: "bg-muted text-muted-foreground",
  }

  const formatDate = (timestamp?: number) => {
    if (!timestamp) return ""
    const date = new Date(timestamp)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    if (date.toDateString() === today.toDateString()) return "Hoje"
    if (date.toDateString() === tomorrow.toDateString()) return "Amanhã"
    return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })
  }

  const isOverdue = dueDate && dueDate < Date.now() && !completed
  const completedSubtasks = subtasks.filter((st) => st.completed).length

  return (
    <div
      className={`group rounded-lg border transition-all p-3 ${
        isDragging
          ? "opacity-50 bg-primary/10 border-primary"
          : completed
            ? "bg-muted/50 border-muted"
            : "bg-card border-border hover:border-primary/50"
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(id)}
          className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded border-2 transition-all flex items-center justify-center text-xs ${
            completed ? "bg-primary border-primary" : "border-border hover:border-primary"
          }`}
        >
          {completed && <span className="text-primary-foreground">✓</span>}
        </button>

        <div className="flex-1 min-w-0">
          <p
            className={`font-medium text-sm transition-all cursor-pointer ${
              completed ? "line-through text-muted-foreground" : "text-foreground"
            }`}
            onClick={onOpenDetails}
          >
            {title}
          </p>

          <div className="flex gap-1.5 mt-1.5 flex-wrap">
            {priority && <span className={`text-xs px-1.5 py-0.5 rounded ${priorityColor[priority]}`}>{priority}</span>}
            {category && <span className="text-xs px-1.5 py-0.5 rounded bg-primary/10 text-primary">{category}</span>}
            {dueDate && (
              <span
                className={`text-xs px-1.5 py-0.5 rounded ${isOverdue ? "bg-destructive/10 text-destructive" : "bg-secondary/10 text-secondary"}`}
              >
                {formatDate(dueDate)}
              </span>
            )}
            {subtasks.length > 0 && (
              <span className="text-xs px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-500">
                {completedSubtasks}/{subtasks.length}
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => onDelete(id)}
          className="flex-shrink-0 p-1 text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100"
          title="Deletar tarefa"
        >
          <span className="text-base">🗑️</span>
        </button>
      </div>
    </div>
  )
}
