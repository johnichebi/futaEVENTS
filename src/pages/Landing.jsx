function Landing({ onGetStarted }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-dark-bg dark:to-dark-surface flex items-center justify-center px-4">
      <div className="max-w-2xl text-center space-y-8">
        {/* Hero Title */}
        <h1 className="text-5xl md:text-6xl font-bold text-primary mb-4">
          futaEVENTS
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8">
          A minimalist event planner. Create, discover, and countdown to your moments.
        </p>

        {/* Description */}
        <p className="text-lg text-gray-700 dark:text-gray-400 mb-8 leading-relaxed">
          Plan events with clarity. Track countdowns in real-time. Switch between creator and viewer modes seamlessly.
        </p>

        {/* CTA Button */}
        <button
          onClick={onGetStarted}
          className="btn-primary text-lg px-8 py-4 inline-block"
        >
          Get Started
        </button>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="card p-6">
            <div className="text-3xl mb-4">✨</div>
            <h3 className="font-bold text-lg mb-2">Minimalist Design</h3>
            <p className="text-gray-600 dark:text-gray-400">Clean, spacious interface inspired by Notion and Google Calendar</p>
          </div>
          <div className="card p-6">
            <div className="text-3xl mb-4">⏱️</div>
            <h3 className="font-bold text-lg mb-2">Live Countdowns</h3>
            <p className="text-gray-600 dark:text-gray-400">Real-time countdown timers update every second</p>
          </div>
          <div className="card p-6">
            <div className="text-3xl mb-4">🔄</div>
            <h3 className="font-bold text-lg mb-2">Dual Modes</h3>
            <p className="text-gray-600 dark:text-gray-400">Creator and Viewer modes for complete control</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Landing
