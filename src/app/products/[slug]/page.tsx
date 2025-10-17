/**
 * Product Details Page
 */

import { Metadata } from "next";
import { ClientProtectedRoute } from "@/components/auth";
import Link from "next/link";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;

  return {
    title: `Product - ${slug} | Product Management App`,
    description: "View product details",
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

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
              <span className="text-primary">{slug}</span>
            </nav>

            <h1 className="text-3xl font-bold text-primary">Product Details</h1>
          </div>

          <div className="bg-light border border-primary/10 rounded-lg p-8 shadow-sm">
            <p className="text-center text-primary/80">
              Product details for slug:{" "}
              <code className="bg-primary/10 px-2 py-1 rounded">{slug}</code>
            </p>
          </div>
        </div>
      </div>
    </ClientProtectedRoute>
  );
}
