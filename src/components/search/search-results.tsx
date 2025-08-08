"use client";

import { useEffect, useState } from "react";
import { useSearch } from "@/contexts/search-context";
import { MovieCard } from "@/components/movies/movie-card";
import { Pagination } from "@/components/search/pagination";
import { SearchFilters } from "./filters";
import { Loader2, Film, Search, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { ReactNode } from "react";

// Animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
} as const;

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
    }
  },
} as const;

export function SearchResults() {
  const { results, totalResults, isLoading, error, query } = useSearch();
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  // Track initial load for animation purposes
  useEffect(() => {
    if (results.length > 0) {
      setIsInitialLoad(false);
    }
  }, [results]);

  if (isLoading && results.length === 0) {
    return (
      <section className="my-12">
        <h2 className="text-2xl font-bold mb-6 text-indigo-600 dark:text-indigo-300 flex items-center gap-2">
          <Search className="inline-block h-6 w-6 animate-bounce text-indigo-400" />
          Search Results
        </h2>
        <SearchFilters />
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex min-h-[400px] flex-col items-center justify-center py-12"
        >
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          >
            <Loader2 className="h-16 w-16 animate-spin text-indigo-600 dark:text-indigo-400" />
          </motion.div>
          <motion.p 
            className="mt-6 text-lg font-medium text-gray-700 dark:text-gray-300"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Searching for movies...
          </motion.p>
        </motion.div>
      </section>
    );
  }

  if (error) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl bg-red-50 p-8 text-center dark:bg-red-900/20"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/50">
          <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
        </div>
        <h3 className="mt-3 text-lg font-medium text-red-800 dark:text-red-200">
          Something went wrong
        </h3>
        <p className="mt-2 text-red-700 dark:text-red-300">{error}</p>
        <p className="mt-2 text-sm text-red-600 dark:text-red-400">
          Please try again later or check your search query.
        </p>
      </motion.div>
    );
  }

  if (results.length === 0 && !isInitialLoad) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl bg-gray-50 p-12 text-center dark:bg-gray-800/50"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
          <Search className="h-8 w-8" />
        </div>
        <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
          {query ? "No results found" : "Start exploring movies"}
        </h3>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          {query 
            ? "Try adjusting your search or filter to find what you're looking for."
            : "Use the search bar above to find your favorite movies and TV shows."}
        </p>
      </motion.div>
    );
  }

  return (
    <section className="my-12">
      <h2 className="text-2xl font-bold mb-6 text-indigo-600 dark:text-indigo-300 flex items-center gap-2">
        <Search className="inline-block h-6 w-6 animate-bounce text-indigo-400" />
        Search Results
      </h2>
      <SearchFilters />
      <div className="space-y-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              {query ? 'Search Results' : 'Popular Movies'}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {totalResults} {totalResults === 1 ? 'result' : 'results'} found
            </p>
          </div>
        </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={`results-${query}-${results[0]?.imdbID || 'empty'}`}
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {results.map((movie, index) => (
            <motion.div key={movie.imdbID} variants={item}>
              <MovieCard movie={movie} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {totalResults > 10 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Pagination />
        </motion.div>
      )}
    </div>
    </section>
  );
}
