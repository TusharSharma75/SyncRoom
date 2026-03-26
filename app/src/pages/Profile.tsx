import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { 
  ArrowLeft, 
  Mail, 
  Film, 
  Users, 
  Clock,
  Heart,
  Settings,
  Camera,
  Edit2,
  LogOut
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout, updateUser } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [username, setUsername] = useState(user?.username || '');
  const [email, setEmail] = useState(user?.email || '');

  const handleSave = () => {
    updateUser({ username, email });
    setIsEditing(false);
    toast.success('Profile updated successfully');
  };

  const handleLogout = () => {
    logout();
    navigate('/auth');
    toast.success('Logged out successfully');
  };

  const stats = [
    { label: 'Hours Watched', value: '24.5', icon: Clock },
    { label: 'Rooms Joined', value: '12', icon: Users },
    { label: 'Favorites', value: user?.favorites?.length.toString() || '0', icon: Heart },
    { label: 'Movies', value: '48', icon: Film },
  ];

  return (
    <div className="min-h-screen bg-syncroom-bg-primary">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/')}
                className="text-white hover:bg-white/10"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <h1 className="text-xl font-bold text-white">Profile</h1>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/settings')}
              className="text-syncroom-text-secondary"
            >
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="glass-card rounded-2xl p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Avatar */}
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-syncroom-accent-purple to-syncroom-accent-cyan flex items-center justify-center">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.username}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <span className="text-4xl font-bold text-white">
                    {user?.username?.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              <button className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-syncroom-bg-card border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
                <Camera className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Info */}
            <div className="flex-1 text-center md:text-left">
              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-syncroom-text-secondary mb-1 block">Username</label>
                    <Input
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="bg-syncroom-bg-secondary border-white/10 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-syncroom-text-secondary mb-1 block">Email</label>
                    <Input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-syncroom-bg-secondary border-white/10 text-white"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleSave} className="gradient-purple">
                      Save Changes
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setIsEditing(false)}
                      className="border-white/10"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                    <h2 className="text-3xl font-bold text-white">{user?.username}</h2>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <Edit2 className="w-4 h-4 text-syncroom-text-secondary" />
                    </button>
                  </div>
                  <p className="text-syncroom-text-secondary flex items-center justify-center md:justify-start gap-2">
                    <Mail className="w-4 h-4" />
                    {user?.email || 'No email set'}
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/10">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-syncroom-bg-secondary flex items-center justify-center mx-auto mb-2">
                    <Icon className="w-6 h-6 text-syncroom-accent-purple" />
                  </div>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-syncroom-text-secondary">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="history" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-syncroom-bg-card">
            <TabsTrigger value="history">Watch History</TabsTrigger>
            <TabsTrigger value="favorites">Favorites</TabsTrigger>
            <TabsTrigger value="rooms">Rooms</TabsTrigger>
          </TabsList>

          <TabsContent value="history">
            <div className="glass-card rounded-2xl p-8 text-center">
              <Clock className="w-16 h-16 text-syncroom-text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-medium text-white mb-2">No watch history</h3>
              <p className="text-syncroom-text-secondary mb-4">
                Start watching movies to see your history here
              </p>
              <Button onClick={() => navigate('/browse')} className="gradient-purple">
                Browse Movies
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="favorites">
            <div className="glass-card rounded-2xl p-8 text-center">
              <Heart className="w-16 h-16 text-syncroom-text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-medium text-white mb-2">No favorites yet</h3>
              <p className="text-syncroom-text-secondary mb-4">
                Add movies to your favorites to see them here
              </p>
              <Button onClick={() => navigate('/browse')} className="gradient-purple">
                Browse Movies
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="rooms">
            <div className="glass-card rounded-2xl p-8 text-center">
              <Users className="w-16 h-16 text-syncroom-text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-medium text-white mb-2">No rooms yet</h3>
              <p className="text-syncroom-text-secondary mb-4">
                Create or join rooms to see them here
              </p>
              <Button onClick={() => navigate('/')} className="gradient-purple">
                Go to Dashboard
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        {/* Logout */}
        <div className="mt-8 text-center">
          <Button
            variant="outline"
            className="border-red-500/50 text-red-500 hover:bg-red-500/10"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Log Out
          </Button>
        </div>
      </main>
    </div>
  );
};

export default Profile;
