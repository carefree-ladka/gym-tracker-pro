export const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Animated gradient orbs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
      <div className="absolute top-0 -right-4 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000" />
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-pink-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-6000" />

      {/* Floating geometric shapes */}
      <div className="absolute top-1/4 left-1/4 w-16 h-16 border-2 border-purple-500/30 rotate-45 animate-float" />
      <div className="absolute top-1/3 right-1/4 w-20 h-20 border-2 border-pink-500/30 rounded-full animate-float animation-delay-2000" />
      <div className="absolute bottom-1/4 left-1/3 w-12 h-12 border-2 border-purple-400/30 animate-float animation-delay-4000" />
      <div className="absolute bottom-1/3 right-1/3 w-24 h-24 border-2 border-pink-400/30 rotate-12 animate-float animation-delay-6000" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
    </div>
  )
}
