"use client"

import type { AdvancedStats } from "@/hooks/use-todos"
import { useEffect } from "react"

interface NotificationsBadgeProps {
  stats: AdvancedStats
}

export function NotificationsBadge({ stats }: NotificationsBadgeProps) {
  useEffect(() => {
    if (stats.overdueCount > 0) {
      // Usar Web Notification API se disponível
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("ToDo+ - Tarefas Vencidas", {
          body: `Você tem ${stats.overdueCount} tarefa(s) vencida(s)`,
          tag: "overdue-alert",
        })
      }
    }
  }, [stats.overdueCount])

  if (stats.overdueCount === 0) return null

  return (
    <div className="space-y-2">
      {stats.overdueCount > 0 && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 animate-pulse">
          <span className="text-lg">⚠️</span>
          <div>
            <p className="text-xs font-semibold text-destructive">Notificações</p>
            <p className="text-sm text-destructive font-medium">
              {stats.overdueCount} {stats.overdueCount === 1 ? "tarefa vencida" : "tarefas vencidas"}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
