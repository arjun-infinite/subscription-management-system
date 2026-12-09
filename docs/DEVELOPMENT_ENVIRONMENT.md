# Brightloop — Development Environment

## 1. Runtime

- Node.js 20+ (LTS recommended).
- npm as the package manager.
- Use the committed `package-lock.json` and install with `npm install`.

Do not upgrade Next.js, React, Tailwind or shadcn without team approval.

## 2. Development Commands

```bash
npm run dev      # Start the development server
npm run lint     # Run ESLint
npm run build    # Production build
npm run start    # Run the production build
```

## 3. Dependencies

- Keep dependency versions consistent via the lockfile.
- Do not use `npm audit fix --force`.
- Keep `package-lock.json` committed.

## 4. Environment Variables

Create `.env.local` in the project root using `.env.example` as the reference.

Never commit `.env.local`.

### Public variables

Only values safe for browser exposure use the `NEXT_PUBLIC_` prefix:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

### Server-only variables

Keep private and never import into client components:
- `SUPABASE_SERVICE_ROLE_KEY`

## 5. Supabase Setup

Supabase provides PostgreSQL, authentication and Row Level Security. Public
clients are configured in `src/lib/supabase/`; the service-role client in
`admin.ts` is server-only.

## 6. Deployment

Intended for Vercel. Before deploying, configure environment variables in the
Vercel project and ensure the production build succeeds.

## 7. Troubleshooting

- Inconsistent dependencies: `npm install` (or `npm ci`).
- Build failures: inspect the first meaningful error before changing config.
