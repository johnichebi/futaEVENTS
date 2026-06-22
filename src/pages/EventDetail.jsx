import Countdown from '../components/Countdown'

function EventDetail({ event, onClose }) {
  if (!event) return null

  const eventDate = new Date(event.dateTime)
  const formattedDate = eventDate.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
  const formattedTime = eventDate.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })

  const getCategoryColor = (category) => {
    const colors = {
      business: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      tech: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      social: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
      sports: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      music: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      other: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
    }
    return colors[category] || colors.other
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-dark-surface rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <div className="sticky top-0 bg-white dark:bg-dark-surface border-b dark:border-gray-600 p-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Event Details</h2>
          <button
            onClick={onClose}
            className="text-2xl hover:opacity-60 transition"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Cover Image */}
          {event.coverImage && (
            <div className="mb-6 rounded-lg overflow-hidden">
              <img
                src={event.coverImage}
                alt={event.title}
                className="w-full h-80 object-cover"
              />
            </div>
          )}

          {/* Title */}
          <h1 className="text-4xl font-bold mb-4">{event.title}</h1>

          {/* Category */}
          {event.category && (
            <div className="mb-4">
              <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${getCategoryColor(event.category)}`}>
                {event.category}
              </span>
            </div>
          )}

          {/* Countdown */}
          <div className="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg mb-6">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Time until event:</p>
            <div className="text-2xl">
              <Countdown targetDate={event.dateTime} />
            </div>
          </div>

          {/* Event Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Date and Time */}
            <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">📅 Date</p>
              <p className="font-semibold text-lg">{formattedDate}</p>
              <p className="text-gray-600 dark:text-gray-300">⏰ {formattedTime}</p>
            </div>

            {/* Location */}
            {event.location && (
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">📍 Location</p>
                <p className="font-semibold text-lg">{event.location}</p>
              </div>
            )}
          </div>

          {/* Description */}
          {event.description && (
            <div className="mb-6">
              <h3 className="font-bold text-lg mb-2">Description</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                {event.description}
              </p>
            </div>
          )}

          {/* Close Button */}
          <button
            onClick={onClose}
            className="btn-secondary w-full"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default EventDetail
