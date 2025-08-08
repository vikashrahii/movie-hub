import axios from "axios";
import { Movie, MovieDetails, SearchParams, SearchResponse } from "@/types/omdb";

const API_KEY = "25b344a"; // This is the API key from the provided URL
const API_URL = "https://www.omdbapi.com/";

const api = axios.create({
  baseURL: API_URL,
  params: {
    apikey: API_KEY,
  },
});

export const searchMovies = async ({
  s,
  type,
  y,
  page = 1,
}: SearchParams): Promise<{
  data: Movie[] | null;
  totalResults: number;
  error?: string;
}> => {
  try {
    const params: Record<string, string | number> = { s };
    
    if (type && type !== "all") {
      params.type = type;
    }
    
    if (y) {
      params.y = y;
    }
    
    if (page) {
      params.page = page;
    }

    const response = await api.get<SearchResponse>("", { params });

    if (response.data.Response === "False") {
      return {
        data: null,
        totalResults: 0,
        error: response.data.Error || "No results found",
      };
    }

    return {
      data: response.data.Search,
      totalResults: parseInt(response.data.totalResults, 10),
    };
  } catch (error) {
    console.error("Error searching movies:", error);
    return {
      data: null,
      totalResults: 0,
      error: error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};

export const getMovieById = async (
  imdbID: string
): Promise<{ data: MovieDetails | null; error?: string }> => {
  try {
    const response = await api.get<MovieDetails>("", { params: { i: imdbID } });

    if (response.data.Response === "False") {
      return {
        data: null,
        error: response.data.Error || "Movie not found",
      };
    }

    return { data: response.data };
  } catch (error) {
    console.error("Error fetching movie details:", error);
    return {
      data: null,
      error: error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
};
