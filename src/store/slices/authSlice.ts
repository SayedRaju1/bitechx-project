/**
 * Authentication Redux Slice
 */

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AuthState, LoginResponse } from "@/types";

const initialState: AuthState = {
  token: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

// Helper functions for localStorage
const getStoredToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("auth_token");
};

const storeAuthData = (token: string) => {
  if (typeof window === "undefined") return;
  localStorage.setItem("auth_token", token);
};

const clearAuthData = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem("auth_token");
};

// Initialize state from localStorage
const initializeAuthState = (): AuthState => {
  const token = getStoredToken();

  return {
    ...initialState,
    token,
    isAuthenticated: !!token,
  };
};

const authSlice = createSlice({
  name: "auth",
  initialState: initializeAuthState(),
  reducers: {
    // Login actions
    loginStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    loginSuccess: (state, action: PayloadAction<LoginResponse>) => {
      const { token } = action.payload;
      state.token = token;
      state.isAuthenticated = true;
      state.isLoading = false;
      state.error = null;

      // Store in localStorage
      storeAuthData(token);
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
      state.token = null;
    },

    // Logout actions
    logout: (state) => {
      state.token = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      state.error = null;

      // Clear localStorage
      clearAuthData();
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, clearError } =
  authSlice.actions;

export { authSlice };
