"use client"

import type React from "react"

import type { Todo } from "@/hooks/use-todos"
import { useState } from "react"
import { TodoCard } from "./todo-card"

interface FocusModeProps {
  isOpen: boolean
  onClose: () => void
  todos: Todo[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onUpdate: (id: string, updates: Partial<Todo>) => void
  onAddTag: (todoId: string, tag: string) => void
  onRemoveTag: (todoId: string, tag: string) => void
  onAddSubtask: (todoId: string, title: string) => void
  onToggleSubtask: (todoId: string, subtaskId: string) => void
  onDeleteSubtask: (todoId: string, subtaskId: string) => void
  onOpenDetails: (todo: Todo) => void
  onReorder: (startIndex: number, endIndex: number) => void
}

export function FocusMode({
  isOpen,
  onClose,
  todos,
  onToggle,
  onDelete,
  onUpdate,
  onAddTag,
  onRemoveTag,
  onAddSubtask,
  onToggleSubtask,
  onDeleteSubtask,
  onOpenDetails,
  onReorder,
}: FocusModeProps) {
  const activeTodos = todos.filter((t) => !t.completed)
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)

  if (!isOpen) return null

  const handleDragStart = (index: number) => {
    setDraggedIndex(index)
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    setDragOverIndex(index)
  }

  const handleDrop = (e: React.DragEvent, endIndex: number) => {
    e.preventDefault()
    if (draggedIndex !== null && draggedIndex !== endIndex) {
      onReorder(draggedIndex, endIndex)
    }
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col">
      <div className="flex items-center justify-between p-6 border-b border-border">
        <div>
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <span>🎯</span> Modo de Foco
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            {activeTodos.length} tarefa{activeTodos.length !== 1 ? "s" : ""} ativa{activeTodos.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-muted rounded-lg transition text-2xl" title="Fechar">
          ⛶
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-2xl mx-auto space-y-3">
          {activeTodos.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-lg text-muted-foreground">Nenhuma tarefa ativa. Parabéns!</p>
            </div>
          ) : (
            activeTodos.map((todo, index) => (
              <div
                key={todo.id}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDrop={(e) => handleDrop(e, index)}
                className={`transition-all ${dragOverIndex === index ? "opacity-50 scale-95" : ""}`}
              >
                <TodoCard
                  {...todo}
                  onToggle={onToggle}
                  onDelete={onDelete}
                  onUpdate={onUpdate}
                  onAddTag={(tag) => onAddTag(todo.id, tag)}
                  onRemoveTag={(tag) => onRemoveTag(todo.id, tag)}
                  onAddSubtask={(title) => onAddSubtask(todo.id, title)}
                  onToggleSubtask={(subtaskId) => onToggleSubtask(todo.id, subtaskId)}
                  onDeleteSubtask={(subtaskId) => onDeleteSubtask(todo.id, subtaskId)}
                  onOpenDetails={() => onOpenDetails(todo)}
                  isDragging={draggedIndex === index}
                />
              </div>
            ))
          )}
        </div>
      </div>

      <div className="border-t border-border p-6">
        <button
          onClick={onClose}
          className="w-full px-4 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition"
        >
          Sair do Modo de Foco
        </button>
      </div>
    </div>
  )
}
