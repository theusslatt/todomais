"use client"

import { useState } from "react"
import type { Todo } from "@/hooks/use-todos"

interface TodoDetailsModalProps {
  todo: Todo
  isOpen: boolean
  onClose: () => void
  onUpdate: (todo: Partial<Todo>) => void
  onAddTag: (tag: string) => void
  onRemoveTag: (tag: string) => void
}

export function TodoDetailsModal({ todo, isOpen, onClose, onUpdate, onAddTag, onRemoveTag }: TodoDetailsModalProps) {
  const [newTag, setNewTag] = useState("")
  const [description, setDescription] = useState(todo.description || "")

  if (!isOpen) return null

  const handleSaveDescription = () => {
    onUpdate({ description })
  }

  const handleAddTag = () => {
    if (newTag.trim()) {
      onAddTag(newTag.trim())
      setNewTag("")
    }
  }

  const formatDate = (timestamp?: number) => {
    if (!timestamp) return "Sem data"
    return new Date(timestamp).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
  }

  const isOverdue = todo.dueDate && todo.dueDate < Date.now() && !todo.completed

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
      <div className="bg-background border border-border rounded-lg shadow-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-bold text-foreground">{todo.title}</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Criado em {new Date(todo.createdAt).toLocaleDateString("pt-BR")}
            </p>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition text-2xl">
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Descrição</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              onBlur={handleSaveDescription}
              placeholder="Adicione detalhes sobre esta tarefa..."
              className="w-full px-3 py-2 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              rows={4}
            />
          </div>

          {/* Due Date */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
              <span>📅</span>
              Data de Vencimento
            </label>
            <input
              type="date"
              value={todo.dueDate ? new Date(todo.dueDate).toISOString().split("T")[0] : ""}
              onChange={(e) => {
                const date = e.target.value ? new Date(e.target.value).getTime() : undefined
                onUpdate({ dueDate: date })
              }}
              className="w-full px-3 py-2 rounded-lg bg-card border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {isOverdue && <p className="text-sm text-red-500 mt-1">Esta tarefa está vencida!</p>}
          </div>

          {/* Tags */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
              <span>🏷️</span>
              Tags Customizadas
            </label>
            <div className="flex flex-wrap gap-2 mb-3">
              {todo.tags.map((tag) => (
                <div
                  key={tag}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm"
                >
                  {tag}
                  <button onClick={() => onRemoveTag(tag)} className="hover:text-primary/70 transition">
                    ✕
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAddTag()}
                placeholder="Digite uma tag..."
                className="flex-1 px-3 py-2 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                onClick={handleAddTag}
                className="px-3 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition"
              >
                ➕
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 p-4 rounded-lg bg-card border border-border">
            <div>
              <p className="text-xs text-muted-foreground">Prioridade</p>
              <p className="text-sm font-semibold text-foreground">{todo.priority}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Categoria</p>
              <p className="text-sm font-semibold text-foreground">{todo.category}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Status</p>
              <p className="text-sm font-semibold text-foreground">{todo.completed ? "Concluída" : "Ativa"}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-border p-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-muted text-muted-foreground hover:bg-muted/80 transition"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  )
}
