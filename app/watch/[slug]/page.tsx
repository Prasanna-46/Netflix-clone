import { Player } from "@/components/player";
import { WatchlistButton } from "@/components/watchlist-button";
import { getMovieBySlug } from "@/lib/movies";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function WatchPage({ params }: Props) {
  const { slug } = await params;
  if (!slug) return notFound();

  const movie = await getMovieBySlug(slug);

  if (!movie) {
    return notFound();
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6">
      <Player src={movie.videoUrl} poster={movie.bannerUrl} movieId={movie.id} />
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h1 className="text-2xl font-semibold">{movie.title}</h1>
            <p className="text-sm text-zinc-300">{movie.contentRating}</p>
          </div>
          <WatchlistButton movieId={movie.id} />
        </div>
        <p className="text-sm text-zinc-200">{movie.description}</p>
        <div className="flex flex-wrap gap-2 text-xs text-zinc-300">
          {movie.genres.map(({ genre }) => (
            <span
              key={genre.name}
              className="rounded-full bg-white/5 px-2 py-1 text-[11px]"
            >
              {genre.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

