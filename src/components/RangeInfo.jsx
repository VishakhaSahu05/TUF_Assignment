export default function RangeInfo({ rangeStart, rangeEnd }) {
  const formatDate = (date) =>
    date.toLocaleDateString('default', { day: 'numeric', month: 'long', year: 'numeric' })

  const getDayCount = () => {
    if (!rangeStart || !rangeEnd) return null
    const diff = Math.abs(rangeEnd - rangeStart)
    return Math.round(diff / (1000 * 60 * 60 * 24)) + 1
  }

  const days = getDayCount()

  if (!rangeStart) {
    return (
      <div className="rounded-xl bg-sky-50 border border-sky-100 p-4 text-sm text-sky-400 text-center">
        Click a date to start selecting a range
      </div>
    )
  }

  return (
    <div className="rounded-xl bg-sky-50 border border-sky-100 p-4 flex flex-col gap-2">
      <p className="text-xs font-semibold text-sky-500 uppercase tracking-wider">Selected Range</p>
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex flex-col">
          <span className="text-xs text-gray-400">Start</span>
          <span className="text-sm font-semibold text-gray-700">{formatDate(rangeStart)}</span>
        </div>
        {rangeEnd && (
          <>
            <span className="text-gray-300 text-lg">→</span>
            <div className="flex flex-col">
              <span className="text-xs text-gray-400">End</span>
              <span className="text-sm font-semibold text-gray-700">{formatDate(rangeEnd)}</span>
            </div>
            <div className="ml-auto bg-sky-600 text-white text-xs font-bold px-3 py-1 rounded-full">
              {days} day{days !== 1 ? 's' : ''}
            </div>
          </>
        )}
        {!rangeEnd && (
          <span className="text-xs text-gray-400 italic">Click another date to set end</span>
        )}
      </div>
    </div>
  )
}
