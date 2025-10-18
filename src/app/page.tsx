import { Suspense } from "react";
import { ProductsPageClient } from "./products/ProductsPageClient";
import { LoadingSpinner } from "@/components/ui";

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-light flex items-center justify-center">
          <div className="text-center">
            <LoadingSpinner size="lg" variant="primary" />
            <p className="mt-4 text-primary/60">Loading products...</p>
          </div>
        </div>
      }
    >
      <ProductsPageClient />
    </Suspense>
  );
}
