/**
 * Custom color palette for the Product Management App
 * Based on the design requirements from the implementation plan
 */

export const colors = {
  primary: "#0D1821", // Dark backgrounds, text
  light: "#EFF1F3", // Backgrounds, cards
  accent1: "#4E6E5D", // Buttons, links
  accent2: "#AD8A64", // Secondary actions
  accent3: "#A44A3F", // Delete, errors
} as const;

export const colorVariants = {
  primary: {
    DEFAULT: colors.primary,
    foreground: colors.light,
  },
  light: {
    DEFAULT: colors.light,
    foreground: colors.primary,
  },
  accent1: {
    DEFAULT: colors.accent1,
    foreground: colors.light,
  },
  accent2: {
    DEFAULT: colors.accent2,
    foreground: colors.light,
  },
  accent3: {
    DEFAULT: colors.accent3,
    foreground: colors.light,
  },
} as const;

// Tailwind CSS class mappings for easy reference
export const colorClasses = {
  text: {
    primary: "text-primary",
    light: "text-light",
    accent1: "text-accent-1",
    accent2: "text-accent-2",
    accent3: "text-accent-3",
  },
  background: {
    primary: "bg-primary",
    light: "bg-light",
    accent1: "bg-accent-1",
    accent2: "bg-accent-2",
    accent3: "bg-accent-3",
  },
  border: {
    primary: "border-primary",
    light: "border-light",
    accent1: "border-accent-1",
    accent2: "border-accent-2",
    accent3: "border-accent-3",
  },
} as const;

// Usage examples and semantic color mappings
export const semanticColors = {
  // Buttons
  primaryButton: "bg-accent-1 text-light hover:bg-accent-1/90",
  secondaryButton: "bg-accent-2 text-light hover:bg-accent-2/90",
  dangerButton: "bg-accent-3 text-light hover:bg-accent-3/90",

  // Cards
  card: "bg-light border border-primary/10",
  cardHover: "hover:shadow-lg transition-shadow",

  // Text
  heading: "text-primary",
  body: "text-primary/80",
  muted: "text-primary/60",

  // Status
  success: "text-accent-1",
  warning: "text-accent-2",
  error: "text-accent-3",
} as const;
