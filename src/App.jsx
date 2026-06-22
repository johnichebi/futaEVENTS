import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Home from './pages/Home'
import EventDetail from './pages/EventDetail'
import CreatorPanel from './pages/CreatorPanel'
import Login from './pages/Login'

function App() {
  const [currentPage, setCurrentPage] = useState('landing')
  const [isCreatorMode, setIsCreatorMode] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [selectedEventId, setSelectedEventId] = useState(null)
  const [events, setEvents] = useState([])

  // Load dark mode preference
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true'
    setIsDarkMode(savedDarkMode)
    if (savedDarkMode) {
      document.documentElement.classList.add('dark')
    }
  }, [])

  // Load events from localStorage
  useEffect(() => {
    const savedEvents = localStorage.getItem('futaEvents')
    if (savedEvents) {
      setEvents(JSON.parse(savedEvents))
    }
  }, [])

  // Save events to localStorage
  useEffect(() => {
    localStorage.setItem('futaEvents', JSON.stringify(events))
  }, [events])

  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode
    setIsDarkMode(newDarkMode)
    localStorage.setItem('darkMode', newDarkMode)
    if (newDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  const handleAddEvent = (newEvent) => {
    const event = {
      ...newEvent,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    setEvents([...events, event])
  }

  const handleUpdateEvent = (updatedEvent) => {
    setEvents(events.map(e => e.id === updatedEvent.id ? updatedEvent : e))
  }

  const handleDeleteEvent = (eventId) => {
    setEvents(events.filter(e => e.id !== eventId))
  }

  const handleLogin = (pin) => {
    if (pin === '1234') {
      setIsLoggedIn(true)
      setIsCreatorMode(true)
      setCurrentPage('creator')
    } else {
      alert('Invalid PIN')
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setIsCreatorMode(false)
    setCurrentPage('home')
  }

  const goToHome = () => {
    setCurrentPage('home')
    setSelectedEventId(null)
  }

  const goToEventDetail = (eventId) => {
    setSelectedEventId(eventId)
    setCurrentPage('event-detail')
  }

  return (
    <div className="min-h-screen bg-white dark:bg-dark-bg text-gray-900 dark:text-gray-100 transition-colors">
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isCreatorMode={isCreatorMode}
        isLoggedIn={isLoggedIn}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        onLogout={handleLogout}
        onHome={goToHome}
      />

      {currentPage === 'landing' && !isLoggedIn && (
        <Landing onGetStarted={() => setCurrentPage('home')} />
      )}

      {currentPage === 'login' && !isLoggedIn && (
        <Login onLogin={handleLogin} onBack={() => setCurrentPage('home')} />
      )}

      {currentPage === 'home' && (
        <Home
          events={events}
          onEventClick={goToEventDetail}
          onCreatorClick={() => setCurrentPage('login')}
        />
      )}

      {currentPage === 'event-detail' && selectedEventId && (
        <EventDetail
          event={events.find(e => e.id === selectedEventId)}
          onClose={goToHome}
        />
      )}

      {currentPage === 'creator' && isCreatorMode && isLoggedIn && (
        <CreatorPanel
          events={events}
          onAddEvent={handleAddEvent}
          onUpdateEvent={handleUpdateEvent}
          onDeleteEvent={handleDeleteEvent}
        />
      )}
    </div>
  )
}

export default App
