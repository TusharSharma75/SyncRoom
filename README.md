# SyncRoom 🎬

**Watch Together. Talk Together.**

SyncRoom is a complete, production-ready Watch Party + Video Conferencing + Streaming application for both Web and Mobile platforms.

![SyncRoom](https://lpimdfjh6bciu.ok.kimi.link)

## 🚀 Live Demo

**Web App**: [https://lpimdfjh6bciu.ok.kimi.link](https://lpimdfjh6bciu.ok.kimi.link)

## ✨ Features

### 🎥 Video Conferencing
- Real-time HD video & audio via WebRTC
- P2P for rooms under 6 users
- Screen sharing (desktop + tab)
- Mute/unmute, camera on/off controls
- Grid view, speaker view layouts
- In-call chat

### 🍿 Watch Party
- Synchronized video playback across all participants
- Socket.IO sync engine for play/pause/seek events
- Chat with emoji reactions
- Host controls for playback
- Multi-source streaming support

### 🎬 Movie Browser
- TMDB API integration
- Trending, Popular, Top Rated sections
- Genre & language filters
- Search functionality
- Movie details with cast, trailers, similar movies

### 📺 Live TV (IPTV)
- Browse channels by category
- Favorites list
- Watch live TV alone or with friends

### 👤 User Features
- Email/Password & Google OAuth authentication
- Guest mode
- User profiles with watch history
- Favorites list
- Settings & preferences

## 🏗️ Tech Stack

### Web App
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: Zustand
- **Routing**: React Router v6
- **WebRTC**: Native browser API
- **Socket.IO**: Real-time communication

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Real-time**: Socket.IO
- **Database**: MongoDB (Mongoose)
- **Authentication**: JWT

### Mobile App (Flutter)
- Framework structure included
- See `/mobile` directory

## 📁 Project Structure

```
syncroom/
├── web/                    # React web application
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── store/          # Zustand stores
│   │   ├── services/       # API & Socket services
│   │   ├── types/          # TypeScript types
│   │   └── utils/          # Utility functions
│   └── dist/               # Production build
│
├── backend/                # Node.js + Express server
│   └── src/
│       ├── controllers/    # Route controllers
│       ├── models/         # MongoDB models
│       ├── routes/         # API routes
│       ├── socket/         # Socket.IO handlers
│       └── services/       # External API services
│
└── mobile/                 # Flutter app structure
    └── lib/
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- TMDB API key

### Web App Setup

1. **Install dependencies**
```bash
cd web
npm install
```

2. **Environment variables**
Create `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
VITE_TMDB_API_KEY=your_tmdb_api_key
```

3. **Run development server**
```bash
npm run dev
```

### Backend Setup

1. **Install dependencies**
```bash
cd backend
npm install
```

2. **Environment variables**
Create `.env` file:
```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret
MONGODB_URI=your_mongodb_uri
TMDB_API_KEY=your_tmdb_api_key
CLIENT_URL=http://localhost:5173
```

3. **Run server**
```bash
npm run dev
```

## 🎨 Design System

### Colors
- **Background Primary**: `#0A0A0F`
- **Background Secondary**: `#13131A`
- **Card Background**: `#1C1C27`
- **Accent Purple**: `#7C3AED`
- **Accent Cyan**: `#06B6D4`
- **Text Primary**: `#FFFFFF`
- **Text Secondary**: `#94A3B8`

### Typography
- **Font**: Inter
- **Dark Mode**: Only (no light mode)

## 📱 Screenshots

### Authentication
- Login/Register/Guest tabs
- Google OAuth integration
- Modern dark UI

### Home Dashboard
- Quick action buttons
- Join room input
- Trending movies carousel
- Recently watched section

### Video Conferencing Room
- Video grid layout
- Mute/camera/screen share controls
- In-call chat panel
- Participant management

### Watch Party
- Synchronized video player
- Chat with reactions
- Host controls
- Multi-source streaming

### Movie Browser
- Grid layout with posters
- Genre filters
- Search functionality
- Movie details page

## 🔌 API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/google`
- `POST /api/auth/logout`

### Rooms
- `POST /api/rooms/create`
- `GET /api/rooms/:roomId`
- `POST /api/rooms/join`
- `DELETE /api/rooms/:roomId`

### Movies
- `GET /api/movies/trending`
- `GET /api/movies/popular`
- `GET /api/movies/search?q={query}`
- `GET /api/movies/:movieId`

## 🔗 Socket.IO Events

### Room Events
- `room:join`
- `room:leave`
- `room:user-joined`
- `room:user-left`

### Sync Events
- `sync:play`
- `sync:pause`
- `sync:seek`
- `sync:resync`

### Chat Events
- `chat:message`
- `chat:reaction`
- `chat:typing`

### WebRTC Signaling
- `webrtc:offer`
- `webrtc:answer`
- `webrtc:ice-candidate`

## 🚢 Deployment

### Web (Vercel)
```bash
cd web
vercel --prod
```

### Backend (Render/Railway)
1. Connect GitHub repo
2. Set environment variables
3. Deploy

## 📝 License

MIT License - feel free to use for personal or commercial projects.

## 🙏 Credits

- [TMDB](https://www.themoviedb.org/) for movie data
- [shadcn/ui](https://ui.shadcn.com/) for UI components
- [Lucide](https://lucide.dev/) for icons

---

**Built with ❤️ by the SyncRoom Team**
