import { Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { TextArea, TextInput } from '../../components/ui/Field'
import type { Note } from '../../types/models'

interface NotesSectionProps {
  notes: Note[]
  onAddNote: (title: string, content: string) => void
  onDeleteNote: (id: string) => void
}

export function NotesSection({ notes, onAddNote, onDeleteNote }: NotesSectionProps) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const submitNote = () => {
    onAddNote(title, content)
    setTitle('')
    setContent('')
  }

  return (
    <Card title="Notes" subtitle="Quick-capture thoughts and snippets">
      <div className="mb-4 space-y-2">
        <TextInput value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Note title" />
        <TextArea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Write your note"
          className="min-h-24"
        />
        <Button onClick={submitNote}>Save note</Button>
      </div>

      <div className="space-y-2">
        {notes.map((note) => (
          <article key={note.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-950">
            <div className="mb-2 flex items-start justify-between gap-2">
              <div>
                <h3 className="font-medium text-slate-800 dark:text-slate-100">{note.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Updated {new Date(note.updatedAt).toLocaleString()}
                </p>
              </div>
              <Button variant="ghost" className="px-2 py-1" onClick={() => onDeleteNote(note.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            <p className="whitespace-pre-wrap text-sm text-slate-700 dark:text-slate-200">{note.content}</p>
          </article>
        ))}
        {notes.length === 0 && <p className="text-sm text-slate-500 dark:text-slate-400">No notes saved yet.</p>}
      </div>
    </Card>
  )
}
