"use client"

import type { Todo } from "@/hooks/use-todos"
import { useState } from "react"

interface SubtasksSectionProps {
  todo: Todo
  onAddSubtask: (title: string) => void
  onToggleSubtask: (subtaskId: string) => void
  onDeleteSubtask: (subtaskId: string) => void
}

export function SubtasksSection({ todo, onAddSubtask, onToggleSubtask, onDeleteSubtask }: SubtasksSectionProps) {
  const [newSubtask, setNewSubtask] = useState("")

  const handleAdd = () => {
    if (newSubtask.trim()) {
      onAddSubtask(newSubtask.trim())
      setNewSubtask("")
    }
  }

  const completedCount = todo.subtasks.filter((st) => st.completed).length

  if (todo.subtasks.length === 0 && !newSubtask) {
    return null
  }

  return (
    <div className="mt-4 pt-4 border-t border-border">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-semibold text-foreground flex items-center gap-2">
          <span>✓</span> Subtarefas ({completedCount}/{todo.subtasks.length})
        </p>
      </div>

      <div className="space-y-2 mb-3">
        {todo.subtasks.map((subtask) => (
          <div
            key={subtask.id}
            className="flex items-center gap-3 p-2 rounded-lg bg-muted/50 hover:bg-muted/70 transition"
          >
            <button
              onClick={() => onToggleSubtask(subtask.id)}
              className={`flex-shrink-0 w-5 h-5 rounded border text-xs flex items-center justify-center transition ${
                subtask.completed ? "bg-primary border-primary" : "border-border hover:border-primary"
              }`}
            >
              {subtask.completed && <span>✓</span>}
            </button>
            <span
              className={`flex-1 text-sm ${
                subtask.completed ? "line-through text-muted-foreground" : "text-foreground"
              }`}
            >
              {subtask.title}
            </span>
            <button
              onClick={() => onDeleteSubtask(subtask.id)}
              className="flex-shrink-0 text-muted-foreground hover:text-destructive transition text-lg"
              title="Deletar subtarefa"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={newSubtask}
          onChange={(e) => setNewSubtask(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleAdd()}
          placeholder="Adicionar subtarefa..."
          className="flex-1 px-3 py-2 rounded-lg bg-card border border-border text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          onClick={handleAdd}
          className="px-3 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition"
          title="Adicionar Subtarefa"
        >
          Adicionar
        </button>
      </div>
    </div>
  )
}
