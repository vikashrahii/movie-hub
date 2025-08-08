"use client";

import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState, KeyboardEvent } from "react";
import { useSearch } from "@/contexts/search-context";
import { Search as SearchIcon, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function SearchBar() {
  const { query, setQuery, search, isLoading } = useSearch();
  const [inputValue, setInputValue] = useState(query);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  // Update input value when query changes (e.g., from URL)
  useEffect(() => {
    setInputValue(query);
  }, [query]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (inputValue.trim()) {
        search({ s: inputValue.trim() });
        // Focus the input after search
        inputRef.current?.focus();
      }
    },
    [inputValue, search]
  );

  const handleClear = useCallback(() => {
    setInputValue("");
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      handleClear();
    } else if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as React.FormEvent);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <MagnifyingGlassIcon className="w-5 h-5 text-gray-400" />
        </div>
        <Input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search for movies or TV shows..."
          className={cn(
            "w-full pl-10 pr-10 py-6 text-base rounded-lg border border-gray-300 dark:border-gray-700",
            "focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:focus:ring-indigo-600 dark:focus:border-indigo-600",
            "dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"
          )}
          aria-label="Search movies and TV shows"
        />
        {inputValue && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleClear}
            className="absolute right-14 top-1/2 -translate-y-1/2 h-8 w-8 text-gray-400 hover:text-gray-600 dark:text-gray-400 dark:hover:text-gray-200"
            aria-label="Clear search"
          >
            <XMarkIcon className="h-4 w-4" />
          </Button>
        )}
        <Button
          type="submit"
          className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0 rounded-md"
          variant="default"
          size="icon"
          disabled={isLoading || !inputValue.trim()}
          aria-label="Search"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <SearchIcon className="h-4 w-4" />
          )}
        </Button>
      </div>
    </form>
  );
}
