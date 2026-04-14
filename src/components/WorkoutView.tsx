import { DayKey, DayWorkout } from '../shared'
import { DaySelector } from './DaySelector'
import { WorkoutDetails } from './WorkoutDetails'

interface WorkoutViewProps {
  selectedDay: DayKey
  currentWorkout: DayWorkout
  onDayChange: (day: DayKey) => void
}

export const WorkoutView = ({ selectedDay, currentWorkout, onDayChange }: WorkoutViewProps) => {
  return (
    <>
      <DaySelector selectedDay={selectedDay} onDayChange={onDayChange} />
      <WorkoutDetails workout={currentWorkout} />
    </>
  )
}
