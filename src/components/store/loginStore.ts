import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface Store {
  id: number;
  fullName: string;
  role: string;
  level: number;
  location: any;
  isLoggedIn: boolean;
  token: string;

  setId: (id: number) => void;
  setFullName: (fullName: string) => void;
  setRole: (role: string) => void;
  setLevel: (level: number) => void;
  setLocation: (location: any) => void;
  setLoggedIn: (isLoggedIn: boolean) => void;
  setToken: (token: string) => void;
}

export const useLoginStore = create<Store>()(
  persist(
    (set) => ({
      id: 0,
      fullName: '',
      role: '',
      level: 0,
      location: '',
      isLoggedIn: false,
      token: '',
      setId: (id: number) => set({ id: Number(id) }),
      setFullName: (fullName: string) => set({ fullName: fullName }),
      setRole: (role: string) => set({ role: role }),
      setLevel: (level) => set({ level: Number(level) }),
      setLocation: (location: string) => set({ location: location }),
      setLoggedIn: (isLoggedIn: boolean) => set({ isLoggedIn }),
      setToken: (token: string) => set({ token: token })
    }),
    {
      name: 'login-storage'
    }
  )
)