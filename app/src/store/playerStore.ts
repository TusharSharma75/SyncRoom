import { create } from 'zustand';

interface PlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  playbackSpeed: number;
  quality: string;
  isFullscreen: boolean;
  isBuffering: boolean;
  showControls: boolean;
  
  // Actions
  setPlaying: (playing: boolean) => void;
  setCurrentTime: (time: number) => void;
  setDuration: (duration: number) => void;
  setVolume: (volume: number) => void;
  setMuted: (muted: boolean) => void;
  setPlaybackSpeed: (speed: number) => void;
  setQuality: (quality: string) => void;
  setFullscreen: (fullscreen: boolean) => void;
  setBuffering: (buffering: boolean) => void;
  setShowControls: (show: boolean) => void;
  seek: (time: number) => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 1,
  isMuted: false,
  playbackSpeed: 1,
  quality: 'auto',
  isFullscreen: false,
  isBuffering: false,
  showControls: true,

  setPlaying: (playing) => set({ isPlaying: playing }),
  setCurrentTime: (time) => set({ currentTime: time }),
  setDuration: (duration) => set({ duration }),
  setVolume: (volume) => set({ volume }),
  setMuted: (muted) => set({ isMuted: muted }),
  setPlaybackSpeed: (speed) => set({ playbackSpeed: speed }),
  setQuality: (quality) => set({ quality }),
  setFullscreen: (fullscreen) => set({ isFullscreen: fullscreen }),
  setBuffering: (buffering) => set({ isBuffering: buffering }),
  setShowControls: (show) => set({ showControls: show }),
  seek: (time) => set({ currentTime: time }),
}));
