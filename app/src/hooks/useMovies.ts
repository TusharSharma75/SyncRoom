import { useState, useCallback } from 'react';
import type { Movie, MovieDetails } from '@/types';

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY || '';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

interface UseMoviesReturn {
  trending: Movie[];
  popular: Movie[];
  topRated: Movie[];
  searchResults: Movie[];
  movieDetails: MovieDetails | null;
  isLoading: boolean;
  error: string | null;
  fetchTrending: () => Promise<void>;
  fetchPopular: (type?: 'movie' | 'tv') => Promise<void>;
  fetchTopRated: (type?: 'movie' | 'tv') => Promise<void>;
  searchMovies: (query: string) => Promise<void>;
  getMovieDetails: (id: string, type?: 'movie' | 'tv') => Promise<void>;
}

export const useMovies = (): UseMoviesReturn => {
  const [trending, setTrending] = useState<Movie[]>([]);
  const [popular, setPopular] = useState<Movie[]>([]);
  const [topRated, setTopRated] = useState<Movie[]>([]);
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [movieDetails, setMovieDetails] = useState<MovieDetails | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWithKey = useCallback(async (endpoint: string, params: Record<string, string> = {}) => {
    const queryParams = new URLSearchParams({
      api_key: TMDB_API_KEY,
      ...params,
    });
    const response = await fetch(`${TMDB_BASE_URL}${endpoint}?${queryParams}`);
    if (!response.ok) throw new Error('Failed to fetch');
    return response.json();
  }, []);

  const fetchTrending = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchWithKey('/trending/all/week');
      setTrending(data.results || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch trending');
    } finally {
      setIsLoading(false);
    }
  }, [fetchWithKey]);

  const fetchPopular = useCallback(async (type: 'movie' | 'tv' = 'movie') => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchWithKey(`/${type}/popular`);
      setPopular(data.results || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch popular');
    } finally {
      setIsLoading(false);
    }
  }, [fetchWithKey]);

  const fetchTopRated = useCallback(async (type: 'movie' | 'tv' = 'movie') => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchWithKey(`/${type}/top_rated`);
      setTopRated(data.results || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch top rated');
    } finally {
      setIsLoading(false);
    }
  }, [fetchWithKey]);

  const searchMovies = useCallback(async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchWithKey('/search/multi', { query, page: '1' });
      setSearchResults(data.results || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search');
    } finally {
      setIsLoading(false);
    }
  }, [fetchWithKey]);

  const getMovieDetails = useCallback(async (id: string, type: 'movie' | 'tv' = 'movie') => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchWithKey(`/${type}/${id}`, {
        append_to_response: 'credits,videos,similar',
      });
      setMovieDetails(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch details');
    } finally {
      setIsLoading(false);
    }
  }, [fetchWithKey]);

  return {
    trending,
    popular,
    topRated,
    searchResults,
    movieDetails,
    isLoading,
    error,
    fetchTrending,
    fetchPopular,
    fetchTopRated,
    searchMovies,
    getMovieDetails,
  };
};

export default useMovies;
