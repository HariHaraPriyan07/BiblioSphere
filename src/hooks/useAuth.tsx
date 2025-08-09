import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => void;
  toggleFavorite: (bookId: number) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('biblioSphere_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const signIn = async (email: string, password: string) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newUser: User = {
      id: Date.now().toString(),
      email,
      name: email.split('@')[0],
      favorites: []
    };

    setUser(newUser);
    localStorage.setItem('biblioSphere_user', JSON.stringify(newUser));
  };

  const signUp = async (name: string, email: string, password: string) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
      favorites: []
    };

    setUser(newUser);
    localStorage.setItem('biblioSphere_user', JSON.stringify(newUser));
  };

  const signOut = () => {
    localStorage.removeItem('biblioSphere_user');
    setUser(null);
  };

  const toggleFavorite = (bookId: number) => {
    if (!user) return;

    const favorites = user.favorites || [];
    const index = favorites.indexOf(bookId);
    
    const updatedFavorites = index === -1 
      ? [...favorites, bookId]
      : favorites.filter(id => id !== bookId);
    
    const updatedUser = { ...user, favorites: updatedFavorites };
    setUser(updatedUser);
    localStorage.setItem('biblioSphere_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{
      user,
      signIn,
      signUp,
      signOut,
      toggleFavorite,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};