import { Meal } from '../shared'
import { MealCard } from './MealCard'

interface MealPlanProps {
  mealPlan: Record<string, Meal>
}

export const MealPlan = ({ mealPlan }: MealPlanProps) => {
  return (
    <div className="grid gap-6">
      {Object.entries(mealPlan).map(([mealKey, meal]) => (
        <MealCard key={mealKey} mealKey={mealKey} meal={meal} />
      ))}
    </div>
  )
}
