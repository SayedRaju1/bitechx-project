/**
 * Create Product Page
 */

import { Metadata } from "next";
import { ClientProtectedRoute } from "@/components/auth";
import { ProductForm } from "@/components/products/ProductForm";

export const metadata: Metadata = {
  title: "Create Product | Product Management App",
  description: "Create a new product in your inventory",
};

export default function CreateProductPage() {
  return (
    <ClientProtectedRoute>
      <ProductForm mode="create" />
    </ClientProtectedRoute>
  );
}
