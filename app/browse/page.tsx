import { MovieCard } from "@/components/movie-card";
import { getMovies } from "@/lib/movies";
import Link from "next/link";

export default async function BrowsePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const movies = await getMovies();
  const query = (q || "").toLowerCase();
  const filtered = query
    ? movies.filter((movie) =>
        movie.title.toLowerCase().includes(query) ||
        movie.genres.some((g) => g.genre.name.toLowerCase().includes(query)),
      )
    : movies;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-white">Browse</h1>
          <p className="text-sm text-zinc-400">
            {filtered.length} of {movies.length} titles
          </p>
        </div>
        <form className="flex items-center gap-2">
          <input
            name="q"
            placeholder="Search by title or genre"
            defaultValue={searchParams.q}
            className="rounded-md border border-white/10 bg-black/60 px-3 py-2 text-sm text-white"
          />
          <button className="rounded-md bg-white px-3 py-2 text-xs font-semibold text-black">
            Search
          </button>
          {query ? (
            <Link
              href="/browse"
              className="text-xs text-zinc-300 underline underline-offset-4"
            >
              Clear
            </Link>
          ) : null}
        </form>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

