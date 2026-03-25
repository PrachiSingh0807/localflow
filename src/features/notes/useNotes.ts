import { useLocalStorage } from '../../hooks/useLocalStorage'
import type { Note } from '../../types/models'

export function useNotes() {
  const [notes, setNotes] = useLocalStorage<Note[]>('localflow.notes', [])

  const addNote = (title: string, content: string) => {
    const normalizedTitle = title.trim() || 'Untitled note'
    const normalizedContent = content.trim()
    if (!normalizedContent) return

    setNotes((current) => [
      {
        id: crypto.randomUUID(),
        title: normalizedTitle,
        content: normalizedContent,
        updatedAt: new Date().toISOString(),
      },
      ...current,
    ])
  }

  const removeNote = (id: string) => {
    setNotes((current) => current.filter((note) => note.id !== id))
  }

  return {
    notes,
    addNote,
    removeNote,
  }
}
