/**
 * Products Page Client Component
 */

"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ClientProtectedRoute } from "@/components/auth";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/contexts/ToastContext";
import {
  ProductCard,
  SearchBar,
  DeleteProductModal,
  CategorySelect,
} from "@/components/products";
import {
  Button,
  LoadingSpinner,
  ErrorMessage,
  Card,
  CardContent,
} from "@/components/ui";
import {
  useGetProductsQuery,
  useGetCategoriesQuery,
  useDeleteProductMutation,
} from "@/store/api/apiSlice";
import { Product } from "@/types";

const ITEMS_PER_PAGE = 12;

export function ProductsPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isAuthenticated, token } = useAuth();
  const { showSuccess, showError } = useToast();

  // URL state
  const searchQuery = searchParams.get("q") || "";
  const categoryFilter = searchParams.get("category") || "";

  // Local state for load more functionality
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    product: Product | null;
  }>({ isOpen: false, product: null });

  // Calculate offset - API expects 0-based offset
  const offset = Math.max(0, (currentPage - 1) * ITEMS_PER_PAGE);

  // API calls - only make when authenticated
  const {
    data: products = [],
    isLoading: isLoadingProducts,
    error: productsError,
    refetch: refetchProducts,
  } = useGetProductsQuery(
    {
      offset,
      limit: ITEMS_PER_PAGE,
      categoryId: categoryFilter || undefined,
    },
    {
      skip: !isAuthenticated, // Skip API call if not authenticated
    }
  );

  // Handle products error
  if (productsError) {
    console.error("Products API Error:", productsError);
    const errorMessage =
      productsError && "data" in productsError
        ? (productsError.data as { message?: string })?.message ||
          "Unknown error"
        : "Failed to load products";

    showError("Failed to Load Products", errorMessage);
  }

  const { data: categories = [], isLoading: isLoadingCategories } =
    useGetCategoriesQuery(
      {},
      {
        skip: !isAuthenticated, // Skip API call if not authenticated
      }
    );

  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();

  // Effect to handle new products from API
  useEffect(() => {
    if (products.length > 0) {
      if (currentPage === 1) {
        // First page - replace all products
        setAllProducts(products);
      } else {
        // Subsequent pages - append to existing products, ensuring uniqueness
        setAllProducts((prev) => {
          // Use Map for better performance and guaranteed uniqueness
          const productMap = new Map(prev.map((p) => [p.id, p]));

          // Add new products, overwriting any duplicates
          products.forEach((product) => {
            productMap.set(product.id, product);
          });

          const uniqueProducts = Array.from(productMap.values());
          return uniqueProducts;
        });
      }

      // Check if we got fewer items than requested (no more pages)
      setHasMore(products.length === ITEMS_PER_PAGE);
      setIsLoadingMore(false);
    }
  }, [products, currentPage, offset]);

  // Effect to reset when search or filter changes
  useEffect(() => {
    setAllProducts([]);
    setCurrentPage(1);
    setHasMore(true);
  }, [searchQuery, categoryFilter]);

  // Load more function
  const handleLoadMore = () => {
    if (hasMore && !isLoadingMore && !isLoadingProducts) {
      setIsLoadingMore(true);
      setCurrentPage((prev) => prev + 1);
    }
  };

  // Handle product deletion
  const handleDeleteProduct = async (productId: string) => {
    try {
      await deleteProduct(productId).unwrap();
      setDeleteModal({ isOpen: false, product: null });

      // Show success message
      const deletedProduct = allProducts.find((p) => p.id === productId);
      showSuccess(
        "Product Deleted",
        `"${deletedProduct?.name || "Product"}" has been successfully deleted.`
      );

      // Remove product from local state
      setAllProducts((prev) => prev.filter((p) => p.id !== productId));
    } catch (error: any) {
      console.error("Failed to delete product:", error);

      // Show error message with specific error details
      const errorMessage =
        error?.data?.message ||
        error?.message ||
        "An unexpected error occurred while deleting the product.";

      showError("Delete Failed", errorMessage);
    }
  };

  const handleDeleteClick = (productId: string) => {
    const product = allProducts.find((p) => p.id === productId);
    if (product) {
      setDeleteModal({ isOpen: true, product });
    }
  };

  const handleEditClick = (productId: string) => {
    const product = allProducts.find((p) => p.id === productId);
    if (product) {
      router.push(`/products/${product.slug}/edit`);
    }
  };

  const handleCreateProduct = () => {
    router.push("/products/new");
  };

  // Loading state
  if (isLoadingProducts || isLoadingCategories) {
    return (
      <ClientProtectedRoute>
        <div className="min-h-screen bg-light flex items-center justify-center">
          <div className="text-center">
            <LoadingSpinner size="lg" variant="primary" />
            <p className="mt-4 text-primary/60">Loading products...</p>
          </div>
        </div>
      </ClientProtectedRoute>
    );
  }

  // Error state
  if (productsError) {
    return (
      <ClientProtectedRoute>
        <div className="min-h-screen bg-light">
          <div className="container mx-auto px-4 py-8">
            <ErrorMessage title="Failed to load products">
              <p className="mb-4">Please try again later.</p>
              <Button variant="primary" onClick={() => refetchProducts()}>
                Retry
              </Button>
            </ErrorMessage>
          </div>
        </div>
      </ClientProtectedRoute>
    );
  }

  return (
    <ClientProtectedRoute>
      <div className="min-h-screen bg-light text-primary">
        <div className="container mx-auto px-4 py-8">
          <main className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-primary mb-4">
                Product Management
              </h1>
              <p className="text-lg text-primary/80 mb-6">
                Manage your product inventory with ease
              </p>
              <Button
                variant="primary"
                onClick={handleCreateProduct}
                className="w-full sm:w-auto"
              >
                Add New Product
              </Button>
            </div>

            {/* Filters */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-6">
                Search & Filter
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Search Products
                  </label>
                  <SearchBar placeholder="Search by name, description, or category..." />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Filter by Category
                  </label>
                  <CategorySelect
                    categories={categories}
                    selectedCategoryId={categoryFilter}
                  />
                </div>
              </div>
            </div>

            {/* Products Section */}
            <div className="mb-12">
              <h2 className="text-2xl font-semibold text-primary mb-6">
                Products
              </h2>

              {allProducts.length === 0 ? (
                <Card>
                  <CardContent className="p-12 text-center">
                    <div className="text-primary/60 mb-4">
                      <svg
                        className="mx-auto h-12 w-12"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1}
                          d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-medium text-primary mb-2">
                      No products found
                    </h3>
                    <p className="text-primary/60 mb-4">
                      {searchQuery || categoryFilter
                        ? "Try adjusting your search or filter criteria."
                        : "Get started by creating your first product."}
                    </p>
                    {!searchQuery && !categoryFilter && (
                      <Button variant="primary" onClick={handleCreateProduct}>
                        Create Product
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {allProducts.map((product, index) => (
                      <ProductCard
                        key={`${product.id}-${index}`}
                        product={product}
                        onDelete={handleDeleteClick}
                        onEdit={handleEditClick}
                        isDeleting={isDeleting}
                      />
                    ))}
                  </div>

                  {/* Load More Button */}
                  {hasMore && (
                    <div className="flex justify-center py-8">
                      <Button
                        variant="outline"
                        onClick={handleLoadMore}
                        disabled={isLoadingMore || isLoadingProducts}
                        className="min-w-[200px] h-12 transition-all duration-300 hover:scale-105"
                      >
                        {isLoadingMore ? (
                          <div className="flex items-center gap-2">
                            <LoadingSpinner size="sm" variant="primary" />
                            <span>Loading more...</span>
                          </div>
                        ) : (
                          "Load More Products"
                        )}
                      </Button>
                    </div>
                  )}

                  {/* No more products message */}
                  {!hasMore && allProducts.length > 0 && (
                    <div className="flex justify-center py-8">
                      <div className="text-center">
                        <p className="text-primary/60 text-lg">
                          You've reached the end! No more products to load.
                        </p>
                        <p className="text-primary/40 text-sm mt-2">
                          Showing {allProducts.length} products
                        </p>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </main>

          {/* Delete Confirmation Modal */}
          <DeleteProductModal
            product={deleteModal.product}
            isOpen={deleteModal.isOpen}
            onClose={() => setDeleteModal({ isOpen: false, product: null })}
            onConfirm={handleDeleteProduct}
            isDeleting={isDeleting}
          />
        </div>
      </div>
    </ClientProtectedRoute>
  );
}
