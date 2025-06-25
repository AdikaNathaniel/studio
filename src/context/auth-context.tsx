
'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { User } from '@/lib/types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user data for demonstration
const mockUsers: Record<string, { password_dont_use: string, user: User}> = {
    'admin@sentinel.com': { password_dont_use: 'password', user: { name: 'Admin User', email: 'admin@sentinel.com', role: 'admin' } },
    'operator@sentinel.com': { password_dont_use: 'password', user: { name: 'Operator User', email: 'operator@sentinel.com', role: 'operator' } },
    'viewer@sentinel.com': { password_dont_use: 'password', user: { name: 'Viewer User', email: 'viewer@sentinel.com', role: 'view-only' } },
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, you would verify a token from a cookie or localStorage
    const storedUser = sessionStorage.getItem('user');
    if (storedUser) {
        setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const mockUserEntry = mockUsers[email];
            if (mockUserEntry && mockUserEntry.password_dont_use === password) {
                sessionStorage.setItem('user', JSON.stringify(mockUserEntry.user));
                setUser(mockUserEntry.user);
                resolve();
            } else {
                reject(new Error('Invalid email or password'));
            }
        }, 500);
    });
  };

  const signup = async (name: string, email: string, password: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (mockUsers[email]) {
          return reject(new Error('User with this email already exists.'));
        }
        const newUser: User = {
          name,
          email,
          role: 'operator', // Default role for new users
        };
        // Add to our mock database
        mockUsers[email] = { password_dont_use: password, user: newUser };
        sessionStorage.setItem('user', JSON.stringify(newUser));
        setUser(newUser);
        resolve();
      }, 500);
    });
  };

  const logout = () => {
    sessionStorage.removeItem('user');
    setUser(null);
  };
  
  const value = { 
    user,
    login,
    signup,
    logout, 
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
