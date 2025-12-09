# Netflix Clone (Next.js)

Netflix-inspired streaming UI with auth, profiles, playback, watchlists, and billing hooks. Built with Next.js (app router), Prisma + SQLite, Tailwind, and NextAuth.

## Prerequisites
- Node 18+
- npm

## Setup
1) Install deps
```bash
npm install
```
2) Configure environment
```bash
cp .env.local.example .env
# update NEXTAUTH_SECRET and Stripe keys when available
```
3) Prepare database
```bash
npm run db:push
npm run db:seed
```
4) Run the app
```bash
npm run dev
```

## Auth
- Credentials: `demo@netflix-clone.test` / `password123` (seeded)
- Session protected routes: `/watch/*`, `/watchlist`, `/browse`, `/billing`

## Billing
- Stripe integration is stubbed; set `STRIPE_SECRET_KEY` and price IDs to enable checkout. Billing page at `/billing`.

## Commands
- `npm run lint` – lint codebase
- `npm run db:push` – sync Prisma schema to SQLite
- `npm run db:seed` – seed demo data

## Structure
- `app/` – routes and pages
- `components/` – UI pieces (hero, cards, player, auth, billing)
- `lib/` – Prisma client, auth config, data helpers, server actions
- `prisma/` – schema and seed data
