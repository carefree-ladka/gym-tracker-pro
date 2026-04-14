import { DailyTargets as DailyTargetsType, Meal } from '../shared'
import { DailyTargets } from './DailyTargets'
import { MealPlan } from './MealPlan'

interface MealsViewProps {
  dailyTargets: DailyTargetsType
  mealPlan: Record<string, Meal>
}

export const MealsView = ({ dailyTargets, mealPlan }: MealsViewProps) => {
  return (
    <>
      <DailyTargets targets={dailyTargets} />
      <MealPlan mealPlan={mealPlan} />
    </>
  )
}
