"use client";

import { useState } from "react";

export function CheckoutButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const start = async () => {
    setLoading(true);
    setError("");
    const res = await fetch("/api/billing/checkout", { method: "POST" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Unable to start checkout");
      setLoading(false);
      return;
    }
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url as string;
    } else {
      setError("Missing checkout URL");
    }
    setLoading(false);
  };

  return (
    <div className="space-y-2">
      <button
        onClick={start}
        disabled={loading}
        className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:opacity-60"
      >
        {loading ? "Redirecting..." : "Upgrade to Premium"}
      </button>
      {error ? <p className="text-sm text-red-400">{error}</p> : null}
    </div>
  );
}

