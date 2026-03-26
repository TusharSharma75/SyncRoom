import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  ArrowLeft, 
  Film, 
  Star,
  Calendar
} from 'lucide-react';
import { useMovies } from '@/hooks/useMovies';
import { formatDate } from '@/utils/formatTime';
import type { Movie } from '@/types';

const GENRES = [
  { id: 28, name: 'Action' },
  { id: 35, name: 'Comedy' },
  { id: 27, name: 'Horror' },
  { id: 10749, name: 'Romance' },
  { id: 878, name: 'Sci-Fi' },
  { id: 53, name: 'Thriller' },
  { id: 16, name: 'Animation' },
  { id: 99, name: 'Documentary' },
];

const Browse = () => {
  const navigate = useNavigate();
  const { 
    trending, 
    popular, 
    topRated, 
    searchResults, 
    isLoading, 
    fetchTrending, 
    fetchPopular, 
    fetchTopRated,
    searchMovies 
  } = useMovies();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'trending' | 'popular' | 'toprated'>('trending');

  useEffect(() => {
    fetchTrending();
    fetchPopular();
    fetchTopRated();
  }, [fetchTrending, fetchPopular, fetchTopRated]);

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      searchMovies(searchQuery);
    }
  }, [searchQuery, searchMovies]);

  const getMoviesToDisplay = () => {
    if (searchQuery && searchResults.length > 0) return searchResults;
    switch (activeTab) {
      case 'popular': return popular;
      case 'toprated': return topRated;
      default: return trending;
    }
  };

  const MovieCard = ({ movie }: { movie: Movie }) => (
    <div 
      className="group cursor-pointer"
      onClick={() => navigate(`/movie/${movie.id}`)}
    >
      <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-syncroom-bg-secondary">
        {movie.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title || movie.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Film className="w-16 h-16 text-syncroom-text-secondary" />
          </div>
        )}
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-medium">{movie.vote_average?.toFixed(1)}</span>
            </div>
            <p className="text-xs text-white/80 line-clamp-2">{movie.overview}</p>
          </div>
        </div>
        
        {/* Rating Badge */}
        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
          <span className="text-xs font-medium">{movie.vote_average?.toFixed(1)}</span>
        </div>
      </div>
      
      <div className="mt-3">
        <h3 className="text-white font-medium truncate group-hover:text-syncroom-accent-purple transition-colors">
          {movie.title || movie.name}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <Calendar className="w-3 h-3 text-syncroom-text-secondary" />
          <span className="text-xs text-syncroom-text-secondary">
            {formatDate(movie.release_date || movie.first_air_date || '')}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-syncroom-bg-primary">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/')}
                className="text-white hover:bg-white/10"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <h1 className="text-xl font-bold text-white hidden sm:block">Browse</h1>
            </div>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex-1 max-w-xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-syncroom-text-secondary" />
                <Input
                  placeholder="Search movies, shows, actors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-syncroom-bg-secondary border-white/10 text-white"
                />
              </div>
            </form>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto scrollbar-hide">
          <Button
            variant={activeTab === 'trending' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('trending')}
            className={activeTab === 'trending' ? 'gradient-purple' : 'text-syncroom-text-secondary'}
          >
            Trending
          </Button>
          <Button
            variant={activeTab === 'popular' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('popular')}
            className={activeTab === 'popular' ? 'gradient-purple' : 'text-syncroom-text-secondary'}
          >
            Popular
          </Button>
          <Button
            variant={activeTab === 'toprated' ? 'default' : 'ghost'}
            onClick={() => setActiveTab('toprated')}
            className={activeTab === 'toprated' ? 'gradient-purple' : 'text-syncroom-text-secondary'}
          >
            Top Rated
          </Button>
        </div>

        {/* Genres */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto scrollbar-hide pb-2">
          <Button
            variant={selectedGenre === null ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedGenre(null)}
            className={selectedGenre === null ? 'gradient-purple' : 'border-white/10'}
          >
            All
          </Button>
          {GENRES.map((genre) => (
            <Button
              key={genre.id}
              variant={selectedGenre === genre.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedGenre(genre.id)}
              className={selectedGenre === genre.id ? 'gradient-purple' : 'border-white/10'}
            >
              {genre.name}
            </Button>
          ))}
        </div>

        {/* Movies Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {Array(12).fill(0).map((_, i) => (
              <div key={i} className="aspect-[2/3] rounded-xl bg-syncroom-bg-secondary animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {getMoviesToDisplay().map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && getMoviesToDisplay().length === 0 && (
          <div className="text-center py-16">
            <Film className="w-16 h-16 text-syncroom-text-secondary mx-auto mb-4" />
            <h3 className="text-xl font-medium text-white mb-2">No movies found</h3>
            <p className="text-syncroom-text-secondary">Try adjusting your search or filters</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Browse;
