"use client";

import { useEffect, useState } from "react";
import { MovieCard } from "@/components/movies/movie-card";
import { Loader2 } from "lucide-react";

import type { Movie } from "@/types/omdb";

export function TrendingSection() {
  const [trending, setTrending] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTrending() {
      setLoading(true);
      setError(null);
      try {
        // Diverse set of popular keywords for random trending
        const keywords = [
          "Inception", "Matrix", "Titanic", "Joker", "Godfather", "Avatar", "Star Wars", "Harry Potter",
          "Interstellar", "Gladiator", "Shrek", "Frozen", "Minions", "Avengers", "Batman", "Spider-Man", "Mission Impossible", "Jurassic Park", "Rocky", "Pirates of the Caribbean"
        ];
        const randomKeyword = keywords[Math.floor(Math.random() * keywords.length)];
        const res = await fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(randomKeyword)}&type=movie&apikey=25b344a`);
        const data = await res.json();
        if (data.Response === "False") {
          setTrending([]);
          setError(data.Error || "No trending movies found.");
        } else {
          const allowedTypes = ["movie", "series", "episode"] as const;
          setTrending(
            data.Search
              .filter((movie: any) => allowedTypes.includes(movie.Type))
              .map((movie: any) => ({
                ...movie,
                Type: movie.Type as typeof allowedTypes[number],
              }))
          );
        }
      } catch (err) {
        setError("Failed to fetch trending movies.");
      } finally {
        setLoading(false);
      }
    }
    fetchTrending();
  }, []);

  return (
    <section className="my-16">
      <h2 className="text-3xl font-extrabold mb-8 text-indigo-600 dark:text-indigo-300 flex items-center gap-3">
        <span className="inline-block animate-pulse">🔥</span> Trending Movies
      </h2>
      {loading ? (
        <div className="flex justify-center items-center min-h-[160px]">
          <Loader2 className="animate-spin h-10 w-10 text-indigo-400" />
        </div>
      ) : error ? (
        <div className="text-center text-red-500 font-semibold py-8">{error}</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {trending.map((movie, idx) => (
            <div
              key={movie.imdbID}
              className="motion-safe:animate-fadeInUp"
              style={{ animationDelay: `${idx * 60}ms` }}
            >
              <MovieCard movie={movie} showType animateHover />
            </div>
          ))}
        </div>
      )}
    </section>
  );

// Add this CSS to your globals or Tailwind config:
// @layer utilities {
//   .animate-fadeInUp {
//     @apply opacity-0 translate-y-6;
//     animation: fadeInUp 0.5s forwards;
//   }
//   @keyframes fadeInUp {
//     to {
//       opacity: 1;
//       transform: translateY(0);
//     }
//   }
// }

}
