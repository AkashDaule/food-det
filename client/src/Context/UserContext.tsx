import React, { createContext, useState, useEffect } from 'react';
import { userAPI, removeToken } from '../services/api';

export interface UserAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phoneNumber: string;
}

export interface User {
  _id?: string;
  name: string;
  email: string;
  address: UserAddress;
  role?: string;
}

export interface UserContextValue {
  user: User | null;
  isLoggedIn: boolean;
  loading: boolean;
  register: (userData: {
    name: string;
    email: string;
    password: string;
    address: UserAddress;
  }) => Promise<{ success: boolean; message?: string }>;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  fetchProfile: () => Promise<void>;
}

export const UserContext = createContext<UserContextValue | null>(null);

const UserContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Load user profile on mount if token exists
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getProfile();
      if (response.success && response.data) {
        setUser(response.data);
      }
    } catch (error: any) {
      console.error('Failed to fetch profile:', error);
      removeToken();
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData: {
    name: string;
    email: string;
    password: string;
    address: UserAddress;
  }): Promise<{ success: boolean; message?: string }> => {
    try {
      const response = await userAPI.register(userData);
      if (response.success && response.data?.user) {
        setUser(response.data.user);
        return { success: true, message: response.message };
      }
      return { success: false, message: response.message || 'Registration failed' };
    } catch (error: any) {
      return { success: false, message: error.message || 'Registration failed' };
    }
  };

  const login = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; message?: string }> => {
    try {
      const response = await userAPI.login(email, password);
      if (response.success && response.data?.user) {
        setUser(response.data.user);
        return { success: true, message: response.message };
      }
      return { success: false, message: response.message || 'Login failed' };
    } catch (error: any) {
      return { success: false, message: error.message || 'Login failed' };
    }
  };

  const logout = () => {
    removeToken();
    setUser(null);
  };

  const contextValue: UserContextValue = {
    user,
    isLoggedIn: !!user,
    loading,
    register,
    login,
    logout,
    fetchProfile,
  };

  return <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>;
};

export default UserContextProvider;

