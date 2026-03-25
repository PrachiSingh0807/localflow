export interface Task {
  id: string
  title: string
  createdAt: string
  completed: boolean
  completedAt?: string
}

export interface Habit {
  id: string
  name: string
  completions: string[]
}

export interface Note {
  id: string
  title: string
  content: string
  updatedAt: string
}

export interface PomodoroState {
  durationSeconds: number
  secondsLeft: number
  isRunning: boolean
  completedSessions: number
  sessionHistory: string[]
}

export interface WeeklyAnalyticsPoint {
  day: string
  tasksDone: number
  habitsDone: number
  focusSessions: number
}
