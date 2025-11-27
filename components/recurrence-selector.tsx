"use client"

import { useState } from "react"

interface RecurrenceSelectorProps {
  value: "daily" | "weekly" | "monthly" | null
  onChange: (value: "daily" | "weekly" | "monthly" | null) => void
}

export function RecurrenceSelector({ value, onChange }: RecurrenceSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)

  const options = [
    { value: null as const, label: "Sem recorrência", emoji: "⭕" },
    { value: "daily" as const, label: "Diariamente", emoji: "🔄" },
    { value: "weekly" as const, label: "Semanalmente", emoji: "📅" },
    { value: "monthly" as const, label: "Mensalmente", emoji: "📆" },
  ]

  const currentLabel = options.find((opt) => opt.value === value)?.label || "Sem recorrência"

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-left text-sm flex items-center justify-between hover:border-primary transition"
      >
        <span>{currentLabel}</span>
        <span>🔄</span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-10">
          {options.map((option) => (
            <button
              key={option.value || "none"}
              onClick={() => {
                onChange(option.value)
                setIsOpen(false)
              }}
              className={`w-full px-3 py-2 text-sm text-left transition flex items-center gap-2 ${
                value === option.value ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"
              }`}
            >
              <span>{option.emoji}</span>
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
