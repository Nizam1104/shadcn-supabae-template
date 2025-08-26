import { create } from "zustand";

export interface User {
  id: number;
  fullName: string;
  bio: string;
  email: string;
  avatar: string;
}

interface UserState {
  user: User | null; // null means "no user yet" (either not logged in or still loading)
  isInitialized: boolean; // true after we check for a logged-in user
  setUser: (user: User | null) => void;
  setInitialized: (value: boolean) => void;
}

const useUserStore = create<UserState>((set) => ({
  user: null,
  isInitialized: false,
  setUser: (user) => set({ user }),
  setInitialized: (value) => set({ isInitialized: value }),
}));

export default useUserStore;
