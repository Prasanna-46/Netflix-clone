import { toggleWatchlist } from "@/lib/actions";
import { getSession } from "@/lib/auth";
import Link from "next/link";

type Props = {
  movieId: string;
  label?: string;
};

export async function WatchlistButton({ movieId, label = "+ My List" }: Props) {
  const session = await getSession();

  if (!session?.user?.id) {
    return (
      <Link
        href="/login"
        className="rounded-md border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white transition hover:bg-white/20"
      >
        {label}
      </Link>
    );
  }

  const action = async () => {
    "use server";
    await toggleWatchlist(movieId);
  };

  return (
    <form action={action}>
      <button
        type="submit"
        className="rounded-md border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white transition hover:bg-white/20"
      >
        {label}
      </button>
    </form>
  );
}

