import { Pause, Play, RotateCcw } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { TextInput } from '../../components/ui/Field'
import type { PomodoroState } from '../../types/models'

interface PomodoroTimerProps {
  state: PomodoroState
  onStart: () => void
  onPause: () => void
  onReset: () => void
  onSetMinutes: (minutes: number) => void
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
}

export function PomodoroTimer({ state, onStart, onPause, onReset, onSetMinutes }: PomodoroTimerProps) {
  return (
    <Card title="Pomodoro" subtitle={`${state.completedSessions} sessions completed`}>
      <div className="mb-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center dark:border-slate-700 dark:bg-slate-950">
        <p className="font-display text-5xl tracking-tight text-slate-900 dark:text-slate-100">{formatTime(state.secondsLeft)}</p>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <Button onClick={state.isRunning ? onPause : onStart} className="gap-2">
          {state.isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {state.isRunning ? 'Pause' : 'Start'}
        </Button>
        <Button onClick={onReset} variant="ghost" className="gap-2">
          <RotateCcw className="h-4 w-4" />
          Reset
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <TextInput
          type="number"
          min={1}
          max={90}
          defaultValue={Math.floor(state.durationSeconds / 60)}
          onBlur={(event) => onSetMinutes(Number(event.target.value || 25))}
        />
        <p className="text-xs text-slate-500 dark:text-slate-400">Duration in minutes</p>
      </div>
    </Card>
  )
}
