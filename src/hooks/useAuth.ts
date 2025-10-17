/**
 * Authentication Hook
 */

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
import { useCallback } from "react";

export function useAuth() {
  const dispatch = useDispatch();
  const auth = useSelector((state: RootState) => state.auth);
  const [loginMutation, { isLoading: isLoginLoading }] = useLoginMutation();

  const login = useCallback(
    async (email: string) => {
      try {
        dispatch(loginStart());
        const result = await loginMutation({ email }).unwrap();
        dispatch(loginSuccess(result));
        return { success: true };
      } catch (error: any) {
        const errorMessage = error?.data?.message || "Login failed";
        dispatch(loginFailure(errorMessage));
        return { success: false, error: errorMessage };
      }
    },
    [dispatch, loginMutation]
  );

  const handleLogout = useCallback(() => {
    dispatch(logout());
  }, [dispatch]);

  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  return {
    ...auth,
    login,
    logout: handleLogout,
    clearError: clearAuthError,
    isLoginLoading,
  };
}
