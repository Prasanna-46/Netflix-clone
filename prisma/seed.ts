import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("password123", 10);

  const user = await prisma.user.upsert({
    where: { email: "demo@netflix-clone.test" },
    update: {},
    create: {
      email: "demo@netflix-clone.test",
      name: "Demo User",
      passwordHash,
      role: "USER",
      profiles: {
        create: [
          { name: "Alex", avatar: "🧑" },
          { name: "Jamie", avatar: "👩" },
        ],
      },
      subscription: {
        create: {
          status: "ACTIVE",
          plan: "premium",
          stripeCustomerId: "cus_demo",
          stripeSubscriptionId: "sub_demo",
        },
      },
    },
  });

  const genreNames = ["Action", "Drama", "Comedy", "Sci-Fi"];
  await Promise.all(
    genreNames.map((name) =>
      prisma.genre.upsert({
        where: { name },
        update: {},
        create: { name },
      }),
    ),
  );

  const genreRecords = await prisma.genre.findMany();
  const findGenre = (name: string) =>
    genreRecords.find((g) => g.name === name)?.id as string;

  const moviesData = [
    {
      title: "The Red Planet",
      slug: "the-red-planet",
      description: "An astronaut crew fights to survive on a hostile world.",
      year: 2024,
      contentRating: "PG-13",
      thumbnailUrl: "/posters/red-planet-thumb.jpg",
      bannerUrl: "/posters/red-planet-banner.jpg",
      videoUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      trailerUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      durationMins: 128,
      type: "MOVIE",
      isPremium: true,
      genres: ["Action", "Sci-Fi"],
    },
    {
      title: "Neon Streets",
      slug: "neon-streets",
      description: "A cop navigates a neon-drenched city of crime and secrets.",
      year: 2023,
      contentRating: "R",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80",
      bannerUrl:
        "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=1600&q=80",
      videoUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      trailerUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
      durationMins: 102,
      type: "MOVIE",
      isPremium: false,
      genres: ["Action", "Drama"],
    },
    {
      title: "Ocean Depths",
      slug: "ocean-depths",
      description: "A marine biologist uncovers mysteries deep below the surface.",
      year: 2022,
      contentRating: "PG",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      bannerUrl:
        "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1600&q=80",
      videoUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
      trailerUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
      durationMins: 95,
      type: "MOVIE",
      isPremium: false,
      genres: ["Drama"],
    },
    {
      title: "Starlight Echoes",
      slug: "starlight-echoes",
      description: "A signal from distant space leads to an unexpected encounter.",
      year: 2024,
      contentRating: "PG-13",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
      bannerUrl:
        "https://images.unsplash.com/photo-1473929737980-0f1159b60c5b?auto=format&fit=crop&w=1600&q=80",
      videoUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
      trailerUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
      durationMins: 110,
      type: "MOVIE",
      isPremium: true,
      genres: ["Sci-Fi", "Drama"],
    },
    {
      title: "Hidden Truths",
      slug: "hidden-truths",
      description: "A journalist follows clues to expose a global conspiracy.",
      year: 2021,
      contentRating: "PG-13",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1499084732479-de2c02d45fcc?auto=format&fit=crop&w=800&q=80",
      bannerUrl:
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1600&q=80",
      videoUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
      trailerUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTI_review.mp4",
      durationMins: 118,
      type: "MOVIE",
      isPremium: false,
      genres: ["Drama"],
    },
    {
      title: "Laugh Track",
      slug: "laugh-track",
      description: "A stand-up comic balances fame, family, and self-discovery.",
      year: 2020,
      contentRating: "PG-13",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1415025148099-17fe74102b28?auto=format&fit=crop&w=800&q=80",
      bannerUrl:
        "https://images.unsplash.com/photo-1515165562835-c4c1b1becf26?auto=format&fit=crop&w=1600&q=80",
      videoUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
      trailerUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
      durationMins: 99,
      type: "MOVIE",
      isPremium: false,
      genres: ["Comedy"],
    },
  ];

  const movie = await Promise.all(
    moviesData.map(async (m) => {
      const created = await prisma.movie.upsert({
        where: { slug: m.slug },
        update: {},
        create: {
          title: m.title,
          slug: m.slug,
          description: m.description,
          year: m.year,
          contentRating: m.contentRating,
          thumbnailUrl: m.thumbnailUrl,
          bannerUrl: m.bannerUrl,
          videoUrl: m.videoUrl,
          trailerUrl: m.trailerUrl,
          durationMins: m.durationMins,
          type: m.type,
          isPremium: m.isPremium,
          genres: {
            create: m.genres.map((name) => ({
              genreId: findGenre(name),
            })),
          },
        },
      });
      return created;
    }),
  );

  if (movie[0]) {
    await prisma.view.upsert({
      where: {
        userId_movieId: { userId: user.id, movieId: movie[0].id },
      },
      update: { positionSec: 420, completed: false },
      create: {
        userId: user.id,
        movieId: movie[0].id,
        positionSec: 420,
        completed: false,
      },
    });
  }

  console.log("Seed completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

