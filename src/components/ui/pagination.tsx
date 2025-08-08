"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
import { useSearch } from "@/contexts/search-context";
import { Button } from "./button";
import { cn } from "@/lib/utils";

export function Pagination() {
  const { page, totalResults, isLoading, setPage, search } = useSearch();
  
  // Calculate total pages (OMDb returns 10 results per page)
  const totalPages = Math.ceil(totalResults / 10);
  const hasPrevious = page > 1;
  const hasNext = page < totalPages;
  const isFirstPage = page === 1;
  const isLastPage = page === totalPages || totalPages === 0;

  // Generate array of page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5; // Show max 5 page numbers at a time
    
    if (totalPages <= maxVisiblePages) {
      // Show all pages if there are fewer than maxVisiblePages
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);
      
      // Calculate start and end of the middle section
      let startPage = Math.max(2, page - 1);
      let endPage = Math.min(totalPages - 1, page + 1);
      
      // Adjust if we're near the start or end
      if (page <= 3) {
        endPage = 3;
      } else if (page >= totalPages - 2) {
        startPage = totalPages - 2;
      }
      
      // Add ellipsis if needed before middle section
      if (startPage > 2) {
        pages.push('...');
      }
      
      // Add middle section
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
      
      // Add ellipsis if needed after middle section
      if (endPage < totalPages - 1) {
        pages.push('...');
      }
      
      // Always show last page
      if (totalPages > 1) {
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages || newPage === page) return;
    
    setPage(newPage);
    // Scroll to top of results
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Trigger search with new page
    search({ page: newPage });
  };

  if (totalPages <= 1) return null;

  return (
    <nav
      className="flex items-center justify-between border-t border-gray-200 px-4 py-3 sm:px-6 dark:border-gray-700"
      aria-label="Pagination"
    >
      <div className="hidden sm:block">
        <p className="text-sm text-gray-700 dark:text-gray-300">
          Showing page <span className="font-medium">{page}</span> of{" "}
          <span className="font-medium">{totalPages}</span> pages
        </p>
      </div>
      <div className="flex flex-1 justify-between sm:justify-end space-x-2">
        <Button
          variant="outline"
          onClick={() => handlePageChange(page - 1)}
          disabled={!hasPrevious || isLoading}
          className={cn(
            "relative inline-flex items-center rounded-md px-3 py-2 text-sm font-medium",
            !hasPrevious && "opacity-50 cursor-not-allowed"
          )}
        >
          <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
          <span className="ml-2">Previous</span>
        </Button>

        <div className="hidden sm:flex space-x-1">
          {getPageNumbers().map((pageNumber, index) => (
            <button
              key={index}
              onClick={() => typeof pageNumber === 'number' && handlePageChange(pageNumber)}
              disabled={pageNumber === '...' || page === pageNumber || isLoading}
              className={cn(
                "relative inline-flex items-center px-4 py-2 text-sm font-medium rounded-md",
                page === pageNumber
                  ? "z-10 bg-indigo-600 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  : "text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:outline-offset-0 dark:text-gray-100 dark:ring-gray-700 dark:hover:bg-gray-700",
                pageNumber === '...' && "pointer-events-none",
                isLoading && "opacity-50 cursor-not-allowed"
              )}
              aria-current={page === pageNumber ? 'page' : undefined}
            >
              {pageNumber}
            </button>
          ))}
        </div>

        <Button
          variant="outline"
          onClick={() => handlePageChange(page + 1)}
          disabled={!hasNext || isLoading}
          className={cn(
            "relative inline-flex items-center rounded-md px-3 py-2 text-sm font-medium",
            !hasNext && "opacity-50 cursor-not-allowed"
          )}
        >
          <span className="mr-2">Next</span>
          <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
        </Button>
      </div>
    </nav>
  );
}
