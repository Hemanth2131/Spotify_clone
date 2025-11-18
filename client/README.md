# Music Streaming Frontend

A modern music streaming web application built with **React.js** and **Vite**, featuring a Spotify-inspired dark theme with green accents.

## Features

- 🎵 Browse and play songs from your library
- 🎧 Upload new music tracks
- 🎨 Spotify-inspired dark UI with green accents
- ⚡ Fast development experience with Vite
- 📱 Fully responsive design
- 🎚️ Built-in audio player with progress tracking

## Tech Stack

- **React 18.3** - UI framework
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **CSS3** - Styling with custom variables

## Setup

### Prerequisites
- Node.js 16+ and npm

### Installation

1. Clone the repository:
\`\`\`bash
git clone <your-repo-url>
cd music-streaming-frontend
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Create a `.env` file and set your API URL:
\`\`\`bash
VITE_API_URL=http://localhost:5000/api
\`\`\`

### Development

Start the development server:
\`\`\`bash
npm run dev
\`\`\`

The app will open at `http://localhost:5173`

### Build

Build for production:
\`\`\`bash
npm run build
\`\`\`

Preview the production build:
\`\`\`bash
npm run preview
\`\`\`

## Project Structure

\`\`\`
src/
├── components/
│   ├── Navbar.jsx        # Navigation bar
│   └── SongCard.jsx      # Individual song card with player
├── pages/
│   ├── Library.jsx       # Song library/browse page
│   └── Upload.jsx        # Song upload form
├── App.jsx               # Main app component with routing
├── main.jsx              # Entry point
├── App.css               # App-wide styles
└── index.css             # Global styles
\`\`\`

## API Endpoints

The app expects the following API endpoints:

- `GET /api/songs/all` - Fetch all songs
- `POST /api/songs/upload` - Upload a new song (multipart/form-data)

## Song Object Structure

\`\`\`javascript
{
  id: string,           // Unique identifier
  title: string,        // Song title
  artist: string,       // Artist name
  songUrl: string,      // URL to audio file
  coverUrl?: string,    // Optional album cover image URL
  genre?: string,       // Optional genre
  year?: number         // Optional release year
}
\`\`\`

## Environment Variables

Create a `.env` file in the root directory:

\`\`\`
VITE_API_URL=http://localhost:5000/api
\`\`\`

## License

MIT
