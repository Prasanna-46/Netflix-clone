import Image from "next/image";
import Link from "next/link";
import { WatchlistButton } from "./watchlist-button";

type Genre = { genre: { name: string } };

export type MovieWithGenres = {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnailUrl: string;
  isPremium: boolean;
  genres: Genre[];
};

export function MovieCard({
  movie,
  actionLabel,
}: {
  movie: MovieWithGenres;
  actionLabel?: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-lg bg-zinc-900 ring-1 ring-white/5 transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/watch/${movie.slug}`}>
        <div className="relative h-48 w-full">
          <Image
            src={movie.thumbnailUrl}
            alt={movie.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="space-y-3 p-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-white line-clamp-1">
              {movie.title}
            </p>
            <p className="text-[11px] uppercase tracking-wide text-red-300">
              {movie.isPremium ? "Premium" : "Included"}
            </p>
          </div>
          <WatchlistButton movieId={movie.id} label={actionLabel} />
        </div>
        <p className="text-xs text-zinc-300 line-clamp-2">{movie.description}</p>
        <div className="flex flex-wrap gap-1">
          {movie.genres.map(({ genre }) => (
            <span
              key={genre.name}
              className="rounded-full bg-white/5 px-2 py-0.5 text-[11px] text-zinc-200"
            >
              {genre.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

