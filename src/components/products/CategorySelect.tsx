/**
 * Category Select Dropdown Component
 */

"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui";
import { Category } from "@/types";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface CategorySelectProps {
  categories: Category[];
  selectedCategoryId?: string;
  className?: string;
}

export function CategorySelect({
  categories,
  selectedCategoryId,
  className,
}: CategorySelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  console.log(
    "CategorySelect render - selectedCategoryId prop:",
    selectedCategoryId
  );
  console.log(
    "CategorySelect render - URL category:",
    searchParams.get("category")
  );

  const selectedCategory = categories.find(
    (cat) => cat.id === selectedCategoryId
  );

  const handleCategorySelect = (categoryId: string) => {
    console.log(
      "CategorySelect - handleCategorySelect called with:",
      categoryId
    );
    console.log(
      "CategorySelect - current selectedCategoryId:",
      selectedCategoryId
    );
    console.log("CategorySelect - current URL:", window.location.href);

    const params = new URLSearchParams(searchParams);

    if (categoryId === selectedCategoryId) {
      // Remove filter if same category is selected
      params.delete("category");
      console.log(
        "CategorySelect - removing category filter (same category selected)"
      );
    } else {
      params.set("category", categoryId);
      console.log("CategorySelect - setting category filter to:", categoryId);
    }

    // Reset to first page when filtering
    params.delete("page");

    const newUrl = params.toString() ? `?${params.toString()}` : "";
    console.log("CategorySelect - pushing new URL:", newUrl);

    // Use window.history.replaceState for immediate URL update
    window.history.replaceState(
      null,
      "",
      newUrl === "" ? window.location.pathname : newUrl
    );
    // Also use router.replace for consistency
    router.replace(newUrl === "" ? window.location.pathname : newUrl);

    setIsOpen(false);
  };

  const handleClearFilter = () => {
    console.log("CategorySelect - handleClearFilter called");
    console.log("CategorySelect - current URL:", window.location.href);

    const params = new URLSearchParams(searchParams);
    params.delete("category");
    params.delete("page");

    const newUrl = params.toString() ? `?${params.toString()}` : "";
    console.log("CategorySelect - clearing filter, new URL:", newUrl);

    // Use window.history.replaceState for immediate URL update
    window.history.replaceState(
      null,
      "",
      newUrl === "" ? window.location.pathname : newUrl
    );
    // Also use router.replace for consistency
    router.replace(newUrl === "" ? window.location.pathname : newUrl);

    setIsOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest("[data-category-select]")) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={`relative ${className}`} data-category-select>
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full justify-between"
      >
        <span className="truncate">
          {selectedCategory ? selectedCategory.name : "All Categories"}
        </span>
        <ChevronDown
          className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")}
        />
      </Button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-light border border-primary/10 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
          <div className="p-1">
            <button
              onClick={handleClearFilter}
              className={cn(
                "w-full text-left px-3 py-2 text-sm rounded hover:bg-primary/5 transition-colors flex items-center justify-between",
                !selectedCategoryId && "bg-primary/10 text-primary"
              )}
            >
              <span>All Categories</span>
              {!selectedCategoryId && <Check className="h-4 w-4" />}
            </button>

            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategorySelect(category.id)}
                className={cn(
                  "w-full text-left px-3 py-2 text-sm rounded hover:bg-primary/5 transition-colors flex items-center justify-between",
                  selectedCategoryId === category.id &&
                    "bg-primary/10 text-primary"
                )}
              >
                <span className="truncate">{category.name}</span>
                {selectedCategoryId === category.id && (
                  <Check className="h-4 w-4" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
