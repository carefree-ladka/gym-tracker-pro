import { memo } from 'react'
import { Exercise } from '../shared'

interface ExerciseCardProps {
  exercise: Exercise
  priority?: boolean
}

export const ExerciseCard = memo(({ exercise, priority = false }: ExerciseCardProps) => {
  return (
    <article className="bg-gradient-to-r from-gray-800 to-gray-800/80 rounded-2xl p-4 md:p-6 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 border-2 border-gray-700 hover:border-purple-500">
      <div className="flex flex-col sm:flex-row items-start gap-4 md:gap-6">
        <div className="flex-shrink-0 w-full sm:w-auto">
          <img
            src={exercise.image}
            alt={`${exercise.name} exercise demonstration`}
            className="w-full sm:w-40 md:w-48 lg:w-56 h-48 sm:h-40 md:h-48 lg:h-56 object-cover rounded-xl border-2 border-purple-500/30 shadow-md"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            width="224"
            height="224"
            {...(priority && { fetchpriority: 'high' as const })}
          />
        </div>
        <div className="flex-1 w-full">
          <h3 className="text-xl md:text-2xl font-bold text-gray-100 mb-3">{exercise.name}</h3>
          <div className="flex flex-wrap gap-3 md:gap-4 mb-4">
            <div className="bg-gray-900 px-4 py-2 rounded-lg shadow-sm border border-gray-700">
              <span className="text-sm text-gray-400">Sets:</span>
              <span className="ml-2 font-bold text-purple-400">{exercise.sets}</span>
            </div>
            <div className="bg-gray-900 px-4 py-2 rounded-lg shadow-sm border border-gray-700">
              <span className="text-sm text-gray-400">Reps:</span>
              <span className="ml-2 font-bold text-purple-400">{exercise.reps}</span>
            </div>
            <div className="bg-gray-900 px-4 py-2 rounded-lg shadow-sm border border-gray-700">
              <span className="text-sm text-gray-400">Rest:</span>
              <span className="ml-2 font-bold text-purple-400">{exercise.rest}</span>
            </div>
          </div>
          <p className="text-sm md:text-base text-gray-400 italic">
            <span aria-label="Tip">💡</span> {exercise.tips}
          </p>
        </div>
      </div>
    </article>
  )
})

ExerciseCard.displayName = 'ExerciseCard'
