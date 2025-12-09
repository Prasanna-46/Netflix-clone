"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useMemo } from "react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/browse", label: "Browse" },
  { href: "/watchlist", label: "My List" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const current = useMemo(
    () => nav.find((item) => pathname === item.href)?.href,
    [pathname],
  );

  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-black/60 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="text-lg font-bold text-white">
          Netflix
        </Link>
        <nav className="flex items-center gap-4 text-sm text-zinc-200">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition hover:text-white ${current === item.href ? "text-white" : "text-zinc-300"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3 text-sm text-zinc-200">
          {session?.user ? (
            <>
              <span className="hidden sm:inline">Hi, {session.user.name}</span>
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="rounded-md bg-red-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-red-500"
              >
                Sign out
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-md bg-red-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-red-500"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

