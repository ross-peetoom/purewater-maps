import { create } from 'zustand'
import type { SugarUser, UserRole } from '../types/sugar'

interface AuthState {
  user: SugarUser | null
  role: UserRole | null
  setAuth: (user: SugarUser, role: UserRole) => void
  clearAuth: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  role: null,
  setAuth: (user, role) => set({ user, role }),
  clearAuth: () => {
    sessionStorage.clear()
    set({ user: null, role: null })
  },
}))
