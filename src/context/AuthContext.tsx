import React, { createContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserType {
  token?: string;
}

interface AuthContextType {
  user: UserType | null;
  loginUser: (userData: UserType) => Promise<void>;
  logoutUser: () => Promise<void>;
  setUser: (userData: UserType | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUserState] = useState<UserType | null>(null);

  // Load user from AsyncStorage on mount
  useEffect(() => {
    const fetchUserFromStorage = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        if (storedUser) {
          setUserState(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error('Failed to load user from storage:', error);
      }
    };
    fetchUserFromStorage();
  }, []);

  const loginUser = async (userData: UserType) => {
    try {
      setUserState(userData);
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      if (userData?.token) {
        await AsyncStorage.setItem('token', userData.token);
      }
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  const logoutUser = async () => {
    try {
      setUserState(null);
      await AsyncStorage.multiRemove(['user', 'token']);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const setUser = (userData: UserType | null) => {
    setUserState(userData);
  };

  return (
    <AuthContext.Provider value={{ user, loginUser, logoutUser, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };
