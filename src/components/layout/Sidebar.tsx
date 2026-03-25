import { ChartColumn, Clock3, ListTodo, MoonStar, NotebookPen, Repeat, SunMedium } from 'lucide-react'
import { cn } from '../../utils/cn'
import type { Theme } from '../../hooks/useTheme'

export type SectionId = 'tasks' | 'habits' | 'pomodoro' | 'notes' | 'analytics'

interface SidebarProps {
  activeSection: SectionId
  onSelectSection: (section: SectionId) => void
  theme: Theme
  onToggleTheme: () => void
}

const sections: Array<{ id: SectionId; title: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'tasks', title: 'Tasks', icon: ListTodo },
  { id: 'habits', title: 'Habits', icon: Repeat },
  { id: 'pomodoro', title: 'Pomodoro', icon: Clock3 },
  { id: 'notes', title: 'Notes', icon: NotebookPen },
  { id: 'analytics', title: 'Analytics', icon: ChartColumn },
]

export function Sidebar({ activeSection, onSelectSection, theme, onToggleTheme }: SidebarProps) {
  return (
    <aside className="w-full rounded-3xl border border-slate-200 bg-white/90 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 lg:sticky lg:top-6 lg:h-fit lg:w-72">
      <div className="mb-5 border-b border-slate-100 pb-4 dark:border-slate-800">
        <h1 className="font-display text-2xl text-slate-900 dark:text-slate-100">LocalFlow</h1>
        <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Offline productivity workspace</p>
      </div>

      <nav className="grid gap-2 md:grid-cols-2 lg:grid-cols-1">
        {sections.map((section) => {
          const Icon = section.icon
          const isActive = section.id === activeSection

          return (
            <button
              key={section.id}
              onClick={() => onSelectSection(section.id)}
              className={cn(
                'flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm font-medium transition',
                isActive
                  ? 'border-cyan-300/70 bg-cyan-200/50 text-slate-900 dark:bg-cyan-300/20 dark:text-cyan-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800',
              )}
            >
              <Icon className="h-4 w-4" />
              {section.title}
            </button>
          )
        })}
      </nav>

      <button
        onClick={onToggleTheme}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
      >
        {theme === 'light' ? <MoonStar className="h-4 w-4" /> : <SunMedium className="h-4 w-4" />}
        {theme === 'light' ? 'Switch to dark' : 'Switch to light'}
      </button>
    </aside>
  )
}
