import Link from "next/link";
import Image from "next/image";

type HeroMovie = {
  id: string;
  title: string;
  description: string;
  bannerUrl: string;
  slug: string;
  trailerUrl: string;
  isPremium: boolean;
};

export function Hero({ movie }: { movie: HeroMovie }) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-white/5 to-black">
      <div className="absolute inset-0">
        <Image
          src={movie.bannerUrl}
          alt={movie.title}
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
      </div>
      <div className="relative z-10 p-8 sm:p-12">
        <p className="mb-2 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">
          {movie.isPremium ? "Premium" : "New"}
        </p>
        <h1 className="text-3xl font-bold sm:text-4xl">{movie.title}</h1>
        <p className="mt-3 max-w-2xl text-sm text-zinc-200 sm:text-base">
          {movie.description}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/watch/${movie.slug}`}
            className="rounded-md bg-red-700 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-red-900/40 transition hover:bg-red-600"
          >
            Play
          </Link>
          <a
            href={movie.trailerUrl}
            className="rounded-md border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
          >
            Watch trailer
          </a>
        </div>
      </div>
    </section>
  );
}

