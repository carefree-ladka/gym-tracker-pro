import { memo } from 'react'
import { Dumbbell, UtensilsCrossed, Flame } from 'lucide-react'
import { TabType } from '../shared'

interface TabSwitcherProps {
  activeTab: TabType
  onTabChange: (tab: TabType) => void
}

export const TabSwitcher = memo(({ activeTab, onTabChange }: TabSwitcherProps) => {
  return (
    <div
      className="bg-gray-900/95 backdrop-blur-sm rounded-3xl shadow-2xl p-2 mb-6 flex gap-2 border border-gray-800"
      role="tablist"
      aria-label="Main navigation"
    >
      <button
        onClick={() => onTabChange('warmup')}
        className={`flex-1 py-4 px-6 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
          activeTab === 'warmup'
            ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
            : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
        }`}
        role="tab"
        aria-selected={activeTab === 'warmup'}
        aria-controls="warmup-panel"
        aria-label="View warm-up exercises"
      >
        <Flame className="w-5 h-5" aria-hidden="true" />
        Warm-Up
      </button>
      <button
        onClick={() => onTabChange('workout')}
        className={`flex-1 py-4 px-6 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
          activeTab === 'workout'
            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
            : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
        }`}
        role="tab"
        aria-selected={activeTab === 'workout'}
        aria-controls="workout-panel"
        aria-label="View workouts"
      >
        <Dumbbell className="w-5 h-5" aria-hidden="true" />
        Workouts
      </button>
      <button
        onClick={() => onTabChange('meals')}
        className={`flex-1 py-4 px-6 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
          activeTab === 'meals'
            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
            : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
        }`}
        role="tab"
        aria-selected={activeTab === 'meals'}
        aria-controls="meals-panel"
        aria-label="View meal plan"
      >
        <UtensilsCrossed className="w-5 h-5" aria-hidden="true" />
        Meal Plan
      </button>
    </div>
  )
})

TabSwitcher.displayName = 'TabSwitcher'
