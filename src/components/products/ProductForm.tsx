/**
 * Product Form Component for Create and Edit
 */

"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import {
  useCreateProductMutation,
  useUpdateProductMutation,
  useGetCategoriesQuery,
} from "@/store/api/apiSlice";
import { useToast } from "@/contexts/ToastContext";
import {
  Button,
  Input,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { Product, CreateProductRequest, UpdateProductRequest } from "@/types";
import { Plus, X } from "lucide-react";

// Form validation schema
const productSchema = z.object({
  name: z
    .string()
    .min(1, "Product name is required")
    .max(100, "Name must be less than 100 characters"),
  description: z
    .string()
    .min(1, "Description is required")
    .max(500, "Description must be less than 500 characters"),
  price: z.number().min(0.01, "Price must be greater than 0"),
  categoryId: z.string().min(1, "Category is required"),
  images: z
    .array(z.string().url("Must be a valid URL"))
    .min(1, "At least one image URL is required"),
});

type ProductFormData = z.infer<typeof productSchema>;

interface ProductFormProps {
  product?: Product;
  mode: "create" | "edit";
}

export function ProductForm({ product, mode }: ProductFormProps) {
  const router = useRouter();
  const { showSuccess, showError } = useToast();
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [newImageUrl, setNewImageUrl] = useState("");

  // API hooks
  const [createProduct, { isLoading: isCreating }] = useCreateProductMutation();
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
  const { data: categories = [] } = useGetCategoriesQuery({});

  const isLoading = isCreating || isUpdating;

  // Form setup
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    setValue,
    watch,
    trigger,
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    mode: "onChange",
    defaultValues: {
      name: product?.name || "",
      description: product?.description || "",
      price: product?.price || 0,
      categoryId: product?.category.id || "",
      images: product?.images || [],
    },
  });

  // Watch form values for debugging
  const watchedValues = watch();
  const watchedImages = watch("images");

  // Initialize image URLs when product changes
  useEffect(() => {
    if (product?.images) {
      setImageUrls(product.images);
    }
  }, [product]);

  // Update form when imageUrls change
  useEffect(() => {
    setValue("images", imageUrls, { shouldValidate: true });
    // Also trigger validation to ensure form state is updated
    trigger("images");
  }, [imageUrls, setValue, trigger]);

  const isValidUrl = (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleAddImage = () => {
    if (newImageUrl.trim() && isValidUrl(newImageUrl)) {
      const newUrls = [...imageUrls, newImageUrl.trim()];
      setImageUrls(newUrls);
      setNewImageUrl("");
      // Trigger validation after adding image
      setTimeout(() => trigger("images"), 100);
    }
  };

  const canAddImage =
    newImageUrl.trim() && isValidUrl(newImageUrl) && !isLoading;

  const handleRemoveImage = (index: number) => {
    const newUrls = imageUrls.filter((_, i) => i !== index);
    setImageUrls(newUrls);
    // Trigger validation after removing image
    setTimeout(() => trigger("images"), 100);
  };

  const onSubmit = async (data: ProductFormData) => {
    try {
      if (mode === "create") {
        const createData: CreateProductRequest = {
          name: data.name,
          description: data.description,
          price: data.price,
          categoryId: data.categoryId,
          images: data.images,
        };

        const result = await createProduct(createData).unwrap();

        showSuccess(
          "Product Created",
          `"${result.name}" has been successfully created.`
        );

        router.push(`/products/${result.slug}`);
      } else if (mode === "edit" && product) {
        const updateData: UpdateProductRequest = {
          id: product.id,
          name: data.name,
          description: data.description,
          price: data.price,
          categoryId: data.categoryId,
          images: data.images,
        };

        const result = await updateProduct(updateData).unwrap();

        showSuccess(
          "Product Updated",
          `"${result.name}" has been successfully updated.`
        );

        router.push(`/products/${result.slug}`);
      }
    } catch (error: unknown) {
      console.error("Failed to save product:", error);

      const errorMessage =
        (error as { data?: { message?: string } })?.data?.message ||
        (error as { message?: string })?.message ||
        `An unexpected error occurred while ${
          mode === "create" ? "creating" : "updating"
        } the product.`;

      showError(
        `${mode === "create" ? "Create" : "Update"} Failed`,
        errorMessage
      );
    }
  };

  // Debug logging
  console.log("Form Debug:", {
    isValid,
    errors,
    watchedImages,
    imageUrls,
    watchedValues: {
      name: watchedValues.name,
      description: watchedValues.description,
      price: watchedValues.price,
      categoryId: watchedValues.categoryId,
      images: watchedValues.images,
    },
  });

  return (
    <div className="min-h-screen bg-light text-primary">
      <div className="container mx-auto px-4 py-8">
        <main className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-primary mb-2">
              {mode === "create" ? "Create New Product" : "Edit Product"}
            </h1>
            <p className="text-primary/80">
              {mode === "create"
                ? "Add a new product to your inventory"
                : "Update product information"}
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Product Information</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Product Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-primary mb-2"
                  >
                    Product Name *
                  </label>
                  <Input
                    id="name"
                    {...register("name")}
                    placeholder="Enter product name"
                    error={errors.name?.message}
                    disabled={isLoading}
                  />
                </div>

                {/* Description */}
                <div>
                  <label
                    htmlFor="description"
                    className="block text-sm font-medium text-primary mb-2"
                  >
                    Description *
                  </label>
                  <textarea
                    id="description"
                    {...register("description")}
                    placeholder="Enter product description"
                    rows={4}
                    className="w-full px-3 py-2 border border-primary/20 rounded-lg bg-light text-primary placeholder:text-primary/50 focus:outline-none focus:ring-2 focus:ring-accent-1 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={isLoading}
                  />
                  {errors.description && (
                    <p className="mt-1 text-sm text-accent-3">
                      {errors.description.message}
                    </p>
                  )}
                </div>

                {/* Price and Category */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="price"
                      className="block text-sm font-medium text-primary mb-2"
                    >
                      Price (USD) *
                    </label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      min="0"
                      {...register("price")}
                      placeholder="0.00"
                      error={errors.price?.message}
                      disabled={isLoading}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="categoryId"
                      className="block text-sm font-medium text-primary mb-2"
                    >
                      Category *
                    </label>
                    <select
                      id="categoryId"
                      {...register("categoryId")}
                      className="w-full px-3 py-2 border border-primary/20 rounded-lg bg-light text-primary focus:outline-none focus:ring-2 focus:ring-accent-1 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={isLoading}
                    >
                      <option value="">Select a category</option>
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                    {errors.categoryId && (
                      <p className="mt-1 text-sm text-accent-3">
                        {errors.categoryId.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Images */}
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">
                    Product Images *
                  </label>

                  {/* Add Image URL */}
                  <div className="space-y-3">
                    <div className="flex gap-3 items-start">
                      <Input
                        value={newImageUrl}
                        onChange={(e) => setNewImageUrl(e.target.value)}
                        placeholder="Enter image URL (e.g., https://example.com/image.jpg)"
                        disabled={isLoading}
                        className="flex-1"
                      />
                      <Button
                        type="button"
                        onClick={handleAddImage}
                        disabled={!canAddImage}
                        variant="outline"
                        className="whitespace-nowrap px-4 py-2 min-h-[40px] flex items-center justify-center shrink-0"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Image
                      </Button>
                    </div>

                    {/* Helper text */}
                    {newImageUrl.trim() && !isValidUrl(newImageUrl) && (
                      <p className="text-sm text-accent-3">
                        Please enter a valid URL (e.g.,
                        https://example.com/image.jpg)
                      </p>
                    )}

                    {newImageUrl.trim() && isValidUrl(newImageUrl) && (
                      <p className="text-sm text-accent-1">
                        ✓ Valid URL - Click &quot;Add Image&quot; to add it
                      </p>
                    )}

                    {/* Sample URL button */}
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-primary/60">
                        Need a sample URL?
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setNewImageUrl("https://picsum.photos/400/300")
                        }
                        className="text-sm text-accent-1 hover:text-accent-1/80 underline"
                        disabled={isLoading}
                      >
                        Use sample image
                      </button>
                    </div>
                  </div>

                  {/* Image URLs List */}
                  {imageUrls.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm text-primary/60">Image URLs:</p>
                      {imageUrls.map((url, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 p-2 bg-primary/5 rounded-lg"
                        >
                          <span className="flex-1 text-sm text-primary truncate">
                            {url}
                          </span>
                          <Button
                            type="button"
                            onClick={() => handleRemoveImage(index)}
                            disabled={isLoading}
                            variant="danger"
                            size="sm"
                            className="flex items-center gap-1"
                          >
                            <X className="h-4 w-4" />
                            Remove
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}

                  {errors.images && (
                    <p className="mt-1 text-sm text-accent-3">
                      {errors.images.message}
                    </p>
                  )}
                </div>

                {/* Form Actions */}
                <div className="flex gap-4 pt-6">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => router.back()}
                    disabled={isLoading}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={!isValid || isLoading}
                    loading={isLoading}
                    className="flex-1"
                  >
                    {isLoading
                      ? mode === "create"
                        ? "Creating..."
                        : "Updating..."
                      : mode === "create"
                      ? "Create Product"
                      : "Update Product"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
