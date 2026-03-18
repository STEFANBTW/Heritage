import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('heritage_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string) => {
    // Simulate API call
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        if (email === 'admin@heritage.com' && password === 'admin') {
          const adminUser: User = { id: 'admin-1', name: 'Heritage Admin', email, role: 'admin' };
          setUser(adminUser);
          localStorage.setItem('heritage_user', JSON.stringify(adminUser));
          resolve();
        } else if (email && password) {
          // For demo purposes, any valid email/password works for user login if not admin
          // In a real app, we'd check against a database
          const existingUsers = JSON.parse(localStorage.getItem('heritage_users_db') || '[]');
          const foundUser = existingUsers.find((u: any) => u.email === email && u.password === password);
          
          if (foundUser) {
             const userObj: User = { id: foundUser.id, name: foundUser.name, email: foundUser.email, role: 'user' };
             setUser(userObj);
             localStorage.setItem('heritage_user', JSON.stringify(userObj));
             resolve();
          } else {
             // Allow "demo" login if user just signed up in this session or generic
             // For this specific request, let's ensure we use the signup flow properly.
             // But to make it "easy" for testing if they forget:
             reject(new Error('Invalid credentials. Please sign up if you do not have an account.'));
          }
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 500);
    });
  };

  const signup = async (name: string, email: string, password: string) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        const newUser = { id: Math.random().toString(36).substr(2, 9), name, email, password };
        const existingUsers = JSON.parse(localStorage.getItem('heritage_users_db') || '[]');
        existingUsers.push(newUser);
        localStorage.setItem('heritage_users_db', JSON.stringify(existingUsers));
        
        const userObj: User = { id: newUser.id, name: newUser.name, email: newUser.email, role: 'user' };
        setUser(userObj);
        localStorage.setItem('heritage_user', JSON.stringify(userObj));
        resolve();
      }, 500);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('heritage_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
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
