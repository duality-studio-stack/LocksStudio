import { create } from 'zustand';

export type UserRole = 'client' | 'pro';

interface AuthState {
  isLoggedIn: boolean;
  role: UserRole;
  user: {
    name: string;
    email: string;
    avatar: string;
  } | null;
  hasSeenOnboarding: boolean;
  hasSeenWelcomeTour: boolean;
  login: (role: UserRole, user: { name: string; email: string; avatar: string }) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  setHasSeenOnboarding: () => void;
  setHasSeenWelcomeTour: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: false,
  role: 'client',
  user: null,
  hasSeenOnboarding: false,
  hasSeenWelcomeTour: false,

  login: (role, user) => set({ isLoggedIn: true, role, user }),

  logout: () => set({ isLoggedIn: false, role: 'client', user: null, hasSeenWelcomeTour: false }),

  switchRole: (role) => set({ role }),

  setHasSeenOnboarding: () => set({ hasSeenOnboarding: true }),

  setHasSeenWelcomeTour: () => set({ hasSeenWelcomeTour: true }),
}));
