import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { MovieCard, type MovieWithGenres } from "@/components/movie-card";
import Link from "next/link";

export default async function WatchlistPage() {
  const session = await getSession();

  if (!session?.user?.id) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <p className="text-sm text-zinc-200">
          Please <Link href="/login">sign in</Link> to view your watchlist.
        </p>
      </div>
    );
  }

  const items = await prisma.watchlist.findMany({
    where: { userId: session.user.id },
    include: {
      movie: {
        include: { genres: { include: { genre: true } } },
      },
    },
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-white">My List</h1>
        <p className="text-sm text-zinc-400">
          {items.length} title{items.length === 1 ? "" : "s"}
        </p>
      </div>
      {items.length === 0 ? (
        <p className="text-sm text-zinc-300">
          Nothing saved yet. Explore the catalog and add favorites.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <MovieCard
              key={item.id}
              movie={item.movie as MovieWithGenres}
              actionLabel="Remove"
            />
          ))}
        </div>
      )}
    </div>
  );
}

