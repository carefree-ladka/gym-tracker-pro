import { memo } from 'react'
import { Calendar } from 'lucide-react'
import { DayWorkout } from '../shared'
import { ExerciseCard } from './ExerciseCard'

interface WorkoutDetailsProps {
  workout: DayWorkout
}

export const WorkoutDetails = memo(({ workout }: WorkoutDetailsProps) => {
  return (
    <section
      className="bg-gray-900/95 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8 border border-gray-800"
      aria-labelledby="workout-title"
    >
      <div className="flex items-center gap-4 mb-6">
        <Calendar className="w-8 h-8 text-purple-400" aria-hidden="true" />
        <div>
          <h2 id="workout-title" className="text-2xl md:text-3xl font-bold text-gray-100">
            {workout.day}
          </h2>
          <p className="text-lg text-purple-400 font-semibold">{workout.focus}</p>
        </div>
      </div>

      <div className="grid gap-4">
        {workout.exercises.map((exercise, index) => (
          <ExerciseCard
            key={`${exercise.name}-${index}`}
            exercise={exercise}
            priority={index === 0}
          />
        ))}
      </div>
    </section>
  )
})

WorkoutDetails.displayName = 'WorkoutDetails'
