import { Check, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { TextInput } from '../../components/ui/Field'
import type { Task } from '../../types/models'

interface TaskManagerProps {
  tasks: Task[]
  onAddTask: (title: string) => void
  onToggleTask: (id: string) => void
  onDeleteTask: (id: string) => void
}

export function TaskManager({ tasks, onAddTask, onToggleTask, onDeleteTask }: TaskManagerProps) {
  const [draft, setDraft] = useState('')

  const submitTask = () => {
    onAddTask(draft)
    setDraft('')
  }

  return (
    <Card title="Task Manager" subtitle="Capture and complete tasks">
      <div className="mb-4 flex gap-2">
        <TextInput
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Add a new task"
          onKeyDown={(event) => {
            if (event.key === 'Enter') submitTask()
          }}
        />
        <Button onClick={submitTask}>Add</Button>
      </div>

      <div className="space-y-2">
        {tasks.map((task) => (
          <article
            key={task.id}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
          >
            <button onClick={() => onToggleTask(task.id)} className="flex items-center gap-2 text-left">
              <span
                className={`grid h-5 w-5 place-content-center rounded border ${
                  task.completed
                    ? 'border-emerald-400 bg-emerald-300 text-emerald-950'
                    : 'border-slate-300 text-transparent dark:border-slate-600'
                }`}
              >
                <Check className="h-3.5 w-3.5" />
              </span>
              <span className={task.completed ? 'text-slate-400 line-through' : 'text-slate-700 dark:text-slate-200'}>{task.title}</span>
            </button>

            <Button variant="ghost" onClick={() => onDeleteTask(task.id)} className="px-2 py-1">
              <Trash2 className="h-4 w-4" />
            </Button>
          </article>
        ))}
        {tasks.length === 0 && <p className="text-sm text-slate-500 dark:text-slate-400">No tasks yet.</p>}
      </div>
    </Card>
  )
}
