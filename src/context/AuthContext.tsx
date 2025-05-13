import React, { createContext, useState, ReactNode, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage'; 

interface AuthContextType {
  user: any | null;
  loginUser: (userData: any) => void;
  logoutUser: () => void;
  setUser: (userData: any) => void;  // Add setUser here
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUserState] = useState<any | null>(null);

  useEffect(() => {
    const fetchUserFromStorage = async () => {
      const storedUser = await AsyncStorage.getItem('user');
      if (storedUser) {
        setUserState(JSON.parse(storedUser));
      }
    };
    fetchUserFromStorage();
  }, []);

  const loginUser = async (userData: any) => {
    setUserState(userData);
    await AsyncStorage.setItem('user', JSON.stringify(userData));
    if (userData?.token) {
      await AsyncStorage.setItem('token', userData.token);
    }
  };

  const logoutUser = async () => {
    setUserState(null);
    await AsyncStorage.removeItem('user');
    await AsyncStorage.removeItem('token');
  };

  // Define the setUser function here
  const setUser = (userData: any) => {
    setUserState(userData);
  };

  return (
    <AuthContext.Provider value={{ user, loginUser, logoutUser, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };
