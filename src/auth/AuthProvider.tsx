import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { TOKEN_STORAGE_KEY, USER_STORAGE_KEY } from "../api/client";
import type { AuthUser } from "../types";
import { AuthContext } from "./auth-context";
import type { AuthContextValue } from "./auth-context";

const readStoredUser = () => {
  const storedUser = localStorage.getItem(USER_STORAGE_KEY);

  if (!storedUser) {
    return null;
  }

  try {
    return JSON.parse(storedUser) as AuthUser;
  } catch {
    localStorage.removeItem(USER_STORAGE_KEY);
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    return null;
  }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(() => readStoredUser());
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_STORAGE_KEY));

  const value = useMemo<AuthContextValue>(() => ({
    user,
    token,
    isAuthenticated: Boolean(token),
    saveSession: (nextUser) => {
      localStorage.setItem(TOKEN_STORAGE_KEY, nextUser.token);
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
      setToken(nextUser.token);
      setUser(nextUser);
    },
    updateSessionUser: (updates) => {
      setUser((currentUser) => {
        if (!currentUser) {
          return null;
        }

        const nextUser = { ...currentUser, ...updates };
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
        return nextUser;
      });
    },
    logout: () => {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      localStorage.removeItem(USER_STORAGE_KEY);
      setToken(null);
      setUser(null);
    },
  }), [token, user]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
