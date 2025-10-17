/**
 * RTK Query API Slice
 */

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_CONFIG } from "@/lib/api/config";
import { RootState } from "../index";
import type {
  Product,
  CreateProductRequest,
  UpdateProductRequest,
  ProductFilters,
  ProductSearchParams,
  Category,
  CategoryFilters,
  CategorySearchParams,
  LoginRequest,
  LoginResponse,
} from "@/types";

// Base query with authentication
const baseQuery = fetchBaseQuery({
  baseUrl: API_CONFIG.BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.token;

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return headers;
  },
});

// Base query with authentication
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const baseQueryWithAuth = async (args: any, api: any, extraOptions: any) => {
  const result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    // Token expired, logout user
    api.dispatch({ type: "auth/logout" });
  }

  return result;
};

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["Product", "Category"],
  endpoints: (builder) => ({
    // Authentication endpoints
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: API_CONFIG.ENDPOINTS.AUTH.LOGIN,
        method: "POST",
        body: credentials,
      }),
    }),

    // Product endpoints
    getProducts: builder.query<Product[], ProductFilters>({
      query: (filters) => {
        const params = new URLSearchParams();

        // Always include offset and limit, even if 0
        params.append("offset", (filters.offset || 0).toString());
        params.append("limit", (filters.limit || 12).toString());
        if (filters.categoryId) params.append("categoryId", filters.categoryId);

        const queryString = params.toString();
        return `${API_CONFIG.ENDPOINTS.PRODUCTS.LIST}?${queryString}`;
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({
                type: "Product" as const,
                id,
              })),
              { type: "Product", id: "LIST" },
            ]
          : [{ type: "Product", id: "LIST" }],
    }),

    getProductBySlug: builder.query<Product, string>({
      query: (slug) => API_CONFIG.ENDPOINTS.PRODUCTS.GET_BY_SLUG(slug),
      providesTags: (result, error, slug) => [{ type: "Product", id: slug }],
    }),

    getProductById: builder.query<Product, string>({
      query: (id) => API_CONFIG.ENDPOINTS.PRODUCTS.GET_BY_ID(id),
      providesTags: (result, error, id) => [{ type: "Product", id }],
    }),

    createProduct: builder.mutation<Product, CreateProductRequest>({
      query: (product) => ({
        url: API_CONFIG.ENDPOINTS.PRODUCTS.CREATE,
        method: "POST",
        body: product,
      }),
      invalidatesTags: [{ type: "Product", id: "LIST" }],
    }),

    updateProduct: builder.mutation<Product, UpdateProductRequest>({
      query: ({ id, ...product }) => ({
        url: API_CONFIG.ENDPOINTS.PRODUCTS.UPDATE(id),
        method: "PUT",
        body: product,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Product", id },
        { type: "Product", id: "LIST" },
      ],
    }),

    deleteProduct: builder.mutation<void, string>({
      query: (id) => ({
        url: API_CONFIG.ENDPOINTS.PRODUCTS.DELETE(id),
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Product", id },
        { type: "Product", id: "LIST" },
      ],
    }),

    searchProducts: builder.query<Product[], ProductSearchParams>({
      query: (params) => ({
        url: API_CONFIG.ENDPOINTS.PRODUCTS.SEARCH,
        params: { searchedText: params.searchedText },
      }),
      providesTags: (result) =>
        result
          ? result.map(({ id }) => ({ type: "Product" as const, id }))
          : [],
    }),

    // Category endpoints
    getCategories: builder.query<Category[], CategoryFilters>({
      query: (filters) => {
        const params = new URLSearchParams();

        if (filters.offset) params.append("offset", filters.offset.toString());
        if (filters.limit) params.append("limit", filters.limit.toString());

        return `${API_CONFIG.ENDPOINTS.CATEGORIES.LIST}?${params.toString()}`;
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Category" as const, id })),
              { type: "Category", id: "LIST" },
            ]
          : [{ type: "Category", id: "LIST" }],
    }),

    searchCategories: builder.query<Category[], CategorySearchParams>({
      query: (params) => ({
        url: API_CONFIG.ENDPOINTS.CATEGORIES.SEARCH,
        params: { searchedText: params.searchedText },
      }),
      providesTags: (result) =>
        result
          ? result.map(({ id }) => ({ type: "Category" as const, id }))
          : [],
    }),
  }),
});

export const {
  useLoginMutation,
  useGetProductsQuery,
  useGetProductBySlugQuery,
  useGetProductByIdQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useSearchProductsQuery,
  useGetCategoriesQuery,
  useSearchCategoriesQuery,
} = apiSlice;
