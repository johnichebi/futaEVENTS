import { useState, useMemo } from 'react'
import EventCard from '../components/EventCard'

function Home({ events, onEventClick, onCreatorClick }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('upcoming')

  const categories = [
    { id: 'all', name: 'All Events' },
    { id: 'business', name: 'Business' },
    { id: 'tech', name: 'Tech' },
    { id: 'social', name: 'Social' },
    { id: 'sports', name: 'Sports' },
    { id: 'music', name: 'Music' },
  ]

  const filteredAndSorted = useMemo(() => {
    let filtered = events.filter(event => {
      const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           event.location.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory
      return matchesSearch && matchesCategory
    })

    // Sort
    filtered.sort((a, b) => {
      const dateA = new Date(a.dateTime)
      const dateB = new Date(b.dateTime)
      if (sortBy === 'upcoming') {
        return dateA - dateB
      } else if (sortBy === 'recent') {
        return dateB - dateA
      }
      return 0
    })

    return filtered
  }, [events, searchTerm, selectedCategory, sortBy])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg">
      {/* Hero Section */}
      <div className="bg-white dark:bg-dark-surface shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
            futaEVENTS
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg">
            Discover upcoming events and manage your schedule with ease.
          </p>

          {/* Search Bar */}
          <div className="flex gap-2 mb-6">
            <input
              type="text"
              placeholder="Search events by title, description, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-3 border dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              onClick={onCreatorClick}
              className="btn-primary whitespace-nowrap"
            >
              ➕ New Event
            </button>
          </div>

          {/* Filters and Sort */}
          <div className="flex flex-col md:flex-row gap-4">
            {/* Category Filter */}
            <div className="flex gap-2 flex-wrap">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full font-semibold transition ${
                    selectedCategory === cat.id
                      ? 'bg-primary text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary ml-auto"
            >
              <option value="upcoming">Upcoming First</option>
              <option value="recent">Most Recent</option>
            </select>
          </div>
        </div>
      </div>

      {/* Events Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredAndSorted.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold mb-2">No events found</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              {events.length === 0
                ? 'Be the first to create an event!'
                : 'Try adjusting your filters or search term.'}
            </p>
            {events.length === 0 && (
              <button
                onClick={onCreatorClick}
                className="btn-primary"
              >
                Create Your First Event
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSorted.map(event => (
              <EventCard
                key={event.id}
                event={event}
                onClick={() => onEventClick(event.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Home
