import { use } from "react";
import { notFound } from "next/navigation";

interface MovieDetailsProps {
  params: { id: string };
}

async function fetchMovie(id: string) {
  const apiKey = "25b344a";
  const url = `http://www.omdbapi.com/?i=${id}&apikey=${apiKey}`;
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    const data = await res.json();
    if (data.Response === "False") return null;
    return data;
  } catch (err) {
    return null;
  }
}

export default async function MovieDetails({ params }: MovieDetailsProps) {
  const { id } = params;
  const movie = await fetchMovie(id);

  if (!movie) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-2xl font-semibold mb-2">Movie not found</h2>
        <p className="text-gray-500">We couldn't find details for this movie.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-shrink-0 mx-auto md:mx-0">
          <img
            src={movie.Poster !== "N/A" ? movie.Poster : "/images/placeholder-poster.png"}
            alt={movie.Title}
            className="w-64 h-auto rounded-lg shadow-lg object-cover bg-gray-100 dark:bg-gray-800"
            width={256} height={384}
          />
        </div>
        <div className="flex-1 flex flex-col gap-2">
          <h1 className="text-3xl font-bold mb-2">{movie.Title}</h1>
          <div className="flex flex-wrap gap-4 text-gray-600 dark:text-gray-300 mb-2">
            <span><strong>Type:</strong> {movie.Type}</span>
            <span><strong>Year:</strong> {movie.Year}</span>
            <span><strong>Released:</strong> {movie.Released}</span>
            <span><strong>Runtime:</strong> {movie.Runtime}</span>
            <span><strong>Genre:</strong> {movie.Genre}</span>
            <span><strong>Rated:</strong> {movie.Rated}</span>
          </div>
          <div className="mb-2">
            <span className="inline-flex items-center gap-1 text-yellow-500 font-semibold">
              IMDb: {movie.imdbRating}/10
            </span>
            {movie.imdbVotes && movie.imdbVotes !== "N/A" && (
              <span className="ml-2 text-xs text-gray-400">({movie.imdbVotes} votes)</span>
            )}
          </div>
          <div className="mb-2">
            <strong>Director:</strong> {movie.Director}
          </div>
          <div className="mb-2">
            <strong>Actors:</strong> {movie.Actors}
          </div>
          <div className="mb-2">
            <strong>Plot:</strong> {movie.Plot}
          </div>
          <div className="mb-2">
            <strong>Language:</strong> {movie.Language}
          </div>
          <div className="mb-2">
            <strong>Country:</strong> {movie.Country}
          </div>
          <div className="mb-2">
            <strong>Awards:</strong> {movie.Awards}
          </div>
        </div>
      </div>
    </div>
  );
}
