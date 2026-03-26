import { create } from 'zustand';
import type { ChatMessage, Reaction } from '@/types';

interface ChatState {
  messages: ChatMessage[];
  reactions: Reaction[];
  isTyping: Record<string, string>;
  unreadCount: number;
  isOpen: boolean;
  
  // Actions
  addMessage: (message: ChatMessage) => void;
  addReaction: (reaction: Reaction) => void;
  setTyping: (userId: string, username: string | null) => void;
  setUnreadCount: (count: number) => void;
  incrementUnread: () => void;
  resetUnread: () => void;
  setIsOpen: (isOpen: boolean) => void;
  clearChat: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  reactions: [],
  isTyping: {},
  unreadCount: 0,
  isOpen: false,

  addMessage: (message) => {
    set((state) => ({
      messages: [...state.messages, message],
      unreadCount: state.isOpen ? state.unreadCount : state.unreadCount + 1,
    }));
  },

  addReaction: (reaction) => {
    set((state) => ({
      reactions: [...state.reactions, reaction],
    }));
  },

  setTyping: (userId, username) => {
    set((state) => ({
      isTyping: username
        ? { ...state.isTyping, [userId]: username }
        : Object.fromEntries(Object.entries(state.isTyping).filter(([k]) => k !== userId)),
    }));
  },

  setUnreadCount: (count) => set({ unreadCount: count }),
  
  incrementUnread: () => set((state) => ({ unreadCount: state.unreadCount + 1 })),
  
  resetUnread: () => set({ unreadCount: 0 }),
  
  setIsOpen: (isOpen) => set((state) => ({ isOpen, unreadCount: isOpen ? 0 : state.unreadCount })),

  clearChat: () => set({ messages: [], reactions: [], isTyping: {}, unreadCount: 0 }),
}));
