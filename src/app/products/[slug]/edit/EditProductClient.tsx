/**
 * Edit Product Client Component
 */

"use client";

import { useGetProductBySlugQuery } from "@/store/api/apiSlice";
import { useAuth } from "@/hooks";
import { ProductForm } from "@/components/products/ProductForm";
import {
  LoadingSpinner,
  ErrorMessage,
  Card,
  CardContent,
} from "@/components/ui";
import { useRouter } from "next/navigation";

interface EditProductClientProps {
  slug: string;
}

export function EditProductClient({ slug }: EditProductClientProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  // Fetch product data
  const {
    data: product,
    isLoading,
    error,
  } = useGetProductBySlugQuery(slug, {
    skip: !isAuthenticated,
  });

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-light flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" variant="primary" />
          <p className="mt-4 text-primary/60">Loading product details...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-light flex items-center justify-center">
        <div className="text-center max-w-md">
          <ErrorMessage
            title="Failed to load product"
            variant="destructive"
            className="mb-4"
          >
            {error && "data" in error
              ? (error.data as { message?: string })?.message || "Unknown error"
              : "Failed to load product details"}
          </ErrorMessage>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => router.push("/products")}
              className="px-4 py-2 bg-accent-1 text-white rounded-lg hover:bg-accent-1/90 transition-colors"
            >
              Back to Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  // No product found
  if (!product) {
    return (
      <div className="min-h-screen bg-light flex items-center justify-center">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-primary mb-4">
            Product Not Found
          </h1>
          <p className="text-primary/60 mb-6">
            The product you're trying to edit doesn't exist or has been removed.
          </p>
          <button
            onClick={() => router.push("/products")}
            className="px-4 py-2 bg-accent-1 text-white rounded-lg hover:bg-accent-1/90 transition-colors"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return <ProductForm product={product} mode="edit" />;
}
