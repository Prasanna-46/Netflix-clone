import { CheckoutButton } from "@/components/checkout-button";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function BillingPage({
  searchParams,
}: {
  searchParams: { success?: string; canceled?: string };
}) {
  const session = await getSession();
  const subscription = session?.user?.id
    ? await prisma.subscription.findUnique({
        where: { userId: session.user.id },
      })
    : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
        <h1 className="text-2xl font-semibold">Billing</h1>
        <p className="mt-2 text-sm text-zinc-200">
          Manage your subscription and upgrade to unlock premium content.
        </p>
        <div className="mt-6 space-y-4">
          <p className="text-sm text-zinc-300">
            Current plan: {subscription?.plan ?? "basic (trial)"}
          </p>
          {searchParams.success ? (
            <p className="rounded-md border border-green-400/40 bg-green-500/10 px-3 py-2 text-sm text-green-200">
              Payment successful. Your subscription will update shortly.
            </p>
          ) : null}
          {searchParams.canceled ? (
            <p className="rounded-md border border-yellow-400/40 bg-yellow-500/10 px-3 py-2 text-sm text-yellow-200">
              Checkout canceled. You can try again anytime.
            </p>
          ) : null}
          <CheckoutButton />
        </div>
      </div>
    </div>
  );
}

