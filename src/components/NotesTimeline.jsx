import { useState } from 'react'
import { formatDate, today } from '../utils/applications.js'
import Button from './Button.jsx'
import FormInput from './FormInput.jsx'
import Icon from './Icon.jsx'

export default function NotesTimeline({ notes, onAdd, onDelete }) {
  const [date, setDate] = useState(today)
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  // Copy before sorting: props must not be changed
  const sorted = [...notes].sort((a, b) => b.date.localeCompare(a.date))

  function handleSubmit(event) {
    event.preventDefault()
    if (!date || !text.trim()) {
      setError('Add both a date and a note.')
      return
    }
    onAdd({ date, text: text.trim() })
    setText('')
    setError('')
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="grid gap-3 sm:grid-cols-[10rem_1fr]">
        <FormInput label="Date" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        <FormInput
          label="Note"
          placeholder="e.g. HR called to schedule a round"
          value={text}
          error={error}
          onChange={(event) => {
            setText(event.target.value)
            setError('')
          }}
        />
        <Button type="submit" className="justify-self-end sm:col-span-2">
          Add note
        </Button>
      </form>

      {sorted.length === 0 ? (
        <p className="mt-4 text-sm text-stone-500 dark:text-stone-400">
          No notes yet. Record calls, emails and interview rounds here.
        </p>
      ) : (
        <ol className="mt-6 space-y-5 border-l border-stone-300 pl-5 dark:border-stone-700">
          {sorted.map((note) => (
            <li key={note.id} className="relative">
              <span className="absolute top-1.5 -left-[1.6rem] size-2.5 rounded-full bg-brand-600 dark:bg-brand-300" />
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <time dateTime={note.date} className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                    {formatDate(note.date)}
                  </time>
                  <p className="text-sm break-words">{note.text}</p>
                </div>
                <Button variant="ghost" size="sm" aria-label={`Delete note: ${note.text}`} onClick={() => onDelete(note.id)}>
                  <Icon name="close" />
                </Button>
              </div>
            </li>
          ))}
        </ol>
      )}
    </>
  )
}
