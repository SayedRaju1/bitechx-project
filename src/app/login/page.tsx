/**
 * Login Page
 */

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login - Product Management App",
  description: "Sign in to your account",
};

export default function LoginPage() {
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
          <p className="text-center text-primary/80">
            Login form will be implemented here
          </p>
        </div>
      </div>
    </div>
  );
}
