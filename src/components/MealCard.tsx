import { memo } from 'react'
import { Clock, TrendingUp } from 'lucide-react'
import { Meal, formatMealKey } from '../shared'

interface MealCardProps {
  mealKey: string
  meal: Meal
}

export const MealCard = memo(({ mealKey, meal }: MealCardProps) => {
  return (
    <article className="bg-gray-900/95 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8 border border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Clock className="w-6 h-6 text-purple-400" aria-hidden="true" />
          <h3 className="text-xl font-bold text-gray-100 capitalize">{formatMealKey(mealKey)}</h3>
        </div>
        <time className="text-sm font-semibold text-purple-400">{meal.time}</time>
      </div>
      <div className="bg-gradient-to-r from-gray-800 to-gray-800/80 rounded-xl p-4 mb-4 border border-gray-700">
        <ul className="space-y-2">
          {meal.items.map((item, index) => (
            <li key={index} className="text-gray-300 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-purple-400" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      {meal.calories && (
        <div className="flex gap-4 flex-wrap">
          <div className="bg-purple-900/50 px-4 py-2 rounded-lg border border-purple-700/30">
            <span className="text-sm text-gray-400">Calories:</span>
            <span className="ml-2 font-bold text-purple-300">{meal.calories}</span>
          </div>
          <div className="bg-pink-900/50 px-4 py-2 rounded-lg border border-pink-700/30">
            <span className="text-sm text-gray-400">Protein:</span>
            <span className="ml-2 font-bold text-pink-300">{meal.protein}</span>
          </div>
        </div>
      )}
    </article>
  )
})

MealCard.displayName = 'MealCard'
