import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { 
  Film, 
  Video, 
  LogIn, 
  Search, 
  TrendingUp, 
  Star, 
  Clock,
  Settings,
  User,
  LogOut,
  Tv
} from 'lucide-react';
import { useMovies } from '@/hooks/useMovies';
import { formatDate } from '@/utils/formatTime';
import type { Movie } from '@/types';

const Home = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { trending, popular, fetchTrending, fetchPopular, isLoading } = useMovies();
  const [joinCode, setJoinCode] = useState('');

  useEffect(() => {
    fetchTrending();
    fetchPopular();
  }, [fetchTrending, fetchPopular]);

  const handleJoinRoom = () => {
    if (joinCode.trim().length === 6) {
      navigate(`/room/${joinCode.toUpperCase()}`);
    } else {
      toast.error('Please enter a valid 6-digit room code');
    }
  };

  const handleCreateVideoCall = () => {
    const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    navigate(`/room/${roomCode}?type=vc`);
  };

  const handleCreateWatchParty = () => {
    const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    navigate(`/watch-party/${roomCode}`);
  };

  const handleLogout = () => {
    logout();
    navigate('/auth');
    toast.success('Logged out successfully');
  };

  const MovieCard = ({ movie }: { movie: Movie }) => (
    <div 
      className="flex-shrink-0 w-40 cursor-pointer group"
      onClick={() => navigate(`/movie/${movie.id}`)}
    >
      <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-syncroom-bg-secondary">
        {movie.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
            alt={movie.title || movie.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Film className="w-12 h-12 text-syncroom-text-secondary" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <p className="mt-2 text-sm font-medium text-white truncate">{movie.title || movie.name}</p>
      <p className="text-xs text-syncroom-text-secondary">
        {formatDate(movie.release_date || movie.first_air_date || '')}
      </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-syncroom-bg-primary">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-purple flex items-center justify-center">
                <Film className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gradient hidden sm:block">SyncRoom</span>
            </div>

            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                className="text-syncroom-text-secondary hover:text-white"
                onClick={() => navigate('/browse')}
              >
                <Search className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-syncroom-text-secondary hover:text-white"
                onClick={() => navigate('/live-tv')}
              >
                <Tv className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-syncroom-text-secondary hover:text-white"
                onClick={() => navigate('/settings')}
              >
                <Settings className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-2 pl-4 border-l border-white/10">
                <div className="w-8 h-8 rounded-full bg-syncroom-accent-purple/20 flex items-center justify-center">
                  <User className="w-4 h-4 text-syncroom-accent-purple" />
                </div>
                <span className="text-sm text-white hidden sm:block">{user?.username}</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-syncroom-text-secondary hover:text-white"
                onClick={handleLogout}
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Actions */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Create Video Call */}
            <button
              onClick={handleCreateVideoCall}
              className="glass-card p-6 rounded-2xl text-left hover:bg-white/5 transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-syncroom-accent-purple/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Video className="w-6 h-6 text-syncroom-accent-purple" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">Video Call</h3>
              <p className="text-sm text-syncroom-text-secondary">Start a new meeting</p>
            </button>

            {/* Create Watch Party */}
            <button
              onClick={handleCreateWatchParty}
              className="glass-card p-6 rounded-2xl text-left hover:bg-white/5 transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-syncroom-accent-cyan/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Film className="w-6 h-6 text-syncroom-accent-cyan" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">Watch Party</h3>
              <p className="text-sm text-syncroom-text-secondary">Watch movies together</p>
            </button>

            {/* Join Room */}
            <Dialog>
              <DialogTrigger asChild>
                <button className="glass-card p-6 rounded-2xl text-left hover:bg-white/5 transition-colors group">
                  <div className="w-12 h-12 rounded-xl bg-syncroom-success/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <LogIn className="w-6 h-6 text-syncroom-success" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1">Join Room</h3>
                  <p className="text-sm text-syncroom-text-secondary">Enter with code</p>
                </button>
              </DialogTrigger>
              <DialogContent className="bg-syncroom-bg-card border-white/10">
                <DialogHeader>
                  <DialogTitle className="text-white">Join a Room</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <Input
                    placeholder="Enter 6-digit code"
                    value={joinCode}
                    onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                    className="bg-syncroom-bg-secondary border-white/10 text-white text-center text-2xl tracking-widest"
                    maxLength={6}
                  />
                  <Button
                    onClick={handleJoinRoom}
                    className="w-full gradient-purple"
                    disabled={joinCode.length !== 6}
                  >
                    Join Room
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            {/* Browse Movies */}
            <button
              onClick={() => navigate('/browse')}
              className="glass-card p-6 rounded-2xl text-left hover:bg-white/5 transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-syncroom-warning/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Search className="w-6 h-6 text-syncroom-warning" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">Browse</h3>
              <p className="text-sm text-syncroom-text-secondary">Discover movies & shows</p>
            </button>
          </div>
        </section>

        {/* Join Code Input */}
        <section className="mb-12">
          <div className="glass-card p-6 rounded-2xl">
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <div className="flex-1 w-full">
                <Input
                  placeholder="Enter room code to join"
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                  className="bg-syncroom-bg-secondary border-white/10 text-white"
                  maxLength={6}
                />
              </div>
              <Button
                onClick={handleJoinRoom}
                className="w-full sm:w-auto gradient-purple"
                disabled={joinCode.length !== 6}
              >
                <LogIn className="w-4 h-4 mr-2" />
                Join Room
              </Button>
            </div>
          </div>
        </section>

        {/* Trending Movies */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-syncroom-accent-purple" />
              Trending Now
            </h2>
            <Button
              variant="ghost"
              className="text-syncroom-accent-purple hover:text-syncroom-accent-purple/80"
              onClick={() => navigate('/browse')}
            >
              See All
            </Button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin">
            {isLoading ? (
              Array(6).fill(0).map((_, i) => (
                <div key={i} className="flex-shrink-0 w-40">
                  <div className="aspect-[2/3] rounded-xl bg-syncroom-bg-secondary animate-pulse" />
                  <div className="mt-2 h-4 w-3/4 bg-syncroom-bg-secondary animate-pulse rounded" />
                </div>
              ))
            ) : (
              trending.slice(0, 10).map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))
            )}
          </div>
        </section>

        {/* Popular Movies */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Star className="w-6 h-6 text-syncroom-accent-cyan" />
              Popular
            </h2>
            <Button
              variant="ghost"
              className="text-syncroom-accent-cyan hover:text-syncroom-accent-cyan/80"
              onClick={() => navigate('/browse')}
            >
              See All
            </Button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin">
            {isLoading ? (
              Array(6).fill(0).map((_, i) => (
                <div key={i} className="flex-shrink-0 w-40">
                  <div className="aspect-[2/3] rounded-xl bg-syncroom-bg-secondary animate-pulse" />
                  <div className="mt-2 h-4 w-3/4 bg-syncroom-bg-secondary animate-pulse rounded" />
                </div>
              ))
            ) : (
              popular.slice(0, 10).map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))
            )}
          </div>
        </section>

        {/* Recent Activity */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Clock className="w-6 h-6 text-syncroom-text-secondary" />
            Recent Activity
          </h2>
          <div className="glass-card p-8 rounded-2xl text-center">
            <div className="w-16 h-16 rounded-full bg-syncroom-bg-secondary flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-syncroom-text-secondary" />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">No recent activity</h3>
            <p className="text-syncroom-text-secondary mb-4">
              Start watching or join a room to see your activity here
            </p>
            <Button
              onClick={() => navigate('/browse')}
              variant="outline"
              className="border-white/10 hover:bg-white/5"
            >
              Browse Movies
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
