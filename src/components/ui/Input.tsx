/**
 * Input Component
 */

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  className?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = "text",
      placeholder,
      error,
      disabled = false,
      required = false,
      ...props
    },
    ref
  ) => {
    return (
      <div className="w-full">
        <input
          type={type}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={cn(
            "flex h-10 w-full rounded-lg border border-primary/20 bg-light px-3 py-2 text-sm text-primary placeholder:text-primary/50 focus:outline-none focus:ring-2 focus:ring-accent-1 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-accent-3 focus:ring-accent-3",
            className
          )}
          ref={ref}
          {...props}
        />
        {error && <p className="mt-1 text-sm text-accent-3">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };
