import { useState } from 'react'

function Navbar({
  currentPage,
  setCurrentPage,
  isCreatorMode,
  isLoggedIn,
  isDarkMode,
  toggleDarkMode,
  onLogout,
  onHome,
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-white dark:bg-dark-surface shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <button
            onClick={onHome}
            className="text-2xl font-bold text-primary hover:opacity-80 transition"
          >
            futaEVENTS
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {isLoggedIn && isCreatorMode && (
              <button
                onClick={() => setCurrentPage('creator')}
                className={`font-semibold transition ${
                  currentPage === 'creator'
                    ? 'text-primary'
                    : 'text-gray-700 dark:text-gray-300 hover:text-primary'
                }`}
              >
                Creator Panel
              </button>
            )}

            {!isLoggedIn && currentPage === 'home' && (
              <button
                onClick={() => setCurrentPage('login')}
                className="font-semibold text-gray-700 dark:text-gray-300 hover:text-primary transition"
              >
                Creator Mode
              </button>
            )}

            {isLoggedIn && (
              <button
                onClick={onLogout}
                className="font-semibold text-gray-700 dark:text-gray-300 hover:text-primary transition"
              >
                Logout
              </button>
            )}

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
              title="Toggle dark mode"
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700"
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-2xl"
            >
              {isMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t dark:border-gray-700 pt-4">
            {isLoggedIn && isCreatorMode && (
              <button
                onClick={() => {
                  setCurrentPage('creator')
                  setIsMenuOpen(false)
                }}
                className="block w-full text-left px-4 py-2 text-primary font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              >
                Creator Panel
              </button>
            )}

            {!isLoggedIn && currentPage === 'home' && (
              <button
                onClick={() => {
                  setCurrentPage('login')
                  setIsMenuOpen(false)
                }}
                className="block w-full text-left px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              >
                Creator Mode
              </button>
            )}

            {isLoggedIn && (
              <button
                onClick={() => {
                  onLogout()
                  setIsMenuOpen(false)
                }}
                className="block w-full text-left px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
