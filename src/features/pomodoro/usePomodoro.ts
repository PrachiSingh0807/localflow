import { useEffect } from 'react'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import type { PomodoroState } from '../../types/models'
import { todayKey } from '../../utils/date'

const DEFAULT_STATE: PomodoroState = {
  durationSeconds: 25 * 60,
  secondsLeft: 25 * 60,
  isRunning: false,
  completedSessions: 0,
  sessionHistory: [],
}

export function usePomodoro() {
  const [state, setState] = useLocalStorage<PomodoroState>('localflow.pomodoro', DEFAULT_STATE)

  useEffect(() => {
    if (!state.isRunning) return

    const interval = window.setInterval(() => {
      setState((current) => {
        if (current.secondsLeft <= 1) {
          return {
            ...current,
            isRunning: false,
            secondsLeft: current.durationSeconds,
            completedSessions: current.completedSessions + 1,
            sessionHistory: [...current.sessionHistory, todayKey()],
          }
        }

        return {
          ...current,
          secondsLeft: current.secondsLeft - 1,
        }
      })
    }, 1000)

    return () => window.clearInterval(interval)
  }, [setState, state.isRunning])

  return {
    state,
    start: () => setState((current) => ({ ...current, isRunning: true })),
    pause: () => setState((current) => ({ ...current, isRunning: false })),
    reset: () =>
      setState((current) => ({
        ...current,
        isRunning: false,
        secondsLeft: current.durationSeconds,
      })),
    setMinutes: (minutes: number) => {
      const durationSeconds = Math.max(1, minutes) * 60
      setState((current) => ({
        ...current,
        durationSeconds,
        secondsLeft: durationSeconds,
        isRunning: false,
      }))
    },
  }
}
