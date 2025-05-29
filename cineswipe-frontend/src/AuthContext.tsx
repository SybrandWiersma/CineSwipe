import React, { createContext, useContext, useEffect, useState } from "react";
import { getUserInfo, logoutUser, refreshSession } from "./services/authService";

interface AuthContextType {
  isAuthenticated: boolean;
  isVerified: boolean;
  isAdmin: boolean;
  isGuest: boolean;
  user: { name: string; email: string } | null;
  loading: boolean;
  logout: () => void;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isGuest, setIsGuest] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = async (): Promise<void> => {
  setLoading(true);
  try {
    const data = await getUserInfo();

    setIsAuthenticated(true);
    setIsVerified(data.is_verified);
    setIsAdmin(data.is_admin);
    setIsGuest(data.is_guest);
    setUser({ name: data.name, email: data.email });
  } catch {
    try {
      await refreshSession();
      return await checkAuth();
    } catch {
      logout();
    }
  } finally {
    setLoading(false);
  }
};

  const logout = async () => {
    try {
      logoutUser();
    } catch {
      console.warn('Logout request failed silently');
    }
    setIsAuthenticated(false);
    setIsVerified(false);
    setIsAdmin(false);
    setIsGuest(false);
    setUser(null);   
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{
      isAuthenticated,
      isVerified,
      isAdmin,
      isGuest,
      user,
      loading,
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
