export type DayKey =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday'

export interface Exercise {
  name: string
  sets: number
  reps: string
  rest: string
  image: string
  tips: string
}

export interface DayWorkout {
  day: string
  focus: string
  exercises: Exercise[]
}

export interface Meal {
  time: string
  items: string[]
  calories?: string
  protein?: string
}

export interface UserProfile {
  weight: number
  height: string
  experience: string
  goal: string
}

export interface DailyTargets {
  calories: string
  protein: string
  carbs: string
  fats: string
  water: string
}

export interface WarmUpExercise {
  name: string
  duration: string
  reps?: string
  description: string
  image: string
}

export interface WorkoutData {
  userProfile: UserProfile
  weeklySchedule: Record<DayKey, DayWorkout>
  mealPlan: Record<string, Meal>
  dailyTargets: DailyTargets
  warmUp: WarmUpExercise[]
}

export type TabType = 'workout' | 'meals' | 'warmup'
