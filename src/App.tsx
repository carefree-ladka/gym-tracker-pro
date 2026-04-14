import { useState, useEffect, useCallback } from 'react'
import { Header, WorkoutView, TabSwitcher, MealsView, AnimatedBackground } from './components'
import { DayKey, TabType, WorkoutData } from './shared/types'
import workoutData from './data/workoutData.json'

function App() {
  // Get initial values from URL params
  const getInitialDay = (): DayKey => {
    const params = new URLSearchParams(window.location.search)
    const day = params.get('day') as DayKey
    const validDays: DayKey[] = [
      'monday',
      'tuesday',
      'wednesday',
      'thursday',
      'friday',
      'saturday',
      'sunday',
    ]
    return validDays.includes(day) ? day : 'monday'
  }

  const getInitialTab = (): TabType => {
    const params = new URLSearchParams(window.location.search)
    const tab = params.get('tab') as TabType
    return tab === 'meals' ? 'meals' : 'workout'
  }

  const [selectedDay, setSelectedDay] = useState<DayKey>(getInitialDay())
  const [activeTab, setActiveTab] = useState<TabType>(getInitialTab())

  // Update URL when day or tab changes
  useEffect(() => {
    const params = new URLSearchParams()
    params.set('day', selectedDay)
    params.set('tab', activeTab)
    const newUrl = `${window.location.pathname}?${params.toString()}`
    window.history.replaceState({}, '', newUrl)
  }, [selectedDay, activeTab])

  // Preload first exercise image
  useEffect(() => {
    const data = workoutData as WorkoutData
    const firstExercise = data.weeklySchedule[selectedDay].exercises[0]
    if (firstExercise?.image) {
      const link = document.createElement('link')
      link.rel = 'preload'
      link.as = 'image'
      link.href = firstExercise.image
      link.fetchPriority = 'high'
      document.head.appendChild(link)

      return () => {
        document.head.removeChild(link)
      }
    }
  }, [selectedDay])

  const data = workoutData as WorkoutData
  const currentWorkout = data.weeklySchedule[selectedDay]

  // Memoize callbacks to prevent unnecessary re-renders
  const handleDayChange = useCallback((day: DayKey) => {
    setSelectedDay(day)
  }, [])

  const handleTabChange = useCallback((tab: TabType) => {
    setActiveTab(tab)
  }, [])

  return (
    <div className="min-h-screen p-4 md:p-8">
      <AnimatedBackground />
      <div className="max-w-7xl mx-auto">
        <Header userProfile={data.userProfile} />
        <TabSwitcher activeTab={activeTab} onTabChange={handleTabChange} />

        <main id={activeTab === 'workout' ? 'workout-panel' : 'meals-panel'} role="tabpanel">
          {activeTab === 'workout' ? (
            <WorkoutView
              selectedDay={selectedDay}
              currentWorkout={currentWorkout}
              onDayChange={handleDayChange}
            />
          ) : (
            <MealsView dailyTargets={data.dailyTargets} mealPlan={data.mealPlan} />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
