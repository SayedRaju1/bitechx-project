/**
 * Login Form Component
 */

"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button, Input, ErrorMessage } from "@/components/ui";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

// Validation schema
const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
});

type LoginFormData = z.infer<typeof loginSchema>;

interface LoginFormProps {
  onSuccess?: () => void;
  className?: string;
}

export function LoginForm({ onSuccess, className }: LoginFormProps) {
  const [isMounted, setIsMounted] = useState(false);
  const { login, isLoading, error, clearError } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isDirty },
    reset,
    watch,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  const emailValue = watch("email");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Clear error when user starts typing
  useEffect(() => {
    if (emailValue && error) {
      clearError();
    }
  }, [emailValue, error, clearError]);

  // Prevent hydration issues by not rendering until mounted
  if (!isMounted) {
    return (
      <div className={cn("w-full max-w-md mx-auto", className)}>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-primary mb-2">
              Email Address
            </label>
            <div className="h-10 w-full rounded-lg border border-primary/20 bg-light animate-pulse" />
          </div>
          <div className="h-10 w-full rounded-lg bg-accent-1 animate-pulse" />
        </div>
      </div>
    );
  }

  const onSubmit = async (data: LoginFormData) => {
    try {
      setIsSubmitting(true);
      clearError(); // Clear any previous errors

      const result = await login(data.email);

      if (result.success) {
        reset(); // Clear form on success
        onSuccess?.(); // Call success callback
      }
    } catch (error) {
      console.error("Login error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={cn("w-full max-w-md mx-auto", className)}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Email Input */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-primary mb-2"
          >
            Email Address
          </label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email address"
            {...register("email")}
            error={errors.email?.message}
            disabled={isSubmitting || isLoading}
            required
          />
        </div>

        {/* Error Message */}
        {error && (
          <ErrorMessage
            title="Login Failed"
            variant="destructive"
            className="mt-4"
          >
            {error}
          </ErrorMessage>
        )}

        {/* Debug Info */}
        <div className="text-xs text-primary/60 space-y-1">
          <div>Email: {emailValue || "empty"}</div>
          <div>Valid: {isValid ? "yes" : "no"}</div>
          <div>Dirty: {isDirty ? "yes" : "no"}</div>
          <div>
            Errors:{" "}
            {Object.keys(errors).length > 0
              ? Object.keys(errors)
                  .map((key) => `${key}: ${errors[key]?.message || "error"}`)
                  .join(", ")
              : "none"}
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={!emailValue || isSubmitting || isLoading}
          loading={isSubmitting || isLoading}
        >
          {isSubmitting || isLoading ? "Signing in..." : "Sign In"}
        </Button>
      </form>

      {/* Additional Info */}
      <div className="mt-6 text-center">
        <p className="text-sm text-primary/60">
          Enter your email to get started with the Product Management App
        </p>
      </div>
    </div>
  );
}
