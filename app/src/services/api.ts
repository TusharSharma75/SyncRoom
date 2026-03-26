import axios from 'axios';
import type { Room, User } from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('syncroom-token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('syncroom-token');
      window.location.href = '/auth';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  
  register: (email: string, password: string, username: string) =>
    api.post('/auth/register', { email, password, username }),
  
  googleAuth: (googleId: string, email: string, username: string, avatar?: string) =>
    api.post('/auth/google', { googleId, email, username, avatar }),
  
  logout: () => api.post('/auth/logout'),
  
  refreshToken: (token: string) =>
    api.post('/auth/refresh-token', { token }),
  
  resetPassword: (email: string) =>
    api.post('/auth/reset-password', { email }),
};

// Room API
export const roomAPI = {
  createRoom: (data: {
    name: string;
    description?: string;
    maxParticipants?: number;
    isPrivate?: boolean;
    password?: string;
  }) => api.post('/rooms/create', data),
  
  getRoom: (roomId: string) => api.get(`/rooms/${roomId}`),
  
  joinRoom: (code: string, password?: string, guestName?: string) =>
    api.post('/rooms/join', { code, password, guestName }),
  
  deleteRoom: (roomId: string) => api.delete(`/rooms/${roomId}`),
  
  updateSettings: (roomId: string, settings: Partial<Room>) =>
    api.patch(`/rooms/${roomId}/settings`, settings),
  
  getParticipants: (roomId: string) =>
    api.get(`/rooms/${roomId}/participants`),
  
  kickParticipant: (roomId: string, userId: string) =>
    api.post(`/rooms/${roomId}/kick/${userId}`),
};

// Movie API
export const movieAPI = {
  getTrending: () => api.get('/movies/trending'),
  
  getPopular: (type: 'movie' | 'tv' = 'movie') =>
    api.get('/movies/popular', { params: { type } }),
  
  getTopRated: (type: 'movie' | 'tv' = 'movie') =>
    api.get('/movies/top-rated', { params: { type } }),
  
  searchMovies: (query: string, page: number = 1) =>
    api.get('/movies/search', { params: { q: query, page } }),
  
  getMovieDetails: (movieId: string, type: 'movie' | 'tv' = 'movie') =>
    api.get(`/movies/${movieId}`, { params: { type } }),
  
  getStreamUrl: (movieId: string, type: 'movie' | 'tv', season?: number, episode?: number) =>
    api.get(`/movies/${movieId}/stream-url`, { params: { type, season, episode } }),
  
  getSubtitles: (movieId: string) =>
    api.get(`/movies/${movieId}/subtitles`),
  
  getByGenre: (genreId: string, type: 'movie' | 'tv' = 'movie', page: number = 1) =>
    api.get(`/movies/genre/${genreId}`, { params: { type, page } }),
  
  getEpisode: (showId: string, season: number, episode: number) =>
    api.get(`/tv/${showId}/season/${season}/episode/${episode}`),
};

// User API
export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  
  updateProfile: (data: Partial<User>) =>
    api.patch('/users/profile', data),
  
  getWatchHistory: () => api.get('/users/watch-history'),
  
  addFavorite: (movieId: string) =>
    api.post(`/users/favorites/${movieId}`),
  
  removeFavorite: (movieId: string) =>
    api.delete(`/users/favorites/${movieId}`),
};

export default api;
