"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { Button } from "@/components/ui/button";
import { useSearch } from "@/contexts/search-context";
import { cn } from "@/lib/utils";

export function Pagination() {
  const { page, totalPages, setPage, isLoading } = useSearch();

  if (totalPages <= 1) {
    return null;
  }

  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, page - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="mt-12 flex items-center justify-center space-x-1 sm:space-x-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setPage(page - 1)}
        disabled={page === 1 || isLoading}
        className="h-9 w-9 rounded-full p-0 transition-all duration-200 hover:scale-105 disabled:opacity-50"
        aria-label="Previous page"
      >
        <ChevronLeftIcon className="h-4 w-4" />
      </Button>

      {page > 3 && totalPages > 5 && (
        <>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPage(1)}
            disabled={isLoading}
            className={cn(
              "h-9 w-9 rounded-full p-0 text-sm font-medium transition-all duration-200 hover:scale-105",
              page === 1 && "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300"
            )}
          >
            1
          </Button>
          {page > 4 && <span className="px-1 text-gray-500">...</span>}
        </>
      )}

      {pageNumbers.map((pageNum) => (
        <Button
          key={pageNum}
          variant={pageNum === page ? "default" : "ghost"}
          size="sm"
          onClick={() => setPage(pageNum)}
          disabled={isLoading}
          className={cn(
            "h-9 w-9 rounded-full p-0 text-sm font-medium transition-all duration-200 hover:scale-105",
            pageNum === page && "bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-700 dark:hover:bg-indigo-600"
          )}
          aria-current={pageNum === page ? "page" : undefined}
        >
          {pageNum}
        </Button>
      ))}

      {page < totalPages - 2 && totalPages > 5 && (
        <>
          {page < totalPages - 3 && <span className="px-1 text-gray-500">...</span>}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPage(totalPages)}
            disabled={isLoading}
            className={cn(
              "h-9 w-9 rounded-full p-0 text-sm font-medium transition-all duration-200 hover:scale-105",
              page === totalPages && "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300"
            )}
          >
            {totalPages}
          </Button>
        </>
      )}

      <Button
        variant="outline"
        size="sm"
        onClick={() => setPage(page + 1)}
        disabled={page === totalPages || isLoading}
        className="h-9 w-9 rounded-full p-0 transition-all duration-200 hover:scale-105 disabled:opacity-50"
        aria-label="Next page"
      >
        <ChevronRightIcon className="h-4 w-4" />
      </Button>
    </div>
  );
}
