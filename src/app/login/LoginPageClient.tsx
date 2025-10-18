/**
 * Login Page Client Component
 */

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks";
import { LoginForm } from "@/components/auth";
import { LoadingSpinner } from "@/components/ui";

export function LoginPageClient() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  // Redirect to products if already authenticated
  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push("/products");
    }
  }, [isAuthenticated, isLoading, router]);

  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-light flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" variant="primary" />
          <p className="mt-4 text-primary/60">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // Show nothing while redirecting
  if (isAuthenticated) {
    return null;
  }

  // Show login form if not authenticated
  return (
    <div className="min-h-screen bg-light flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold text-primary">
            Sign in to your account
          </h2>
          <p className="mt-2 text-center text-sm text-primary/60">
            Enter your email to get started
          </p>
        </div>

        <div className="bg-light border border-primary/10 rounded-lg p-8 shadow-sm">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
