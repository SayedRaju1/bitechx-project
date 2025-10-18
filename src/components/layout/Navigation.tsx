/**
 * Navigation Component with Logout Functionality
 */

"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks";
import { Button } from "@/components/ui";
import { LogOut, Package } from "lucide-react";
import Link from "next/link";

interface NavigationProps {
  className?: string;
}

export function Navigation({ className }: NavigationProps) {
  const router = useRouter();
  const { isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <nav className={`bg-primary text-light shadow-lg ${className}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <Link href="/" className="flex items-center space-x-2">
            <Package className="h-8 w-8 text-accent-1" />
            <span className="text-xl font-bold">Product Manager</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-6">
            <Link
              href="/"
              className="flex items-center space-x-1 text-light hover:text-accent-1 transition-colors"
            >
              <Package className="h-4 w-4" />
              <span>Products</span>
            </Link>

            {/* Logout Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="flex items-center space-x-1 border-light bg-transparent text-light hover:bg-light hover:text-primary"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
