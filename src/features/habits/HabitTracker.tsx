import { Flame, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { TextInput } from '../../components/ui/Field'
import type { Habit } from '../../types/models'
import { todayKey } from '../../utils/date'

interface HabitTrackerProps {
  habits: Habit[]
  onAddHabit: (name: string) => void
  onToggleHabitToday: (id: string) => void
  onRemoveHabit: (id: string) => void
}

function computeStreak(completions: string[]) {
  const completionSet = new Set(completions)
  let streak = 0
  const date = new Date()

  while (completionSet.has(date.toISOString().slice(0, 10))) {
    streak += 1
    date.setDate(date.getDate() - 1)
  }

  return streak
}

export function HabitTracker({ habits, onAddHabit, onToggleHabitToday, onRemoveHabit }: HabitTrackerProps) {
  const [draft, setDraft] = useState('')
  const today = todayKey()

  const completionRate = useMemo(() => {
    if (habits.length === 0) return 0
    const completedToday = habits.filter((habit) => habit.completions.includes(today)).length
    return Math.round((completedToday / habits.length) * 100)
  }, [habits, today])

  return (
    <Card title="Habit Tracker" subtitle={`Today's completion rate: ${completionRate}%`}>
      <div className="mb-4 flex gap-2">
        <TextInput value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Add a habit" />
        <Button
          onClick={() => {
            onAddHabit(draft)
            setDraft('')
          }}
        >
          Add
        </Button>
      </div>

      <div className="space-y-2">
        {habits.map((habit) => {
          const doneToday = habit.completions.includes(today)
          const streak = computeStreak(habit.completions)

          return (
            <article
              key={habit.id}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
            >
              <button onClick={() => onToggleHabitToday(habit.id)} className="text-left">
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{habit.name}</p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-amber-600 dark:text-amber-300">
                  <Flame className="h-3.5 w-3.5" />
                  {streak} day streak
                </p>
              </button>

              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full px-2 py-1 text-xs ${
                    doneToday
                      ? 'bg-emerald-200 text-emerald-900 dark:bg-emerald-300/30 dark:text-emerald-200'
                      : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                  }`}
                >
                  {doneToday ? 'Done' : 'Pending'}
                </span>
                <Button variant="ghost" className="px-2 py-1" onClick={() => onRemoveHabit(habit.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </article>
          )
        })}
      </div>
    </Card>
  )
}
