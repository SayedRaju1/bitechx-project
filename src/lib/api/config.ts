/**
 * API Configuration for the Product Management App
 */

export const API_CONFIG = {
  BASE_URL: "https://api.bitechx.com",
  ENDPOINTS: {
    AUTH: {
      LOGIN: "/auth",
    },
    PRODUCTS: {
      LIST: "/products",
      CREATE: "/products",
      GET_BY_SLUG: (slug: string) => `/products/${slug}`,
      GET_BY_ID: (id: string) => `/products/${id}`,
      UPDATE: (id: string) => `/products/${id}`,
      DELETE: (id: string) => `/products/${id}`,
      SEARCH: "/products/search",
    },
    CATEGORIES: {
      LIST: "/categories",
      SEARCH: "/categories/search",
    },
  },
  DEFAULT_HEADERS: {
    "Content-Type": "application/json",
  },
  TIMEOUT: 10000, // 10 seconds
} as const;

// API Response status codes
export const API_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  INTERNAL_SERVER_ERROR: 500,
} as const;

// Error messages
export const API_ERRORS = {
  NETWORK_ERROR: "Network error. Please check your connection.",
  TIMEOUT_ERROR: "Request timeout. Please try again.",
  UNAUTHORIZED: "You are not authorized to perform this action.",
  FORBIDDEN: "Access denied.",
  NOT_FOUND: "Resource not found.",
  SERVER_ERROR: "Server error. Please try again later.",
  VALIDATION_ERROR: "Please check your input and try again.",
} as const;
