/**
 * Product Card Component
 */

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/types";
import { Button } from "@/components/ui";
import { Card, CardContent, CardFooter } from "@/components/ui/Card";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
  onDelete?: (productId: string) => void;
  onEdit?: (productId: string) => void;
  isDeleting?: boolean;
  className?: string;
}

export function ProductCard({
  product,
  onDelete,
  onEdit,
  isDeleting = false,
  className,
}: ProductCardProps) {
  const [imageError, setImageError] = useState(false);
  const router = useRouter();

  const handleDelete = () => {
    if (onDelete) {
      onDelete(product.id);
    }
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit(product.id);
    }
  };

  const handleView = () => {
    router.push(`/products/${product.slug}`);
  };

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
  const shouldShowImage = validImageUrl && !imageError;

  return (
    <Card
      className={`group hover:shadow-lg transition-all duration-200 ${className}`}
    >
      <div className="relative aspect-square overflow-hidden rounded-t-lg">
        {shouldShowImage ? (
          <Image
            src={validImageUrl!}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-200"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={() => {
              console.warn("Failed to load image:", validImageUrl);
              setImageError(true);
            }}
          />
        ) : (
          <div className="w-full h-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary/60 text-sm">No Image</span>
          </div>
        )}
      </div>

      <CardContent className="p-4">
        <div className="space-y-2">
          <h3
            className="font-semibold text-primary text-lg line-clamp-2 cursor-pointer hover:text-accent-1 transition-colors"
            onClick={handleView}
          >
            {product.name}
          </h3>

          <p className="text-primary/70 text-sm line-clamp-2">
            {product.description}
          </p>

          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-accent-1">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-xs text-primary/60 bg-primary/10 px-2 py-1 rounded">
              {product.category.name}
            </span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button
          variant="primary"
          size="sm"
          className="flex-1"
          onClick={handleView}
          disabled={isDeleting}
        >
          View
        </Button>

        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={handleEdit}
          disabled={isDeleting}
        >
          Edit
        </Button>

        <Button
          variant="danger"
          size="sm"
          className="flex-1"
          onClick={handleDelete}
          disabled={isDeleting}
          loading={isDeleting}
        >
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
}
