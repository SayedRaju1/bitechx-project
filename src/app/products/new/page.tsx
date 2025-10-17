/**
 * Create Product Page
 */

import { Metadata } from "next";
import { ClientProtectedRoute } from "@/components/auth";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Create Product - Product Management App",
  description: "Add a new product to your inventory",
};

export default function CreateProductPage() {
  return (
    <ClientProtectedRoute>
      <div className="min-h-screen bg-light">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-6">
            <nav className="text-sm text-primary/60 mb-4">
              <Link href="/products" className="hover:text-primary">
                Products
              </Link>
              <span className="mx-2">/</span>
              <span className="text-primary">New</span>
            </nav>

            <h1 className="text-3xl font-bold text-primary">Create Product</h1>
            <p className="text-primary/60 mt-2">
              Add a new product to your inventory
            </p>
          </div>

          <div className="bg-light border border-primary/10 rounded-lg p-8 shadow-sm">
            <p className="text-center text-primary/80">
              Create product form will be implemented here
            </p>
          </div>
        </div>
      </div>
    </ClientProtectedRoute>
  );
}
