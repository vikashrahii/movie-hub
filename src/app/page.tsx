"use client";

import { useEffect } from "react";
import { useSearch } from "@/contexts/search-context";
import { SearchBar } from "@/components/search/search-bar";
import { SearchFilters } from "@/components/search/filters";
import { SearchResults } from "@/components/search/search-results";
import { Toaster } from "@/components/ui/toaster";
import { TrendingSection } from "@/components/home/trending";

import { useRouter, useSearchParams } from "next/navigation";
import { MediaType } from "@/types/omdb";

export default function Home() {
  const { search, setQuery, setType, setYear, setPage } = useSearch();
  const router = useRouter();
  const searchParams = useSearchParams();

  // On mount, if there is a query param, set state and search; else show trending
  useEffect(() => {
    const q = searchParams.get("q") || "";
    const type = searchParams.get("type") || "all";
    const y = searchParams.get("y") || "";
    const page = searchParams.get("page") || "1";
    setQuery(q);
    setType(type as MediaType);
    setYear(y);
    setPage(Number(page));
    if (q) {
      search({ s: q, type: type as MediaType, y, page: Number(page) });
    } else {
      search({ s: "" }); // Trending
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              MovieHub
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Discover your next favorite movie or TV show
            </p>
          </div>
          {/* Always show SearchBar and Filters at the top. Show Trending OR SearchResults below. */}
          <SearchBar />
          <div className="my-4" />
          <SearchFilters />
          <div className="my-12" />
          {/** Only show Trending if no query, else show SearchResults */}
          {(!searchParams.get("q") || searchParams.get("q") === "") ? (
            <TrendingSection />
          ) : (
            <SearchResults />
          )}
        </div>
      </div>
      <Toaster />
    </div>
  );
}
