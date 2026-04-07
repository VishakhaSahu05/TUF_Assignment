import { useState, useEffect } from 'react'

export default function NotesPanel({ selectedDate }) {
  const [note, setNote] = useState('')
  const [saved, setSaved] = useState(false)

  const storageKey = selectedDate
    ? `note_${selectedDate.toDateString()}`
    : 'note_general'

  useEffect(() => {
    const existing = localStorage.getItem(storageKey)
    setNote(existing || '')
    setSaved(false)
  }, [storageKey])

  const handleSave = () => {
    localStorage.setItem(storageKey, note)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="flex flex-col gap-3 p-5 bg-gray-50 flex-1 border-t border-gray-100">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
          Notes
        </h3>
        {selectedDate && (
          <span className="text-xs text-sky-500 font-medium">
            {selectedDate.toLocaleDateString('default', { day: 'numeric', month: 'short' })}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <div className="w-full h-px bg-gray-300" />
        <div className="w-full h-px bg-gray-300 mt-2" />
        <div className="w-full h-px bg-gray-300 mt-2" />
        <div className="w-full h-px bg-gray-300 mt-2" />
      </div>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder={selectedDate ? `Add a note for ${selectedDate.toDateString()}...` : 'Select a date to add a note...'}
        className="w-full resize-none text-sm text-gray-700 bg-transparent outline-none leading-6 min-h-[80px]"
        rows={4}
      />

      <button
        onClick={handleSave}
        className={`self-start px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
          saved
            ? 'bg-green-500 text-white'
            : 'bg-sky-600 text-white hover:bg-sky-700'
        }`}
      >
        {saved ? '✓ Saved!' : 'Save Note'}
      </button>
    </div>
  )
}
