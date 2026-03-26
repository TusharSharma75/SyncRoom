import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { 
  ArrowLeft, 
  Play, 
  Users, 
  Star, 
  Clock, 
  Calendar, 
  Heart,
  Share2,
  Film
} from 'lucide-react';
import { useMovies } from '@/hooks/useMovies';
import { formatDate, formatDuration } from '@/utils/formatTime';
import type { Movie } from '@/types';

const MovieDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { movieDetails, getMovieDetails, isLoading } = useMovies();
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (id) {
      getMovieDetails(id, 'movie');
    }
  }, [id, getMovieDetails]);

  const handleWatchNow = () => {
    const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    navigate(`/watch-party/${roomCode}?movie=${id}`);
  };

  const handleWatchWithFriends = () => {
    const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    navigate(`/watch-party/${roomCode}?movie=${id}`);
    toast.success('Watch party room created!');
  };

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-syncroom-bg-primary flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-syncroom-accent-purple border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!movieDetails) {
    return (
      <div className="min-h-screen bg-syncroom-bg-primary flex flex-col items-center justify-center">
        <Film className="w-16 h-16 text-syncroom-text-secondary mb-4" />
        <h2 className="text-xl text-white mb-2">Movie not found</h2>
        <Button onClick={() => navigate('/browse')} variant="outline">
          Browse Movies
        </Button>
      </div>
    );
  }

  const backdropUrl = movieDetails.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movieDetails.backdrop_path}`
    : null;

  const posterUrl = movieDetails.poster_path
    ? `https://image.tmdb.org/t/p/w500${movieDetails.poster_path}`
    : null;

  return (
    <div className="min-h-screen bg-syncroom-bg-primary">
      {/* Backdrop */}
      {backdropUrl && (
        <div className="relative h-[50vh] lg:h-[60vh]">
          <img
            src={backdropUrl}
            alt={movieDetails.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-syncroom-bg-primary via-syncroom-bg-primary/50 to-transparent" />
          
          {/* Back Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="absolute top-4 left-4 text-white bg-black/30 backdrop-blur-sm hover:bg-black/50"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </div>
      )}

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Poster */}
          <div className="flex-shrink-0 mx-auto lg:mx-0">
            <div className="w-64 aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl">
              {posterUrl ? (
                <img
                  src={posterUrl}
                  alt={movieDetails.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-syncroom-bg-secondary flex items-center justify-center">
                  <Film className="w-16 h-16 text-syncroom-text-secondary" />
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4">
              {movieDetails.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <span className="text-white font-medium">{movieDetails.vote_average?.toFixed(1)}</span>
                <span className="text-syncroom-text-secondary">({movieDetails.vote_count})</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-syncroom-text-secondary" />
                <span className="text-syncroom-text-secondary">
                  {formatDuration(movieDetails.runtime || 0)}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-syncroom-text-secondary" />
                <span className="text-syncroom-text-secondary">
                  {formatDate(movieDetails.release_date || '')}
                </span>
              </div>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-6">
              {movieDetails.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="px-3 py-1 rounded-full bg-syncroom-accent-purple/20 text-syncroom-accent-purple text-sm"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            {/* Overview */}
            <p className="text-syncroom-text-secondary text-lg mb-8 leading-relaxed">
              {movieDetails.overview}
            </p>

            {/* Actions */}
            <div className="flex flex-wrap gap-4 mb-8">
              <Button
                size="lg"
                className="gradient-purple hover:opacity-90"
                onClick={handleWatchNow}
              >
                <Play className="w-5 h-5 mr-2" />
                Watch Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/10 hover:bg-white/5"
                onClick={handleWatchWithFriends}
              >
                <Users className="w-5 h-5 mr-2" />
                Watch with Friends
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className={isFavorite ? 'text-red-500' : 'text-syncroom-text-secondary'}
                onClick={handleToggleFavorite}
              >
                <Heart className={`w-6 h-6 ${isFavorite ? 'fill-red-500' : ''}`} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-syncroom-text-secondary"
                onClick={handleShare}
              >
                <Share2 className="w-6 h-6" />
              </Button>
            </div>

            {/* Cast */}
            {movieDetails.credits?.cast && movieDetails.credits.cast.length > 0 && (
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-white mb-4">Cast</h3>
                <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
                  {movieDetails.credits.cast.slice(0, 10).map((actor) => (
                    <div key={actor.id} className="flex-shrink-0 text-center w-24">
                      <div className="w-24 h-24 rounded-full overflow-hidden bg-syncroom-bg-secondary mb-2">
                        {actor.profile_path ? (
                          <img
                            src={`https://image.tmdb.org/t/p/w200${actor.profile_path}`}
                            alt={actor.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="text-2xl text-syncroom-text-secondary">
                              {actor.name.charAt(0)}
                            </span>
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-white truncate">{actor.name}</p>
                      <p className="text-xs text-syncroom-text-secondary truncate">{actor.character}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Trailer */}
            {movieDetails.videos?.results && movieDetails.videos.results.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold text-white mb-4">Trailer</h3>
                <div className="aspect-video rounded-xl overflow-hidden bg-syncroom-bg-secondary">
                  <iframe
                    src={`https://www.youtube.com/embed/${movieDetails.videos.results[0].key}`}
                    title="Trailer"
                    className="w-full h-full"
                    allowFullScreen
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Similar Movies */}
        {movieDetails.similar?.results && movieDetails.similar.results.length > 0 && (
          <div className="mt-12">
            <h3 className="text-xl font-semibold text-white mb-4">Similar Movies</h3>
            <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4">
              {movieDetails.similar.results.slice(0, 10).map((movie: Movie) => (
                <div
                  key={movie.id}
                  className="flex-shrink-0 w-40 cursor-pointer group"
                  onClick={() => navigate(`/movie/${movie.id}`)}
                >
                  <div className="aspect-[2/3] rounded-xl overflow-hidden bg-syncroom-bg-secondary">
                    {movie.poster_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                        alt={movie.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Film className="w-12 h-12 text-syncroom-text-secondary" />
                      </div>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-white truncate">{movie.title}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetail;
