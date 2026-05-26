import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { User, UserRole } from '../types';
import supabase from '../lib/supabase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (email: string, password: string, name: string, role: UserRole) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<{ success: boolean; error?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('community_fridge_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      // Ensure the user has a valid UUID
      if (!parsedUser.id || typeof parsedUser.id !== 'string' || !parsedUser.id.match(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i)) {
        parsedUser.id = uuidv4();
        localStorage.setItem('community_fridge_user', JSON.stringify(parsedUser));
      }
      setUser(parsedUser);
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      if (email && password) {
        const userId = uuidv4();
        const newUser: User = {
          id: userId,
          email,
          name: email.split('@')[0],
          role: 'donor',
          created_at: new Date().toISOString()
        };
        setUser(newUser);
        localStorage.setItem('community_fridge_user', JSON.stringify(newUser));
        return { success: true };
      }
      return { success: false, error: 'Invalid credentials' };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'An unknown error occurred' };
    }
  };

  const register = async (email: string, password: string, name: string, role: UserRole) => {
    try {
      if (email && password && name) {
        const userId = uuidv4();
        const newUser: User = {
          id: userId,
          email,
          name,
          role,
          created_at: new Date().toISOString()
        };
        setUser(newUser);
        localStorage.setItem('community_fridge_user', JSON.stringify(newUser));
        return { success: true };
      }
      return { success: false, error: 'Please fill all required fields' };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'An unknown error occurred' };
    }
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem('community_fridge_user');
  };

  const updateProfile = async (data: Partial<User>) => {
    try {
      if (user) {
        const updatedUser = { ...user, ...data };
        setUser(updatedUser);
        localStorage.setItem('community_fridge_user', JSON.stringify(updatedUser));
        return { success: true };
      }
      return { success: false, error: 'No user is logged in' };
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'An unknown error occurred' };
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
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