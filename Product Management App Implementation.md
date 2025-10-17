# Product Management App Implementation

## Project Setup

- Initialize Next.js 15 with App Router, TypeScript, and Tailwind CSS
- Install dependencies: Redux Toolkit, RTK Query, nuqs for URL state, image handling libraries
- Configure Tailwind with custom color palette (0D1821, EFF1F3, 4E6E5D, AD8A64, A44A3F)
- Set up project structure: app routes, Redux store, API services, components, types

## Redux Store Configuration

- Configure Redux store with RTK Query API slice for products and categories
- Create auth slice with JWT token persistence (localStorage)
- Set up Redux provider with hydration handling for SSR
- Implement token auto-injection middleware for API calls

## Authentication Flow

- Create login page (`/login`) with email input form
- Implement POST /auth API call with email: sayedraju21@gmail.com
- Store JWT token in Redux + localStorage with proper persistence
- Create protected route wrapper/middleware for authenticated pages
- Implement logout functionality with token cleanup
- Add loading and error states for auth operations

## API Integration Layer

- Set up RTK Query base query with Authorization header injection
- Create product API endpoints: getProducts, getProduct, createProduct, updateProduct, deleteProduct, searchProducts
- Create category API endpoints: getCategories
- Implement proper cache tags for invalidation after mutations
- Handle API errors and network failures gracefully

## Products Listing Page (`/products`)

- Display products grid with responsive layout (mobile/desktop)
- Implement server-side pagination using URL search params (`offset`, `limit`)
- Add real-time search with debouncing and URL sync
- Add category filter dropdown with URL param integration
- Show product cards with image, name, price, category
- Add delete button with confirmation modal
- Implement loading skeletons and error states
- Add "Create Product" button navigation

## Product Details Page (`/products/[slug]`)

- Fetch and display full product information by slug
- Show product images, name, description, price, category details
- Add Edit and Delete action buttons
- Implement delete confirmation modal
- Handle loading and error states
- Add breadcrumb navigation

## Create/Edit Product Form (`/products/new`, `/products/[slug]/edit`)

- Build unified form component for create and edit modes
- Form fields: name, description, price, category selection, images
- Implement image upload functionality with URL conversion
- Add client-side validation:
- Required fields (name, description, price, categoryId)
- Price must be > 0
- Valid URL format for images
- Show inline validation messages
- Handle form submission with loading states
- Redirect to product details after successful save
- Cache invalidation after create/update

## UI Components

- Create reusable components:
- ProductCard with image, details, actions
- SearchBar with debounced input
- Pagination controls with prev/next/page numbers
- Modal for delete confirmation
- LoadingSpinner and skeleton loaders
- ErrorMessage component
- FormInput with validation display
- Button variants (primary, secondary, danger)
- CategorySelect dropdown
- ImageUpload component

## Styling & UX

- Apply color palette consistently:
- Primary: #0D1821 (dark backgrounds, text)
- Light: #EFF1F3 (backgrounds, cards)
- Accent 1: #4E6E5D (buttons, links)
- Accent 2: #AD8A64 (secondary actions)
- Accent 3: #A44A3F (delete, errors)
- Ensure responsive design for all screen sizes
- Add smooth transitions and micro-interactions
- Implement proper spacing and typography hierarchy
- Add hover states and focus indicators
- Ensure proper loading states for all async operations

## Error Handling & Validation

- Client-side form validation with error messages
- API error handling with user-friendly messages
- Network error fallbacks
- 404 handling for invalid product slugs
- Protected route redirects for unauthorized access

## Deployment Preparation

- Configure environment variables for API base URL
- Add README with setup instructions and live URLs
- Test all flows (auth, CRUD, search, pagination)
- Optimize for production build
- Deploy to Vercel with proper configuration