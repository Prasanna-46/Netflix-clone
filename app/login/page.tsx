import Link from "next/link";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-6 px-4 py-10 sm:px-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">Sign in</h1>
        <p className="text-sm text-zinc-300">
          New here?{" "}
          <Link href="/register" className="text-white underline">
            Create an account
          </Link>
        </p>
      </div>
      <LoginForm />
    </div>
  );
}

