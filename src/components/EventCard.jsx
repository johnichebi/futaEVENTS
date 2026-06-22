import Countdown from './Countdown'

function EventCard({ event, onClick }) {
  const eventDate = new Date(event.dateTime)
  const formattedDate = eventDate.toLocaleDateString('en-US', {
    month: 'short',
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
    <div
      onClick={onClick}
      className="card cursor-pointer hover:scale-105 overflow-hidden"
    >
      {/* Cover Image */}
      {event.coverImage && (
        <div className="w-full h-40 overflow-hidden bg-gray-300 dark:bg-gray-600">
          <img
            src={event.coverImage}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {event.title}
        </h3>

        {/* Date and Time */}
        <div className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          <div>📅 {formattedDate}</div>
          <div>⏰ {formattedTime}</div>
        </div>

        {/* Location */}
        {event.location && (
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-3 flex items-center gap-1">
            📍 {event.location}
          </div>
        )}

        {/* Category Tag */}
        {event.category && (
          <div className="mb-3">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(event.category)}`}>
              {event.category}
            </span>
          </div>
        )}

        {/* Countdown */}
        <div className="pt-3 border-t dark:border-gray-600">
          <Countdown targetDate={event.dateTime} />
        </div>
      </div>
    </div>
  )
}

export default EventCard
