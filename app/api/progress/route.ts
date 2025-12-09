import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { movieId, positionSec } = body as {
    movieId?: string;
    positionSec?: number;
  };

  if (!movieId || typeof positionSec !== "number") {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  await prisma.view.upsert({
    where: { userId_movieId: { userId: session.user.id, movieId } },
    update: { positionSec },
    create: { userId: session.user.id, movieId, positionSec },
  });

  return NextResponse.json({ ok: true });
}

