"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api, clearToken, getToken, setToken } from "@/lib/api";

const AuthContext = createContext(null);

// keeps the logged-in user in memory and the access token in localStorage
// on reload it asks /auth/me again, so private pages wait for "loading" to finish
export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    if (!getToken()) return null;
    try {
      const me = await api("/auth/me");
      setUser(me);
      return me;
    } catch (error) {
      if (error.status === 401) {
        clearToken();
        setUser(null);
      }
      return null;
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function start() {
      await refreshUser();
      if (active) setLoading(false);
    }
    start();
    return () => {
      active = false;
    };
  }, [refreshUser]);

  // save the token from login, register or Google sign in
  const saveSession = useCallback(({ token, user: nextUser }) => {
    setToken(token);
    setUser(nextUser);
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setUser(null);
  }, []);

  // update credits locally after spending or buying
  const setCredits = useCallback((credits) => {
    setUser((current) => (current ? { ...current, credits } : current));
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, loading, saveSession, logout, refreshUser, setCredits, setUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
