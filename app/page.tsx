import { Hero } from "@/components/hero";
import { MovieCard } from "@/components/movie-card";
import { getHeroMovie, getMovies } from "@/lib/movies";

export default async function Home() {
  const [heroMovie, movies] = await Promise.all([getHeroMovie(), getMovies()]);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-8 sm:px-6">
      {heroMovie ? <Hero movie={heroMovie} /> : null}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Popular</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  );
}
