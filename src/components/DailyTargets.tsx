import { memo } from 'react'
import { Target } from 'lucide-react'
import { DailyTargets as DailyTargetsType } from '../shared'

interface DailyTargetsProps {
  targets: DailyTargetsType
}

export const DailyTargets = memo(({ targets }: DailyTargetsProps) => {
  return (
    <section
      className="bg-gray-900/95 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8 mb-6 border border-gray-800"
      aria-labelledby="daily-targets-title"
    >
      <div className="flex items-center gap-3 mb-6">
        <Target className="w-8 h-8 text-purple-400" aria-hidden="true" />
        <h2 id="daily-targets-title" className="text-2xl font-bold text-gray-100">
          Daily Targets
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-gradient-to-br from-purple-900/50 to-purple-800/30 p-4 rounded-xl text-center border border-purple-700/30">
          <div className="text-2xl font-bold text-purple-300">{targets.calories}</div>
          <div className="text-sm text-gray-400 mt-1">Calories</div>
        </div>
        <div className="bg-gradient-to-br from-pink-900/50 to-pink-800/30 p-4 rounded-xl text-center border border-pink-700/30">
          <div className="text-2xl font-bold text-pink-300">{targets.protein}</div>
          <div className="text-sm text-gray-400 mt-1">Protein</div>
        </div>
        <div className="bg-gradient-to-br from-blue-900/50 to-blue-800/30 p-4 rounded-xl text-center border border-blue-700/30">
          <div className="text-2xl font-bold text-blue-300">{targets.carbs}</div>
          <div className="text-sm text-gray-400 mt-1">Carbs</div>
        </div>
        <div className="bg-gradient-to-br from-green-900/50 to-green-800/30 p-4 rounded-xl text-center border border-green-700/30">
          <div className="text-2xl font-bold text-green-300">{targets.fats}</div>
          <div className="text-sm text-gray-400 mt-1">Fats</div>
        </div>
        <div className="bg-gradient-to-br from-cyan-900/50 to-cyan-800/30 p-4 rounded-xl text-center border border-cyan-700/30">
          <div className="text-2xl font-bold text-cyan-300">{targets.water}</div>
          <div className="text-sm text-gray-400 mt-1">Water</div>
        </div>
      </div>
    </section>
  )
})

DailyTargets.displayName = 'DailyTargets'
