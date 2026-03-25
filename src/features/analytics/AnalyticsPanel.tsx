import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Card } from '../../components/ui/Card'
import type { Habit, Task, WeeklyAnalyticsPoint } from '../../types/models'
import { dayLabel, getLastSevenDayKeys } from '../../utils/date'

interface AnalyticsPanelProps {
  tasks: Task[]
  habits: Habit[]
  sessionHistory: string[]
}

function buildAnalytics(tasks: Task[], habits: Habit[], sessionHistory: string[]): WeeklyAnalyticsPoint[] {
  const days = getLastSevenDayKeys()

  return days.map((dateKey) => ({
    day: dayLabel(dateKey),
    tasksDone: tasks.filter((task) => task.completedAt === dateKey).length,
    habitsDone: habits.filter((habit) => habit.completions.includes(dateKey)).length,
    focusSessions: sessionHistory.filter((day) => day === dateKey).length,
  }))
}

export function AnalyticsPanel({ tasks, habits, sessionHistory }: AnalyticsPanelProps) {
  const data = buildAnalytics(tasks, habits, sessionHistory)

  return (
    <Card title="Weekly Analytics" subtitle="Tasks, habits, and focus sessions for the past 7 days">
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-slate-200 dark:text-slate-700" />
            <XAxis dataKey="day" tickLine={false} axisLine={false} className="text-xs text-slate-500" />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} className="text-xs text-slate-500" />
            <Tooltip />
            <Bar dataKey="tasksDone" fill="#334155" radius={[6, 6, 0, 0]} />
            <Bar dataKey="habitsDone" fill="#14b8a6" radius={[6, 6, 0, 0]} />
            <Bar dataKey="focusSessions" fill="#f59e0b" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
