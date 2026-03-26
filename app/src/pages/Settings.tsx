import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { 
  ArrowLeft, 
  Settings2, 
  Bell, 
  Moon, 
  Globe, 
  Subtitles,
  Play,
  Video,
  Shield,
  UserX
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'ru', name: 'Russian' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'zh', name: 'Chinese' },
  { code: 'hi', name: 'Hindi' },
  { code: 'ar', name: 'Arabic' },
];

const QUALITIES = [
  { value: 'auto', name: 'Auto' },
  { value: '1080p', name: '1080p HD' },
  { value: '720p', name: '720p HD' },
  { value: '480p', name: '480p' },
  { value: '360p', name: '360p' },
];

const Settings = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const handleSave = () => {
    toast.success('Settings saved successfully');
  };

  const SettingItem = ({ 
    icon: Icon, 
    title, 
    description, 
    children 
  }: { 
    icon: React.ElementType;
    title: string;
    description?: string;
    children?: React.ReactNode;
  }) => (
    <div className="flex items-center justify-between py-4">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg bg-syncroom-bg-secondary flex items-center justify-center">
          <Icon className="w-5 h-5 text-syncroom-accent-purple" />
        </div>
        <div>
          <p className="font-medium text-white">{title}</p>
          {description && <p className="text-sm text-syncroom-text-secondary">{description}</p>}
        </div>
      </div>
      {children}
    </div>
  );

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
                onClick={() => navigate(-1)}
                className="text-white hover:bg-white/10"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <h1 className="text-xl font-bold text-white">Settings</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* App Settings */}
        <section className="glass-card rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Settings2 className="w-5 h-5 text-syncroom-accent-purple" />
            App Settings
          </h2>

          <SettingItem
            icon={Moon}
            title="Dark Mode"
            description="Always enabled in SyncRoom"
          >
            <Switch checked={true} disabled />
          </SettingItem>

          <div className="border-t border-white/10">
            <SettingItem
              icon={Bell}
              title="Notifications"
              description="Receive push notifications"
            >
              <Switch defaultChecked />
            </SettingItem>
          </div>

          <div className="border-t border-white/10">
            <SettingItem
              icon={Globe}
              title="Language"
              description="App interface language"
            >
              <Select defaultValue={user?.settings?.language || 'en'}>
                <SelectTrigger className="w-40 bg-syncroom-bg-secondary border-white/10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-syncroom-bg-card border-white/10">
                  {LANGUAGES.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      {lang.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </SettingItem>
          </div>
        </section>

        {/* Playback Settings */}
        <section className="glass-card rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Play className="w-5 h-5 text-syncroom-accent-cyan" />
            Playback Settings
          </h2>

          <SettingItem
            icon={Video}
            title="Default Quality"
            description="Preferred video quality"
          >
            <Select defaultValue={user?.settings?.defaultQuality || 'auto'}>
              <SelectTrigger className="w-40 bg-syncroom-bg-secondary border-white/10">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-syncroom-bg-card border-white/10">
                {QUALITIES.map((quality) => (
                  <SelectItem key={quality.value} value={quality.value}>
                    {quality.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </SettingItem>

          <div className="border-t border-white/10">
            <SettingItem
              icon={Play}
              title="Auto-play"
              description="Automatically play next episode"
            >
              <Switch defaultChecked={user?.settings?.autoPlay} />
            </SettingItem>
          </div>

          <div className="border-t border-white/10">
            <SettingItem
              icon={Subtitles}
              title="Subtitles"
              description="Default subtitle language"
            >
              <Select defaultValue={user?.settings?.subtitleLanguage || 'en'}>
                <SelectTrigger className="w-40 bg-syncroom-bg-secondary border-white/10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-syncroom-bg-card border-white/10">
                  {LANGUAGES.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      {lang.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </SettingItem>
          </div>
        </section>

        {/* Privacy Settings */}
        <section className="glass-card rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-syncroom-success" />
            Privacy Settings
          </h2>

          <SettingItem
            icon={UserX}
            title="Online Status"
            description="Show when you're online"
          >
            <Switch defaultChecked />
          </SettingItem>

          <div className="border-t border-white/10">
            <SettingItem
              icon={Bell}
              title="Room Invites"
              description="Allow invites from everyone"
            >
              <Select defaultValue="everyone">
                <SelectTrigger className="w-40 bg-syncroom-bg-secondary border-white/10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-syncroom-bg-card border-white/10">
                  <SelectItem value="everyone">Everyone</SelectItem>
                  <SelectItem value="friends">Friends Only</SelectItem>
                  <SelectItem value="none">No One</SelectItem>
                </SelectContent>
              </Select>
            </SettingItem>
          </div>
        </section>

        {/* Save Button */}
        <Button onClick={handleSave} className="w-full gradient-purple">
          Save Settings
        </Button>

        {/* Version */}
        <p className="text-center text-sm text-syncroom-text-secondary mt-8">
          SyncRoom v1.0.0
        </p>
      </main>
    </div>
  );
};

export default Settings;
