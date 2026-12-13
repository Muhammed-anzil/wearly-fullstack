# Wearly — occasion-wear rental app

A full-stack demo: a React + TypeScript + Tailwind frontend, and an
Express + SQLite backend that acts as the real database for outfits,
bookings, wishlist entries, and inventory status.

## Structure

```
wearly/
  frontend/     Vite + React + TypeScript + Tailwind + Recharts + Lucide
  server/       Express + better-sqlite3 (the database)
```

## Running it

Open two terminals.

**1. Start the database/API server**
```bash
cd server
npm install
npm run dev
```
This starts the API on http://localhost:4000 and creates `server/wearly.db`
(SQLite file) on first run, seeded with 4 outfits and 2 bookings.

**2. Start the frontend**
```bash
cd frontend
npm install
npm run dev
```
This starts the app on http://localhost:5173.

The frontend talks to the API at `VITE_API_URL` (defaults to
`http://localhost:4000`, see `frontend/.env.example`). If the API is
unreachable, the app automatically falls back to an in-browser copy of
the same data persisted to `localStorage`, so the UI still works
stand-alone for demos.

## Database schema

SQLite tables (see `server/src/db.ts`):
- `outfits` — the rental catalog
- `bookings` — confirmed rentals (`startDate`, `endDate`, `size`, computed `rentalFee`/`deposit`)
- `wishlist` — outfit ids a shopper has saved
- `inventory_status` — `Available` / `In-Laundry` per outfit

## Core business logic

- **Buffer & availability**: `server/src/utils/availability.ts` (and the
  mirrored `frontend/src/utils/availability.ts` for instant client-side
  validation) block a date range if it overlaps any existing booking's
  `[startDate, endDate + cleaningBufferDays]` window.
- **Pricing**: `(days × dailyRate) + securityDeposit`, computed on both
  the client (for live UI feedback) and the server (source of truth,
  recomputed on booking creation so the client can't spoof a price).
