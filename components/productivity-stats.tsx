"use client"

import type { AdvancedStats } from "@/hooks/use-todos"

interface ProductivityStatsProps {
  stats: AdvancedStats
}

export function ProductivityStats({ stats }: ProductivityStatsProps) {
  const statItems = [
    { emoji: "⚡", titulo: "Completadas Hoje", label: "Hoje", value: stats.completedToday, color: "text-primary" },
    {
      emoji: "📈",
      titulo: "Esta Semana",
      label: "Esta Semana",
      value: stats.completedThisWeek,
      color: "text-blue-500",
    },
    {
      emoji: "🎯",
      titulo: "Taxa de Conclusão",
      label: "Taxa Conclusão",
      value: `${stats.completionRate}%`,
      color: "text-green-500",
    },
    { emoji: "⚠️", titulo: "Tarefas Vencidas", label: "Vencidas", value: stats.overdueCount, color: "text-destructive" },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {statItems.map((item, idx) => (
        <div key={idx} className="p-3 rounded-lg bg-card border border-border">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">{item.emoji}</span>
            <div className="flex flex-col">
              <p className="text-xs font-semibold text-foreground truncate">{item.titulo}</p>
              <p className="text-xs text-muted-foreground truncate">{item.label}</p>
            </div>
          </div>
          <p className="text-xl font-bold text-foreground">{item.value}</p>
        </div>
      ))}
    </div>
  )
}
