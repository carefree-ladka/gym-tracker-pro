import { useState, useEffect, useCallback } from 'react'
import {
  Header,
  WorkoutView,
  TabSwitcher,
  MealsView,
  AnimatedBackground,
  WarmUpView,
} from './components'
import { DayKey, TabType, WorkoutData } from './shared/types'
import workoutData from './data/workoutData.json'

function App() {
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
    const validTabs: TabType[] = ['workout', 'warmup', 'meals']
    return validTabs.includes(tab) ? tab : 'workout'
  }

  const [selectedDay, setSelectedDay] = useState<DayKey>(getInitialDay())
  const [activeTab, setActiveTab] = useState<TabType>(getInitialTab())

  useEffect(() => {
    const params = new URLSearchParams()
    params.set('day', selectedDay)
    params.set('tab', activeTab)
    const newUrl = `${window.location.pathname}?${params.toString()}`
    window.history.replaceState({}, '', newUrl)
  }, [selectedDay, activeTab])

  useEffect(() => {
    const data = workoutData as WorkoutData
    let imageUrl: string | undefined

    if (activeTab === 'workout') {
      imageUrl = data.weeklySchedule[selectedDay].exercises[0]?.image
    } else if (activeTab === 'warmup') {
      imageUrl = data.warmUp[0]?.image
    }

    if (imageUrl) {
      const link = document.createElement('link')
      link.rel = 'preload'
      link.as = 'image'
      link.href = imageUrl
      link.fetchPriority = 'high'
      document.head.appendChild(link)

      return () => {
        document.head.removeChild(link)
      }
    }
  }, [selectedDay, activeTab])

  const data = workoutData as WorkoutData
  const currentWorkout = data.weeklySchedule[selectedDay]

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

        <main
          id={
            activeTab === 'workout'
              ? 'workout-panel'
              : activeTab === 'warmup'
                ? 'warmup-panel'
                : 'meals-panel'
          }
          role="tabpanel"
        >
          {activeTab === 'workout' ? (
            <WorkoutView
              selectedDay={selectedDay}
              currentWorkout={currentWorkout}
              onDayChange={handleDayChange}
            />
          ) : activeTab === 'warmup' ? (
            <WarmUpView warmUpExercises={data.warmUp} />
          ) : (
            <MealsView dailyTargets={data.dailyTargets} mealPlan={data.mealPlan} />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
