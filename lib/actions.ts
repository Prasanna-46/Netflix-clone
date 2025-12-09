"use server";

import { prisma } from "./prisma";
import { getSession } from "./auth";
import { revalidatePath } from "next/cache";

export async function toggleWatchlist(movieId: string) {
  const session = await getSession();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const existing = await prisma.watchlist.findUnique({
    where: { userId_movieId: { userId: session.user.id, movieId } },
  });

  if (existing) {
    await prisma.watchlist.delete({ where: { id: existing.id } });
  } else {
    await prisma.watchlist.create({
      data: { userId: session.user.id, movieId },
    });
  }

  revalidatePath("/watchlist");
  revalidatePath("/");
}

export async function setLike(movieId: string, like: boolean) {
  const session = await getSession();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const existing = await prisma.like.findUnique({
    where: { userId_movieId: { userId: session.user.id, movieId } },
  });

  if (like && !existing) {
    await prisma.like.create({ data: { userId: session.user.id, movieId } });
  } else if (!like && existing) {
    await prisma.like.delete({ where: { id: existing.id } });
  }

  revalidatePath("/");
}

export async function updateProgress(movieId: string, positionSec: number) {
  const session = await getSession();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  await prisma.view.upsert({
    where: { userId_movieId: { userId: session.user.id, movieId } },
    update: { positionSec },
    create: { userId: session.user.id, movieId, positionSec },
  });

  revalidatePath("/");
}

