/**
 * Product Details Client Component
 */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  useGetProductBySlugQuery,
  useDeleteProductMutation,
} from "@/store/api/apiSlice";
import { useAuth } from "@/hooks";
import { useToast } from "@/contexts/ToastContext";
import {
  Button,
  LoadingSpinner,
  ErrorMessage,
  Card,
  CardContent,
} from "@/components/ui";
import { DeleteProductModal } from "@/components/products";
import Image from "next/image";
import Link from "next/link";

interface ProductDetailsClientProps {
  slug: string;
}

export function ProductDetailsClient({ slug }: ProductDetailsClientProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { showSuccess, showError } = useToast();
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    productId: string | null;
  }>({ isOpen: false, productId: null });

  // Fetch product data
  const {
    data: product,
    isLoading,
    error,
    refetch,
  } = useGetProductBySlugQuery(slug, {
    skip: !isAuthenticated,
  });

  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();

  const handleEdit = () => {
    if (product) {
      router.push(`/products/${product.slug}/edit`);
    }
  };

  const handleDeleteClick = () => {
    if (product) {
      setDeleteModal({ isOpen: true, productId: product.id });
    }
  };

  const handleDeleteProduct = async () => {
    if (deleteModal.productId) {
      try {
        await deleteProduct(deleteModal.productId).unwrap();

        // Show success message
        showSuccess(
          "Product Deleted",
          `"${product?.name || "Product"}" has been successfully deleted.`
        );

        // Navigate back to products page
        router.push("/products");
      } catch (error: unknown) {
        console.error("Failed to delete product:", error);

        // Show error message with specific error details
        const errorMessage =
          (error as { data?: { message?: string } })?.data?.message ||
          (error as { message?: string })?.message ||
          "An unexpected error occurred while deleting the product.";

        showError("Delete Failed", errorMessage);
      }
    }
  };

  const handleCloseModal = () => {
    setDeleteModal({ isOpen: false, productId: null });
  };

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
    const errorMessage =
      error && "data" in error
        ? (error.data as { message?: string })?.message || "Unknown error"
        : "Failed to load product details";

    // Show error toast
    showError("Failed to Load Product", errorMessage);

    return (
      <div className="min-h-screen bg-light flex items-center justify-center">
        <div className="text-center max-w-md">
          <ErrorMessage
            title="Failed to load product"
            variant="destructive"
            className="mb-4"
          >
            {errorMessage}
          </ErrorMessage>
          <div className="flex gap-4 justify-center">
            <Button variant="outline" onClick={() => refetch()}>
              Try Again
            </Button>
            <Button variant="primary" onClick={() => router.push("/products")}>
              Back to Products
            </Button>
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
            The product you&apos;re looking for doesn&apos;t exist or has been
            removed.
          </p>
          <Button variant="primary" onClick={() => router.push("/products")}>
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  // Validate image URL
  const isValidImageUrl = (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const getValidImageUrl = (): string | null => {
    if (!product.images || product.images.length === 0) {
      return null;
    }

    const firstImage = product.images[0];
    if (!firstImage || typeof firstImage !== "string") {
      return null;
    }

    return isValidImageUrl(firstImage) ? firstImage : null;
  };

  const validImageUrl = getValidImageUrl();

  return (
    <div className="min-h-screen bg-light text-primary">
      <div className="container mx-auto px-4 py-8">
        <main className="max-w-6xl mx-auto">
          {/* Breadcrumb Navigation */}
          <nav className="text-sm text-primary/60 mb-6">
            <Link
              href="/products"
              className="hover:text-primary transition-colors"
            >
              Products
            </Link>
            <span className="mx-2">/</span>
            <span className="text-primary">{product.name}</span>
          </nav>

          {/* Product Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="aspect-square overflow-hidden rounded-lg bg-white border border-primary/10">
                {validImageUrl ? (
                  <Image
                    src={validImageUrl}
                    alt={product.name}
                    width={600}
                    height={600}
                    className="w-full h-full object-cover"
                    priority
                  />
                ) : (
                  <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary/60 text-lg">No Image</span>
                  </div>
                )}
              </div>

              {/* Additional Images */}
              {product.images && product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.slice(1, 5).map((image, index) => {
                    if (!isValidImageUrl(image)) return null;
                    return (
                      <div
                        key={index}
                        className="aspect-square overflow-hidden rounded-lg bg-white border border-primary/10"
                      >
                        <Image
                          src={image}
                          alt={`${product.name} ${index + 2}`}
                          width={150}
                          height={150}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Product Information */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-primary mb-2">
                  {product.name}
                </h1>
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-3xl font-bold text-accent-1">
                    ${product.price.toFixed(2)}
                  </span>
                  <span className="text-sm text-primary/60">USD</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-primary/60">Category:</span>
                  <span className="px-3 py-1 bg-accent-1/10 text-accent-1 text-sm font-medium rounded-full">
                    {product.category.name}
                  </span>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-primary mb-3">
                  Description
                </h2>
                <p className="text-primary/80 leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-primary/60">Created:</span>
                  <p className="font-medium">
                    {new Date(product.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <span className="text-primary/60">Last Updated:</span>
                  <p className="font-medium">
                    {new Date(product.updatedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-6">
                <Button
                  variant="primary"
                  onClick={handleEdit}
                  className="flex-1"
                >
                  Edit Product
                </Button>
                <Button
                  variant="danger"
                  onClick={handleDeleteClick}
                  disabled={isDeleting}
                  className="flex-1"
                >
                  Delete Product
                </Button>
              </div>
            </div>
          </div>

          {/* Category Information */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold text-primary mb-4">
                Category Information
              </h2>
              <div className="flex items-center gap-4">
                {product.category.image &&
                  isValidImageUrl(product.category.image) && (
                    <div className="w-16 h-16 overflow-hidden rounded-lg">
                      <Image
                        src={product.category.image}
                        alt={product.category.name}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                <div>
                  <h3 className="font-semibold text-primary">
                    {product.category.name}
                  </h3>
                  {product.category.description && (
                    <p className="text-primary/60 text-sm mt-1">
                      {product.category.description}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </main>

        {/* Delete Confirmation Modal */}
        <DeleteProductModal
          product={product}
          isOpen={deleteModal.isOpen}
          onClose={handleCloseModal}
          onConfirm={handleDeleteProduct}
          isDeleting={isDeleting}
        />
      </div>
    </div>
  );
}
