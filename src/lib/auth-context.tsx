import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from "react";
import { trackEvent } from "./tracking";
import { saveActivityToSanity } from "./sanity";

export interface User {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  mobile?: string;
}

const TOKEN_KEY = "gp_auth_token";
const EXPIRES_KEY = "gp_auth_token_expires";
const USER_KEY = "gp_auth_user";
const ONE_HOUR_MS = 60 * 60 * 1000; // 1 Hour (3,600,000 ms)

interface AuthContextType {
  user: User | null;
  loading: boolean;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
  setSession: (token: string, userData: User, expiresInSeconds?: number) => void;
  isSessionExpired: boolean;
  setIsSessionExpired: (expired: boolean) => void;
  timeRemainingSeconds: number;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSessionExpired, setIsSessionExpired] = useState(false);
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState(0);
  const timerRef = useRef<any>(null);
  const heartbeatRef = useRef<any>(null);

  // Clear all stored auth data (LocalStorage + SessionStorage + Cookies)
  const clearAuthStorage = useCallback(() => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(EXPIRES_KEY);
      localStorage.removeItem(USER_KEY);
      localStorage.removeItem("auth_token");
      localStorage.removeItem("admin_token");
      localStorage.removeItem("admin_user");
      try {
        sessionStorage.clear();
      } catch (e) {}

      // Clear cookie immediately across all paths
      document.cookie = "auth_token=; path=/; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict";
      document.cookie = "token=; path=/; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict";
    }
  }, []);

  // Handle Token Expiration after 1 Hour
  const handleTokenExpired = useCallback(() => {
    console.warn("⏳ 1 Hour Session Expired. Removing token and prompting relogin.");
    const currentUser = user || (typeof window !== "undefined" ? JSON.parse(localStorage.getItem(USER_KEY) || "null") : null);
    
    // Log activity in Sanity
    saveActivityToSanity({
      contact: currentUser?.email || currentUser?.mobile || "Unknown User",
      userName: currentUser?.name || "User",
      action: "Session Expired (1hr Auto Logout)",
      status: "failed",
      details: "Auth token automatically removed after 1 hour session duration. Relogin required.",
    });

    trackEvent("session_expired_1hr", {
      metadata: { reason: "1_hour_timeout", user: currentUser?.email },
    });

    clearAuthStorage();
    setUser(null);
    setIsSessionExpired(true);
    setTimeRemainingSeconds(0);
  }, [user, clearAuthStorage]);

  // Set Session with Token in both Cookies and LocalStorage for 1 Hour
  const setSession = useCallback((token: string, userData: User, expiresInSeconds = 3600) => {
    if (typeof window !== "undefined") {
      const expiresAt = Date.now() + expiresInSeconds * 1000;
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(EXPIRES_KEY, expiresAt.toString());
      localStorage.setItem(USER_KEY, JSON.stringify(userData));
      
      // Store in cookie for 1 hour
      document.cookie = `auth_token=${token}; path=/; max-age=${expiresInSeconds}; SameSite=Strict`;
      
      setUser(userData);
      setIsSessionExpired(false);
      setTimeRemainingSeconds(expiresInSeconds);

      // Setup exact timeout for 1 hour
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        handleTokenExpired();
      }, expiresInSeconds * 1000);
    }
  }, [handleTokenExpired]);

  // Check Token Validity & Expiration
  const checkExpiration = useCallback(() => {
    if (typeof window === "undefined") return;
    const expiresAtStr = localStorage.getItem(EXPIRES_KEY);
    if (!expiresAtStr) return;

    const expiresAt = parseInt(expiresAtStr, 10);
    const now = Date.now();
    const diff = expiresAt - now;

    if (diff <= 0) {
      handleTokenExpired();
    } else {
      setTimeRemainingSeconds(Math.floor(diff / 1000));
      // Schedule timer for remaining duration
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        handleTokenExpired();
      }, diff);
    }
  }, [handleTokenExpired]);

  const refreshUser = async () => {
    try {
      // First check local expiration & user in localStorage
      if (typeof window !== "undefined") {
        const expiresAtStr = localStorage.getItem(EXPIRES_KEY);
        const storedUser = localStorage.getItem(USER_KEY);
        if (expiresAtStr) {
          const expiresAt = parseInt(expiresAtStr, 10);
          if (Date.now() >= expiresAt) {
            handleTokenExpired();
            setLoading(false);
            return;
          } else if (storedUser) {
            try {
              setUser(JSON.parse(storedUser));
            } catch (e) {}
          }
        }
      }

      const res = await fetch("/api/auth/me");
      const contentType = res.headers.get("content-type") || "";
      if (res.ok && contentType.includes("application/json")) {
        const data = await res.json();
        if (data.user) {
          setUser(data.user);
          if (typeof window !== "undefined") {
            localStorage.setItem(USER_KEY, JSON.stringify(data.user));
          }
        }
      } else if (res.status === 401) {
        // Token expired or invalid on server
        const hadLocalToken = typeof window !== "undefined" && localStorage.getItem(TOKEN_KEY);
        if (hadLocalToken) {
          handleTokenExpired();
        } else {
          setUser(null);
        }
      }
    } catch (err) {
      // Fallback to local storage if offline/static
      if (typeof window !== "undefined") {
        const storedUser = localStorage.getItem(USER_KEY);
        const expiresAt = localStorage.getItem(EXPIRES_KEY);
        if (storedUser && expiresAt && Date.now() < parseInt(expiresAt, 10)) {
          try {
            setUser(JSON.parse(storedUser));
          } catch (e) {}
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (e) {
      console.warn("Logout fetch failed:", e);
    }
    
    if (user) {
      saveActivityToSanity({
        contact: user.email || user.mobile || "",
        userName: user.name || "",
        action: "User Logged Out",
        status: "success",
        details: "User initiated manual logout",
      });
    }

    clearAuthStorage();
    setUser(null);
    setIsSessionExpired(false);
    setTimeRemainingSeconds(0);
    if (timerRef.current) clearTimeout(timerRef.current);
    trackEvent("logout");
  };

  // Initial mount: load user and check expiration
  useEffect(() => {
    refreshUser();
    checkExpiration();

    // Check expiration interval every 10 seconds
    const interval = setInterval(() => {
      checkExpiration();
    }, 10000);

    return () => {
      clearInterval(interval);
      if (timerRef.current) clearTimeout(timerRef.current);
      if (heartbeatRef.current) clearInterval(heartbeatRef.current);
    };
  }, []);

  // Periodic user activity heartbeat tracker when user is logged in
  useEffect(() => {
    if (!user) return;

    // Send active session heartbeat every 2 minutes
    heartbeatRef.current = setInterval(() => {
      trackEvent("session_heartbeat", {
        metadata: {
          userName: user.name,
          email: user.email,
          timeRemainingSeconds,
        },
      });
    }, 120000);

    return () => {
      if (heartbeatRef.current) clearInterval(heartbeatRef.current);
    };
  }, [user, timeRemainingSeconds]);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        refreshUser,
        logout,
        setSession,
        isSessionExpired,
        setIsSessionExpired,
        timeRemainingSeconds,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
