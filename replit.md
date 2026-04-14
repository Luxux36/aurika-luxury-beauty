# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Project: Aurika Beauty Salon

A high-end luxury beauty salon website for **Grožio Studija Aurika** in Tauragė, Lithuania.

### Frontend (`artifacts/aurika-salon`)

- React + Vite, Tailwind CSS, Playfair Display + Open Sans fonts
- Full Lithuanian content, SEO optimized (target: "Grožio salonas Tauragėje")
- LocalBusiness JSON-LD schema (BeautySalon type)
- 7 sections: Navbar, Hero, About, Services, Gallery, Testimonials, Contact + Footer
- Routes: `/` (public site), `/admin` (content management)

### Backend (`artifacts/api-server`)

- Express 5, port 8080
- API endpoints: `/api/services`, `/api/testimonials`, `/api/contact`
- Admin auth: `POST /api/admin/login` with `ADMIN_PASSWORD` env var
- Write operations require `Authorization: Bearer <token>` header
- Vite proxy configured: frontend proxies `/api` → port 8080

### Database (`lib/db`)

Three tables: `services`, `testimonials`, `contact`
- Services: id, title, description, price, sortOrder, timestamps
- Testimonials: id, name, text, rating, sortOrder, timestamps
- Contact: id, address, phone, hoursWeekday, hoursSaturday, facebookUrl, updatedAt

### Admin Panel

- Located at `/admin` on the frontend
- Password: stored in `ADMIN_PASSWORD` env var (default: `aurika2024`, **change in production**)
- Features: CRUD for services, CRUD for testimonials, edit contact info
- Authentication persisted in `localStorage` as a base64 token

### Contact Details (Current)

- Phone: +370 699 01566
- Address: Gedimino g. 8, Tauragė, LT-72237
- Facebook: facebook.com/profile.php?id=100007845641301
- Hours: Mon–Fri 9:00–19:00, Sat 9:00–16:00
