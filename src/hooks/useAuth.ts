/**
 * Authentication Hook
 */

"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  clearError,
} from "@/store/slices/authSlice";
import { useLoginMutation } from "@/store/api/apiSlice";
import { useCallback, useEffect, useState } from "react";

export function useAuth() {
  const [isClient, setIsClient] = useState(false);
  const dispatch = useDispatch();
  const auth = useSelector((state: RootState) => state.auth);
  const [loginMutation, { isLoading: isLoginLoading }] = useLoginMutation();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const login = useCallback(
    async (email: string) => {
      if (!isClient) {
        return { success: false, error: "Not available during SSR" };
      }
      try {
        dispatch(loginStart());
        const result = await loginMutation({ email }).unwrap();
        dispatch(loginSuccess(result));
        return { success: true };
      } catch (error: unknown) {
        const errorMessage =
          (error as { data?: { message?: string } })?.data?.message ||
          "Login failed";
        dispatch(loginFailure(errorMessage));
        return { success: false, error: errorMessage as string };
      }
    },
    [isClient, dispatch, loginMutation]
  );

  const handleLogout = useCallback(() => {
    if (!isClient) return;
    dispatch(logout());
  }, [isClient, dispatch]);

  const clearAuthError = useCallback(() => {
    if (!isClient) return;
    dispatch(clearError());
  }, [isClient, dispatch]);

  // Return appropriate values based on client state
  if (!isClient) {
    return {
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      login,
      logout: handleLogout,
      clearError: clearAuthError,
      isLoginLoading: false,
    };
  }

  return {
    ...auth,
    login,
    logout: handleLogout,
    clearError: clearAuthError,
    isLoginLoading,
  };
}
