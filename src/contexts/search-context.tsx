"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Movie, SearchParams, MediaType } from "@/types/omdb";
import { searchMovies } from "@/services/omdb";
import { useToast } from "@/components/ui/use-toast";

type SearchContextType = {
  query: string;
  type: MediaType;
  year: string;
  page: number;
  results: any[];
  totalResults: number;
  totalPages: number;
  isLoading: boolean;
  error: string | null;
  setQuery: (query: string) => void;
  setType: (type: MediaType) => void;
  setYear: (year: string) => void;
  setPage: (page: number) => void;
  search: (params?: Partial<SearchParams>) => Promise<void>;
  clearResults: () => void;
};

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const SearchProvider = ({ children }: { children: ReactNode }) => {
  // Listen for logo click to reset search state
  React.useEffect(() => {
    const resetHandler = () => {
      setState(prev => ({
        ...prev,
        query: "",
        type: "all",
        year: "",
        page: 1,
        results: [],
        totalResults: 0,
        totalPages: 0,
        error: null,
      }));
    };
    window.addEventListener("moviehub:resetSearch", resetHandler);
    return () => window.removeEventListener("moviehub:resetSearch", resetHandler);
  }, []);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const [state, setState] = useState<{
    query: string;
    type: MediaType;
    year: string;
    page: number;
    results: Movie[];
    totalResults: number;
    totalPages: number;
    isLoading: boolean;
    error: string | null;
  }>({
    query: searchParams.get("q") || "",
    type: (searchParams.get("type") as MediaType) || "all",
    year: searchParams.get("y") || "",
    page: parseInt(searchParams.get("page") || "1", 10),
    results: [],
    totalResults: 0,
    totalPages: 0,
    isLoading: false,
    error: null,
  });

  const search = useCallback(
    async (params: Partial<SearchParams> = {}) => {
      try {
        setState((prev) => ({ ...prev, isLoading: true, error: null }));

        // Use the provided params or fall back to current state
        const searchParams: SearchParams = {
          s: params?.s || state.query,
          type: (params?.type as MediaType) || state.type,
          y: params?.y || state.year,
          page: params?.page ? Number(params.page) : state.page,
        };

        // Only search if we have a query
        if (!searchParams.s) {
          setState((prev) => ({
            ...prev,
            results: [],
            totalResults: 0,
            totalPages: 0,
            isLoading: false,
          }));
          return;
        }

        // Update URL with search params
        const urlParams = new URLSearchParams();
        if (searchParams.s) urlParams.set('q', searchParams.s);
        if (searchParams.type) urlParams.set('type', searchParams.type);
        if (searchParams.y) urlParams.set('y', searchParams.y);
        if (searchParams.page) urlParams.set('page', searchParams.page.toString());
        
        if (urlParams.toString()) {
          router.push(`/?${urlParams.toString()}`);
        }

        const response = await searchMovies(searchParams);

        if (response.error) {
          throw new Error(response.error);
        }

        const itemsPerPage = 10;
        const totalResults = response.totalResults || 0;
        const totalPages = Math.ceil(totalResults / itemsPerPage);
        
        setState((prev) => ({
          ...prev,
          results: response.data || [],
          totalResults,
          totalPages,
          isLoading: false,
        }));
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to fetch movies";

        toast({
          title: "Error",
          description: errorMessage,
          type: 'error' // Using valid type property
        });

        setState((prev) => ({
          ...prev,
          error: errorMessage,
          isLoading: false,
        }));
      }
    },
    [state.query, state.type, state.year, state.page, router, toast]
  );

  const clearResults = useCallback(() => {
    setState((prev) => ({
      ...prev,
      results: [],
      totalResults: 0,
      query: "",
      error: null,
    }));
  }, []);

  const setQuery = useCallback((query: string) => {
    setState((prev) => ({ ...prev, query }));
  }, []);

  const setType = useCallback((type: MediaType) => {
    setState((prev) => ({ ...prev, type }));
  }, []);

  const setYear = useCallback((year: string) => {
    setState((prev) => ({ ...prev, year }));
  }, []);

  const setPage = useCallback((page: number) => {
    setState((prev) => ({
      ...prev,
      page,
    }));
  }, []);

  const value = React.useMemo(() => ({
    ...state,
    setQuery,
    setType,
    setYear,
    setPage,
    search,
    clearResults,
  }), [state, search, clearResults]);

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (context === undefined) {
    throw new Error("useSearch must be used within a SearchProvider");
  }
  return context;
};
