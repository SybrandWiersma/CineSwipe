import React, { createContext, useContext, useState } from "react";

interface AuthContextType {
  token: string | null;
  isVerified: boolean;
  isAuthenticated: boolean;
  setAuth: (token: string, isVerified: boolean) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("token"));
  const [isVerified, setIsVerified] = useState(() => localStorage.getItem("isVerified") === "true");

  const setAuth = (newToken: string, verified: boolean) => {
    localStorage.setItem("token", newToken);
    localStorage.setItem("isVerified", verified.toString());
    setToken(newToken);
    setIsVerified(verified);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isVerified");
    setToken(null);
    setIsVerified(false);
  };

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider value={{ token, isVerified, isAuthenticated, setAuth, logout }}>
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