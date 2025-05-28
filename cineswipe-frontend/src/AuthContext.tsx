import React, { createContext, useContext, useState } from "react";

interface AuthContextType {
  isAuthenticated: boolean;
  isVerified: boolean;
  isAdmin: boolean;
  isGuest: boolean;
  logout: () => void;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isGuest, setIsGuest] = useState(false);

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/user/info', {
        credentials: 'include',
      });

      if (!res.ok) throw new Error('Unauthorized');

      const data = await res.json();

      setIsAuthenticated(true);
      setIsVerified(data.is_verified);
      setIsAdmin(data.is_admin);
      setIsGuest(data.is_guest);
    } catch {
      logout();
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/user/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } catch {
      console.warn('Logout request failed silently');
    }
    setIsAuthenticated(false);
    setIsVerified(false);
    setIsAdmin(false);
    setIsGuest(false);
  };

  return (
    <AuthContext.Provider value={{
      isAuthenticated,
      isVerified,
      isAdmin,
      isGuest,
      logout,
      checkAuth
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
