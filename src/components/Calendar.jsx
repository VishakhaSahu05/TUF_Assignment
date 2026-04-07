import DayCell from './DayCell'

// handles calendar rendering and navigation
const WEEKDAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']

export default function Calendar({ currentDate, setCurrentDate, rangeStart, rangeEnd, onDateClick }) {
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDayOfWeek = new Date(year, month, 1).getDay()
  const startOffset = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1

  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const today = new Date()

  const cells = []
  for (let i = 0; i < startOffset; i++) {
    cells.push(null)
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(new Date(year, month, d))
  }

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1))
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1))

  const monthLabel = currentDate.toLocaleString('default', { month: 'long' })

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between px-1">
        <button
          onClick={prevMonth}
          className="w-8 h-8 rounded-full bg-sky-50 text-sky-600 hover:bg-sky-200 font-bold text-xl flex items-center justify-center transition-all"
        >
          ‹
        </button>
        <h2 className="text-base font-semibold text-gray-700 tracking-wider uppercase">
          {monthLabel} {year}
        </h2>
        <button
          onClick={nextMonth}
          className="w-8 h-8 rounded-full bg-sky-50 text-sky-600 hover:bg-sky-200 font-bold text-xl flex items-center justify-center transition-all"
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map(day => (
          <div
            key={day}
            className="text-center text-xs font-semibold text-gray-400 py-1 tracking-wider"
          >
            {day}
          </div>
        ))}

        {cells.map((date, i) => (
          <DayCell
            key={i}
            date={date}
            today={today}
            rangeStart={rangeStart}
            rangeEnd={rangeEnd}
            onClick={onDateClick}
          />
        ))}
      </div>
    </div>
  )
}
