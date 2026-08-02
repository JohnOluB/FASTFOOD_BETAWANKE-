# Beta Wanke — Website

Website for Beta Wanke, a fast food restaurant in Osogbo, Nigeria

Built as a menu showcase with online ordering and table reservations, both funneling into WhatsApp for confirmation, no payment gateway or
booking backend required for the MVP.

## Features

- **Menu** — full menu grouped by category, with prices
- **Ordering** — add items to a cart, adjust quantities, send the order
  as a formatted WhatsApp message to the restaurant
- **Reservations** — collect name, phone, party size, date/time, and
  special requests, sent to the restaurant via WhatsApp
- **WhatsApp everywhere** — floating contact button on every page,
  plus dedicated order/reservation flows with pre-filled messages
- **Mobile-first** — built for a mostly-mobile Nigerian audience on
  slower connections

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- TypeScript
- Tailwind CSS
- Client-side cart state (React Context / Zustand) — no database for the MVP

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Create a `.env.local` file:

```bash
NEXT_PUBLIC_WHATSAPP_NUMBER=234XXXXXXXXXX
```

International format, no `+` or leading `0`. This number is used to
build all `wa.me` links (orders, reservations, general contact).

## Project Structure

```
app/
  page.tsx              # Home
  menu/page.tsx          # Menu
  order/page.tsx         # Cart / order summary
  reserve/page.tsx       # Reservation form
  about/page.tsx
  contact/page.tsx
components/
  Header.tsx
  Footer.tsx
  MenuCard.tsx
  WhatsAppButton.tsx
  CartDrawer.tsx
lib/
  cart-context.tsx       # Cart state
  whatsapp.ts            # wa.me link + message builders
data/
  menu.ts                # Menu items, categories, prices
  brand.ts               # Colors, copy tone reference
```

## Data Source

Menu items, prices, brand colors, and photography style are pulled
manually from the Instagram page — Instagram blocks automated
scraping, so there's no live sync. Update `data/menu.ts` and
`data/brand.ts` directly when the restaurant changes its offerings.

## Reservations: Current Approach & Upgrade Path

The reservation form currently sends straight to WhatsApp (no
database). Form fields are structured so a future upgrade can add:

- Persisted bookings (Supabase/Postgres)
- Status tracking (pending/confirmed/declined)
- A protected `/admin` page for staff to manage reservations

The WhatsApp notification stays either way, so staff always get an
immediate heads-up even after the upgrade.

## Scripts

```bash
npm run dev      # Local development
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # Lint
```

## Roadmap

- [ ] Swap reservation MVP for database-backed version + admin panel
- [ ] Add delivery zone / fee logic to the order flow
- [ ] Add order history for returning customers (if a backend is added)
