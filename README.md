# Brightloop

**Subscription Management System** by Brightloop Software.

Brightloop is a premium subscription management platform that helps businesses
manage customers, products, subscription plans, billing, invoices and payments
from one place.

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Components | shadcn/ui (Base UI) + Lucide icons |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Validation | Zod |
| Charts | Recharts |

## Project Structure

```text
brightloop/
├── docs/
├── src/
│   ├── app/
│   │   ├── (app)/          # Authenticated application shell + pages
│   │   ├── globals.css     # Light theme design tokens
│   │   └── layout.tsx      # Root layout
│   ├── components/
│   │   ├── layout/         # Sidebar, header, mobile nav, app shell
│   │   ├── shared/         # Shared composed components
│   │   └── ui/             # Reusable UI primitives (shadcn-style)
│   ├── features/           # Feature modules
│   ├── lib/
│   │   ├── supabase/       # Supabase client configuration
│   │   └── utils.ts
│   └── types/              # Database and domain types
├── .env.example
├── package.json
└── tsconfig.json
```

## Getting Started

### Requirements

- Node.js 20+ and npm
- A Supabase project

### Installation

```bash
npm install
```

Create a local environment file:

```bash
copy .env.example .env.local
```

Fill in the Supabase credentials in `.env.local`.

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

See `.env.example`. Only `NEXT_PUBLIC_` values are exposed to the browser.
The Supabase service-role key is server-only and must never be imported into
client components.

## Scripts

```bash
npm run dev      # Start development server
npm run lint     # Run ESLint
npm run build    # Production build
npm run start    # Run production build
```

## Project Status

### Completed

- **Section 01 — Foundation.** Light design system with indigo accent,
  reusable UI primitives, Supabase client configuration, and application shell.
- **Section 02 — Authentication & RBAC.** Supabase `profiles` schema with RLS,
  login/registration/password reset flows, role guards (**admin**, **staff**,
  **customer**), customer portal isolation at `/portal`, and admin staff
  management at `/admin/users`.
- **Section 03 — Dashboard & Navigation.** Executive overview with 4 KPI metric
  cards and safe Supabase fallbacks, quick actions, growth summary, activity
  feed, role-aware sidebar navigation with mobile drawer, command bar trigger
  (`Ctrl+K`), user profile menu, and module route scaffolds.

### Upcoming

- **Section 04+ — Business modules.** Customers, Products, Plans,
  Subscriptions, Invoices, Payments, Discounts, Settings, and reporting.

---

**Brightloop — Subscription management, simplified.**
