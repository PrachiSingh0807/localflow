import { useMemo } from 'react'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import type { Task } from '../../types/models'
import { todayKey } from '../../utils/date'

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('localflow.tasks', [])

  const addTask = (title: string) => {
    const trimmed = title.trim()
    if (!trimmed) return

    setTasks((current) => [
      {
        id: crypto.randomUUID(),
        title: trimmed,
        completed: false,
        createdAt: new Date().toISOString(),
      },
      ...current,
    ])
  }

  const toggleTask = (id: string) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
              completedAt: !task.completed ? todayKey() : undefined,
            }
          : task,
      ),
    )
  }

  const deleteTask = (id: string) => {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  const summary = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length
    return {
      total: tasks.length,
      completed,
      open: tasks.length - completed,
    }
  }, [tasks])

  return {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    summary,
  }
}
