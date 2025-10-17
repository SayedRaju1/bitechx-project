/**
 * Delete Product Confirmation Modal
 */

"use client";

import { useState } from "react";
import { Button } from "@/components/ui";
import { Card, CardContent, CardFooter } from "@/components/ui/Card";
import { Product } from "@/types";
import { AlertTriangle, X } from "lucide-react";

interface DeleteProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (productId: string) => void;
  isDeleting?: boolean;
}

export function DeleteProductModal({
  product,
  isOpen,
  onClose,
  onConfirm,
  isDeleting = false,
}: DeleteProductModalProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClose = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setIsAnimating(false);
      onClose();
    }, 200);
  };

  const handleConfirm = () => {
    if (product) {
      onConfirm(product.id);
    }
  };

  if (!isOpen || !product) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/50 transition-opacity duration-200 ${
          isAnimating ? "opacity-0" : "opacity-100"
        }`}
        onClick={handleClose}
      />

      {/* Modal */}
      <Card
        className={`relative w-full max-w-md transform transition-all duration-200 ${
          isAnimating ? "scale-95 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-accent-3/10 rounded-full flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-accent-3" />
              </div>
            </div>

            <div className="flex-1">
              <h3 className="text-lg font-semibold text-primary mb-2">
                Delete Product
              </h3>
              <p className="text-primary/70 mb-4">
                Are you sure you want to delete{" "}
                <span className="font-medium text-primary">{product.name}</span>
                ? This action cannot be undone.
              </p>
            </div>

            <button
              onClick={handleClose}
              disabled={isDeleting}
              className="flex-shrink-0 text-primary/60 hover:text-primary transition-colors disabled:opacity-50"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </CardContent>

        <CardFooter className="p-6 pt-0 flex gap-3 justify-end">
          <Button variant="outline" onClick={handleClose} disabled={isDeleting}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={handleConfirm}
            disabled={isDeleting}
            loading={isDeleting}
          >
            {isDeleting ? "Deleting..." : "Delete Product"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
