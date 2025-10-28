import { create } from 'zustand';

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isAuthModalOpen: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  openAuthModal: () => void;
  closeAuthModal: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isAuthModalOpen: false,
  
  login: async (email: string, password: string) => {
    const user: User = {
      id: Math.random().toString(36).substring(7),
      email,
      name: email.split('@')[0],
    };
    set({ user, isAuthenticated: true, isAuthModalOpen: false });
  },
  
  logout: () => set({ user: null, isAuthenticated: false }),
  
  openAuthModal: () => set({ isAuthModalOpen: true }),
  
  closeAuthModal: () => set({ isAuthModalOpen: false }),
}));
