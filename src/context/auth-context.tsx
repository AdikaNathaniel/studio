
'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { UserRole } from '@/lib/types';
import type { User } from '@/lib/types';

interface AuthContextType {
  user: User | null;
  role: UserRole;
  login: (email: string, password: string, roleOverride?: UserRole) => Promise<void>;
  logout: () => void;
  loading: boolean;
  setRole: (role: UserRole) => void;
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
    // For this demo, we will start logged out.
    const storedUser = sessionStorage.getItem('user');
    if (storedUser) {
        setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string, roleOverride?: UserRole): Promise<void> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const mockUserEntry = mockUsers[email];

            // Handle sign-in
            if (mockUserEntry && mockUserEntry.password_dont_use === password && !roleOverride) {
                sessionStorage.setItem('user', JSON.stringify(mockUserEntry.user));
                setUser(mockUserEntry.user);
                resolve();
            } 
            // Handle sign-up
            else if (roleOverride) {
                 const newUser: User = {
                    name: 'New User',
                    email,
                    role: roleOverride,
                };
                sessionStorage.setItem('user', JSON.stringify(newUser));
                setUser(newUser);
                resolve();
            }
            else {
                reject(new Error('Invalid email or password'));
            }
        }, 500);
    });
  };

  const logout = () => {
    sessionStorage.removeItem('user');
    setUser(null);
  };

  // This function is for the demo role-switcher on the settings page
  const setRole = (newRole: UserRole) => {
    if (user) {
      const updatedUser = { ...user, role: newRole };
      setUser(updatedUser);
      sessionStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };
  
  const value = { 
    user, 
    role: user?.role || 'view-only',
    login, 
    logout, 
    loading,
    setRole,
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
