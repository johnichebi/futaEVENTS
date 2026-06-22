# futaEVENTS

A minimalist event planner web app with Creator and Viewer modes.

## Features

- ✨ **Minimalist Design** — Clean, spacious interface inspired by Notion and Google Calendar
- 🌙 **Dark Mode** — Built-in dark mode toggle
- ⏱️ **Live Countdowns** — Real-time countdown timers for upcoming events
- 🔄 **Dual Modes**
  - **Viewer Mode** — Browse, search, filter, and view event details
  - **Creator Mode** — Create, edit, and delete events (PIN-protected)
- 📱 **Fully Responsive** — Mobile-first design
- 💾 **Local Storage** — All events persist in localStorage
- 🏷️ **Category Filtering** — Organize events by category
- 🔍 **Search & Sort** — Find events easily, sort by upcoming or recent

## Tech Stack

- **React 18** — UI library
- **Tailwind CSS** — Utility-first CSS framework
- **Vite** — Fast build tool

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/johnichebi/futaEVENTS.git

# Navigate to the project
cd futaEVENTS

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Usage

### Viewer Mode (Default)

1. Browse all events on the home page
2. Search events by title, description, or location
3. Filter by category (Business, Tech, Social, Sports, Music, Other)
4. Sort by upcoming or most recent
5. Click any event card to see full details with countdown timer

### Creator Mode

1. Click **"Creator Mode"** or **"➕ New Event"** button
2. Enter PIN: `1234` (default)
3. In Creator Panel, create, edit, or delete events
4. All changes are automatically saved to localStorage

### Dark Mode

Click the 🌙/☀️ icon in the navbar to toggle dark mode.

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx        — Navigation bar with dark mode toggle
│   ├── EventCard.jsx     — Event card component with countdown
│   ├── Countdown.jsx     — Live countdown timer
│   └── EventForm.jsx     — Form for creating/editing events
├── pages/
│   ├── Landing.jsx       — Welcome page
│   ├── Home.jsx          — Main event browser
│   ├── EventDetail.jsx   — Event detail modal
│   ├── CreatorPanel.jsx  — Creator dashboard
│   └── Login.jsx         — PIN authentication
├── App.jsx               — Main app component
├── main.jsx              — React entry point
└── index.css             — Global styles with Tailwind
```

## Color Palette

- **Primary:** #4caf50 (Green) — CTAs, active states, countdowns, tags
- **Light Background:** #ffffff (White)
- **Light Surface:** #f5f5f5 (Light Grey)
- **Dark Background:** #121212
- **Dark Surface:** #1e1e1e
- **Text:** #212121 (Dark Grey) — Light mode
- **Text Dark:** #ffffff — Dark mode

## Features in Detail

### Events

Each event contains:
- **Title** — Event name
- **Description** — Event details
- **Date & Time** — When the event happens
- **Location** — Where the event is held
- **Category** — Organize by type (Business, Tech, Social, Sports, Music, Other)
- **Cover Image** — Visual representation (URL)

### Countdown Timer

- Updates in real-time every second
- Shows: Days, Hours, Minutes, Seconds
- Displays "Event Ended" badge if event has passed
- Different styling for ended events

### Persistence

- All events saved to browser's localStorage
- Dark mode preference persisted
- Data survives page refreshes

## Future Enhancements

- [ ] Calendar view
- [ ] Email reminders
- [ ] Event sharing with others
- [ ] Attendee management
- [ ] Recurring events
- [ ] Export events to calendar apps

## License

MIT

## Author

John Onuche (johnichebi)
