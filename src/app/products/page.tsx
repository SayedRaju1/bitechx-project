/**
 * Products Listing Page
 */

import { Metadata } from "next";
import { ClientProtectedRoute } from "@/components/auth";

export const metadata: Metadata = {
  title: "Products - Product Management App",
  description: "Manage your products",
};

export default function ProductsPage() {
  return (
    <ClientProtectedRoute>
      <div className="min-h-screen bg-light">
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-primary">Products</h1>
              <p className="text-primary/60 mt-2">
                Manage your product inventory
              </p>
            </div>
            <button className="bg-accent-1 text-light px-6 py-3 rounded-lg font-medium hover:bg-accent-1/90 transition-colors">
              Create Product
            </button>
          </div>

          <div className="bg-light border border-primary/10 rounded-lg p-8 shadow-sm">
            <p className="text-center text-primary/80">
              Products listing will be implemented here
            </p>
          </div>
        </div>
      </div>
    </ClientProtectedRoute>
  );
}
