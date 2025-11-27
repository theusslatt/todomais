"use client"

import { useState, useEffect, useCallback, useMemo } from "react"

export interface Subtask {
  id: string
  title: string
  completed: boolean
}

export interface Todo {
  id: string
  title: string
  description?: string
  category: string
  priority: "Alta" | "Média" | "Baixa"
  completed: boolean
  createdAt: number
  dueDate?: number // timestamp
  completedAt?: number // timestamp
  tags: string[]
  subtasks: Subtask[]
  recurrence?: "daily" | "weekly" | "monthly" | null
  lastRecurrenceDate?: number
  order: number // para drag & drop
}

export interface AdvancedStats {
  total: number
  completed: number
  active: number
  completedToday: number
  completedThisWeek: number
  overdueCount: number
  completionRate: number
  averageCompletionTime: number
}

const STORAGE_KEY = "todos_v2"

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [mounted, setMounted] = useState(false)

  // Carregar tarefas do localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      let parsedTodos = saved ? JSON.parse(saved) : []

      // Migração: adicionar campos novos se não existirem
      parsedTodos = parsedTodos.map((todo: any, index: number) => ({
        ...todo,
        description: todo.description || "",
        tags: todo.tags || [],
        subtasks: todo.subtasks || [],
        recurrence: todo.recurrence || null,
        order: todo.order ?? index,
      }))

      setTodos(parsedTodos)
    } catch {
      console.error("Erro ao carregar tarefas")
    }
    setMounted(true)
  }, [])

  // Salvar tarefas no localStorage
  useEffect(() => {
    if (mounted) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    }
  }, [todos, mounted])

  useEffect(() => {
    if (!mounted) return

    const interval = setInterval(() => {
      setTodos((prev) => {
        let updated = [...prev]
        const now = Date.now()

        // Processar recorrências
        updated = updated.map((todo) => {
          if (todo.recurrence && todo.completed && todo.lastRecurrenceDate) {
            const dayInMs = 24 * 60 * 60 * 1000
            const weekInMs = 7 * dayInMs
            const monthInMs = 30 * dayInMs

            let shouldRecur = false
            switch (todo.recurrence) {
              case "daily":
                shouldRecur = now - todo.lastRecurrenceDate >= dayInMs
                break
              case "weekly":
                shouldRecur = now - todo.lastRecurrenceDate >= weekInMs
                break
              case "monthly":
                shouldRecur = now - todo.lastRecurrenceDate >= monthInMs
                break
            }

            if (shouldRecur) {
              return {
                ...todo,
                completed: false,
                completedAt: undefined,
                lastRecurrenceDate: now,
              }
            }
          }
          return todo
        })

        return updated
      })
    }, 60000) // Verificar a cada minuto

    return () => clearInterval(interval)
  }, [mounted])

  const addTodo = useCallback(
    (data: Omit<Todo, "id" | "completed" | "createdAt" | "order" | "completedAt" | "lastRecurrenceDate">) => {
      const newTodo: Todo = {
        id: Date.now().toString(),
        ...data,
        completed: false,
        createdAt: Date.now(),
        order: 0,
      }
      setTodos((prev) => [newTodo, ...prev.map((t, i) => ({ ...t, order: i + 1 }))])
      return newTodo
    },
    [],
  )

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)))
  }, [])

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }, [])

  const updateTodo = useCallback((id: string, updates: Partial<Todo>) => {
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, ...updates } : todo)))
  }, [])

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((t) => !t.completed))
  }, [])

  const reorderTodos = useCallback((startIndex: number, endIndex: number) => {
    setTodos((prev) => {
      const result = Array.from(prev)
      const [removed] = result.splice(startIndex, 1)
      result.splice(endIndex, 0, removed)
      return result.map((t, i) => ({ ...t, order: i }))
    })
  }, [])

  const addTag = useCallback((todoId: string, tag: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === todoId && !todo.tags.includes(tag) ? { ...todo, tags: [...todo.tags, tag] } : todo,
      ),
    )
  }, [])

  const removeTag = useCallback((todoId: string, tag: string) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === todoId ? { ...todo, tags: todo.tags.filter((t) => t !== tag) } : todo)),
    )
  }, [])

  const addSubtask = useCallback((todoId: string, title: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === todoId
          ? {
              ...todo,
              subtasks: [...todo.subtasks, { id: Date.now().toString(), title, completed: false }],
            }
          : todo,
      ),
    )
  }, [])

  const toggleSubtask = useCallback((todoId: string, subtaskId: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === todoId
          ? {
              ...todo,
              subtasks: todo.subtasks.map((st) => (st.id === subtaskId ? { ...st, completed: !st.completed } : st)),
            }
          : todo,
      ),
    )
  }, [])

  const deleteSubtask = useCallback((todoId: string, subtaskId: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === todoId
          ? {
              ...todo,
              subtasks: todo.subtasks.filter((st) => st.id !== subtaskId),
            }
          : todo,
      ),
    )
  }, [])

  const advancedStats = useMemo((): AdvancedStats => {
    const now = Date.now()
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const todayMs = today.getTime()

    const completedToday = todos.filter((t) => t.completedAt && t.completedAt >= todayMs).length
    const completedThisWeek = todos.filter((t) => {
      if (!t.completedAt) return false
      const daysDiff = (now - t.completedAt) / (24 * 60 * 60 * 1000)
      return daysDiff <= 7
    }).length
    const overdueCount = todos.filter((t) => !t.completed && t.dueDate && t.dueDate < now).length

    const completedTodos = todos.filter((t) => t.completed)
    let totalCompletionTime = 0
    completedTodos.forEach((t) => {
      if (t.completedAt && t.createdAt) {
        totalCompletionTime += t.completedAt - t.createdAt
      }
    })

    return {
      total: todos.length,
      completed: todos.filter((t) => t.completed).length,
      active: todos.filter((t) => !t.completed).length,
      completedToday,
      completedThisWeek,
      overdueCount,
      completionRate: todos.length > 0 ? Math.round((todos.filter((t) => t.completed).length / todos.length) * 100) : 0,
      averageCompletionTime: completedTodos.length > 0 ? Math.round(totalCompletionTime / completedTodos.length) : 0,
    }
  }, [todos])

  return {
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
    stats: advancedStats, // Retornar estatísticas avançadas
  }
}
