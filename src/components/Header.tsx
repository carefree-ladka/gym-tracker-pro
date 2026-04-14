import { memo } from 'react'
import { Dumbbell } from 'lucide-react'
import { UserProfile } from '../shared'

interface HeaderProps {
  userProfile: UserProfile
}

export const Header = memo(({ userProfile }: HeaderProps) => {
  return (
    <header className="bg-gray-900/95 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8 mb-6 border border-gray-800">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div
            className="bg-gradient-to-br from-purple-500 to-pink-500 p-4 rounded-2xl"
            aria-hidden="true"
          >
            <Dumbbell className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Gym Tracker Pro
            </h1>
            <p className="text-gray-400 mt-1">Your Personal Fitness Journey</p>
          </div>
        </div>
        <div
          className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 px-6 py-3 rounded-xl border border-purple-700/30"
          role="status"
          aria-label="Current user statistics"
        >
          <div className="text-sm text-gray-400">Current Stats</div>
          <div className="font-bold text-lg text-purple-300">
            {userProfile.weight}kg • {userProfile.height}
          </div>
        </div>
      </div>
    </header>
  )
})

Header.displayName = 'Header'
