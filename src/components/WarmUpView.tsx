import { memo } from 'react'
import { Flame, Clock } from 'lucide-react'
import { WarmUpExercise } from '../shared'

interface WarmUpViewProps {
  warmUpExercises: WarmUpExercise[]
}

export const WarmUpView = memo(({ warmUpExercises }: WarmUpViewProps) => {
  return (
    <section
      className="bg-gray-900/95 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8 border border-gray-800"
      aria-labelledby="warmup-title"
    >
      <div className="flex items-center gap-4 mb-6">
        <Flame className="w-8 h-8 text-orange-400" aria-hidden="true" />
        <div>
          <h2 id="warmup-title" className="text-2xl md:text-3xl font-bold text-gray-100">
            Pre-Workout Warm-Up
          </h2>
          <p className="text-lg text-orange-400 font-semibold">
            Total Duration: ~8-10 minutes
          </p>
        </div>
      </div>

      <div className="mb-6 p-4 bg-gradient-to-r from-orange-900/30 to-red-900/30 rounded-xl border border-orange-700/30">
        <p className="text-gray-300 text-sm md:text-base">
          <span className="font-bold text-orange-400">Important:</span> Always warm up before your
          workout to increase blood flow, prevent injuries, and improve performance. Do these
          exercises in order with minimal rest between them.
        </p>
      </div>

      <div className="grid gap-4">
        {warmUpExercises.map((exercise, index) => (
          <article
            key={`${exercise.name}-${index}`}
            className="bg-gradient-to-r from-gray-800 to-gray-800/80 rounded-2xl p-4 md:p-6 hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300 border-2 border-gray-700 hover:border-orange-500"
          >
            <div className="flex flex-col sm:flex-row items-start gap-4 md:gap-6">
              <div className="flex-shrink-0 w-full sm:w-auto">
                <img
                  src={exercise.image}
                  alt={`${exercise.name} demonstration`}
                  className="w-full sm:w-40 md:w-48 lg:w-56 h-48 sm:h-40 md:h-48 lg:h-56 object-cover rounded-xl border-2 border-orange-500/30 shadow-md"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  width="224"
                  height="224"
                  {...(index === 0 && { fetchpriority: 'high' as const })}
                />
              </div>
              <div className="flex-1 w-full">
                <h3 className="text-xl md:text-2xl font-bold text-gray-100 mb-3">
                  {exercise.name}
                </h3>
                <div className="flex flex-wrap gap-3 md:gap-4 mb-4">
                  <div className="bg-gray-900 px-4 py-2 rounded-lg shadow-sm border border-gray-700">
                    <Clock className="inline w-4 h-4 mr-2 text-orange-400" aria-hidden="true" />
                    <span className="text-sm text-gray-400">Duration:</span>
                    <span className="ml-2 font-bold text-orange-400">{exercise.duration}</span>
                  </div>
                  {exercise.reps && (
                    <div className="bg-gray-900 px-4 py-2 rounded-lg shadow-sm border border-gray-700">
                      <span className="text-sm text-gray-400">Reps:</span>
                      <span className="ml-2 font-bold text-orange-400">{exercise.reps}</span>
                    </div>
                  )}
                </div>
                <p className="text-sm md:text-base text-gray-400 italic">
                  <span aria-label="Info">ℹ️</span> {exercise.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-green-900/30 to-emerald-900/30 rounded-xl border border-green-700/30">
        <p className="text-gray-300 text-sm md:text-base">
          <span className="font-bold text-green-400">Pro Tip:</span> After warming up, do 1-2
          light sets of your first exercise before going heavy. This helps groove the movement
          pattern and further prepares your muscles.
        </p>
      </div>
    </section>
  )
})

WarmUpView.displayName = 'WarmUpView'
