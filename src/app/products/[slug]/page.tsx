/**
 * Product Details Page
 */

import { Metadata } from "next";
import { ClientProtectedRoute } from "@/components/auth";
import { ProductDetailsClient } from "./ProductDetailsClient";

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
      <ProductDetailsClient slug={slug} />
    </ClientProtectedRoute>
  );
}
