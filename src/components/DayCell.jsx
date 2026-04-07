export default function DayCell({ date, today, rangeStart, rangeEnd, onClick }) {
  if (!date) {
    return <div className="w-full aspect-square" />
  }

  const isToday = date.toDateString() === today.toDateString()
  const isStart = rangeStart && date.toDateString() === rangeStart.toDateString()
  const isEnd = rangeEnd && date.toDateString() === rangeEnd.toDateString()
  const isInRange =
    rangeStart && rangeEnd && date > rangeStart && date < rangeEnd

  let cellClass =
    'w-full aspect-square flex items-center justify-center text-sm cursor-pointer transition-all select-none '
  //Main logic
  if (isStart || isEnd) {
    cellClass += 'bg-sky-600 text-white font-bold rounded-full shadow-md'
  } else if (isInRange) {
    cellClass += 'bg-sky-100 text-sky-800 rounded-none'
  } else if (isToday) {
    cellClass += 'border-2 border-sky-500 text-sky-600 font-semibold rounded-full'
  } else {
    cellClass += 'text-gray-700 hover:bg-gray-100 rounded-full'
  }

  return (
    <div className={cellClass} onClick={() => onClick(date)}>
      {date.getDate()}
    </div>
  )
}
