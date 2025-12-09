import Stripe from "stripe";

const key = process.env.STRIPE_SECRET_KEY;

export const stripe =
  key && key !== "sk_test_replace"
    ? new Stripe(key, { apiVersion: "2024-10-28" })
    : null;

