"use client"

import type React from "react"

import { useState } from "react"
import { RecurrenceSelector } from "./recurrence-selector"

interface AddTodoFormProps {
  onAdd: (todo: {
    title: string
    category: string
    priority: "Alta" | "Média" | "Baixa"
    description?: string
    dueDate?: number
    tags: string[]
    subtasks: { id: string; title: string; completed: boolean }[]
    recurrence?: "daily" | "weekly" | "monthly" | null
  }) => void
}

export function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("")
  const [priority, setPriority] = useState<"Alta" | "Média" | "Baixa">("Média")
  const [description, setDescription] = useState("")
  const [dueDate, setDueDate] = useState("")
  const [recurrence, setRecurrence] = useState<"daily" | "weekly" | "monthly" | null>(null)
  const [isOpen, setIsOpen] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (title.trim()) {
      onAdd({
        title: title.trim(),
        category: category.trim(),
        priority,
        description: description.trim(),
        dueDate: dueDate ? new Date(dueDate).getTime() : undefined,
        tags: [],
        subtasks: [],
        recurrence,
      })
      setTitle("")
      setCategory("")
      setDescription("")
      setDueDate("")
      setPriority("Média")
      setRecurrence(null)
      setIsOpen(false)
    }
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="w-full flex items-center justify-center gap-2 p-4 rounded-lg border-2 border-dashed border-primary/30 hover:border-primary text-primary font-medium transition-all"
      >
        <span className="text-2xl">+</span>
        <span>Adicionar Tarefa</span>
      </button>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 p-4 rounded-lg border border-border bg-card">
      <input
        type="text"
        placeholder="Nome da tarefa..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full px-3 py-2 rounded border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
        autoFocus
      />

      <textarea
        placeholder="Descrição (opcional)..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full px-3 py-2 rounded border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
        rows={2}
      />

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Categoria (ex: Trabalho)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="flex-1 px-3 py-2 rounded border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as any)}
          className="px-3 py-2 rounded border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
        >
          <option value="Baixa">Baixa</option>
          <option value="Média">Média</option>
          <option value="Alta">Alta</option>
        </select>
      </div>

      <div className="flex gap-2">
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="flex-1 px-3 py-2 rounded border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
        />

        <RecurrenceSelector value={recurrence} onChange={setRecurrence} />
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          className="flex-1 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
        >
          Adicionar
        </button>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors"
        >
          Cancelar
        </button>
      </div>
    </form>
  )
}
