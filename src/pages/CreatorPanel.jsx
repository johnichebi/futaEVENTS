import { useState } from 'react'
import EventForm from '../components/EventForm'
import EventCard from '../components/EventCard'

function CreatorPanel({ events, onAddEvent, onUpdateEvent, onDeleteEvent }) {
  const [showForm, setShowForm] = useState(false)
  const [editingEvent, setEditingEvent] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const handleAddEvent = (formData) => {
    onAddEvent(formData)
    setShowForm(false)
  }

  const handleUpdateEvent = (formData) => {
    onUpdateEvent({
      ...formData,
      id: editingEvent.id,
      createdAt: editingEvent.createdAt,
    })
    setEditingEvent(null)
  }

  const handleDeleteEvent = (eventId) => {
    onDeleteEvent(eventId)
    setDeleteConfirm(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Creator Panel</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your events: create, edit, and delete.</p>
        </div>

        {/* Add Event Button */}
        {!showForm && !editingEvent && (
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary mb-8 text-lg px-6 py-3"
          >
            ➕ Create New Event
          </button>
        )}

        {/* Event Form */}
        {(showForm || editingEvent) && (
          <div className="mb-12">
            <EventForm
              initialEvent={editingEvent}
              onSubmit={editingEvent ? handleUpdateEvent : handleAddEvent}
              onCancel={() => {
                setShowForm(false)
                setEditingEvent(null)
              }}
            />
          </div>
        )}

        {/* Events List */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Your Events ({events.length})</h2>

          {events.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-dark-surface rounded-lg">
              <div className="text-6xl mb-4">📭</div>
              <p className="text-gray-600 dark:text-gray-400 mb-6">No events yet. Create your first event!</p>
              <button
                onClick={() => setShowForm(true)}
                className="btn-primary"
              >
                Create Event
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map(event => (
                <div key={event.id} className="relative">
                  <EventCard
                    event={event}
                    onClick={() => {}}
                  />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button
                      onClick={() => setEditingEvent(event)}
                      className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition"
                      title="Edit event"
                    >
                      ✎
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(event.id)}
                      className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition"
                      title="Delete event"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-dark-surface rounded-lg shadow-lg p-6 max-w-sm">
            <h2 className="text-2xl font-bold mb-4">Delete Event?</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Are you sure you want to delete this event? This action cannot be undone.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteEvent(deleteConfirm)}
                className="btn-primary flex-1 bg-red-500 hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CreatorPanel
