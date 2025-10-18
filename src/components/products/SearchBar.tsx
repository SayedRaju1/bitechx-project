/**
 * Search Bar Component with Debouncing and URL Sync
 */

"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useDebounce } from "@/hooks";
import { Input } from "@/components/ui";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  placeholder?: string;
  className?: string;
  onSearch?: (query: string) => void;
}

export function SearchBar({
  placeholder = "Search products...",
  className,
  onSearch,
}: SearchBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [isClearing, setIsClearing] = useState(false);
  const debouncedQuery = useDebounce(query, 300);

  // Handle immediate clearing when query becomes empty (not via clear button)
  useEffect(() => {
    console.log(
      "SearchBar immediate clear effect - query:",
      query,
      "isClearing:",
      isClearing
    );
    // Only clear if we're not clearing and the query is empty AND there was a search query in the URL
    if (
      !isClearing &&
      (!query || query.trim() === "") &&
      searchParams.get("q")
    ) {
      console.log(
        "SearchBar - clearing URL because query is empty and there was a search query"
      );
      const currentPath = window.location.pathname;
      window.history.replaceState(null, "", currentPath);
      router.replace(currentPath);

      if (onSearch) {
        onSearch("");
      }
    }
  }, [query, isClearing, router, onSearch, searchParams]);

  // Update URL when debounced query changes
  useEffect(() => {
    console.log(
      "SearchBar debounced effect - debouncedQuery:",
      debouncedQuery,
      "isClearing:",
      isClearing
    );

    // Skip if we're in the middle of clearing
    if (isClearing) {
      console.log("SearchBar debounced effect - skipping because isClearing");
      return;
    }

    // Handle empty query by immediately clearing URL - but only if there was a search query before
    if (!debouncedQuery || debouncedQuery.trim() === "") {
      // Only clear if there was a search query in the URL before
      if (searchParams.get("q")) {
        console.log(
          "SearchBar debounced effect - clearing URL because debouncedQuery is empty and there was a search query"
        );
        const currentPath = window.location.pathname;
        window.history.replaceState(null, "", currentPath);
        router.replace(currentPath);

        if (onSearch) {
          onSearch("");
        }
      } else {
        console.log(
          "SearchBar debounced effect - debouncedQuery is empty but no search query in URL, skipping clear"
        );
      }
      return;
    }

    console.log(
      "SearchBar debounced effect - setting search query:",
      debouncedQuery
    );

    const params = new URLSearchParams(searchParams);
    params.set("q", debouncedQuery);

    // Clear category filter when searching
    params.delete("category");
    console.log("SearchBar - clearing category filter");
    // Reset to first page when searching
    params.delete("page");

    const newUrl = params.toString() ? `?${params.toString()}` : "";
    console.log("SearchBar - pushing new URL:", newUrl);
    router.push(newUrl, { scroll: false });

    if (onSearch) {
      onSearch(debouncedQuery);
    }
  }, [debouncedQuery, searchParams, router, onSearch, isClearing]);

  const handleClear = useCallback(() => {
    // Set clearing flag to prevent debounced effect from interfering
    setIsClearing(true);

    // Clear the input immediately
    setQuery("");

    // Force immediate URL update using window.history
    const currentPath = window.location.pathname;
    window.history.replaceState(null, "", currentPath);
    router.replace(currentPath);

    if (onSearch) {
      onSearch("");
    }

    // Reset clearing flag after a short delay
    setTimeout(() => {
      setIsClearing(false);
    }, 500);
  }, [router, onSearch]);

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primary/60 h-4 w-4" />
        <Input
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10 pr-10"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-primary/60 hover:text-primary transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
