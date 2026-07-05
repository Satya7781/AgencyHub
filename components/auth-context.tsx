'use client';

import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';

export type UserRole = 'admin' | 'agency' | 'client';

export type User = {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  agencyName?: string;
  description?: string;
  location?: string;
  badge?: string;
  rating?: number;
  projects?: number;
  startingAt?: string;
  status?: 'Approved' | 'Pending' | 'Suspended';
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: {
    email: string;
    password: string;
    role: UserRole;
    name: string;
    agencyName?: string;
    description?: string;
    location?: string;
  }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  refreshUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check localStorage for an active session
    const stored = localStorage.getItem('agencyhub_session');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse session', e);
        localStorage.removeItem('agencyhub_session');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      
      if (!res.ok) {
        return { success: false, error: data.error || 'Login failed' };
      }
      
      setUser(data.user);
      localStorage.setItem('agencyhub_session', JSON.stringify(data.user));
      return { success: true };
    } catch (e) {
      console.error(e);
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const register = async (regData: any) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(regData),
      });
      const data = await res.json();

      if (!res.ok) {
        return { success: false, error: data.error || 'Registration failed' };
      }

      // Log the user in automatically after registration
      setUser(data.user);
      localStorage.setItem('agencyhub_session', JSON.stringify(data.user));
      return { success: true };
    } catch (e) {
      console.error(e);
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('agencyhub_session');
    router.push('/');
  };

  const refreshUser = async () => {
    if (!user) return;
    try {
      const res = await fetch('/api/agencies');
      if (res.ok) {
        const data = await res.json();
        const updated = data.agencies.find((a: any) => a.id === user.id);
        if (updated) {
          setUser(updated);
          localStorage.setItem('agencyhub_session', JSON.stringify(updated));
        }
      }
    } catch (e) {
      console.error('Error refreshing user details', e);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
