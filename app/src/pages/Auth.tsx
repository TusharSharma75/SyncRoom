import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Film, Users, MessageSquare, Tv, ArrowRight, User } from 'lucide-react';

const Auth = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  
  // Login form
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Register form
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerUsername, setRegisterUsername] = useState('');
  
  // Guest form
  const [guestName, setGuestName] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // Mock login - in production, call authAPI.login
      const mockUser = {
        id: '1',
        email: loginEmail,
        username: loginEmail.split('@')[0],
        avatar: '',
        favorites: [],
        settings: {
          language: 'en',
          subtitleLanguage: 'en',
          autoPlay: true,
          defaultQuality: 'auto',
        },
      };
      
      login(mockUser, 'mock-token');
      toast.success('Welcome back!');
      navigate('/');
    } catch (error) {
      toast.error('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const mockUser = {
        id: '1',
        email: registerEmail,
        username: registerUsername,
        avatar: '',
        favorites: [],
        settings: {
          language: 'en',
          subtitleLanguage: 'en',
          autoPlay: true,
          defaultQuality: 'auto',
        },
      };
      
      login(mockUser, 'mock-token');
      toast.success('Account created successfully!');
      navigate('/');
    } catch (error) {
      toast.error('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuestLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const mockUser = {
        id: 'guest-' + Date.now(),
        username: guestName || 'Guest',
        avatar: '',
        favorites: [],
        settings: {
          language: 'en',
          subtitleLanguage: 'en',
          autoPlay: true,
          defaultQuality: 'auto',
        },
      };
      
      login(mockUser, 'guest-token');
      toast.success('Welcome, Guest!');
      navigate('/');
    } catch (error) {
      toast.error('Failed to join as guest.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    toast.info('Google OAuth would open here');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-syncroom-bg-primary via-syncroom-bg-secondary to-syncroom-bg-primary flex">
      {/* Left Side - Hero */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center items-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-syncroom-accent-purple/20 via-transparent to-syncroom-accent-cyan/20" />
        
        <div className="relative z-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-16 h-16 rounded-2xl gradient-purple flex items-center justify-center">
              <Film className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-gradient">SyncRoom</h1>
          </div>
          
          <p className="text-2xl text-syncroom-text-secondary mb-12">
            Watch Together. Talk Together.
          </p>
          
          <div className="grid grid-cols-2 gap-6 max-w-md mx-auto">
            <div className="glass-card p-6 rounded-2xl text-center">
              <Users className="w-8 h-8 text-syncroom-accent-purple mx-auto mb-3" />
              <p className="text-sm text-syncroom-text-secondary">Video Calls</p>
            </div>
            <div className="glass-card p-6 rounded-2xl text-center">
              <Film className="w-8 h-8 text-syncroom-accent-cyan mx-auto mb-3" />
              <p className="text-sm text-syncroom-text-secondary">Watch Parties</p>
            </div>
            <div className="glass-card p-6 rounded-2xl text-center">
              <MessageSquare className="w-8 h-8 text-syncroom-accent-purple mx-auto mb-3" />
              <p className="text-sm text-syncroom-text-secondary">Live Chat</p>
            </div>
            <div className="glass-card p-6 rounded-2xl text-center">
              <Tv className="w-8 h-8 text-syncroom-accent-cyan mx-auto mb-3" />
              <p className="text-sm text-syncroom-text-secondary">Live TV</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Auth Forms */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
        <Card className="w-full max-w-md bg-syncroom-bg-card border-white/10">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-white">Welcome to SyncRoom</CardTitle>
            <CardDescription className="text-syncroom-text-secondary">
              Sign in to start watching together
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-syncroom-bg-secondary">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="register">Register</TabsTrigger>
                <TabsTrigger value="guest">Guest</TabsTrigger>
              </TabsList>

              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email">Email</Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="you@example.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="bg-syncroom-bg-secondary border-white/10"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password">Password</Label>
                    <Input
                      id="login-password"
                      type="password"
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="bg-syncroom-bg-secondary border-white/10"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full gradient-purple hover:opacity-90"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Signing in...' : 'Sign In'}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  
                  <div className="relative my-4">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-white/10" />
                    </div>
                    <div className="relative flex justify-center text-xs">
                      <span className="bg-syncroom-bg-card px-2 text-syncroom-text-secondary">Or continue with</span>
                    </div>
                  </div>
                  
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full border-white/10 hover:bg-white/5"
                    onClick={handleGoogleLogin}
                  >
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    Google
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="register">
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="register-username">Username</Label>
                    <Input
                      id="register-username"
                      type="text"
                      placeholder="johndoe"
                      value={registerUsername}
                      onChange={(e) => setRegisterUsername(e.target.value)}
                      className="bg-syncroom-bg-secondary border-white/10"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-email">Email</Label>
                    <Input
                      id="register-email"
                      type="email"
                      placeholder="you@example.com"
                      value={registerEmail}
                      onChange={(e) => setRegisterEmail(e.target.value)}
                      className="bg-syncroom-bg-secondary border-white/10"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-password">Password</Label>
                    <Input
                      id="register-password"
                      type="password"
                      placeholder="••••••••"
                      value={registerPassword}
                      onChange={(e) => setRegisterPassword(e.target.value)}
                      className="bg-syncroom-bg-secondary border-white/10"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full gradient-purple hover:opacity-90"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Creating account...' : 'Create Account'}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="guest">
                <form onSubmit={handleGuestLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="guest-name">Your Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-syncroom-text-secondary" />
                      <Input
                        id="guest-name"
                        type="text"
                        placeholder="Enter your name"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="bg-syncroom-bg-secondary border-white/10 pl-10"
                      />
                    </div>
                  </div>
                  <p className="text-sm text-syncroom-text-secondary">
                    Join as a guest to quickly enter rooms without creating an account.
                  </p>
                  <Button
                    type="submit"
                    className="w-full gradient-purple hover:opacity-90"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Joining...' : 'Join as Guest'}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Auth;
