import React, { createContext, useContext, useEffect, useState } from "react";

interface AuthContextType {
  token: string | null;
  isVerified: boolean;
  isAuthenticated: boolean;
  setAuth: (token: string, isVerified: boolean) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

let logoutTimer: ReturnType<typeof setTimeout> | null = null;


export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("token"));
  const [isVerified, setIsVerified] = useState(() => localStorage.getItem("isVerified") === "true");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isVerified");
    setToken(null);
    setIsVerified(false);
    console.log(logoutTimer);
    if (logoutTimer) {
      clearTimeout(logoutTimer);
      logoutTimer = null;
    }
  };

  const setAuth = (newToken: string, verified: boolean) => {
    localStorage.setItem("token", newToken);
    localStorage.setItem("isVerified", verified.toString());
    setToken(newToken);
    setIsVerified(verified);
    scheduleAutoLogout(newToken);
  };

  const scheduleAutoLogout = (jwt: string) => {
    try {
      const payload = JSON.parse(atob(jwt.split(".")[1]));
      const expiryTime = payload.exp * 1000;
      const currentTime = Date.now();
      const timeout = expiryTime - currentTime;

      if (timeout <= 0) {
        logout();
      } else {
        if (logoutTimer) clearTimeout(logoutTimer);
        logoutTimer = setTimeout(logout, timeout);
      }
    } catch (e) {
      console.error("Failed to decode JWT", e);
      logout(); // fallback in case token is invalid
    }
  };

  useEffect(() => {
    if (token) {
      scheduleAutoLogout(token);
    }
  }, [token]);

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
