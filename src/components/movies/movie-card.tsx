"use client";

import Image from "next/image";
import { Movie } from "@/types/omdb";
import { PlayCircleIcon, StarIcon } from "@heroicons/react/24/solid";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface MovieCardProps {
  movie: Movie;
  showType?: boolean;
  animateHover?: boolean;
}

export function MovieCard({ movie, showType = true, animateHover = false }: MovieCardProps) {
  const { Title, Year, Poster, Type, imdbID } = movie;
  
  // Handle placeholder image if no poster is available
  const posterUrl = Poster !== "N/A" 
    ? Poster 
    : "/images/placeholder-poster.png";

  return (
    <Link
      href={`/movie/${imdbID}`}
      className={cn(
        "group relative block overflow-hidden rounded-xl bg-white shadow-lg transition-all duration-300 dark:bg-gray-800 dark:shadow-gray-900/20 dark:hover:shadow-gray-900/40",
        animateHover && "hover:shadow-indigo-400/40 hover:scale-[1.045] hover:-translate-y-1 ring-1 ring-transparent hover:ring-indigo-300/50 dark:hover:shadow-indigo-900/40 dark:hover:ring-indigo-700/40"
      )}
      aria-label={`View details for ${Title}`}
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10" />
        
        <Image
          src={posterUrl}
          alt={`${Title} poster`}
          fill
          className="object-cover transition-all duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33.33vw, 25vw"
          placeholder="blur"
          blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDUwIiB2aWV3Qm94PSIwIDAgMzAwIDQ1MCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2YzZjRmNiIgZmlsbC1vcGFjaXR5PSIwLjEiLz48L3N2Zz4="
        />
        
        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-all duration-300 group-hover:opacity-100 z-20">
          <div className="flex flex-col items-center">
            <PlayCircleIcon className="h-16 w-16 text-white/90 drop-shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-2xl" />
            <span className="mt-2 text-sm font-medium text-white/90 opacity-0 transition-all duration-300 group-hover:opacity-100">
              View Details
            </span>
          </div>
        </div>
        
        {/* Type badge */}
        {showType && (
          <div className="absolute top-3 right-3 rounded-full bg-indigo-600/90 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm transition-all duration-300 group-hover:bg-indigo-700/90 group-hover:shadow-md dark:bg-indigo-700/80 dark:group-hover:bg-indigo-600/90">
            {Type === 'movie' ? 'Movie' : Type === 'series' ? 'TV Show' : 'Episode'}
          </div>
        )}
        
        {/* Year badge */}
        <div className="absolute bottom-3 left-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm transition-all duration-300 group-hover:bg-black/80 dark:bg-gray-900/80">
          {Year}
        </div>
      </div>
      
      <div className="p-4 transition-all duration-300 group-hover:bg-gray-50 dark:group-hover:bg-gray-700/30">
        <h3 className="mb-1 text-sm font-semibold text-gray-900 line-clamp-2 transition-colors duration-300 group-hover:text-indigo-600 dark:text-gray-100 dark:group-hover:text-indigo-400">
          {Title}
        </h3>
        {movie.imdbRating && movie.imdbRating !== "N/A" && (
          <div className="mt-2 flex items-center space-x-1.5">
            <StarIcon className="h-4 w-4 text-yellow-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {movie.imdbRating}/10
            </span>
            <span className="text-xs text-gray-400">
              • {movie.imdbVotes} votes
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}
