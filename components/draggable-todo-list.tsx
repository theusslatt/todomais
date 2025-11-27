"use client"

import type React from "react"

import type { Todo } from "@/hooks/use-todos"
import { TodoCard } from "./todo-card"
import { useState } from "react"

interface DraggableTodoListProps {
  todos: Todo[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onReorder: (startIndex: number, endIndex: number) => void
  onUpdate: (id: string, updates: Partial<Todo>) => void
  onAddTag: (todoId: string, tag: string) => void
  onRemoveTag: (todoId: string, tag: string) => void
  onAddSubtask: (todoId: string, title: string) => void
  onToggleSubtask: (todoId: string, subtaskId: string) => void
  onDeleteSubtask: (todoId: string, subtaskId: string) => void
  onOpenDetails: (todo: Todo) => void
}

export function DraggableTodoList({
  todos,
  onToggle,
  onDelete,
  onReorder,
  onUpdate,
  onAddTag,
  onRemoveTag,
  onAddSubtask,
  onToggleSubtask,
  onDeleteSubtask,
  onOpenDetails,
}: DraggableTodoListProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)

  const handleDragStart = (index: number) => {
    setDraggedIndex(index)
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    setDragOverIndex(index)
  }

  const handleDragLeave = () => {
    setDragOverIndex(null)
  }

  const handleDrop = (e: React.DragEvent, endIndex: number) => {
    e.preventDefault()
    if (draggedIndex !== null && draggedIndex !== endIndex) {
      onReorder(draggedIndex, endIndex)
    }
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  const handleDragEnd = () => {
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  if (todos.length === 0) {
    return (
      <div className="text-center py-12 bg-card rounded-lg border border-border">
        <p className="text-muted-foreground text-lg">Nenhuma tarefa encontrada.</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {todos.map((todo, index) => (
        <div
          key={todo.id}
          draggable
          onDragStart={() => handleDragStart(index)}
          onDragOver={(e) => handleDragOver(e, index)}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, index)}
          onDragEnd={handleDragEnd}
          className={`transition-all ${dragOverIndex === index ? "opacity-50 scale-95" : ""}`}
        >
          <TodoCard
            {...todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onUpdate={(id, updates) => onUpdate(id, updates)}
            onAddTag={(tag) => onAddTag(todo.id, tag)}
            onRemoveTag={(tag) => onRemoveTag(todo.id, tag)}
            onAddSubtask={(title) => onAddSubtask(todo.id, title)}
            onToggleSubtask={(subtaskId) => onToggleSubtask(todo.id, subtaskId)}
            onDeleteSubtask={(subtaskId) => onDeleteSubtask(todo.id, subtaskId)}
            onOpenDetails={() => onOpenDetails(todo)}
            isDragging={draggedIndex === index}
          />
        </div>
      ))}
    </div>
  )
}
