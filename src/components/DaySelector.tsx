import { memo } from 'react'
import { DayKey } from '../shared'
import { DAYS } from '../shared/constants/days'
import { getDayShortName } from '../shared/utils/formatters'

interface DaySelectorProps {
  selectedDay: DayKey
  onDayChange: (day: DayKey) => void
}

export const DaySelector = memo(({ selectedDay, onDayChange }: DaySelectorProps) => {
  return (
    <nav
      className="bg-gray-900/95 backdrop-blur-sm rounded-3xl shadow-2xl p-4 mb-6 overflow-x-auto border border-gray-800"
      aria-label="Day selector"
    >
      <div className="flex gap-3 min-w-max md:min-w-0 md:justify-center" role="tablist">
        {DAYS.map((day) => (
          <button
            key={day}
            onClick={() => onDayChange(day)}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 whitespace-nowrap ${
              selectedDay === day
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
            }`}
            role="tab"
            aria-selected={selectedDay === day}
            aria-label={`View ${day} workout`}
          >
            {getDayShortName(day)}
          </button>
        ))}
      </div>
    </nav>
  )
})

DaySelector.displayName = 'DaySelector'
