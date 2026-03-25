import { lazy, Suspense, useMemo } from 'react'
import { Sidebar, type SectionId } from './components/layout/Sidebar'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useTheme } from './hooks/useTheme'
import { TaskManager } from './features/tasks/TaskManager'
import { useTasks } from './features/tasks/useTasks'
import { HabitTracker } from './features/habits/HabitTracker'
import { useHabits } from './features/habits/useHabits'
import { PomodoroTimer } from './features/pomodoro/PomodoroTimer'
import { usePomodoro } from './features/pomodoro/usePomodoro'
import { NotesSection } from './features/notes/NotesSection'
import { useNotes } from './features/notes/useNotes'

const AnalyticsPanel = lazy(() => import('./features/analytics/AnalyticsPanel').then((module) => ({ default: module.AnalyticsPanel })))

function App() {
  const [activeSection, setActiveSection] = useLocalStorage<SectionId>('localflow.active-section', 'tasks')
  const { theme, toggleTheme } = useTheme()

  const tasks = useTasks()
  const habits = useHabits()
  const notes = useNotes()
  const pomodoro = usePomodoro()

  const sectionTitle = useMemo(() => {
    const titleMap: Record<SectionId, string> = {
      tasks: 'Task execution board',
      habits: 'Habit consistency tracker',
      pomodoro: 'Focus time controller',
      notes: 'Quick notes and ideas',
      analytics: 'Weekly performance analytics',
    }

    return titleMap[activeSection]
  }, [activeSection])

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_12%_10%,rgba(148,163,184,0.24),transparent_32%),radial-gradient(circle_at_92%_85%,rgba(15,118,110,0.2),transparent_30%),#f8fafc] text-slate-900 transition dark:bg-[radial-gradient(circle_at_12%_10%,rgba(6,182,212,0.16),transparent_28%),radial-gradient(circle_at_92%_85%,rgba(217,119,6,0.18),transparent_30%),#020617] dark:text-slate-100">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-6 px-4 pb-12 pt-6 md:px-8 lg:flex-row lg:gap-8">
        <Sidebar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main className="w-full rounded-3xl border border-slate-200 bg-white/75 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-950/75 md:p-6">
          <header className="mb-6 border-b border-slate-100 pb-4 dark:border-slate-800">
            <p className="text-xs uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">Local-first productivity</p>
            <h2 className="font-display text-3xl text-slate-900 dark:text-slate-100">{sectionTitle}</h2>
          </header>

          <div className="grid gap-4">
            {activeSection === 'tasks' && (
              <TaskManager
                tasks={tasks.tasks}
                onAddTask={tasks.addTask}
                onToggleTask={tasks.toggleTask}
                onDeleteTask={tasks.deleteTask}
              />
            )}

            {activeSection === 'habits' && (
              <HabitTracker
                habits={habits.habits}
                onAddHabit={habits.addHabit}
                onToggleHabitToday={habits.toggleHabitToday}
                onRemoveHabit={habits.removeHabit}
              />
            )}

            {activeSection === 'pomodoro' && (
              <PomodoroTimer
                state={pomodoro.state}
                onStart={pomodoro.start}
                onPause={pomodoro.pause}
                onReset={pomodoro.reset}
                onSetMinutes={pomodoro.setMinutes}
              />
            )}

            {activeSection === 'notes' && (
              <NotesSection notes={notes.notes} onAddNote={notes.addNote} onDeleteNote={notes.removeNote} />
            )}

            {activeSection === 'analytics' && (
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                    Loading analytics...
                  </div>
                }
              >
                <AnalyticsPanel
                  tasks={tasks.tasks}
                  habits={habits.habits}
                  sessionHistory={pomodoro.state.sessionHistory}
                />
              </Suspense>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
