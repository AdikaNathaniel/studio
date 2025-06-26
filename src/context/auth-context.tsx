
'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User as FirebaseUser,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import type { User } from '@/lib/types';
import { getUserProfile, createUserProfile, updateUserProfile } from '@/services/user-service';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<User>) => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const handleUser = useCallback(async (firebaseUser: FirebaseUser | null) => {
    if (firebaseUser) {
      // User is signed in, get full profile from Firestore.
      const userProfile = await getUserProfile(firebaseUser.uid);
      if (userProfile) {
        setUser(userProfile);
      } else {
        // This case might happen if a user exists in Auth but not in Firestore.
        // Let's create a profile for them.
        const newUser = { uid: firebaseUser.uid, name: firebaseUser.displayName, email: firebaseUser.email };
        await createUserProfile(newUser);
        const newProfile = await getUserProfile(firebaseUser.uid);
        setUser(newProfile);
      }
    } else {
      // User is signed out.
      setUser(null);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, handleUser);
    return () => unsubscribe();
  }, [handleUser]);

  const login = async (email: string, password: string): Promise<void> => {
    await signInWithEmailAndPassword(auth, email, password);
    // onAuthStateChanged will handle setting the user state
  };

  const signup = async (name: string, email: string, password: string): Promise<void> => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    if (userCredential.user) {
      // Set the user's display name in their Firebase auth profile
      await updateProfile(userCredential.user, { displayName: name });
      
      // Create their profile document in Firestore
      await createUserProfile({ uid: userCredential.user.uid, name, email });

      // Manually trigger handleUser to set the full profile in state
      await handleUser(userCredential.user);
    }
  };

  const updateUser = async (data: Partial<User>) => {
    if (!user) throw new Error("No user is logged in.");

    // Update Firebase Auth profile if name is changing
    if (data.name && data.name !== user.name) {
        if (auth.currentUser) {
            await updateProfile(auth.currentUser, { displayName: data.name });
        }
    }
    
    // Update Firestore document
    await updateUserProfile(user.uid, data);
    
    // Refresh user state
    const updatedProfile = await getUserProfile(user.uid);
    setUser(updatedProfile);
  };

  const logout = async () => {
    await signOut(auth);
  };
  
  const value = { 
    user,
    login,
    signup,
    logout, 
    updateUser,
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
