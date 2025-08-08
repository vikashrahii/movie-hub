// Types for OMDb API responses

export interface Movie {
  Title: string;
  Year: string;
  imdbID: string;
  Type: 'movie' | 'series' | 'episode';
  Poster: string;
  imdbRating?: string;
  imdbVotes?: string;
}

export interface MovieDetails extends Omit<Movie, 'Type'> {
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Ratings: {
    Source: string;
    Value: string;
  }[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  DVD?: string;
  BoxOffice?: string;
  Production?: string;
  Website?: string;
  totalSeasons?: string;
  Response: 'True' | 'False';
  Error?: string;
}

export interface SearchResponse {
  Search: Movie[];
  totalResults: string;
  Response: 'True' | 'False';
  Error?: string;
}

export type MediaType = 'movie' | 'series' | 'episode' | 'all';

export interface SearchParams {
  s: string;
  type?: MediaType;
  y?: string;
  page?: number;
}
