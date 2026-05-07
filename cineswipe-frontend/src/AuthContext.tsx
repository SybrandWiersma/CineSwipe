import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getUserInfo, logoutUser, refreshSession } from "./services/authService";
import type { UserInfo } from "./services/authService";

interface AuthContextType {
  isAuthenticated: boolean;
  isVerified: boolean;
  isAdmin: boolean;
  isGuest: boolean;
  user: { name: string; email: string } | null;
  loading: boolean;
  logout: () => void;
  checkAuth: () => Promise<UserInfo | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
let authCheckInFlight: Promise<UserInfo | null> | null = null;

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isGuest, setIsGuest] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [loading, setLoading] = useState(true);

  const applyAuthenticatedUser = useCallback((data: UserInfo) => {
    setIsAuthenticated(true);
    setIsVerified(data.is_verified);
    setIsAdmin(data.is_admin);
    setIsGuest(data.is_guest);
    setUser({ name: data.name, email: data.email });
  }, []);

  const clearAuthState = useCallback(() => {
    setIsAuthenticated(false);
    setIsVerified(false);
    setIsAdmin(false);
    setIsGuest(false);
    setUser(null);
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutUser();
    } catch {
      console.warn('Logout request failed silently');
    }
    clearAuthState();
  }, [clearAuthState]);

  const checkAuth = useCallback(async (): Promise<UserInfo | null> => {
    setLoading(true);

    if (!authCheckInFlight) {
      authCheckInFlight = (async () => {
        try {
          return await getUserInfo();
        } catch {
          await refreshSession();
          return await getUserInfo();
        }
      })().finally(() => {
        authCheckInFlight = null;
      });
    }

    try {
      const data = await authCheckInFlight;
      if (!data) throw new Error("Authentication check failed");

      applyAuthenticatedUser(data);
      return data;
    } catch {
      clearAuthState();
      return null;
    } finally {
      setLoading(false);
    }
  }, [applyAuthenticatedUser, clearAuthState]);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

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
