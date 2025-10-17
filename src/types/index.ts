/**
 * Core type definitions for the Product Management App
 */

// Base API Response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

// Authentication types
export interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginRequest {
  email: string;
}

export interface LoginResponse {
  token: string;
}

// Product types
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  slug: string;
  images: string[];
  createdAt: string;
  updatedAt: string;
  category: Category;
}

export interface CreateProductRequest {
  name: string;
  description: string;
  price: number;
  images: string[];
  categoryId: string;
}

export interface UpdateProductRequest {
  id: string;
  name?: string;
  description?: string;
  price?: number;
  images?: string[];
  categoryId?: string;
}

export interface ProductFilters {
  offset?: number;
  limit?: number;
  categoryId?: string;
}

export interface ProductSearchParams {
  searchedText: string;
}

// Category types
export interface Category {
  id: string;
  name: string;
  description: string | null;
  image: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CategorySearchParams {
  searchedText: string;
}

export interface CategoryFilters {
  offset?: number;
  limit?: number;
}

// UI State types
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

export interface PaginationState {
  page: number;
  limit: number;
  total: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Form types
export interface FormFieldError {
  field: string;
  message: string;
}

export interface FormState<T> {
  data: T;
  errors: FormFieldError[];
  isSubmitting: boolean;
  isValid: boolean;
}

// API Error types
export interface ApiError {
  message: string;
  status: number;
  code?: string;
  details?: Record<string, unknown>;
}

// Search and Filter types
export interface SearchParams {
  q?: string;
  category?: string;
  page?: number;
  limit?: number;
  sortBy?: "name" | "price" | "createdAt";
  sortOrder?: "asc" | "desc";
}

// Image upload types
export interface ImageUpload {
  file: File;
  preview: string;
  id: string;
}

export interface ImageUploadResponse {
  url: string;
  id: string;
}

// Component Props types
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface ButtonProps extends BaseComponentProps {
  variant?: "primary" | "secondary" | "danger" | "outline";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

export interface InputProps extends BaseComponentProps {
  type?: "text" | "email" | "password" | "number" | "url";
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  name?: string;
}

export interface SelectProps extends BaseComponentProps {
  options: { value: string; label: string }[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
}
