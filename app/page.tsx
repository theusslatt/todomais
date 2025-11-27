"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { AddTodoForm } from "@/components/add-todo-form"
import { DraggableTodoList } from "@/components/draggable-todo-list"
import { TodoDetailsModal } from "@/components/todo-details-modal"
import { PomodoroTimer } from "@/components/pomodoro-timer"
import { FocusMode } from "@/components/focus-mode"
import { NotificationsBadge } from "@/components/notifications-badge"
import { SearchTodos } from "@/components/search-todos"
import { useTodos, type Todo } from "@/hooks/use-todos"

type FilterType = "all" | "active" | "completed"

export default function Page() {
  const {
    todos,
    mounted,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    clearCompleted,
    reorderTodos,
    addTag,
    removeTag,
    addSubtask,
    toggleSubtask,
    deleteSubtask,
    stats,
  } = useTodos()

  const [filter, setFilter] = useState<FilterType>("active")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [showPomodoro, setShowPomodoro] = useState(false)
  const [showFocusMode, setShowFocusMode] = useState(false)

  // Filtrar tarefas
  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      if (filter === "active" && todo.completed) return false
      if (filter === "completed" && !todo.completed) return false

      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        return (
          todo.title.toLowerCase().includes(query) ||
          todo.description?.toLowerCase().includes(query) ||
          todo.category.toLowerCase().includes(query) ||
          todo.tags.some((tag) => tag.toLowerCase().includes(query))
        )
      }

      return true
    })
  }, [todos, filter, searchQuery])

  const completedCount = todos.filter((t) => t.completed).length

  if (!mounted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-primary/20 animate-pulse mx-auto mb-4" />
          <p className="text-muted-foreground">Carregando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-3xl mx-auto px-4 py-6 space-y-6">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <NotificationsBadge stats={stats} />
          <div className="flex gap-2">
            <button
              onClick={() => setShowPomodoro(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-card border border-border hover:border-primary text-foreground transition text-sm"
              title="Pomodoro Timer"
            >
              <span className="text-lg">⏱️</span>
              <span>Pomodoro</span>
            </button>
            <button
              onClick={() => setShowFocusMode(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-card border border-border hover:border-primary text-foreground transition text-sm"
              title="Modo Foco"
            >
              <span className="text-lg">🎯</span>
              <span>Foco</span>
            </button>
          </div>
        </div>

        <div className="flex justify-center gap-6 text-center">
          <div>
            <p className="text-2xl font-bold text-foreground">{stats.active}</p>
            <p className="text-xs text-muted-foreground">Ativas</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-primary">{stats.completed}</p>
            <p className="text-xs text-muted-foreground">Concluídas</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">{stats.total}</p>
            <p className="text-xs text-muted-foreground">Total</p>
          </div>
        </div>

        <div className="space-y-3">
          <SearchTodos onSearch={setSearchQuery} />
          <AddTodoForm
            onAdd={(data) => {
              addTodo({
                title: data.title,
                category: data.category,
                priority: data.priority,
                description: data.description,
                dueDate: data.dueDate,
                tags: data.tags,
                subtasks: data.subtasks,
                recurrence: data.recurrence,
              })
            }}
          />
        </div>

        <div className="flex gap-2 justify-center">
          {(["active", "completed", "all"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                filter === f ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {f === "active" && `Ativas`}
              {f === "completed" && `Concluídas`}
              {f === "all" && `Todas`}
            </button>
          ))}
        </div>

        <DraggableTodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onReorder={reorderTodos}
          onUpdate={updateTodo}
          onAddTag={(todoId, tag) => addTag(todoId, tag)}
          onRemoveTag={(todoId, tag) => removeTag(todoId, tag)}
          onAddSubtask={(todoId, title) => addSubtask(todoId, title)}
          onToggleSubtask={(todoId, subtaskId) => toggleSubtask(todoId, subtaskId)}
          onDeleteSubtask={(todoId, subtaskId) => deleteSubtask(todoId, subtaskId)}
          onOpenDetails={(todo) => {
            setSelectedTodo(todo)
            setShowDetailsModal(true)
          }}
        />

        {completedCount > 0 && (
          <button
            onClick={clearCompleted}
            className="w-full px-3 py-2 rounded-lg bg-muted text-muted-foreground hover:bg-muted/80 transition text-sm"
          >
            Limpar {completedCount} concluída{completedCount !== 1 ? "s" : ""}
          </button>
        )}

        {filteredTodos.length === 0 && todos.length > 0 && (
          <p className="text-center text-sm text-muted-foreground py-8">Nenhuma tarefa encontrada</p>
        )}
        {todos.length === 0 && (
          <p className="text-center text-sm text-muted-foreground py-8">Comece adicionando uma tarefa</p>
        )}
      </main>

      {/* Modals */}
      {selectedTodo && (
        <TodoDetailsModal
          todo={selectedTodo}
          isOpen={showDetailsModal}
          onClose={() => {
            setShowDetailsModal(false)
            setSelectedTodo(null)
          }}
          onUpdate={(updates) => updateTodo(selectedTodo.id, updates)}
          onAddTag={(tag) => addTag(selectedTodo.id, tag)}
          onRemoveTag={(tag) => removeTag(selectedTodo.id, tag)}
        />
      )}

      <PomodoroTimer isOpen={showPomodoro} onClose={() => setShowPomodoro(false)} />
      <FocusMode
        isOpen={showFocusMode}
        onClose={() => setShowFocusMode(false)}
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onUpdate={updateTodo}
        onAddTag={addTag}
        onRemoveTag={removeTag}
        onAddSubtask={addSubtask}
        onToggleSubtask={toggleSubtask}
        onDeleteSubtask={deleteSubtask}
        onOpenDetails={(todo) => {
          setSelectedTodo(todo)
          setShowDetailsModal(true)
        }}
        onReorder={reorderTodos}
      />
    </div>
  )
}
