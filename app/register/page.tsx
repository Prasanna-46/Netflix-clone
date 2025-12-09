import Link from "next/link";
import { registerUser } from "@/lib/register";

export default function RegisterPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-6 px-4 py-10 sm:px-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">Create account</h1>
        <p className="text-sm text-zinc-300">
          Already have an account?{" "}
          <Link href="/login" className="text-white underline">
            Sign in
          </Link>
        </p>
      </div>
      <form
        action={registerUser}
        className="flex flex-col gap-4 rounded-xl border border-white/10 bg-white/5 p-6"
      >
        <div>
          <label className="block text-sm text-zinc-200">Name</label>
          <input
            name="name"
            required
            className="mt-1 w-full rounded-md border border-white/10 bg-black/60 px-3 py-2 text-sm text-white"
          />
        </div>
        <div>
          <label className="block text-sm text-zinc-200">Email</label>
          <input
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded-md border border-white/10 bg-black/60 px-3 py-2 text-sm text-white"
          />
        </div>
        <div>
          <label className="block text-sm text-zinc-200">Password</label>
          <input
            name="password"
            type="password"
            required
            minLength={6}
            className="mt-1 w-full rounded-md border border-white/10 bg-black/60 px-3 py-2 text-sm text-white"
          />
        </div>
        <button
          type="submit"
          className="mt-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-zinc-200"
        >
          Create account
        </button>
      </form>
    </div>
  );
}

