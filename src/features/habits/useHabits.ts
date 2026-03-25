import { useLocalStorage } from '../../hooks/useLocalStorage'
import type { Habit } from '../../types/models'
import { todayKey } from '../../utils/date'

export function useHabits() {
  const [habits, setHabits] = useLocalStorage<Habit[]>('localflow.habits', [
    { id: crypto.randomUUID(), name: 'Deep work 30 min', completions: [] },
    { id: crypto.randomUUID(), name: 'Read 10 pages', completions: [] },
  ])

  const addHabit = (name: string) => {
    const trimmed = name.trim()
    if (!trimmed) return
    setHabits((current) => [...current, { id: crypto.randomUUID(), name: trimmed, completions: [] }])
  }

  const removeHabit = (id: string) => {
    setHabits((current) => current.filter((habit) => habit.id !== id))
  }

  const toggleHabitToday = (id: string) => {
    const today = todayKey()
    setHabits((current) =>
      current.map((habit) => {
        if (habit.id !== id) return habit
        const hasCompleted = habit.completions.includes(today)

        return {
          ...habit,
          completions: hasCompleted
            ? habit.completions.filter((value) => value !== today)
            : [...habit.completions, today],
        }
      }),
    )
  }

  return {
    habits,
    addHabit,
    removeHabit,
    toggleHabitToday,
  }
}
