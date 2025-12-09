import { prisma } from "./prisma";

export async function getHeroMovie() {
  return prisma.movie.findFirst({
    orderBy: { createdAt: "desc" },
    include: { genres: { include: { genre: true } } },
  });
}

export async function getMovies() {
  return prisma.movie.findMany({
    orderBy: { createdAt: "desc" },
    include: { genres: { include: { genre: true } } },
  });
}

export async function getMovieBySlug(slug: string) {
  return prisma.movie.findUnique({
    where: { slug },
    include: {
      genres: { include: { genre: true } },
      seasons: {
        include: {
          episodes: { orderBy: { order: "asc" } },
        },
        orderBy: { order: "asc" },
      },
    },
  });
}

