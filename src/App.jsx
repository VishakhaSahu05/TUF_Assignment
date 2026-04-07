import { useState } from 'react'
import HeroSection from './components/HeroSection'
import Calendar from './components/Calendar'
import NotesPanel from './components/NotesPanel'
import RangeInfo from './components/RangeInfo'

// main application layout and state handling
export default function App() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [rangeStart, setRangeStart] = useState(null)
  const [rangeEnd, setRangeEnd] = useState(null)
  const [selectedDate, setSelectedDate] = useState(null)

  const handleDateClick = (date) => {
    setSelectedDate(date)
    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(date)
      setRangeEnd(null)
    } else {
      if (date < rangeStart) {
        setRangeEnd(rangeStart)
        setRangeStart(date)
      } else if (date.toDateString() === rangeStart.toDateString()) {
        setRangeStart(null)
        setRangeEnd(null)
      } else {
        setRangeEnd(date)
      }
    }
  }

  const monthName = currentDate.toLocaleString('default', { month: 'long' }).toUpperCase()
  const year = currentDate.getFullYear()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row">

          <div className="flex flex-col md:w-2/5">
            <HeroSection monthName={monthName} year={year} />
            <NotesPanel selectedDate={selectedDate} />
          </div>

          <div className="flex flex-col md:w-3/5 p-6 gap-5 bg-white">
            <Calendar
              currentDate={currentDate}
              setCurrentDate={setCurrentDate}
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              onDateClick={handleDateClick}
            />
            <RangeInfo rangeStart={rangeStart} rangeEnd={rangeEnd} />
          </div>

        </div>
      </div>
    </div>
  )
}
