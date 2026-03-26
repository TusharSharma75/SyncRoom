// User Types
export interface User {
  id: string;
  email?: string;
  username: string;
  avatar?: string;
  favorites: string[];
  settings: UserSettings;
}

export interface UserSettings {
  language: string;
  subtitleLanguage: string;
  autoPlay: boolean;
  defaultQuality: string;
}

// Room Types
export interface Room {
  code: string;
  name: string;
  description?: string;
  host: string;
  maxParticipants: number;
  isPrivate: boolean;
  isLocked: boolean;
  participants: Participant[];
  currentMedia?: CurrentMedia;
  createdAt: string;
}

export interface Participant {
  user?: User;
  guestName?: string;
  isHost: boolean;
  isMuted: boolean;
  isVideoOff: boolean;
  joinedAt: string;
}

export interface CurrentMedia {
  type: 'movie' | 'tv' | 'local' | 'youtube' | 'screenshare';
  source: string;
  currentTime: number;
  isPlaying: boolean;
  playbackSpeed: number;
}

// Movie Types
export interface Movie {
  id: number;
  title?: string;
  name?: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date?: string;
  first_air_date?: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  media_type?: 'movie' | 'tv';
}

export interface MovieDetails extends Movie {
  genres: Genre[];
  runtime?: number;
  episode_run_time?: number[];
  number_of_seasons?: number;
  number_of_episodes?: number;
  credits: {
    cast: Cast[];
    crew: Crew[];
  };
  videos: {
    results: Video[];
  };
  similar: {
    results: Movie[];
  };
}

export interface Genre {
  id: number;
  name: string;
}

export interface Cast {
  id: number;
  name: string;
  character: string;
  profile_path: string;
}

export interface Crew {
  id: number;
  name: string;
  job: string;
}

export interface Video {
  key: string;
  name: string;
  type: string;
}

// Chat Types
export interface ChatMessage {
  id: string;
  message: string;
  userId: string;
  username: string;
  timestamp: string;
}

export interface Reaction {
  reaction: string;
  userId: string;
  timestamp: number;
}

// Stream Types
export interface StreamSource {
  url: string;
  quality: string;
  label: string;
}

// IPTV Types
export interface IPTVChannel {
  id: string;
  name: string;
  url: string;
  category: string;
  country: string;
  language: string;
  logo?: string;
}

// WebRTC Types
export interface PeerConnection {
  id: string;
  connection: RTCPeerConnection;
  stream?: MediaStream;
}
