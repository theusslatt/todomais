"use client"

import { useState, useEffect } from "react"

interface PomodoroTimerProps {
  isOpen: boolean
  onClose: () => void
  onSessionComplete?: (sessionsCompleted: number) => void
}

export function PomodoroTimer({ isOpen, onClose, onSessionComplete }: PomodoroTimerProps) {
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [sessionsCompleted, setSessionsCompleted] = useState(0)
  const [isBreak, setIsBreak] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("pomodoro_sessions")
    if (saved) setSessionsCompleted(Number.parseInt(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem("pomodoro_sessions", sessionsCompleted.toString())
    onSessionComplete?.(sessionsCompleted)
  }, [sessionsCompleted, onSessionComplete])

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0 && isRunning) {
      // Tocar som e alternar para pausa/quebra
      const audio = new Audio(
        "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBg==",
      )
      audio.play().catch(() => {})

      if (isBreak) {
        setSessionsCompleted((prev) => prev + 1)
        setIsBreak(false)
        setTimeLeft(25 * 60)
      } else {
        setIsBreak(true)
        setTimeLeft(5 * 60)
      }
    }

    return () => clearInterval(interval)
  }, [isRunning, timeLeft, isBreak])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const handleReset = () => {
    setIsRunning(false)
    setTimeLeft(isBreak ? 5 * 60 : 25 * 60)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
      <div className="bg-background border border-border rounded-lg shadow-lg p-8 text-center max-w-sm w-full mx-4">
        <h2 className="text-2xl font-bold text-foreground mb-2">{isBreak ? "Pausa" : "Pomodoro"}</h2>
        <p className="text-muted-foreground text-sm mb-6">Sessões completadas: {sessionsCompleted}</p>

        <div className="bg-gradient-to-br from-primary/20 to-primary/10 rounded-full p-8 mb-8">
          <div className="text-5xl font-bold text-primary font-mono">
            {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
          </div>
        </div>

        <div className="flex gap-3 justify-center mb-6">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition"
          >
            {isRunning ? "Pausar" : "Iniciar"}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-muted text-muted-foreground hover:bg-muted/80 transition"
          >
            Reiniciar
          </button>
        </div>

        <button
          onClick={onClose}
          className="w-full px-4 py-2 rounded-lg bg-muted/50 text-muted-foreground hover:bg-muted/70 transition"
        >
          Fechar
        </button>
      </div>
    </div>
  )
}
