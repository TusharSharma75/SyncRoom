import { create } from 'zustand';
import type { Room, Participant } from '@/types';

interface RoomState {
  currentRoom: Room | null;
  isHost: boolean;
  participants: Participant[];
  isInWaitingRoom: boolean;
  
  // Actions
  setCurrentRoom: (room: Room | null) => void;
  setIsHost: (isHost: boolean) => void;
  addParticipant: (participant: Participant) => void;
  removeParticipant: (userId: string) => void;
  updateParticipant: (userId: string, updates: Partial<Participant>) => void;
  setWaitingRoom: (isWaiting: boolean) => void;
  updateRoomSettings: (settings: Partial<Room>) => void;
  clearRoom: () => void;
}

export const useRoomStore = create<RoomState>((set) => ({
  currentRoom: null,
  isHost: false,
  participants: [],
  isInWaitingRoom: false,

  setCurrentRoom: (room) => {
    set({ currentRoom: room });
  },

  setIsHost: (isHost) => {
    set({ isHost });
  },

  addParticipant: (participant) => {
    set((state) => ({
      participants: [...state.participants, participant],
    }));
  },

  removeParticipant: (userId) => {
    set((state) => ({
      participants: state.participants.filter((p) => p.user?.id !== userId),
    }));
  },

  updateParticipant: (userId, updates) => {
    set((state) => ({
      participants: state.participants.map((p) =>
        p.user?.id === userId ? { ...p, ...updates } : p
      ),
    }));
  },

  setWaitingRoom: (isWaiting) => {
    set({ isInWaitingRoom: isWaiting });
  },

  updateRoomSettings: (settings) => {
    set((state) => ({
      currentRoom: state.currentRoom ? { ...state.currentRoom, ...settings } : null,
    }));
  },

  clearRoom: () => {
    set({
      currentRoom: null,
      isHost: false,
      participants: [],
      isInWaitingRoom: false,
    });
  },
}));
