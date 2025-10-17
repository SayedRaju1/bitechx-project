/**
 * Edit Product Page
 */

import { Metadata } from "next";
import { ClientProtectedRoute } from "@/components/auth";

interface EditProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: EditProductPageProps): Promise<Metadata> {
  const { slug } = await params;

  return {
    title: `Edit Product - ${slug} | Product Management App`,
    description: "Edit product details",
  };
}

export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  const { slug } = await params;

  return (
    <ClientProtectedRoute>
      <div className="min-h-screen bg-light">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-6">
            <nav className="text-sm text-primary/60 mb-4">
              <a href="/products" className="hover:text-primary">
                Products
              </a>
              <span className="mx-2">/</span>
              <a href={`/products/${slug}`} className="hover:text-primary">
                {slug}
              </a>
              <span className="mx-2">/</span>
              <span className="text-primary">Edit</span>
            </nav>

            <h1 className="text-3xl font-bold text-primary">Edit Product</h1>
            <p className="text-primary/60 mt-2">Update product details</p>
          </div>

          <div className="bg-light border border-primary/10 rounded-lg p-8 shadow-sm">
            <p className="text-center text-primary/80">
              Edit product form for slug:{" "}
              <code className="bg-primary/10 px-2 py-1 rounded">{slug}</code>
            </p>
          </div>
        </div>
      </div>
    </ClientProtectedRoute>
  );
}
