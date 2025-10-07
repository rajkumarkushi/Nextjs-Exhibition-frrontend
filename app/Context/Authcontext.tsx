"use client";

import React, { createContext, useContext, useReducer, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthState, User } from "../text"; // adjust path if needed

interface AuthContextType extends AuthState {
  login: (
    email: string,
    password: string,
    userType: "visitor" | "organizer" | "admin"
  ) => Promise<User | null>;
  register: (userData: any) => Promise<User | null>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthAction =
  | { type: "LOGIN_START" }
  | { type: "LOGIN_SUCCESS"; payload: User }
  | { type: "LOGIN_FAILURE" }
  | { type: "LOGOUT" }
  | { type: "SET_LOADING"; payload: boolean };

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case "LOGIN_START":
      return { ...state, loading: true };
    case "LOGIN_SUCCESS":
      return { isAuthenticated: true, user: action.payload, loading: false };
    case "LOGIN_FAILURE":
      return { isAuthenticated: false, user: null, loading: false };
    case "LOGOUT":
      return { isAuthenticated: false, user: null, loading: false };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    default:
      return state;
  }
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  const [state, dispatch] = useReducer(authReducer, {
    isAuthenticated: false,
    user: null,
    loading: true,
  });

  useEffect(() => {
    // Load user from localStorage
    try {
      const token = typeof window !== "undefined" ? localStorage.getItem("exhibition_token") : null;
      const userData = typeof window !== "undefined" ? localStorage.getItem("exhibition_user") : null;

      if (token && userData) {
        const parsed = JSON.parse(userData);
        const normalizedUser = {
          ...parsed,
          userType: parsed.userType || parsed.role || parsed.user_type || undefined,
        };
        dispatch({ type: "LOGIN_SUCCESS", payload: normalizedUser });
      }
    } catch (err) {
      localStorage.removeItem("exhibition_token");
      localStorage.removeItem("exhibition_user");
      dispatch({ type: "LOGIN_FAILURE" });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }, []);

  const login = async (
    email: string,
    password: string,
    userType: "visitor" | "organizer" | "admin"
  ) => {
    dispatch({ type: "LOGIN_START" });

    try {
      await new Promise((res) => setTimeout(res, 800));

      const mockUser: User = {
        id: userType === "admin" ? "admin-1" : "1",
        email,
        name:
          userType === "visitor"
            ? "John Doe"
            : userType === "organizer"
            ? "Exhibition Organizer"
            : "System Admin",
        phone: "+91 9876543210",
        userType,
        createdAt: new Date().toISOString(),
        isActive: true,
      };

      localStorage.setItem("exhibition_token", "mock-token");
      localStorage.setItem("exhibition_user", JSON.stringify(mockUser));

      dispatch({ type: "LOGIN_SUCCESS", payload: mockUser });

      return mockUser;
    } catch (err) {
      dispatch({ type: "LOGIN_FAILURE" });
      throw err;
    }
  };

  const register = async (userData: any) => {
    dispatch({ type: "LOGIN_START" });

    try {
      await new Promise((res) => setTimeout(res, 800));

      const mockUser: User = {
        id: "1",
        email: userData.email,
        name: userData.name,
        phone: userData.phone,
        userType: userData.userType,
        createdAt: new Date().toISOString(),
        isActive: true,
      };

      localStorage.setItem("exhibition_token", "mock-token");
      localStorage.setItem("exhibition_user", JSON.stringify(mockUser));

      dispatch({ type: "LOGIN_SUCCESS", payload: mockUser });

      return mockUser;
    } catch (err) {
      dispatch({ type: "LOGIN_FAILURE" });
      throw err;
    }
  };

  const logout = () => {
    const signingOutUser = state.user;
    localStorage.removeItem("exhibition_token");
    localStorage.removeItem("exhibition_user");
    dispatch({ type: "LOGOUT" });

    try {
      if (signingOutUser?.userType === "admin") {
        router.replace("/auth");
      } else {
        router.replace("/");
      }
    } catch {
      if (typeof window !== "undefined") {
        window.location.href = signingOutUser?.userType === "admin" ? "/auth" : "/";
      }
    }
  };

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
