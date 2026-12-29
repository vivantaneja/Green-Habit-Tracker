import { useState, FormEvent } from 'react'

interface SuggestionFormProps {
  onSubmit: (text: string) => void
  placeholder?: string
}

export function SuggestionForm({ onSubmit, placeholder = 'Suggest a new habit or option...' }: SuggestionFormProps) {
  const [text, setText] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = text.trim()
    if (trimmed) {
      onSubmit(trimmed)
      setText('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
        aria-label="New suggestion"
        className="min-w-0 sm:flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-base placeholder:text-slate-600 focus:border-primary-500"
      />
      <button
        type="submit"
        className="rounded-lg bg-primary-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-800 transition-colors"
      >
        Submit
      </button>
    </form>
  )
}
