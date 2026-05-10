'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'manager' | 'employee';

interface User {
  id: string;
  name: string;
  role: UserRole;
  phone: string;
}

interface AuthState {
  user: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (role) => set({
        user: {
          id: '1',
          name: role === 'manager' ? 'Admin Manager' : 'John Employee',
          role,
          phone: '+919876543210'
        }
      }),
      logout: () => set({ user: null }),
    }),
    {
      name: 'auth-storage',
    }
  )
);
