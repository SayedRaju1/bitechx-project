/**
 * Edit Product Page
 */

import { Metadata } from "next";
import { ClientProtectedRoute } from "@/components/auth";
import { EditProductClient } from "./EditProductClient";

interface EditProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: EditProductPageProps): Promise<Metadata> {
  const { slug } = await params;

  return {
    title: `Edit Product - ${slug} | Product Management App`,
    description: "Edit product information",
  };
}

export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  const { slug } = await params;

  return (
    <ClientProtectedRoute>
      <EditProductClient slug={slug} />
    </ClientProtectedRoute>
  );
}
